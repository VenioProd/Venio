var Ny=Object.defineProperty;var He=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var bd=(n,e)=>{for(var t in e)Ny(n,t,{get:e[t],enumerable:!0})};function Ns(n,e){for(var t in e)n[t]=e[t];return n}function Fp(n){var e=n.parentNode;e&&e.removeChild(n)}function Up(n,e,t){var i,s,r,a={};for(r in e)r=="key"?i=e[r]:r=="ref"?s=e[r]:a[r]=e[r];if(arguments.length>2&&(a.children=arguments.length>3?Al.call(arguments,2):t),typeof n=="function"&&n.defaultProps!=null)for(r in n.defaultProps)a[r]===void 0&&(a[r]=n.defaultProps[r]);return yl(n,a,i,s,null)}function yl(n,e,t,i,s){var r={type:n,props:e,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:s??++Dp};return ft.vnode!=null&&ft.vnode(r),r}function wl(n){return n.children}function xl(n,e){this.props=n,this.context=e}function Vr(n,e){if(e==null)return n.__?Vr(n.__,n.__.__k.indexOf(n)+1):null;for(var t;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null)return t.__e;return typeof n.type=="function"?Vr(n):null}function kp(n){var e,t;if((n=n.__)!=null&&n.__c!=null){for(n.__e=n.__c.base=null,e=0;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null){n.__e=n.__c.base=t.__e;break}return kp(n)}}function bp(n){(!n.__d&&(n.__d=!0)&&Ja.push(n)&&!Sl.__r++||xp!==ft.debounceRendering)&&((xp=ft.debounceRendering)||Lp)(Sl)}function Sl(){for(var n;Sl.__r=Ja.length;)n=Ja.sort(function(e,t){return e.__v.__b-t.__v.__b}),Ja=[],n.some(function(e){var t,i,s,r,a,o;e.__d&&(a=(r=(t=e).__v).__e,(o=t.__P)&&(i=[],(s=Ns({},r)).__v=r.__v+1,Ad(o,r,s,t.__n,o.ownerSVGElement!==void 0,r.__h!=null?[a]:null,i,a??Vr(r),r.__h),Vp(i,r),r.__e!=a&&kp(r)))})}function Op(n,e,t,i,s,r,a,o,c,l){var u,h,d,f,m,p,v,g=i&&i.__k||Np,b=g.length;for(t.__k=[],u=0;u<e.length;u++)if((f=t.__k[u]=(f=e[u])==null||typeof f=="boolean"?null:typeof f=="string"||typeof f=="number"||typeof f=="bigint"?yl(null,f,null,null,f):Array.isArray(f)?yl(wl,{children:f},null,null,null):f.__b>0?yl(f.type,f.props,f.key,null,f.__v):f)!=null){if(f.__=t,f.__b=t.__b+1,(d=g[u])===null||d&&f.key==d.key&&f.type===d.type)g[u]=void 0;else for(h=0;h<b;h++){if((d=g[h])&&f.key==d.key&&f.type===d.type){g[h]=void 0;break}d=null}Ad(n,f,d=d||Ml,s,r,a,o,c,l),m=f.__e,(h=f.ref)&&d.ref!=h&&(v||(v=[]),d.ref&&v.push(d.ref,null,f),v.push(h,f.__c||m,f)),m!=null?(p==null&&(p=m),typeof f.type=="function"&&f.__k!=null&&f.__k===d.__k?f.__d=c=Bp(f,c,n):c=zp(n,f,d,g,m,c),l||t.type!=="option"?typeof t.type=="function"&&(t.__d=c):n.value=""):c&&d.__e==c&&c.parentNode!=n&&(c=Vr(d))}for(t.__e=p,u=b;u--;)g[u]!=null&&(typeof t.type=="function"&&g[u].__e!=null&&g[u].__e==t.__d&&(t.__d=Vr(i,u+1)),Gp(g[u],g[u]));if(v)for(u=0;u<v.length;u++)Hp(v[u],v[++u],v[++u])}function Bp(n,e,t){var i,s;for(i=0;i<n.__k.length;i++)(s=n.__k[i])&&(s.__=n,e=typeof s.type=="function"?Bp(s,e,t):zp(t,s,s,n.__k,s.__e,e));return e}function zp(n,e,t,i,s,r){var a,o,c;if(e.__d!==void 0)a=e.__d,e.__d=void 0;else if(t==null||s!=r||s.parentNode==null)e:if(r==null||r.parentNode!==n)n.appendChild(s),a=null;else{for(o=r,c=0;(o=o.nextSibling)&&c<i.length;c+=2)if(o==s)break e;n.insertBefore(s,r),a=r}return a!==void 0?a:s.nextSibling}function Mp(n,e,t){e[0]==="-"?n.setProperty(e,t):n[e]=t==null?"":typeof t!="number"||By.test(e)?t:t+"px"}function _l(n,e,t,i,s){var r;e:if(e==="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof i=="string"&&(n.style.cssText=i=""),i)for(e in i)t&&e in t||Mp(n.style,e,"");if(t)for(e in t)i&&t[e]===i[e]||Mp(n.style,e,t[e])}else if(e[0]==="o"&&e[1]==="n")r=e!==(e=e.replace(/Capture$/,"")),e=e.toLowerCase()in n?e.toLowerCase().slice(2):e.slice(2),n.l||(n.l={}),n.l[e+r]=t,t?i||n.addEventListener(e,r?Tp:Sp,r):n.removeEventListener(e,r?Tp:Sp,r);else if(e!=="dangerouslySetInnerHTML"){if(s)e=e.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(e!=="href"&&e!=="list"&&e!=="form"&&e!=="tabIndex"&&e!=="download"&&e in n)try{n[e]=t??"";break e}catch{}typeof t=="function"||(t!=null&&(t!==!1||e[0]==="a"&&e[1]==="r")?n.setAttribute(e,t):n.removeAttribute(e))}}function Sp(n){this.l[n.type+!1](ft.event?ft.event(n):n)}function Tp(n){this.l[n.type+!0](ft.event?ft.event(n):n)}function Ad(n,e,t,i,s,r,a,o,c){var l,u,h,d,f,m,p,v,g,b,M,y=e.type;if(e.constructor!==void 0)return null;t.__h!=null&&(c=t.__h,o=e.__e=t.__e,e.__h=null,r=[o]),(l=ft.__b)&&l(e);try{e:if(typeof y=="function"){if(v=e.props,g=(l=y.contextType)&&i[l.__c],b=l?g?g.props.value:l.__:i,t.__c?p=(u=e.__c=t.__c).__=u.__E:("prototype"in y&&y.prototype.render?e.__c=u=new y(v,b):(e.__c=u=new xl(v,b),u.constructor=y,u.render=Vy),g&&g.sub(u),u.props=v,u.state||(u.state={}),u.context=b,u.__n=i,h=u.__d=!0,u.__h=[]),u.__s==null&&(u.__s=u.state),y.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=Ns({},u.__s)),Ns(u.__s,y.getDerivedStateFromProps(v,u.__s))),d=u.props,f=u.state,h)y.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(y.getDerivedStateFromProps==null&&v!==d&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(v,b),!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(v,u.__s,b)===!1||e.__v===t.__v){u.props=v,u.state=u.__s,e.__v!==t.__v&&(u.__d=!1),u.__v=e,e.__e=t.__e,e.__k=t.__k,e.__k.forEach(function(T){T&&(T.__=e)}),u.__h.length&&a.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(v,u.__s,b),u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(d,f,m)})}u.context=b,u.props=v,u.state=u.__s,(l=ft.__r)&&l(e),u.__d=!1,u.__v=e,u.__P=n,l=u.render(u.props,u.state,u.context),u.state=u.__s,u.getChildContext!=null&&(i=Ns(Ns({},i),u.getChildContext())),h||u.getSnapshotBeforeUpdate==null||(m=u.getSnapshotBeforeUpdate(d,f)),M=l!=null&&l.type===wl&&l.key==null?l.props.children:l,Op(n,Array.isArray(M)?M:[M],e,t,i,s,r,a,o,c),u.base=e.__e,e.__h=null,u.__h.length&&a.push(u),p&&(u.__E=u.__=null),u.__e=!1}else r==null&&e.__v===t.__v?(e.__k=t.__k,e.__e=t.__e):e.__e=zy(t.__e,e,t,i,s,r,a,c);(l=ft.diffed)&&l(e)}catch(T){e.__v=null,(c||r!=null)&&(e.__e=o,e.__h=!!c,r[r.indexOf(o)]=null),ft.__e(T,e,t)}}function Vp(n,e){ft.__c&&ft.__c(e,n),n.some(function(t){try{n=t.__h,t.__h=[],n.some(function(i){i.call(t)})}catch(i){ft.__e(i,t.__v)}})}function zy(n,e,t,i,s,r,a,o){var c,l,u,h=t.props,d=e.props,f=e.type,m=0;if(f==="svg"&&(s=!0),r!=null){for(;m<r.length;m++)if((c=r[m])&&(c===n||(f?c.localName==f:c.nodeType==3))){n=c,r[m]=null;break}}if(n==null){if(f===null)return document.createTextNode(d);n=s?document.createElementNS("http://www.w3.org/2000/svg",f):document.createElement(f,d.is&&d),r=null,o=!1}if(f===null)h===d||o&&n.data===d||(n.data=d);else{if(r=r&&Al.call(n.childNodes),l=(h=t.props||Ml).dangerouslySetInnerHTML,u=d.dangerouslySetInnerHTML,!o){if(r!=null)for(h={},m=0;m<n.attributes.length;m++)h[n.attributes[m].name]=n.attributes[m].value;(u||l)&&(u&&(l&&u.__html==l.__html||u.__html===n.innerHTML)||(n.innerHTML=u&&u.__html||""))}if((function(p,v,g,b,M){var y;for(y in g)y==="children"||y==="key"||y in v||_l(p,y,null,g[y],b);for(y in v)M&&typeof v[y]!="function"||y==="children"||y==="key"||y==="value"||y==="checked"||g[y]===v[y]||_l(p,y,v[y],g[y],b)})(n,d,h,s,o),u)e.__k=[];else if(m=e.props.children,Op(n,Array.isArray(m)?m:[m],e,t,i,s&&f!=="foreignObject",r,a,r?r[0]:t.__k&&Vr(t,0),o),r!=null)for(m=r.length;m--;)r[m]!=null&&Fp(r[m]);o||("value"in d&&(m=d.value)!==void 0&&(m!==n.value||f==="progress"&&!m)&&_l(n,"value",m,h.value,!1),"checked"in d&&(m=d.checked)!==void 0&&m!==n.checked&&_l(n,"checked",m,h.checked,!1))}return n}function Hp(n,e,t){try{typeof n=="function"?n(e):n.current=e}catch(i){ft.__e(i,t)}}function Gp(n,e,t){var i,s;if(ft.unmount&&ft.unmount(n),(i=n.ref)&&(i.current&&i.current!==n.__e||Hp(i,null,e)),(i=n.__c)!=null){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(r){ft.__e(r,e)}i.base=i.__P=null}if(i=n.__k)for(s=0;s<i.length;s++)i[s]&&Gp(i[s],e,typeof n.type!="function");t||n.__e==null||Fp(n.__e),n.__e=n.__d=void 0}function Vy(n,e,t){return this.constructor(n,t)}function wd(n,e,t){var i,s,r;ft.__&&ft.__(n,e),s=(i=typeof t=="function")?null:t&&t.__k||e.__k,r=[],Ad(e,n=(!i&&t||e).__k=Up(wl,null,[n]),s||Ml,Ml,e.ownerSVGElement!==void 0,!i&&t?[t]:s?null:e.firstChild?Al.call(e.childNodes):null,r,!i&&t?t:s?s.__e:e.firstChild,i),Vp(r,n)}function El(n,e){ft.__h&&ft.__h(ui,n,Tl||e),Tl=0;var t=ui.__H||(ui.__H={__:[],__h:[]});return n>=t.__.length&&t.__.push({}),t.__[n]}function H(n){return Tl=1,Hy(Wp,n)}function Hy(n,e,t){var i=El(Za++,2);return i.t=n,i.__c||(i.__=[t?t(e):Wp(void 0,e),function(s){var r=i.t(i.__[0],s);i.__[0]!==r&&(i.__=[r,i.__[1]],i.__c.setState({}))}],i.__c=ui),i.__}function _t(n,e){var t=El(Za++,3);!ft.__s&&Ed(t.__H,e)&&(t.__=n,t.__H=e,ui.__H.__h.push(t))}function Rl(n,e){var t=El(Za++,4);!ft.__s&&Ed(t.__H,e)&&(t.__=n,t.__H=e,ui.__h.push(t))}function en(n){return Tl=5,Gy(function(){return{current:n}},[])}function Gy(n,e){var t=El(Za++,7);return Ed(t.__H,e)&&(t.__=n(),t.__H=e,t.__h=n),t.__}function Wy(){Sd.forEach(function(n){if(n.__P)try{n.__H.__h.forEach(bl),n.__H.__h.forEach(Td),n.__H.__h=[]}catch(e){n.__H.__h=[],ft.__e(e,n.__v)}}),Sd=[]}function bl(n){var e=ui;typeof n.__c=="function"&&n.__c(),ui=e}function Td(n){var e=ui;n.__c=n.__(),ui=e}function Ed(n,e){return!n||n.length!==e.length||e.some(function(t,i){return t!==n[i]})}function Wp(n,e){return typeof e=="function"?e(n):e}var Al,ft,Dp,Ja,Lp,xp,Oy,Ml,Np,By,Za,ui,Ap,Tl,Sd,wp,Ep,Rp,Cp,$p,Ip,qp,Pp,_,Xp=He(()=>{Ml={},Np=[],By=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;Al=Np.slice,ft={__e:function(n,e){for(var t,i,s;e=e.__;)if((t=e.__c)&&!t.__)try{if((i=t.constructor)&&i.getDerivedStateFromError!=null&&(t.setState(i.getDerivedStateFromError(n)),s=t.__d),t.componentDidCatch!=null&&(t.componentDidCatch(n),s=t.__d),s)return t.__E=t}catch(r){n=r}throw n}},Dp=0,xl.prototype.setState=function(n,e){var t;t=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=Ns({},this.state),typeof n=="function"&&(n=n(Ns({},t),this.props)),n&&Ns(t,n),n!=null&&this.__v&&(e&&this.__h.push(e),bp(this))},xl.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),bp(this))},xl.prototype.render=wl,Ja=[],Lp=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Sl.__r=0,Oy=0;Tl=0,Sd=[],wp=ft.__b,Ep=ft.__r,Rp=ft.diffed,Cp=ft.__c,$p=ft.unmount;ft.__b=function(n){ui=null,wp&&wp(n)},ft.__r=function(n){Ep&&Ep(n),Za=0;var e=(ui=n.__c).__H;e&&(e.__h.forEach(bl),e.__h.forEach(Td),e.__h=[])},ft.diffed=function(n){Rp&&Rp(n);var e=n.__c;e&&e.__H&&e.__H.__h.length&&(Sd.push(e)!==1&&Ap===ft.requestAnimationFrame||((Ap=ft.requestAnimationFrame)||function(t){var i,s=function(){clearTimeout(r),Ip&&cancelAnimationFrame(i),setTimeout(t)},r=setTimeout(s,100);Ip&&(i=requestAnimationFrame(s))})(Wy)),ui=void 0},ft.__c=function(n,e){e.some(function(t){try{t.__h.forEach(bl),t.__h=t.__h.filter(function(i){return!i.__||Td(i)})}catch(i){e.some(function(s){s.__h&&(s.__h=[])}),e=[],ft.__e(i,t.__v)}}),Cp&&Cp(n,e)},ft.unmount=function(n){$p&&$p(n);var e=n.__c;if(e&&e.__H)try{e.__H.__.forEach(bl)}catch(t){ft.__e(t,e.__v)}};Ip=typeof requestAnimationFrame=="function";qp=function(n,e,t,i){var s;e[0]=0;for(var r=1;r<e.length;r++){var a=e[r++],o=e[r]?(e[0]|=a?1:2,t[e[r++]]):e[++r];a===3?i[0]=o:a===4?i[1]=Object.assign(i[1]||{},o):a===5?(i[1]=i[1]||{})[e[++r]]=o:a===6?i[1][e[++r]]+=o+"":a?(s=n.apply(o,qp(n,o,t,["",null])),i.push(s),o[0]?e[0]|=2:(e[r-2]=0,e[r]=s)):i.push(o)}return i},Pp=new Map,_=(function(n){var e=Pp.get(this);return e||(e=new Map,Pp.set(this,e)),(e=qp(this,e.get(n)||(e.set(n,e=(function(t){for(var i,s,r=1,a="",o="",c=[0],l=function(d){r===1&&(d||(a=a.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,d,a):r===3&&(d||a)?(c.push(3,d,a),r=2):r===2&&a==="..."&&d?c.push(4,d,0):r===2&&a&&!d?c.push(5,0,!0,a):r>=5&&((a||!d&&r===5)&&(c.push(r,0,a,s),r=6),d&&(c.push(r,d,0,s),r=6)),a=""},u=0;u<t.length;u++){u&&(r===1&&l(),l(u));for(var h=0;h<t[u].length;h++)i=t[u][h],r===1?i==="<"?(l(),c=[c],r=3):a+=i:r===4?a==="--"&&i===">"?(r=1,a=""):a=i+a[0]:o?i===o?o="":a+=i:i==='"'||i==="'"?o=i:i===">"?(l(),r=1):r&&(i==="="?(r=5,s=a,a=""):i==="/"&&(r<5||t[u][h+1]===">")?(l(),r===3&&(c=c[0]),r=c,(c=c[0]).push(2,0,r),r=0):i===" "||i==="	"||i===`
`||i==="\r"?(l(),r=2):a+=i),r===3&&a==="!--"&&(r=4,c=c[0])}return l(),c})(n)),e),arguments,[])).length>1?e:e[0]}).bind(Up)});var qy,Zp,ie,Jt,ye,Cl,jp,Rd,hn,J,Yp,Ee,Jp,bn,yt,Kp,Xy,jy,$l,qe,Yy,oi,Be,wt,Bt,di,Ke,Dt,Fn,xt,Qp,pt=He(()=>{qy=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}),Zp=new Intl.NumberFormat("fr-FR",{maximumFractionDigits:1}),ie=n=>qy.format(n/100),Jt=n=>Zp.format(n),ye=n=>Math.abs(n)>=1e3?`${Zp.format(n/1e3)} kg`:`${Math.round(n)} g`,Cl=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,jp=new Map,Rd=n=>{let e=jp.get(n);return e===void 0&&jp.set(n,e=new Date(+n.slice(0,4),+n.slice(5,7)-1,+n.slice(8,10),12).getTime()),e},hn=n=>new Date(Rd(n)),J=()=>Cl(new Date),Yp=new Map,Ee=(n,e)=>{let t=n+e,i=Yp.get(t);if(i===void 0){let s=hn(n);s.setDate(s.getDate()+e),Yp.set(t,i=Cl(s))}return i},Jp=new Map,bn=n=>{let e=Jp.get(n);return e===void 0&&Jp.set(n,e=hn(n).getDay()),e},yt=(n,e)=>Math.round((Rd(n)-Rd(e))/864e5),Kp=new Intl.DateTimeFormat("fr-FR",{weekday:"long",day:"numeric",month:"long"}),Xy=new Intl.DateTimeFormat("fr-FR",{day:"numeric",month:"short"}),jy=new Intl.DateTimeFormat("fr-FR",{weekday:"short",day:"numeric",month:"short"}),$l=n=>n.replace(new RegExp("(^|\\s)1(?=\\s\\p{L})","u"),"$11er"),qe=n=>$l(Kp.format(hn(n))),Yy=new Intl.DateTimeFormat("fr-FR",{month:"long",year:"numeric"}),oi=n=>Yy.format(hn(n)),Be=n=>$l(Xy.format(hn(n))),wt=n=>$l(jy.format(hn(n))),Bt=n=>{let e=yt(n,J());return e===0?"aujourd’hui":e===1?"demain":e===-1?"hier":wt(n)},di=n=>{let e=yt(n,J());return e===0?"aujourd’hui":e===1?"demain":e===-1?"hier":`le ${$l(Kp.format(hn(n)))}`},Ke=n=>n.charAt(0).toUpperCase()+n.slice(1),Dt=n=>`${String(Math.floor(n/60)).padStart(2,"0")}:${String(Math.round(n%60)).padStart(2,"0")}`,Fn=n=>`${String(Math.floor(n/60)).padStart(2,"0")}:${String(Math.floor(n%60)).padStart(2,"0")}`,xt=(n,e,t=e+"s")=>`${n} ${n>1?t:e}`,Qp=n=>n.split(/[\s&’'-]+/).filter(Boolean).slice(0,2).map(e=>e[0].toUpperCase()).join("")});var em,Pl,tm,Jy,Si,nm,im,Fs,Zy,Cd,Hr,Il,$d,Us,ks,Ky,Xi,sm,rm,am,om,fr,Li,Ka,Rn=He(()=>{em=(n,e,t)=>n+(e-n)*t,Pl=(n,e)=>{if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++){let[i,s]=n[t];if(e<=i){let[r,a]=n[t-1];return em(a,s,(e-r)/(i-r))}}return n[n.length-1][1]},tm=[[0,20],[.08,130],[.2,152],[.38,170],[.56,196],[.66,205],[.8,216],[.9,224],[1,232]],Jy=[[0,0],[.08,90],[.2,240],[.38,360],[.56,490],[.66,560],[.8,650],[.9,710],[1,790]],Si=n=>Pl(tm,n),nm=n=>Pl(Jy,n),im=n=>Pl(tm.map(([e,t])=>[t,e]),n),Fs=.56,Zy=[[.06,"Café vert"],[.28,"Séchage"],[.44,"Jaunissement"],[.55,"Brunissement"],[.62,"Premier craquement"],[.7,"Torréfaction claire"],[.78,"Torréfaction moyenne"],[.88,"Torréfaction soutenue"],[.93,"Second craquement"],[2,"Très foncée"]],Cd=n=>Zy.find(([e])=>n<e)[1],Hr=[[0,"#8e9a68"],[.2,"#a8a060"],[.38,"#b8954e"],[.5,"#94622f"],[.58,"#754220"],[.68,"#552d17"],[.8,"#3c1e10"],[.9,"#2a140b"],[1,"#1b0d08"]],Il=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16)),$d=n=>{let e=Hr;if(n<=0)return Il(e[0][1]);for(let t=1;t<e.length;t++)if(n<=e[t][0]){let i=Il(e[t-1][1]),s=Il(e[t][1]),r=(n-e[t-1][0])/(e[t][0]-e[t-1][0]);return i.map((a,o)=>Math.round(em(a,s[o],r)))}return Il(e[e.length-1][1])},Us=(n,e=1)=>`rgb(${$d(n).map(t=>Math.min(255,Math.round(t*e))).join(",")})`,ks=["Acidité","Fruité","Caramel","Chocolat","Corps","Amertume"],Ky=[[0,.12,.06,.02,.02,.06,.1],[.3,.4,.2,.06,.04,.12,.1],[.5,.92,.72,.3,.12,.3,.14],[.6,.86,.95,.56,.3,.46,.22],[.68,.62,.72,.92,.56,.62,.34],[.77,.4,.44,.82,.86,.8,.5],[.88,.22,.22,.52,.82,.94,.76],[1,.08,.08,.22,.5,.72,.98]],Xi=n=>ks.map((e,t)=>Pl(Ky.map(i=>[i[0],i[t+1]]),n)),sm=200,rm=()=>({s:0,t:22,tp:sm,et:232,fcAt:null,turn:null}),am=(n,e,t=1)=>{let i={...n};i.s=n.s+t,i.et=n.et+(168+e*1.32-n.et)/22*t;let s=.0029+.006*Math.max(0,(120-n.t)/100);return i.t=n.t+s*(i.et-n.t)*t*(n.t>196&&n.t<205?.85:1),i.tp=n.tp+(i.t-n.tp)/30*t,n.turn===null&&i.s>30&&i.tp>n.tp&&(i.turn={s:n.s,tp:n.tp}),n.fcAt===null&&i.turn!==null&&i.tp>=196&&(i.fcAt=i.s),i},om=(n,e)=>{let t=n[0][1];for(let[i,s]of n)e>=i&&(t=s);return t},fr=(n,e)=>{let t=22,i=sm,s=232,r=0,a=null,o=!1,c=[[0,i,s]],l=0;for(;r<1100;){for(;l+1<n.length&&r>=n[l+1][0];)l++;let u=.0029+.006*Math.max(0,(120-t)/100),h=i,d=t>196&&t<205?.85:1;if(r+=1,s+=(168+n[l][1]*1.32-s)/22,t+=u*(s-t)*d,i+=(t-i)/30,!o&&r>30&&i>h&&(o=!0),a===null&&o&&i>=196&&(a=r),r%5===0&&c.push([r,+i.toFixed(1),+s.toFixed(1)]),o&&i>=e)break}return c[c.length-1][0]!==r&&c.push([r,+i.toFixed(1),+s.toFixed(1)]),{curve:c,fcAt:a,duration:r,dropTemp:e}},Li=(n,e)=>+Math.min(20,Math.max(9,11.6+(n-196)*.19+Math.max(0,e-90)/150)).toFixed(1),Ka=n=>n.map(([e,t],i)=>{let s=i;for(;s>0&&e-n[s][0]<30;)s--;return e-n[s][0]>0?(t-n[s][1])/(e-n[s][0])*60:0})});var Qy,Id,ex,kn,Gr,Pd,lm,Wr,ni,Qa=He(()=>{pt();Qy=n=>{let e=n%19,t=Math.floor(n/100),i=n%100,s=Math.floor(t/4),r=t%4,a=Math.floor((8*t+13)/25),o=(19*e+t-s-a+15)%30,c=Math.floor(i/4),l=i%4,u=(32+2*r+2*c-o-l)%7,h=Math.floor((e+11*o+22*u)/451),d=o+u-7*h+114;return Cl(new Date(n,Math.floor(d/31)-1,d%31+1,12))},Id={},ex=n=>Id[n]||(Id[n]=(()=>{let e=Qy(n);return{[`${n}-01-01`]:"Jour de l’an",[Ee(e,1)]:"Lundi de Pâques",[`${n}-05-01`]:"Fête du travail",[`${n}-05-08`]:"Victoire 1945",[Ee(e,39)]:"Ascension",[Ee(e,50)]:"Lundi de Pentecôte",[`${n}-07-14`]:"Fête nationale",[`${n}-08-15`]:"Assomption",[`${n}-11-01`]:"Toussaint",[`${n}-11-11`]:"Armistice",[`${n}-12-25`]:"Noël"}})()),kn=n=>ex(+n.slice(0,4))[n]||null,Gr=[1,3,5],Pd=[2,4,6],lm=(n,e)=>{let t=n;for(;!e.includes(bn(t))||kn(t);)t=Ee(t,1);return t},Wr=n=>lm(n,Gr),ni=n=>lm(n,Pd)});var cm,Dd,pr,qn,Cn,ii=He(()=>{cm=[{id:"guji",name:"Guji, Éthiopie",short:"Guji",country:"Éthiopie",region:"Guji, station de Shakiso",farm:"Station de lavage de Shakiso",producer:"Tesfaye Alemu et 214 petits producteurs",altitude:2050,variety:"Heirloom locales",process:"Nature",processNote:"Cerises séchées entières 18 jours sur lits surélevés.",harvest:"novembre à janvier",roast:.6,price250:1180,pro:3400,status:"carte",notes:"fraise mûre, jasmin, miel",tags:["fraise","jasmin","miel"],methods:["v60","aeropress","froid"],blurb:"Des cerises séchées entières, au soleil. Très parfumé, à boire filtre.",story:"Shakiso se trouve au bout d’une piste rouge, à cinq heures d’Addis en bus puis deux en moto. Les familles apportent leurs cerises le soir même de la cueillette ; Tesfaye les retourne à la main toutes les heures les premiers jours, pour que rien ne fermente de travers.",cup:"La fraise arrive tout de suite, puis le jasmin quand la tasse tiédit. Laissez-la refroidir cinq minutes : c’est là qu’elle est la meilleure."},{id:"nyeri",name:"Nyeri, Kenya",short:"Nyeri",country:"Kenya",region:"Nyeri, pentes du mont Kenya",farm:"Coopérative de Kiandu",producer:"Grace Wanjiru, présidente de la coopérative",altitude:1800,variety:"SL28 et SL34",process:"Lavé",processNote:"Double fermentation puis trempage d’une nuit, séchage lent sur claies.",harvest:"octobre à décembre",roast:.58,price250:1290,pro:3700,status:"carte",notes:"cassis, pamplemousse, sucre roux",tags:["cassis","agrume","sucre roux"],methods:["v60","aeropress"],blurb:"Vif et juteux. Le plus clair de la maison.",story:"Kiandu lave son café à l’eau de la rivière qui descend de la montagne, puis la laisse décanter avant de la rendre. Grace Wanjiru tient les comptes de la coopérative depuis neuf ans et publie ce que touche chaque membre.",cup:"Une acidité franche, de groseille et de cassis. Il n’aime pas l’eau bouillante : restez à 92 °C."},{id:"huila",name:"Huila, Colombie",short:"Huila",country:"Colombie",region:"Sud du Huila, San Agustín",farm:"Finca El Mirador",producer:"Famille Ordóñez",altitude:1700,variety:"Caturra et Colombia",process:"Lavé",processNote:"Fermentation de 20 heures en cuve, séchage sous serre.",harvest:"avril à juin",roast:.67,price250:980,pro:2800,status:"carte",notes:"caramel, prune, noisette",tags:["caramel","prune","noisette"],methods:["v60","piston","aeropress"],blurb:"Rond et sucré. Le café de tous les matins.",story:"Quatre hectares en pente raide, repris par Yamile Ordóñez à la mort de son père. Elle replante un quart de la parcelle tous les trois ans, ce qui lui évite les années blanches.",cup:"Sucré sans être lourd, avec une prune cuite très nette en filtre. Il supporte tout, même un matin pressé."},{id:"cerrado",name:"Cerrado, Brésil",short:"Cerrado",country:"Brésil",region:"Cerrado Mineiro, Patrocínio",farm:"Fazenda Alta Vista",producer:"Marcelo et Ana Ribeiro",altitude:1100,variety:"Mundo Novo",process:"Pulpé nature",processNote:"Peau retirée, mucilage conservé, séchage sur patio.",harvest:"juin à août",roast:.74,price250:840,pro:2200,status:"carte",notes:"chocolat au lait, praline, peu d’acidité",tags:["chocolat au lait","praline","noisette"],methods:["piston","moka","espresso"],blurb:"Doux et épais, parfait en piston ou au lait.",story:"Alta Vista récolte à la machine sur un plateau où la saison sèche est nette, ce qui permet de cueillir des cerises toutes mûres en même temps. Les Ribeiro nous envoient chaque année trois échantillons avant de choisir ensemble le lot.",cup:"Chocolat au lait et praline, presque pas d’acidité. C’est celui que nous servons à ceux qui disent ne pas aimer le café noir."},{id:"chiapas",name:"Chiapas décaféiné, Mexique",short:"Déca Chiapas",country:"Mexique",region:"Sierra Madre de Chiapas",farm:"Union de producteurs de Jaltenango",producer:"38 familles",altitude:1400,variety:"Typica et Bourbon",process:"Décaféiné à l’eau",processNote:"Caféine retirée à l’eau et au charbon actif, sans solvant.",harvest:"janvier à mars",roast:.7,price250:1040,pro:3e3,status:"carte",notes:"cacao, amande, pomme cuite",tags:["cacao","amande","pomme"],methods:["piston","moka","v60"],blurb:"Décaféiné sans solvant. On ne le devine pas.",story:"Jaltenango vend une partie de sa récolte directement à l’atelier de décaféination de Veracruz, à une nuit de camion. Le grain y perd sa caféine en huit heures de bain et garde ses huiles.",cup:"Cacao et amande, avec une pomme cuite en finale. En aveugle, personne à la boutique ne l’a jamais reconnu comme un déca."},{id:"marsac",name:"Mélange Marsac",short:"Mélange Marsac",country:"Brésil et Colombie",region:"Assemblage maison",farm:"Alta Vista et El Mirador",producer:"Assemblé à la brûlerie : 60 % Brésil, 40 % Colombie",altitude:1300,variety:"Mundo Novo, Caturra",process:"Espresso",processNote:"Les deux cafés sont torréfiés séparément puis assemblés.",harvest:"toute l’année",roast:.82,price250:920,pro:2400,status:"carte",notes:"chocolat noir, noix grillée, longue finale",tags:["chocolat noir","noix","caramel"],methods:["espresso","moka"],blurb:"Notre espresso, pensé pour tenir avec du lait.",story:"La recette n’a changé que deux fois depuis l’ouverture. Nadia Marsac torréfie le Brésil un peu plus loin que le Colombien, puis les assemble le lendemain, quand ils ont fini de dégazer.",cup:"Crème dense, chocolat noir et noix grillée. Au lait, il reste lisible jusqu’à un grand cappuccino."},{id:"kayanza",name:"Kayanza, Burundi",short:"Kayanza",country:"Burundi",region:"Province de Kayanza",farm:"Station de Gackowe",producer:"Jeanne Niyonzima et 600 caféiculteurs",altitude:1950,variety:"Bourbon rouge",process:"Lavé",processNote:"Trempage long à l’eau de source.",harvest:"mars à juin",roast:.6,price250:1220,pro:3500,status:"saison",notes:"thé noir, orange, cannelle",tags:["thé","agrume","cannelle"],methods:["v60","froid"],blurb:"Café de saison : droit, épicé, très désaltérant froid.",story:"Gackowe paie un second versement à ses caféiculteurs après la vente, selon la qualité livrée. Le nôtre a été de retour chaque année depuis trois saisons.",cup:"Thé noir et écorce d’orange, une pointe de cannelle. Superbe en infusion à froid."},{id:"copan",name:"Copán, Honduras",short:"Copán",country:"Honduras",region:"Copán, Santa Rita",farm:"Finca La Ceiba",producer:"Osman Cruz",altitude:1450,variety:"Pacas",process:"Miel",processNote:"Une partie du fruit reste sur le grain pendant le séchage.",harvest:"décembre à février",roast:.66,price250:990,pro:2850,status:"archive",notes:"miel, pomme, chocolat au lait",tags:["miel","pomme","chocolat au lait"],methods:["piston","v60"],blurb:"Lot du printemps dernier, épuisé.",story:"Osman Cruz faisait son premier « miel » ; nous avons pris les douze sacs.",cup:"Rond, mielleux, facile."},{id:"sidama",name:"Sidama, Éthiopie",short:"Sidama",country:"Éthiopie",region:"Sidama, Bensa",farm:"Station de Bensa",producer:"Collectif de Bensa",altitude:2100,variety:"Heirloom locales",process:"Lavé",processNote:"Fermentation de 36 heures, séchage sur lits.",harvest:"novembre à janvier",roast:.57,price250:1190,pro:3450,status:"archive",notes:"citron, jasmin, thé",tags:["agrume","jasmin","thé"],methods:["v60"],blurb:"Récolte précédente, épuisée.",story:"Le lot qui précédait le Guji sur notre carte.",cup:"Très floral, presque un thé."},{id:"tarrazu",name:"Tarrazú, Costa Rica",short:"Tarrazú",country:"Costa Rica",region:"Tarrazú, Santa María",farm:"Micro-moulin Don Eli",producer:"Carlos Montero",altitude:1900,variety:"Catuaí",process:"Miel noir",processNote:"Presque tout le fruit conservé, séchage lent à l’ombre.",harvest:"janvier à mars",roast:.64,price250:1350,pro:3900,status:"archive",notes:"cerise, sucre roux, cacao",tags:["cerise","sucre roux","cacao"],methods:["v60","aeropress"],blurb:"Petit lot d’été, épuisé.",story:"Quatre sacs seulement, réservés d’une année sur l’autre.",cup:"Gourmand, presque confit."}],Dd=[["Fruité",["fraise","cassis","prune","cerise","pomme","agrume"]],["Floral",["jasmin","thé"]],["Sucré",["miel","sucre roux","caramel","praline"]],["Chocolat",["cacao","chocolat au lait","chocolat noir"]],["Fruits secs",["noisette","amande","noix"]],["Épices",["cannelle"]]],pr=["Arôme","Saveur","Acidité","Corps","Finale","Équilibre"],qn=[{id:"v60",name:"Filtre à la main",tool:"Cône et filtre papier",ratio:16,dose:15,temp:93,grind:"Filtre, comme du sucre cristal",click:6,steps:[{s:30,t:"Rincez le filtre, versez le café, creusez un puits.",w:0},{s:45,t:"Versez de quoi mouiller tout le café et laissez gonfler.",w:.15},{s:45,t:"Versez en spirale, sans toucher le papier.",w:.5},{s:45,t:"Complétez par le centre.",w:.35},{s:45,t:"Laissez couler. Remuez la carafe avant de servir.",w:0}]},{id:"piston",name:"Piston",tool:"Cafetière à piston",ratio:15,dose:18,temp:94,grind:"Grosse, comme du gros sel",click:9,steps:[{s:20,t:"Ébouillantez la cafetière, versez le café.",w:0},{s:30,t:"Versez toute l’eau d’un geste.",w:1},{s:210,t:"Couvrez sans enfoncer. Patientez.",w:0},{s:30,t:"Cassez la croûte à la cuillère, écumez.",w:0},{s:20,t:"Enfoncez doucement et servez tout.",w:0}]},{id:"aeropress",name:"AeroPress",tool:"Seringue et microfiltre",ratio:13,dose:16,temp:88,grind:"Moyenne fine",click:4,steps:[{s:15,t:"Filtre rincé, café dans la chambre.",w:0},{s:15,t:"Versez l’eau jusqu’au repère.",w:1},{s:60,t:"Remuez trois tours, posez le piston.",w:0},{s:30,t:"Pressez lentement jusqu’au souffle.",w:0}]},{id:"moka",name:"Moka",tool:"Cafetière italienne",ratio:9,dose:16,temp:100,grind:"Fine, un peu plus grosse qu’un espresso",click:3,steps:[{s:30,t:"Eau chaude dans la base, jusqu’à la soupape.",w:1},{s:30,t:"Panier rempli à ras, sans tasser.",w:0},{s:150,t:"Feu doux, couvercle ouvert.",w:0},{s:30,t:"Au premier glouglou, retirez et passez la base sous l’eau froide.",w:0}]},{id:"espresso",name:"Espresso",tool:"Machine à levier ou à pompe",ratio:2.2,dose:18,temp:93,grind:"Très fine",click:1,steps:[{s:20,t:"Dosez, répartissez, tassez bien à plat.",w:0},{s:8,t:"Pré-infusion : la première goutte se fait attendre.",w:.1},{s:22,t:"Laissez couler en filet régulier.",w:.9},{s:10,t:"Arrêtez au poids, pas au volume.",w:0}]},{id:"froid",name:"Infusion à froid",tool:"Carafe et patience",ratio:8,dose:60,temp:8,grind:"Très grosse",click:10,steps:[{s:30,t:"Café et eau froide dans la carafe.",w:1},{s:30,t:"Remuez pour tout mouiller.",w:0},{s:43200,t:"Douze heures au réfrigérateur.",w:0},{s:120,t:"Filtrez. Allongez à votre goût.",w:0}]}],Cn=[{id:"nadia",name:"Nadia Marsac",role:"Torréfactrice, fondatrice",days:[1,2,3,4,5],hours:"7 h à 17 h",phone:"01 99 00 42 81"},{id:"theo",name:"Théo Ribes",role:"Apprenti torréfacteur",days:[1,3,5],hours:"8 h à 16 h",phone:"01 99 00 42 84"},{id:"yanis",name:"Yanis Belkacem",role:"Préparation et tournées",days:[2,3,4,6],hours:"8 h à 16 h",phone:"01 99 00 42 82"},{id:"lou",name:"Lou Ferrand",role:"Boutique et abonnés",days:[2,3,4,5,6],hours:"9 h à 19 h",phone:"01 99 00 42 83"}]});var um,dm,hm,fm,pm,mm,gm,vm,_m,ym,xm=He(()=>{um=[{id:"lumen",name:"Café Lumen",contact:"Inès Faradji",role:"Gérante",email:"bonjour@cafelumen.example",address:"54 rue de la Roquette",zip:"75011",since:-640,activity:"Café de quartier, 40 couverts",delay:30,day:4,every:1,standing:[["marsac",4],["huila",2]],machine:"Machine deux groupes à eux, moulin prêté",hours:"Livrer avant 8 h 30, par la porte cochère."},{id:"sabine",name:"Le Comptoir Sabine",contact:"Sabine Le Goff",role:"Propriétaire",email:"sabine@comptoirsabine.example",address:"9 rue Lamarck",zip:"75018",since:-510,activity:"Bar à vins et brunch",delay:30,day:2,every:2,standing:[["cerrado",3],["chiapas",1]],machine:"Cafetières à piston, service à table",hours:"Fermé le lundi. Sonner à la réserve."},{id:"orvet",name:"Maison Orvet",contact:"Paul Orvet",role:"Gérant",email:"commandes@maisonorvet.example",address:"30 rue de Bretagne",zip:"75003",since:-470,activity:"Salon de thé et pâtisserie",delay:30,day:6,every:2,standing:[["guji",1],["huila",3]],machine:"Espresso un groupe, moulin prêté",hours:"Déposer au comptoir pâtisserie, faire signer."},{id:"halles",name:"Cantine des Halles Vertes",contact:"Aminata Sow",role:"Cheffe de cantine",email:"cuisine@hallesvertes.example",address:"15 rue Montorgueil",zip:"75002",since:-430,activity:"Cantine d’entreprise, 180 cafés par jour",delay:45,day:4,every:1,standing:[["marsac",6]],machine:"Deux machines à filtre grand volume",hours:"Entrée des marchandises, avant 10 h."},{id:"lauriers",name:"Hôtel des Lauriers",contact:"Marc Duvernet",role:"Économe",email:"economat@hoteldeslauriers.example",address:"22 rue de Trévise",zip:"75009",since:-400,activity:"Hôtel 28 chambres, petit-déjeuner",delay:45,day:2,every:1,standing:[["cerrado",4],["chiapas",1]],machine:"Une machine et un moulin prêtés",hours:"Réception, demander l’économat."},{id:"pepin",name:"Atelier Pépin",contact:"Rosa Ventura",role:"Responsable du lieu",email:"accueil@atelierpepin.example",address:"7 rue de Marseille",zip:"75010",since:-330,activity:"Espace de travail partagé",delay:30,day:6,every:2,standing:[["huila",2],["chiapas",1]],machine:"Machine à grain prêtée",hours:"Code de la porte dans la fiche du livreur."},{id:"ostrea",name:"Restaurant Ostréa",contact:"Hugo Lantier",role:"Chef propriétaire",email:"hugo@ostrea.example",address:"41 rue Faidherbe",zip:"75011",since:-295,activity:"Table de la mer, service du soir",delay:30,day:4,every:2,standing:[["nyeri",1],["marsac",2]],machine:"Espresso un groupe à eux",hours:"Après 15 h seulement."},{id:"ciel",name:"Librairie Ciel Ouvert",contact:"Manon Petit",role:"Libraire",email:"manon@cielouvert.example",address:"18 rue des Pyrénées",zip:"75020",since:-240,activity:"Librairie avec coin café",delay:30,day:6,every:3,standing:[["huila",2]],machine:"Cafetière à filtre",hours:"Laisser derrière la caisse."},{id:"vertige",name:"Salle Vertige",contact:"Sam Ortega",role:"Responsable du bar",email:"bar@vertige.example",address:"105 rue de Belleville",zip:"75019",since:-190,activity:"Salle d’escalade et bar",delay:30,day:4,every:2,standing:[["marsac",3]],machine:"Espresso deux groupes, moulin prêté",hours:"Ouvre à 11 h, livrer après."},{id:"marelle",name:"Boulangerie La Marelle",contact:"Karim Hadj",role:"Artisan boulanger",email:"karim@lamarelle.example",address:"63 avenue Philippe-Auguste",zip:"75011",since:-52,activity:"Boulangerie, café à emporter",delay:30,day:2,every:1,standing:[["marsac",3],["cerrado",1]],machine:"Machine et moulin prêtés pour le lancement",hours:"Avant 6 h 30 : laisser dans le sas."},{id:"gambette",name:"Bistrot Gambette",contact:"Julie Roussel",role:"Gérante",email:"julie@bistrotgambette.example",address:"6 place Martin-Nadaud",zip:"75020",since:-380,activity:"Bistrot, en travaux",delay:30,day:4,every:1,standing:[["marsac",3]],machine:"Moulin repris pendant les travaux",hours:"Réouverture annoncée début février.",pausedFrom:-34},{id:"pivot",name:"Studio Pivot",contact:"Léa Dumont",role:"Office manager",email:"lea@studiopivot.example",address:"12 passage du Chantier",zip:"75012",since:-360,activity:"Agence, 25 personnes",delay:30,day:2,every:2,standing:[["huila",2]],machine:"Machine à grain, rendue",hours:"",lostFrom:-118,lostReason:"Passage en télétravail, bureaux rendus."}],dm=[["camille","Camille Vasseur","8 rue des Trois-Tonneliers","75011",-548,["huila",500,"Filtre",2,"velo"]],["adrien","Adrien Pellier","41 rue de la Folie-Regnault","75011",-455,["marsac",250,"Espresso",1,"velo"]],["lina","Lina Morel","23 rue Sedaine","75011",-5,["guji",250,"Filtre",2,"velo"]],["nour","Nour Benhamou","3 passage des Taillandiers","75011",-300,["marsac",500,"En grains",4,"velo"]],["julien","Julien Marchetti","19 rue Saint-Maur","75011",-268,["chiapas",500,"Moka",2,"velo"]],["elise","Élise Ravaud","112 avenue Parmentier","75011",-322,["nyeri",250,"Filtre",3,"colis"]],["thomas","Thomas Kerdraon","6 rue Oberkampf","75011",-390,["cerrado",1e3,"Piston",4,"retrait"]],["maia","Maïa Dorsel","27 rue de Charonne","75011",-415,["guji",250,"En grains",2,"colis"]],["sarah","Sarah Colineau","14 rue Jean-Pierre Timbaud","75011",-210,["huila",250,"Filtre",1,"velo"]],["bastien","Bastien Aubry","5 rue Keller","75011",-185,["marsac",1e3,"En grains",4,"velo"]],["clemence","Clémence Hardouin","37 rue des Boulets","75011",-520,["cerrado",500,"Piston",2,"retrait"]],["idris","Idris Benali","61 rue de Montreuil","75011",-150,["nyeri",250,"En grains",2,"velo"]],["pauline","Pauline Ferrec","2 cité Voltaire","75011",-340,["guji",500,"Filtre",3,"colis"]],["marius","Marius Delmas","88 rue Amelot","75011",-95,["chiapas",250,"Moka",2,"velo"]],["anouk","Anouk Serrat","16 rue Basfroi","75011",-275,["huila",500,"En grains",2,"retrait"]],["victor","Victor Lemaître","44 rue Popincourt","75011",-60,["marsac",500,"Espresso",3,"velo"]],["ines","Inès Kowalczyk","9 rue Pache","75011",-130,["cerrado",250,"Filtre",1,"velo"]],["hector","Hector Saillant","71 rue de la Fontaine-au-Roi","75011",-225,null],["jade","Jade Peyrat","30 rue Trousseau","75011",-405,null],["malik","Malik Cherif","4 rue Godefroy-Cavaignac","75011",-172,null],["oriane","Oriane Vidal","55 rue Léon-Frot","75011",-88,null],["remi","Rémi Costes","22 rue des Immeubles-Industriels","75011",-360,null],["solene","Solène Arnaud","13 rue Titon","75011",-44,null],["gaspard","Gaspard Imbert","50 rue Alexandre-Dumas","75020",-250,null],["noemie","Noémie Brossard","8 rue des Haies","75020",-133,null],["yasmine","Yasmine Ould","19 rue de Picpus","75012",-290,null],["florian","Florian Guérin","33 rue Crozatier","75012",-77,null],["lucie","Lucie Marchand","10 rue Saintonge","75003",-198,null]],hm=[["hector",-220,-96,"huila",250,"Déménagement à Nantes."],["jade",-400,-58,"guji",500,"Boit moins de café ; repassera à la boutique."],["remi",-350,-205,"cerrado",500,"A acheté une machine à capsules au bureau."],["gaspard",-245,-150,"marsac",250,"Trouvait le rythme trop rapproché."],["yasmine",-280,-21,"nyeri",250,"Pause pour un long voyage, reviendra au printemps."]],fm=[["e1","Moulin à meules plates 64 mm","ML-64-0182",129e3,"lumen",-600,-20,160],["e2","Moulin à meules plates 64 mm","ML-64-0207",129e3,"orvet",-455,-110,70],["e3","Machine à filtre double 2 × 1,8 L","MF-18-0031",184e3,"lauriers",-390,-44,138],["e4","Moulin à la demande 58 mm","MD-58-0094",74e3,"lauriers",-390,-44,138],["e5","Machine à grain professionnelle","MG-PR-0012",236e3,"pepin",-320,-170,12],["e6","Moulin à meules coniques 68 mm","MC-68-0056",148e3,"vertige",-182,-30,152],["e7","Machine espresso un groupe","ES-1G-0023",295e3,"marelle",-50,-8,82],["e8","Moulin à la demande 58 mm","MD-58-0121",74e3,"marelle",-50,-8,82],["e9","Moulin à meules plates 64 mm","ML-64-0165",129e3,null,-700,-30,150],["e10","Machine à grain professionnelle","MG-PR-0007",236e3,null,-700,-112,68],["o1","Tambour de torréfaction 12 kg","TB-12-2019",215e4,"maison",-2400,-16,14],["o2","Bac de refroidissement et cyclone","CY-12-2019",42e4,"maison",-2400,-5,9],["o3","Vélo cargo à assistance","VC-03-0448",56e4,"maison",-800,-40,50],["o4","Balance de conditionnement 15 kg","BA-15-0871",38e3,"maison",-900,-190,-6]],pm=[["camille","Mouture pour mon nouveau cône","clos",null,[["client",-64,"21:14","Bonsoir, j’ai changé de cône pour un modèle à fond plat et le café coule en deux minutes, c’est fade. Je règle quoi ?"],["nadia",-63,"08:02","Bonjour Camille. Avec un fond plat il faut moudre un peu plus fin. Je note « filtre fin » sur votre abonnement, et essayez 15 g pour 240 g d’eau."],["client",-59,"20:40","Trois minutes dix, et la prune est revenue. Merci !"]]],["camille","Nouvelle récolte du Huila","ouvert","lot",[["nadia",-9,"17:30","La nouvelle récolte de la famille Ordóñez est arrivée. Elle sera dans votre prochain colis, un peu plus sur la prune que la précédente."],["client",-8,"08:12","Hâte. Vous pourrez me dire la date de torréfaction ?"],["lou",-8,"10:05","Elle est inscrite sur le paquet, et dans « Mes cafés » avec la courbe de la fournée."]]],["camille","Absente pendant les fêtes","clos",null,[["client",-371,"12:00","Je ne serai pas là entre le 24 et le 2, pouvez-vous sauter la livraison ?"],["lou",-371,"14:22","C’est fait, reprise le 7 janvier. Bonnes fêtes !"]]],["adrien","Paquet arrivé ouvert","clos","facture",[["client",-41,"18:47","Bonjour, le paquet de ce matin était décousu sur le côté, une bonne partie des grains était dans le carton."],["yanis",-41,"19:10","Désolé Adrien, la sangle du vélo l’a sans doute accroché. Je vous en repasse un demain et on vous rembourse celui-ci."],["lou",-40,"09:15","L’avoir est dans vos règlements. Le nouveau paquet part avec la tournée de 10 h."],["client",-39,"08:30","Reçu, nickel. Merci pour la réactivité."]]],["adrien","Réglage espresso","ouvert",null,[["client",-3,"07:55","Depuis la dernière fournée je tire en 19 secondes au lieu de 28. Même réglage de moulin."],["nadia",-2,"08:20","La fournée est plus fraîche que d’habitude, elle dégaze encore. Serrez d’un cran et laissez le paquet ouvert une nuit."]]],["lina","Bienvenue","ouvert",null,[["lou",-5,"16:05","Bienvenue Lina ! Votre premier Guji part à la prochaine tournée. Vous buvez plutôt le matin ou toute la journée ? Ça m’aide à régler le rythme."],["client",-4,"19:30","Merci ! Deux tasses le matin, parfois une l’après-midi le week-end. J’ai un cône en céramique."],["lou",-3,"09:40","Alors 250 g toutes les deux semaines, c’est juste ce qu’il faut. Le guide « Filtre à la main » dans Recettes est fait pour votre cône."]]],["lumen","Un kilo de déca en plus","ouvert",null,[["client",-1,"22:10","On peut ajouter un kilo de déca à la livraison de cette semaine ?"]]],["lumen","Carte filtre de janvier","ouvert","devis",[["nadia",-3,"15:00","Inès, voici de quoi faire deux cafés d’invité en janvier : le Guji et le Nyeri. Devis joint."],["client",-2,"11:20","J’adore l’idée. Je le signe après l’inventaire."]]],["lumen","Moulin qui chauffe","clos","materiel",[["client",-26,"10:14","Le moulin chauffe beaucoup pendant le coup de feu et la mouture part dans tous les sens."],["nadia",-25,"08:00","Les meules ont 600 kg au compteur. Je passe les changer mardi à 15 h."],["nadia",-20,"16:40","Meules neuves posées, réglage refait sur le Marsac : 18 g, 36 g en tasse, 27 secondes."]]],["sabine","Cerrado éventé","clos","facture",[["client",-48,"12:30","Le dernier Cerrado n’a aucun parfum, on dirait qu’il a pris l’air."],["nadia",-47,"09:00","La valve d’un sac était mal soudée. Je reprends les trois kilos et je vous fais un avoir."],["client",-45,"17:05","Merci Nadia, le remplacement est parfait."]]],["orvet","Factures en attente","ouvert","facture",[["lou",-2,"10:00","Bonjour M. Orvet, deux factures sont passées leur échéance. Un virement cette semaine nous arrangerait bien."],["client",-1,"18:20","Changement de banque chez nous, tout part avant la fin du mois."]]],["halles","Fermeture de fin d’année","ouvert",null,[["client",-6,"09:30","La cantine ferme du 28 au 1er. Pas de livraison cette semaine-là, et doublez celle d’avant ?"],["yanis",-6,"14:00","Noté : 12 kg de Marsac jeudi, rien la semaine suivante."]]],["lauriers","Petit-déjeuner de Noël","clos",null,[["client",-16,"16:45","Nous serons complets du 23 au 27. Pouvez-vous prévoir plus large ?"],["nadia",-15,"08:30","J’ajoute 2 kg de Cerrado mardi et je passe détartrer la machine à filtre avant."]]],["marelle","Formation de l’équipe","ouvert","rdv",[["client",-13,"05:50","Mes deux vendeuses font mousser le lait n’importe comment, vous auriez un créneau ?"],["nadia",-12,"07:15","Oui, chez vous après la fermeture. Je réserve mardi 29 à 15 h, deux heures."]]],["vertige","Affluence du samedi","clos",null,[["client",-33,"23:40","On a manqué de café samedi soir, la compétition a rempli la salle."],["yanis",-32,"09:10","Je passe la commande à 3 kg tous les quinze jours, au lieu de 2."]]],["elise","Colis en retard","clos",null,[["client",-88,"19:00","Le suivi du colis n’a pas bougé depuis mardi."],["lou",-87,"09:30","Il était bloqué au centre de tri. Livré ce matin d’après le transporteur ; dites-moi s’il manque quelque chose."]]],["julien","Passer en grains","ouvert",null,[["client",-5,"13:12","On m’offre un moulin à Noël, je pourrai recevoir en grains à partir de janvier ?"]]]],mm=[["lumen",-20,"nadia","Meules changées. Inès veut tester un café d’invité chaque trimestre : proposer le Kayanza en mars."],["lumen",-190,"yanis","La porte cochère est fermée le jeudi matin depuis les travaux de la voisine : passer par la salle."],["sabine",-45,"nadia","Avoir fait pour la valve défectueuse. Vérifier le lot de sacs 1 kg reçu le mois dernier."],["orvet",-1,"lou","Promesse de virement avant la fin du mois. Ne pas bloquer la livraison, mais relancer le 2."],["halles",-60,"lou","La comptabilité paie à 45 jours fin de mois : ne pas s’inquiéter avant le 15."],["lauriers",-44,"nadia","Détartrage fait. Le réservoir de la machine à filtre a un joint qui fatigue, pièce commandée."],["marelle",-50,"nadia","Très motivé. Moulin et machine prêtés six mois, à revoir en mai selon le volume (objectif 4 kg par semaine)."],["gambette",-34,"yanis","Travaux de cuisine : moulin repris et rangé à l’atelier. Rappeler Julie mi-janvier."],["pivot",-118,"lou","Bureaux rendus. Garder le contact : Léa cherche des cadeaux d’entreprise pour juin."],["camille",-400,"lou","Passe à la boutique le samedi. Aime qu’on lui raconte l’origine."],["adrien",-40,"yanis","Code de l’immeuble changé. Laisser au gardien si absent."],["thomas",-90,"lou","Retire le premier samedi du mois, souvent avec ses enfants."]],gm=[["Relancer Maison Orvet pour les deux factures","orvet","lou",0],["Rappeler Julie pour la réouverture du bistrot","gambette","yanis",22],["Commander un joint pour la machine à filtre","lauriers","nadia",-2],["Étalonner la balance de conditionnement",null,"theo",-6],["Ramoner la cheminée du tambour",null,"nadia",14],["Préparer le devis de la Librairie Les Marges",null,"nadia",1],["Proposer le Kayanza à Café Lumen","lumen","nadia",75],["Passer la commande de sacs kraft 250 g",null,"lou",3],["Confirmer l’arrivée du Sidama avec l’importateur",null,"nadia",5],["Refaire l’ardoise des cafés en boutique",null,"lou",-1],["Relever les compteurs des moulins prêtés",null,"yanis",9]],vm=[["rappel","Rappel de facture","Votre facture {numero}",`Bonjour {prenom},

La facture {numero} de {montant} arrivait à échéance le {echeance}. Pouvez-vous me confirmer la date du virement ?

Merci, et à très vite.`],["fournee","Fournée du jour","Votre café sort du tambour",`Bonjour {prenom},

Votre {cafe} a été torréfié ce matin. Il part à la prochaine tournée.

Bonne dégustation.`],["bienvenue","Bienvenue","Bienvenue à la brûlerie",`Bonjour {prenom},

Merci et bienvenue. Dites-moi comment vous préparez votre café, je réglerai la mouture au plus juste.`],["fermeture","Fermeture annuelle","Fermeture de la brûlerie",`Bonjour {prenom},

La brûlerie sera fermée du 3 au 17 août. Votre dernière livraison partira le 1er ; nous doublons la quantité si vous le souhaitez.`],["visite","Visite d’entretien","Entretien de votre matériel",`Bonjour {prenom},

L’entretien de votre matériel approche. Quel créneau vous arrange la semaine prochaine ?`]],_m=[["camille",-4,"huila","v60",5,["prune","caramel"],"Le meilleur Huila depuis longtemps. Prune très nette en refroidissant."],["camille",-19,"huila","v60",4,["caramel","noisette"],"15 g pour 240 g, 3 min 10."],["camille",-47,"kayanza","froid",5,["thé","agrume"],"En infusion à froid avec une rondelle d’orange."],["camille",-75,"huila","piston",3,["chocolat au lait"],"Trop lourd au piston pour moi."],["camille",-131,"copan","v60",4,["miel","pomme"],"Doux, facile. Je le reprendrais."],["camille",-188,"guji","v60",5,["fraise","jasmin"],"On dirait de la confiture de fraise. Incroyable."],["camille",-262,"tarrazu","aeropress",4,["cerise","cacao"],"Petit lot offert pour mes un an."],["camille",-340,"cerrado","v60",2,["noisette"],"Un peu plat en filtre."],["camille",-421,"sidama","v60",4,["jasmin","agrume"],"Très floral."],["adrien",-6,"marsac","espresso",4,["chocolat noir","noix"],"Crème épaisse, mais coule vite cette semaine."],["adrien",-55,"marsac","espresso",5,["chocolat noir","caramel"],"18 g, 38 g, 28 s. Parfait."],["adrien",-120,"cerrado","moka",4,["praline","noisette"],"En moka le dimanche."],["adrien",-210,"chiapas","espresso",3,["cacao"],"Bien pour le soir, un peu court."],["adrien",-300,"marsac","moka",4,["chocolat noir"],"Fiable."],["maia",-23,"guji","aeropress",5,["fraise","miel"],"Recette inversée, 90 secondes."],["clemence",-31,"cerrado","piston",4,["praline","chocolat au lait"],"Avec un peu de lait le matin."],["nour",-16,"marsac","moka",4,["noix"],"Toute la famille en boit."]],ym={guji:[[8.6,8.4,8.2,7.4,8.1,8.3],"Fraise mûre et fleurs blanches à froid. Deux défauts mineurs sur 300 g, sans effet en tasse."],nyeri:[[8.4,8.6,8.8,7.6,8.3,8],"Cassis très net, acidité longue. Surveiller le séchage : un sac plus herbacé."],huila:[[7.8,8,7.6,8,7.7,8.2],"Caramel et fruit à noyau, tasse propre et régulière d’un bol à l’autre."],cerrado:[[7.4,7.6,6.4,8.4,7.3,7.9],"Corps ample, noisette grillée. Acidité faible, comme attendu."],chiapas:[[7.3,7.4,6.6,7.8,7,7.6],"Cacao franc. Légère note de carton à chaud, disparaît en refroidissant."],marsac:[[7.6,7.8,6,8.6,8.1,7.8],"Base brésilienne très stable, finale longue après assemblage."],kayanza:[[8.2,8.3,8,7.5,8,8.1],"Thé noir et agrume, sucre présent."],copan:[[7.8,7.9,7,7.8,7.5,8],"Miel et pomme cuite."],sidama:[[8.5,8.3,8.4,7,8,8.1],"Jasmin, citron, corps léger."],tarrazu:[[8.4,8.6,7.9,8.2,8.4,8.2],"Cerise confite, très sucré."]}});function Ld(n){let e=J(),t=P=>Ee(e,P),i=4211,s=()=>(i=i*48271%2147483647)/2147483647,r=P=>P[Math.floor(s()*P.length)],a=(P,$)=>P*(1-$+s()*2*$),o=0,c=P=>`${P}${++o}`,l=P=>{let $=P.slice(5);return $>="08-03"&&$<="08-16"},u={version:n,seedDay:e,seq:{order:0,invoice:0,quote:310,id:1,credit:0,roast:0},settings:{freeShipping:4e3,shipping:490,subDiscount:10,proDelay:30,roastCapacity:12},coffees:structuredClone(cm),clients:[],greenLots:[],profiles:[],roasts:[],batches:[],orders:[],subscriptions:[],ended:[],quotes:[],requests:[],invoices:[],credits:[],tours:[],threads:[],notes:[],tasks:[],templates:[],equipment:[],appointments:[],journal:[],planned:[],archive:[],log:[],cart:[],currentClientId:"camille"},h=new Map(u.coffees.map(P=>[P.id,P])),d=new Map,f=P=>h.get(P),m=P=>d.get(P)||(u.clients.forEach($=>d.set($.id,$)),d.get(P)),p=P=>`01 99 00 ${String((P*7+11)%100).padStart(2,"0")} ${String((P*13+29)%100).padStart(2,"0")}`;um.forEach((P,$)=>u.clients.push({id:P.id,type:"pro",name:P.name,contact:P.contact,email:P.email,phone:p($),address:P.address,zip:P.zip,city:"Paris",since:t(P.since),pro:{role:P.role,activity:P.activity,delay:P.delay,discount:0,day:P.day,every:P.every,standing:P.standing.map(([se,Y])=>({coffeeId:se,kg:Y})),machine:P.machine,hours:P.hours,status:P.lostFrom?"perdu":P.pausedFrom?"pause":"actif",until:P.lostFrom?t(P.lostFrom):P.pausedFrom?t(P.pausedFrom):null,lostReason:P.lostReason||""}}));let v=["Moulin manuel à meules coniques","Moulin électrique à meules plates","Pas de moulin, café moulu à la brûlerie"],g={Filtre:"v60",Espresso:"espresso",Moka:"moka",Piston:"piston","En grains":"aeropress"};dm.forEach(([P,$,se,Y,_e,te],re)=>{let ee=P==="camille"?"camille@vasseur.example":`${$.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z]+/g,".")}@courriel.example`;if(u.clients.push({id:P,type:"particulier",name:$,contact:$,email:ee,phone:p(re+20),address:se,zip:Y,city:"Paris",since:t(_e),prefs:{method:g[te==null?void 0:te[2]]||r(["v60","piston","moka","espresso"]),grinder:P==="camille"?v[0]:r(v),cups:P==="lina"?2:2+re%3,note:P==="camille"?"Sonner deux fois, l’interphone est capricieux.":P==="lina"?"Boîte aux lettres assez large pour 250 g.":"",notify:{roast:!0,delivery:!0,news:P!=="adrien"}}}),te){let[he,I,w,G,de]=te;u.subscriptions.push({id:`s-${P}`,clientId:P,coffeeId:he,format:I,grind:w,every:G,mode:de,plan:P==="maia"?"rotation":P==="pauline"?"surprise":"fixe",rotation:P==="maia"?["guji","nyeri","kayanza"]:[],overrides:{},nextDate:null,paused:P==="clemence",since:t(_e)})}}),hm.forEach(([P,$,se,Y,_e,te])=>u.ended.push({clientId:P,since:t($),until:t(se),coffeeId:Y,format:_e,reason:te}));let b=t(-nx),M=[],y=(P,$)=>{let se=sx[P];if(!se)return P;let Y=yt($,e);return Y>=se[0]&&Y<=se[1]?P:rx[P]},T=(P,$)=>{let se=P;for(;bn(se)!==$;)se=Ee(se,1);return se},E=P=>kn(P)?ni(Ee(P,1)):P;u.clients.filter(P=>P.type==="pro").forEach(P=>{let $=P.pro;for(let se=T(P.since>b?P.since:b,$.day);se<e&&!($.until&&se>=$.until);se=Ee(se,7*$.every)){let Y=E(se);if(l(Y)||Y>=e)continue;let _e=$.standing.map(({coffeeId:te,kg:re})=>({coffeeId:y(te,Y),format:1e3,qty:Math.max(1,re+(s()<.14?1:s()<.1?-1:0)),grind:"En grains"}));M.push({date:Y,clientId:P.id,lines:_e,channel:"pro",mode:"velo",order:Ee(Y,-3)})}});let x=(P,$,se,Y,_e,te,re,ee)=>{let he=0;for(let I=re>b?re:b;I<ee&&I<e;I=Ee(I,7*_e),he++){let w=ni(I);w>=e||w>=ee||l(w)||he>2&&s()<.04||M.push({date:w,clientId:P,lines:[{coffeeId:y($(he),w),format:se,qty:1,grind:Y}],channel:"abonnement",mode:te,order:Ee(w,-1)})}};u.subscriptions.forEach(P=>{let $=m(P.clientId);if(P.clientId==="lina")return;let se=["huila","cerrado","guji","nyeri","chiapas","kayanza"];x($.id,Y=>P.plan==="rotation"?P.rotation[Y%P.rotation.length]:P.plan==="surprise"?se[Y%se.length]:P.coffeeId,P.format,P.grind,P.every,P.mode,$.since,P.paused?t(-40):e)}),u.ended.forEach(P=>x(P.clientId,()=>P.coffeeId,P.format,"En grains",2,"velo",P.since,P.until));for(let[P,$,se]of[[-425,"sidama",250],[-345,"cerrado",250],[-266,"tarrazu",250],[-134,"copan",250],[-192,"guji",250],[-79,"huila",250],[-50,"kayanza",250]]){let Y=ni(t(P));M.push({date:Y,clientId:"camille",lines:[{coffeeId:$,format:se,qty:1,grind:"Filtre"}],channel:"site",mode:"retrait",order:Y})}let S=u.clients.filter(P=>P.type==="particulier"&&P.id!=="lina");for(let P=b;P<e;P=Ee(P,1)){if(bn(P)===0||bn(P)===1||kn(P)||l(P))continue;let $=s()<.36?1:s()<.08?2:0;for(let se=0;se<$;se++){let Y=r(S.filter(re=>re.since<=P));if(!Y)continue;let _e=["guji","nyeri","huila","cerrado","chiapas","marsac","kayanza"],te=[{coffeeId:y(r(_e),P),format:r([250,250,250,500,500,1e3]),qty:1,grind:r(["En grains","Filtre","Piston","Moka","Espresso"])}];s()<.22&&te.push({coffeeId:y(r(_e),P),format:250,qty:1,grind:te[0].grind}),M.push({date:P,clientId:Y.id,lines:te,channel:"site",mode:s()<.72?"retrait":"velo",order:P})}}let D={};u.coffees.forEach(P=>{let $=Math.round(202+(P.roast-.56)*54),se=Math.max(0,$-204),Y=[[0,62],[75,72],[270,62],[390,48+se*1.6],[480,41+se*2.2]];D[P.id]=Y,u.profiles.push({id:`p-${P.id}`,coffeeId:P.id,name:`${P.short}, référence`,schedule:Y,dropTemp:$,version:1,...fr(Y,$)})});let A={},F=(P,$,se)=>{var Y;return A[Y=`${P}${$}${se}`]||(A[Y]=fr(D[P].map(([_e,te])=>[_e,te+$]),se))},R=(P,$,se)=>{let Y=u.greenLots.find(_e=>_e.coffeeId===P&&_e.gramsLeft>=se&&_e.receivedAt<=$);return Y||L(P,Ee($,-4))},L=(P,$,se={})=>{let[Y,_e,te]=ax[P],[re,ee]=ym[P],he=u.greenLots.length,I={id:`lot${he+1}`,ref:`${P.slice(0,3).toUpperCase()}-${240+he*3}`,coffeeId:P,supplier:te,kgReceived:Y*1e3,gramsLeft:Y*1e3,costPerKg:Math.round(a(_e,.05)),transport:Math.round(a(62,.25)),orderedAt:Ee($,-52),receivedAt:$,bags:Y>=90?`${Math.round(Y/30)} sacs de 30 kg`:`${Math.ceil(Y/15)} cartons sous vide de 15 kg`,moisture:+a(10.9,.06).toFixed(1),density:Math.round(a(720,.04)),screen:r(["15 à 17","16 à 18","14 à 16"]),defects:Math.floor(s()*5),harvest:hn($).getFullYear()-(hn($).getMonth()<4?1:0),status:"en stock",cupping:{scores:re.map(w=>+Math.min(9.4,a(w,.025)).toFixed(1)),notes:ee,by:s()<.7?"nadia":"theo",date:Ee($,1)},...se};return u.greenLots.push(I),I},N={},V=P=>(N[P]||[]).reduce(($,se)=>$+se.remaining,0),U={},B=(P,$,se)=>{let Y=(U[$]=(U[$]||0)+1)-1,_e=R(P,$,se),te=u.profiles.find(Se=>Se.coffeeId===P),re=Math.round(s()*4-2),ee=te.dropTemp+Math.round(s()*4-2),he=F(P,re,ee),I=Li(ee,he.duration-he.fcAt),w=Math.round(se*(1-I/100)/10)*10;_e.gramsLeft-=se;let G=c("r"),de=420+Y*30,ne={id:G,code:`T${1e3+ ++u.seq.roast}`,coffeeId:P,greenLotId:_e.id,date:$,at:de,by:r(ox),charge:se,out:w,loss:I,duration:he.duration,fcAt:he.fcAt,dropTemp:ee,offset:re};s()<.14&&(ne.cupping={score:+a(8.1,.05).toFixed(1),by:"nadia",note:r(["Conforme au profil.","Plus sucré que la précédente, à garder.","Un peu court en finale : vider dix secondes plus tôt.","Très propre, fruit bien présent.","Légèrement boisé, surveiller le sac."])}),u.roasts.push(ne);let xe={id:`b${G}`,roastId:G,coffeeId:P,date:$,grams:w,remaining:w};return u.batches.push(xe),(N[P]||(N[P]=[])).push(xe),xe},j={};M.forEach(P=>{var $;return(j[$=P.date]||(j[$]=[])).push(P)});let k=(P,$,se)=>{let Y=0;for(let _e=0;_e<=se;_e++)for(let te of j[Ee($,_e)]||[])for(let re of te.lines)re.coffeeId===P&&(Y+=re.format*re.qty);return Y},Q=(P,$,se)=>{V(P)<$&&B(P,se,Math.min(12e3,Math.max(6e3,Math.ceil(($-V(P))/850)*1e3)));let Y=[],_e=$;for(let te of N[P]){if(!te.remaining)continue;let re=Math.min(_e,te.remaining);if(te.remaining-=re,_e-=re,Y.push({batchId:te.id,grams:re}),!_e)break}return Y},pe=(P,$)=>{let se=m(P.clientId),Y=P.lines.map(re=>({...re,unit:se.type==="pro"?Math.round(f(re.coffeeId).pro*re.format/1e3):Math.round(f(re.coffeeId).price250*ix[re.format]*(P.channel==="abonnement"?.9:1)/10)*10})),_e=Y.reduce((re,ee)=>re+ee.unit*ee.qty,0),te={id:c("o"),number:"",clientId:se.id,date:P.order<b?b:P.order,deliveryDate:P.date,status:$,lines:Y,shipping:se.type==="pro"||P.mode==="retrait"||_e>=4e3?0:490,channel:P.channel,mode:P.mode,allocations:[],invoiceId:null,tourId:null};return u.orders.push(te),te};for(let P=Ee(b,-12);P<e;P=Ee(P,1)){if(Gr.includes(bn(P))&&!kn(P)&&!l(P))for(let $ of u.coffees){let se=k($.id,Ee(P,1),4),Y=se+(se?700:0)-V($.id);for(let _e=Y;_e>300;_e-=1e4)B($.id,P,Math.min(12e3,Math.max(6e3,Math.ceil(_e/850)*1e3)))}for(let $ of j[P]||[]){let se=pe($,"livree");for(let Y of se.lines)se.allocations.push(...Q(Y.coffeeId,Y.format*Y.qty,P))}for(let $ of Object.values(N)){let se=Ee(P,-30);for(let Y of $)Y.remaining&&Y.date<se&&(Y.remaining=0,Y.note="Passé en dégustation à la boutique");for(;$.length&&!$[0].remaining;)$.shift()}}let fe=ni(Ee(e,1)),$e=(P,$,se=1,Y="En grains")=>({coffeeId:P,format:$,qty:se,grind:Y}),ue=[["lumen","prete","pro","velo",-2,fe,[$e("marsac",1e3,4),$e("huila",1e3,2)]],["halles","prete","pro","velo",-6,fe,[$e("marsac",1e3,12)]],["sabine","prete","pro","velo",-2,fe,[$e("cerrado",1e3,3)]],["julien","prete","abonnement","velo",-1,fe,[$e("chiapas",500,1,"Moka")]],["lauriers","a_preparer","pro","velo",-1,fe,[$e("cerrado",1e3,6),$e("chiapas",1e3,1)]],["nour","a_preparer","site","velo",-1,fe,[$e("guji",250,2,"Filtre"),$e("marsac",250,1,"Espresso")]],["orvet","a_preparer","pro","velo",-1,fe,[$e("guji",1e3,2),$e("huila",1e3,3)]],["lina","a_preparer","abonnement","velo",-1,fe,[$e("guji",250,1,"Filtre")]],["elise","a_preparer","site","retrait",0,ni(Ee(Wr(e),1)),[$e("nyeri",250,1,"Filtre"),$e("huila",500)]],["pepin","a_preparer","pro","velo",0,ni(Ee(fe,1)),[$e("nyeri",1e3,2),$e("chiapas",1e3,1)]],["marelle","a_preparer","pro","velo",0,ni(Ee(fe,1)),[$e("marsac",1e3,3),$e("cerrado",1e3,1)]]],Te={guji:750,nyeri:500,huila:9500,cerrado:11800,chiapas:4200,marsac:14200,kayanza:3200},Fe=ue.map(([P,$,se,Y,_e,te,re])=>({o:pe({clientId:P,lines:re,channel:se,mode:Y,order:t(_e),date:te},$),status:$})),je=(()=>{let P=t(-1);for(;!Gr.includes(bn(P))||kn(P);)P=Ee(P,-1);return P})();Object.entries(Te).forEach(([P,$])=>{let se=Fe.filter(Y=>Y.status==="prete").flatMap(Y=>Y.o.lines).filter(Y=>Y.coffeeId===P).reduce((Y,_e)=>Y+_e.format*_e.qty,0);for(;V(P)<$+se;)B(P,je,Math.min(12e3,Math.max(6e3,Math.ceil(($+se-V(P))/850)*1e3)))}),Fe.filter(P=>P.status==="prete").forEach(({o:P})=>P.lines.forEach($=>P.allocations.push(...Q($.coffeeId,$.format*$.qty,e)))),Object.entries(N).forEach(([P,$])=>{let se=V(P)-(Te[P]||0);for(let Y of $){if(se<=0)break;let _e=Math.min(Y.remaining,se);Y.remaining-=_e,se-=_e,_e&&(Y.note="Dégustations et boutique")}}),L("huila",t(-10),{supplier:"Coopérative Los Andes",remarks:"Nouvelle récolte de la famille Ordóñez."}),L("guji",t(-4)),L("nyeri",t(-6)),L("sidama",t(12),{status:"en route",gramsLeft:45e3,cupping:null,remarks:"Sur l’eau, dédouanement prévu au Havre."}),L("cerrado",t(33),{status:"en route",cupping:null,remarks:"Contrat signé sur échantillon."}),u.greenLots.forEach(P=>{P.status!=="en route"&&(P.status=P.gramsLeft<6e3?"épuisé":"en stock")}),u.roasts.sort((P,$)=>P.date.localeCompare($.date)||P.at-$.at).forEach((P,$)=>P.code=`T${1e3+$+1}`),u.orders.sort((P,$)=>P.date.localeCompare($.date)).forEach(P=>P.number=`BM-${++u.seq.order+400}`),u.orders.filter(P=>m(P.clientId).type==="particulier"||P.status==="livree").map(P=>({o:P,date:m(P.clientId).type==="pro"?P.deliveryDate:P.date})).sort((P,$)=>P.date.localeCompare($.date)).forEach(({o:P,date:$})=>{let se=m(P.clientId),Y=se.type==="pro",_e=P.lines.reduce((I,w)=>I+w.unit*w.qty,0)+P.shipping,te=Y?Math.round(_e*.055):_e-Math.round(_e/1.055),re={id:c("f"),number:`FA-${1200+ ++u.seq.invoice}`,clientId:se.id,orderId:P.id,date:$,dueDate:Y?Ee($,se.pro.delay):$,lines:P.lines,shipping:P.shipping,mode:Y?"ht":"ttc",ht:Y?_e:_e-te,tva:te,ttc:Y?_e+te:_e,payments:[],paidAt:null},ee=$;Y&&(ee=Ee(re.dueDate,Math.round(s()*12)-10),ee<$&&(ee=$)),se.id==="orvet"&&re.dueDate>t(-20)||ee>e||(re.payments.push({date:ee,amount:re.ttc,method:Y?r(["virement","virement","virement","chèque"]):P.channel==="abonnement"?"prélèvement":"carte"}),re.paidAt=ee),se.id==="orvet"&&!re.paidAt&&re.dueDate<e&&(re.reminders=[t(-2)]),u.invoices.push(re),P.invoiceId=re.id});let Qe=[...u.invoices].reverse().find(P=>P.clientId==="lauriers"&&!P.paidAt);Qe&&Qe.payments.push({date:t(-3),amount:Math.round(Qe.ttc/2),method:"virement"});let Xt=(P,$,se,Y)=>{let _e=[...u.invoices].reverse().find(ee=>ee.clientId===P&&ee.date<=t($));if(!_e)return;let te=Math.round(_e.ttc*se),re=te-Math.round(te/1.055);u.credits.push({id:c("av"),number:`AV-${++u.seq.credit+40}`,invoiceId:_e.id,clientId:P,date:t($+1),ttc:te,ht:te-re,tva:re,reason:Y}),_e.paidAt&&_e.payments.push({date:t($+2),amount:-te,method:"remboursement"})};Xt("adrien",-41,1,"Paquet arrivé ouvert, remplacé le lendemain."),Xt("sabine",-47,.75,"Trois kilos repris : valve de sac mal soudée.");let Ye=pe({clientId:"gambette",lines:[$e("marsac",1e3,3)],channel:"pro",mode:"velo",order:t(-37),date:t(-33)},"annulee");Ye.number=`BM-${++u.seq.order+400}`,Ye.note="Annulée par le bistrot : début des travaux.";let Mt={camille:3,adrien:1,maia:3};u.subscriptions.forEach(P=>{if(Mt[P.clientId])P.nextDate=ni(t(Mt[P.clientId]));else if(P.clientId==="lina")P.nextDate=ni(Ee(fe,13));else if(P.clientId==="julien")P.nextDate=ni(Ee(fe,13));else{let $=[...u.orders].reverse().find(Y=>Y.clientId===P.clientId&&Y.channel==="abonnement"),se=ni(Ee(($==null?void 0:$.deliveryDate)||t(-3),7*P.every));for(;se<=t(3);)se=ni(Ee(se,7));P.nextDate=se}});let St={};u.orders.filter(P=>P.mode==="velo"&&P.status==="livree"&&P.deliveryDate>t(-70)).forEach(P=>{var $;return(St[$=P.deliveryDate]||(St[$]=[])).push(P)}),Object.keys(St).sort().forEach(P=>{let $={id:c("t"),date:P,driver:"yanis",start:540,stops:St[P].map(se=>se.id),status:"terminee",km:+(6+St[P].length*1.7).toFixed(1)};St[P].forEach(se=>se.tourId=$.id),u.tours.push($)});let dt=u.orders.filter(P=>P.deliveryDate===fe&&P.mode==="velo"&&P.status!=="livree"&&P.status!=="annulee");u.tours.push({id:"t-next",date:fe,driver:"yanis",start:540,stops:dt.map(P=>P.id),status:"prevue"}),dt.forEach(P=>P.tourId="t-next");let Gt=(P,$)=>({coffeeId:P,format:1e3,qty:$,grind:"En grains",unit:f(P).pro});u.requests.push({id:"q1",date:t(-1),name:"Librairie-café Les Marges",contact:"Clara Vinet",email:"clara@lesmarges.example",phone:"01 99 00 58 12",kg:4,coffees:"Huila et un filtre",message:"Nous ouvrons un coin café en janvier, machine à filtre et espresso une tête. Que conseillez-vous ?",status:"nouvelle",clientId:null},{id:"q2",date:t(-6),name:"Traiteur Oustau",contact:"Bastien Oustau",email:"contact@traiteuroustau.example",phone:"01 99 00 71 40",kg:8,coffees:"Espresso",message:"Pour nos buffets d’entreprise, livraison le jeudi.",status:"devis",clientId:null},{id:"q3",date:t(-60),name:"Coiffeur Les Ciseaux",contact:"Théa Morin",email:"bonjour@lesciseaux.example",phone:"01 99 00 33 08",kg:1,coffees:"Filtre",message:"Du café pour les clientes pendant la pose.",status:"perdue",clientId:null,lost:"A pris des dosettes, moins de vaisselle."},{id:"q4",date:t(-55),name:"Boulangerie La Marelle",contact:"Karim Hadj",email:"karim@lamarelle.example",phone:"01 99 00 74 16",kg:4,coffees:"Espresso",message:"Je lance le café à emporter le mois prochain.",status:"gagnee",clientId:"marelle"});let kt=P=>u.quotes.push({id:c("d"),number:`DV-${++u.seq.quote}`,requestId:null,clientId:null,note:"",...P});kt({requestId:"q4",clientId:"marelle",date:t(-54),validUntil:t(-24),lines:[Gt("marsac",3),Gt("cerrado",1)],status:"accepte",note:"Machine et deux moulins prêtés six mois. Formation de l’équipe offerte."}),kt({requestId:"q3",date:t(-58),validUntil:t(-28),lines:[Gt("huila",1)],status:"refuse"}),kt({clientId:"vertige",date:t(-31),validUntil:t(-1),lines:[Gt("marsac",3)],status:"accepte",note:"Passage à 3 kg tous les quinze jours."}),kt({requestId:"q2",date:t(-4),validUntil:t(26),lines:[Gt("marsac",8)],status:"envoye",note:"Livraison à vélo offerte à partir de 5 kg. Moulin prêté la première année."}),kt({clientId:"lumen",date:t(-3),validUntil:t(27),lines:[Gt("guji",2),Gt("nyeri",2)],status:"envoye",note:"Deux cafés d’invité pour votre carte filtre de janvier."}),pm.forEach(([P,$,se,Y,_e])=>{let te={id:c("th"),clientId:P,subject:$,status:se,messages:[]};if(_e.forEach(([re,ee,he,I],w)=>{let G=re==="client"?"client":"marsac",ne=w===_e.length-1&&se==="ouvert"&&(G==="client"&&["lumen","julien"].includes(P)||G==="marsac"&&P==="adrien");te.messages.push({id:c("m"),from:G,by:G==="client"?null:re,date:t(ee),time:he,text:I,readAt:ne?null:t(Math.min(0,ee+1)),attach:null})}),Y){let re=te.messages.find(he=>he.from==="marsac")||te.messages[0],ee=Y==="facture"?u.invoices.filter(he=>he.clientId===P&&he.date<=re.date).at(-1):Y==="devis"?u.quotes.find(he=>he.clientId===P&&he.status==="envoye"):Y==="lot"?u.greenLots.find(he=>he.coffeeId==="huila"&&he.receivedAt===t(-10)):null;ee&&(re.attach={kind:Y,id:ee.id})}u.threads.push(te)}),mm.forEach(([P,$,se,Y])=>u.notes.push({id:c("n"),clientId:P,date:t($),by:se,text:Y})),gm.forEach(([P,$,se,Y])=>u.tasks.push({id:c("k"),title:P,clientId:$,assignee:se,due:t(Y),done:!1})),[["Envoyer les nouveaux tarifs aux professionnels",null,"lou",-20],["Changer les meules du moulin de Café Lumen","lumen","nadia",-20],["Détartrer la machine à filtre de l’hôtel","lauriers","nadia",-44]].forEach(([P,$,se,Y])=>u.tasks.push({id:c("k"),title:P,clientId:$,assignee:se,due:t(Y),done:!0,doneAt:t(Y)})),vm.forEach(([P,$,se,Y])=>u.templates.push({id:P,name:$,subject:se,text:Y})),fm.forEach(([P,$,se,Y,_e,te,re,ee])=>{let he=_e==="maison",I=[{date:t(te),by:"nadia",text:he?"Mise en service.":_e?"Installé et réglé sur place.":"Acheté, en réserve à l’atelier."}];re>te&&I.push({date:t(re),by:P.startsWith("o")&&P!=="o1"?"yanis":"nadia",text:{o1:"Cheminée ramonée, sonde vérifiée.",o2:"Cyclone vidé, grille brossée.",o3:"Plaquettes de frein changées.",o4:"Étalonnage avec masse de 5 kg.",e1:"Meules neuves, réglage refait.",e7:"Réglage après la première semaine.",e3:"Détartrage complet."}[P]||"Nettoyage des meules et contrôle."}),u.equipment.push({id:P,label:$,serial:se,value:Y,clientId:he?null:_e,own:he,since:t(te),status:he?"à la brûlerie":_e?"chez le client":"en réserve",nextService:t(ee),log:I})}),u.equipment.find(P=>P.id==="e2").status="chez le client";let jt=(P,$,se,Y,_e,te,re={})=>u.appointments.push({id:c("a"),date:t(P),at:$,duration:se,kind:Y,name:_e,clientId:te,requestId:null,by:"nadia",place:"À la brûlerie",prep:"",report:"",...re});jt(-55,900,60,"degustation","Boulangerie La Marelle","marelle",{report:"Karim retient le Mélange Marsac. Devis demandé."}),jt(-50,840,120,"installation","Boulangerie La Marelle","marelle",{place:"Chez eux",report:"Machine et moulin installés, 18 g pour 36 g réglés."}),jt(-44,600,60,"entretien","Hôtel des Lauriers","lauriers",{place:"Chez eux",report:"Détartrage fait, joint du réservoir à remplacer."}),jt(-30,660,60,"visite","Salle Vertige","vertige",{place:"Chez eux",report:"Volume revu à la hausse : 3 kg par quinzaine."}),jt(-20,900,60,"entretien","Café Lumen","lumen",{place:"Chez eux",report:"Meules changées, extraction réglée à 27 secondes."}),jt(-12,960,60,"degustation","Camille Vasseur","camille",{report:"Atelier filtre : repart avec du Huila et un nouveau réglage."});let Ft=P=>{let $=t(P);for(;![2,4].includes(bn($))||kn($);)$=Ee($,1);return Math.round((hn($)-hn(e))/864e5)};jt(Ft(1),600,60,"degustation","Librairie-café Les Marges",null,{requestId:"q1",prep:"Sortir Huila, Guji et Kayanza. Prévoir la machine à filtre."}),jt(Ft(5),900,120,"formation","Boulangerie La Marelle","marelle",{place:"Chez eux",prep:"Lait entier, pichets, fiche mousse. Deux personnes."}),jt(Ft(6),900,60,"degustation","Traiteur Oustau",null,{requestId:"q2",prep:"Espresso Marsac et Cerrado, comparer au lait."}),jt(Ft(13),660,60,"entretien","Atelier Pépin","pepin",{place:"Chez eux",prep:"Kit de joints et brosse de groupe."});let yn=t(2);for(;bn(yn)!==6;)yn=Ee(yn,1);jt(Math.round((hn(Ee(yn,14))-hn(e))/864e5),960,90,"atelier","Atelier filtre du samedi","camille",{prep:"Venez avec votre moulin, on règle ensemble."}),_m.forEach(([P,$,se,Y,_e,te,re])=>{let ee=[...u.orders].reverse().find(he=>he.clientId===P&&he.date<=t($)&&he.lines.some(I=>I.coffeeId===se));u.journal.push({id:c("j"),clientId:P,coffeeId:se,date:t($),method:Y,rating:_e,tags:te,note:re,orderId:(ee==null?void 0:ee.id)||null})});let Kt=Wr(e);[[["guji",10],["huila",12]],[["marsac",12],["nyeri",8],["cerrado",12]],[["marsac",12],["huila",10],["chiapas",8]],[["guji",8],["cerrado",12]]].forEach(P=>{P.forEach(([$,se],Y)=>u.planned.push({id:c("pl"),date:Kt,at:480+Y*30,coffeeId:$,charge:se*1e3,by:Y%2?"theo":"nadia"})),Kt=Wr(Ee(Kt,1))});let Un=hn(e);for(let P=25;P>=14;P--){let $=new Date(Un.getFullYear(),Un.getMonth()-P,15),se=[1.08,1.02,1,.97,.94,.9,.82,.62,.96,1.05,1.1,1.22][$.getMonth()],Y=.62+(25-P)*.022;u.archive.push({month:`${$.getFullYear()}-${String($.getMonth()+1).padStart(2,"0")}`,pro:Math.round(a(33e4,.08)*se*Y),boutique:Math.round(a(62e3,.15)*se*Y),abo:Math.round(a(56e3,.1)*se*Y),kg:Math.round(a(15e4,.08)*se*Y),gained:1+Math.floor(s()*4),lost:Math.floor(s()*2)})}return u.seq.id=o,u}var nx,ix,sx,rx,ax,ox,bm=He(()=>{pt();Rn();Qa();ii();xm();nx=430,ix={250:1,500:1.9,1e3:3.6},sx={guji:[-250,999],sidama:[-500,-251],kayanza:[-270,999],copan:[-240,-100],tarrazu:[-290,-225]},rx={guji:"sidama",sidama:"guji",kayanza:"nyeri",copan:"huila",tarrazu:"huila"},ax={guji:[60,1190,"Comptoir Abyssin"],nyeri:[40,1370,"Équateur Négoce"],huila:[90,870,"Coopérative Los Andes"],cerrado:[110,645,"Fazenda Alta Vista"],chiapas:[40,995,"Sierra Verde Import"],marsac:[150,725,"Assemblage Brésil et Colombie"],kayanza:[30,1260,"Grands Lacs Café"],copan:[30,905,"Sierra Verde Import"],sidama:[45,1210,"Comptoir Abyssin"],tarrazu:[15,1580,"Équateur Négoce"]},ox=["nadia","nadia","theo"]});var kd,Nd,Fd,Mm,ji,eo,Od,Ud,Dl,Sm,Tm,ke,Am,Bd=He(()=>{bm();pt();kd="venio-demo-13-torrefacteur",Nd=12,Fd=new Set,Mm=()=>{try{let n=JSON.parse(localStorage.getItem(kd));if(n&&n.version===Nd&&yt(J(),n.seedDay)<7)return n}catch{}return Ld(Nd)},ji=Mm(),eo=0,Od=()=>{eo=0;try{localStorage.setItem(kd,JSON.stringify(ji))}catch{}},Ud=()=>{eo||(eo=setTimeout(Od,30))};Ud();Dl=()=>Fd.forEach(n=>n(ji)),Sm=()=>ji,Tm=n=>(Fd.add(n),()=>Fd.delete(n)),ke=n=>{let e=ji,t=structuredClone(ji),i=n(t);return ji=t,Ud(),Dl(),{result:i,undo:()=>ji!==t?!1:(ji=e,Ud(),Dl(),!0)}},Am=()=>{ji=Ld(Nd),Od(),Dl()};try{window.addEventListener("pagehide",()=>{eo&&(clearTimeout(eo),Od())}),window.addEventListener("storage",n=>{n.key===kd&&(ji=Mm(),Dl())})}catch{}});function ct({title:n,onClose:e,children:t,wide:i,side:s}){let r=en(null),a=en(e);return a.current=e,_t(()=>{let o=document.activeElement,c=r.current;(c.querySelector("[data-autofocus]")||c.querySelector("input,select,textarea")||c).focus({preventScroll:!0});let l=u=>{let h=[...document.querySelectorAll(".veil")];if(h[h.length-1]!==c.parentNode||(u.key==="Escape"&&(u.stopPropagation(),a.current()),u.key!=="Tab"))return;let d=[...c.querySelectorAll(cx)].filter(m=>m.offsetParent!==null);if(!d.length)return;let f=d.indexOf(document.activeElement);u.shiftKey&&f<=0?(u.preventDefault(),d[d.length-1].focus()):!u.shiftKey&&f===d.length-1&&(u.preventDefault(),d[0].focus())};return document.addEventListener("keydown",l),document.documentElement.classList.add("locked"),()=>{var u;document.removeEventListener("keydown",l),document.querySelectorAll(".veil").length<1&&document.documentElement.classList.remove("locked"),(u=o==null?void 0:o.focus)==null||u.call(o,{preventScroll:!0})}},[]),_`<div class=${"veil"+(s?" veil-side":"")} onPointerDown=${o=>o.target===o.currentTarget&&e()}>
    <div class=${"modal"+(i?" wide":"")+(s?" drawer":"")} role="dialog" aria-modal="true" aria-label=${n} tabindex="-1" ref=${r}>
      <header><h2>${n}</h2><button class="icon-btn" aria-label="Fermer" onClick=${e}>×</button></header>
      <div class="modal-body" data-lenis-prevent>${t}</div>
    </div></div>`}var st,rt,qr,lx,zd,wm,Vd,Os,Em,ce,cx,to,fn,Rm,Z,Xr,Cm,jr,bt=He(()=>{Xp();Bd();st=()=>{let[,n]=H(0);return Rl(()=>Tm(()=>n(e=>e+1)),[]),Sm()},rt=n=>{location.hash===n?window.dispatchEvent(new HashChangeEvent("hashchange")):location.hash=n},qr=[],lx=0,zd=new Set,wm=()=>zd.forEach(n=>n(qr)),Vd=n=>{qr=qr.filter(e=>e.id!==n),wm()},Os=(n,{undo:e,error:t}={})=>{let i=++lx;qr=[...qr.slice(-2),{id:i,text:n,undo:e,error:t}],wm(),setTimeout(()=>Vd(i),e||t?7e3:3500)},Em=()=>{let[n,e]=H(qr);return _t(()=>(zd.add(e),()=>zd.delete(e)),[]),_`<div class="toasts" role="status" aria-live="polite">${n.map(t=>_`
    <div key=${t.id} class=${"toast"+(t.error?" bad":"")}><span>${t.text}</span>
      ${t.undo&&_`<button onClick=${()=>{Vd(t.id),t.undo()===!1&&Os("Trop tard pour annuler : d’autres changements ont suivi.",{error:!0})}}>Annuler</button>`}
      <button aria-label="Fermer" onClick=${()=>Vd(t.id)}>×</button></div>`)}</div>`},ce=(n,e,{undoable:t}={})=>{try{let i=n();return e&&Os(typeof e=="function"?e(i):e,{undo:t?i==null?void 0:i.undo:null}),i??!0}catch(i){return i.name!=="Error"&&console.error(i),Os(i.message,{error:!0}),!1}},cx='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';to=null,fn=n=>new Promise(e=>to==null?void 0:to({...n,resolve:e})),Rm=()=>{let[n,e]=H(null);if(_t(()=>(to=e,()=>to=null),[]),!n)return null;let t=i=>{e(null),n.resolve(i)};return _`<${ct} title=${n.title} onClose=${()=>t(!1)}>
    <p class="muted">${n.body}</p>
    <div class="row end"><button class="btn ghost" data-autofocus onClick=${()=>t(!1)}>Garder</button>
      <button class="btn danger" onClick=${()=>t(!0)}>${n.ok||"Supprimer"}</button></div></${ct}>`},Z=({label:n,children:e,hint:t})=>_`<label class="field"><span>${n}</span>${e}${t&&_`<small>${t}</small>`}</label>`,Xr=({face:n})=>_`<nav class="faces" aria-label="Faces de la démonstration">
  ${[["site","#/","Site"],["client","#/client","Espace client"],["gestion","#/gestion","Gestion"]].map(([e,t,i])=>_`
    <a key=${e} href=${t} aria-current=${n===e?"page":null}>${i}</a>`)}
</nav>`,Cm=async()=>{if(await fn({title:"Réinitialiser la démonstration ?",body:"Vos commandes, demandes et torréfactions de démonstration seront effacées et les données d’exemple reviendront.",ok:"Réinitialiser"}))return Am(),Os("Données d’exemple rétablies."),!0},jr=()=>_`<svg class="mark" viewBox="0 0 32 32" aria-hidden="true">
  <circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <g transform="rotate(38 16 16)"><ellipse cx="16" cy="16" rx="6.2" ry="9.2" fill="currentColor"/>
  <path d="M16.6 7.2c-4 4.200 2.800 8.800-1.200 17.600" fill="none" stroke="var(--bg)" stroke-width="1.7"/></g></svg>`});function Hd(n,e,t,i,s,r,a=1){let o=$d(r);n.save(),n.translate(e,t),n.rotate(s),n.fillStyle="rgba(0,0,0,.34)",n.beginPath(),n.ellipse(i*.08,i*.16,i,i*.72,0,0,7),n.fill();let c=n.createRadialGradient(-i*.35,-i*.34,i*.05,0,0,i*1.1);c.addColorStop(0,no(o,a*(1.42+Math.max(0,r-.75)))),c.addColorStop(.45,no(o,a)),c.addColorStop(1,no(o,a*.45)),n.fillStyle=c,n.beginPath(),n.ellipse(0,0,i,i*.72,0,0,7),n.fill(),n.strokeStyle=no(o,a*.34),n.lineWidth=i*.15,n.lineCap="round",n.beginPath(),n.moveTo(-i*.8,i*.02),n.bezierCurveTo(-i*.3,-i*.2,i*.25,i*.22,i*.8,0),n.stroke(),n.strokeStyle=no(o,a*(r<.7?1.5:1.15)),n.lineWidth=i*.045,n.stroke(),n.restore()}function $m(n,e,{count:t=40,size:i=.12,seed:s=7}={}){let r=Math.min(2,window.devicePixelRatio||1),a=n.clientWidth||200,o=n.clientHeight||120;n.width=a*r,n.height=o*r;let c=n.getContext("2d");c.scale(r,r);let l=ux(s),u=Math.min(a,o*1.6)*i;Array.from({length:t},()=>{let d=l()*6.283,f=Math.sqrt(l());return{x:a/2+Math.cos(d)*f*(a/2-u*1.2),y:o/2+Math.sin(d)*f*(o/2-u),a:l()*6.283,shade:.8+l()*.35}}).sort((d,f)=>d.y-f.y).forEach(d=>Hd(c,d.x,d.y,u,d.a,Math.max(0,e+(d.shade-.98)*.1),d.shade))}var no,ux,Gd=He(()=>{Rn();no=(n,e)=>`rgb(${n.map(t=>Math.max(0,Math.min(255,Math.round(t*e)))).join(",")})`;ux=n=>()=>(n=n*16807%2147483647)/2147483647});function dx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vg(){let n=fo("canvas");return n.style.display="block",n}function Gh(...n){let e="THREE."+n.shift();ha?ha("log",e,...n):console.log(e,...n)}function Hg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=Hg(n);let e="THREE."+n.shift();if(ha)ha("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=Hg(n);let e="THREE."+n.shift();if(ha)ha("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wi(...n){let e=n.join(" ");e in Im||(Im[e]=!0,it(...n))}function Gg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function qo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function px(n,e){return(n%e+e)%e}function qd(n,e,t){return(1-t)*n+t*e}function Su(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Wh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function gx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function vx(){let n={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=ca(s.r),s.g=ca(s.g),s.b=ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[uo]:{primaries:e,whitePoint:i,transfer:ho,toXYZ:Dm,fromXYZ:Lm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:i,transfer:Ut,toXYZ:Dm,fromXYZ:Lm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),n}function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ca(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Yd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}function eh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function lh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){vr.fromArray(n,r);let o=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),c=e.dot(vr),l=t.dot(vr),u=i.dot(vr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}function Lx(n,e,t,i,s,r,a,o){let c;if(e.side===On?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Ks,o),c===null)return null;Kl.copy(o),Kl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Kl);return l<t.near||l>t.far?null:{distance:l,point:Kl.clone(),object:n}}function Ql(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Wl),n.getVertexAttribute("position",c,ql),n.getVertexAttribute("position",l,Xl);let u=Lx(n,e,t,i,Wl,ql,Xl,jm);if(u){let h=new W;mo.getBarycoord(jm,Wl,ql,Xl,h),s&&(n.getVertexAttribute("uv",o,jl),n.getVertexAttribute("uv",c,Yl),n.getVertexAttribute("uv",l,Jl),u.uv=new Xe().addScaledVector(jl,h.x).addScaledVector(Yl,h.y).addScaledVector(Jl,h.z)),r&&(n.getVertexAttribute("uv1",o,jl),n.getVertexAttribute("uv1",c,Yl),n.getVertexAttribute("uv1",l,Jl),u.uv1=new Xe().addScaledVector(jl,h.x).addScaledVector(Yl,h.y).addScaledVector(Jl,h.z)),a&&(n.getVertexAttribute("normal",o,Wm),n.getVertexAttribute("normal",c,qm),n.getVertexAttribute("normal",l,Xm),u.normal=new W().addScaledVector(Wm,h.x).addScaledVector(qm,h.y).addScaledVector(Xm,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new W,materialIndex:0};mo.getNormal(Wl,ql,Xl,d.normal),u.face=d,u.barycoord=h}return u}function Qm(n,e,t,i,s,r,a){let o=yh.distanceSqToPoint(n);if(o<t){let c=new W;yh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function $r(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(eg(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(eg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Zn(n){let e={};for(let t=0;t<n.length;t++){let i=$r(n[t]);for(let s in i)e[s]=i[s]}return e}function eg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ux(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}function aa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Xg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Bx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function zx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Xg(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Bx(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function tg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ng(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Vx(){this._document.hidden===!1&&this.reset()}function lg(n,e){return n.distance-e.distance}function Sh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Sh(r[a],e,t,!0)}}function Yh(n,e,t,i){let s=Zx(i);switch(t){case Uh:return n*e;case Vc:return n*e/s.components*s.byteLength;case Hc:return n*e/s.components*s.byteLength;case er:return n*e*2/s.components*s.byteLength;case Gc:return n*e*2/s.components*s.byteLength;case kh:return n*e*3/s.components*s.byteLength;case zi:return n*e*4/s.components*s.byteLength;case Wc:return n*e*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xc:case Yc:return Math.max(n,16)*Math.max(e,8)/4;case qc:case jc:return Math.max(n,8)*Math.max(e,8)/2;case Jc:case Zc:case Qc:case eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Kc:case Go:case tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case su:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ru:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case au:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ou:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gu:case vu:case _u:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yu:case xu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wo:case bu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zx(n){switch(n){case li:case Dh:return{byteLength:1,components:1};case Ea:case Lh:case In:return{byteLength:2,components:1};case Bc:case zc:return{byteLength:2,components:4};case Bi:case Oc:case vi:return{byteLength:4,components:1};case Nh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var cg,Ah,ug,Tr,dg,Aa,Ks,On,Jn,As,wa,Ar,wh,Eh,hg,wr,fg,pg,mg,gg,vg,_g,yg,xg,Rh,Ch,bg,Mg,Sg,Tg,Ag,wg,Eg,Rg,Cg,uc,dc,hc,ua,fc,pc,mc,gc,$h,$g,Ig,is,Po,Do,Lo,Er,No,Fo,Uo,Ih,ws,Qs,ko,Oo,xr,Zi,vc,cn,kc,Ph,ri,Pg,Rr,li,Dh,Lh,Ea,Oc,Bi,vi,In,Bc,zc,Cr,Nh,Fh,Uh,kh,zi,Ki,ss,Vc,Hc,er,Gc,Wc,Bo,zo,Vo,Ho,qc,Xc,jc,Yc,Jc,Zc,Kc,Qc,eu,Go,tu,nu,iu,su,ru,au,ou,lu,cu,uu,du,hu,fu,pu,mu,gu,vu,_u,yu,xu,Wo,bu,co,_c,lc,mh,gh,vh,_h,Dg,Mu,Lg,Es,si,uo,ho,Ut,cc,Ng,Fg,Ug,kg,Oh,Og,Bg,Bh,zh,zg,Vh,Hh,Ai,da,hx,Im,ha,Wg,Qi,Xn,Wd,yc,Jh,Xe,es,Zh,W,Xd,Pm,Kh,at,jd,Dm,Lm,At,Yr,xc,_x,fa,yx,Jd,ai,Qh,tn,bc,gn,po,Mc,Uc,Wt,Jr,Ni,xx,bx,Bs,Ll,hi,Nm,Fm,xs,pa,Mx,Um,Zr,ps,Nl,io,Sx,Tx,km,Om,Bm,zm,Ax,Kr,Zd,Kd,Qd,$n,Ei,wx,ma,qg,Fi,mr,Je,jn,ga,Ui,ms,th,gs,Qr,ea,Vm,nh,ih,sh,rh,ah,oh,mo,ts,vs,ki,Fl,ta,na,ia,zs,Vs,gr,so,Ul,kl,vr,Ex,Mn,Ol,Rx,mi,go,vo,Nt,Cx,ro,ch,bs,$x,Ti,uh,sa,fi,ao,Yi,Bl,zl,Sn,dh,Ix,Px,pi,Dx,Ms,_s,hh,Vl,Hl,va,Gs,Hm,_r,Gl,Gm,Wl,ql,Xl,Wm,qm,Xm,jl,Yl,Jl,fh,Zl,jm,Kl,Rt,_o,br,ra,Ym,ec,Jm,Nx,oo,lo,Mr,yr,Fx,tc,Ws,Zm,Sc,_a,Km,yh,nc,ic,yo,xo,qs,Ss,bo,Mo,Oi,ya,Ts,ns,So,xa,Xs,Rs,kx,Ox,pn,ba,js,To,Tc,Ac,Ys,wc,Ec,Rc,Cc,gi,Js,$c,Ic,Pc,Ao,Zs,Dc,Lc,jg,Nc,Ma,wo,ph,ig,sg,Eo,rc,ac,Ji,Ro,Hs,rg,ag,Yn,xh,Co,Sr,bh,Sa,oa,la,Ta,Fc,$o,Xh,Hx,jh,Gx,Wx,qx,Xx,jx,Yx,Jx,oc,Mh,an,Iw,og,Io,ef,Th,tf=He(()=>{cg=0,Ah=1,ug=2,Tr=1,dg=2,Aa=3,Ks=0,On=1,Jn=2,As=0,wa=1,Ar=2,wh=3,Eh=4,hg=5,wr=100,fg=101,pg=102,mg=103,gg=104,vg=200,_g=201,yg=202,xg=203,Rh=204,Ch=205,bg=206,Mg=207,Sg=208,Tg=209,Ag=210,wg=211,Eg=212,Rg=213,Cg=214,uc=0,dc=1,hc=2,ua=3,fc=4,pc=5,mc=6,gc=7,$h=0,$g=1,Ig=2,is=0,Po=1,Do=2,Lo=3,Er=4,No=5,Fo=6,Uo=7,Ih=300,ws=301,Qs=302,ko=303,Oo=304,xr=1e3,Zi=1001,vc=1002,cn=1003,kc=1004,Ph=1005,ri=1006,Pg=1007,Rr=1008,li=1009,Dh=1010,Lh=1011,Ea=1012,Oc=1013,Bi=1014,vi=1015,In=1016,Bc=1017,zc=1018,Cr=1020,Nh=35902,Fh=35899,Uh=1021,kh=1022,zi=1023,Ki=1026,ss=1027,Vc=1028,Hc=1029,er=1030,Gc=1031,Wc=1033,Bo=33776,zo=33777,Vo=33778,Ho=33779,qc=35840,Xc=35841,jc=35842,Yc=35843,Jc=36196,Zc=37492,Kc=37496,Qc=37488,eu=37489,Go=37490,tu=37491,nu=37808,iu=37809,su=37810,ru=37811,au=37812,ou=37813,lu=37814,cu=37815,uu=37816,du=37817,hu=37818,fu=37819,pu=37820,mu=37821,gu=36492,vu=36494,_u=36495,yu=36283,xu=36284,Wo=36285,bu=36286,co=2300,_c=2301,lc=2302,mh=2303,gh=2400,vh=2401,_h=2402,Dg=3200,Mu=0,Lg=1,Es="",si="srgb",uo="srgb-linear",ho="linear",Ut="srgb",cc=7680,Ng=519,Fg=512,Ug=513,kg=514,Oh=515,Og=516,Bg=517,Bh=518,zh=519,zg=35044,Vh=35048,Hh="300 es",Ai=2e3,da=2001;hx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hx.Float16Array=Float16Array);Im={},ha=null;Wg={[uc]:uc,[hc]:mc,[fc]:fc,[ua]:pc,[dc]:dc,[mc]:hc,[gc]:gc,[pc]:ua},Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wd=Math.PI/180,yc=180/Math.PI;Jh=class Jh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jh.prototype.isVector2=!0;Xe=Jh,es=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],p=r[a+3];if(h!==p||c!==d||l!==f||u!==m){let v=c*d+l*f+u*m+h*p;v<0&&(d=-d,f=-f,m=-m,p=-p,v=-v);let g=1-o;if(v<.9995){let b=Math.acos(v),M=Math.sin(b);g=Math.sin(g*b)/M,o=Math.sin(o*b)/M,c=c*g+d*o,l=l*g+f*o,u=u*g+m*o,h=h*g+p*o}else{c=c*g+d*o,l=l*g+f*o,u=u*g+m*o,h=h*g+p*o;let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-o*f,e[t+2]=l*m+u*f+o*d-c*h,e[t+3]=u*m-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zh=class Zh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xd.copy(this).projectOnVector(e),this.sub(Xd)}reflect(e){return this.sub(Xd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zh.prototype.isVector3=!0;W=Zh,Xd=new W,Pm=new es,Kh=class Kh{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],f=i[5],m=i[8],p=s[0],v=s[3],g=s[6],b=s[1],M=s[4],y=s[7],T=s[2],E=s[5],x=s[8];return r[0]=a*p+o*b+c*T,r[3]=a*v+o*M+c*E,r[6]=a*g+o*y+c*x,r[1]=l*p+u*b+h*T,r[4]=l*v+u*M+h*E,r[7]=l*g+u*y+h*x,r[2]=d*p+f*b+m*T,r[5]=d*v+f*M+m*E,r[8]=d*g+f*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,m=t*h+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return e[0]=h*p,e[1]=(s*l-u*i)*p,e[2]=(o*i-s*a)*p,e[3]=d*p,e[4]=(u*t-s*c)*p,e[5]=(s*r-o*t)*p,e[6]=f*p,e[7]=(i*c-l*t)*p,e[8]=(a*t-i*r)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jd.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jd.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kh.prototype.isMatrix3=!0;at=Kh,jd=new at,Dm=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At=vx();xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yr===void 0&&(Yr=fo("canvas")),Yr.width=e.width,Yr.height=e.height;let s=Yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ys(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ys(t[i]/255)*255):t[i]=ys(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_x=0,fa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=qo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yd(s[a].image)):r.push(Yd(s[a]))}else r=Yd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};yx=0,Jd=new W,ai=class n extends Qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Zi,s=Zi,r=ri,a=Rr,o=zi,c=li,l=n.DEFAULT_ANISOTROPY,u=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=qo(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jd).x}get height(){return this.source.getSize(Jd).y}get depth(){return this.source.getSize(Jd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xr:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xr:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Ih;ai.DEFAULT_ANISOTROPY=1;Qh=class Qh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],p=c[2],v=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-p)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+p)<.1&&Math.abs(m+v)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(f+1)/2,T=(g+1)/2,E=(u+d)/4,x=(h+p)/4,S=(m+v)/4;return M>y&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=x/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=S/r),this.set(i,s,r,t),this}let b=Math.sqrt((v-m)*(v-m)+(h-p)*(h-p)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(v-m)/b,this.y=(h-p)/b,this.z=(d-u)/b,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qh.prototype.isVector4=!0;tn=Qh,bc=class extends Qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends bc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},po=class extends ai{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Mc=class extends ai{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Uc=class Uc{constructor(e,t,i,s,r,a,o,c,l,u,h,d,f,m,p,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,d,f,m,p,v)}set(e,t,i,s,r,a,o,c,l,u,h,d,f,m,p,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=p,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Jr.setFromMatrixColumn(e,0).length(),r=1/Jr.setFromMatrixColumn(e,1).length(),a=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,m=o*u,p=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-p*l,t[9]=-o*c,t[2]=p-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,p=l*h;t[0]=d+p*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=p+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,p=l*h;t[0]=d-p*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=p-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,m=o*u,p=o*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+p,t[1]=c*h,t[5]=p*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,p=o*l;t[0]=c*u,t[4]=p-d*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-p*h}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,p=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+p,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*u,t[10]=p*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xx,e,bx)}lookAt(e,t,i){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Bs.crossVectors(i,hi),Bs.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Bs.crossVectors(i,hi)),Bs.normalize(),Ll.crossVectors(hi,Bs),s[0]=Bs.x,s[4]=Ll.x,s[8]=hi.x,s[1]=Bs.y,s[5]=Ll.y,s[9]=hi.y,s[2]=Bs.z,s[6]=Ll.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],f=i[13],m=i[2],p=i[6],v=i[10],g=i[14],b=i[3],M=i[7],y=i[11],T=i[15],E=s[0],x=s[4],S=s[8],D=s[12],A=s[1],F=s[5],R=s[9],L=s[13],N=s[2],V=s[6],U=s[10],B=s[14],j=s[3],k=s[7],Q=s[11],pe=s[15];return r[0]=a*E+o*A+c*N+l*j,r[4]=a*x+o*F+c*V+l*k,r[8]=a*S+o*R+c*U+l*Q,r[12]=a*D+o*L+c*B+l*pe,r[1]=u*E+h*A+d*N+f*j,r[5]=u*x+h*F+d*V+f*k,r[9]=u*S+h*R+d*U+f*Q,r[13]=u*D+h*L+d*B+f*pe,r[2]=m*E+p*A+v*N+g*j,r[6]=m*x+p*F+v*V+g*k,r[10]=m*S+p*R+v*U+g*Q,r[14]=m*D+p*L+v*B+g*pe,r[3]=b*E+M*A+y*N+T*j,r[7]=b*x+M*F+y*V+T*k,r[11]=b*S+M*R+y*U+T*Q,r[15]=b*D+M*L+y*B+T*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],p=e[7],v=e[11],g=e[15],b=c*f-l*d,M=o*f-l*h,y=o*d-c*h,T=a*f-l*u,E=a*d-c*u,x=a*h-o*u;return t*(p*b-v*M+g*y)-i*(m*b-v*T+g*E)+s*(m*M-p*T+g*x)-r*(m*y-p*E+v*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],p=e[13],v=e[14],g=e[15],b=t*o-i*a,M=t*c-s*a,y=t*l-r*a,T=i*c-s*o,E=i*l-r*o,x=s*l-r*c,S=u*p-h*m,D=u*v-d*m,A=u*g-f*m,F=h*v-d*p,R=h*g-f*p,L=d*g-f*v,N=b*L-M*R+y*F+T*A-E*D+x*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/N;return e[0]=(o*L-c*R+l*F)*V,e[1]=(s*R-i*L-r*F)*V,e[2]=(p*x-v*E+g*T)*V,e[3]=(d*E-h*x-f*T)*V,e[4]=(c*A-a*L-l*D)*V,e[5]=(t*L-s*A+r*D)*V,e[6]=(v*y-m*x-g*M)*V,e[7]=(u*x-d*y+f*M)*V,e[8]=(a*R-o*A+l*S)*V,e[9]=(i*A-t*R-r*S)*V,e[10]=(m*E-p*y+g*b)*V,e[11]=(h*y-u*E-f*b)*V,e[12]=(o*D-a*F-c*S)*V,e[13]=(t*F-i*D+s*S)*V,e[14]=(p*M-m*T-v*b)*V,e[15]=(u*T-h*M+d*b)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,m=r*h,p=a*u,v=a*h,g=o*h,b=c*l,M=c*u,y=c*h,T=i.x,E=i.y,x=i.z;return s[0]=(1-(p+g))*T,s[1]=(f+y)*T,s[2]=(m-M)*T,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+g))*E,s[6]=(v+b)*E,s[7]=0,s[8]=(m+M)*x,s[9]=(v-b)*x,s[10]=(1-(d+p))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Jr.set(s[0],s[1],s[2]).length(),o=Jr.set(s[4],s[5],s[6]).length(),c=Jr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let l=1/a,u=1/o,h=1/c;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=h,Ni.elements[9]*=h,Ni.elements[10]*=h,t.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Ai,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,p;if(c)m=r/(a-r),p=a*r/(a-r);else if(o===Ai)m=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===da)m=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ai,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,p;if(c)m=1/(a-r),p=a/(a-r);else if(o===Ai)m=-2/(a-r),p=-(a+r)/(a-r);else if(o===da)m=-1/(a-r),p=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Uc.prototype.isMatrix4=!0;Wt=Uc,Jr=new W,Ni=new Wt,xx=new W(0,0,0),bx=new W(1,1,1),Bs=new W,Ll=new W,hi=new W,Nm=new Wt,Fm=new es,xs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fm.setFromEuler(this),this.setFromQuaternion(Fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mx=0,Um=new W,Zr=new es,ps=new Wt,Nl=new W,io=new W,Sx=new W,Tx=new es,km=new W(1,0,0),Om=new W(0,1,0),Bm=new W(0,0,1),zm={type:"added"},Ax={type:"removed"},Kr={type:"childadded",child:null},Zd={type:"childremoved",child:null},Kd=!0,Qd=!0,$n=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=qo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new xs,i=new es,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new at}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Kd,this.matrixWorldAutoUpdate=Qd,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(km,e)}rotateY(e){return this.rotateOnAxis(Om,e)}rotateZ(e){return this.rotateOnAxis(Bm,e)}translateOnAxis(e,t){return Um.copy(e).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(km,e)}translateY(e){return this.translateOnAxis(Om,e)}translateZ(e){return this.translateOnAxis(Bm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nl.copy(e):Nl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(io,Nl,this.up):ps.lookAt(Nl,io,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(ps),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zm),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ax),Zd.child=e,this.dispatchEvent(Zd),Zd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zm),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,Sx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Tx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qd=e}};$n.DEFAULT_UP=new W(0,1,0);Ei=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},wx={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let p of e.hand.values()){let v=t.getJointPose(p,i),g=this._getHandJoint(l,p);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},mr={h:0,s:0,l:0};Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=At.workingColorSpace){if(e=px(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=eh(a,r,e+1/3),this.g=eh(a,r,e),this.b=eh(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=si){function i(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){let i=qg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return At.workingToColorSpace(jn.copy(this),e),Math.round(Et(jn.r*255,0,255))*65536+Math.round(Et(jn.g*255,0,255))*256+Math.round(Et(jn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(jn.copy(this),t);let i=jn.r,s=jn.g,r=jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=si){At.workingToColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,s=jn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(mr),Fi.s===0&&(Fi.h=mr.h),mr.s===0&&(mr.h=Fi.h);let i=qd(Fi.h,mr.h,t),s=qd(Fi.s,mr.s,t),r=qd(Fi.l,mr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new Je;Je.NAMES=qg;ga=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ui=new W,ms=new W,th=new W,gs=new W,Qr=new W,ea=new W,Vm=new W,nh=new W,ih=new W,sh=new W,rh=new tn,ah=new tn,oh=new tn,mo=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ui.subVectors(e,t),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ui.subVectors(s,t),ms.subVectors(i,t),th.subVectors(e,t);let a=Ui.dot(Ui),o=Ui.dot(ms),c=Ui.dot(th),l=ms.dot(ms),u=ms.dot(th),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,m=(a*u-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gs.x),c.addScaledVector(a,gs.y),c.addScaledVector(o,gs.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return rh.setScalar(0),ah.setScalar(0),oh.setScalar(0),rh.fromBufferAttribute(e,t),ah.fromBufferAttribute(e,i),oh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rh,r.x),a.addScaledVector(ah,r.y),a.addScaledVector(oh,r.z),a}static isFrontFacing(e,t,i,s){return Ui.subVectors(i,t),ms.subVectors(e,t),Ui.cross(ms).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Ui.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Qr.subVectors(s,i),ea.subVectors(r,i),nh.subVectors(e,i);let c=Qr.dot(nh),l=ea.dot(nh);if(c<=0&&l<=0)return t.copy(i);ih.subVectors(e,s);let u=Qr.dot(ih),h=ea.dot(ih);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(Qr,a);sh.subVectors(e,r);let f=Qr.dot(sh),m=ea.dot(sh);if(m>=0&&f<=m)return t.copy(r);let p=f*l-c*m;if(p<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(ea,o);let v=u*m-f*h;if(v<=0&&h-u>=0&&f-m>=0)return Vm.subVectors(r,s),o=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(Vm,o);let g=1/(v+p+d);return a=p*g,o=d*g,t.copy(i).addScaledVector(Qr,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ts=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ki):ki.fromBufferAttribute(r,a),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(so),Ul.subVectors(this.max,so),ta.subVectors(e.a,so),na.subVectors(e.b,so),ia.subVectors(e.c,so),!lh(Ex,ta,na,ia,Ul)))return!1;zs.subVectors(na,ta),Vs.subVectors(ia,na),gr.subVectors(ta,ia);let t=[0,-zs.z,zs.y,0,-Vs.z,Vs.y,0,-gr.z,gr.y,zs.z,0,-zs.x,Vs.z,0,-Vs.x,gr.z,0,-gr.x,-zs.y,zs.x,0,-Vs.y,Vs.x,0,-gr.y,gr.x,0];return lh(t,ta,na,ia,Ul)?(kl.crossVectors(zs,Vs),t=[kl.x,kl.y,kl.z],lh(t,ta,na,ia,Ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new W,new W,new W,new W,new W,new W,new W,new W],ki=new W,Fl=new ts,ta=new W,na=new W,ia=new W,zs=new W,Vs=new W,gr=new W,so=new W,Ul=new W,kl=new W,vr=new W,Ex=[1,0,0,0,1,0,0,0,1];Mn=new W,Ol=new Xe,Rx=0,mi=class extends Qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zg,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?Wh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gx(e,this.array)}},go=class extends mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},vo=class extends mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Nt=class extends mi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Cx=new ts,ro=new W,ch=new W,bs=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ro,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(ch)),this.expandByPoint(ro.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$x=0,Ti=new Wt,uh=new $n,sa=new W,fi=new ts,ao=new ts,Yi=new W,Bl=new W,zl=new W,Sn=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=qo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dx(e)?vo:go)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return uh.lookAt(e),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sa).negate(),this.translate(sa.x,sa.y,sa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Bl.addVectors(this.boundingBox.min,fi.min),zl.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Bl),this.boundingBox.expandByPoint(zl)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ao.setFromBufferAttribute(o),this.morphTargetsRelative?(Bl.addVectors(fi.min,ao.min),zl.addVectors(fi.max,ao.max),fi.expandByPoint(Bl),fi.expandByPoint(zl)):(fi.expandByPoint(ao.min),fi.expandByPoint(ao.max))}fi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Yi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Yi.fromBufferAttribute(o,l),c&&(sa.fromBufferAttribute(e,l),Yi.add(sa)),s=Math.max(s,i.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new W,c[D]=new W;let u=new W,h=new W,d=new W,f=new Xe,m=new Xe,p=new Xe,v=new W,g=new W;function b(D,A,F){l[D]=l[A]=l[F]=1,u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,F),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,A),p.fromBufferAttribute(r,F),h.sub(u),d.sub(u),m.sub(f),p.sub(f);let R=1/(m.x*p.y-p.x*m.y);isFinite(R)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-m.y).multiplyScalar(R),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-p.x).multiplyScalar(R),o[D].add(v),o[A].add(v),o[F].add(v),c[D].add(g),c[A].add(g),c[F].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,A=M.length;D<A;++D){let F=M[D],R=F.start,L=F.count;for(let N=R,V=Math.min(e.count,R+L);N<V;N+=3)b(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new W,T=new W,E=new W,x=new W;function S(D){E.fromBufferAttribute(s,D),x.copy(E);let A=o[D];y.copy(A),y.sub(E.multiplyScalar(E.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,A);let R=T.dot(c[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,R)}for(let D=0,A=i.count;D<A;++D)l[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,u=new W,h=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),p=e.getX(d+1),v=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),o.add(u),c.add(u),l.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(p,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let p=0,v=c.length;p<v;p++){o.isInterleavedBufferAttribute?f=c[p]*o.data.stride+o.offset:f=c[p]*u;for(let g=0;g<u;g++)d[m++]=l[f++]}return new mi(d,u,h)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new W,Ix=new W,Px=new at,pi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=dh.subVectors(i,t).cross(Ix.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Px.getNormalMatrix(e),s=this.coplanarPoint(dh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dx=0,Ms=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=qo(),this.name="",this.type="Material",this.blending=wa,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ng,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cc,this.stencilZFail=cc,this.stencilZPass=cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_s=new W,hh=new W,Vl=new W,Hl=new W,va=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){hh.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(hh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vl),o=Hl.dot(this.direction),c=-Hl.dot(Vl),l=Hl.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*c-o,d=a*o-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let p=1/u;h*=p,d*=p,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(hh).addScaledVector(Vl,d),f}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let i=_s.dot(this.direction),s=_s.dot(_s)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,p=t.y-a.y,v=t.z-a.z,g=i.x-a.x,b=i.y-a.y,M=i.z-a.z,y=Math.abs(c),T=Math.abs(l),E=Math.abs(u),x,S,D,A,F,R,L,N,V,U,B,j;if(y>=T&&y>=E?(D=c,R=h,V=m,j=g,c>=0?(x=l,S=u,A=d,F=f,L=p,N=v,U=b,B=M):(x=u,S=l,A=f,F=d,L=v,N=p,U=M,B=b)):T>=E?(D=l,R=d,V=p,j=b,l>=0?(x=u,S=c,A=f,F=h,L=v,N=m,U=M,B=g):(x=c,S=u,A=h,F=f,L=m,N=v,U=g,B=M)):(D=u,R=f,V=v,j=M,u>=0?(x=c,S=l,A=h,F=d,L=m,N=p,U=g,B=b):(x=l,S=c,A=d,F=h,L=p,N=m,U=b,B=g)),D===0)return null;let k=x/D,Q=S/D,pe=1/D,fe=A-k*R,$e=F-Q*R,ue=L-k*V,Te=N-Q*V,Fe=U-k*j,je=B-Q*j,Re=Fe*Te-je*ue,Qe=fe*je-$e*Fe,Xt=ue*$e-Te*fe;if(s){if(Re<0||Qe<0||Xt<0)return null}else if((Re<0||Qe<0||Xt<0)&&(Re>0||Qe>0||Xt>0))return null;let Ye=Re+Qe+Xt;if(Ye===0)return null;let Mt=pe*(Re*R+Qe*V+Xt*j);return(Ye>0?Mt<0:Mt>0)?null:this.at(Mt/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gs=class extends Ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hm=new Wt,_r=new va,Gl=new bs,Gm=new W,Wl=new W,ql=new W,Xl=new W,Wm=new W,qm=new W,Xm=new W,jl=new Xe,Yl=new Xe,Jl=new Xe,fh=new tn,Zl=new tn,jm=new W,Kl=new W,Rt=class extends $n{constructor(e=new Sn,t=new Gs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Zl.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(fh.fromBufferAttribute(a[l],t),o?Zl.addScaledVector(fh,h):Zl.addScaledVector(fh.sub(i),h))}i.add(Zl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(r),_r.copy(e.ray).recast(e.near),!(Gl.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Gl,Gm)===null||_r.origin.distanceToSquared(Gm)>(e.far-e.near)**2))&&(Hm.copy(r).invert(),_r.copy(e.ray).applyMatrix4(Hm),!(i.boundingBox!==null&&_r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,p=d.length;m<p;m++){let v=d[m],g=a[v.materialIndex],b=Math.max(v.start,f.start),M=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let y=b,T=M;y<T;y+=3){let E=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);s=Ql(this,g,e,i,l,u,h,E,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),p=Math.min(o.count,f.start+f.count);for(let v=m,g=p;v<g;v+=3){let b=o.getX(v),M=o.getX(v+1),y=o.getX(v+2);s=Ql(this,a,e,i,l,u,h,b,M,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,p=d.length;m<p;m++){let v=d[m],g=a[v.materialIndex],b=Math.max(v.start,f.start),M=Math.min(c.count,Math.min(v.start+v.count,f.start+f.count));for(let y=b,T=M;y<T;y+=3){let E=y,x=y+1,S=y+2;s=Ql(this,g,e,i,l,u,h,E,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),p=Math.min(c.count,f.start+f.count);for(let v=m,g=p;v<g;v+=3){let b=v,M=v+1,y=v+2;s=Ql(this,a,e,i,l,u,h,b,M,y),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};_o=class extends ai{constructor(e=null,t=1,i=1,s,r,a,o,c,l=cn,u=cn,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},br=class extends mi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ra=new Wt,Ym=new Wt,ec=[],Jm=new ts,Nx=new Wt,oo=new Rt,lo=new bs,Mr=class extends Rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Nx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ts),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),Jm.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(Jm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),lo.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(i),e.ray.intersectsSphere(lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ra),Ym.multiplyMatrices(i,ra),oo.matrixWorld=Ym,oo.raycast(e,ec);for(let a=0,o=ec.length;a<o;a++){let c=ec[a];c.instanceId=r,c.object=this,t.push(c)}ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _o(new Float32Array(s*this.count),s,this.count,Vc,vi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yr=new bs,Fx=new Xe(.5,.5),tc=new W,Ws=class{constructor(e=new pi,t=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],p=r[9],v=r[10],g=r[11],b=r[12],M=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,f-u,g-m,T-b).normalize(),s[1].setComponents(l+a,f+u,g+m,T+b).normalize(),s[2].setComponents(l+o,f+h,g+p,T+M).normalize(),s[3].setComponents(l-o,f-h,g-p,T-M).normalize(),i)s[4].setComponents(c,d,v,y).normalize(),s[5].setComponents(l-c,f-d,g-v,T-y).normalize();else if(s[4].setComponents(l-c,f-d,g-v,T-y).normalize(),t===Ai)s[5].setComponents(l+c,f+d,g+v,T+y).normalize();else if(t===da)s[5].setComponents(c,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){yr.center.set(0,0,0);let t=Fx.distanceTo(e.center);return yr.radius=.7071067811865476+t,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(tc.x=s.normal.x>0?e.max.x:e.min.x,tc.y=s.normal.y>0?e.max.y:e.min.y,tc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zm=new Wt,Sc=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ws),i[s].setFromProjectionMatrix(Zm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ws),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},_a=class extends Ms{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Km=new Wt,yh=new va,nc=new bs,ic=new W,yo=class extends $n{constructor(e=new Sn,t=new _a){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(s),nc.radius+=r,e.ray.intersectsSphere(nc)===!1)return;Km.copy(s).invert(),yh.copy(e.ray).applyMatrix4(Km);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,p=f;m<p;m++){let v=l.getX(m);ic.fromBufferAttribute(h,v),Qm(ic,v,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,p=f;m<p;m++)ic.fromBufferAttribute(h,m),Qm(ic,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};xo=class extends ai{constructor(e=[],t=ws,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qs=class extends ai{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends ai{constructor(e,t,i=Bi,s,r,a,o=cn,c=cn,l,u=Ki,h=1){if(u!==Ki&&u!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bo=class extends Ss{constructor(e,t=Bi,i=ws,s,r,a=cn,o=cn,c,l=Ki){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mo=class extends ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oi=class n extends Sn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(h,2));function m(p,v,g,b,M,y,T,E,x,S,D){let A=y/x,F=T/S,R=y/2,L=T/2,N=E/2,V=x+1,U=S+1,B=0,j=0,k=new W;for(let Q=0;Q<U;Q++){let pe=Q*F-L;for(let fe=0;fe<V;fe++){let $e=fe*A-R;k[p]=$e*b,k[v]=pe*M,k[g]=N,l.push(k.x,k.y,k.z),k[p]=0,k[v]=0,k[g]=E>0?1:-1,u.push(k.x,k.y,k.z),h.push(fe/x),h.push(1-Q/S),B+=1}}for(let Q=0;Q<S;Q++)for(let pe=0;pe<x;pe++){let fe=d+pe+V*Q,$e=d+pe+V*(Q+1),ue=d+(pe+1)+V*(Q+1),Te=d+(pe+1)+V*Q;c.push(fe,$e,Te),c.push($e,ue,Te),j+=6}o.addGroup(f,j,D),f+=j,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ya=class n extends Sn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new W,u=new Xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(o,3)),this.setAttribute("uv",new Nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ts=class n extends Sn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,p=[],v=i/2,g=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function b(){let y=new W,T=new W,E=0,x=(t-e)/i;for(let S=0;S<=r;S++){let D=[],A=S/r,F=A*(t-e)+e;for(let R=0;R<=s;R++){let L=R/s,N=L*c+o,V=Math.sin(N),U=Math.cos(N);T.x=F*V,T.y=-A*i+v,T.z=F*U,h.push(T.x,T.y,T.z),y.set(V,x,U).normalize(),d.push(y.x,y.y,y.z),f.push(L,1-A),D.push(m++)}p.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let A=p[D][S],F=p[D+1][S],R=p[D+1][S+1],L=p[D][S+1];(e>0||D!==0)&&(u.push(A,F,L),E+=3),(t>0||D!==r-1)&&(u.push(F,R,L),E+=3)}l.addGroup(g,E,0),g+=E}function M(y){let T=m,E=new Xe,x=new W,S=0,D=y===!0?e:t,A=y===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,v*A,0),d.push(0,A,0),f.push(.5,.5),m++;let F=m;for(let R=0;R<=s;R++){let N=R/s*c+o,V=Math.cos(N),U=Math.sin(N);x.x=D*U,x.y=v*A,x.z=D*V,h.push(x.x,x.y,x.z),d.push(0,A,0),E.x=V*.5+.5,E.y=U*.5*A+.5,f.push(E.x,E.y),m++}for(let R=0;R<s;R++){let L=T+R,N=F+R;y===!0?u.push(N,N+1,L):u.push(N+1,N,L),S+=3}l.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ns=class n extends Sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],m=[],p=[],v=[];for(let g=0;g<u;g++){let b=g*d-a;for(let M=0;M<l;M++){let y=M*h-r;m.push(y,-b,0),p.push(0,0,1),v.push(M/o),v.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<o;b++){let M=b+l*g,y=b+l*(g+1),T=b+1+l*(g+1),E=b+1+l*g;f.push(M,y,E),f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(p,3)),this.setAttribute("uv",new Nt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},So=class n extends Sn{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],u=[],h=e,d=(t-e)/s,f=new W,m=new Xe;for(let p=0;p<=s;p++){for(let v=0;v<=i;v++){let g=r+v/i*a;f.x=h*Math.cos(g),f.y=h*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let p=0;p<s;p++){let v=p*(i+1);for(let g=0;g<i;g++){let b=g+v,M=b,y=b+i+1,T=b+i+2,E=b+1;o.push(M,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xa=class n extends Sn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new W,d=new W,f=[],m=[],p=[],v=[];for(let g=0;g<=i;g++){let b=[],M=g/i,y=a+M*o,T=e*Math.cos(y),E=Math.sqrt(e*e-T*T),x=0;g===0&&a===0?x=.5/t:g===i&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let D=S/t,A=s+D*r;h.x=-E*Math.cos(A),h.y=T,h.z=E*Math.sin(A),m.push(h.x,h.y,h.z),d.copy(h).normalize(),p.push(d.x,d.y,d.z),v.push(D+x,1-M),b.push(l++)}u.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){let M=u[g][b+1],y=u[g][b],T=u[g+1][b],E=u[g+1][b+1];(g!==0||a>0)&&f.push(M,y,E),(g!==i-1||c<Math.PI)&&f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(p,3)),this.setAttribute("uv",new Nt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Xs=class n extends Sn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new W,f=new W,m=new W;for(let p=0;p<=i;p++){let v=a+p/i*o;for(let g=0;g<=s;g++){let b=g/s*r;f.x=(e+t*Math.cos(v))*Math.cos(b),f.y=(e+t*Math.cos(v))*Math.sin(b),f.z=t*Math.sin(v),l.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(g/s),h.push(p/i)}}for(let p=1;p<=i;p++)for(let v=1;v<=s;v++){let g=(s+1)*p+v-1,b=(s+1)*(p-1)+v-1,M=(s+1)*(p-1)+v,y=(s+1)*p+v;c.push(g,b,y),c.push(b,M,y)}this.setIndex(c),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Rs={clone:$r,merge:Zn},kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kx,this.fragmentShader=Ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=Ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Je().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new at().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ba=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},js=class extends Ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mu,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},To=class extends js{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Tc=class extends Ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends Ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ys=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:r=e,o=2*t-i;break;case _h:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vh:a=e,c=2*i-t;break;case _h:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),p=m*m,v=p*m,g=-d*v+2*d*p-d*m,b=(1+d)*v+(-1.5-2*d)*p+(-.5+d)*m+1,M=(-1-f)*v+(1.5+f)*p+.5*m,y=f*v-f*p;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+b*a[l+T]+M*a[c+T]+y*a[h+T];return r}},Ec=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},Rc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cc=class extends Ys{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(s-t),p=1-m;for(let v=0;v!==o;++v)r[v]=a[l+v]*p+a[c+v]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let p=a[l+m],v=a[c+m],g=f*d+m*2,b=h[g],M=h[g+1],y=e*d+m*2,T=u[y],E=u[y+1],x=zx(i,t,b,T,s);r[m]=Xg(x,p,M,E,v)}return r}};gi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),sc(e.settings)&&(i.settings={inTangents:aa(e.settings.inTangents,Array),outTangents:aa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case co:t=this.InterpolantFactoryMethodDiscrete;break;case _c:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth;break;case mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return it("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return lc;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;sc(this.settings)&&(tg(this.settings.inTangents,e),tg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;sc(this.settings)&&(ng(this.settings.inTangents,e),ng(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){et("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){et("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&fx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,d=h-i,f=h+i;for(let m=0;m!==i;++m){let p=t[h+m];if(p!==t[d+m]||p!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=_c;Js=class extends gi{constructor(e,t,i){super(e,t,i)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=co;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;$c=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};$c.prototype.ValueTypeName="color";Ic=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};Ic.prototype.ValueTypeName="number";Pc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)es.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ao=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;Zs=class extends gi{constructor(e,t,i){super(e,t,i)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=co;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;Dc=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};Dc.prototype.ValueTypeName="vector";Lc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jg=new Lc,Nc=class{constructor(e){this.manager=e!==void 0?e:jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";Ma=class extends $n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wo=class extends Ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ph=new Wt,ig=new W,sg=new W,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(ig),sg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ph,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===da||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rc=new W,ac=new es,Ji=new W,Ro=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rc,ac,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(rc,ac,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hs=new W,rg=new Xe,ag=new Xe,Yn=class extends Ro{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yc*2*Math.atan(Math.tan(Wd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,rg,ag),t.subVectors(ag,rg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wd*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xh=class extends Eo{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}},Co=class extends Ma{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sr=class extends Ro{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=class extends Eo{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sa=class extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.target=new $n,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},oa=-90,la=1,Ta=class extends $n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yn(oa,la,e,t);s.layers=this.layers,this.add(s);let r=new Yn(oa,la,e,t);r.layers=this.layers,this.add(r);let a=new Yn(oa,la,e,t);a.layers=this.layers,this.add(a);let o=new Yn(oa,la,e,t);o.layers=this.layers,this.add(o);let c=new Yn(oa,la,e,t);c.layers=this.layers,this.add(c);let l=new Yn(oa,la,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let p=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=p,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Fc=class extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},$o=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Vx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Xh="\\[\\]\\.:\\/",Hx=new RegExp("["+Xh+"]","g"),jh="[^"+Xh+"]",Gx="[^"+Xh.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",jh),qx=/(WCOD+)?/.source.replace("WCOD",Gx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),Yx=new RegExp("^"+Wx+qx+Xx+jx+"$"),Jx=["material","materials","bones","map"],oc=["__proto__","constructor","prototype"],Mh=class{constructor(e,t,i){let s=i||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},an=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hx,"")}static parseTrackName(e){let t=Yx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(oc.includes(i)||oc.includes(t.objectIndex)||oc.includes(s)||oc.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=Mh;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Iw=new Float32Array(1),og=new Wt,Io=class{constructor(e,t,i=0,s=1/0){this.ray=new va(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return og.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(og),this}intersectObject(e,t=!0,i=[]){return Sh(e,this,i,t),i.sort(lg),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Sh(e[s],this,i,t);return i.sort(lg),i}};ef=class ef{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ef.prototype.isMatrix2=!0;Th=ef;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function g0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qx(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,d=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,h),c.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,u){let h=l.array,d=l.updateRanges;if(n.bindBuffer(u,c),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let p=d[f],v=d[m];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,p=d.length;m<p;m++){let v=d[m];n.bufferSubData(u,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}function Eu(n,e,t){return new Yo(n,{minFilter:Rr,generateMipmaps:e,type:In,colorSpace:uo,depthBuffer:t})}function $a(n,e,t){return new pn({name:n,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:On,blending:As,depthTest:!1,depthWrite:!1})}function Yg(n){return $a(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jg(n){return $a(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function NS(){return $a("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function US(n,e,t,i,s,r){let a=new Je(0),o=s===!0?0:1,c,l,u=null,h=0,d=null,f=new WeakMap,m=null;function p(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let x=E.mapping;(x===ws||x===Qs||x===ko||x===Oo)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=v(T):E=e.get(E)}return E}function v(T){let E=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==S){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new rf(n)),x.renderTarget=m.fromTexture(E,S,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(T){let E=!1,x=p(T);x===null?M(a,o):x&&x.isColor&&(M(x,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(T,E){let x=p(E);x&&x.isCubeTexture?(l===void 0&&(l=new Rt(new Oi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:$r(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(FS.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(v0),l.material.toneMapped=At.getTransfer(x.colorSpace)!==Ut,(u!==x||h!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Rt(new ns(2,2),new pn({name:"BackgroundMaterial",uniforms:$r(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=At.getTransfer(x.colorSpace)!==Ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function M(T,E){T.getRGB(Tu,qh(n)),t.buffers.color.setClear(Tu.r,Tu.g,Tu.b,E,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:g,addToRenderList:b,dispose:y}}function kS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(F,R,L,N,V){let U=!1,B=h(F,N,L,R);r!==B&&(r=B,l(r.object)),U=f(F,N,L,V),U&&m(F,N,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(F,R,L,N),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function h(F,R,L,N){let V=N.wireframe===!0,U=i[R.id];U===void 0&&(U={},i[R.id]=U);let B=F.isInstancedMesh===!0?F.id:0,j=U[B];j===void 0&&(j={},U[B]=j);let k=j[L.id];k===void 0&&(k={},j[L.id]=k);let Q=k[V];return Q===void 0&&(Q=d(c()),k[V]=Q),Q}function d(F){let R=[],L=[],N=[];for(let V=0;V<t;V++)R[V]=0,L[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:N,object:F,attributes:{},index:null}}function f(F,R,L,N){let V=r.attributes,U=R.attributes,B=0,j=L.getAttributes();for(let k in j)if(j[k].location>=0){let pe=V[k],fe=U[k];if(fe===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(fe=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(fe=F.instanceColor)),pe===void 0||pe.attribute!==fe||fe&&pe.data!==fe.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function m(F,R,L,N){let V={},U=R.attributes,B=0,j=L.getAttributes();for(let k in j)if(j[k].location>=0){let pe=U[k];pe===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(pe=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(pe=F.instanceColor));let fe={};fe.attribute=pe,pe&&pe.data&&(fe.data=pe.data),V[k]=fe,B++}r.attributes=V,r.attributesNum=B,r.index=N}function p(){let F=r.newAttributes;for(let R=0,L=F.length;R<L;R++)F[R]=0}function v(F){g(F,0)}function g(F,R){let L=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;L[F]=1,N[F]===0&&(n.enableVertexAttribArray(F),N[F]=1),V[F]!==R&&(n.vertexAttribDivisor(F,R),V[F]=R)}function b(){let F=r.newAttributes,R=r.enabledAttributes;for(let L=0,N=R.length;L<N;L++)R[L]!==F[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function M(F,R,L,N,V,U,B){B===!0?n.vertexAttribIPointer(F,R,L,V,U):n.vertexAttribPointer(F,R,L,N,V,U)}function y(F,R,L,N){p();let V=N.attributes,U=L.getAttributes(),B=R.defaultAttributeValues;for(let j in U){let k=U[j];if(k.location>=0){let Q=V[j];if(Q===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){let pe=Q.normalized,fe=Q.itemSize,$e=e.get(Q);if($e===void 0)continue;let ue=$e.buffer,Te=$e.type,Fe=$e.bytesPerElement,je=Te===n.INT||Te===n.UNSIGNED_INT||Q.gpuType===Oc;if(Q.isInterleavedBufferAttribute){let Re=Q.data,Qe=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,Xt=Q.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let Ye=0;Ye<k.locationSize;Ye++)g(k.location+Ye,Re.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Ye=0;Ye<k.locationSize;Ye++)v(k.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Ye=0;Ye<k.locationSize;Ye++)M(k.location+Ye,fe/k.locationSize,Te,pe,Qe*Fe,(Xt+fe/k.locationSize*Ye)*Fe,je)}else{if(Q.isInstancedBufferAttribute){for(let Re=0;Re<k.locationSize;Re++)g(k.location+Re,Q.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Re=0;Re<k.locationSize;Re++)v(k.location+Re);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let Re=0;Re<k.locationSize;Re++)M(k.location+Re,fe/k.locationSize,Te,pe,fe*Fe,fe/k.locationSize*Re*Fe,je)}}else if(B!==void 0){let pe=B[j];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(k.location,pe);break;case 3:n.vertexAttrib3fv(k.location,pe);break;case 4:n.vertexAttrib4fv(k.location,pe);break;default:n.vertexAttrib1fv(k.location,pe)}}}}b()}function T(){D();for(let F in i){let R=i[F];for(let L in R){let N=R[L];for(let V in N){let U=N[V];for(let B in U)u(U[B].object),delete U[B];delete N[V]}}delete i[F]}}function E(F){if(i[F.id]===void 0)return;let R=i[F.id];for(let L in R){let N=R[L];for(let V in N){let U=N[V];for(let B in U)u(U[B].object),delete U[B];delete N[V]}}delete i[F.id]}function x(F){for(let R in i){let L=i[R];for(let N in L){let V=L[N];if(V[F.id]===void 0)continue;let U=V[F.id];for(let B in U)u(U[B].object),delete U[B];delete V[F.id]}}}function S(F){for(let R in i){let L=i[R],N=F.isInstancedMesh===!0?F.id:0,V=L[N];if(V!==void 0){for(let U in V){let B=V[U];for(let j in B)u(B[j].object),delete B[j];delete V[U]}delete L[N],Object.keys(L).length===0&&delete i[R]}}}function D(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:p,enableAttribute:v,disableUnusedAttributes:b}}function OS(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function BS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==zi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==li&&x!==vi&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(it("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:p,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:E}}function zS(n){let e=this,t=null,i=0,s=!1,r=!1,a=new pi,o=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,p=h.clipIntersection,v=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||r&&!v)r?u(null):l();else{let b=r?0:i,M=b*4,y=g.clippingState||null;c.value=y,y=u(m,d,M,f);for(let T=0;T!==M;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,m){let p=h!==null?h.length:0,v=null;if(p!==0){if(v=c.value,m!==!0||v===null){let g=f+p*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(v===null||v.length<g)&&(v=new Float32Array(g));for(let M=0,y=f;M!==p;++M,y+=4)a.copy(h[M]).applyMatrix4(b,o),a.normal.toArray(v,y),v[y+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,v}}function XS(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_0}u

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
	`)}function jS(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:y0}},`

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
	`)}function YS(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${HS}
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
	`)}function JS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ko||f===Oo)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let p=new Yo(m.height);return p.fromEquirectangularTexture(n,d),e.set(d,p),d.addEventListener("dispose",l),o(p.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===ko||f===Oo,p=f===ws||f===Qs;if(m||p){let v=t.get(d),g=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Ca(n)),v=m?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),v.texture;if(v!==void 0)return v.texture;{let b=d.image;return m&&b&&b.height>0||p&&b&&c(b)?(i===null&&(i=new Ca(n)),v=m?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,t.set(d,v),d.addEventListener("dispose",u),v.texture):null}}}return d}function o(d,f){return f===ko?d.mapping=ws:f===Oo&&(d.mapping=Qs),d}function c(d){let f=0,m=6;for(let p=0;p<m;p++)d[p]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function ZS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&wi("WebGLRenderer: "+i+" extension not supported."),s}}}function KS(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let p=r.get(m);p&&(e.remove(p),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,p){return s[p.id]!==void 0||(p.addEventListener("dispose",o),s[p.id]=new WeakRef(p),a.register(p,p.id,p),t.memory.geometries++),p}function u(m){let p=m.attributes;for(let v in p)e.update(p[v],n.ARRAY_BUFFER)}function h(m){let p=m.index,v=m.attributes.position,g=0;if(v===void 0)return;let b=p!==null?p.count:v.count-1,M=v.count>=65535?vo:go,y=new M(Math.ceil(b/3)*6,1),T=y.array;if(p!==null){let x=p.array;g=p.version;for(let S=0,D=0;S<b;S+=3){let A=x[S+0],F=x[S+1],R=x[S+2];T[D++]=A,T[D++]=F,T[D++]=F,T[D++]=R,T[D++]=R,T[D++]=A}}else{g=v.version;for(let x=0,S=0;x<b;x+=3){let D=x+0,A=x+1,F=x+2;T[S++]=D,T[S++]=A,T[S++]=A,T[S++]=F,T[S++]=F,T[S++]=D}}y.version=g;let E=r.get(m);E&&e.remove(E),r.set(m,y)}function d(m){let p=r.get(m);if(p){let v=m.index;v!==null&&p.version<v.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let p=s[m].deref();p!==void 0&&c(p)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function QS(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function l(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let p=0;for(let v=0;v<f;v++)p+=d[v];t.update(p,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function e1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function t1(n,e,t){let i=new WeakMap,s=new tn;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let D=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),p===!0&&(M=3);let y=o.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*h),x=new po(E,y,T,h);x.type=vi,x.needsUpdate=!0;let S=M*4;for(let A=0;A<h;A++){let F=v[A],R=g[A],L=b[A],N=y*T*4*A;for(let V=0;V<F.count;V++){let U=V*S;f===!0&&(s.fromBufferAttribute(F,V),E[N+U+0]=s.x,E[N+U+1]=s.y,E[N+U+2]=s.z,E[N+U+3]=0),m===!0&&(s.fromBufferAttribute(R,V),E[N+U+4]=s.x,E[N+U+5]=s.y,E[N+U+6]=s.z,E[N+U+7]=0),p===!0&&(s.fromBufferAttribute(L,V),E[N+U+8]=s.x,E[N+U+9]=s.y,E[N+U+10]=s.z,E[N+U+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new Xe(y,T)},i.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let p=0;p<l.length;p++)f+=l[p];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function n1(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function s1(n,e,t,i,s,r){let a=new gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Sn;u.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let h=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Rt(u,h),f=new Sr(-1,1,1,-1,0,1),m=null,p=null,v=!1,g,b=null,M=[],y=!1,T=performance.now();this.setSize=function(E,x){a.setSize(E,x),o!==null&&o.setSize(E,x),c!==null&&c.setSize(E,x);for(let S=0;S<M.length;S++){let D=M[S];D.setSize&&D.setSize(E,x)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new gn(x,S,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new gn(x,S,{type:In,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&M.some(A=>A.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&l===null&&(l=new Ss(x,S),r===!0&&(l.format=ss,l.type=Cr)),a.dispose(),a.depthTexture=D?l:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let A=0;A<M.length;A++){let F=M[A];F.setSize&&F.setSize(x,S),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(E,x){if(v||E.toneMapping===is&&M.length===0)return!1;if(b=x,x!==null){let S=x.width,D=x.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return y===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=is,!0},this.hasRenderPass=function(){return y},this.end=function(E){E.toneMapping=g,v=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let D=a,A=o;for(let F=0;F<M.length;F++){let R=M[F];R.enabled!==!1&&(R.render(E,A,D,S),R.needsSwap!==!1&&(D=A,A=A===o?c:o))}if(m!==E.outputColorSpace||p!==E.toneMapping){m=E.outputColorSpace,p=E.toneMapping,h.defines={},At.getTransfer(m)===Ut&&(h.defines.SRGB_TRANSFER="");let F=i1[p];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(b),E.render(d,f),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}function Ia(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Qg[s];if(r===void 0&&(r=new Float32Array(s),Qg[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Cu(n,e){let t=e0[e];t===void 0&&(t=new Int32Array(e),e0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function a1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function o1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function l1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function c1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,i))return;i0.set(i),n.uniformMatrix2fv(this.addr,!1,i0),Dn(t,i)}}function u1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,i))return;n0.set(i),n.uniformMatrix3fv(this.addr,!1,n0),Dn(t,i)}}function d1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Pn(t,i))return;t0.set(i),n.uniformMatrix4fv(this.addr,!1,t0),Dn(t,i)}}function h1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function f1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function g1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function v1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function _1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function $u(n){return n.version===0&&(n.compareFunction=zh,n.needsUpdate=!0),n}function x1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=$u(b0):r=x0,t.setTexture2D(e||r,s)}function b1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||T0,s)}function M1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=$u(M0):r=A0,t.setTextureCube(e||r,s)}function S1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||S0,s)}function T1(n){switch(n){case 5126:return r1;case 35664:return a1;case 35665:return o1;case 35666:return l1;case 35674:return c1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return h1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return v1;case 36295:return _1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return S1}}function A1(n,e){n.uniform1fv(this.addr,e)}function w1(n,e){let t=Ia(e,this.size,2);n.uniform2fv(this.addr,t)}function E1(n,e){let t=Ia(e,this.size,3);n.uniform3fv(this.addr,t)}function R1(n,e){let t=Ia(e,this.size,4);n.uniform4fv(this.addr,t)}function C1(n,e){let t=Ia(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $1(n,e){let t=Ia(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function I1(n,e){let t=Ia(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function P1(n,e){n.uniform1iv(this.addr,e)}function D1(n,e){n.uniform2iv(this.addr,e)}function L1(n,e){n.uniform3iv(this.addr,e)}function N1(n,e){n.uniform4iv(this.addr,e)}function F1(n,e){n.uniform1uiv(this.addr,e)}function U1(n,e){n.uniform2uiv(this.addr,e)}function k1(n,e){n.uniform3uiv(this.addr,e)}function O1(n,e){n.uniform4uiv(this.addr,e)}function B1(n,e,t){let i=this.cache,s=e.length,r=Cu(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=$u(b0):a=x0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function z1(n,e,t){let i=this.cache,s=e.length,r=Cu(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||T0,r[a])}function V1(n,e,t){let i=this.cache,s=e.length,r=Cu(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=$u(M0):a=A0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function H1(n,e,t){let i=this.cache,s=e.length,r=Cu(t,s);Pn(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||S0,r[a])}function G1(n){switch(n){case 5126:return A1;case 35664:return w1;case 35665:return E1;case 35666:return R1;case 35674:return C1;case 35675:return $1;case 35676:return I1;case 5124:case 35670:return P1;case 35667:case 35671:return D1;case 35668:case 35672:return L1;case 35669:case 35673:return N1;case 5125:return F1;case 36294:return U1;case 36295:return k1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return H1}}function s0(n,e){n.seq.push(e),n.map[e.id]=e}function W1(n,e,t){let i=n.name,s=i.length;for(nf.lastIndex=0;;){let r=nf.exec(i),a=nf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){s0(t,l===void 0?new af(o,n,e):new of(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new lf(o),s0(t,h)),t=h}}}function r0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function j1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function Y1(n){At._getMatrix(a0,At.workingColorSpace,n);let e=`mat3( ${a0.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case ho:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function o0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+j1(n.getShaderSource(e),o)}else return r}function J1(n,e){let t=Y1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function K1(n,e){let t=Z1[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Q1(){At.getLuminanceCoefficients(Au);let n=Au.x.toFixed(4),e=Au.y.toFixed(4),t=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function tT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function jo(n){return n!==""}function l0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function c0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function cf(n){return n.replace(iT,sT)}function sT(n,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cf(t)}function u0(n){return n.replace(rT,aT)}function aT(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function d0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function lT(n){return oT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function uT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function hT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dT[n.combine]||"ENVMAP_BLENDING_NONE"}function fT(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=lT(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=uT(t),h=hT(t),d=eT(t),f=tT(r),m=s.createProgram(),p,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jo).join(`
`),p.length>0&&(p+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jo).join(`
`),v.length>0&&(v+=`
`)):(p=[d0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),v=[d0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?gt.tonemapping_pars_fragment:"",t.toneMapping!==is?K1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,J1("linearToOutputTexel",t.outputColorSpace),Q1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),a=cf(a),a=l0(a,t),a=c0(a,t),o=cf(o),o=l0(o,t),o=c0(o,t),a=u0(a),o=u0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=g+p+a,M=g+v+o,y=r0(s,s.VERTEX_SHADER,b),T=r0(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(A){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",R=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(T)||"",N=F.trim(),V=R.trim(),U=L.trim(),B=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,T);else{let k=o0(s,y,"vertex"),Q=o0(s,T,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+k+`
`+Q)}else N!==""?it("WebGLProgram: Program Info Log:",N):(V===""||U==="")&&(j=!1);j&&(A.diagnostics={runnable:B,programLog:N,vertexShader:{log:V,prefix:p},fragmentShader:{log:U,prefix:v}})}s.deleteShader(y),s.deleteShader(T),x=new Ra(s,m),S=nT(s,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,q1)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}function mT(n){return n===er||n===Go||n===Wo}function gT(n,e,t,i,s,r){let a=new pa,o=new uf,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,S,D,A,F,R){let L=A.fog,N=F.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||V,U),j=d[x.type],k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&it("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,pe=Q!==void 0?Q.length:0,fe=0;N.morphAttributes.position!==void 0&&(fe=1),N.morphAttributes.normal!==void 0&&(fe=2),N.morphAttributes.color!==void 0&&(fe=3);let $e,ue,Te,Fe;if(j){let Le=as[j];$e=Le.vertexShader,ue=Le.fragmentShader}else{$e=x.vertexShader,ue=x.fragmentShader;let Le=o.getVertexShaderStage(x),mt=o.getFragmentShaderStage(x);o.update(x,Le,mt),Te=Le.id,Fe=mt.id}let je=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),Qe=F.isInstancedMesh===!0,Xt=F.isBatchedMesh===!0,Ye=!!x.map,Mt=!!x.matcap,St=!!B,dt=St&&B.isPMREMTexture===!0,Gt=!!x.aoMap,kt=!!x.lightMap,jt=!!x.bumpMap&&x.wireframe===!1,Ft=!!x.normalMap,yn=!!x.displacementMap,Kt=!!x.emissiveMap,Hn=!!x.metalnessMap,Un=!!x.roughnessMap,P=x.anisotropy>0,$=x.clearcoat>0,se=x.diffuseRoughness>0,Y=x.dispersion>0,_e=x.retroreflectivity>0,te=x.iridescence>0,re=x.sheen>0,ee=x.transmission>0,he=P&&!!x.anisotropyMap,I=$&&!!x.clearcoatMap,w=$&&!!x.clearcoatNormalMap,G=$&&!!x.clearcoatRoughnessMap,de=se&&!!x.diffuseRoughnessMap,ne=te&&!!x.iridescenceMap,xe=te&&!!x.iridescenceThicknessMap,Se=re&&!!x.sheenColorMap,oe=re&&!!x.sheenRoughnessMap,le=!!x.specularMap,Me=!!x.specularColorMap,Oe=!!x.specularIntensityMap,O=ee&&!!x.transmissionMap,ae=ee&&!!x.thicknessMap,ge=!!x.gradientMap,be=!!x.alphaMap,Ce=x.alphaTest>0,De=!!x.alphaHash,tt=!!x.extensions,ve=is;x.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(ve=n.toneMapping);let ht=dt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,We={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:$e,fragmentShader:ue,defines:x.defines,customVertexShaderID:Te,customFragmentShaderID:Fe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Xt,batchingColor:Xt&&F._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&F.instanceColor!==null,instancingMorph:Qe&&F.morphTexture!==null,outputColorSpace:je===null?n.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ye,matcap:Mt,envMap:St,envMapMode:St&&B.mapping,envMapPMREM:dt,envMapMaxLod:dt?ht.length-1:null,envMapSize:dt?ht[0].width:null,aoMap:Gt,lightMap:kt,bumpMap:jt,normalMap:Ft,displacementMap:yn,emissiveMap:Kt,normalMapObjectSpace:Ft&&x.normalMapType===Lg,normalMapTangentSpace:Ft&&x.normalMapType===Mu,packedNormalMap:Ft&&x.normalMapType===Mu&&mT(x.normalMap.format),metalnessMap:Hn,roughnessMap:Un,anisotropy:P,anisotropyMap:he,clearcoat:$,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:se,diffuseRoughnessMap:de,dispersion:Y,retroreflection:_e,iridescence:te,iridescenceMap:ne,iridescenceThicknessMap:xe,sheen:re,sheenColorMap:Se,sheenRoughnessMap:oe,specularMap:le,specularColorMap:Me,specularIntensityMap:Oe,transmission:ee,transmissionMap:O,thicknessMap:ae,gradientMap:ge,opaque:x.transparent===!1&&x.blending===wa&&x.alphaToCoverage===!1,alphaMap:be,alphaTest:Ce,alphaHash:De,combine:x.combine,mapUv:Ye&&f(x.map.channel),aoMapUv:Gt&&f(x.aoMap.channel),lightMapUv:kt&&f(x.lightMap.channel),bumpMapUv:jt&&f(x.bumpMap.channel),normalMapUv:Ft&&f(x.normalMap.channel),displacementMapUv:yn&&f(x.displacementMap.channel),emissiveMapUv:Kt&&f(x.emissiveMap.channel),metalnessMapUv:Hn&&f(x.metalnessMap.channel),roughnessMapUv:Un&&f(x.roughnessMap.channel),anisotropyMapUv:he&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&f(x.sheenRoughnessMap.channel),specularMapUv:le&&f(x.specularMap.channel),specularColorMapUv:Me&&f(x.specularColorMap.channel),specularIntensityMapUv:Oe&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:ae&&f(x.thicknessMap.channel),alphaMapUv:be&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ft||P),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Ye||be),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&Ft===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Re,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:fe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:Ye&&x.map.isVideoTexture===!0&&At.getTransfer(x.map.colorSpace)===Ut,decodeVideoTextureEmissive:Kt&&x.emissiveMap.isVideoTexture===!0&&At.getTransfer(x.emissiveMap.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jn,flipSided:x.side===On,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||Xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function p(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(v(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function v(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let S=d[x.type],D;if(S){let A=as[S];D=Rs.clone(A.uniforms)}else D=x.uniforms;return D}function M(x,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new fT(n,S,x,s),l.push(D),u.set(S,D)),D}function y(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:E}}function vT(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function _T(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function h0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function f0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,p,v,g){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:p,renderOrder:d.renderOrder,z:v,group:g},n[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=m,b.materialVariant=a(d),b.groupOrder=p,b.renderOrder=d.renderOrder,b.z=v,b.group=g),e++,b}function c(d,f,m,p,v,g,b){b.reversedDepth===!0&&(v=-v);let M=o(d,f,m,p,v,g);m.transmission>0?i.push(M):m.transparent===!0?s.push(M):t.push(M)}function l(d,f,m,p,v,g){let b=o(d,f,m,p,v,g);m.transmission>0?i.unshift(b):m.transparent===!0?s.unshift(b):t.unshift(b)}function u(d,f){t.length>1&&t.sort(d||_T),i.length>1&&i.sort(f||h0),s.length>1&&s.sort(f||h0)}function h(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function yT(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new f0,n.set(i,[a])):s>=r.length?(a=new f0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function xT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Je};break;case"SpotLight":t={position:new W,direction:new W,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function bT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function ST(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function TT(n){let e=new xT,t=bT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Wt,a=new Wt;function o(l){let u=0,h=0,d=0,f=0,m=0,p=0,v=0,g=0,b=0,M=0,y=0,T=0,E=0,x=0,S=0,D=0;l.sort(ST);for(let F=0,R=l.length;F<R;F++){let L=l[F],N=L.color,V=L.intensity,U=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===er?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=N.r*V,h+=N.g*V,d+=N.b*V;else if(L.isSunLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,Q=t.get(L);Q.shadowIntensity=k.intensity,Q.shadowBias=k.bias,Q.shadowNormalBias=k.normalBias,Q.shadowRadius=k.radius,Q.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=B;let pe=k.getViewportCount();for(let fe=0;fe<pe;fe++)i.sunShadowMatrix[p+fe]=k.getMatrix(fe),i.sunShadowCascade[p+fe]=k._cascadeData[fe];p+=pe,m++}i.sun[f]=j,f++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,Q=t.get(L);Q.shadowIntensity=k.intensity,Q.shadowBias=k.bias,Q.shadowNormalBias=k.normalBias,Q.shadowRadius=k.radius,Q.shadowMapSize=k.mapSize,i.directionalShadow[v]=Q,i.directionalShadowMap[v]=B,i.directionalShadowMatrix[v]=L.shadow.matrix,T++}i.directional[v]=j,v++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(N).multiplyScalar(V),j.distance=U,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[b]=j;let k=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,k.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[b]=k.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=k.intensity,Q.shadowBias=k.bias,Q.shadowNormalBias=k.normalBias,Q.shadowRadius=k.radius,Q.shadowMapSize=k.mapSize,i.spotShadow[b]=Q,i.spotShadowMap[b]=B,x++}b++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(N).multiplyScalar(V),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),i.rectArea[M]=j,M++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let k=L.shadow,Q=t.get(L);Q.shadowIntensity=k.intensity,Q.shadowBias=k.bias,Q.shadowNormalBias=k.normalBias,Q.shadowRadius=k.radius,Q.shadowMapSize=k.mapSize,Q.shadowCameraNear=k.camera.near,Q.shadowCameraFar=k.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=j,g++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(V),j.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[y]=j,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==v||A.pointLength!==g||A.spotLength!==b||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==T||A.numPointShadows!==E||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=v,i.spot.length=b,i.rectArea.length=M,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,A.sunLength=f,A.directionalLength=v,A.pointLength=g,A.spotLength=b,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=T,A.numPointShadows=E,A.numSpotShadows=x,A.numSpotMaps=S,i.version=MT++)}function c(l,u){let h=0,d=0,f=0,m=0,p=0,v=0,g=u.matrixWorldInverse;for(let b=0,M=l.length;b<M;b++){let y=l[b];if(y.isSunLight){let T=i.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(y.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let T=i.rectArea[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),p++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let T=i.hemi[v];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function p0(n){let e=new TT(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function AT(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new p0(n),e.set(s,[o])):r>=a.length?(o=new p0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function $T(n,e,t){let i=new Ws,s=new Xe,r=new Xe,a=new tn,o=new Tc,c=new Ac,l={},u=t.maxTextureSize,h={[Ks]:On,[On]:Ks,[Jn]:Jn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:wT,fragmentShader:ET}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Sn;m.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Rt(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let g=this.type;this.render=function(E,x,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===dg&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let D=n.getRenderTarget(),A=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),R=n.state;R.setBlending(As),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=E.length;N<V;N++){let U=E[N],B=U.shadow;if(B===void 0){it("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();s.multiply(j),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,B.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Aa){if(U.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new gn(s.x,s.y,{format:er,type:In,minFilter:ri,magFilter:ri,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new Ss(s.x,s.y,vi),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=Ki,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=cn,B.map.depthTexture.magFilter=cn}else U.isPointLight?(B.map=new Yo(s.x),B.map.depthTexture=new bo(s.x,Bi)):(B.map=new gn(s.x,s.y),B.map.depthTexture=new Ss(s.x,s.y,Bi)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=Ki,this.type===Tr?(B.map.depthTexture.compareFunction=k?Bh:Oh,B.map.depthTexture.minFilter=ri,B.map.depthTexture.magFilter=ri):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=cn,B.map.depthTexture.magFilter=cn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,S);let pe=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let fe=0;fe<Q;fe++){let $e=B.getCamera(fe);if(U.isPointLight){let ue=B.camera,Te=B.matrix,Fe=U.distance||ue.far;Fe!==ue.far&&(ue.far=Fe,ue.updateProjectionMatrix()),Xo.setFromMatrixPosition(U.matrixWorld),ue.position.copy(Xo),sf.copy(ue.position),sf.add(RT[fe]),ue.up.copy(CT[fe]),ue.lookAt(sf),ue.updateMatrixWorld(),Te.makeTranslation(-Xo.x,-Xo.y,-Xo.z),m0.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),B._frustum.setFromProjectionMatrix(m0,ue.coordinateSystem,ue.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,fe),n.clear();else{fe===0&&(n.setRenderTarget(B.map),n.clear());let ue=B.getViewport(fe);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),R.viewport(a)}i=B.getFrustum(fe),y(x,S,$e,U,pe,this.type)}B.isPointLightShadow!==!0&&this.type===Aa&&b(B,S),B.needsUpdate=!1}g=this.type,v.needsUpdate=!1,n.setRenderTarget(D,A,F)};function b(E,x){let S=e.update(p);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new gn(s.x,s.y,{format:er,type:In}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,S,d,p,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,S,f,p,null)}function M(E,x,S,D){let A=null,F=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)A=F;else if(A=S.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=A.uuid,L=x.uuid,N=l[R];N===void 0&&(N={},l[R]=N);let V=N[L];V===void 0&&(V=A.clone(),N[L]=V,x.addEventListener("dispose",T)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,D===Aa?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=n.properties.get(A);R.light=S}return A}function y(E,x,S,D,A,F){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Aa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let N=e.update(E),V=E.material;if(Array.isArray(V)){let U=N.groups;for(let B=0,j=U.length;B<j;B++){let k=U[B],Q=V[k.materialIndex];if(Q&&Q.visible){let pe=M(E,Q,D,F);E.onBeforeShadow(n,E,x,S,N,pe,k),n.renderBufferDirect(S,null,N,pe,E,k),E.onAfterShadow(n,E,x,S,N,pe,k)}}}else if(V.visible){let U=M(E,V,D,F);E.onBeforeShadow(n,E,x,S,N,U,null),n.renderBufferDirect(S,null,N,U,E,null),E.onAfterShadow(n,E,x,S,N,U,null)}}let L=E.children;for(let N=0,V=L.length;N<V;N++)y(L[N],x,S,D,A,F)}function T(E){E.target.removeEventListener("dispose",T);for(let S in l){let D=l[S],A=E.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function IT(n,e){function t(){let O=!1,ae=new tn,ge=null,be=new tn(0,0,0,0);return{setMask:function(Ce){ge!==Ce&&!O&&(n.colorMask(Ce,Ce,Ce,Ce),ge=Ce)},setLocked:function(Ce){O=Ce},setClear:function(Ce,De,tt,ve,ht){ht===!0&&(Ce*=ve,De*=ve,tt*=ve),ae.set(Ce,De,tt,ve),be.equals(ae)===!1&&(n.clearColor(Ce,De,tt,ve),be.copy(ae))},reset:function(){O=!1,ge=null,be.set(-1,0,0,0)}}}function i(){let O=!1,ae=!1,ge=null,be=null,Ce=null;return{setReversed:function(De){if(ae!==De){let tt=e.get("EXT_clip_control");De?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ae=De;let ve=Ce;Ce=null,this.setClear(ve)}},getReversed:function(){return ae},setTest:function(De){De?Re(n.DEPTH_TEST):Qe(n.DEPTH_TEST)},setMask:function(De){ge!==De&&!O&&(n.depthMask(De),ge=De)},setFunc:function(De){if(ae&&(De=Wg[De]),be!==De){switch(De){case uc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case ua:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=De}},setLocked:function(De){O=De},setClear:function(De){Ce!==De&&(Ce=De,ae&&(De=1-De),n.clearDepth(De))},reset:function(){O=!1,ge=null,be=null,Ce=null,ae=!1}}}function s(){let O=!1,ae=null,ge=null,be=null,Ce=null,De=null,tt=null,ve=null,ht=null;return{setTest:function(We){O||(We?Re(n.STENCIL_TEST):Qe(n.STENCIL_TEST))},setMask:function(We){ae!==We&&!O&&(n.stencilMask(We),ae=We)},setFunc:function(We,Le,mt){(ge!==We||be!==Le||Ce!==mt)&&(n.stencilFunc(We,Le,mt),ge=We,be=Le,Ce=mt)},setOp:function(We,Le,mt){(De!==We||tt!==Le||ve!==mt)&&(n.stencilOp(We,Le,mt),De=We,tt=Le,ve=mt)},setLocked:function(We){O=We},setClear:function(We){ht!==We&&(n.clearStencil(We),ht=We)},reset:function(){O=!1,ae=null,ge=null,be=null,Ce=null,De=null,tt=null,ve=null,ht=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],p=null,v=!1,g=null,b=null,M=null,y=null,T=null,E=null,x=null,S=new Je(0,0,0),D=0,A=!1,F=null,R=null,L=null,N=null,V=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=j>=2);let Q=null,pe={},fe=n.getParameter(n.SCISSOR_BOX),$e=n.getParameter(n.VIEWPORT),ue=new tn().fromArray(fe),Te=new tn().fromArray($e);function Fe(O,ae,ge,be){let Ce=new Uint8Array(4),De=n.createTexture();n.bindTexture(O,De),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<ge;tt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(ae+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return De}let je={};je[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),je[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),je[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),je[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Re(n.DEPTH_TEST),a.setFunc(ua),Ft(!1),yn(Ah),Re(n.CULL_FACE),kt(As);function Re(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function Qe(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Xt(O,ae){return O===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ae&&d[n.READ_FRAMEBUFFER]===ae?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ae),d[n.DRAW_FRAMEBUFFER]=ae,d[n.READ_FRAMEBUFFER]=ae,!0):d[O]===ae?!1:(n.bindFramebuffer(O,ae),d[O]=ae,!0)}function Ye(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),d[O]||null}function Mt(O,ae){let ge=m,be=!1;if(O){ge=f.get(ae),ge===void 0&&(ge=[],f.set(ae,ge));let Ce=O.textures;if(ge.length!==Ce.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let De=0,tt=Ce.length;De<tt;De++)ge[De]=n.COLOR_ATTACHMENT0+De;ge.length=Ce.length,be=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,be=!0);be&&n.drawBuffers(ge)}function St(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let dt={[wr]:n.FUNC_ADD,[fg]:n.FUNC_SUBTRACT,[pg]:n.FUNC_REVERSE_SUBTRACT};dt[mg]=n.MIN,dt[gg]=n.MAX;let Gt={[vg]:n.ZERO,[_g]:n.ONE,[yg]:n.SRC_COLOR,[Rh]:n.SRC_ALPHA,[Ag]:n.SRC_ALPHA_SATURATE,[Sg]:n.DST_COLOR,[bg]:n.DST_ALPHA,[xg]:n.ONE_MINUS_SRC_COLOR,[Ch]:n.ONE_MINUS_SRC_ALPHA,[Tg]:n.ONE_MINUS_DST_COLOR,[Mg]:n.ONE_MINUS_DST_ALPHA,[wg]:n.CONSTANT_COLOR,[Eg]:n.ONE_MINUS_CONSTANT_COLOR,[Rg]:n.CONSTANT_ALPHA,[Cg]:n.ONE_MINUS_CONSTANT_ALPHA};function kt(O,ae,ge,be,Ce,De,tt,ve,ht,We){if(O===As){v===!0&&(Qe(n.BLEND),v=!1);return}if(v===!1&&(Re(n.BLEND),v=!0),O!==hg){if(O!==g||We!==A){if((b!==wr||T!==wr)&&(n.blendEquation(n.FUNC_ADD),b=wr,T=wr),We)switch(O){case wa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ar:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",O);break}else switch(O){case wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wh:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",O);break}M=null,y=null,E=null,x=null,S.set(0,0,0),D=0,g=O,A=We}return}Ce=Ce||ae,De=De||ge,tt=tt||be,(ae!==b||Ce!==T)&&(n.blendEquationSeparate(dt[ae],dt[Ce]),b=ae,T=Ce),(ge!==M||be!==y||De!==E||tt!==x)&&(n.blendFuncSeparate(Gt[ge],Gt[be],Gt[De],Gt[tt]),M=ge,y=be,E=De,x=tt),(ve.equals(S)===!1||ht!==D)&&(n.blendColor(ve.r,ve.g,ve.b,ht),S.copy(ve),D=ht),g=O,A=!1}function jt(O,ae){O.side===Jn?Qe(n.CULL_FACE):Re(n.CULL_FACE);let ge=O.side===On;ae&&(ge=!ge),Ft(ge),O.blending===wa&&O.transparent===!1?kt(As):kt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let be=O.stencilWrite;o.setTest(be),be&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Hn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Re(n.SAMPLE_ALPHA_TO_COVERAGE):Qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){F!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),F=O)}function yn(O){O!==cg?(Re(n.CULL_FACE),O!==R&&(O===Ah?n.cullFace(n.BACK):O===ug?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Qe(n.CULL_FACE),R=O}function Kt(O){O!==L&&(B&&n.lineWidth(O),L=O)}function Hn(O,ae,ge){O?(Re(n.POLYGON_OFFSET_FILL),(N!==ae||V!==ge)&&(N=ae,V=ge,a.getReversed()&&(ae=-ae,ge=-ge),n.polygonOffset(ae,ge))):Qe(n.POLYGON_OFFSET_FILL)}function Un(O){O?Re(n.SCISSOR_TEST):Qe(n.SCISSOR_TEST)}function P(O){O===void 0&&(O=n.TEXTURE0+U-1),Q!==O&&(n.activeTexture(O),Q=O)}function $(O,ae,ge){ge===void 0&&(Q===null?ge=n.TEXTURE0+U-1:ge=Q);let be=pe[ge];be===void 0&&(be={type:void 0,texture:void 0},pe[ge]=be),(be.type!==O||be.texture!==ae)&&(Q!==ge&&(n.activeTexture(ge),Q=ge),n.bindTexture(O,ae||je[O]),be.type=O,be.texture=ae)}function se(){let O=pe[Q];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Y(){try{n.compressedTexImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function _e(){try{n.compressedTexImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function te(){try{n.texSubImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function re(){try{n.texSubImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function I(){try{n.texStorage2D(...arguments)}catch(O){et("WebGLState:",O)}}function w(){try{n.texStorage3D(...arguments)}catch(O){et("WebGLState:",O)}}function G(){try{n.texImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function de(){try{n.texImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function ne(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function xe(O,ae){h[O]!==ae&&(n.pixelStorei(O,ae),h[O]=ae)}function Se(O){ue.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ue.copy(O))}function oe(O){Te.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Te.copy(O))}function le(O,ae){let ge=l.get(ae);ge===void 0&&(ge=new WeakMap,l.set(ae,ge));let be=ge.get(O);be===void 0&&(be=n.getUniformBlockIndex(ae,O.name),n.uniformBlockBinding(ae,be,be),ge.set(O,be))}function Me(O,ae,ge){let Ce=l.get(ae).get(O);c[Ce]!==ge&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,ge),c[Ce]=ge)}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,pe={},d={},c={},f=new WeakMap,m=[],p=null,v=!1,g=null,b=null,M=null,y=null,T=null,E=null,x=null,S=new Je(0,0,0),D=0,A=!1,F=null,R=null,L=null,N=null,V=null,ue.set(0,0,n.canvas.width,n.canvas.height),Te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Re,disable:Qe,bindFramebuffer:Xt,getBoundFramebuffer:Ye,drawBuffers:Mt,useProgram:St,setBlending:kt,setMaterial:jt,setFlipSided:Ft,setCullFace:yn,setLineWidth:Kt,setPolygonOffset:Hn,setScissorTest:Un,activeTexture:P,bindTexture:$,unbindTexture:se,compressedTexImage2D:Y,compressedTexImage3D:_e,texImage2D:G,texImage3D:de,pixelStorei:xe,getParameter:ne,updateUBOMapping:le,uniformBlockBinding:Me,texStorage2D:I,texStorage3D:w,texSubImage2D:te,texSubImage3D:re,compressedTexSubImage2D:ee,compressedTexSubImage3D:he,scissor:Se,viewport:oe,reset:Oe}}function PT(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,p=new FinalizationRegistry(I=>m.delete(I)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return v?new OffscreenCanvas(I,w):fo("canvas")}function b(I,w,G){let de=1,ne=he(I);if((ne.width>G||ne.height>G)&&(de=G/Math.max(ne.width,ne.height)),de<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let xe=Math.floor(de*ne.width),Se=Math.floor(de*ne.height);d===void 0&&(d=g(xe,Se));let oe=w?g(xe,Se):d;return oe.width=xe,oe.height=Se,oe.getContext("2d").drawImage(I,0,0,xe,Se),it("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+xe+"x"+Se+")."),oe}else return"data"in I&&it("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),I;return I}function M(I){return I.type===vi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(I,w,G,de,ne,xe=!1){if(I!==null){if(n[I]!==void 0)return n[I];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Se;de&&(Se=e.get("EXT_texture_norm16"),Se||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=w;if(w===n.RED&&(G===n.FLOAT&&(oe=n.R32F),G===n.HALF_FLOAT&&(oe=n.R16F),G===n.UNSIGNED_BYTE&&(oe=n.R8),G===n.UNSIGNED_SHORT&&Se&&(oe=Se.R16_EXT),G===n.SHORT&&Se&&(oe=Se.R16_SNORM_EXT)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.R8UI),G===n.UNSIGNED_SHORT&&(oe=n.R16UI),G===n.UNSIGNED_INT&&(oe=n.R32UI),G===n.BYTE&&(oe=n.R8I),G===n.SHORT&&(oe=n.R16I),G===n.INT&&(oe=n.R32I)),w===n.RG&&(G===n.FLOAT&&(oe=n.RG32F),G===n.HALF_FLOAT&&(oe=n.RG16F),G===n.UNSIGNED_BYTE&&(oe=n.RG8),G===n.UNSIGNED_SHORT&&Se&&(oe=Se.RG16_EXT),G===n.SHORT&&Se&&(oe=Se.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.RG8UI),G===n.UNSIGNED_SHORT&&(oe=n.RG16UI),G===n.UNSIGNED_INT&&(oe=n.RG32UI),G===n.BYTE&&(oe=n.RG8I),G===n.SHORT&&(oe=n.RG16I),G===n.INT&&(oe=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),G===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),G===n.UNSIGNED_INT&&(oe=n.RGB32UI),G===n.BYTE&&(oe=n.RGB8I),G===n.SHORT&&(oe=n.RGB16I),G===n.INT&&(oe=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),G===n.UNSIGNED_INT&&(oe=n.RGBA32UI),G===n.BYTE&&(oe=n.RGBA8I),G===n.SHORT&&(oe=n.RGBA16I),G===n.INT&&(oe=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGB16_EXT),G===n.SHORT&&Se&&(oe=Se.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),w===n.RGBA){let le=xe?ho:At.getTransfer(ne);G===n.FLOAT&&(oe=n.RGBA32F),G===n.HALF_FLOAT&&(oe=n.RGBA16F),G===n.UNSIGNED_BYTE&&(oe=le===Ut?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGBA16_EXT),G===n.SHORT&&Se&&(oe=Se.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(I,w){let G;return I?w===null||w===Bi||w===Cr?G=n.DEPTH24_STENCIL8:w===vi?G=n.DEPTH32F_STENCIL8:w===Ea&&(G=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bi||w===Cr?G=n.DEPTH_COMPONENT24:w===vi?G=n.DEPTH_COMPONENT32F:w===Ea&&(G=n.DEPTH_COMPONENT16),G}function S(I,w){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==cn&&I.minFilter!==ri?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function D(I){let w=new WeakRef(I);i.get(I).__ref=w,m.add(w),p.register(I,w,w)}function A(I){let w=i.get(I).__ref;w!==void 0&&(m.delete(w),p.unregister(w))}function F(I){L(I.target)}function R(I){N(I.target)}function L(I){I.removeEventListener("dispose",F),A(I),U(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function N(I){I.removeEventListener("dispose",R),A(I),j(I)}function V(){for(let I of m){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):L(w))}m.clear(),h.clear()}function U(I){let w=i.get(I);if(w.__webglInit===void 0)return;let G=I.source,de=f.get(G);if(de){let ne=de[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&B(I),Object.keys(de).length===0&&f.delete(G)}i.remove(I)}function B(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let G=I.source,de=f.get(G);delete de[w.__cacheKey],a.memory.textures--}function j(I){let w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&L(G),I.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let xe=0;xe<w.__webglFramebuffer[ne].length;xe++)n.deleteFramebuffer(w.__webglFramebuffer[ne][xe]);else n.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)n.deleteFramebuffer(w.__webglFramebuffer[ne]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let de=I.textures;for(let ne=0,xe=de.length;ne<xe;ne++){let Se=i.get(de[ne]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(de[ne])}i.remove(I)}let k=0;function Q(){k=0}function pe(){return k}function fe(I){k=I}function $e(){let I=k;return I>=s.maxTextures&&it("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function ue(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Te(I,w){let G=i.get(I);if(I.isVideoTexture&&re(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let de=I.image;if(de===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(G,I,w);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function Fe(I,w){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){kt(G,I,w);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function je(I,w){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){kt(G,I,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function Re(I,w){let G=i.get(I);if(I.version>0&&G.__version!==I.version){jt(G,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}let Qe={[xr]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},Xt={[cn]:n.NEAREST,[kc]:n.NEAREST_MIPMAP_NEAREST,[Ph]:n.NEAREST_MIPMAP_LINEAR,[ri]:n.LINEAR,[Pg]:n.LINEAR_MIPMAP_NEAREST,[Rr]:n.LINEAR_MIPMAP_LINEAR},Ye={[Fg]:n.NEVER,[zh]:n.ALWAYS,[Ug]:n.LESS,[Oh]:n.LEQUAL,[kg]:n.EQUAL,[Bh]:n.GEQUAL,[Og]:n.GREATER,[Bg]:n.NOTEQUAL};function Mt(I,w){let G=w.magFilter,de=w.minFilter;if(w.type===vi&&w.format!==Ki&&w.format!==ss&&e.has("OES_texture_float_linear")===!1&&((G!==cn||de!==cn&&de!==kc)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=cn,de=de!==cn&&de!==ri&&w.mipmaps.length>0?kc:cn),n.texParameteri(I,n.TEXTURE_WRAP_S,Qe[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Qe[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Qe[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Xt[G]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Xt[de]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ye[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Ph&&w.minFilter!==Rr||w.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function St(I,w){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",F),D(w));let de=w.source,ne=f.get(de);ne===void 0&&(ne={},f.set(de,ne));let xe=ue(w);if(xe!==I.__cacheKey){ne[xe]===void 0&&(ne[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[xe].usedTimes++;let Se=ne[I.__cacheKey];Se!==void 0&&(ne[I.__cacheKey].usedTimes--,Se.usedTimes===0&&B(w)),I.__cacheKey=xe,I.__webglTexture=ne[xe].texture}return G}function dt(I,w,G){return Math.floor(Math.floor(I/G)/w)}function Gt(I,w,G,de){let xe=I.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,de,w.data);else{xe.sort((Oe,O)=>Oe.start-O.start);let Se=0;for(let Oe=1;Oe<xe.length;Oe++){let O=xe[Se],ae=xe[Oe],ge=O.start+O.count,be=dt(ae.start,w.width,4),Ce=dt(O.start,w.width,4);ae.start<=ge+1&&be===Ce&&dt(ae.start+ae.count-1,w.width,4)===be?O.count=Math.max(O.count,ae.start+ae.count-O.start):(++Se,xe[Se]=ae)}xe.length=Se+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Oe=0,O=xe.length;Oe<O;Oe++){let ae=xe[Oe],ge=Math.floor(ae.start/4),be=Math.ceil(ae.count/4),Ce=ge%w.width,De=Math.floor(ge/w.width),tt=be,ve=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,De),t.texSubImage2D(n.TEXTURE_2D,0,Ce,De,tt,ve,G,de,w.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function kt(I,w,G){let de=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(de=n.TEXTURE_3D);let ne=St(I,w),xe=w.source;t.bindTexture(de,I.__webglTexture,n.TEXTURE0+G);let Se=i.get(xe);if(xe.version!==Se.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ve=At.getPrimaries(At.workingColorSpace),ht=w.colorSpace===Es?null:At.getPrimaries(w.colorSpace),We=w.colorSpace===Es||ve===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let le=b(w.image,!1,s.maxTextureSize);le=ee(w,le);let Me=r.convert(w.format,w.colorSpace),Oe=r.convert(w.type),O=E(w.internalFormat,Me,Oe,w.normalized,w.colorSpace,w.isVideoTexture);Mt(de,w);let ae,ge=w.mipmaps,be=w.isVideoTexture!==!0,Ce=Se.__version===void 0||ne===!0,De=xe.dataReady,tt=S(w,le);if(w.isDepthTexture)O=x(w.format===ss,w.type),Ce&&(be?t.texStorage2D(n.TEXTURE_2D,1,O,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,O,le.width,le.height,0,Me,Oe,null));else if(w.isDataTexture)if(ge.length>0){be&&Ce&&t.texStorage2D(n.TEXTURE_2D,tt,O,ge[0].width,ge[0].height);for(let ve=0,ht=ge.length;ve<ht;ve++)ae=ge[ve],be?De&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ae.width,ae.height,Me,Oe,ae.data):t.texImage2D(n.TEXTURE_2D,ve,O,ae.width,ae.height,0,Me,Oe,ae.data);w.generateMipmaps=!1}else be?(Ce&&t.texStorage2D(n.TEXTURE_2D,tt,O,le.width,le.height),De&&Gt(w,le,Me,Oe)):t.texImage2D(n.TEXTURE_2D,0,O,le.width,le.height,0,Me,Oe,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){be&&Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,O,ge[0].width,ge[0].height,le.depth);for(let ve=0,ht=ge.length;ve<ht;ve++)if(ae=ge[ve],w.format!==zi)if(Me!==null)if(be){if(De)if(w.layerUpdates.size>0){let We=Yh(ae.width,ae.height,w.format,w.type);for(let Le of w.layerUpdates){let mt=ae.data.subarray(Le*We/ae.data.BYTES_PER_ELEMENT,(Le+1)*We/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,Le,ae.width,ae.height,1,Me,mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,ae.width,ae.height,le.depth,Me,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,O,ae.width,ae.height,le.depth,0,ae.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,ae.width,ae.height,le.depth,Me,Oe,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,O,ae.width,ae.height,le.depth,0,Me,Oe,ae.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{be&&Ce&&t.texStorage2D(n.TEXTURE_2D,tt,O,ge[0].width,ge[0].height);for(let ve=0,ht=ge.length;ve<ht;ve++)ae=ge[ve],w.format!==zi?Me!==null?be?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,ae.width,ae.height,Me,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,O,ae.width,ae.height,0,ae.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?De&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,ae.width,ae.height,Me,Oe,ae.data):t.texImage2D(n.TEXTURE_2D,ve,O,ae.width,ae.height,0,Me,Oe,ae.data)}else if(w.isDataArrayTexture)if(be){if(Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,O,le.width,le.height,le.depth),De)if(w.layerUpdates.size>0){let ve=Yh(le.width,le.height,w.format,w.type);for(let ht of w.layerUpdates){let We=le.data.subarray(ht*ve/le.data.BYTES_PER_ELEMENT,(ht+1)*ve/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,le.width,le.height,1,Me,Oe,We)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Me,Oe,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,le.width,le.height,le.depth,0,Me,Oe,le.data);else if(w.isData3DTexture)be?(Ce&&t.texStorage3D(n.TEXTURE_3D,tt,O,le.width,le.height,le.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Me,Oe,le.data)):t.texImage3D(n.TEXTURE_3D,0,O,le.width,le.height,le.depth,0,Me,Oe,le.data);else if(w.isFramebufferTexture){if(Ce)if(be)t.texStorage2D(n.TEXTURE_2D,tt,O,le.width,le.height);else{let ve=le.width,ht=le.height;for(let We=0;We<tt;We++)t.texImage2D(n.TEXTURE_2D,We,O,ve,ht,0,Me,Oe,null),ve>>=1,ht>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ve=n.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==ve){ve.appendChild(le),h.add(w),ve.onpaint=mt=>{let xn=mt.changedElements;for(let Pi of h)xn.includes(Pi.image)&&(Pi.needsUpdate=!0)},ve.requestPaint();return}let ht;try{ht=ve.getElementImageDefaultSize(le)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;ve.requestPaint();return}let We=Math.ceil(ht.width),Le=Math.ceil(ht.height);if(We===0||Le===0)return;(Ce||I.__width!==We||I.__height!==Le)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,We,Le,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=We,I.__height=Le),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,le,{width:We,height:Le}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(be&&Ce){let ve=he(ge[0]);t.texStorage2D(n.TEXTURE_2D,tt,O,ve.width,ve.height)}for(let ve=0,ht=ge.length;ve<ht;ve++)ae=ge[ve],be?De&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Me,Oe,ae):t.texImage2D(n.TEXTURE_2D,ve,O,Me,Oe,ae);w.generateMipmaps=!1}else if(be){if(Ce){let ve=he(le);t.texStorage2D(n.TEXTURE_2D,tt,O,ve.width,ve.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Oe,le)}else t.texImage2D(n.TEXTURE_2D,0,O,Me,Oe,le);M(w)&&w.mipmapsAutoUpdate===!0&&y(de),Se.__version=xe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function jt(I,w,G){if(w.image.length!==6)return;let de=St(I,w),ne=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let xe=i.get(ne);if(ne.version!==xe.__version||de===!0){t.activeTexture(n.TEXTURE0+G);let Se=At.getPrimaries(At.workingColorSpace),oe=w.colorSpace===Es?null:At.getPrimaries(w.colorSpace),le=w.colorSpace===Es||Se===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,Oe=w.image[0]&&w.image[0].isDataTexture,O=[];for(let Le=0;Le<6;Le++)!Me&&!Oe?O[Le]=b(w.image[Le],!0,s.maxCubemapSize):O[Le]=Oe?w.image[Le].image:w.image[Le],O[Le]=ee(w,O[Le]);let ae=O[0],ge=r.convert(w.format,w.colorSpace),be=r.convert(w.type),Ce=E(w.internalFormat,ge,be,w.normalized,w.colorSpace),De=w.isVideoTexture!==!0,tt=xe.__version===void 0||de===!0,ve=ne.dataReady,ht=S(w,ae);Mt(n.TEXTURE_CUBE_MAP,w);let We;if(w.isDepthTexture){if(Ce=x(w.format===ss,w.type),tt)if(De)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ce,ae.width,ae.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ce,ae.width,ae.height,0,ge,be,null)}else if(Me){De&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Ce,ae.width,ae.height);for(let Le=0;Le<6;Le++){We=O[Le].mipmaps;for(let mt=0;mt<We.length;mt++){let xn=We[mt];w.format!==zi?ge!==null?De?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,mt,0,0,xn.width,xn.height,ge,xn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,mt,Ce,xn.width,xn.height,0,xn.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,mt,0,0,xn.width,xn.height,ge,be,xn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,mt,Ce,xn.width,xn.height,0,ge,be,xn.data)}}}else{if(We=w.mipmaps,De&&tt){We.length>0&&ht++;let Le=he(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Ce,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(Oe){De?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,O[Le].width,O[Le].height,ge,be,O[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ce,O[Le].width,O[Le].height,0,ge,be,O[Le].data);for(let mt=0;mt<We.length;mt++){let Pi=We[mt].image[Le].image;De?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,mt+1,0,0,Pi.width,Pi.height,ge,be,Pi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,mt+1,Ce,Pi.width,Pi.height,0,ge,be,Pi.data)}}else{De?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ge,be,O[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ce,ge,be,O[Le]);for(let mt=0;mt<We.length;mt++){let xn=We[mt];De?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,mt+1,0,0,ge,be,xn.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,mt+1,Ce,ge,be,xn.image[Le])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),xe.__version=ne.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ft(I,w,G,de,ne,xe){let Se=r.convert(G.format,G.colorSpace),oe=r.convert(G.type),le=E(G.internalFormat,Se,oe,G.normalized,G.colorSpace),Me=i.get(w),Oe=i.get(G);if(Oe.__renderTarget=w,!Me.__hasExternalTextures){let O=Math.max(1,w.width>>xe),ae=Math.max(1,w.height>>xe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,xe,le,O,ae,w.depth,0,Se,oe,null):t.texImage2D(ne,xe,le,O,ae,0,Se,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),te(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ne,Oe.__webglTexture,0,_e(w)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,ne,Oe.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function yn(I,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let de=w.depthTexture,ne=de&&de.isDepthTexture?de.type:null,xe=x(w.stencilBuffer,ne),Se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;te(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(w),xe,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(w),xe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,I)}else{let de=w.textures;for(let ne=0;ne<de.length;ne++){let xe=de[ne],Se=r.convert(xe.format,xe.colorSpace),oe=r.convert(xe.type),le=E(xe.internalFormat,Se,oe,xe.normalized,xe.colorSpace);te(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(w),le,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(w),le,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,le,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(I,w,G){let de=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(w.depthTexture);ne.__renderTarget=w;let xe=de?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||xe.width!==w.width||xe.height!==w.height)&&(xe.width=w.width,xe.height=w.height,w.depthTexture.needsUpdate=!0),de?Re(w.depthTexture,0):Te(w.depthTexture,0);let Se=ne.__webglTexture,oe=_e(w),le=de?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,Me=w.depthTexture.format===ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ki)te(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,le,Se,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Me,le,Se,0);else if(w.depthTexture.format===ss)te(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,le,Se,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Me,le,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Hn(I){let w=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let de=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),de){let ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,de.removeEventListener("dispose",ne)};de.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=de}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let de=0;de<6;de++)Kt(w.__webglFramebuffer[de],I,de);else I.texture.mipmaps.length>0?Kt(w.__webglFramebuffer[0],I,0):Kt(w.__webglFramebuffer,I,0);else if(G){w.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[de]),w.__webglDepthbuffer[de]===void 0)w.__webglDepthbuffer[de]=n.createRenderbuffer(),yn(w.__webglDepthbuffer[de],I,!1);else{let ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,xe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),yn(w.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Un(I,w,G){let de=i.get(I);w!==void 0&&Ft(de.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Hn(I)}function P(I){let w=I.texture,G=i.get(I),de=i.get(w);I.addEventListener("dispose",R),D(I);let ne=I.textures,xe=I.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=w.version,a.memory.textures++),xe){G.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0){G.__webglFramebuffer[oe]=[];for(let le=0;le<w.mipmaps.length;le++)G.__webglFramebuffer[oe][le]=n.createFramebuffer()}else G.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let oe=0;oe<w.mipmaps.length;oe++)G.__webglFramebuffer[oe]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Se)for(let oe=0,le=ne.length;oe<le;oe++){let Me=i.get(ne[oe]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&te(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let oe=0;oe<ne.length;oe++){let le=ne[oe];G.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[oe]);let Me=r.convert(le.format,le.colorSpace),Oe=r.convert(le.type),O=E(le.internalFormat,Me,Oe,le.normalized,le.colorSpace,I.isXRRenderTarget===!0),ae=_e(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,O,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,G.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),yn(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,w);for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Ft(G.__webglFramebuffer[oe][le],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,le);else Ft(G.__webglFramebuffer[oe],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);M(w)?y(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let oe=0,le=ne.length;oe<le;oe++){let Me=ne[oe],Oe=i.get(Me),O=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,Oe.__webglTexture),Mt(O,Me),Ft(G.__webglFramebuffer,I,Me,n.COLOR_ATTACHMENT0+oe,O,0),M(Me)&&y(O)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,de.__webglTexture),Mt(oe,w),w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Ft(G.__webglFramebuffer[le],I,w,n.COLOR_ATTACHMENT0,oe,le);else Ft(G.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,oe,0);M(w)?y(oe):w.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Hn(I)}function $(I){let w=I.textures;for(let G=0,de=w.length;G<de;G++){let ne=w[G];if(M(ne)&&ne.mipmapsAutoUpdate===!0){let xe=T(I),Se=i.get(ne).__webglTexture;t.bindTexture(xe,Se),y(xe),t.unbindTexture()}}}let se=[];function Y(I){if(I.samples>0){if(te(I)===!1){let w=I.textures,G=I.width,de=I.height,ne=n.COLOR_BUFFER_BIT,xe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(I),oe=w.length>1;if(oe)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let Oe=i.get(w[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Oe,0)}n.blitFramebuffer(0,0,G,de,0,0,G,de,ne,n.NEAREST),c===!0&&(se.length=0,se.push(n.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&se.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Me]);let Oe=i.get(w[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function _e(I){return Math.min(s.maxSamples,I.samples)}function te(I){let w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function re(I){let w=a.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function ee(I,w){let G=I.colorSpace,de=I.format,ne=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==uo&&G!==Es&&(At.getTransfer(G)===Ut?(de!==zi||ne!==li)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",G)),w}function he(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=$e,this.resetTextureUnits=Q,this.getTextureUnits=pe,this.setTextureUnits=fe,this.setTexture2D=Te,this.setTexture2DArray=Fe,this.setTexture3D=je,this.setTextureCube=Re,this.rebindTextures=Un,this.setupRenderTarget=P,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Hn,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=te,this.dispose=V}function DT(n,e){function t(i,s=Es){let r,a=At.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dh)return n.BYTE;if(i===Lh)return n.SHORT;if(i===Ea)return n.UNSIGNED_SHORT;if(i===Oc)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===In)return n.HALF_FLOAT;if(i===Uh)return n.ALPHA;if(i===kh)return n.RGB;if(i===zi)return n.RGBA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===ss)return n.DEPTH_STENCIL;if(i===Vc)return n.RED;if(i===Hc)return n.RED_INTEGER;if(i===er)return n.RG;if(i===Gc)return n.RG_INTEGER;if(i===Wc)return n.RGBA_INTEGER;if(i===Bo||i===zo||i===Vo||i===Ho)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qc||i===Xc||i===jc||i===Yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jc||i===Zc||i===Kc||i===Qc||i===eu||i===Go||i===tu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jc||i===Zc)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qc)return r.COMPRESSED_R11_EAC;if(i===eu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Go)return r.COMPRESSED_RG11_EAC;if(i===tu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nu||i===iu||i===su||i===ru||i===au||i===ou||i===lu||i===cu||i===uu||i===du||i===hu||i===fu||i===pu||i===mu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===iu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===su)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ru)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===au)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ou)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===du)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gu||i===vu||i===_u)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===gu)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_u)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yu||i===xu||i===Wo||i===bu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function UT(n,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function i(v,g){g.color.getRGB(v.fogColor.value,qh(n)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,b,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),h(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),d(v,g),g.isMeshPhysicalMaterial&&f(v,g,y)):g.isMeshMatcapMaterial?(r(v,g),m(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),p(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?c(v,g,b,M):g.isSpriteMaterial?l(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===On&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===On&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let b=e.get(g),M=b.envMap,y=b.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(FT.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(w0),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function c(v,g,b,M){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*b,v.scale.value=M*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function l(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function h(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function d(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function f(v,g,b){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===On&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=b.texture,v.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function p(v,g){let b=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(b.matrixWorld),v.nearDistance.value=b.shadow.camera.near,v.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kT(n,e,t,i){let s={},r={};function a(b,M){let y=M.program;i.uniformBlockBinding(b,y,s[b.id])}function o(b,M){let y=s[b.id];y===void 0&&(m(b),y=c(b),s[b.id]=y,b.addEventListener("dispose",v));let T=M.program;i.updateUBOMapping(b,T);let E=e.render.frame;r[b.id]!==E&&(l(b),r[b.id]=E)}function c(b){let M=n.createBuffer(),y=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(b){let M=s[b.id],y=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,x=y.length;E<x;E++){let S=y[E];if(Array.isArray(S))for(let D=0,A=S.length;D<A;D++)u(S[D],E,D,T);else u(S,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,M,y,T){if(d(b,M,y,T)===!0){let E=b.__offset,x=b.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){let A=x[D],F=p(A,!0);h(A,b.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,b.__data)}}function h(b,M,y){typeof b=="number"||typeof b=="boolean"?M[y]=b:b.isMatrix3?(M[y]=b.elements[0],M[y+1]=b.elements[1],M[y+2]=b.elements[2],M[y+3]=0,M[y+4]=b.elements[3],M[y+5]=b.elements[4],M[y+6]=b.elements[5],M[y+7]=0,M[y+8]=b.elements[6],M[y+9]=b.elements[7],M[y+10]=b.elements[8],M[y+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-y),y):b.toArray(M,y)}function d(b,M,y,T){let E=b.value,x=M+"_"+y;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let S=T[x],D=!1;for(let A=0;A<E.length;A++)f(E[A],S,A)===!0&&(D=!0);return D}return f(E,T,x)}function f(b,M,y){if(M[y]===void 0)return typeof b=="number"||typeof b=="boolean"?M[y]=b:ArrayBuffer.isView(b)?M[y]=b.slice():M[y]=b.clone(),!0;{let T=M[y];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return M[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function m(b){let M=b.uniforms,y=0,T=16;for(let x=0,S=M.length;x<S;x++){let D=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,F=D.length;A<F;A++){let R=D[A],L=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(M[x])||Array.isArray(R.value),V=y;for(let B=0,j=L.length;B<j;B++){let k=L[B],Q=p(k,N),pe=y%T,fe=pe%Q.boundary,$e=pe+fe;y+=fe,$e!==0&&T-$e<Q.storage&&(y+=T-$e),B===0&&(V=y),y+=Q.storage}let U=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new U((y-V)/Float32Array.BYTES_PER_ELEMENT),R.__offset=V}}let E=y%T;return E>0&&(y+=T-E),b.__size=y,b.__cache={},this}function p(b,M){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):it("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(b){let M=b.target;M.removeEventListener("dispose",v),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}function BT(){return rs===null&&(rs=new _o(OT,16,16,er,In),rs.name="DFG_LUT",rs.minFilter=ri,rs.magFilter=ri,rs.wrapS=Zi,rs.wrapT=Zi,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var eb,tb,nb,ib,sb,rb,ab,ob,lb,cb,ub,db,hb,fb,pb,mb,gb,vb,_b,yb,xb,bb,Mb,Sb,Tb,Ab,wb,Eb,Rb,Cb,$b,Ib,Pb,Db,Lb,Nb,Fb,Ub,kb,Ob,Bb,zb,Vb,Hb,Gb,Wb,qb,Xb,jb,Yb,Jb,Zb,Kb,Qb,eM,tM,nM,iM,sM,rM,aM,oM,lM,cM,uM,dM,hM,fM,pM,mM,gM,vM,_M,yM,xM,bM,MM,SM,TM,AM,wM,EM,RM,CM,$M,IM,PM,DM,LM,NM,FM,UM,kM,OM,BM,zM,VM,HM,GM,WM,qM,XM,jM,YM,JM,ZM,KM,QM,eS,tS,nS,iS,sS,rS,aS,oS,lS,cS,uS,dS,hS,fS,pS,mS,gS,vS,_S,yS,xS,bS,MS,SS,TS,AS,wS,ES,RS,CS,$S,IS,PS,gt,Yo,wu,DS,Zg,LS,rf,Ne,as,Tu,FS,v0,Kg,VS,HS,_0,y0,GS,WS,qS,Ca,i1,x0,b0,M0,S0,T0,A0,Qg,e0,t0,n0,i0,af,of,lf,nf,Ra,q1,X1,a0,Z1,Au,iT,rT,oT,cT,dT,pT,uf,df,MT,wT,ET,RT,CT,m0,Xo,sf,LT,NT,hf,ff,FT,w0,OT,rs,Ru,Ri=He(()=>{tf();tf();eb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tb=`#ifdef USE_ALPHAHASH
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
#endif`,nb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ib=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ab=`#ifdef USE_AOMAP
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
#endif`,ob=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lb=`#ifdef USE_BATCHING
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
#endif`,cb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ub=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,db=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fb=`#ifdef USE_IRIDESCENCE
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
#endif`,pb=`#ifdef USE_BUMPMAP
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
#endif`,mb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_b=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sb=`#define PI 3.141592653589793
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
} // validated`,Tb=`vec3 transformedNormal = objectNormal;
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
#endif`,Ab=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cb="gl_FragColor = linearToOutputTexel( gl_FragColor );",$b=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ib=`#ifdef USE_ENVMAP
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
#endif`,Pb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Db=`#ifdef USE_ENVMAP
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
#endif`,Lb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nb=`#ifdef USE_ENVMAP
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
#endif`,Fb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ub=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ob=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bb=`#ifdef USE_GRADIENTMAP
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
}`,zb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wb=`#ifdef USE_ANISOTROPY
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
#endif`,qb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jb=`PhysicalMaterial material;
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
#endif`,Zb=`uniform sampler2D dfgLUT;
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
}`,Kb=`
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
#endif`,Qb=`#if defined( RE_IndirectDiffuse )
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
#endif`,eM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cM=`#if defined( USE_POINTS_UV )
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
#endif`,uM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fM=`#if defined( USE_MORPHCOLORS )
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
#endif`,pM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mM=`#ifdef USE_MORPHTARGETS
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
#endif`,gM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_M=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,MM=`#ifdef USE_NORMALMAP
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
#endif`,SM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,EM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$M=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kM=`float getShadowMask() {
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
}`,OM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BM=`#ifdef USE_SKINNING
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
#endif`,zM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VM=`#ifdef USE_SKINNING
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
#endif`,HM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,GM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,XM=`#ifdef USE_TRANSMISSION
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
#endif`,jM=`#ifdef USE_TRANSMISSION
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
#endif`,YM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,QM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eS=`uniform sampler2D t2D;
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
}`,tS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nS=`uniform float backgroundBlurriness;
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
}`,iS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rS=`#include <common>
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
}`,aS=`#if DEPTH_PACKING == 3200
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
}`,oS=`#define DISTANCE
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
}`,lS=`#define DISTANCE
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
}`,cS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dS=`uniform float scale;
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
}`,hS=`uniform vec3 diffuse;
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
}`,fS=`#include <common>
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
}`,pS=`uniform vec3 diffuse;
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
}`,mS=`#define LAMBERT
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
}`,gS=`#define LAMBERT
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
}`,vS=`#define MATCAP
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
}`,_S=`#define MATCAP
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
}`,yS=`#define NORMAL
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
}`,xS=`#define NORMAL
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
}`,bS=`#define PHONG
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
}`,MS=`#define PHONG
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
}`,SS=`#define STANDARD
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
}`,TS=`#define STANDARD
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
}`,AS=`#define TOON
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
}`,wS=`#define TOON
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
}`,ES=`uniform float size;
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
}`,RS=`uniform vec3 diffuse;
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
}`,CS=`#include <common>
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
}`,$S=`uniform vec3 color;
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
}`,IS=`uniform float rotation;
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
}`,PS=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:eb,alphahash_pars_fragment:tb,alphamap_fragment:nb,alphamap_pars_fragment:ib,alphatest_fragment:sb,alphatest_pars_fragment:rb,aomap_fragment:ab,aomap_pars_fragment:ob,batching_pars_vertex:lb,batching_vertex:cb,begin_vertex:ub,beginnormal_vertex:db,bsdfs:hb,iridescence_fragment:fb,bumpmap_pars_fragment:pb,clipping_planes_fragment:mb,clipping_planes_pars_fragment:gb,clipping_planes_pars_vertex:vb,clipping_planes_vertex:_b,color_fragment:yb,color_pars_fragment:xb,color_pars_vertex:bb,color_vertex:Mb,common:Sb,defaultnormal_vertex:Tb,displacementmap_pars_vertex:Ab,displacementmap_vertex:wb,emissivemap_fragment:Eb,emissivemap_pars_fragment:Rb,colorspace_fragment:Cb,colorspace_pars_fragment:$b,envmap_fragment:Ib,envmap_common_pars_fragment:Pb,envmap_pars_fragment:Db,envmap_pars_vertex:Lb,envmap_physical_pars_fragment:Wb,envmap_vertex:Nb,fog_vertex:Fb,fog_pars_vertex:Ub,fog_fragment:kb,fog_pars_fragment:Ob,gradientmap_pars_fragment:Bb,lightmap_pars_fragment:zb,lights_lambert_fragment:Vb,lights_lambert_pars_fragment:Hb,lights_pars_begin:Gb,lights_toon_fragment:qb,lights_toon_pars_fragment:Xb,lights_phong_fragment:jb,lights_phong_pars_fragment:Yb,lights_physical_fragment:Jb,lights_physical_pars_fragment:Zb,lights_fragment_begin:Kb,lights_fragment_maps:Qb,lights_fragment_end:eM,lightprobes_pars_fragment:tM,logdepthbuf_fragment:nM,logdepthbuf_pars_fragment:iM,logdepthbuf_pars_vertex:sM,logdepthbuf_vertex:rM,map_fragment:aM,map_pars_fragment:oM,map_particle_fragment:lM,map_particle_pars_fragment:cM,metalnessmap_fragment:uM,metalnessmap_pars_fragment:dM,morphinstance_vertex:hM,morphcolor_vertex:fM,morphnormal_vertex:pM,morphtarget_pars_vertex:mM,morphtarget_vertex:gM,normal_fragment_begin:vM,normal_fragment_maps:_M,normal_pars_fragment:yM,normal_pars_vertex:xM,normal_vertex:bM,normalmap_pars_fragment:MM,clearcoat_normal_fragment_begin:SM,clearcoat_normal_fragment_maps:TM,clearcoat_pars_fragment:AM,iridescence_pars_fragment:wM,opaque_fragment:EM,packing:RM,premultiplied_alpha_fragment:CM,project_vertex:$M,dithering_fragment:IM,dithering_pars_fragment:PM,roughnessmap_fragment:DM,roughnessmap_pars_fragment:LM,shadowmap_pars_fragment:NM,shadowmap_pars_vertex:FM,shadowmap_vertex:UM,shadowmask_pars_fragment:kM,skinbase_vertex:OM,skinning_pars_vertex:BM,skinning_vertex:zM,skinnormal_vertex:VM,specularmap_fragment:HM,specularmap_pars_fragment:GM,tonemapping_fragment:WM,tonemapping_pars_fragment:qM,transmission_fragment:XM,transmission_pars_fragment:jM,uv_pars_fragment:YM,uv_pars_vertex:JM,uv_vertex:ZM,worldpos_vertex:KM,background_vert:QM,background_frag:eS,backgroundCube_vert:tS,backgroundCube_frag:nS,cube_vert:iS,cube_frag:sS,depth_vert:rS,depth_frag:aS,distance_vert:oS,distance_frag:lS,equirect_vert:cS,equirect_frag:uS,linedashed_vert:dS,linedashed_frag:hS,meshbasic_vert:fS,meshbasic_frag:pS,meshlambert_vert:mS,meshlambert_frag:gS,meshmatcap_vert:vS,meshmatcap_frag:_S,meshnormal_vert:yS,meshnormal_frag:xS,meshphong_vert:bS,meshphong_frag:MS,meshphysical_vert:SS,meshphysical_frag:TS,meshtoon_vert:AS,meshtoon_frag:wS,points_vert:ES,points_frag:RS,shadow_vert:CS,shadow_frag:$S,sprite_vert:IS,sprite_frag:PS},Yo=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new xo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:$r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:As});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===Rr&&(t.minFilter=ri),new Ta(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},wu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ta(1,10,null),this._boxMesh=new Rt(new Oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ws||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};DS=256,Zg=256,LS=512,rf=class{constructor(e){this._cubeMapGenerator=new wu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Su(6/r),16),DS),o=Math.min(2*a,Zg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Eu(a,!1,!1),i.texture.minFilter=ri);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=NS());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ws||e.mapping===Qs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Su(s),Zg),LS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ne={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},as={basic:{uniforms:Zn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Zn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Zn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Zn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Zn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Zn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Zn([Ne.points,Ne.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Zn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Zn([Ne.common,Ne.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Zn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Zn([Ne.sprite,Ne.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Zn([Ne.common,Ne.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Zn([Ne.lights,Ne.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};as.physical={uniforms:Zn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};Tu={r:0,b:0,g:0},FS=new Wt,v0=new at;v0.set(-1,0,0,0,1,0,0,0,1);Kg=256,VS=3,HS=20,_0=256,y0=16,GS=3,WS=new W,qS=new Je,Ca=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=WS}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,p=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,p===null&&(e.background=c.getClearColor(qS));let v=new Ta(i,s,u);return v.position.copy(o),v.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=p,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kg,Su(e))}_fromTexture(e,t){e.mapping===ws||e.mapping===Qs?this._setSize(e.image.length===0?Kg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Eu(e,!1,!1),i=Math.log2(e)-VS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Eu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=XS(),this._integrationMaterial=jS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/y0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-GS)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(_0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=YS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};i1={[Po]:"LINEAR_TONE_MAPPING",[Do]:"REINHARD_TONE_MAPPING",[Lo]:"CINEON_TONE_MAPPING",[Er]:"ACES_FILMIC_TONE_MAPPING",[Fo]:"AGX_TONE_MAPPING",[Uo]:"NEUTRAL_TONE_MAPPING",[No]:"CUSTOM_TONE_MAPPING"};x0=new ai,b0=new Ss(1,1),M0=new bo(1),S0=new po,T0=new Mc,A0=new xo,Qg=[],e0=[],t0=new Float32Array(16),n0=new Float32Array(9),i0=new Float32Array(4);af=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=T1(t.type)}},of=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G1(t.type)}},lf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},nf=/(\w+)(\])?(\[|\.)?/g;Ra=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);W1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};q1=37297,X1=0;a0=new at;Z1={[Po]:"Linear",[Do]:"Reinhard",[Lo]:"Cineon",[Er]:"ACESFilmic",[Fo]:"AgX",[Uo]:"Neutral",[No]:"Custom"};Au=new W;iT=/^[ \t]*#include +<([\w\d./]+)>/gm;rT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;oT={[Tr]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};cT={[Qs]:"ENVMAP_MODE_REFRACTION"};dT={[$h]:"ENVMAP_BLENDING_MULTIPLY",[$g]:"ENVMAP_BLENDING_MIX",[Ig]:"ENVMAP_BLENDING_ADD"};pT=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new df(e),t.set(e,i)),i}},df=class{constructor(e){this.id=pT++,this.code=e,this.usedTimes=0}};MT=0;wT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ET=`uniform sampler2D shadow_pass;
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
}`,RT=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],CT=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],m0=new Wt,Xo=new W,sf=new W;LT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NT=`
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

}`,hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pn({vertexShader:LT,fragmentShader:NT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ff=class extends Qi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,p=typeof XRWebGLBinding<"u",v=new hf,g={},b=t.getContextAttributes(),M=null,y=null,T=[],E=[],x=new Xe,S=null,D=null,A=new Yn;A.viewport=new tn;let F=new Yn;F.viewport=new tn;let R=[A,F],L=new Fc,N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Te=T[ue];return Te===void 0&&(Te=new ma,T[ue]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ue){let Te=T[ue];return Te===void 0&&(Te=new ma,T[ue]=Te),Te.getGripSpace()},this.getHand=function(ue){let Te=T[ue];return Te===void 0&&(Te=new ma,T[ue]=Te),Te.getHandSpace()};function U(ue){let Te=E.indexOf(ue.inputSource);if(Te===-1)return;let Fe=T[Te];Fe!==void 0&&(Fe.update(ue.inputSource,ue.frame,l||a),Fe.dispatchEvent({type:ue.type,data:ue.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",j);for(let ue=0;ue<T.length;ue++){let Te=E[ue];Te!==null&&(E[ue]=null,T[ue].disconnect(Te))}N=null,V=null,v.reset();for(let ue in g)delete g[ue];if(e.setRenderTarget(M),f=null,d=null,h=null,s=null,y=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),D!==null){let ue=D.camera;ue.fov=D.fov,ue.zoom=D.zoom,ue.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){o=ue,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ue){l=ue},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&p&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",j),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,je=null,Re=null;b.depth&&(Re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=b.stencil?ss:Ki,je=b.stencil?Cr:Bi);let Qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:zi,type:li,depthTexture:new Ss(d.textureWidth,d.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gn(f.framebufferWidth,f.framebufferHeight,{format:zi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),$e.setContext(s),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(ue){for(let Te=0;Te<ue.removed.length;Te++){let Fe=ue.removed[Te],je=E.indexOf(Fe);je>=0&&(E[je]=null,T[je].disconnect(Fe))}for(let Te=0;Te<ue.added.length;Te++){let Fe=ue.added[Te],je=E.indexOf(Fe);if(je===-1){for(let Qe=0;Qe<T.length;Qe++)if(Qe>=E.length){E.push(Fe),je=Qe;break}else if(E[Qe]===null){E[Qe]=Fe,je=Qe;break}if(je===-1)break}let Re=T[je];Re&&Re.connect(Fe)}}function k(ue,Te){Te===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Te.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let Te=ue.near,Fe=ue.far;v.texture!==null&&(v.depthNear>0&&(Te=v.depthNear),v.depthFar>0&&(Fe=v.depthFar)),L.near=F.near=A.near=Te,L.far=F.far=A.far=Fe,(N!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,V=L.far),L.layers.mask=ue.layers.mask|6,A.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let je=ue.parent,Re=L.cameras;k(L,je);for(let Qe=0;Qe<Re.length;Qe++)k(Re[Qe],je);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&ue.isPerspectiveCamera&&(D={camera:ue,fov:ue.fov,zoom:ue.zoom}),Q(ue,L,je)};function Q(ue,Te,Fe){Fe===null?ue.matrix.copy(Te.matrixWorld):(ue.matrix.copy(Fe.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Te.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Te.projectionMatrix),ue.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=yc*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ue){c=ue,d!==null&&(d.fixedFoveation=ue),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ue)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)},this.getCameraTexture=function(ue){return g[ue]};let pe=null;function fe(ue,Te){if(u=Te.getViewerPose(l||a),m=Te,u!==null){let Fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let je=!1;Fe.length!==L.cameras.length&&(L.cameras.length=0,je=!0);for(let Ye=0;Ye<Fe.length;Ye++){let Mt=Fe[Ye],St=null;if(f!==null)St=f.getViewport(Mt);else{let Gt=h.getViewSubImage(d,Mt);St=Gt.viewport,Ye===0&&(e.setRenderTargetTextures(y,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(y))}let dt=R[Ye];dt===void 0&&(dt=new Yn,dt.layers.enable(Ye),dt.viewport=new tn,R[Ye]=dt),dt.matrix.fromArray(Mt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Mt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(St.x,St.y,St.width,St.height),Ye===0&&(L.matrix.copy(dt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),je===!0&&L.cameras.push(dt)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){h=i.getBinding();let Ye=h.getDepthInformation(Fe[0]);Ye&&Ye.isValid&&Ye.texture&&v.init(Ye,s.renderState)}if(Re&&Re.includes("camera-access")&&p){e.state.unbindTexture(),h=i.getBinding();for(let Ye=0;Ye<Fe.length;Ye++){let Mt=Fe[Ye].camera;if(Mt){let St=g[Mt];St||(St=new Mo,g[Mt]=St);let dt=h.getCameraImage(Mt);St.sourceTexture=dt}}}}for(let Fe=0;Fe<T.length;Fe++){let je=E[Fe],Re=T[Fe];je!==null&&Re!==void 0&&Re.update(je,Te,l||a)}pe&&pe(ue,Te),Te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Te}),m=null}let $e=new g0;$e.setAnimationLoop(fe),this.setAnimationLoop=function(ue){pe=ue},this.dispose=function(){}}},FT=new Wt,w0=new at;w0.set(-1,0,0,0,1,0,0,0,1);OT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;Ru=class{constructor(e={}){let{canvas:t=Vg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=li}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let p=f,v=new Set([Wc,Gc,Hc]),g=new Set([li,Bi,Ea,Cr,Bc,zc]),b=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,x=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,F=!1,R=null,L=null,N=null,V=null;this._outputColorSpace=si;let U=0,B=0,j=null,k=-1,Q=null,pe=new tn,fe=new tn,$e=null,ue=new Je(0),Te=0,Fe=t.width,je=t.height,Re=1,Qe=null,Xt=null,Ye=new tn(0,0,Fe,je),Mt=new tn(0,0,Fe,je),St=!1,dt=new Ws,Gt=new Sc,kt=!1,jt=!1,Ft=new Wt,yn=new W,Kt=new tn,Hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function P(){return j===null?Re:1}let $=i;function se(C,z){return t.getContext(C,z)}let Y,_e,te,re,ee,he,I,w,G,de,ne,xe,Se,oe,le,Me,Oe,O,ae,ge,be,Ce,De;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Le,!1),$===null){let z="webgl2";if($=se(z,C),$===null)throw se(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(C){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),et("WebGLRenderer: "+C.message),C}function tt(){Y=new ZS($),Y.init(),be=new DT($,Y),_e=new BS($,Y,e,be),te=new IT($,Y),_e.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),L=$.createFramebuffer(),N=$.createFramebuffer(),V=$.createFramebuffer(),re=new e1($),ee=new vT,he=new PT($,Y,te,ee,_e,be,re),I=new JS(A),w=new Qx($),Ce=new kS($,w),G=new KS($,w,re,Ce),de=new n1($,G,w,Ce,re),O=new t1($,_e,he),le=new zS(ee),ne=new gT(A,I,Y,_e,Ce,le),xe=new UT(A,ee),Se=new yT,oe=new AT(Y),Oe=new US(A,I,te,de,m,c),Me=new $T(A,de,_e),De=new kT($,re,_e,te),ae=new OS($,Y,re),ge=new QS($,Y,re),re.programs=ne.programs,A.capabilities=_e,A.extensions=Y,A.properties=ee,A.renderLists=Se,A.shadowMap=Me,A.state=te,A.info=re}p!==li&&(D=new s1(p,t.width,t.height,o,s,r));let ve=new ff(A,$);this.xr=ve,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let C=Y.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Y.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(C){C===void 0||C===Re||(Re=C,this.setSize(Fe,je,!1))},this.getSize=function(C){return C.set(Fe,je)},this.setSize=function(C,z,K=!0){if(ve.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=C,je=z,t.width=Math.floor(C*Re),t.height=Math.floor(z*Re),K===!0&&(t.style.width=C+"px",t.style.height=z+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(Fe*Re,je*Re).floor()},this.setDrawingBufferSize=function(C,z,K){Fe=C,je=z,Re=K,t.width=Math.floor(C*K),t.height=Math.floor(z*K),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(p===li){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(pe)},this.getViewport=function(C){return C.copy(Ye)},this.setViewport=function(C,z,K,q){C.isVector4?Ye.set(C.x,C.y,C.z,C.w):Ye.set(C,z,K,q),te.viewport(pe.copy(Ye).multiplyScalar(P()).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,z,K,q){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,z,K,q),te.scissor(fe.copy(Mt).multiplyScalar(P()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(C){te.setScissorTest(St=C)},this.setOpaqueSort=function(C){Qe=C},this.setTransparentSort=function(C){Xt=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,K=!0){let q=0;if(C){let X=!1;if(j!==null){let Ae=j.texture.format;X=v.has(Ae)}if(X){let Ae=j.texture.type,ze=g.has(Ae),we=Oe.getClearColor(),Ue=Oe.getClearAlpha(),Ze=we.r,nt=we.g,$t=we.b;ze?(b[0]=Ze,b[1]=nt,b[2]=$t,b[3]=Ue,$.clearBufferuiv($.COLOR,0,b)):(M[0]=Ze,M[1]=nt,M[2]=$t,M[3]=Ue,$.clearBufferiv($.COLOR,0,M))}else q|=$.COLOR_BUFFER_BIT}z&&(q|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&$.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),D!==null&&D.dispose(),Oe.dispose(),Se.dispose(),oe.dispose(),he.dispose(),ee.dispose(),I.dispose(),de.dispose(),G.dispose(),Ce.dispose(),De.dispose(),ne.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",ap),ve.removeEventListener("sessionend",op),ur.stop()};function ht(C){C.preventDefault(),Gh("WebGLRenderer: Context Lost."),F=!0}function We(){Gh("WebGLRenderer: Context Restored."),F=!1;let C=re.autoReset,z=Me.enabled,K=Me.autoUpdate,q=Me.needsUpdate,X=Me.type;tt(),re.autoReset=C,Me.enabled=z,Me.autoUpdate=K,Me.needsUpdate=q,Me.type=X}function Le(C){et("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function mt(C){let z=C.target;z.removeEventListener("dispose",mt),xn(z)}function xn(C){Pi(C),ee.remove(C)}function Pi(C){let z=ee.get(C).programs;z!==void 0&&(z.forEach(function(K){ne.releaseProgram(K)}),(C.isShaderMaterial||C.isNodeMaterial)&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,K,q,X,Ae){z===null&&(z=Hn);let ze=X.isMesh&&X.matrixWorld.determinantAffine()<0,we=Py(C,z,K,q,X);te.setMaterial(q,ze);let Ue=K.index,Ze=1;if(q.wireframe===!0){if(Ue=G.getWireframeAttribute(K),Ue===void 0)return;Ze=2}let nt=K.drawRange,$t=K.attributes.position,Ge=nt.start*Ze,Tt=(nt.start+nt.count)*Ze;Ae!==null&&(Ge=Math.max(Ge,Ae.start*Ze),Tt=Math.min(Tt,(Ae.start+Ae.count)*Ze)),Ue!==null?(Ge=Math.max(Ge,0),Tt=Math.min(Tt,Ue.count)):$t!=null&&(Ge=Math.max(Ge,0),Tt=Math.min(Tt,$t.count));let dn=Tt-Ge;if(dn<0||dn===1/0)return;Ce.setup(X,q,we,K,Ue);let Qt,Yt=ae;if(Ue!==null&&(Qt=w.get(Ue),Yt=ge,Yt.setIndex(Qt)),X.isMesh)q.wireframe===!0?(te.setLineWidth(q.wireframeLinewidth*P()),Yt.setMode($.LINES)):Yt.setMode($.TRIANGLES);else if(X.isLine){let Gn=q.linewidth;Gn===void 0&&(Gn=1),te.setLineWidth(Gn*P()),X.isLineSegments?Yt.setMode($.LINES):X.isLineLoop?Yt.setMode($.LINE_LOOP):Yt.setMode($.LINE_STRIP)}else X.isPoints?Yt.setMode($.POINTS):X.isSprite&&Yt.setMode($.TRIANGLES);if(X.isBatchedMesh)if(Y.get("WEBGL_multi_draw"))Yt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Gn=X._multiDrawStarts,Ve=X._multiDrawCounts,ti=X._multiDrawCount,Ot=Ue?w.get(Ue).bytesPerElement:1,dr=ee.get(q).currentProgram.getUniforms();for(let Wn=0;Wn<ti;Wn++)dr.setValue($,"_gl_DrawID",Wn),Yt.render(Gn[Wn]/Ot,Ve[Wn])}else if(X.isInstancedMesh)Yt.renderInstances(Ge,dn,X.count);else if(K.isInstancedBufferGeometry){let Gn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ve=Math.min(K.instanceCount,Gn);Yt.renderInstances(Ge,dn,Ve)}else Yt.render(Ge,dn)};function rp(C,z,K,q){R!==null&&C.isNodeMaterial&&R.setObject(q,C),kt===!0&&le.setState(C,K,!1),C.transparent===!0&&C.side===Jn&&C.forceSinglePass===!1?(C.side=On,C.needsUpdate=!0,Ya(C,z,q),C.side=Ks,C.needsUpdate=!0,Ya(C,z,q),C.side=Jn):Ya(C,z,q)}this.compile=function(C,z,K=null){K===null&&(K=C),R!==null&&R.renderStart(C,z,K),E=oe.get(K),E.init(z),S.push(E),K.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),C!==K&&C.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),jt=this.localClippingEnabled,kt=le.init(this.clippingPlanes,jt),kt===!0&&le.setGlobalState(this.clippingPlanes,z),R!==null&&Me.render(E.state.shadowsArray,K,z);let q=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let ze=0;ze<Ae.length;ze++){let we=Ae[ze];rp(we,K,z,X),q.add(we)}else rp(Ae,K,z,X),q.add(Ae)}),E=S.pop(),R!==null&&R.renderEnd(),q},this.compileAsync=function(C,z,K=null){let q=this.compile(C,z,K);return new Promise(X=>{function Ae(){if(q.forEach(function(ze){let Ue=ee.get(ze).currentProgram;(Ue===void 0||Ue.isReady())&&q.delete(ze)}),q.size===0){X(C);return}setTimeout(Ae,10)}Y.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let yd=null;function $y(C){yd&&yd(C)}function ap(){ur.stop()}function op(){ur.start()}let ur=new g0;ur.setAnimationLoop($y),typeof self<"u"&&ur.setContext(self),this.setAnimationLoop=function(C){yd=C,ve.setAnimationLoop(C),C===null?ur.stop():ur.start()},ve.addEventListener("sessionstart",ap),ve.addEventListener("sessionend",op),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;R!==null&&R.renderStart(C,z);let K=ve.enabled===!0&&ve.isPresenting===!0,q=D!==null&&(j===null||K)&&D.begin(A,j);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(z),z=ve.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,z,j),E=oe.get(C,S.length),E.init(z),E.state.textureUnits=he.getTextureUnits(),S.push(E),Ft.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Gt.setFromArrayCamera(z):dt.setFromProjectionMatrix(Ft,Ai,z.reversedDepth),jt=this.localClippingEnabled,kt=le.init(this.clippingPlanes,jt),T=Se.get(C,x.length),T.init(),x.push(T),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let ze=A.xr.getDepthSensingMesh();ze!==null&&xd(ze,z,-1/0,A.sortObjects)}xd(C,z,0,A.sortObjects),T.finish(),R!==null&&R.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(Qe,Xt),Un=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Un&&Oe.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),kt===!0&&le.beginShadows();let X=E.state.shadowsArray;if(Me.render(X,C,z),kt===!0&&le.endShadows(),(q&&D.hasRenderPass())===!1){let ze=T.opaque,we=T.transmissive;if(E.setupLights(),z.isArrayCamera){let Ue=z.cameras;if(we.length>0)for(let Ze=0,nt=Ue.length;Ze<nt;Ze++){let $t=Ue[Ze];cp(ze,we,C,$t)}Un&&Oe.render(C);for(let Ze=0,nt=Ue.length;Ze<nt;Ze++){let $t=Ue[Ze];lp(T,C,$t,$t.viewport)}}else we.length>0&&cp(ze,we,C,z),Un&&Oe.render(C),lp(T,C,z)}j!==null&&B===0&&(he.updateMultisampleRenderTarget(j),he.updateRenderTargetMipmap(j)),q&&D.end(A),C.isScene===!0&&C.onAfterRender(A,C,z),Ce.resetDefaultState(),k=-1,Q=null,S.pop(),S.length>0?(E=S[S.length-1],he.setTextureUnits(E.state.textureUnits),kt===!0&&le.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,R!==null&&R.renderEnd()};function xd(C,z,K,q){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){let ze=z.isArrayCamera?Gt:dt;if(!C.frustumCulled||C.intersectsFrustum(ze)){q&&Kt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ft);let we=de.update(C),Ue=C.material;Ue.visible&&T.push(C,we,Ue,K,Kt.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let ze=z.isArrayCamera?Gt:dt;if(!C.frustumCulled||C.intersectsFrustum(ze)){let we=de.update(C),Ue=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Kt.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Kt.copy(we.boundingSphere.center)),Kt.applyMatrix4(C.matrixWorld).applyMatrix4(Ft)),Array.isArray(Ue)){let Ze=we.groups;for(let nt=0,$t=Ze.length;nt<$t;nt++){let Ge=Ze[nt],Tt=Ue[Ge.materialIndex];Tt&&Tt.visible&&T.push(C,we,Tt,K,Kt.z,Ge,z)}}else Ue.visible&&T.push(C,we,Ue,K,Kt.z,null,z)}}}let Ae=C.children;for(let ze=0,we=Ae.length;ze<we;ze++)xd(Ae[ze],z,K,q)}function lp(C,z,K,q){let{opaque:X,transmissive:Ae,transparent:ze}=C;E.setupLightsView(K),kt===!0&&le.setGlobalState(A.clippingPlanes,K),q&&te.viewport(pe.copy(q)),X.length>0&&ml(X,z,K),Ae.length>0&&ml(Ae,z,K),ze.length>0&&ml(ze,z,K),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function cp(C,z,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let Ge=Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new gn(1,1,{generateMipmaps:!0,type:Ge?In:li,minFilter:Rr,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Ae=E.state.transmissionRenderTarget[q.id],ze=q.viewport||pe;Ae.setSize(ze.z*A.transmissionResolutionScale,ze.w*A.transmissionResolutionScale);let we=A.getRenderTarget(),Ue=A.getActiveCubeFace(),Ze=A.getActiveMipmapLevel();A.setRenderTarget(Ae),A.getClearColor(ue),Te=A.getClearAlpha(),Te<1&&A.setClearColor(16777215,.5),A.clear(),Un&&Oe.render(K);let nt=A.toneMapping;A.toneMapping=is;let $t=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),kt===!0&&le.setGlobalState(A.clippingPlanes,q),ml(C,K,q),he.updateMultisampleRenderTarget(Ae),he.updateRenderTargetMipmap(Ae),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Tt=0,dn=z.length;Tt<dn;Tt++){let Qt=z[Tt],{object:Yt,geometry:Gn,material:Ve,group:ti}=Qt;if(Ve.side===Jn&&Yt.layers.test(q.layers)){let Ot=Ve.side;Ve.side=On,Ve.needsUpdate=!0,up(Yt,K,q,Gn,Ve,ti),Ve.side=Ot,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(he.updateMultisampleRenderTarget(Ae),he.updateRenderTargetMipmap(Ae))}A.setRenderTarget(we,Ue,Ze),A.setClearColor(ue,Te),$t!==void 0&&(q.viewport=$t),A.toneMapping=nt}function ml(C,z,K){let q=z.isScene===!0?z.overrideMaterial:null;for(let X=0,Ae=C.length;X<Ae;X++){let ze=C[X],{object:we,geometry:Ue,group:Ze}=ze,nt=ze.material;nt.allowOverride===!0&&q!==null&&(nt=q),we.layers.test(K.layers)&&up(we,z,K,Ue,nt,Ze)}}function up(C,z,K,q,X,Ae){R!==null&&X.isNodeMaterial&&R.setObject(C,X),C.onBeforeRender(A,z,K,q,X,Ae),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(A,z,K,q,C,Ae),X.transparent===!0&&X.side===Jn&&X.forceSinglePass===!1?(X.side=On,X.needsUpdate=!0,A.renderBufferDirect(K,z,q,X,C,Ae),X.side=Ks,X.needsUpdate=!0,A.renderBufferDirect(K,z,q,X,C,Ae),X.side=Jn):A.renderBufferDirect(K,z,q,X,C,Ae),C.onAfterRender(A,z,K,q,X,Ae)}function dp(C){let z=0;for(let K of C)K.texture!==null&&z++;return z}function Ya(C,z,K){z.isScene!==!0&&(z=Hn);let q=ee.get(C),X=E.state.lights,Ae=E.state.shadowsArray,ze=X.state.version,we=ne.getParameters(C,X.state,Ae,z,K,E.state.lightProbeGridArray),Ue=ne.getProgramCacheKey(we),Ze=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let nt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=I.get(C.envMap||q.environment,nt),q.envMapRotation=q.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",mt),Ze=new Map,q.programs=Ze,q.programVariants=new Map);let $t=Ze.get(Ue);if($t!==void 0){if(q.currentProgram===$t&&q.lightsStateVersion===ze)return fp(C,we),$t}else we.uniforms=ne.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,K,we),C.onBeforeCompile(we,A),$t=ne.acquireProgram(we,Ue),Ze.set(Ue,$t),q.uniforms=we.uniforms;let Ge=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=le.uniform),fp(C,we),q.needsLights=Ly(C),q.lightsStateVersion=ze,q.needsLights&&(Ge.ambientLightColor.value=X.state.ambient,Ge.sunLights.value=X.state.sun,Ge.sunLightShadows.value=X.state.sunShadow,Ge.directionalLights.value=X.state.directional,Ge.directionalLightShadows.value=X.state.directionalShadow,Ge.spotLights.value=X.state.spot,Ge.spotLightShadows.value=X.state.spotShadow,Ge.rectAreaLights.value=X.state.rectArea,Ge.ltc_1.value=X.state.rectAreaLTC1,Ge.ltc_2.value=X.state.rectAreaLTC2,Ge.pointLights.value=X.state.point,Ge.pointLightShadows.value=X.state.pointShadow,Ge.hemisphereLights.value=X.state.hemi,Ge.sunShadowMatrix.value=X.state.sunShadowMatrix,Ge.sunShadowCascade.value=X.state.sunShadowCascade,Ge.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ge.spotLightMatrix.value=X.state.spotLightMatrix,Ge.spotLightMap.value=X.state.spotLightMap,Ge.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=dp(E.state.lightProbeGridArray),q.currentProgram=$t,q.uniformsList=null,$t}function Iy(C,z,K,q,X){let Ae=ee.get(C),ze=Ae.currentProgram.id+","+q+","+X,we=Ae.programVariants.get(ze);return we===void 0?(we=Ya(C,z,K),Ae.programVariants.set(ze,we)):(Ae.currentProgram=we,Ae.uniformsList=null,Ae.outputColorSpace=q,Ae.toneMapping=X),we}function hp(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=Ra.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function fp(C,z){let K=ee.get(C);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function Py(C,z,K,q,X){z.isScene!==!0&&(z=Hn),he.resetTextureUnits();let Ae=z.fog,ze=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,we=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:At.workingColorSpace,Ue=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ze=I.get(q.envMap||ze,Ue),nt=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,$t=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ge=!!K.morphAttributes.position,Tt=!!K.morphAttributes.normal,dn=!!K.morphAttributes.color,Qt=is;q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Qt=A.toneMapping);let Yt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Gn=Yt!==void 0?Yt.length:0,Ve=ee.get(q),ti=E.state.lights;if(kt===!0&&(jt===!0||C!==Q)){let rn=C===Q&&q.id===k;le.setState(q,C,rn)}let Ot=!1,dr=!1;q.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==ti.state.version||X.isBatchedMesh&&Ve.batching===!1||!X.isBatchedMesh&&Ve.batching===!0||X.isBatchedMesh&&Ve.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ve.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ve.instancing===!1||!X.isInstancedMesh&&Ve.instancing===!0||X.isSkinnedMesh&&Ve.skinning===!1||!X.isSkinnedMesh&&Ve.skinning===!0||X.isInstancedMesh&&Ve.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ve.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ve.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ve.instancingMorph===!1&&X.morphTexture!==null||Ve.envMap!==Ze||q.fog===!0&&Ve.fog!==Ae||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==le.numPlanes||Ve.numIntersection!==le.numIntersection)||Ve.vertexAlphas!==nt||Ve.vertexTangents!==$t||Ve.morphTargets!==Ge||Ve.morphNormals!==Tt||Ve.morphColors!==dn||Ve.morphTargetsCount!==Gn||Ve.numLightProbeGrids!==dp(E.state.lightProbeGridArray)?Ot=!0:(Ve.outputColorSpace!==we||Ve.toneMapping!==Qt)&&(dr=!0):(Ot=!0,Ve.__version=q.version);let Wn=Ve.currentProgram;(Ot===!0||dr===!0)&&(Wn=dr===!0?Iy(q,z,X,we,Qt):Ya(q,z,X),R&&q.isNodeMaterial&&R.onUpdateProgram(q,Wn,Ve));let gl=!1,Ds=!1,hr=!1,Lt=Wn.getUniforms(),Nn=Ve.uniforms;if(te.useProgram(Wn.program)&&(gl=!0,Ds=!0,hr=!0),q.id!==k&&(k=q.id,Ds=!0),gl||Q!==C){te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Lt.setValue($,"projectionMatrix",C.projectionMatrix),Lt.setValue($,"viewMatrix",C.matrixWorldInverse);let En=Lt.map.cameraPosition;En!==void 0&&En.setValue($,yn.setFromMatrixPosition(C.matrixWorld)),_e.logarithmicDepthBuffer&&Lt.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Lt.setValue($,"isOrthographic",C.isOrthographicCamera===!0),Q!==C&&(Q=C,Ds=!0,hr=!0)}if(Ve.needsLights&&(ti.state.sunShadowMap.length>0&&Lt.setValue($,"sunShadowMap",ti.state.sunShadowMap,he),ti.state.directionalShadowMap.length>0&&Lt.setValue($,"directionalShadowMap",ti.state.directionalShadowMap,he),ti.state.spotShadowMap.length>0&&Lt.setValue($,"spotShadowMap",ti.state.spotShadowMap,he),ti.state.pointShadowMap.length>0&&Lt.setValue($,"pointShadowMap",ti.state.pointShadowMap,he)),X.isSkinnedMesh){Lt.setOptional($,X,"bindMatrix"),Lt.setOptional($,X,"bindMatrixInverse");let rn=X.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Lt.setValue($,"boneTexture",rn.boneTexture,he))}X.isBatchedMesh&&(Lt.setOptional($,X,"batchingTexture"),Lt.setValue($,"batchingTexture",X._matricesTexture,he),Lt.setOptional($,X,"batchingIdTexture"),Lt.setValue($,"batchingIdTexture",X._indirectTexture,he),Lt.setOptional($,X,"batchingColorTexture"),X._colorsTexture!==null&&Lt.setValue($,"batchingColorTexture",X._colorsTexture,he));let Di=K.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&O.update(X,K,Wn),(Ds||Ve.receiveShadow!==X.receiveShadow)&&(Ve.receiveShadow=X.receiveShadow,Lt.setValue($,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(Nn.envMapIntensity.value=z.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=BT()),Ds){if(Lt.setValue($,"toneMappingExposure",A.toneMappingExposure),Ve.needsLights&&Dy(Nn,hr),Ae&&q.fog===!0&&xe.refreshFogUniforms(Nn,Ae),xe.refreshMaterialUniforms(Nn,q,Re,je,E.state.transmissionRenderTarget[C.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let rn=y,En=0;for(let qi of E.state.lightProbeGridArray)qi.texture!==null&&(rn.textures[En]=qi.texture,rn.min[En]=qi.boundingBox.min,rn.max[En]=qi.boundingBox.max,rn.resolution[En]=qi.resolution,rn.intensity[En]=qi.intensity,En++);for(let qi in rn)rn[qi].length=En;Nn.probesSH.value=rn.textures,Nn.probesMin.value=rn.min,Nn.probesMax.value=rn.max,Nn.probesResolution.value=rn.resolution,Nn.probesIntensity.value=rn.intensity}Ra.upload($,hp(Ve),Nn,he)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ra.upload($,hp(Ve),Nn,he),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Lt.setValue($,"center",X.center),Lt.setValue($,"modelViewMatrix",X.modelViewMatrix),Lt.setValue($,"normalMatrix",X.normalMatrix),Lt.setValue($,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let rn=q.uniformsGroups;for(let En=0,qi=rn.length;En<qi;En++){let mp=rn[En];De.update(mp,Wn),De.bind(mp,Wn)}}return Wn}function Dy(C,z){C.ambientLightColor.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Ly(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,z,K){let q=ee.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ee.get(C.texture).__webglTexture=z,ee.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let K=ee.get(C);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,K=0){j=C,U=z,B=K;let q=null,X=!1,Ae=!1;if(C){let we=ee.get(C);if(we.__useDefaultFramebuffer!==void 0){te.bindFramebuffer($.FRAMEBUFFER,we.__webglFramebuffer),pe.copy(C.viewport),fe.copy(C.scissor),$e=C.scissorTest,te.viewport(pe),te.scissor(fe),te.setScissorTest($e),k=-1;return}else if(we.__webglFramebuffer===void 0)he.setupRenderTarget(C);else if(we.__hasExternalTextures)he.rebindTextures(C,ee.get(C.texture).__webglTexture,ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let nt=C.depthTexture;if(we.__boundDepthTexture!==nt){if(nt!==null&&ee.has(nt)&&(C.width!==nt.image.width||C.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(C)}}let Ue=C.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ae=!0);let Ze=ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[z])?q=Ze[z][K]:q=Ze[z],X=!0):C.samples>0&&he.useMultisampledRTT(C)===!1?q=ee.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?q=Ze[K]:q=Ze,pe.copy(C.viewport),fe.copy(C.scissor),$e=C.scissorTest}else pe.copy(Ye).multiplyScalar(Re).round(),fe.copy(Mt).multiplyScalar(Re).round(),$e=St;if(K!==0&&(q=L),te.bindFramebuffer($.FRAMEBUFFER,q)&&te.drawBuffers(C,q),te.viewport(pe),te.scissor(fe),te.setScissorTest($e),X){let we=ee.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+z,we.__webglTexture,K)}else if(Ae){let we=z;for(let Ue=0;Ue<C.textures.length;Ue++){let Ze=ee.get(C.textures[Ue]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ue,Ze.__webglTexture,K,we)}}else if(C!==null&&K!==0){let we=ee.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,we.__webglTexture,K)}k=-1};function pp(C){let z=ee.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=_e.textureFormatReadable(C.format),z.__typeReadable=_e.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,K,q,X,Ae,ze,we=0){if(!(C&&C.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Ue=Ue[ze]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ze=te.getBoundFramebuffer($.READ_FRAMEBUFFER);te.bindFramebuffer($.READ_FRAMEBUFFER,Ue);try{let nt=C.textures[we],$t=nt.format,Ge=nt.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+we);let Tt=pp(nt);if(Tt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-q&&K>=0&&K<=C.height-X&&$.readPixels(z,K,q,X,be.convert($t),be.convert(Ge),Ae)}finally{te.bindFramebuffer($.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(C,z,K,q,X,Ae,ze,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Ue=Ue[ze]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(z>=0&&z<=C.width-q&&K>=0&&K<=C.height-X){let Ze=te.getBoundFramebuffer($.READ_FRAMEBUFFER);te.bindFramebuffer($.READ_FRAMEBUFFER,Ue);let nt=C.textures[we],$t=nt.format,Ge=nt.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+we);let Tt=pp(nt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,dn),$.bufferData($.PIXEL_PACK_BUFFER,Ae.byteLength,$.STREAM_READ),$.readPixels(z,K,q,X,be.convert($t),be.convert(Ge),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),te.bindFramebuffer($.READ_FRAMEBUFFER,Ze);let Qt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Gg($,Qt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,dn),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ae),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(dn),$.deleteSync(Qt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,K=0){let q=Math.pow(2,-K),X=Math.floor(C.image.width*q),Ae=Math.floor(C.image.height*q),ze=z!==null?z.x:0,we=z!==null?z.y:0;he.setTexture2D(C,0),te.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,K,0,0,ze,we,X,Ae),te.unbindTexture()},this.copyTextureToTexture=function(C,z,K=null,q=null,X=0,Ae=0){let ze,we,Ue,Ze,nt,$t,Ge,Tt,dn,Qt=C.isCompressedTexture?C.mipmaps[Ae]:C.image;if(K!==null)ze=K.max.x-K.min.x,we=K.max.y-K.min.y,Ue=K.isBox3?K.max.z-K.min.z:1,Ze=K.min.x,nt=K.min.y,$t=K.isBox3?K.min.z:0;else{let Lt=Math.pow(2,-X);ze=Math.floor(C.width*Lt),we=Math.floor(C.height*Lt),C.isDataArrayTexture?Ue=Qt.depth:C.isData3DTexture?Ue=Math.floor(Qt.depth*Lt):Ue=1,Ze=0,nt=0,$t=0}q!==null?(Ge=q.x,Tt=q.y,dn=q.z):(Ge=0,Tt=0,dn=0);let Yt=be.convert(z.format),Gn=be.convert(z.type),Ve;z.isData3DTexture?(he.setTexture3D(z,0),Ve=$.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(he.setTexture2DArray(z,0),Ve=$.TEXTURE_2D_ARRAY):(he.setTexture2D(z,0),Ve=$.TEXTURE_2D),te.activeTexture($.TEXTURE0),te.pixelStorei($.UNPACK_FLIP_Y_WEBGL,z.flipY),te.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),te.pixelStorei($.UNPACK_ALIGNMENT,z.unpackAlignment);let ti=te.getParameter($.UNPACK_ROW_LENGTH),Ot=te.getParameter($.UNPACK_IMAGE_HEIGHT),dr=te.getParameter($.UNPACK_SKIP_PIXELS),Wn=te.getParameter($.UNPACK_SKIP_ROWS),gl=te.getParameter($.UNPACK_SKIP_IMAGES);te.pixelStorei($.UNPACK_ROW_LENGTH,Qt.width),te.pixelStorei($.UNPACK_IMAGE_HEIGHT,Qt.height),te.pixelStorei($.UNPACK_SKIP_PIXELS,Ze),te.pixelStorei($.UNPACK_SKIP_ROWS,nt),te.pixelStorei($.UNPACK_SKIP_IMAGES,$t);let Ds=C.isDataArrayTexture||C.isData3DTexture,hr=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let Lt=ee.get(C),Nn=ee.get(z),Di=ee.get(Lt.__renderTarget),rn=ee.get(Nn.__renderTarget);te.bindFramebuffer($.READ_FRAMEBUFFER,Di.__webglFramebuffer),te.bindFramebuffer($.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let En=0;En<Ue;En++)Ds&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ee.get(C).__webglTexture,X,$t+En),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ee.get(z).__webglTexture,Ae,dn+En)),$.blitFramebuffer(Ze,nt,Ze+ze,nt+we,Ge,Tt,Ge+ze,Tt+we,$.DEPTH_BUFFER_BIT,$.NEAREST);te.bindFramebuffer($.READ_FRAMEBUFFER,null),te.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||ee.has(C)){let Lt=ee.get(C),Nn=ee.get(z);te.bindFramebuffer($.READ_FRAMEBUFFER,N),te.bindFramebuffer($.DRAW_FRAMEBUFFER,V);for(let Di=0;Di<Ue;Di++)Ds?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Lt.__webglTexture,X,$t+Di):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Lt.__webglTexture,X),hr?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Nn.__webglTexture,Ae,dn+Di):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Nn.__webglTexture,Ae),X!==0?$.blitFramebuffer(Ze,nt,Ze+ze,nt+we,Ge,Tt,Ge+ze,Tt+we,$.COLOR_BUFFER_BIT,$.NEAREST):hr?$.copyTexSubImage3D(Ve,Ae,Ge,Tt,dn+Di,Ze,nt,ze,we):$.copyTexSubImage2D(Ve,Ae,Ge,Tt,Ze,nt,ze,we);te.bindFramebuffer($.READ_FRAMEBUFFER,null),te.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else hr?C.isDataTexture||C.isData3DTexture?$.texSubImage3D(Ve,Ae,Ge,Tt,dn,ze,we,Ue,Yt,Gn,Qt.data):z.isCompressedArrayTexture?$.compressedTexSubImage3D(Ve,Ae,Ge,Tt,dn,Qt.width,Qt.height,Ue,Yt,Qt.data):$.texSubImage3D(Ve,Ae,Ge,Tt,dn,ze,we,Ue,Yt,Gn,Qt):C.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ae,Ge,Tt,ze,we,Yt,Gn,Qt.data):C.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ae,Ge,Tt,Qt.width,Qt.height,Yt,Qt.data):$.texSubImage2D($.TEXTURE_2D,Ae,Ge,Tt,ze,we,Yt,Gn,Qt);te.pixelStorei($.UNPACK_ROW_LENGTH,ti),te.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ot),te.pixelStorei($.UNPACK_SKIP_PIXELS,dr),te.pixelStorei($.UNPACK_SKIP_ROWS,Wn),te.pixelStorei($.UNPACK_SKIP_IMAGES,gl),Ae===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&$.generateMipmap(Ve),te.unbindTexture()},this.initRenderTarget=function(C){ee.get(C).__webglFramebuffer===void 0&&he.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?he.setTextureCube(C,0):C.isData3DTexture?he.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?he.setTexture2DArray(C,0):he.setTexture2D(C,0),te.unbindTexture()},this.resetState=function(){U=0,B=0,j=null,te.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}});var Pa,pf=He(()=>{Pa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var _i,zT,mf,VT,tr,Da=He(()=>{Ri();_i=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},zT=new Sr(-1,1,1,-1,0,1),mf=class extends Sn{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}},VT=new mf,tr=class{constructor(e){this._mesh=new Rt(VT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Pu,E0=He(()=>{Ri();Da();Pu=class extends _i{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Rs.clone(e.uniforms),this.material=new pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new tr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Jo,Du,R0=He(()=>{Da();Jo=class extends _i{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Du=class extends _i{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Lu,C0=He(()=>{Ri();pf();E0();R0();Lu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Xe);this._width=i.width,this._height=i.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pu(Pa),this.copyPass.material.blending=As,this.timer=new $o}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jo!==void 0&&(a instanceof Jo?i=!0:a instanceof Du&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Nu,$0=He(()=>{Ri();Da();Nu=class extends _i{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Je}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}});var I0,P0=He(()=>{Ri();I0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var La,D0=He(()=>{Ri();Da();pf();P0();La=class n extends _i{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Xe(e.x,e.y):new Xe(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:In,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new gn(r,a,{type:In,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new gn(r,a,{type:In,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=I0;this.highPassUniforms=Rs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Xe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Rs.clone(Pa.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader,premultipliedAlpha:!0,blending:Ar,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new Gs,this._fsQuad=new tr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Xe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new pn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Xe(.5,.5)},direction:{value:new Xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};La.BlurDirectionX=new Xe(1,0);La.BlurDirectionY=new Xe(0,1)});var Zo,L0=He(()=>{Zo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Fu,N0=He(()=>{Ri();Da();L0();Fu=class extends _i{constructor(){super(),this.isOutputPass=!0,this.uniforms=Rs.clone(Zo.uniforms),this.material=new ba({name:Zo.name,uniforms:this.uniforms,vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader}),this._fsQuad=new tr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},At.getTransfer(this._outputColorSpace)===Ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Po?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Er?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Uo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===No&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function U0(n=22,e=44){let t=[],i=[],s=[],r=(h,d,f)=>{let m=Math.min(1,Math.max(0,(f-h)/(d-h)));return m*m*(3-2*m)};for(let h=1;h<n;h++){let d=Math.PI*h/n,f=-Math.cos(d),m=Math.pow(Math.sin(d),.82);for(let p=0;p<e;p++){let v=p/e*2-1,g=Math.PI*Math.sign(v)*Math.pow(Math.abs(v),1.7),b=Math.cos(g)*m,M=Math.sin(g)*m*.74*(1-.07*f*f);b*=b>0?.36:.64;let y=0;if(b>0){let T=.085*Math.sin(f*3.1),E=1-r(.7,.96,Math.abs(f)),x=M-T;y=Math.exp(-((x/.075)**2))*E,b+=Math.exp(-(((Math.abs(x)-.17)/.1)**2))*.045*E-y*.25}t.push(f,b,M),i.push(y)}}let a=t.length/3;t.push(-1,0,0),i.push(0);let o=a+1;t.push(1,0,0),i.push(0);let c=(h,d)=>(h-1)*e+d%e;for(let h=1;h<n-1;h++)for(let d=0;d<e;d++)s.push(c(h,d),c(h,d+1),c(h+1,d),c(h,d+1),c(h+1,d+1),c(h+1,d));for(let h=0;h<e;h++)s.push(a,c(1,h+1),c(1,h),o,c(n-1,h),c(n-1,h+1));let l=new Sn;return l.setAttribute("position",new Nt(t,3)),l.setAttribute("crease",new Nt(i,1)),l.setIndex(s),l.computeVertexNormals(),l.attributes.normal.getX(o)<0&&(s.reverse(),l.setIndex(s),l.computeVertexNormals()),l}function k0(n){let e=new To({roughness:.55,metalness:0,clearcoat:.2,clearcoatRoughness:.3}),t=Hr.map(([,i])=>new Je(i));return n.uStops={value:t},n.uAt={value:Hr.map(([i])=>i)},e.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float crease; attribute float seed; varying float vCrease; varying float vSeed; varying vec3 vLocal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCrease = crease; vSeed = seed; vLocal = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uRoast; uniform vec3 uStops[${t.length}]; uniform float uAt[${t.length}];
        varying float vCrease; varying float vSeed; varying vec3 vLocal;
        ${Ko}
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
          normal = normalize(abs(det)*normal - sign(det)*(hx*r1 + hy*r2)); }`)},e}var F0,Ko,Uu=He(()=>{Ri();Rn();F0=.43;Ko=`
float hash3(vec3 p){ p = fract(p*0.3183099 + vec3(0.1,0.2,0.3)); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x), mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x), mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y), f.z); }
`});function B0(n,e){let t={n,pos:new Float32Array(n*3),prev:new Float32Array(n*3),rad:new Float32Array(n),quat:new Float32Array(n*4),axis:new Float32Array(n*3),seed:new Float32Array(n),wait:new Float32Array(n)};for(let i=0;i<n;i++){t.rad[i]=.27*(.9+e()*.2),t.seed[i]=e();let s=e()-.5,r=e()-.5,a=e()-.5,o=e()-.5,c=Math.hypot(s,r,a,o)||1;t.quat.set([s/c,r/c,a/c,o/c],i*4);let l=e()*6.283;t.axis.set([Math.cos(l),Math.sin(l)*.5,Math.sin(l)],i*3)}return t}function Na(n,e,t,i,s,r=0,a=0,o=0,c=1/120){n.pos[e*3]=t,n.pos[e*3+1]=i,n.pos[e*3+2]=s,n.prev[e*3]=t-r*c,n.prev[e*3+1]=i-a*c,n.prev[e*3+2]=s-o*c}function vf(n,e){let i=0;for(let s=-Pt.R+.4;s<Pt.R&&i<n.n;s+=.5*.84)for(let r=-Pt.R;r<Pt.R&&i<n.n;r+=.5)for(let a=Pt.z0+.3;a<Pt.z1-.2&&i<n.n;a+=.5){let o=r+(e()-.5)*.2+(s>-3?.5:0),c=s+(o>0?o*.12:0);Math.hypot(o,c)>Pt.R-.35||Na(n,i++,o,c,a+(e()-.5)*.15)}}function HT(n,e){let{pos:t,rad:i,n:s,wait:r}=n,a=.62*e;Ou.length<s&&(Ou=new Int32Array(s)),ku.fill(-1);for(let o=0;o<s;o++){if(r[o]>0)continue;let c=O0(Math.floor(t[o*3]/a),Math.floor(t[o*3+1]/a),Math.floor(t[o*3+2]/a));Ou[o]=ku[c],ku[c]=o}for(let o=0;o<s;o++){if(r[o]>0)continue;let c=o*3,l=Math.floor(t[c]/a),u=Math.floor(t[c+1]/a),h=Math.floor(t[c+2]/a);for(let d=-1;d<=1;d++)for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++)for(let p=ku[O0(l+d,u+f,h+m)];p>=0;p=Ou[p]){if(p<=o)continue;let v=p*3,g=t[v]-t[c],b=t[v+1]-t[c+1],M=t[v+2]-t[c+2],y=(i[o]+i[p])*e,T=g*g+b*b+M*M;if(T>=y*y||T<1e-8)continue;let E=Math.sqrt(T),x=(y-E)/E*.42;t[c]-=g*x,t[c+1]-=b*x,t[c+2]-=M*x,t[v]+=g*x,t[v+1]+=b*x,t[v+2]+=M*x}}}function gf(n,e,t,i,s,r,a){let{pos:o,prev:c}=n;c[e]+=(o[e]-t*a-c[e])*r,c[e+1]+=(o[e+1]-s*a-c[e+1])*r,c[e+2]+=(o[e+2]-i*a-c[e+2])*r}function GT(n,e,t,i,s){let{pos:r,rad:a,n:o,wait:c}=n;for(let l=0;l<o;l++){if(c[l]>0)continue;let u=l*3,h=a[l]*s,d=r[u],f=r[u+1],m=r[u+2];if(e==="drum"&&f>-Pt.R-3){let p=Math.hypot(d,f),v=Pt.R-h*.8;if(p>v&&(d*=v/p,f*=v/p,r[u]=d,r[u+1]=f,gf(n,u,-f*Pt.omega,0,d*Pt.omega,.05,i)),p>Pt.R-Pt.paddleH-h){let g=6.283185/Pt.paddles,M=(((Math.atan2(f,d)-t)%g+g*1.5)%g-g/2)*p,y=h*.75+.07;if(Math.abs(M)<y){let T=(M>=0?y-M:-y-M)/p,E=Math.cos(T),x=Math.sin(T);r[u]=d*E-f*x,r[u+1]=d*x+f*E,gf(n,u,-f*Pt.omega,0,d*Pt.omega,.32,i)}}m<Pt.z0+h?r[u+2]=Pt.z0+h:m>Pt.z1-h&&(r[u+2]=Pt.z1-h)}else if(e==="tray"){let p=vn.y+h*.7;if(f>vn.y+7)continue;if(f<p){r[u+1]=p;let b=Math.hypot(d,m);gf(n,u,-m*vn.omega*.35,d*vn.omega*.35,0,.12,i);let y=(((Math.atan2(m,d)-t*.9)%3.14159+4.71239)%3.14159-1.5708)*b;if(b>.5&&Math.abs(y)<h+.16){let T=(y>=0?h+.16-y:-h-.16-y)/b*.5,E=Math.cos(T),x=Math.sin(T);r[u]=d*E-m*x,r[u+2]=d*x+m*E,r[u+1]+=.01}}let v=Math.hypot(r[u],r[u+2]),g=vn.R-h;if(v>g&&f<vn.y+2&&(r[u]*=g/v,r[u+2]*=g/v),v<.55&&f<vn.y+1.2){let b=.55/(v||.01);r[u]*=b,r[u+2]*=b}}}}function V0(n,e,t,i,s){let{pos:r,prev:a,n:o,wait:c,quat:l,axis:u}=n,h=-15*i*i;for(let d=0;d<o;d++){if(c[d]>0){c[d]-=i;continue}let f=d*3,m=e==="drum"?-Pt.R-1:vn.y-1.5;if(!(r[f]*r[f]+r[f+1]*r[f+1]+r[f+2]*r[f+2]<900)||r[f+1]<m){let y=d%17*.2-1.6,T=d%7*.2-.6;Na(n,d,y,e==="drum"?2.5:vn.y+3,T)}let p=(r[f]-a[f])*.995,v=(r[f+1]-a[f+1])*.995,g=(r[f+2]-a[f+2])*.99,b=Math.hypot(p,v,g);if(b>.16){let y=.16/b;p*=y,v*=y,g*=y}a[f]=r[f],a[f+1]=r[f+1],a[f+2]=r[f+2],r[f]+=p,r[f+1]+=v+h,r[f+2]+=g;let M=Math.min(.1,b);if(M>.008){let y=M*1.2,T=Math.sin(y),E=Math.cos(y),x=u[f]*T,S=u[f+1]*T,D=u[f+2]*T,A=Math.hypot(u[f],u[f+1],u[f+2])||1,F=d*4,R=l[F],L=l[F+1],N=l[F+2],V=l[F+3],U=x/A,B=S/A,j=D/A;l[F]=E*R+U*V+B*N-j*L,l[F+1]=E*L-U*N+B*V+j*R,l[F+2]=E*N+U*L-B*R+j*V,l[F+3]=E*V-U*R-B*L-j*N;let k=Math.hypot(l[F],l[F+1],l[F+2],l[F+3])||1;l[F]/=k,l[F+1]/=k,l[F+2]/=k,l[F+3]/=k}}HT(n,s),GT(n,e,t,i,s)}var Pt,vn,z0,ku,Ou,O0,Bu=He(()=>{Pt={R:5,z0:-1.15,z1:1.25,omega:.62,paddles:9,paddleH:.52},vn={y:-17,R:5.6,omega:.7};z0=4096,ku=new Int32Array(z0),Ou=new Int32Array(0),O0=(n,e,t)=>((n*73856093^e*19349663^t*83492791)>>>0)%z0});function H0(n){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#9a9a9a",t.fillRect(0,0,512,512);for(let s=0;s<14e3;s++){let r=Math.floor(n()*255);t.fillStyle=`rgba(${r},${r},${r},${.12+n()*.2})`,t.beginPath(),t.arc(n()*512,n()*512,.6+n()*n()*4,0,7),t.fill()}let i=new qs(e);return i.wrapS=i.wrapT=xr,i}function G0(n,e){let t=new Ei,i=H0(e),s=Pt.R,r=new Rt(new ya(s+.35,96),new pn({uniforms:n,vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      uniform float uTime, uHeat, uAngle; varying vec2 vP; ${Ko}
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
      }`}));r.position.z=Pt.z0-.35,t.add(r);let a=new Rt(new Ts(s+.22,s+.22,3.4,96,1,!0),Kn("#4a3c32",.46,.85,{side:On,roughnessMap:i}));a.rotation.x=Math.PI/2,a.position.z=.15,a.receiveShadow=!0,t.add(a);let o=new Ei,c=Kn("#6b5a4c",.34,.9,{roughnessMap:i}),l=new Oi(Pt.paddleH,.13,2.7);for(let g=0;g<Pt.paddles;g++){let b=g/Pt.paddles*Math.PI*2,M=new Rt(l,c);M.position.set(Math.cos(b)*(s+.2-Pt.paddleH/2),Math.sin(b)*(s+.2-Pt.paddleH/2),.05),M.rotation.z=b,M.castShadow=M.receiveShadow=!0,o.add(M)}let u=new Rt(new Ts(.62,.8,.45,40),Kn("#8a6a45",.3,1,{roughnessMap:i}));u.rotation.x=Math.PI/2,u.position.z=Pt.z0-.2,o.add(u);for(let g=0;g<3;g++){let b=new Rt(new Oi(2.4,.2,.14),Kn("#3b302a",.45,.85));b.position.z=Pt.z0-.27,b.rotation.z=g*Math.PI/3,o.add(b)}t.add(o);let h=new Rt(new So(s+.3,40,128,1),Kn("#17120f",.62,.7,{roughnessMap:i,bumpMap:i,bumpScale:1.2}));h.position.z=1.75,t.add(h);let d=new Rt(new Xs(s+.46,.34,32,160),Kn("#2a211c",.42,.85,{roughnessMap:i}));d.position.z=1.75;let f=new Rt(new Xs(s+.12,.085,24,160),Kn("#c79a5c",.24,1,{roughnessMap:i}));f.position.z=1.98;let m=new Rt(new Xs(s+1.45,.05,16,160),Kn("#8d6b42",.3,1));m.position.z=1.78,t.add(d,f,m);let p=new xa(.13,20,12,0,Math.PI*2,0,Math.PI/2),v=Kn("#9c7a50",.3,1);for(let g=0;g<20;g++){let b=g/20*Math.PI*2+.16,M=new Rt(p,v);M.position.set(Math.cos(b)*(s+1.05),Math.sin(b)*(s+1.05),1.76),M.rotation.x=Math.PI/2,t.add(M)}return{group:t,spin:o}}function W0(n){let e=new Ei;e.position.y=vn.y;let t=H0(n),i=vn.R,s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d");r.fillStyle="#8b7a6b",r.fillRect(0,0,128,128),r.fillStyle="#0d0907";for(let[p,v]of[[32,32],[96,32],[0,96],[64,96],[128,96]])r.beginPath(),r.arc(p,v,17,0,7),r.fill();let a=new qs(s);a.wrapS=a.wrapT=xr,a.repeat.set(16,16),a.colorSpace=si;let o=new Rt(new ya(i,96),Kn("#ffffff",.45,.8,{map:a}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0;let c=new Rt(new Ts(i+.05,i+.05,1.3,128,1,!0),Kn("#5a4a3f",.4,.9,{side:Jn,roughnessMap:t}));c.position.y=.6,c.receiveShadow=!0;let l=new Rt(new Xs(i+.1,.18,24,180),Kn("#c79a5c",.24,1,{roughnessMap:t}));l.rotation.x=Math.PI/2,l.position.y=1.25;let u=new Rt(new Ts(i+.2,i*.7,2.2,96,1,!0),Kn("#221a15",.5,.8));u.position.y=-1.15,e.add(o,c,l,u);let h=new Ei,d=Kn("#a88a66",.28,1,{roughnessMap:t});for(let p of[-1,1]){let v=new Rt(new Oi(i-.3,.16,.2),d);v.position.set(p*(i/2),.92,0),v.castShadow=!0,h.add(v);for(let g=1;g<8;g++){let b=new Rt(new Oi(.34,.8,.09),d);b.position.set(p*(g*.68),.45,0),b.rotation.y=p*.6,b.castShadow=!0,h.add(b)}}let f=new Rt(new Ts(.42,.55,1.35,40),Kn("#c79a5c",.22,1));f.position.y=.68;let m=new Rt(new xa(.42,32,16,0,Math.PI*2,0,Math.PI/2),Kn("#c79a5c",.22,1));return m.position.y=1.35,h.add(f,m),e.add(h),{group:e,arms:h}}var Kn,q0=He(()=>{Ri();Bu();Uu();Kn=(n,e,t,i={})=>new js({color:n,roughness:e,metalness:t,...i})});function _f(n,e,t){let i=new Rt(new ns(10.4,10.4),new pn({uniforms:{...n,uDensity:{value:t},uShift:{value:e*3.7}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      uniform float uTime, uSmoke, uDensity, uShift, uHeat; varying vec2 vP; ${Ko}
      void main(){
        vec3 q = vec3(vP*0.42 + uShift, uTime*0.11);
        q.y -= uTime*0.34;
        q.x += noise3(q*1.3)*1.4 - 0.7;
        float n = noise3(q)*0.55 + noise3(q*2.2)*0.3 + noise3(q*4.6)*0.15;
        float wisp = smoothstep(0.48,0.86,n);
        float mask = smoothstep(5.0,2.4,length(vP)) * smoothstep(-4.6,-1.0,vP.y);
        vec3 col = mix(vec3(0.42,0.30,0.22), vec3(0.34,0.32,0.31), smoothstep(-2.0,3.0,vP.y));
        gl_FragColor = vec4(col, wisp*mask*uSmoke*uDensity);
      }`}));return i.position.z=e,i.renderOrder=3,i}function X0(n,e=70){let t=new ns(.22,.14,3,1),i=t.attributes.position;for(let o=0;o<i.count;o++)i.setZ(o,Math.abs(i.getX(o))*.35);t.computeVertexNormals();let s=new Mr(t,new js({color:"#d9b77e",roughness:.75,side:Jn,emissive:"#3a2008"}),e),r=Array.from({length:e},()=>({x:(n()-.5)*7,y:n()*8-4,z:n()*2.4-.9,s:.5+n(),v:.5+n()*.9,a:n()*6})),a=new $n;return s.frustumCulled=!1,{mesh:s,update(o,c,l){if(s.visible=l>.03,!!s.visible){s.count=Math.max(1,Math.round(e*l));for(let u=0;u<s.count;u++){let h=r[u];h.y+=h.v*c,h.y>4.6&&(h.y=-3.2-u%5*.2,h.x=(u*137%70/10-3.5)*.9),a.position.set(h.x+Math.sin(o*1.3+h.a)*.35,h.y,h.z),a.rotation.set(o*h.v*2+h.a,o*1.7*h.s,h.a),a.scale.setScalar(h.s),a.updateMatrix(),s.setMatrixAt(u,a.matrix)}s.instanceMatrix.needsUpdate=!0}}}}function j0(n,e=90){let t=new Float32Array(e*3),i=Array.from({length:e},()=>({x:(n()-.5)*7.5,y:n()*6-4.6,z:Pt.z0-.2+n()*2.2,v:.5+n()*1.6,a:n()*6})),s=new Sn;s.setAttribute("position",new mi(t,3));let r=document.createElement("canvas");r.width=r.height=32;let a=r.getContext("2d"),o=a.createRadialGradient(16,16,0,16,16,16);o.addColorStop(0,"#fff"),o.addColorStop(.35,"#ffb050"),o.addColorStop(1,"rgba(255,90,0,0)"),a.fillStyle=o,a.fillRect(0,0,32,32);let c=new yo(s,new _a({map:new qs(r),size:.09,transparent:!0,depthWrite:!1,blending:Ar,color:new Je(3,1.5,.6)}));return c.frustumCulled=!1,{points:c,update(l,u,h){s.setDrawRange(0,Math.round(e*Math.min(1,h)));for(let d=0;d<e;d++){let f=i[d];f.y+=f.v*u,f.y>1.5+d%9*.3&&(f.y=-4.7),t[d*3]=f.x+Math.sin(l*2+f.a)*.18,t[d*3+1]=f.y,t[d*3+2]=f.z}s.attributes.position.needsUpdate=!0}}}var Y0=He(()=>{Ri();Bu();Uu()});var J0={};bd(J0,{createStage:()=>qT});function qT(n,{reduced:e=!1}={}){let t=Math.min(window.innerWidth,window.innerHeight)<600,i=new Ru({canvas:n,antialias:!1,powerPreference:"high-performance"});i.toneMapping=Er,i.toneMappingExposure=1.04,i.shadowMap.enabled=!0,i.shadowMap.type=Tr;let s=Math.min(window.devicePixelRatio||1,t?1.6:1.5);i.setPixelRatio(s);let r=WT(9137),a=new ga;a.background=new Je("#0d0907");let o=new Yn(30,1,.5,120),c=new ga;c.background=new Je("#140d09");let l=(re,ee,he,I,w,G,de)=>{let ne=new Rt(new ns(he,I),new Gs({color:new Je(re).multiplyScalar(ee),side:Jn}));ne.position.set(w,G,de),ne.lookAt(0,0,0),c.add(ne)};l("#ffe4c4",6,7,5,6,7,8),l("#ff8a3c",2.2,12,2.4,0,-8,3),l("#c9d6e8",1.6,2,8,-10,2,4),l("#fff1dc",2.4,10,1.2,-2,9,1);let u=new Ca(i);a.environment=u.fromScene(c,.04).texture,a.environmentIntensity=.75,u.dispose();let h=new Sa("#fff1de",3.2);h.position.set(5,8,11),h.castShadow=!0,h.shadow.mapSize.set(t?1024:2048,t?1024:2048),Object.assign(h.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:32}),h.shadow.bias=-6e-4,h.shadow.normalBias=.03;let d=new Co("#ff7c30",24,14,1.6);d.position.set(0,-3.6,-.7);let f=new Sa("#ffb070",1.1);f.position.set(-7,3,2),a.add(h,h.target,d,f,new wo("#4a3426","#120806",.7));let m={uTime:{value:0},uHeat:{value:.7},uAngle:{value:0},uRoast:{value:.3},uSmoke:{value:.2}},p=G0(m,r),v=W0(r);a.add(p.group,v.group),v.group.visible=!1;let g=t?290:420,b=B0(g,r);vf(b,r);let M=U0(t?18:22,t?34:44);M.setAttribute("seed",new br(b.seed,1));let y=new Mr(M,k0(m),g);y.castShadow=y.receiveShadow=!0,y.frustumCulled=!1,y.instanceMatrix.setUsage(Vh),a.add(y);let T=_f(m,-.3,.8),E=_f(m,1.55,.3),x=X0(r,t?40:70),S=j0(r,t?50:90);a.add(T,E,x.mesh,S.points);let D=new gn(4,4,{samples:4,type:In}),A=new Lu(i,D);A.addPass(new Nu(a,o));let F=new La(new Xe(256,256),.42,.5,.92);A.addPass(F),A.addPass(new Fu);let R=1,L=1,N={pos:new W(0,0,18),look:new W,ox:0,oy:0},V={pos:new W(0,0,18),look:new W,ox:0,oy:0},U=Math.tan(o.fov*Math.PI/360),B=re=>{let ee=R/L,he=ee>.9,I=Math.max(10.3,11.2/ee),w={look:[0,he?-.75:-.35,0],h:I,ox:0,oy:he?0:-.02,lift:0,mode:"drum"};return re==="client"&&Object.assign(w,{look:[0,-2.35,0],h:ee>1.6?6.2:10/ee,ox:ee>1.6?.24:0,oy:0}),re==="cafes"&&Object.assign(w,{look:[0,-1.1,0],h:he?11:I,ox:he?.3:0,oy:he?0:-.2}),re==="abo"&&Object.assign(w,{look:[-.6,-2.7,0],h:he?6.4:12,ox:he?-.22:0,oy:he?0:-.26,lift:.5}),re==="pros"&&Object.assign(w,{look:[0,vn.y,0],h:he?13.5:14/ee,ox:he?.25:0,oy:he?0:-.22,lift:14,mode:"tray"}),re==="maison"&&Object.assign(w,{look:[0,vn.y+.3,0],h:he?9.5:12/ee,ox:he?-.2:0,oy:he?0:-.2,lift:7,mode:"tray"}),w},j={from:"hero",to:"hero",k:0},k=new Xe(0,0),Q=()=>{let re=B(j.from),ee=B(j.to),he=nr(0,1,j.k),I=(ne,xe)=>ne+(xe-ne)*he;V.look.set(I(re.look[0],ee.look[0]),I(re.look[1],ee.look[1]),0);let w=I(re.h,ee.h)/2/U,G=I(re.lift,ee.lift),de=Math.atan2(G,G>1?11:18);V.pos.set(V.look.x,V.look.y+Math.sin(de)*w,Math.cos(de)*w),V.ox=I(re.ox,ee.ox),V.oy=I(re.oy,ee.oy),fe((j.k<.5?re:ee).mode)},pe="drum";function fe(re){if(re!==pe){pe=re,v.group.visible=pe==="tray";for(let ee=0;ee<g;ee++)if(b.wait[ee]=e?0:r()*1.5,pe==="tray"){let he=r()*6.283,I=Math.sqrt(r())*(e?5.2:1.6);e?Na(b,ee,Math.cos(he)*I,vn.y+.3+r(),Math.sin(he)*I):Na(b,ee,Math.cos(he)*I-2.6,vn.y+6+r()*.6,Math.sin(he)*I,2.2+r(),-2,(r()-.5)*2)}else Na(b,ee,(r()-.5)*3,3.2+r()*.9,r()*1.8-.8,-1+r(),-2,0);e&&(pe==="drum"&&vf(b,r),kt(60))}}let $e=.3,ue=.3,Te=0,Fe=0,je=!1,Re=0,Qe=0,Xt=0,Ye=0,Mt=0,St=new $n,dt=()=>{let re=F0*(1+.17*nr(.25,.75,$e));for(let ee=0;ee<g;ee++)St.position.fromArray(b.pos,ee*3),St.quaternion.fromArray(b.quat,ee*4),St.scale.setScalar(b.wait[ee]>0?0:re*(b.rad[ee]/.27)),St.updateMatrix(),y.setMatrixAt(ee,St.matrix);y.instanceMatrix.needsUpdate=!0},Gt=re=>{let ee=1+.1*nr(.25,.75,$e);Fe=(Fe+(pe==="drum"?Pt.omega:vn.omega)*re)%(Math.PI*200),V0(b,pe,Fe,re,ee)},kt=re=>{for(let ee=0;ee<re;ee++)Gt(1/60)};kt(t?80:110);let jt=new Io,Ft=new Xe,yn=new pi(new W(0,0,1),-.5),Kt=new W;function Hn(re,ee,he,I){let w=n.getBoundingClientRect();if(Ft.set((re-w.left)/w.width*2-1,-((ee-w.top)/w.height)*2+1),jt.setFromCamera(Ft,o),pe==="tray"?yn.set(new W(0,1,0),-(vn.y+.5)):yn.set(new W(0,0,1),-.5),!jt.ray.intersectPlane(yn,Kt))return;let G=85e-5;for(let de=0;de<g;de++){let ne=de*3,xe=b.pos[ne]-Kt.x,Se=b.pos[ne+1]-Kt.y,oe=pe==="tray"?b.pos[ne+2]-Kt.z:0,le=Math.hypot(xe,Se,oe);if(le>1.25)continue;let Me=(1.25-le)*G;b.prev[ne]-=zu(he,-60,60)*Me+xe*.008,b.prev[ne+1]-=pe==="tray"?.02:zu(-I,-60,60)*Me+.014,pe==="tray"&&(b.prev[ne+2]-=zu(I,-60,60)*Me)}}function Un(){Mt=1;for(let re=0;re<g;re+=4)b.prev[re*3+1]-=.03+r()*.055,b.prev[re*3]-=(r()-.5)*.06}function P(re){Q();let ee=e?1:1-Math.exp(-re*4);N.pos.lerp(V.pos,ee),N.look.lerp(V.look,ee),N.ox+=(V.ox-N.ox)*ee,N.oy+=(V.oy-N.oy)*ee,o.position.copy(N.pos),o.position.x+=k.x*.55,o.position.y+=k.y*.35,o.lookAt(N.look),o.setViewOffset(R,L,-N.ox*R,-N.oy*L,R,L);let he=$e;$e+=(ue-$e)*(e?1:Math.min(1,re*3)),he<Fs&&$e>=Fs&&pe==="drum"&&!e&&Un(),Mt=Math.max(0,Mt-re*1.4);let I=pe==="tray"?1:0,w=e?0:Math.sin(Te*11.3)*.06+Math.sin(Te*23.7)*.04,G=(.42+.8*nr(.05,.85,$e)+Mt*.7+w)*(1-I*.75);m.uTime.value=Te,m.uRoast.value=$e,m.uHeat.value=G,m.uAngle.value=Fe,m.uSmoke.value=.12+.75*nr(.45,1,$e)+Mt*.3,d.intensity=24*G*(1-I),h.target.position.set(0,I?vn.y:0,0),h.position.set(5,(I?vn.y:0)+9,I?5:11),y.material.clearcoat=.04+.75*nr(.68,.95,$e),p.spin.rotation.z=Fe,v.arms.rotation.y=-Fe*.9,T.visible=E.visible=pe==="drum",x.update(Te,re,pe==="drum"?nr(.3,.5,$e)*(1-nr(.7,.85,$e)):0),S.points.visible=pe==="drum",S.update(Te,re,G*.7),dt(),A.render(re)}function $(re){var he;Re=requestAnimationFrame($);let ee=Math.min(.05,Math.max(.001,(re-Qe)/1e3||.016));if(Qe=re,Te+=ee,Gt(ee/2),Gt(ee/2),P(ee),Ye++,Xt+=ee,Ye===90){let I=Xt/Ye;I>.024&&s>1?(s=1,i.setPixelRatio(1),A.setPixelRatio(1),se()):I>.03&&(F.enabled=!1,h.shadow.mapSize.set(1024,1024),(he=h.shadow.map)==null||he.dispose(),h.shadow.map=null),Ye=0,Xt=0}}function se(){R=n.clientWidth||window.innerWidth,L=n.clientHeight||window.innerHeight,i.setSize(R,L,!1),A.setSize(R,L),o.aspect=R/L,o.updateProjectionMatrix(),e&&_e()}let Y=0,_e=()=>{Y||(Y=requestAnimationFrame(()=>{Y=0,P(.016)}))},te={setRoast(re,ee){ue=re,ee&&($e=re),e&&_e()},getRoast:()=>$e,setScene(re,ee,he){j={from:re,to:ee,k:he},e&&_e()},pointer(re,ee){e||k.set(re,ee)},stir(...re){e||Hn(...re)},resize:se,start(){if(!je){if(je=!0,e){_e();return}Qe=performance.now(),Re=requestAnimationFrame($)}},stop(){je=!1,cancelAnimationFrame(Re)}};return n.addEventListener("webglcontextlost",re=>{re.preventDefault(),te.stop(),n.dispatchEvent(new CustomEvent("scene-lost"))}),se(),Q(),N.pos.copy(V.pos),N.look.copy(V.look),N.ox=V.ox,N.oy=V.oy,te}var WT,zu,nr,Z0=He(()=>{Ri();C0();$0();D0();N0();Uu();Bu();q0();Y0();Rn();WT=n=>()=>(n=n*48271%2147483647)/2147483647,zu=(n,e,t)=>Math.min(t,Math.max(e,n)),nr=(n,e,t)=>{let i=zu((t-n)/(e-n),0,1);return i*i*(3-2*i)}});function el(){let n=document.getElementById("scene-flat");if(!n||n.hidden)return;let e=n.clientWidth,t=n.clientHeight,i=Math.min(2,devicePixelRatio||1);n.width=e*i,n.height=t*i;let s=n.getContext("2d");s.scale(i,i);let r=Math.min(e,t)*.46,a=e/2,o=t/2,c=s.createRadialGradient(a,o+r*.7,r*.1,a,o,r);c.addColorStop(0,"#7a2c08"),c.addColorStop(.6,"#1c100a"),c.addColorStop(1,"#0d0907"),s.fillStyle=c,s.beginPath(),s.arc(a,o,r,0,7),s.fill(),s.save(),s.beginPath(),s.arc(a,o,r,0,7),s.clip();let l=5,u=()=>(l=l*16807%2147483647)/2147483647;for(let h=0;h<620;h++){let d=u(),f=a+(u()-.5)*2*r,m=o+r-d*d*r*.9;Hd(s,f,m,r*.055,u()*6,Qo[Ir]+(u()-.5)*.08,.55+d*.65)}s.restore(),s.lineWidth=r*.07,s.strokeStyle="#2b211b",s.beginPath(),s.arc(a,o,r,0,7),s.stroke(),s.lineWidth=r*.012,s.strokeStyle="#c79a5c",s.beginPath(),s.arc(a,o,r*.965,0,7),s.stroke()}function nv(){return ev||(ev=jT())}async function jT(){if(!(ut||yf||Pr)){yf=!0;try{let{createStage:n}=await Promise.resolve().then(()=>(Z0(),J0));ut=n(Ua(),{reduced:Vu()}),Ua().addEventListener("scene-lost",Q0),ut.setScene(...xf),ut.setRoast(Qo[Ir],!0),Hu&&!document.hidden&&ut.start(),Ua().classList.add("ready")}catch(n){console.warn("Scène 3D indisponible",n),Q0()}yf=!1}}function bf(n){if(Hu=n,document.getElementById("stage").hidden=!n,!n)return ut==null?void 0:ut.stop();requestAnimationFrame(()=>setTimeout(()=>{nv(),ut&&(ut.setScene(...xf),ut.setRoast(Qo[Ir],!0),ut.resize(),ut.start()),Pr&&el()},30))}function ka(n,e){Qo[n]=e,n===Ir&&(ut==null||ut.setRoast(e),Pr&&el())}function iv(n,e,t){xf=[n,e,t],ut==null||ut.setScene(n,e,t);let i=t>.5?e:n;i!==Ir&&(Ir=i,ut==null||ut.setRoast(Qo[Ir]),Pr&&el())}function rv(n,e){if(Pr)return()=>{};let t=Fa=n,i=()=>{Fa!==t||!ut||(t.appendChild(Ua()),ut.setScene("client","client",0),ut.setRoast(e,!0),ut.resize(),ut.start())};return requestAnimationFrame(()=>setTimeout(async()=>{await nv(),i()},30)),()=>{if(Fa!==t)return;Fa=null,ut==null||ut.stop();let s=document.getElementById("stage");s.insertBefore(Ua(),s.firstChild)}}var XT,Vu,ut,yf,Hu,Pr,Qo,Ir,xf,K0,Ua,Q0,ev,Mf,sv,Fa,tv,Oa=He(()=>{Gd();XT=window.matchMedia("(prefers-reduced-motion: reduce)"),Vu=()=>XT.matches,ut=null,yf=!1,Hu=!1,Pr=!1,Qo={hero:.3,cafes:.67,abo:.67,pros:.68,maison:.68},Ir="hero",xf=["hero","hero",0],K0=null,Ua=()=>K0||(K0=document.getElementById("scene"));Q0=()=>{Pr=!0,ut=null,Ua().hidden=!0,document.getElementById("scene-flat").hidden=!1,el()},ev=null;Mf=(n,e)=>ut==null?void 0:ut.pointer(n,e),sv=(n,e,t,i)=>ut==null?void 0:ut.stir(n,e,t,i),Fa=null;document.addEventListener("visibilitychange",()=>{ut&&(document.hidden?ut.stop():(Hu||Fa)&&ut.start())});tv=0;window.addEventListener("resize",()=>{clearTimeout(tv),tv=setTimeout(()=>{!Hu&&!Fa||(ut==null||ut.resize(),Pr&&el())},120)})});var Tf,Vi,Hi,Dr,tl,lv,yi,Gu,cv,xi,Wu,nl,YT,Gi,Ba,JT,Qn,Tn,av,za,me,Ie,Ci,bi,Ln,ir,ZT,$i,vt,Lr,KT,QT,os,Mi,An,ci,ls,Bn,ei,eA,qu,Nr,uv,ov,Fr,Xu,Ur,lt,zn,sr,cs,kr,Sf,Or,Af,dv,Wi,Va,wf,hv,It=He(()=>{pt();Qa();Rn();Tf=.055,Vi=[250,500,1e3],Hi=["En grains","Espresso","Moka","Filtre","Piston"],Dr=[1,2,3,4],tl=12e3,lv=Gr,yi={velo:"Livraison à vélo (Paris)",colis:"Colis",retrait:"Retrait à la brûlerie"},Gu=n=>yi[n].charAt(0).toLowerCase()+yi[n].slice(1),cv={fixe:"Toujours le même",rotation:"Une rotation que je choisis",surprise:"Au choix de la torréfactrice"},xi={a_preparer:"À préparer",prete:"Prête",en_livraison:"En livraison",livree:"Livrée",annulee:"Annulée"},Wu=["a_preparer","prete","en_livraison","livree"],nl={site:"Boutique",abonnement:"Abonnement",pro:"Professionnel"},YT={250:32,500:41,1e3:58},Gi=(n,e)=>Math.round(n.price250*{250:1,500:1.9,1e3:3.6}[e]/10)*10,Ba=(n,e,t)=>e==="retrait"||t>=n.settings.freeShipping?0:n.settings.shipping,JT=n=>n.reduce((e,t)=>e+t.unit*t.qty,0),Qn=(n,e=0,t="ttc")=>{let i=JT(n)+e;if(t==="ht"){let r=Math.round(i*Tf);return{ht:i,tva:r,ttc:i+r,shipping:e}}let s=Math.round(i/(1+Tf));return{ht:s,tva:i-s,ttc:i,shipping:e}},Tn=n=>n.reduce((e,t)=>e+t.format*t.qty,0),av=new WeakMap,za=n=>{let e=av.get(n);return(!e||e.n!==n.length)&&av.set(n,e={n:n.length,map:new Map(n.map(t=>[t.id,t]))}),e.map},me=(n,e)=>za(n.coffees).get(e),Ie=(n,e)=>za(n.clients).get(e),Ci=(n,e)=>za(n.orders).get(e),bi=(n,e)=>za(n.batches).get(e),Ln=(n,e)=>za(n.roasts).get(e),ir=(n,e)=>za(n.greenLots).get(e),ZT=(n,e)=>Qn(e.lines,e.shipping,Ie(n,e.clientId).type==="pro"?"ht":"ttc").ttc,$i=ZT,vt=n=>n.coffees.filter(e=>e.status!=="archive"),Lr=(n,e)=>n.batches.reduce((t,i)=>i.coffeeId===e?t+i.remaining:t,0),KT=(n,e)=>n.orders.reduce((t,i)=>i.status==="a_preparer"?t+Tn(i.lines.filter(s=>s.coffeeId===e)):t,0),QT=(n,e,t=7)=>n.subscriptions.reduce((i,s)=>!s.paused&&yt(s.nextDate,J())<=t&&Bn(n,s,s.nextDate)===e?i+s.format:i,0),os=n=>vt(n).map(e=>{let t=Lr(n,e.id),i=KT(n,e.id),s=QT(n,e.id),r=Math.max(0,i+s-t),a=Math.ceil(r/.855/100)*100;return{coffee:e,stock:t,reserved:i,subs:s,missing:r,green:a,batches:Math.ceil(a/tl)}}),Mi=(n=J())=>Wr(n),An=(n=J())=>ni(n),ci=(n=J())=>An(Ee(Mi(n),1)),ls=(n,e=4)=>Array.from({length:e},(t,i)=>An(Ee(n.nextDate,i*7*n.every))),Bn=(n,e,t)=>{var s;if((s=e.overrides)!=null&&s[t])return e.overrides[t];let i=Math.max(0,Math.round(yt(t,e.since)/(7*e.every)));if(e.plan==="rotation"&&e.rotation.length)return e.rotation[i%e.rotation.length];if(e.plan==="surprise"){let r=vt(n);return r[i%r.length].id}return e.coffeeId},ei=(n,e,t)=>{let i=me(n,t?Bn(n,e,t):e.coffeeId),s=Math.round(Gi(i,e.format)*(1-n.settings.subDiscount/100)/10)*10,r=Ba(n,e.mode,s);return{unit:s,shipping:r,total:s+r}},eA=[600,660,900,960],qu=(n,e,t,i,s,r)=>n.appointments.find(a=>a.id!==r&&a.status!=="annule"&&a.date===e&&a.by===s&&t<a.at+a.duration&&a.at<t+i),Nr=(n,{days:e=[2,4],times:t=eA,duration:i=60,by:s="nadia",count:r=6}={})=>{let a=[];for(let o=Ee(J(),1),c=0;a.length<r&&c<90;o=Ee(o,1),c++)if(!(!e.includes(bn(o))||kn(o)))for(let l of t)qu(n,o,l,i,s)||a.push({date:o,at:l});return a.slice(0,r)},uv=(n,e=6)=>Nr(n,{count:e}),ov=25,Fr=(n,e,t,i)=>n.find(s=>s.id!==i&&s.date===e&&t<s.at+ov&&s.at<t+ov),Xu=n=>n.payments.reduce((e,t)=>e+t.amount,0),Ur=(n,e)=>n.credits.filter(t=>t.invoiceId===e.id),lt=(n,e)=>e.cancelled?0:e.ttc-Xu(e)-Ur(n,e).reduce((t,i)=>t+i.ttc,0),zn=(n,e)=>!e.paidAt&&!e.cancelled&&e.dueDate<J()&&lt(n,e)>0,sr=(n,e)=>e.cancelled?"Annulée":lt(n,e)<=0?"Payée":zn(n,e)?"En retard":Xu(e)>0?"Partielle":"À payer",cs=n=>Qn(n.lines,0,"ht"),kr=(n,e)=>`${me(n,e.coffeeId).short} · ${e.format>=1e3?"1 kg":e.format+" g"}${e.grind?" · "+e.grind.toLowerCase():""}`,Sf=new Map,Or=(n,e)=>{if(e.curve)return e.curve;if(!Sf.has(e.id+e.offset)){let t=n.profiles.find(i=>i.coffeeId===e.coffeeId);Sf.set(e.id+e.offset,fr(t.schedule.map(([i,s])=>[i,s+(e.offset||0)]),e.dropTemp).curve)}return Sf.get(e.id+e.offset)},Af=(n,e)=>{let t=n.roasts.filter(s=>s.greenLotId===e.id),i=t.length?t.reduce((s,r)=>s+r.loss,0)/t.length:Li(n.profiles.find(s=>s.coffeeId===e.coffeeId).dropTemp,110);return{loss:i,perKg:Math.round((e.costPerKg+e.transport)/(1-i/100)),roasts:t.length,out:t.reduce((s,r)=>s+r.out,0)}},dv=(n,e,t=J())=>{var a,o;let i=new Map(n.greenLots.map(c=>[c.id,Af(n,c).perKg])),s=c=>{var l;return i.get((l=Ln(n,c.roastId))==null?void 0:l.greenLotId)||0},r=new Map(n.coffees.map(c=>[c.id,{coffee:c,grams:0,sales:0,cost:0}]));for(let c of n.orders){if(c.status!=="livree"||c.deliveryDate<e||c.deliveryDate>t)continue;let l=Ie(n,c.clientId).type==="pro",u=0,h=((a=c.allocations[0])==null?void 0:a.grams)||0;for(let d of c.lines){let f=r.get(d.coffeeId),m=d.format*d.qty;f.grams+=m,f.sales+=l?d.unit*d.qty:Math.round(d.unit*d.qty/(1+Tf)),f.cost+=d.qty*YT[d.format];let p=m;for(;p>0&&c.allocations[u];){let v=Math.min(p,h);f.cost+=v/1e3*s(bi(n,c.allocations[u].batchId)),p-=v,h-=v,h||(h=((o=c.allocations[++u])==null?void 0:o.grams)||0)}}}return[...r.values()].filter(c=>c.grams).map(c=>({...c,cost:Math.round(c.cost),margin:c.sales-Math.round(c.cost),rate:c.sales?(c.sales-c.cost)/c.sales:0})).sort((c,l)=>l.margin-c.margin)},Wi=(n=0)=>{let e=hn(J()),t=new Date(e.getFullYear(),e.getMonth()+n,15);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}`},Va=(n,e)=>{let t=n.archive.find(r=>r.month===e);if(t)return{month:e,pro:t.pro,boutique:t.boutique,abo:t.abo,total:t.pro+t.boutique+t.abo,kg:t.kg,gained:t.gained,lost:t.lost};let i={month:e,pro:0,boutique:0,abo:0,total:0,kg:0,gained:0,lost:0},s=r=>{var a;return r.mode==="ht"?"pro":((a=Ci(n,r.orderId))==null?void 0:a.channel)==="abonnement"?"abo":"boutique"};for(let r of n.invoices)!r.cancelled&&r.date.startsWith(e)&&(i[s(r)]+=r.ht);for(let r of n.credits)if(r.date.startsWith(e)){let a=n.invoices.find(o=>o.id===r.invoiceId);i[s(a)]-=r.ht}i.total=i.pro+i.boutique+i.abo;for(let r of n.roasts)r.date.startsWith(e)&&(i.kg+=r.out);return i.gained=n.subscriptions.filter(r=>r.since.startsWith(e)).length+n.ended.filter(r=>r.since.startsWith(e)).length,i.lost=n.ended.filter(r=>r.until.startsWith(e)).length,i},wf=(n,e)=>{let t={};for(let i of n.journal.filter(s=>s.clientId===e))for(let s of i.tags)t[s]=(t[s]||0)+i.rating-2.5;return t},hv=(n,e)=>{let t=wf(n,e),i=new Set(n.journal.filter(s=>s.clientId===e).map(s=>s.coffeeId));return vt(n).map(s=>{let r=s.tags.filter(a=>t[a]>0);return{coffee:s,shared:r,isNew:!i.has(s.id),score:r.reduce((a,o)=>a+t[o],0)+(i.has(s.id)?0:1.5)}}).sort((s,r)=>r.score-s.score)}});var Ef,Pe,mn,fv,_n,qt,ju,Rf,Yu,Ju,Zu,Ku,Cf,pv,Qu,Br,mv,gv,ed,il,vv,zr,td,sl,nd,tA,nA,id,Cs,rr,rl,sd,_v,yv,xv,bv,Mv,rd,Ha,Sv,Tv,Av,wv,Ev,Rv,Cv,$v,$f,Iv,If,Pf,ad,Pv,Df,od,Lf,Dv,Lv,ld,Nv,Ga,cd,Fv,Uv,Wa,ar,kv,Ov,ud,dd,Bv,zv,Vv,Hv,Gv,Wv,qv,Nf,Xv,jv,Yv,Jv,Zv,Kv,Vt=He(()=>{Bd();pt();It();Rn();Ef=class extends Error{},Pe=n=>{throw new Ef(n)},mn=(n,e)=>`${e}${++n.seq.id}-${Date.now().toString(36)}`,fv=()=>{let n=new Date;return Dt(n.getHours()*60+n.getMinutes())},_n=(n,e,t,i=null)=>{n.log.push({id:mn(n,"lg"),date:J(),time:fv(),text:e,link:t,clientId:i}),n.log.length>200&&n.log.shift()},qt=(n,e)=>(String(n??"").trim()||Pe(e),String(n).trim()),ju=n=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(n).trim()),Rf=(n,e,t="particulier")=>{let i=String(e.email).trim().toLowerCase(),s=n.clients.find(r=>r.email.toLowerCase()===i);return s?(e.address&&(s.address=e.address,s.zip=e.zip||s.zip),e.phone&&(s.phone=e.phone)):(s={id:mn(n,"c"),type:t,name:qt(e.name,"Indiquez votre nom."),contact:e.contact||e.name,email:i,phone:e.phone||"",address:e.address||"",zip:e.zip||"",city:e.city||"Paris",since:J()},t==="pro"?s.pro={role:"",activity:"Nouveau client",delay:n.settings.proDelay,discount:0,day:4,every:1,standing:[],machine:"",hours:"",status:"actif",until:null,lostReason:""}:s.prefs={method:"v60",grinder:"Pas de moulin, café moulu à la brûlerie",cups:2,note:"",notify:{roast:!0,delivery:!0,news:!1}},n.clients.push(s)),s},Yu=(n,e,t,i,s="carte")=>{let r=Ie(n,e.clientId),a=r.type==="pro"?"ht":"ttc",o=Qn(e.lines,e.shipping,a),c={id:mn(n,"f"),number:`FA-${1200+ ++n.seq.invoice}`,clientId:e.clientId,orderId:e.id,date:t,dueDate:a==="ht"?Ee(t,r.pro.delay):t,lines:e.lines,shipping:e.shipping,mode:a,...o,payments:i?[{date:t,amount:o.ttc,method:s}]:[],paidAt:i?t:null};return n.invoices.push(c),e.invoiceId=c.id,c},Ju=(n,e)=>{let t={id:mn(n,"o"),number:`BM-${++n.seq.order+400}`,date:J(),status:"a_preparer",allocations:[],invoiceId:null,tourId:null,shipping:0,...e};return n.orders.push(t),t},Zu=(n,e,t)=>ke(i=>{let s=i.cart.find(r=>r.coffeeId===n&&r.format===e&&r.grind===t);s?s.qty=Math.min(20,s.qty+1):i.cart.push({coffeeId:n,format:e,grind:t,qty:1})}),Ku=(n,e)=>ke(t=>{e<1?t.cart.splice(n,1):t.cart[n].qty=Math.min(20,e)}),Cf=n=>n.cart.map(e=>({...e,unit:Gi(me(n,e.coffeeId),e.format)})),pv=n=>ke(e=>{e.cart.length||Pe("Votre panier est vide."),qt(n.name,"Indiquez votre nom."),ju(n.email)||Pe("L’adresse e-mail n’est pas valide."),n.mode!=="retrait"&&(qt(n.address,"Indiquez l’adresse de livraison."),/^\d{5}$/.test(n.zip||"")||Pe("Le code postal compte cinq chiffres.")),n.mode==="velo"&&!String(n.zip).startsWith("75")&&Pe("La livraison à vélo se limite à Paris. Choisissez le colis.");let t=Rf(e,n),i=Cf(e),s=Qn(i),r=Ju(e,{clientId:t.id,lines:i,shipping:Ba(e,n.mode,s.ttc),channel:"site",mode:n.mode,deliveryDate:ci()});return Yu(e,r,J(),!0),_n(e,`Commande ${r.number} passée sur le site par ${t.name}`,"#/gestion/commandes",t.id),e.cart=[],e.currentClientId=t.id,{number:r.number,date:r.deliveryDate,ttc:Qn(r.lines,r.shipping).ttc}}).result,Qu=(n,e)=>ke(t=>{qt(n.name,"Indiquez votre nom."),ju(n.email)||Pe("L’adresse e-mail n’est pas valide."),e.mode!=="retrait"&&(qt(n.address,"Indiquez l’adresse de livraison."),/^\d{5}$/.test(n.zip||"")||Pe("Le code postal compte cinq chiffres.")),e.mode==="velo"&&!String(n.zip).startsWith("75")&&Pe("La livraison à vélo se limite à Paris. Choisissez le colis.");let i=Rf(t,n),s={id:mn(t,"s"),clientId:i.id,plan:"fixe",rotation:[],overrides:{},...e,nextDate:ci(),paused:!1,since:J()};return _n(t,`Nouvel abonnement : ${i.name}`,"#/gestion/abonnements",i.id),t.subscriptions.push(s),t.currentClientId=i.id,s}).result,Br=(n,e)=>n.subscriptions.find(t=>t.id===e)||Pe("Abonnement introuvable."),mv=n=>ke(e=>{let t=Br(e,n);t.nextDate=An(Ee(t.nextDate,7*t.every))}),gv=n=>ke(e=>{let t=Br(e,n),i=ci();t.nextDate<=i&&Pe("Cette livraison est déjà la plus proche possible.");let s=An(Ee(t.nextDate,-7));t.nextDate=s<i?i:s}),ed=(n,e)=>ke(t=>{let i=Br(t,n);e.plan==="rotation"&&!(e.rotation||i.rotation).length&&(e={...e,rotation:[i.coffeeId]}),e.rotation&&!e.rotation.length&&Pe("Gardez au moins un café dans la rotation."),Object.assign(i,e)}),il=(n,e,t)=>ke(i=>{let s=Br(i,n);t?s.overrides[e]=t:delete s.overrides[e]}),vv=(n,e,t)=>ke(i=>{let s=Br(i,n);qt(e,"Indiquez le premier jour d’absence."),qt(t,"Indiquez le dernier jour d’absence."),t<e&&Pe("La fin précède le début."),t<J()&&Pe("Cette période est déjà passée.");let r=0;for(;s.nextDate>=e&&s.nextDate<=t;)s.nextDate=An(Ee(s.nextDate,7*s.every)),r++;return s.away={from:e,to:t},_n(i,`${Ie(i,s.clientId).name} sera absent du ${e} au ${t}`,"#/gestion/abonnements",s.clientId),r}).result,zr=(n,e)=>ke(t=>{let i=Br(t,n);i.paused=e,!e&&i.nextDate<ci()&&(i.nextDate=ci())}),td=(n,e="Arrêt demandé.")=>ke(t=>{let i=Br(t,n);t.ended.push({clientId:i.clientId,since:i.since,until:J(),coffeeId:i.coffeeId,format:i.format,reason:e}),t.subscriptions=t.subscriptions.filter(s=>s.id!==n),_n(t,`Abonnement arrêté : ${Ie(t,i.clientId).name}`,"#/gestion/abonnements",i.clientId)}),sl=n=>n.subscriptions.filter(e=>!e.paused&&e.nextDate<=Ee(J(),3)),nd=()=>ke(n=>{let e=sl(n);return e.length||Pe("Aucun abonnement à préparer d’ici trois jours."),e.forEach(t=>{let i=ei(n,t,t.nextDate),s=Ju(n,{clientId:t.clientId,lines:[{coffeeId:Bn(n,t,t.nextDate),format:t.format,qty:1,grind:t.grind,unit:i.unit}],shipping:i.shipping,channel:"abonnement",mode:t.mode,deliveryDate:t.nextDate});Yu(n,s,J(),!0,"prélèvement"),t.nextDate=An(Ee(t.nextDate,7*t.every))}),_n(n,`${e.length} colis d’abonnement créés`,"#/gestion/commandes"),e.length}).result,tA=(n,e)=>{let t=[],i={};e.lines.forEach(s=>i[s.coffeeId]=(i[s.coffeeId]||0)+s.format*s.qty);for(let[s,r]of Object.entries(i)){let a=Lr(n,s);a<r&&Pe(`Stock insuffisant : ${me(n,s).short}, ${ye(a)} en rayon pour ${ye(r)} à préparer. Torréfiez d’abord.`);let o=r;for(let c of n.batches.filter(l=>l.coffeeId===s&&l.remaining>0).sort((l,u)=>l.date.localeCompare(u.date))){let l=Math.min(o,c.remaining);if(c.remaining-=l,o-=l,t.push({batchId:c.id,grams:l}),!o)break}}e.allocations=t},nA=(n,e)=>{e.allocations.forEach(t=>{let i=n.batches.find(s=>s.id===t.batchId);i&&(i.remaining+=t.grams)}),e.allocations=[]},id=(n,e,t)=>{if(e.status===t)return;e.status==="livree"&&Pe("Une commande livrée ne change plus de statut."),e.status==="annulee"&&Pe("Cette commande est annulée.");let i=e.status!=="a_preparer";if(t==="a_preparer"||t==="annulee"?i&&nA(n,e):i||tA(n,e),e.status=t,_n(n,`${e.number} ${xi[t].toLowerCase()} (${Ie(n,e.clientId).name})`,"#/gestion/commandes",e.clientId),t==="livree"){e.invoiceId||Yu(n,e,J(),!1),e.deliveryDate>J()&&(e.deliveryDate=J());let s=n.tours.find(r=>r.stops.includes(e.id));s&&s.stops.every(r=>n.orders.find(a=>a.id===r).status==="livree")&&(s.status="terminee")}if(t==="annulee"){let s=n.invoices.find(r=>r.id===e.invoiceId);s&&(s.cancelled=!0),n.tours.forEach(r=>r.stops=r.stops.filter(a=>a!==e.id)),e.tourId=null}},Cs=(n,e)=>n.orders.find(t=>t.id===e)||Pe("Commande introuvable."),rr=(n,e)=>ke(t=>id(t,Cs(t,n),e)),rl=n=>ke(e=>{let t=0,i=0;return n.forEach(s=>{let r=Cs(e,s),a=structuredClone(e.batches);try{id(e,r,"prete"),t++}catch{e.batches=a,r.allocations=[],i++}}),t||Pe("Aucune de ces commandes ne peut être préparée : il manque du café."),{ok:t,ko:i}}).result,sd=(n,e)=>ke(t=>{e.clientId||Pe("Choisissez un client."),e.lines.length||Pe("Ajoutez au moins un café."),e.lines.some(o=>!(o.qty>=1))&&Pe("Les quantités doivent être d’au moins 1."),e.deliveryDate||Pe("Indiquez la date de livraison.");let i=Ie(t,e.clientId),s=e.lines.map(o=>({...o,unit:i.type==="pro"?Math.round(me(t,o.coffeeId).pro*o.format/1e3):Gi(me(t,o.coffeeId),o.format)})),r=i.type==="pro"?0:Ba(t,e.mode,Qn(s).ttc);if(n){let o=Cs(t,n);return o.status!=="a_preparer"&&Pe("Seule une commande à préparer se modifie."),o.invoiceId&&Pe("Cette commande est déjà facturée : annulez-la pour la refaire."),Object.assign(o,{clientId:i.id,lines:s,shipping:r,deliveryDate:e.deliveryDate,mode:e.mode}),o}let a=Ju(t,{clientId:i.id,lines:s,shipping:r,channel:i.type==="pro"?"pro":"site",mode:e.mode,deliveryDate:e.deliveryDate});return i.type==="particulier"&&Yu(t,a,J(),!0),a}).result,_v=(n,e)=>ke(t=>{let i=Math.round(e.kg*1e3);i>0||Pe("Le poids reçu doit être positif."),e.cost>0||Pe("Indiquez le prix d’achat au kilo."),qt(e.supplier,"Indiquez le fournisseur."),qt(e.receivedAt,"Indiquez la date de réception."),e.receivedAt>J()&&Pe("La réception ne peut pas être dans le futur.");let s={coffeeId:e.coffeeId,supplier:e.supplier.trim(),receivedAt:e.receivedAt,costPerKg:Math.round(e.cost*100),kgReceived:i};if(n){let r=t.greenLots.find(o=>o.id===n),a=r.kgReceived-r.gramsLeft;i<a&&Pe(`Ce lot a déjà fourni ${ye(a)} au tambour.`),Object.assign(r,s,{gramsLeft:i-a})}else{let r=`${e.coffeeId.slice(0,3).toUpperCase()}-${360+t.greenLots.length}`;t.greenLots.push({id:mn(t,"lot"),ref:r,gramsLeft:i,transport:62,orderedAt:e.receivedAt,bags:`${Math.ceil(e.kg/30)} sacs`,moisture:null,density:null,screen:"",defects:null,harvest:new Date().getFullYear(),status:"en stock",cupping:null,...s}),_n(t,`Sac ${r} réceptionné`,"#/gestion/cafe-vert")}}),yv=n=>ke(e=>{e.roasts.some(t=>t.greenLotId===n)&&Pe("Ce lot figure dans vos fournées : il reste dans l’historique."),e.greenLots=e.greenLots.filter(t=>t.id!==n)}),xv=(n,e,t)=>ke(i=>{let s=i.batches.find(r=>r.id===n);e>=0||Pe("Le poids ne peut pas être négatif."),e>s.grams&&Pe(`Cette fournée pesait ${ye(s.grams)} à la sortie.`),qt(t,"Notez la raison de la correction."),s.remaining=Math.round(e),s.note=t.trim()}),bv=({coffeeId:n,greenLotId:e,charge:t,curve:i,duration:s,fcAt:r,dropTemp:a,planId:o})=>ke(c=>{let l=c.greenLots.find(m=>m.id===e);(!l||l.status==="en route"||l.gramsLeft<t)&&Pe("Ce lot n’a plus assez de café vert.");let u=r?s-r:0,h=Li(a,u),d=Math.round(t*(1-h/100)/10)*10;l.gramsLeft-=t;let f={id:mn(c,"r"),code:`T${1e3+ ++c.seq.roast}`,coffeeId:n,greenLotId:e,date:J(),at:new Date().getHours()*60+new Date().getMinutes(),by:"nadia",charge:t,out:d,loss:h,duration:s,fcAt:r,dropTemp:a,curve:i};return l.gramsLeft<6e3&&(l.status="épuisé"),_n(c,`Fournée ${f.code} : ${ye(d)} de ${me(c,n).short}`,"#/gestion/torrefaction"),c.roasts.push(f),c.batches.push({id:mn(c,"b"),roastId:f.id,coffeeId:n,date:J(),grams:d,remaining:d}),o&&(c.planned=c.planned.filter(m=>m.id!==o)),f}).result,Mv=n=>ke(e=>{qt(n.date,"Choisissez un jour."),n.date<J()&&Pe("Ce jour est passé."),n.at>=420&&n.at<=1140||Pe("La brûlerie torréfie de 7 h à 19 h."),n.charge>=1e3&&n.charge<=tl||Pe("Le tambour prend entre 1 et 12 kg.");let t=Fr(e.planned,n.date,n.at);t&&Pe(`Le tambour est déjà pris par ${me(e,t.coffeeId).short} à ${String(Math.floor(t.at/60)).padStart(2,"0")}:${String(t.at%60).padStart(2,"0")}.`),e.planned.push({id:mn(e,"pl"),by:"nadia",...n})}),rd=n=>ke(e=>{e.planned=e.planned.filter(t=>t.id!==n)}),Ha=(n,e,t)=>ke(i=>{let s=Cs(i,n);if(s.mode!=="velo"&&Pe("Cette commande ne part pas à vélo."),i.tours.forEach(a=>a.stops=a.stops.filter(o=>o!==n)),!e){s.tourId=null;return}let r=i.tours.find(a=>a.id===e);r.status==="terminee"&&Pe("Cette tournée est terminée."),r.stops.length>=12&&Pe("Le vélo est plein : douze arrêts au plus."),r.stops.splice(t??r.stops.length,0,n),s.tourId=e,s.deliveryDate=r.date}),Sv=(n,e)=>ke(t=>{qt(n,"Choisissez un jour."),n<J()&&Pe("Ce jour est passé."),t.tours.some(s=>s.date===n)&&Pe("Une tournée existe déjà ce jour-là.");let i={id:mn(t,"t"),date:n,driver:qt(e,"Qui roule ?"),start:540,stops:[],status:"prevue"};return t.tours.push(i),i.id}).result,Tv=n=>ke(e=>{e.tours.find(i=>i.id===n).status!=="prevue"&&Pe("Une tournée partie ne se supprime pas."),e.orders.forEach(i=>{i.tourId===n&&(i.tourId=null)}),e.tours=e.tours.filter(i=>i.id!==n)}),Av=n=>ke(e=>{let t=e.tours.find(r=>r.id===n);t.stops.length||Pe("Ajoutez des arrêts avant de partir.");let i=t.stops.map(r=>Cs(e,r)),s=i.filter(r=>r.status==="a_preparer");s.length&&Pe(`Encore à préparer : ${s.map(r=>r.number).join(", ")}.`),i.forEach(r=>r.status==="prete"&&id(e,r,"en_livraison")),t.status="en_cours"}),wv=(n,e)=>ke(t=>{t.tours.find(s=>s.id===n).status!=="en_cours"&&Pe("La tournée n’est pas partie."),id(t,Cs(t,e),"livree")}),Ev=n=>ke(e=>{qt(n.name,"Indiquez le nom de votre établissement."),qt(n.contact,"Indiquez votre nom."),ju(n.email)||Pe("L’adresse e-mail n’est pas valide."),n.kg>=1||Pe("Indiquez une quantité d’au moins 1 kg par semaine.");let t={id:mn(e,"q"),date:J(),name:n.name.trim(),contact:n.contact.trim(),email:n.email.trim(),phone:n.phone||"",kg:n.kg,coffees:n.coffees||"",message:n.message||"",status:"nouvelle",clientId:null};return e.requests.push(t),n.slot&&(qu(e,n.slot.date,n.slot.at,60,"nadia")&&Pe("Ce créneau vient d’être pris. Choisissez-en un autre."),e.appointments.push({id:mn(e,"a"),date:n.slot.date,at:n.slot.at,duration:60,kind:"degustation",name:t.name,clientId:null,requestId:t.id,by:"nadia",place:"À la brûlerie",prep:"",report:""})),_n(e,`Demande de ${t.name} : ${t.kg} kg par semaine`,"#/gestion/clients"),t}).result,Rv=(n,e)=>ke(t=>{t.requests.find(i=>i.id===n).status=e}),Cv=n=>ke(e=>{e.requests=e.requests.filter(t=>t.id!==n),e.appointments=e.appointments.filter(t=>t.requestId!==n),e.quotes=e.quotes.filter(t=>t.requestId!==n||t.status==="accepte")}),$v=(n,e)=>ke(t=>{if(e.lines.length||Pe("Ajoutez au moins une ligne."),e.lines.some(s=>!(s.qty>=1)||!(s.unit>0))&&Pe("Chaque ligne a besoin d’une quantité et d’un prix."),n)return Object.assign(t.quotes.find(s=>s.id===n),{lines:e.lines,note:e.note}),n;let i={id:mn(t,"d"),number:`DV-${++t.seq.quote}`,requestId:e.requestId||null,clientId:e.clientId||null,date:J(),validUntil:Ee(J(),30),lines:e.lines,note:e.note||"",status:"brouillon"};return t.quotes.push(i),i.id}).result,$f=n=>ke(e=>{let t=e.quotes.find(s=>s.id===n);if(!t.clientId){let s=e.requests.find(a=>a.id===t.requestId),r=Rf(e,{name:s.name,contact:s.contact,email:s.email,phone:s.phone},"pro");t.clientId=r.id,s.clientId=r.id}t.status="envoye",t.date=J(),t.validUntil=Ee(J(),30);let i=e.requests.find(s=>s.id===t.requestId);i&&(i.status="devis"),od(e,t.clientId,"Votre devis","marsac",`Votre devis ${t.number} vous attend dans votre espace, ${ie(cs(t).ttc)} TTC.`,{kind:"devis",id:t.id}),_n(e,`Devis ${t.number} envoyé`,"#/gestion/clients",t.clientId),e.currentClientId=t.clientId}),Iv=n=>ke(e=>{e.quotes=e.quotes.filter(t=>t.id!==n)}),If=(n,e)=>ke(t=>{let i=t.quotes.find(r=>r.id===n);i.status!=="envoye"&&Pe("Ce devis n’attend plus de réponse."),i.validUntil<J()&&Pe("Ce devis a expiré."),i.status=e?"accepte":"refuse";let s=t.requests.find(r=>r.id===i.requestId);if(s&&(s.status=e?"gagnee":"perdue"),e)return Ju(t,{clientId:i.clientId,lines:i.lines,channel:"pro",mode:"velo",deliveryDate:ci(),quoteId:i.id}).number}).result,Pf=(n,e)=>n.invoices.find(t=>t.id===e)||Pe("Facture introuvable."),ad=(n,e="virement",t)=>ke(i=>{let s=Pf(i,n),r=lt(i,s);r<=0&&Pe("Cette facture est déjà soldée.");let a=t??r;a>0||Pe("Le montant doit être positif."),a>r&&Pe(`Il ne reste que ${ie(r)} à régler.`),s.payments.push({date:J(),amount:a,method:e}),a===r&&(s.paidAt=J()),_n(i,`${ie(a)} reçus pour ${s.number}`,"#/gestion/factures",s.clientId)}),Pv=(n,e,t)=>ke(i=>{let s=Pf(i,n),r=Ur(i,s).reduce((l,u)=>l+u.ttc,0);e>0||Pe("Le montant de l’avoir doit être positif."),e>s.ttc-r&&Pe(`L’avoir ne peut pas dépasser ${ie(s.ttc-r)}.`),qt(t,"Notez la raison de l’avoir.");let a=e-Math.round(e/1.055),o={id:mn(i,"av"),number:`AV-${++i.seq.credit+40}`,invoiceId:s.id,clientId:s.clientId,date:J(),ttc:e,ht:e-a,tva:a,reason:t.trim()};i.credits.push(o);let c=e-Math.max(0,lt(i,s)+e);c>0&&s.payments.push({date:J(),amount:-c,method:"remboursement"}),lt(i,s)<=0&&(s.paidAt||(s.paidAt=J())),_n(i,`Avoir ${o.number} de ${ie(e)} sur ${s.number}`,"#/gestion/factures",s.clientId)}),Df=(n,e)=>ke(t=>{var s;let i=0;for(let r of[].concat(n)){let a=Pf(t,r);!zn(t,a)||(s=a.reminders)!=null&&s.includes(J())||((a.reminders||(a.reminders=[])).push(J()),od(t,a.clientId,"Factures en attente","marsac",e||`Petit rappel : la facture ${a.number} de ${ie(lt(t,a))} arrivait à échéance. Vous pouvez la régler depuis votre espace. Merci !`,{kind:"facture",id:a.id}),i++)}return i||Pe("Rien à relancer : les rappels du jour sont déjà partis."),i}).result,od=(n,e,t,i,s,r=null,a="nadia")=>{let o=n.threads.find(c=>c.clientId===e&&c.subject===t);return o||n.threads.push(o={id:mn(n,"th"),clientId:e,subject:t,status:"ouvert",messages:[]}),o.status="ouvert",o.messages.forEach(c=>{c.from!==i&&(c.readAt||(c.readAt=J()))}),o.messages.push({id:mn(n,"m"),from:i,by:i==="client"?null:a,date:J(),time:fv(),text:s,readAt:null,attach:r}),o},Lf=(n,e,t,i,s)=>ke(r=>{let a=qt(i,"Écrivez votre message."),o=od(r,n,qt(e,"Donnez un sujet."),t,a.slice(0,2e3),s||null);return t==="client"&&_n(r,`Message de ${Ie(r,n).name} : ${o.subject}`,"#/gestion/messages",n),o.id}).result,Dv=(n,e)=>ke(t=>{var i;return(i=t.threads.find(s=>s.id===n))==null?void 0:i.messages.forEach(s=>{s.from===e&&(s.readAt||(s.readAt=J()))})}),Lv=(n,e)=>ke(t=>{t.threads.find(i=>i.id===n).status=e?"clos":"ouvert"}),ld=n=>ke(e=>{e.currentClientId=n}),Nv=(n,e)=>ke(t=>{let i=Ie(t,n);e.email!==void 0&&!ju(e.email)&&Pe("L’adresse e-mail n’est pas valide."),e.zip&&!/^\d{5}$/.test(e.zip)&&Pe("Le code postal compte cinq chiffres.");let{prefs:s,...r}=e;Object.assign(i,r),s&&Object.assign(i.prefs,s)}),Ga=(n,e)=>ke(t=>{qt(e.coffeeId,"Choisissez un café."),e.rating>=1||Pe("Donnez une note, de une à cinq étoiles."),t.journal.push({id:mn(t,"j"),clientId:n,date:J(),orderId:null,tags:[],note:"",...e})}),cd=n=>ke(e=>{e.journal=e.journal.filter(t=>t.id!==n)}),Fv=n=>ke(e=>{let t=Cs(e,n),i=Ie(e,t.clientId);for(let s of t.lines){me(e,s.coffeeId).status==="archive"&&Pe(`${me(e,s.coffeeId).short} n’est plus à la carte.`);let r=e.cart.find(a=>a.coffeeId===s.coffeeId&&a.format===s.format&&a.grind===s.grind);r?r.qty=Math.min(20,r.qty+s.qty):e.cart.push({coffeeId:s.coffeeId,format:s.format,grind:s.grind,qty:s.qty})}return i.id}),Uv=(n,e)=>ke(t=>{let i=Cs(t,n),s=qt(e,"Décrivez le problème.");od(t,i.clientId,`Problème sur la commande ${i.number}`,"client",s),t.tasks.push({id:mn(t,"k"),title:`Répondre au problème sur ${i.number}`,clientId:i.clientId,assignee:"lou",due:J(),done:!1}),_n(t,`${Ie(t,i.clientId).name} signale un problème sur ${i.number}`,"#/gestion/messages",i.clientId)}),Wa=n=>ke(e=>{let{date:t,at:i,duration:s=60,kind:r,name:a,clientId:o=null,by:c="nadia",place:l="À la brûlerie",prep:u=""}=n;qt(t,"Choisissez un créneau."),qt(a,"Indiquez avec qui."),t<J()&&Pe("Ce jour est passé.");let h=qu(e,t,i,s,c);h&&Pe(`Le créneau est pris : ${h.name} à ${Dt(h.at)}.`),e.appointments.push({id:mn(e,"a"),date:t,at:i,duration:s,kind:r,name:a,clientId:o,requestId:null,by:c,place:l,prep:u,report:""}),_n(e,`Rendez-vous ajouté : ${a}`,"#/gestion/planning",o)}),ar=n=>ke(e=>{e.appointments=e.appointments.filter(t=>t.id!==n)}),kv=(n,e)=>ke(t=>{t.appointments.find(i=>i.id===n).report=qt(e,"Écrivez le compte rendu.")}),Ov=(n,e,t,i)=>ke(s=>{let r=Ie(s,n),a=e.filter(o=>o.kg>0);e.some(o=>!(o.kg>=0)||o.kg>100)&&Pe("Indiquez des quantités entre 0 et 100 kg."),Object.assign(r.pro,{standing:a,day:t,every:i,status:a.length?"actif":"pause"}),_n(s,`Commande régulière modifiée : ${r.name}`,"#/gestion/clients/"+r.id,r.id)}),ud=n=>ke(e=>{e.tasks.push({id:mn(e,"k"),title:qt(n.title,"Décrivez la tâche."),clientId:n.clientId||null,assignee:n.assignee||"nadia",due:n.due||J(),done:!1})}),dd=n=>ke(e=>{let t=e.tasks.find(i=>i.id===n);t.done=!t.done,t.doneAt=t.done?J():null}),Bv=n=>ke(e=>{e.tasks=e.tasks.filter(t=>t.id!==n)}),zv=(n,e)=>ke(t=>{t.notes.push({id:mn(t,"n"),clientId:n,date:J(),by:"nadia",text:qt(e,"Écrivez la note.")})}),Vv=n=>ke(e=>{e.notes=e.notes.filter(t=>t.id!==n)}),Hv=(n,e,t)=>ke(i=>{let s=i.greenLots.find(r=>r.id===n);e.some(r=>!(r>=0&&r<=10))&&Pe("Les notes vont de 0 à 10."),s.cupping={scores:e,notes:qt(t,"Décrivez la tasse."),by:"nadia",date:J()},_n(i,`Dégustation du sac ${s.ref} enregistrée`,"#/gestion/cafe-vert/"+s.id)}),Gv=(n,e,t)=>ke(i=>{e>=0&&e<=10||Pe("La note va de 0 à 10."),i.roasts.find(s=>s.id===n).cupping={score:e,by:"nadia",note:t||""}}),Wv=n=>ke(e=>{let t=e.greenLots.find(i=>i.id===n);t.status="en stock",t.receivedAt=J(),_n(e,`Sac ${t.ref} arrivé`,"#/gestion/cafe-vert/"+t.id)}),qv=(n,e,t,i)=>ke(s=>{let r=s.profiles.find(a=>a.coffeeId===n);i.fcAt===null&&Pe("Avec ce réglage, le premier craquement n’arrive pas."),i.duration-i.fcAt<40&&Pe("Vidage trop proche du craquement : le café serait cru à cœur."),s.roasts.forEach(a=>{a.coffeeId===n&&!a.curve&&(a.curve=Or(s,a))}),Object.assign(r,i,{schedule:e,dropTemp:t,version:r.version+1}),_n(s,`Profil ${me(s,n).short} : version ${r.version}`,"#/gestion/profils")}),Nf=(n,e,t)=>ke(i=>{let s=i.planned.find(a=>a.id===n);e<J()&&Pe("Ce jour est passé.");let r=Fr(i.planned,e,t,n);r&&Pe(`Le tambour est déjà pris à ${Dt(r.at)}.`),s.date=e,s.at=t}),Xv=()=>ke(n=>{let e=0,t=Mi();for(let i of os(n)){let s=n.planned.filter(r=>r.coffeeId===i.coffee.id&&r.date<=Ee(J(),4)).reduce((r,a)=>r+a.charge,0);for(let r=i.green-s;r>200;r-=tl){let a=420;for(;Fr(n.planned,t,a);)a+=30;if(a>1140)break;n.planned.push({id:mn(n,"pl"),date:t,at:a,coffeeId:i.coffee.id,charge:Math.min(tl,Math.max(4e3,Math.ceil(r/1e3)*1e3)),by:"nadia"}),e++}}return e}).result,jv=(n,e,t)=>ke(i=>{let s=Cs(i,n);s.packed={...s.packed||{},[e]:t}}),Yv=(n,e,t)=>ke(i=>{let s=i.equipment.find(r=>r.id===n);s.log.push({date:J(),by:"nadia",text:qt(e,"Notez ce qui a été fait.")}),qt(t,"Indiquez le prochain entretien."),t<=J()&&Pe("Le prochain entretien doit être à venir."),s.nextService=t,_n(i,`Entretien : ${s.label} (${s.serial})`,"#/gestion/materiel/"+s.id,s.clientId)}),Jv=(n,e)=>ke(t=>{let i=t.equipment.find(s=>s.id===n);i.clientId=e||null,i.status=e?"chez le client":"en réserve",i.since=J(),i.log.push({date:J(),by:"nadia",text:e?`Installé chez ${Ie(t,e).name}.`:"Retour à l’atelier."})}),Zv=(n,e)=>ke(t=>{n.freeShipping>=0&&n.shipping>=0||Pe("Les montants de port doivent être positifs."),n.subDiscount>=0&&n.subDiscount<=40||Pe("La remise abonné va de 0 à 40 %.");for(let i of Object.values(e))i.price250>0&&i.pro>0||Pe("Chaque café a besoin d’un prix.");Object.assign(t.settings,n),t.coffees.forEach(i=>e[i.id]&&Object.assign(i,e[i.id])),_n(t,"Tarifs et réglages mis à jour","#/gestion/reglages")}),Kv=(n,e)=>ke(t=>{qt(e.text,"Le modèle est vide."),Object.assign(t.templates.find(i=>i.id===n),e)})});function $s({degree:n,count:e=40,size:t=.12,seed:i=7,cls:s=""}){let r=en(null);return _t(()=>{let a=()=>$m(r.current,n,{count:e,size:t,seed:i});a();let o=new ResizeObserver(a);return o.observe(r.current),()=>o.disconnect()},[n,e,t,i]),_`<canvas class=${"pile "+s} ref=${r} aria-hidden="true"></canvas>`}var Ct,rA,al,aA,oA,on,Vn,Ht,ol,Is,or,wn,Zt,nn,sn=He(()=>{bt();Gd();Rn();pt();It();ii();Ct=({coffee:n,degree:e=(n==null?void 0:n.roast)??.6,size:t=18})=>_`<i class="bean" aria-hidden="true" style=${`--c:${Us(e,1.15)};--s:${t}px`}></i>`,rA=`linear-gradient(90deg, ${Hr.map(([n,e])=>`${e} ${n*100}%`).join(", ")})`,al=({degree:n,label:e})=>_`<div class="scale" role="img" aria-label=${`Torréfaction à ${Math.round(Si(n))} degrés`}>
  <i style=${`background:${rA}`}></i><b style=${`left:${n*100}%`}></b>${e&&_`<span>${e}</span>`}</div>`,aA={a_preparer:"warn",prete:"info",en_livraison:"flame",livree:"ok",annulee:"off",Payée:"ok","À payer":"warn",Partielle:"info","En retard":"bad",Annulée:"off",nouvelle:"flame",devis:"info",gagnee:"ok",perdue:"off",brouillon:"off",envoye:"info",accepte:"ok",refuse:"bad","en stock":"ok",épuisé:"off","en route":"info",actif:"ok",pause:"warn",perdu:"off",ouvert:"flame",clos:"off"},oA={...xi,nouvelle:"Nouvelle",devis:"Devis envoyé",gagnee:"Gagnée",perdue:"Perdue",brouillon:"Brouillon",envoye:"En attente",accepte:"Accepté",refuse:"Refusé",actif:"Actif",pause:"En pause",perdu:"Parti",ouvert:"Ouvert",clos:"Réglé"},on=({s:n})=>_`<span class=${"badge "+(aA[n]||"off")}>${oA[n]||n}</span>`,Vn=({name:n,size:e=38,team:t})=>{let i=t&&Cn.find(s=>s.id===t);return _`<span class="avatar" style=${`--a:${e}px`} title=${(i==null?void 0:i.name)||n} aria-hidden="true">${Qp((i==null?void 0:i.name)||n||"?")}</span>`},Ht=n=>{var e;return((e=Cn.find(t=>t.id===n))==null?void 0:e.name.split(" ")[0])||"La brûlerie"},ol=({tabs:n,value:e,onChange:t,label:i="Rubriques"})=>_`<div class="tabs" role="tablist" aria-label=${i}>
  ${n.map(([s,r,a])=>_`<button key=${s} role="tab" aria-selected=${e===s} onClick=${()=>t(s)}>${r}${a>0&&_`<b>${a}</b>`}</button>`)}</div>`,Is=({value:n,onChange:e})=>_`<span class="stars" role=${e?"radiogroup":"img"} aria-label=${`${n||0} sur 5`}>
  ${[1,2,3,4,5].map(t=>e?_`<button type="button" role="radio" aria-checked=${n===t} aria-label=${`${t} sur 5`} class=${n>=t?"on":""} onClick=${()=>e(t)}>★</button>`:_`<i class=${n>=t?"on":""}>★</i>`)}</span>`,or=(n,e,t,i=1)=>{var l;let[s,r]=H([t,i]),a=(l=e.find(u=>u[0]===s[0]))==null?void 0:l[2],o=a?[...n].sort((u,h)=>{let d=a(u),f=a(h);return(typeof d=="number"?d-f:String(d).localeCompare(String(f),"fr"))*s[1]}):n,c=_`<tr>${e.map(([u,h,d,f])=>_`<th key=${u} class=${f||""} aria-sort=${s[0]===u?s[1]>0?"ascending":"descending":null}>
    ${d?_`<button onClick=${()=>r([u,s[0]===u?-s[1]:1])}>${h}${s[0]===u?s[1]>0?" ↑":" ↓":""}</button>`:_`<span class="sr">${h}</span>`}</th>`)}</tr>`;return[o,c]},wn=(n,e)=>{let t=r=>{let a=String(r??"");return/^[=+\-@\t\r]/.test(a)&&typeof r!="number"&&(a="'"+a),/[";\n]/.test(a)?`"${a.replace(/"/g,'""')}"`:a},i=URL.createObjectURL(new Blob(["\uFEFF"+e.map(r=>r.map(t).join(";")).join(`\r
`)],{type:"text/csv;charset=utf-8"})),s=document.createElement("a");s.href=i,s.download=n,s.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)},Zt=n=>(n/100).toFixed(2).replace(".",","),nn=n=>String(n).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")});function ll({degree:n,children:e}){let t=en(null);return _t(()=>rv(t.current,n),[n]),_`<section class="c-hero">
    <div class="c-hero-scene" aria-hidden="true"><${$s} degree=${n} count=${150} size=${.045} seed=${5}/><div ref=${t} class="c-hero-gl"></div></div>
    <div class="c-hero-text">${e}</div>
  </section>`}function lA(n,e){return n.orders.filter(t=>t.clientId===e&&t.status==="livree").sort((t,i)=>i.deliveryDate.localeCompare(t.deliveryDate))[0]}function Uf(n,e){return n.orders.filter(t=>t.clientId===e&&!["livree","annulee"].includes(t.status)).sort((t,i)=>t.deliveryDate.localeCompare(i.deliveryDate))[0]}function cl(n,e){var s;let t=e.allocations.length?Ln(n,(s=bi(n,e.allocations[0].batchId))==null?void 0:s.roastId):null,i=Wu.indexOf(e.status);return[["Commandée",Be(e.date),!0],["Torréfiée",t?`${Be(t.date)}, ${t.code}`:`prévue ${Bt(Mi())}`,!!t],["Préparée",i>=1?"mise en sac":"à venir",i>=1],[e.mode==="retrait"?"À retirer":e.mode==="colis"?"Expédiée":"En tournée",i>=2?"partie":Bt(e.deliveryDate),i>=2],["Reçue",i>=3?Be(e.deliveryDate):Bt(e.deliveryDate),i>=3]]}function uA({st:n,client:e,order:t}){var o;let[i,s]=H(0),r=me(n,t.lines[0].coffeeId),a=((o=e.prefs)==null?void 0:o.method)||"v60";return _`<li><${Ct} coffee=${r} size=${22}/><div><strong>Comment était le ${r.short} ?</strong><span>Reçu ${di(t.deliveryDate)}. Votre note affine nos propositions.</span>
    <${Is} value=${i} onChange=${c=>{s(c),ce(()=>Ga(e.id,{coffeeId:r.id,rating:c,method:a,orderId:t.id}),"Merci, c’est noté dans votre journal.",{})}}/></div></li>`}function o_({st:n,client:e}){let t=n.subscriptions.find(b=>b.clientId===e.id),i=Uf(n,e.id),s=lA(n,e.id),r=me(n,i?i.lines[0].coffeeId:t?Bn(n,t,t.nextDate):(s==null?void 0:s.lines[0].coffeeId)||"huila"),a=s?me(n,s.lines[0].coffeeId):r,o=s&&yt(J(),s.deliveryDate)<25&&!n.journal.some(b=>b.clientId===e.id&&b.orderId===s.id)&&!n.journal.some(b=>b.clientId===e.id&&b.coffeeId===s.lines[0].coffeeId&&b.date>=s.deliveryDate),c=n.invoices.filter(b=>b.clientId===e.id&&lt(n,b)>0&&!b.cancelled),l=n.threads.filter(b=>b.clientId===e.id&&b.messages.some(M=>M.from==="marsac"&&!M.readAt)),u=n.threads.filter(b=>b.clientId===e.id).map(b=>({t:b,m:[...b.messages].reverse().find(M=>M.from==="marsac")})).filter(b=>b.m).sort((b,M)=>M.m.date.localeCompare(b.m.date))[0],h=n.appointments.filter(b=>b.clientId===e.id&&b.date>=J()).sort((b,M)=>b.date.localeCompare(M.date))[0],d=n.orders.filter(b=>b.clientId===e.id&&b.status==="livree"),f=d.reduce((b,M)=>b+Tn(M.lines),0),m=new Set(d.flatMap(b=>b.lines.map(M=>M.coffeeId))),p=t&&!t.paused?ls(t,6):[],v=qn.find(b=>{var M;return b.id===(((M=e.prefs)==null?void 0:M.method)||"v60")})||qn[0],g=i?yt(i.deliveryDate,J()):t?yt(t.nextDate,J()):null;return _`
    <${ll} degree=${r.roast}>
      <p class="hi">Bonjour ${e.name.split(" ")[0]}</p>
      <h1>${i?`Votre ${r.short} arrive ${di(i.deliveryDate)}.`:t&&!t.paused?`Votre ${r.short} part ${di(t.nextDate)}.`:t?"Votre abonnement est en pause.":"Envie d’un nouveau café ?"}</h1>
      <p>${r.name} : ${r.notes}.${g!=null&&g>1&&!(t!=null&&t.paused)?` Encore ${g} jours.`:""}</p>
      <div class="row">${i?_`<a class="btn" href=${"#/client/commandes/"+i.id}>Suivre le paquet</a>`:t!=null&&t.paused?_`<button class="btn" onClick=${()=>ce(()=>zr(t.id,!1),"Abonnement repris.",{undoable:!0})}>Reprendre</button>`:t?_`<a class="btn" href="#/client/cafe">Changer ce café</a>`:_`<a class="btn" href="#/client/cafe">Composer un abonnement</a>`}
      <a class="btn ghost" href=${"#/client/recettes/"+r.id}>Comment le préparer</a></div>
    </${ll}>
    ${i&&_`<${cA} steps=${cl(n,i)}/>`}
    <div class="c-split">
      <div class="c-col">
        ${(o||c.length>0||l.length>0)&&_`<section><h2>On attend un mot de vous</h2><ul class="asks">
          ${o&&_`<${uA} st=${n} client=${e} order=${s}/>`}
          ${l.map(b=>_`<li key=${b.id}><${Vn} name="Lou" team=${b.messages.at(-1).by||"lou"} size=${36}/><div><strong>${b.subject}</strong><span>${b.messages.at(-1).text}</span><a class="link" href=${"#/client/messages/"+b.id}>Répondre</a></div></li>`)}
          ${c.length>0&&_`<li><i class="coin">€</i><div><strong>${ie(c.reduce((b,M)=>b+lt(n,M),0))} à régler</strong><span>${xt(c.length,"facture")}</span><a class="link" href="#/client/reglements">Voir et payer</a></div></li>`}
        </ul></section>`}
        <section class="cup"><h2>Dans votre tasse en ce moment</h2>
          <div class="cup-body"><${$s} degree=${a.roast} count=${46} size=${.11} seed=${a.price250}/>
            <div><h3>${a.name}</h3><p>${a.cup}</p><dl class="facts"><div><dt>Producteur</dt><dd>${a.producer}</dd></div><div><dt>Ferme</dt><dd>${a.farm}, ${a.altitude} m</dd></div><div><dt>${v.name}</dt><dd>${v.dose} g pour ${Math.round(v.dose*v.ratio)} g d’eau</dd></div></dl>
            <div class="row"><a class="btn sm" href=${"#/client/recettes/"+a.id}>Lancer le minuteur</a><a class="link" href=${"#/client/mescafes/"+a.id}>L’histoire de ce café</a></div></div></div></section>
      </div>
      <div class="c-col">
        ${t&&_`<section><h2>La suite</h2>${t.paused?_`<p class="muted">Aucune livraison tant que l’abonnement est en pause.</p>`:_`<ol class="next-list">${p.map((b,M)=>{let y=me(n,Bn(n,t,b));return _`<li key=${b}><time>${Ke(wt(b))}</time><${Ct} coffee=${y}/><span><strong>${y.short}</strong>${ye(t.format)}, ${t.grind.toLowerCase()}</span><em>${ie(ei(n,t,b).total)}</em></li>`})}</ol><a class="link" href="#/client/cafe">Modifier le calendrier</a>`}</section>`}
        ${h&&_`<section class="rdv"><h2>${h.kind==="atelier"?h.name:"Votre rendez-vous"}</h2><p><strong>${Ke(qe(h.date))} à ${Dt(h.at)}</strong>, ${h.place.toLowerCase()}, avec ${Ht(h.by)}.</p><p class="muted">${h.prep}</p>
          <button class="link" onClick=${()=>ce(()=>ar(h.id),"Inscription annulée.",{undoable:!0})}>Me désinscrire</button></section>`}
        ${u&&_`<section><h2>Dernière nouvelle</h2><a class="news" href=${"#/client/messages/"+u.t.id}><${Vn} name=${Ht(u.m.by)} team=${u.m.by}/><span><strong>${u.t.subject}</strong>${u.m.text}<em>${Ht(u.m.by)}, ${Bt(u.m.date)}</em></span></a></section>`}
        <section><h2>Depuis ${yt(J(),e.since)>45?"vos débuts":"votre arrivée"}</h2>
          <p class="tally"><strong>${ye(f)}</strong> de café reçus, soit environ ${Math.round(f/14).toLocaleString("fr-FR")} tasses, de <strong>${xt(m.size,"café")}</strong> différents.</p>
          <div class="shelf-row">${[...m].map(b=>{let M=me(n,b);return _`<a key=${b} href=${"#/client/mescafes/"+b}><${Ct} coffee=${M} size=${26}/><span>${M.short}</span></a>`})}</div></section>
      </div>
    </div>`}var cA,hd=He(()=>{bt();sn();pt();Oa();It();Vt();ii();cA=({steps:n})=>_`<ol class="steps">${n.map(([e,t,i])=>_`<li key=${e} class=${i?"done":""}><strong>${e}</strong><span>${t}</span></li>`)}</ol>`});function ul({data:n,series:e,format:t,height:i=220,onPick:s,picked:r,compareLabel:a}){let[o,c]=kf(),[l,u]=H(null),h=dA(Math.max(...n.map(M=>Math.max(e.reduce((y,T)=>y+M[T.key],0),M.compare||0)),1)),d=52,f=22,m=i-f-8,p=(c-d)/n.length,v=Math.min(46,p*.62),g=M=>8+m-M/h*m,b=l??r;return _`<figure class="chart-box" ref=${o}>
    <svg width=${c} height=${i} role="img" aria-label=${n.map(M=>`${M.label} : ${t(e.reduce((y,T)=>y+M[T.key],0))}`).join(", ")}>
      ${[0,.5,1].map(M=>_`<g><line class="grid" x1=${d} x2=${c} y1=${g(h*M)} y2=${g(h*M)}/><text class="tick" x=${d-8} y=${g(h*M)+4} text-anchor="end">${t(h*M,!0)}</text></g>`)}
      ${n.map((M,y)=>{let T=d+y*p+(p-v)/2,E=0;return _`<g key=${M.label} class=${"bar"+(b===y?" on":"")} onPointerEnter=${()=>u(y)} onPointerLeave=${()=>u(null)} onClick=${()=>s==null?void 0:s(y)}>
          <rect class="hit" x=${d+y*p} y="0" width=${p} height=${i}/>
          ${e.map(x=>{let S=M[x.key],D=g(E+S),A=g(E)-D;return E+=S,_`<rect x=${T} y=${D} width=${v} height=${Math.max(0,A-1)} fill=${x.color}/>`})}
          ${M.compare!=null&&_`<line class="compare" x1=${T-4} x2=${T+v+4} y1=${g(M.compare)} y2=${g(M.compare)}/>`}
          <text class="tick" x=${T+v/2} y=${i-6} text-anchor="middle">${M.label}</text>
        </g>`})}
    </svg>
    <figcaption>
      ${b!=null&&n[b]?_`<strong>${n[b].title||n[b].label}</strong>${e.map(M=>_`<span><i style=${`background:${M.color}`}></i>${M.name} <b>${t(n[b][M.key])}</b></span>`)}<span>Total <b>${t(e.reduce((M,y)=>M+n[b][y.key],0))}</b></span>${n[b].compare!=null&&_`<span><i class="dash"></i>${a} <b>${t(n[b].compare)}</b></span>`}`:_`${e.map(M=>_`<span><i style=${`background:${M.color}`}></i>${M.name}</span>`)}${a&&_`<span><i class="dash"></i>${a}</span>`}`}
    </figcaption>
  </figure>`}function l_({points:n,format:e,height:t=120,color:i="var(--flame)",onPick:s,min:r}){let[a,o]=kf(),[c,l]=H(null),u=n.map(v=>v[1]),h=r??Math.min(...u)*.95,d=Math.max(...u)*1.03||1,f=v=>6+v/Math.max(1,n.length-1)*(o-12),m=v=>8+(1-(v-h)/(d-h||1))*(t-30),p=c??n.length-1;return _`<figure class="chart-box" ref=${a}>
    <svg width=${o} height=${t} role="img" aria-label=${`De ${e(u[0])} à ${e(u.at(-1))}`}
      onPointerMove=${v=>{let g=v.currentTarget.getBoundingClientRect();l(Math.max(0,Math.min(n.length-1,Math.round((v.clientX-g.left-6)/(o-12)*(n.length-1)))))}}
      onPointerLeave=${()=>l(null)} onClick=${()=>s==null?void 0:s(p)}>
      <path class="area" d=${`M${f(0)},${t-20} ${n.map((v,g)=>`L${f(g)},${m(v[1])}`).join(" ")} L${f(n.length-1)},${t-20}Z`} fill=${i}/>
      <polyline points=${n.map((v,g)=>`${f(g)},${m(v[1])}`).join(" ")} fill="none" stroke=${i} stroke-width="2" stroke-linejoin="round"/>
      <line class="grid" x1=${f(p)} x2=${f(p)} y1="4" y2=${t-20}/><circle cx=${f(p)} cy=${m(n[p][1])} r="4" fill=${i}/>
      <text class="tick" x="4" y=${t-4}>${n[0][0]}</text><text class="tick" x=${o-4} y=${t-4} text-anchor="end">${n.at(-1)[0]}</text>
    </svg>
    <figcaption><strong>${n[p][0]}</strong><span><b>${e(n[p][1])}</b></span></figcaption>
  </figure>`}function us({axes:n=ks,values:e,ghost:t,max:i=1,size:s="small",label:r="Profil"}){let a=n.length,o=(l,u)=>{let h=l/a*Math.PI*2-Math.PI/2;return[Math.cos(h)*u*70,Math.sin(h)*u*70]},c=l=>l.map((u,h)=>o(h,Math.max(0,u/i)).map(d=>d.toFixed(1)).join(",")).join(" ");return _`<svg class=${"radar "+s} viewBox="-134 -96 268 192" role="img" aria-label=${r+" : "+n.map((l,u)=>`${l} ${i===1?Math.round(e[u]*10):e[u]} sur 10`).join(", ")}>
    ${[.33,.66,1].map(l=>_`<polygon class="web" points=${n.map((u,h)=>o(h,l).join(",")).join(" ")}/>`)}
    ${t&&_`<polygon class="ghost" points=${c(t)}/>`}
    <polygon class="shape" points=${c(e)}/>
    ${n.map((l,u)=>{let[h,d]=o(u,1.2);return _`<text x=${h} y=${d+4} text-anchor=${Math.abs(h)<5?"middle":h>0?"start":"end"}>${l}</text>`})}
  </svg>`}function c_({coffees:n,you:e,marked:t=[],picked:i,onPick:s}){let[r,a]=kf(),o=Math.round(Math.min(460,Math.max(300,a*.62))),c=h=>a/2+Math.max(-1,Math.min(1,h))*(a/2-54),l=h=>o/2-Math.max(-1,Math.min(1,h))*(o/2-40),u=n.map(h=>{let[d,f]=Of(h);return{id:h.id,x:c(d),y:l(f)}});for(let h=0;h<40;h++)for(let d of u)for(let f of u){if(d===f)continue;let m=f.x-d.x,p=f.y-d.y;if(Math.abs(m)<92&&Math.abs(p)<27){let v=(27-Math.abs(p))/2*(p>=0?1:-1)*.5;d.y=Math.max(30,Math.min(o-26,d.y-v)),f.y=Math.max(30,Math.min(o-26,f.y+v))}}return _`<div class="fmap" ref=${r}>
    <svg width=${a} height=${o} role="group" aria-label="Carte des saveurs">
      ${[60,120,180,240].map(h=>_`<ellipse class="grid" cx=${a/2} cy=${o/2} rx=${h*(a/o)} ry=${h}/>`)}
      <line class="axis" x1="10" x2=${a-10} y1=${o/2} y2=${o/2}/><line class="axis" x1=${a/2} x2=${a/2} y1="10" y2=${o-10}/>
      <text class="tick" x="10" y=${o/2-8}>Fruité, vif</text><text class="tick" x=${a-10} y=${o/2-8} text-anchor="end">Chocolat, rond</text>
      <text class="tick" x=${a/2+8} y="18">Du corps</text><text class="tick" x=${a/2+8} y=${o-10}>Léger</text>
      ${e&&_`<g class="you" transform=${`translate(${c(e[0])},${l(e[1])})`}><circle r="46"/><circle r="6"/><text y="-12" text-anchor="middle">Votre goût</text></g>`}
      ${n.map((h,d)=>{let{x:f,y:m}=u[d],p=f<a-130;return _`<g key=${h.id} class=${"dot"+(i===h.id?" on":"")+(t.includes(h.id)?" marked":"")} transform=${`translate(${f},${m})`} tabindex="0" role="button" aria-pressed=${i===h.id} aria-label=${h.name}
        onClick=${()=>s(h.id)} onKeyDown=${v=>(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),s(h.id))}>
        <circle class="halo" r="22"/><g transform="rotate(34)"><ellipse rx="9" ry="13" fill=${Us(h.roast,1.3)}/><path d="M1,-11 C-6,-4 7,4 -1,11" fill="none" stroke="#160a04" stroke-width="2"/></g>
        <text x=${p?17:-17} y="5" text-anchor=${p?"start":"end"}>${h.short}</text></g>`})}
    </svg>
  </div>`}var kf,dA,Of,lr=He(()=>{bt();Rn();kf=()=>{let n=en(null),[e,t]=H(640);return Rl(()=>{let i=new ResizeObserver(([s])=>t(Math.max(260,Math.round(s.contentRect.width))));return i.observe(n.current),()=>i.disconnect()},[]),[n,e]},dA=n=>{let e=10**Math.floor(Math.log10(n||1));return Math.ceil(n/e/.5)*.5*e};Of=n=>{let[e,t,,i,s,r]=Xi(n.roast),a=n.tags.some(o=>["fraise","cassis","agrume","jasmin","cerise","thé"].includes(o))?.22:0;return[(i+r-e-t)/1.7-a+(n.id.length%3-1)*.05,(s-.6)*2.1+(n.price250%70-35)/260]}});function hA({st:n,client:e}){let[t,i]=H({coffeeId:"huila",format:250,grind:"En grains",every:2,mode:e.address?"velo":"retrait"}),s=ei(n,{...t,plan:"fixe"}),r=()=>ce(()=>Qu({name:e.name,email:e.email,address:e.address,zip:e.zip},t),"Abonnement lancé. La première livraison est au calendrier.");return _`<header class="c-head"><h1>Composer un abonnement</h1><p>Torréfié deux jours avant de partir, ${n.settings.subDiscount} % de moins qu’à la boutique. Vous changez tout quand vous voulez.</p></header>
    <div class="c-split wide"><section class="stack">
      <${ds} label="Café" value=${t.coffeeId} options=${vt(n).map(a=>[a.id,a.short])} onPick=${a=>i({...t,coffeeId:a})}/>
      <${ds} label="Poids" value=${t.format} options=${Vi.map(a=>[a,ye(a)])} onPick=${a=>i({...t,format:a})}/>
      <${ds} label="Mouture" value=${t.grind} options=${Hi.map(a=>[a,a])} onPick=${a=>i({...t,grind:a})}/>
      <${ds} label="Rythme" value=${t.every} options=${Dr.map(a=>[a,a===1?"Chaque semaine":`Toutes les ${a} semaines`])} onPick=${a=>i({...t,every:a})}/>
      <${ds} label="Réception" value=${t.mode} options=${Object.entries(yi)} onPick=${a=>i({...t,mode:a})}/>
      <div class="total-line"><strong>${ie(s.total)}</strong><span>par envoi${s.shipping?`, port ${ie(s.shipping)} compris`:""}</span><button class="btn" onClick=${r}>Commencer</button></div>
    </section><section><${u_} coffee=${me(n,t.coffeeId)}/></section></div>`}function d_({st:n,client:e}){let t=n.subscriptions.find(p=>p.clientId===e.id),[i,s]=H({from:"",to:""}),[r,a]=H(null);if(!t)return _`<${hA} st=${n} client=${e}/>`;let o=(p,v)=>ce(()=>ed(t.id,p),v||"Abonnement mis à jour.",{undoable:!0}),c=vt(n),l=t.paused?[]:ls(t,8),u=me(n,r||(l[0]?Bn(n,t,l[0]):t.coffeeId)),h=t.format/(7*t.every),d=h/14,f=l.filter(p=>p<=Ee(J(),91)).reduce((p,v)=>p+ei(n,t,v).total,0),m=p=>o({rotation:t.rotation.includes(p)?t.rotation.filter(v=>v!==p):[...t.rotation,p]},"Rotation mise à jour.");return _`<header class="c-head"><h1>Mon abonnement</h1><p>${ye(t.format)} ${t.every===1?"chaque semaine":`toutes les ${t.every} semaines`}, soit environ ${Jt(d)} tasses par jour. ${ie(f)} sur les trois prochains mois.</p></header>
    <div class="c-split wide">
      <section class="stack">
        <${ds} label="Ce que je reçois" value=${t.plan} options=${Object.entries(cv)} onPick=${p=>o({plan:p})}/>
        ${t.plan!=="surprise"&&_`<ul class="picker">${c.map(p=>{let v=t.plan==="rotation"?t.rotation.indexOf(p.id):-1,g=t.plan==="fixe"?t.coffeeId===p.id:v>=0;return _`<li key=${p.id} onPointerEnter=${()=>a(p.id)} onPointerLeave=${()=>a(null)}>
          <button aria-pressed=${g} onClick=${()=>t.plan==="fixe"?o({coffeeId:p.id,overrides:{}},`${p.short} à partir de la prochaine livraison.`):m(p.id)}><${Ct} coffee=${p} size=${24}/><span><strong>${p.name}</strong>${p.notes}</span><em>${v>=0?`${v+1}ᵉ`:g?"Choisi":""}</em></button></li>`})}</ul>`}
        ${t.plan==="surprise"&&_`<p class="lead-soft">Nadia choisit à chaque envoi parmi les ${c.length} cafés de la carte, sans vous servir deux fois de suite le même.</p>`}
        <${ds} label="Poids" value=${t.format} options=${Vi.map(p=>[p,ye(p)])} onPick=${p=>o({format:p})}/>
        <${ds} label="Mouture" value=${t.grind} options=${Hi.map(p=>[p,p])} onPick=${p=>o({grind:p})}/>
        <${ds} label="Rythme" value=${t.every} options=${Dr.map(p=>[p,p===1?"Chaque semaine":`${p} semaines`])} onPick=${p=>o({every:p})}/>
        <${ds} label="Réception" value=${t.mode} options=${[["velo","Vélo"],["colis","Colis"],["retrait","Retrait"]]} onPick=${p=>o({mode:p})}/>
      </section>
      <section class="stack">
        <${u_} coffee=${u}/>
        <div class="row between"><h2>Calendrier</h2>${t.paused?_`<button class="btn sm" onClick=${()=>ce(()=>zr(t.id,!1),"Abonnement repris.",{undoable:!0})}>Reprendre</button>`:_`<span class="row"><button class="btn sm ghost" onClick=${()=>ce(()=>gv(t.id),"Livraison avancée d’une semaine.",{undoable:!0})}>Avancer d’une semaine</button><button class="btn sm ghost" onClick=${()=>ce(()=>mv(t.id),"La prochaine livraison est sautée.",{undoable:!0})}>Sauter la prochaine</button></span>`}</div>
        ${t.paused?_`<p class="muted">En pause : aucun envoi, aucun prélèvement.</p>`:_`<ol class="calendar">${l.map(p=>{let v=Bn(n,t,p);return _`<li key=${p}><time><b>${+p.slice(8)}</b>${new Date(p+"T12:00").toLocaleDateString("fr-FR",{month:"short"})}</time><${Ct} coffee=${me(n,v)}/>
          <select aria-label=${"Café du "+qe(p)} value=${v} onChange=${g=>ce(()=>il(t.id,p,g.target.value),`${me(n,g.target.value).short} pour le ${qe(p)}.`,{undoable:!0})}>${c.map(g=>_`<option value=${g.id}>${g.short}</option>`)}</select>
          <em>${ie(ei(n,t,p).total)}</em>${t.overrides[p]?_`<button class="link" onClick=${()=>ce(()=>il(t.id,p,null),"Retour au choix habituel.")}>Annuler</button>`:_`<span></span>`}</li>`})}</ol>`}
        <form class="away" onSubmit=${p=>{p.preventDefault(),ce(()=>vv(t.id,i.from,i.to),v=>v?`${v} livraison(s) reportée(s).`:"Aucune livraison ne tombait pendant votre absence.")&&s({from:"",to:""})}}>
          <h3>Je m’absente</h3>${t.away&&t.away.to>=J()&&_`<p class="muted">Absence notée du ${wt(t.away.from)} au ${qe(t.away.to)}.</p>`}
          <div class="row"><${Z} label="Du"><input type="date" min=${J()} value=${i.from} onInput=${p=>s({...i,from:p.target.value})}/></${Z}><${Z} label="Au"><input type="date" min=${i.from||J()} value=${i.to} onInput=${p=>s({...i,to:p.target.value})}/></${Z}><button class="btn ghost" type="submit">Reporter</button></div></form>
        <div class="row">${!t.paused&&_`<button class="btn ghost sm" onClick=${()=>ce(()=>zr(t.id,!0),"Abonnement en pause.",{undoable:!0})}>Mettre en pause</button>`}
          <button class="link danger-link" onClick=${async()=>{await fn({title:"Arrêter l’abonnement ?",body:"Les livraisons à venir sont annulées. Les commandes déjà préparées partent quand même.",ok:"Arrêter"})&&ce(()=>td(t.id),"Abonnement arrêté.",{undoable:!0})}}>Arrêter l’abonnement</button></div>
      </section>
    </div>`}var ds,u_,h_=He(()=>{bt();sn();lr();pt();Rn();It();Vt();ds=({label:n,value:e,options:t,onPick:i})=>_`<div class="field"><span>${n}</span><div class="seg wrap" role="group" aria-label=${n}>${t.map(([s,r])=>_`<button key=${s} type="button" aria-pressed=${e===s} onClick=${()=>i(s)}>${r}</button>`)}</div></div>`;u_=({coffee:n})=>_`<div class="portrait"><h2>${n.name}</h2><p>${n.cup}</p><${us} values=${Xi(n.roast)} size="big" label="Arômes"/><${al} degree=${n.roast} label=${n.process}/></div>`});function f_(n,{curve:e,ref:t,marks:i=[],hover:s=null,extra:r=[]}){var b,M;let a=Math.min(2,devicePixelRatio||1),o=n.clientWidth,c=n.clientHeight;if(!o||!c)return;n.width=o*a,n.height=c*a;let l=n.getContext("2d");l.scale(a,a);let u=o<500,h={l:u?30:42,r:u?24:36,t:14,b:24},d=Math.max(660,Math.ceil(Math.max(((b=e.at(-1))==null?void 0:b[0])||0,((M=t==null?void 0:t.curve.at(-1))==null?void 0:M[0])||0,...r.map(y=>y.curve.at(-1)[0]))/60)*60),f=y=>h.l+y/d*(o-h.l-h.r),m=y=>h.t+(1-(y-60)/230)*(c-h.t-h.b),p=y=>h.t+(1-y/45)*(c-h.t-h.b);l.font=`500 ${u?10:11}px "Rethink Sans", sans-serif`,l.lineWidth=1;for(let y=80;y<=280;y+=40)l.strokeStyle="rgba(245,232,215,.09)",l.beginPath(),l.moveTo(h.l,m(y)),l.lineTo(o-h.r,m(y)),l.stroke(),l.fillStyle="#a89888",l.textAlign="right",l.fillText(`${y}°`,h.l-6,m(y)+4);l.textAlign="left",l.fillStyle=hs.ror;for(let y=0;y<=30;y+=10)l.fillText(String(y),o-h.r+6,p(y)+4);l.textAlign="center",l.fillStyle="#a89888";for(let y=0;y<=d;y+=d>800||u?120:60)l.fillText(`${y/60} min`,Math.max(h.l+14,f(y)),c-6);let v=(y,T,E,x,S,D=[])=>{l.strokeStyle=x,l.lineWidth=S,l.setLineDash(D),l.lineJoin="round",l.beginPath(),y.forEach((A,F)=>F?l.lineTo(T(A),E(A)):l.moveTo(T(A),E(A))),l.stroke(),l.setLineDash([])};l.save(),l.beginPath(),l.rect(h.l,h.t-6,o-h.l-h.r,c-h.t-h.b+6),l.clip(),r.forEach(y=>{l.strokeStyle=y.color,l.lineWidth=2,l.beginPath(),y.curve.forEach((T,E)=>E?l.lineTo(f(T[0]),m(T[1])):l.moveTo(f(T[0]),m(T[1]))),l.stroke()}),t&&v(t.curve,y=>f(y[0]),y=>m(y[1]),hs.ref,1.5,[6,5]);let g=y=>Ka(y).map((T,E)=>[y[E][0],T]).filter(T=>T[0]>=90);if(t&&v(g(t.curve),y=>f(y[0]),y=>p(y[1]),"rgba(127,196,232,.35)",1,[3,4]),e.length>1){v(e,x=>f(x[0]),x=>m(x[2]),hs.et,1.2);let y=g(e);y.length>1&&v(y,x=>f(x[0]),x=>p(x[1]),hs.ror,1.6);let T=l.createLinearGradient(0,h.t,0,c);T.addColorStop(0,"rgba(255,122,42,.28)"),T.addColorStop(1,"rgba(255,122,42,0)"),l.beginPath(),e.forEach((x,S)=>S?l.lineTo(f(x[0]),m(x[1])):l.moveTo(f(x[0]),m(x[1]))),l.lineTo(f(e.at(-1)[0]),m(60)),l.lineTo(f(e[0][0]),m(60)),l.fillStyle=T,l.fill(),v(e,x=>f(x[0]),x=>m(x[1]),hs.bt,2.6);let E=e.at(-1);l.fillStyle="#fff1e4",l.beginPath(),l.arc(f(E[0]),m(E[1]),4,0,7),l.fill()}if(l.restore(),i.forEach((y,T)=>{l.strokeStyle="rgba(245,232,215,.35)",l.setLineDash([2,3]),l.beginPath(),l.moveTo(f(y.s),h.t),l.lineTo(f(y.s),c-h.b),l.stroke(),l.setLineDash([]),l.fillStyle="#f6eee3",l.textAlign=f(y.s)>o*.7?"right":"left",l.fillText(`${y.label} ${Fn(y.s)}`,f(y.s)+(l.textAlign==="right"?-5:5),c-h.b-6-T%3*14)}),s!=null){let y=(s-h.l)/(o-h.l-h.r)*d,T=e.length>1&&y<=e.at(-1)[0]?e:t==null?void 0:t.curve;if(T&&y>=0&&y<=d){let E=T.reduce((F,R,L)=>Math.abs(R[0]-y)<Math.abs(T[F][0]-y)?L:F,0),x=T[E],S=`${Fn(x[0])}  ${Math.round(x[1])} °C  ${Ka(T)[E].toFixed(1)} °C/min${T===e?"":" (profil)"}`;l.strokeStyle="rgba(245,232,215,.6)",l.beginPath(),l.moveTo(f(x[0]),h.t),l.lineTo(f(x[0]),c-h.b),l.stroke();let D=l.measureText(S).width+16,A=Math.min(o-D-4,Math.max(4,f(x[0])-D/2));l.fillStyle="#f6eee3",l.fillRect(A,h.t,D,22),l.fillStyle="#1c0c02",l.textAlign="left",l.fillText(S,A+8,h.t+15)}}}var hs,p_=He(()=>{Rn();pt();hs={bt:"#ff7a2a",et:"#d8ab6c",ror:"#7fc4e8",ref:"rgba(246,238,227,.5)"}});function fs({curve:n,refCurve:e,marks:t,extra:i}){let s=en(null),[r,a]=H(null),o=en(null);return o.current=()=>s.current&&f_(s.current,{curve:n,ref:e,marks:t,hover:r,extra:i}),_t(()=>o.current()),_t(()=>{let c=new ResizeObserver(()=>o.current());return c.observe(s.current),()=>c.disconnect()},[]),_`<canvas class="chart" ref=${s} role="img" aria-label=${n.length>1?`Courbe de torréfaction, ${Math.round(n.at(-1)[1])} degrés à ${Fn(n.at(-1)[0])}`:"Profil de référence"}
    onPointerMove=${c=>a(c.clientX-c.currentTarget.getBoundingClientRect().left)} onPointerLeave=${()=>a(null)}></canvas>`}var Ps,fd,pd=He(()=>{bt();p_();pt();Ps=({items:n})=>_`<ul class="legend">${(n||[["Grain",hs.bt],["Air",hs.et],["Montée °C/min",hs.ror],["Profil de référence",hs.ref]]).map(([e,t])=>_`<li key=${e}><i style=${`background:${t}`}></i>${e}</li>`)}</ul>`,fd=n=>[{s:n.fcAt,label:"1er craquement"},{s:n.duration,label:"Vidage"}]});function pA({st:n,client:e}){let t=n.orders.filter(a=>a.clientId===e.id&&!["livree","annulee"].includes(a.status))[0],i=n.subscriptions.find(a=>a.clientId===e.id),s=me(n,(t==null?void 0:t.lines[0].coffeeId)||(i==null?void 0:i.coffeeId)||"huila"),r=n.profiles.find(a=>a.coffeeId===s.id);return _`<header class="c-head"><h1>Mes cafés</h1><p>${t?`Votre premier paquet arrive ${di(t.deliveryDate)}. Faites connaissance en l’attendant.`:"Votre premier paquet n’est pas encore parti."}</p></header>
    <article class="detail-pane">
      <header class="fiche-head"><div><h2>${s.name}</h2><p>${s.notes}</p></div><a class="btn sm" href=${"#/client/recettes/"+s.id}>Préparer</a></header>
      <div class="fiche-grid"><div class="stack"><p class="story">${s.story}</p>
        <dl class="facts"><div><dt>Producteur</dt><dd>${s.producer}</dd></div><div><dt>Ferme ou station</dt><dd>${s.farm}</dd></div><div><dt>Altitude</dt><dd>${s.altitude.toLocaleString("fr-FR")} m</dd></div><div><dt>Procédé</dt><dd>${s.process}</dd></div></dl><p class="muted">${s.processNote}</p></div>
        <div class="stack"><${us} values=${Xi(s.roast)} size="big" label="Arômes"/><${al} degree=${s.roast} label=${`Sortira vers ${Math.round(Si(s.roast))} °C`}/><p class="quote">${s.cup}<em>Nadia</em></p></div></div>
      <section><h3>La fournée que nous visons</h3><p class="muted">La courbe de référence de ce café. La vôtre s’affichera ici dès que le paquet sera parti.</p><div class="curve"><${fs} curve=${[]} refCurve=${r} marks=${[{s:r.fcAt,label:"1er craquement"},{s:r.duration,label:"Vidage"}]}/></div></section>
    </article>`}function m_({st:n,client:e,id:t}){var E;let i=fA(n,e.id),[s,r]=H(""),[a,o]=H(0),[c,l]=H(""),[u,h]=H(0),d=i.find(x=>x.coffee.id===t)||i[0];if(!d)return _`<${pA} st=${n} client=${e}/>`;let{coffee:f,times:m}=d,p=m[Math.min(a,m.length-1)],v=p.roast,g=v&&ir(n,v.greenLotId),b=n.journal.filter(x=>x.clientId===e.id&&x.coffeeId===f.id).sort((x,S)=>S.date.localeCompare(x.date)),M=n.profiles.find(x=>x.coffeeId===f.id),y=x=>{x.preventDefault(),ce(()=>{var S;return Ga(e.id,{coffeeId:f.id,rating:u,note:c,method:((S=e.prefs)==null?void 0:S.method)||"v60",orderId:p.order.id})},"Ajouté à votre journal.",{})&&(l(""),h(0))},T=i.filter(x=>nn(x.coffee.name+x.coffee.notes).includes(nn(s)));return _`<header class="c-head"><h1>Mes cafés</h1><p>${xt(i.length,"café")} reçus depuis ${oi(e.since)}. Chaque paquet garde sa ferme, son sac et sa fournée.</p></header>
    <div class="master">
      <aside class="list"><input type="search" placeholder="Origine ou saveur" aria-label="Chercher un café" value=${s} onInput=${x=>r(x.target.value)}/>
        <ul>${T.map(x=>{let S=Math.max(0,...n.journal.filter(D=>D.clientId===e.id&&D.coffeeId===x.coffee.id).map(D=>D.rating));return _`<li key=${x.coffee.id}><a href=${"#/client/mescafes/"+x.coffee.id} aria-current=${x.coffee.id===f.id?"true":null} onClick=${()=>o(0)}>
          <${Ct} coffee=${x.coffee} size=${26}/><span><strong>${x.coffee.short}</strong>${xt(x.times.length,"paquet")} · ${Be(x.times[0].order.deliveryDate)}</span>${S>0&&_`<${Is} value=${S}/>`}</a></li>`})}</ul></aside>
      <article class="detail-pane" key=${f.id}>
        <header class="fiche-head"><div><h2>${f.name}</h2><p>${f.notes}</p></div><a class="btn sm" href=${"#/client/recettes/"+f.id}>Préparer</a></header>
        <div class="fiche-grid">
          <div class="stack">
            <p class="story">${f.story}</p>
            <dl class="facts"><div><dt>Producteur</dt><dd>${f.producer}</dd></div><div><dt>Ferme ou station</dt><dd>${f.farm}</dd></div><div><dt>Région</dt><dd>${f.region}</dd></div><div><dt>Altitude</dt><dd>${f.altitude.toLocaleString("fr-FR")} m</dd></div><div><dt>Variété</dt><dd>${f.variety}</dd></div><div><dt>Procédé</dt><dd>${f.process}</dd></div><div><dt>Récolte</dt><dd>${f.harvest}</dd></div></dl>
            <p class="muted">${f.processNote}</p>
          </div>
          <div class="stack"><${us} values=${Xi(f.roast)} size="big" label="Arômes"/><${al} degree=${f.roast} label=${`Sorti vers ${Math.round(Si(f.roast))} °C`}/><p class="quote">${f.cup}<em>Nadia</em></p></div>
        </div>
        <section><div class="row between"><h3>La fournée de votre paquet</h3>
          <select class="mini" aria-label="Choisir le paquet" value=${String(a)} onChange=${x=>o(+x.target.value)}>${m.map((x,S)=>_`<option value=${String(S)}>Reçu le ${Be(x.order.deliveryDate)}</option>`)}</select></div>
          ${v?_`<p class="muted">Fournée ${v.code}, torréfiée le ${qe(v.date)} par ${(E=Cn.find(x=>x.id===v.by))==null?void 0:E.name}, ${v.dropTemp} °C au vidage. Sac ${g.ref}, reçu le ${qe(g.receivedAt)}.</p>
            <${Ps} items=${[["Grain","#ff7a2a"],["Air","#d8ab6c"],["Montée °C/min","#7fc4e8"],["Profil visé","rgba(246,238,227,.5)"]]}/>
            <div class="curve"><${fs} curve=${Or(n,v)} refCurve=${M} marks=${fd(v)}/></div>`:_`<p class="empty">Ce paquet venait de la réserve : sa courbe n’a pas été conservée.</p>`}</section>
        <section><h3>Vos notes</h3>
          <ul class="tastings">${b.map(x=>{var S;return _`<li key=${x.id}><${Is} value=${x.rating}/><span><strong>${(S=qn.find(D=>D.id===x.method))==null?void 0:S.name}, ${Bt(x.date)}</strong>${x.note||x.tags.join(", ")||"Sans commentaire"}</span><button class="link" onClick=${()=>ce(()=>cd(x.id),"Note supprimée.",{undoable:!0})}>Supprimer</button></li>`})}${!b.length&&_`<li class="empty">Pas encore de note sur ce café.</li>`}</ul>
          <form class="note-form" onSubmit=${y}><${Is} value=${u} onChange=${h}/><input value=${c} onInput=${x=>l(x.target.value)} placeholder="Ce que vous avez trouvé dans la tasse" aria-label="Votre note"/><button class="btn sm" type="submit">Noter</button></form></section>
      </article>
    </div>`}var fA,g_=He(()=>{bt();sn();lr();pd();pt();Rn();It();Vt();ii();fA=(n,e)=>{let t=new Map;for(let i of n.orders)if(!(i.clientId!==e||i.status!=="livree"))for(let s of i.lines){let r=t.get(s.coffeeId)||{coffee:me(n,s.coffeeId),times:[],grams:0},a=i.allocations.map(o=>bi(n,o.batchId)).find(o=>(o==null?void 0:o.coffeeId)===s.coffeeId);r.times.push({order:i,line:s,roast:a&&Ln(n,a.roastId)}),r.grams+=s.format*s.qty,t.set(s.coffeeId,r)}return[...t.values()].map(i=>({...i,times:i.times.sort((s,r)=>r.order.deliveryDate.localeCompare(s.order.deliveryDate))})).sort((i,s)=>s.times[0].order.deliveryDate.localeCompare(i.times[0].order.deliveryDate))}});function mA(){let[n,e]=H({on:!1,t:0}),t=en(0);return _t(()=>{if(!n.on)return;t.current=performance.now();let i=setInterval(()=>{let s=performance.now(),r=(s-t.current)/1e3;t.current=s,e(a=>({...a,t:a.t+r}))},200);return()=>clearInterval(i)},[n.on]),{t:n.t,on:n.on,toggle:()=>e(i=>({...i,on:!i.on})),reset:()=>e({on:!1,t:0}),jump:i=>e(s=>({...s,t:i})),stop:()=>e(i=>({...i,on:!1}))}}function gA({st:n,client:e}){let t=n.appointments.filter(s=>s.clientId===e.id&&s.kind==="atelier"&&s.date>=J()),i=Nr(n,{days:[6],times:[960],duration:90,by:"nadia",count:3});return _`<div class="workshop"><h3>Atelier filtre du samedi</h3><p class="muted">Une heure et demie à la brûlerie, avec votre moulin. Offert aux abonnés.</p>
    ${t.map(s=>_`<p key=${s.id}>Vous êtes inscrit le ${qe(s.date)} à ${Dt(s.at)}. <button class="link" onClick=${()=>ce(()=>ar(s.id),"Inscription annulée.",{undoable:!0})}>Me désinscrire</button></p>`)}
    <div class="seg wrap">${i.map(s=>_`<button key=${s.date} type="button" onClick=${()=>ce(()=>Wa({date:s.date,at:s.at,duration:90,kind:"atelier",name:"Atelier filtre du samedi",clientId:e.id,prep:"Venez avec votre moulin, on règle ensemble."}),`Inscrit le ${qe(s.date)}.`,{})}>${Ke(wt(s.date))}, ${Dt(s.at)}</button>`)}</div></div>`}function v_({st:n,client:e,id:t}){var F;let i=vt(n),s=me(n,t)||i[0],r=((F=e.prefs)==null?void 0:F.method)||"v60",[a,o]=H(qn.some(R=>R.id===r&&s.methods.includes(r))?r:s.methods[0]),c=qn.find(R=>R.id===a),[l,u]=H(1),[h,d]=H(0),f=mA();_t(()=>f.reset(),[a,l]);let m=Math.round(c.dose*(a==="froid"?1:l)*10)/10,p=Math.round(m*c.ratio*(1-h*.08)/5)*5,v=c.steps.reduce((R,L)=>R+L.s,0),g=0,b=0,M=c.steps.map(R=>(b+=R.w,{...R,from:g,to:g+=R.s,water:Math.round(p*b/5)*5})),y=M.findIndex(R=>f.t<R.to),T=y<0;_t(()=>{T&&f.on&&f.stop()},[T]);let E=v>3600,x=T?M.at(-1):M[y],S=T?0:Math.ceil(x.to-f.t),D=92,A=2*Math.PI*D;return _`<header class="c-head"><h1>Recettes</h1><p>Choisissez votre méthode : la dose suit, et le minuteur vous accompagne geste par geste.</p></header>
    <div class="methods" role="tablist" aria-label="Méthode">${qn.map(R=>_`<button key=${R.id} role="tab" aria-selected=${a===R.id} onClick=${()=>o(R.id)}><strong>${R.name}</strong><span>${s.methods.includes(R.id)?"Conseillé pour ce café":R.tool}</span></button>`)}</div>
    <div class="brew">
      <section class="stack">
        <label class="field"><span>Café</span><select value=${s.id} onChange=${R=>rt("#/client/recettes/"+R.target.value)}>${n.coffees.map(R=>_`<option value=${R.id}>${R.name}</option>`)}</select></label>
        ${a!=="froid"&&_`<label class="field"><span>${l} tasse${l>1?"s":""}</span><input type="range" min="1" max="6" value=${l} style=${`--p:${(l-1)/5*100}%`} onInput=${R=>u(+R.target.value)}/></label>`}
        <div class="field"><span>Force</span><div class="seg" role="group" aria-label="Force">${[[-1,"Douce"],[0,"Maison"],[1,"Serrée"]].map(([R,L])=>_`<button aria-pressed=${h===R} onClick=${()=>d(R)}>${L}</button>`)}</div></div>
        <dl class="measure"><div><dt>Café</dt><dd>${m}<small> g</small></dd></div><div><dt>Eau</dt><dd>${p}<small> g</small></dd></div><div><dt>Température</dt><dd>${c.temp}<small> °C</small></dd></div></dl>
        <div class="grind"><span>Mouture : ${c.grind.toLowerCase()}</span><div aria-label=${`Cran ${c.click} sur 10`} role="img">${Array.from({length:10},(R,L)=>_`<i class=${L+1===c.click?"on":""} style=${`--d:${4+L*1.3}px`}></i>`)}</div></div>
        <p class="quote">${s.cup}<em>Nadia</em></p>
        <${gA} st=${n} client=${e}/>
      </section>
      <section class="timer">
        <div class="dial">
          <svg viewBox="-110 -110 220 220" aria-hidden="true"><circle r=${D} class="track"/><circle r=${D} class="run" stroke-dasharray=${A} stroke-dashoffset=${A*(1-Math.min(1,f.t/v))} transform="rotate(-90)"/></svg>
          <div aria-live="polite"><output>${T?"Prêt":E&&x.s>3600?Math.ceil(S/3600)+" h":Fn(S)}</output><span>${T?"Bonne tasse":`Étape ${y+1} sur ${M.length}`}</span></div>
        </div>
        <p class="now">${T?"Servez, et notez-le dans votre journal.":x.t}${!T&&x.water>0&&x.w>0&&_` <b>Jusqu’à ${x.water} g sur la balance.</b>`}</p>
        <div class="row"><button class="btn" onClick=${()=>T?f.reset():f.toggle()}>${T?"Recommencer":f.on?"Pause":f.t?"Reprendre":"Démarrer"}</button>
          <button class="btn ghost" disabled=${T} onClick=${()=>f.jump(x.to)}>Étape suivante</button><button class="btn ghost" onClick=${f.reset}>Remettre à zéro</button></div>
        <ol class="recipe-steps">${M.map((R,L)=>_`<li key=${L} class=${T||L<y?"done":L===y?"on":""}><time>${R.s>=3600?Math.round(R.s/3600)+" h":Fn(R.from)}</time><span>${R.t}</span><em>${R.w>0?`${R.water} g`:""}</em></li>`)}</ol>
      </section>
    </div>`}var __=He(()=>{bt();sn();ii();pt();It();Vt()});function vA({chosen:n,onToggle:e}){let t=Dd.reduce((r,[,a])=>r+a.length,0),i=Math.PI*2/t,s=-Math.PI/2;return _`<svg class="wheel" viewBox="-200 -200 400 400" role="group" aria-label="Roue des saveurs">
    ${Dd.map(([r,a],o)=>{let c=s,l=a.map((h,d)=>{let f=c+d*i,m=f+i-.012,p=(f+m)/2,v=n.includes(h),g=Math.cos(p)<0;return _`<g key=${h} class=${"leaf"+(v?" on":"")} role="checkbox" aria-checked=${v} aria-label=${h} tabindex="0" onClick=${()=>e(h)} onKeyDown=${b=>(b.key===" "||b.key==="Enter")&&(b.preventDefault(),e(h))}>
        <path d=${x_(78,192,f,m)} style=${`fill:${y_[o]}`}/><text transform=${`rotate(${p*180/Math.PI+(g?180:0)}) translate(${g?-134:134},0)`} text-anchor="middle" y="3.5">${h}</text></g>`});s+=a.length*i;let u=c+a.length*i/2;return _`<g key=${r}>${l}<path class="core" d=${x_(28,76,c,s-.012)} style=${`fill:${y_[o]}`}/>${a.length>1&&_`<text class="fam" transform=${`rotate(${u*180/Math.PI+(Math.cos(u)<0?180:0)}) translate(${Math.cos(u)<0?-52:52},0)`} text-anchor="middle" y="3">${r.split(" ")[0]}</text>`}</g>`})}
  </svg>`}function b_({st:n,client:e}){var M;let[t,i]=H({coffeeId:"",method:((M=e.prefs)==null?void 0:M.method)||"v60",rating:0,tags:[],note:""}),[s,r]=H(null),[a,o]=H(!1),c=n.journal.filter(y=>y.clientId===e.id).sort((y,T)=>T.date.localeCompare(y.date)),l=hv(n,e.id),u=c.filter(y=>y.rating>=4).map(y=>Of(me(n,y.coffeeId))),h=u.length?[u.reduce((y,T)=>y+T[0],0)/u.length,u.reduce((y,T)=>y+T[1],0)/u.length]:null,d=wf(n,e.id),f=Object.entries(d).filter(y=>y[1]>0).sort((y,T)=>T[1]-y[1]).slice(0,3).map(y=>y[0]),m=s?me(n,s):l[0].coffee,p=l.find(y=>y.coffee.id===m.id),v=n.subscriptions.find(y=>y.clientId===e.id),g=y=>i({...t,tags:t.tags.includes(y)?t.tags.filter(T=>T!==y):[...t.tags,y]}),b=y=>{y.preventDefault(),ce(()=>Ga(e.id,t),"Dégustation ajoutée. La carte se met à jour.",{})&&i({...t,coffeeId:"",rating:0,tags:[],note:""})};return _`<header class="c-head"><h1>Dégustation</h1><p>${f.length?_`Vous revenez souvent vers : <strong>${f.join(", ")}</strong>.`:"Notez vos premières tasses : la carte apprendra votre goût."}</p></header>
    <div class="c-split wide">
      <section><h2>Carte des saveurs</h2>
        <${c_} coffees=${vt(n)} you=${h} marked=${l.slice(0,2).map(y=>y.coffee.id)} picked=${m.id} onPick=${r}/>
        <div class="suggest"><${Ct} coffee=${m} size=${34}/><div><strong>${m.name}</strong><span>${p!=null&&p.shared.length?`On y retrouve ${p.shared.join(", ")}, que vous aimez.`:`${Ke(m.notes)}.`}${p!=null&&p.isNew?" Vous ne l’avez pas encore noté.":""}</span></div>
          ${v?_`<button class="btn sm" onClick=${()=>ce(()=>il(v.id,v.nextDate,m.id),`${m.short} au prochain envoi.`,{undoable:!0})}>Au prochain envoi</button>`:_`<a class="btn sm" href="#/cafes">Le commander</a>`}</div>
      </section>
      <section><h2>Noter une tasse</h2>
        <form class="stack" onSubmit=${b}>
          <div class="two"><${Z} label="Café"><select value=${t.coffeeId} onChange=${y=>i({...t,coffeeId:y.target.value})}><option value="">Choisir…</option>${n.coffees.map(y=>_`<option value=${y.id}>${y.short}</option>`)}</select></${Z}>
          <${Z} label="Méthode"><select value=${t.method} onChange=${y=>i({...t,method:y.target.value})}>${qn.map(y=>_`<option value=${y.id}>${y.name}</option>`)}</select></${Z}></div>
          <${vA} chosen=${t.tags} onToggle=${g}/>
          <p class="chosen" aria-live="polite">${t.tags.length?t.tags.join(", "):"Touchez les saveurs que vous reconnaissez."}</p>
          <div class="row"><${Is} value=${t.rating} onChange=${y=>i({...t,rating:y})}/></div>
          <input value=${t.note} onInput=${y=>i({...t,note:y.target.value})} placeholder="Un mot sur la tasse" aria-label="Commentaire"/>
          <button class="btn" type="submit">Ajouter au journal</button>
        </form>
      </section>
    </div>
    <section><h2>Journal</h2>
      <ul class="journal">${c.slice(0,a?void 0:6).map(y=>{var E;let T=me(n,y.coffeeId);return _`<li key=${y.id}><${Ct} coffee=${T} size=${26}/><div><strong>${T.short}</strong><span>${(E=qn.find(x=>x.id===y.method))==null?void 0:E.name}, ${Bt(y.date)}</span></div><${Is} value=${y.rating}/><p>${y.note}${y.tags.length?_`<em>${y.tags.join(", ")}</em>`:""}</p><button class="link" onClick=${()=>ce(()=>cd(y.id),"Entrée supprimée.",{undoable:!0})}>Supprimer</button></li>`})}
        ${!c.length&&_`<li class="empty">Le journal est vide.</li>`}</ul>
      ${c.length>6&&_`<button class="link more" onClick=${()=>o(!a)}>${a?"Réduire":`Voir les ${c.length} dégustations`}</button>`}
    </section>`}var y_,x_,M_=He(()=>{bt();sn();lr();ii();pt();Rn();It();Vt();y_=["#d9542f","#c9698a","#e59b2d","#8a4a26","#b98a4a","#a8682c"],x_=(n,e,t,i)=>{let s=(a,o)=>`${(Math.cos(o)*a).toFixed(1)},${(Math.sin(o)*a).toFixed(1)}`,r=i-t>Math.PI?1:0;return`M${s(e,t)} A${e},${e} 0 ${r} 1 ${s(e,i)} L${s(n,i)} A${n},${n} 0 ${r} 0 ${s(n,t)}Z`}});function dl({st:n,f:e}){let t=Ie(n,e.clientId),i=Ci(n,e.orderId),s=Ur(n,e),r=lt(n,e);return _`<article class="paper">
    <${qa} title="Facture" number=${e.number} to=${t}/>
    <p>Émise le ${qe(e.date)}${i?`, commande ${i.number} du ${Be(i.date)}`:""}. ${e.mode==="ht"?`À régler avant le ${qe(e.dueDate)}.`:"Payable à la commande."}${e.cancelled?" Facture annulée.":""}</p>
    <${S_} st=${n} lines=${e.lines} shipping=${e.shipping} ht=${e.mode==="ht"}/>
    <${Bf} t=${e} extra=${_`${s.map(a=>_`<div><dt>Avoir ${a.number}</dt><dd>− ${ie(a.ttc)}</dd></div>`)}${e.payments.map(a=>_`<div><dt>${a.amount<0?"Remboursé":"Réglé"} le ${Be(a.date)}, ${a.method}</dt><dd>${a.amount<0?"+ ":"− "}${ie(Math.abs(a.amount))}</dd></div>`)}<div class="big due"><dt>Reste à payer</dt><dd>${ie(r)}</dd></div>`}/>
    <footer>TVA acquittée sur les débits. Pas d’escompte pour paiement anticipé. Document de démonstration, sans valeur comptable.</footer>
  </article>`}function _A({st:n,a:e}){let t=n.invoices.find(i=>i.id===e.invoiceId);return _`<article class="paper"><${qa} title="Avoir" number=${e.number} to=${Ie(n,e.clientId)}/>
    <p>Établi le ${qe(e.date)} sur la facture ${t.number} du ${qe(t.date)}.</p>
    <table class="p-table"><tbody><tr><td><strong>Motif</strong><span>${e.reason}</span></td><td class="num">${ie(e.ttc)}</td></tr></tbody></table>
    <${Bf} t=${e}/><footer>Document de démonstration, sans valeur comptable.</footer></article>`}function zf({st:n,q:e}){let t=cs(e),i=Ie(n,e.clientId)||(()=>{let s=n.requests.find(r=>r.id===e.requestId);return{name:s.name,contact:s.contact,email:s.email,type:"pro",address:""}})();return _`<article class="paper"><${qa} title="Devis" number=${e.number} to=${i}/>
    <p>Établi le ${qe(e.date)}, valable jusqu’au ${qe(e.validUntil)}. Prix par livraison.</p>
    <${S_} st=${n} lines=${e.lines} shipping=${0} ht/><${Bf} t=${t}/>
    ${e.note&&_`<p class="p-note">${e.note}</p>`}
    <div class="p-sign"><div><span>La brûlerie</span><em>Nadia Marsac</em></div><div><span>${e.status==="accepte"?"Bon pour accord":"Signature du client"}</span><em>${e.status==="accepte"?i.contact:""}</em></div></div></article>`}function yA({st:n,o:e}){var i,s;let t=Ie(n,e.clientId);return _`<article class="paper"><${qa} title="Bon de livraison" number=${e.number} to=${t}/>
    <p>Livraison prévue le ${qe(e.deliveryDate)}. ${((i=t.pro)==null?void 0:i.hours)||((s=t.prefs)==null?void 0:s.note)||""}</p>
    <table class="p-table"><thead><tr><th>Café</th><th>Lot et torréfaction</th><th class="num">Qté</th></tr></thead><tbody>${e.lines.map(r=>{let a=e.allocations.map(o=>bi(n,o.batchId)).filter(o=>o&&o.coffeeId===r.coffeeId).map(o=>Ln(n,o.roastId)).filter(Boolean);return _`<tr><td><strong>${me(n,r.coffeeId).name}</strong><span>${r.grind}</span></td><td>${a.length?a.map(o=>`${o.code} du ${Be(o.date)}`).join(", "):"Affecté à la préparation"}</td><td class="num">${r.qty} × ${ye(r.format)}</td></tr>`})}</tbody></table>
    <div class="p-sign"><div><span>Livré par</span><em></em></div><div><span>Reçu par</span><em></em></div></div></article>`}function xA({st:n,lot:e}){var s;let t=me(n,e.coffeeId),i=e.cupping;return _`<article class="paper"><${qa} title="Fiche de dégustation" number=${"Lot "+e.ref}/>
    <p><strong>${t.name}</strong>. ${t.farm}, ${t.producer}. ${t.variety}, ${t.altitude} m, récolte ${e.harvest}. ${t.process}.</p>
    <table class="p-table"><tbody>
      <tr><td>Humidité</td><td class="num">${e.moisture?Jt(e.moisture)+" %":"non mesurée"}</td></tr>
      <tr><td>Densité</td><td class="num">${e.density?e.density+" g/L":"non mesurée"}</td></tr>
      <tr><td>Calibre</td><td class="num">${e.screen||"non mesuré"}</td></tr>
      <tr><td>Défauts sur 300 g</td><td class="num">${e.defects??"non comptés"}</td></tr></tbody></table>
    ${i?_`<div class="p-cup"><${us} axes=${pr} values=${i.scores} max=${10}/><table class="p-table"><tbody>${pr.map((r,a)=>_`<tr><td>${r}</td><td class="num">${Jt(i.scores[a])}</td></tr>`)}<tr><td><strong>Moyenne</strong></td><td class="num"><strong>${Jt(i.scores.reduce((r,a)=>r+a,0)/6)}</strong></td></tr></tbody></table></div>
    <p class="p-note">${i.notes}</p><footer>Dégusté le ${qe(i.date)} par ${(s=Cn.find(r=>r.id===i.by))==null?void 0:s.name}. Notes internes de la brûlerie.</footer>`:_`<p class="p-note">Ce sac n’a pas encore été dégusté.</p>`}</article>`}function bA({st:n,client:e}){let t=n.equipment.filter(i=>i.clientId===e.id);return _`<article class="paper"><${qa} title="Convention de prêt" number=${"PR-"+e.id.toUpperCase()} to=${e}/>
    <p>La Brûlerie Marsac confie à ${e.name} le matériel ci-dessous, pour la préparation de ses cafés.</p>
    <table class="p-table"><thead><tr><th>Matériel</th><th>Depuis</th><th class="num">Valeur</th></tr></thead><tbody>${t.map(i=>_`<tr><td><strong>${i.label}</strong><span>N° ${i.serial}</span></td><td>${Be(i.since)}</td><td class="num">${ie(i.value)}</td></tr>`)}</tbody></table>
    <ul class="p-list"><li>L’entretien et le changement des meules sont assurés par la brûlerie.</li><li>Le détartrage quotidien et le nettoyage restent à la charge du client.</li><li>Le matériel est restitué en état à la fin de l’approvisionnement.</li></ul>
    <div class="p-sign"><div><span>La brûlerie</span><em>Nadia Marsac</em></div><div><span>Le client</span><em>${e.contact}</em></div></div></article>`}function MA({st:n,orders:e}){let t=e.flatMap(i=>i.lines.flatMap(s=>Array.from({length:s.qty},()=>({o:i,l:s}))));return _`<article class="paper labels">${t.map(({o:i,l:s},r)=>{let a=me(n,s.coffeeId),o=i.allocations.map(l=>bi(n,l.batchId)).find(l=>l&&l.coffeeId===s.coffeeId),c=o&&Ln(n,o.roastId);return _`<div class="label" key=${r}><strong>${a.short}</strong><span>${a.notes}</span><b>${ye(s.format)} · ${s.grind.toLowerCase()}</b><span>${c?`Torréfié le ${Be(c.date)} à ${Math.round(c.dropTemp)} °C · ${c.code}`:`Torréfié à ${Math.round(Si(a.roast))} °C`}</span><em>${Ie(n,i.clientId).name} · ${i.number}</em></div>`})}</article>`}function un({st:n,doc:e,onClose:t,children:i}){let s,r;if(e.kind==="facture"){let a=n.invoices.find(o=>o.id===e.id);s="Facture "+a.number,r=_`<${dl} st=${n} f=${a}/>`}else if(e.kind==="avoir"){let a=n.credits.find(o=>o.id===e.id);s="Avoir "+a.number,r=_`<${_A} st=${n} a=${a}/>`}else if(e.kind==="devis"){let a=n.quotes.find(o=>o.id===e.id);s="Devis "+a.number,r=_`<${zf} st=${n} q=${a}/>`}else if(e.kind==="bon"){let a=Ci(n,e.id);s="Bon de livraison "+a.number,r=_`<${yA} st=${n} o=${a}/>`}else if(e.kind==="lot"){let a=ir(n,e.id);s="Fiche du lot "+a.ref,r=_`<${xA} st=${n} lot=${a}/>`}else if(e.kind==="pret"){let a=Ie(n,e.id);s="Prêt de matériel",r=_`<${bA} st=${n} client=${a}/>`}else if(e.kind==="etiquettes"){let a=e.ids.map(o=>Ci(n,o));s="Étiquettes",r=_`<${MA} st=${n} orders=${a}/>`}return _`<${ct} title=${s} onClose=${t} wide>${r}<div class="row end noprint">${i}<button class="btn ghost" onClick=${()=>window.print()}>Imprimer</button></div></${ct}>`}var qa,S_,Bf,Ii=He(()=>{bt();lr();pt();It();ii();Rn();qa=({title:n,number:e,to:t})=>_`<header class="p-head">
  <div><strong class="p-brand">Brûlerie Marsac</strong><span>17 rue des Trois-Tonneliers, 75011 Paris<br/>01 99 00 42 80 · bonjour@brulerie-marsac.example</span></div>
  <div class="p-title"><h3>${n}</h3><span>${e}</span></div>
  ${t&&_`<address><strong>${t.name}</strong><br/>${t.type==="pro"?_`${t.contact}<br/>`:""}${t.address||"Retrait à la brûlerie"}<br/>${t.address?`${t.zip} ${t.city}`:""}<br/>${t.email}</address>`}
</header>`,S_=({st:n,lines:e,shipping:t,ht:i})=>_`<table class="p-table"><thead><tr><th>Désignation</th><th class="num">Qté</th><th class="num">${i?"Prix HT":"Prix TTC"}</th><th class="num">Montant</th></tr></thead>
  <tbody>${e.map(s=>{let r=me(n,s.coffeeId);return _`<tr><td><strong>${r.name}</strong><span>${ye(s.format)}${s.grind?", "+s.grind.toLowerCase():""} · ${r.process}, ${r.altitude} m</span></td><td class="num">${s.qty}</td><td class="num">${ie(s.unit)}</td><td class="num">${ie(s.unit*s.qty)}</td></tr>`})}
  ${t>0&&_`<tr><td>Port</td><td class="num">1</td><td class="num">${ie(t)}</td><td class="num">${ie(t)}</td></tr>`}</tbody></table>`,Bf=({t:n,extra:e})=>_`<dl class="p-sum"><div><dt>Total HT</dt><dd>${ie(n.ht)}</dd></div><div><dt>TVA 5,5 %</dt><dd>${ie(n.tva)}</dd></div><div class="big"><dt>Total TTC</dt><dd>${ie(n.ttc)}</dd></div>${e}</dl>`});function Vf({st:n,client:e,id:t}){var f,m;let i=n.orders.filter(p=>p.clientId===e.id).sort((p,v)=>v.date.localeCompare(p.date)||v.number.localeCompare(p.number)),[s,r]=H(12),[a,o]=H(null),[c,l]=H(null);if(!i.length)return _`<header class="c-head"><h1>Commandes</h1></header><p class="empty">Aucune commande pour le moment. <a href="#/cafes">Voir la carte</a></p>`;let u=i.find(p=>p.id===t)||i.find(p=>!["livree","annulee"].includes(p.status))||i[0],h=n.invoices.find(p=>p.id===u.invoiceId),d=p=>{p.preventDefault(),ce(()=>Uv(u.id,a),"Message envoyé : Lou vous répond dans la journée.")&&o(null)};return _`<header class="c-head"><h1>Commandes</h1><p>${xt(i.length,"commande")} depuis ${oi(e.since)}.</p></header>
    <div class="master">
      <aside class="list"><ul>${i.slice(0,s).map(p=>_`<li key=${p.id}><a href=${"#/client/commandes/"+p.id} aria-current=${p.id===u.id?"true":null} onClick=${()=>o(null)}>
        <${Ct} coffee=${me(n,p.lines[0].coffeeId)} size=${22}/><span><strong>${Ke(wt(p.deliveryDate))}</strong>${p.number}, ${p.lines.map(v=>me(n,v.coffeeId).short).join(" et ")}</span><em>${p.status==="livree"?ie($i(n,p)):_`<${on} s=${p.status}/>`}</em></a></li>`)}</ul>
        ${i.length>s&&_`<button class="link more" onClick=${()=>r(s+24)}>Voir les précédentes</button>`}</aside>
      <article class="detail-pane" key=${u.id}>
        <header class="fiche-head"><div><h2>Commande ${u.number}</h2><p><${on} s=${u.status}/> ${nl[u.channel]}, ${Gu(u.mode)}</p></div><strong class="big-money">${ie($i(n,u))}</strong></header>
        ${u.status==="annulee"?_`<p class="muted">${u.note||"Commande annulée."}</p>`:_`<ol class="steps">${cl(n,u).map(([p,v,g])=>_`<li key=${p} class=${g?"done":""}><strong>${p}</strong><span>${v}</span></li>`)}</ol>`}
        <table class="tbl"><thead><tr><th>Café</th><th>Fournée</th><th class="num">Qté</th><th class="num">Montant</th></tr></thead><tbody>${u.lines.map(p=>{let v=u.allocations.map(b=>bi(n,b.batchId)).find(b=>(b==null?void 0:b.coffeeId)===p.coffeeId),g=v&&Ln(n,v.roastId);return _`<tr><td><a href=${"#/client/mescafes/"+p.coffeeId}>${kr(n,p)}</a></td><td>${g?`${g.code}, ${Be(g.date)}`:"à torréfier"}</td><td class="num">${p.qty}</td><td class="num">${ie(p.unit*p.qty)}</td></tr>`})}
          ${u.shipping>0&&_`<tr><td>Port</td><td></td><td></td><td class="num">${ie(u.shipping)}</td></tr>`}</tbody></table>
        <div class="row">
          <button class="btn sm" onClick=${()=>ce(()=>Fv(u.id),"Ajouté au panier.")&&rt("#/cafes")}>Commander à nouveau</button>
          <button class="btn sm ghost" onClick=${()=>l({kind:"bon",id:u.id})}>Bon de livraison</button>
          ${h&&_`<button class="btn sm ghost" onClick=${()=>l({kind:"facture",id:h.id})}>Facture</button>`}
          <button class="link" onClick=${()=>o(a==null?"":null)}>Signaler un problème</button>
        </div>
        <div class="fiche-grid parcel">
          <section><h3>Dans ce paquet</h3>${[...new Set(u.lines.map(p=>p.coffeeId))].map(p=>{let v=me(n,p),g=u.allocations.map(M=>bi(n,M.batchId)).find(M=>(M==null?void 0:M.coffeeId)===p),b=g&&Ln(n,g.roastId);return _`<div key=${p} class="parcel-coffee">
            <${$s} degree=${v.roast} count=${22} size=${.17} seed=${v.price250}/><div><strong>${v.name}</strong><p>${v.notes}. ${v.blurb}</p><p class="muted">${b?`Torréfié le ${qe(b.date)} à ${b.dropTemp} °C. Au mieux du ${Be(Ee(b.date,5))} au ${Be(Ee(b.date,30))}`:"Sera torréfié avant le départ."}</p><a class="link" href=${"#/client/recettes/"+p}>Comment le préparer</a></div></div>`})}</section>
          <section><h3>${u.mode==="retrait"?"Retrait":"Livraison"}</h3><dl class="facts"><div><dt>Date</dt><dd>${Ke(wt(u.deliveryDate))}</dd></div><div><dt>Où</dt><dd>${u.mode==="retrait"?"17 rue des Trois-Tonneliers":`${e.address}, ${e.zip}`}</dd></div><div><dt>Par</dt><dd>${u.mode==="velo"?"Yanis, à vélo":u.mode==="colis"?"Transporteur":"Au comptoir, 9 h à 19 h"}</dd></div><div><dt>Consigne</dt><dd>${((f=e.pro)==null?void 0:f.hours)||((m=e.prefs)==null?void 0:m.note)||"Aucune"}</dd></div></dl><a class="link" href="#/client/profil">Modifier l’adresse ou la consigne</a></section>
        </div>
        ${a!=null&&_`<form class="stack" onSubmit=${d}><${Z} label="Que s’est-il passé ?"><textarea rows="3" value=${a} onInput=${p=>o(p.target.value)} placeholder="Paquet abîmé, mouture, café manquant…"></textarea></${Z}><div class="row"><button class="btn sm" type="submit">Envoyer à la brûlerie</button></div></form>`}
      </article>
    </div>
    ${c&&_`<${un} st=${n} doc=${c} onClose=${()=>l(null)}/>`}`}function Hf({st:n,client:e}){var b;let t=n.invoices.filter(M=>M.clientId===e.id&&!M.cancelled).sort((M,y)=>y.date.localeCompare(M.date)||y.number.localeCompare(M.number)),[i,s]=H(null),[r,a]=H(null),[o,c]=H(3),l=t.filter(M=>lt(n,M)>0),u=l.reduce((M,y)=>M+lt(n,y),0),h=n.credits.filter(M=>M.clientId===e.id),d=n.subscriptions.find(M=>M.clientId===e.id&&!M.paused),f=d?ls(d,4).map(M=>({date:M,label:`Abonnement, ${me(n,Bn(n,d,M)).short}`,amount:ei(n,d,M).total})):((b=e.pro)==null?void 0:b.status)==="actif"?(()=>{let M=e.pro.standing.map(T=>({unit:me(n,T.coffeeId).pro,qty:T.kg})),y=Qn(M,0,"ht").ttc;return[0,1,2,3].map(T=>({date:An(SA(e.pro.day,T*e.pro.every)),label:"Facture de la commande régulière",amount:y}))})():[],m=[...new Set(t.map(M=>M.date.slice(0,7)))],p=n.invoices.find(M=>M.id===i)||l.at(-1)||t[0],v=M=>ce(()=>ad(M.id,"carte"),`${M.number} réglée (paiement simulé).`,{undoable:!0}),g=()=>wn("mes-factures-marsac.csv",[["Facture","Date","HT","TVA","TTC","Reste dû"],...t.map(M=>[M.number,M.date,Zt(M.ht),Zt(M.tva),Zt(M.ttc),Zt(lt(n,M))])]);return p?_`<header class="c-head"><h1>Règlements</h1><p>${u>0?_`<strong>${ie(u)}</strong> à régler sur ${xt(l.length,"facture")}.`:"Tout est réglé, merci."} ${e.pro?`Paiement à ${e.pro.delay} jours.`:d?"Les envois d’abonnement sont prélevés la veille du départ.":""}</p></header>
    <div class="master wide-list">
      <aside class="list">
        ${l.length>0&&_`<section class="due-box"><h3>À payer</h3><ul>${l.map(M=>_`<li key=${M.id}><button onClick=${()=>s(M.id)}>${M.number}<span class=${zn(n,M)?"late":""}>${zn(n,M)?"échue le ":"avant le "}${Be(M.dueDate)}</span></button><em>${ie(lt(n,M))}</em><button class="btn sm" onClick=${()=>v(M)}>Payer (simulé)</button></li>`)}</ul></section>`}
        ${f.length>0&&_`<section><h3>Échéancier à venir</h3><ul class="forecast">${f.map(M=>_`<li key=${M.date}><time>${Ke(wt(M.date))}</time><span>${M.label}</span><em>${ie(M.amount)}</em></li>`)}</ul></section>`}
        <section><div class="row between"><h3>Historique</h3><button class="link" onClick=${g}>Exporter en CSV</button></div>
          ${m.slice(0,o).map(M=>_`<div key=${M}><h4>${Ke(oi(M+"-15"))}<em>${ie(t.filter(y=>y.date.startsWith(M)).reduce((y,T)=>y+T.ttc,0))}</em></h4>
            <ul class="inv">${t.filter(y=>y.date.startsWith(M)).map(y=>_`<li key=${y.id}><button aria-current=${y.id===p.id?"true":null} onClick=${()=>{s(y.id),innerWidth<1100&&a({kind:"facture",id:y.id})}}><strong>${y.number}</strong><span>${Be(y.date)}</span><${on} s=${sr(n,y)}/><em>${ie(y.ttc)}</em></button></li>`)}
              ${h.filter(y=>y.date.startsWith(M)).map(y=>_`<li key=${y.id}><button onClick=${()=>a({kind:"avoir",id:y.id})}><strong>${y.number}</strong><span>${Be(y.date)}</span><span>Avoir</span><em>− ${ie(y.ttc)}</em></button></li>`)}</ul></div>`)}
          ${m.length>o&&_`<button class="link more" onClick=${()=>c(o+6)}>Voir les mois précédents</button>`}</section>
      </aside>
      <article class="detail-pane preview"><${dl} st=${n} f=${p}/><div class="row">${lt(n,p)>0&&_`<button class="btn" onClick=${()=>v(p)}>Payer ${ie(lt(n,p))} (simulé)</button>`}<button class="btn ghost" onClick=${()=>a({kind:"facture",id:p.id})}>Ouvrir et imprimer</button></div></article>
    </div>
    ${r&&_`<${un} st=${n} doc=${r} onClose=${()=>a(null)}/>`}`:_`<header class="c-head"><h1>Règlements</h1></header><p class="empty">Pas encore de facture.</p>`}var SA,T_=He(()=>{bt();sn();Ii();pt();hd();It();Vt();SA=(n,e)=>{let t=new Date;for(t.setHours(12),t.setDate(t.getDate()+1);t.getDay()!==n;)t.setDate(t.getDate()+1);return t.setDate(t.getDate()+e*7),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}});function fl({st:n,threads:e,as:t,id:i,base:s,clientId:r}){let[a,o]=H(""),[c,l]=H(!1),[u,h]=H({subject:"",text:"",clientId:r||""}),[d,f]=H(""),[m,p]=H(""),[v,g]=H(""),[b,M]=H(null),y=en(null),T=t==="client"?"marsac":"client",E=[...e].sort((N,V)=>(hl(V).date+hl(V).time).localeCompare(hl(N).date+hl(N).time)),x=E.filter(N=>nn(N.subject+" "+Ie(n,N.clientId).name+" "+N.messages.map(V=>V.text).join(" ")).includes(nn(d))),S=e.find(N=>N.id===i)||(innerWidth>860?E[0]:null),D=S==null?void 0:S.messages.some(N=>N.from===T&&!N.readAt);_t(()=>{D&&Dv(S.id,T)},[S==null?void 0:S.id,D]),_t(()=>{y.current&&(y.current.scrollTop=y.current.scrollHeight)},[S==null?void 0:S.id,S==null?void 0:S.messages.length]);let A=S?[...n.invoices.filter(N=>N.clientId===S.clientId&&!N.cancelled).slice(-5).reverse().map(N=>["facture",N.id,"Facture "+N.number]),...n.quotes.filter(N=>N.clientId===S.clientId&&N.status!=="brouillon").map(N=>["devis",N.id,"Devis "+N.number])]:[],F=N=>{N.preventDefault();let V=A.find(U=>U[1]===v);ce(()=>Lf(S.clientId,S.subject,t,a,V?{kind:V[0],id:V[1]}:null))&&(o(""),p(""),g(""))},R=N=>{N.preventDefault();let V=ce(()=>Lf(u.clientId,u.subject,t,u.text));V&&(l(!1),h({subject:"",text:"",clientId:r||""}),rt(s+V))},L=N=>{var Q,pe;p(N);let V=n.templates.find(fe=>fe.id===N);if(!V)return;let U=Ie(n,S.clientId),B=n.invoices.find(fe=>fe.clientId===U.id&&lt(n,fe)>0),j=n.subscriptions.find(fe=>fe.clientId===U.id),k={prenom:U.contact.split(" ")[0],numero:(B==null?void 0:B.number)||"…",montant:B?(lt(n,B)/100).toFixed(2).replace(".",",")+" €":"…",echeance:B?Be(B.dueDate):"…",cafe:me(n,(j==null?void 0:j.coffeeId)||((pe=(Q=U.pro)==null?void 0:Q.standing[0])==null?void 0:pe.coffeeId)||"huila").short};o(V.text.replace(/\{(\w+)\}/g,(fe,$e)=>k[$e]??fe))};return _`<div class=${"inbox"+(i?" open":"")}>
    <aside class="list">
      <div class="row"><input type="search" placeholder="Chercher un sujet" aria-label="Chercher dans les messages" value=${d} onInput=${N=>f(N.target.value)}/><button class="btn sm" onClick=${()=>l(!c)}>Nouveau</button></div>
      ${c&&_`<form class="stack new-thread" onSubmit=${R}>
        ${!r&&_`<select aria-label="Destinataire" value=${u.clientId} onChange=${N=>h({...u,clientId:N.target.value})}><option value="">Destinataire…</option>${[...n.clients].sort((N,V)=>N.name.localeCompare(V.name,"fr")).map(N=>_`<option value=${N.id}>${N.name}</option>`)}</select>`}
        <input aria-label="Sujet" placeholder="Sujet" value=${u.subject} onInput=${N=>h({...u,subject:N.target.value})}/>
        <textarea aria-label="Message" rows="3" placeholder="Votre message" value=${u.text} onInput=${N=>h({...u,text:N.target.value})}></textarea>
        <button class="btn sm" type="submit">Envoyer</button></form>`}
      <ul>${x.map(N=>{let V=hl(N),U=N.messages.filter(j=>j.from===T&&!j.readAt).length,B=Ie(n,N.clientId);return _`<li key=${N.id}><a href=${s+N.id} aria-current=${(S==null?void 0:S.id)===N.id?"true":null} class=${U?"unread":""}>
        <${Vn} name=${t==="client"?Ht(V.by||"lou"):B.name} team=${t==="client"?V.by||"lou":null} size=${36}/><span><strong>${t==="client"?N.subject:B.name}</strong>${t==="client"?V.text:N.subject}</span><em>${Ke(Bt(V.date))}${U>0&&_`<b>${U}</b>`}</em></a></li>`})}
        ${!x.length&&_`<li class="empty">Aucun échange.</li>`}</ul>
    </aside>
    ${S?_`<article class="detail-pane convo">
      <header class="fiche-head"><a class="btn sm ghost back" href=${s.replace(/\/$/,"")}>Retour</a><div><h2>${S.subject}</h2><p>${t==="client"?xt(S.messages.length,"message"):_`<a href=${"#/gestion/clients/"+S.clientId}>${Ie(n,S.clientId).name}</a>`} <${on} s=${S.status}/></p></div>
        <button class="btn sm ghost" onClick=${()=>ce(()=>Lv(S.id,S.status!=="clos"),S.status==="clos"?"Sujet rouvert.":"Sujet marqué comme réglé.",{undoable:!0})}>${S.status==="clos"?"Rouvrir":"C’est réglé"}</button></header>
      <ul class="bubbles" ref=${y}>${S.messages.map(N=>_`<li key=${N.id} class=${N.from===t?"mine":""}>
        <span class="by">${N.from==="client"?Ie(n,S.clientId).contact:Ht(N.by)} · ${Bt(N.date)} à ${N.time}</span><p>${N.text}</p>
        ${N.attach&&_`<button class="attach" onClick=${()=>M(N.attach)}>${TA(n,N.attach)}</button>`}
        ${N.from===t&&_`<span class="seen">${N.readAt?`Lu le ${Be(N.readAt)}`:"Envoyé, pas encore lu"}</span>`}</li>`)}</ul>
      <form class="reply" onSubmit=${F}>
        ${t==="marsac"&&_`<select class="mini" aria-label="Modèle de message" value=${m} onChange=${N=>L(N.target.value)}><option value="">Partir d’un modèle…</option>${n.templates.map(N=>_`<option value=${N.id}>${N.name}</option>`)}</select>`}
        ${A.length>0&&_`<select class="mini" aria-label="Joindre une pièce" value=${v} onChange=${N=>g(N.target.value)}><option value="">Joindre une pièce…</option>${A.map(N=>_`<option value=${N[1]}>${N[2]}</option>`)}</select>`}
        <textarea rows="2" value=${a} onInput=${N=>o(N.target.value)} placeholder="Votre réponse" aria-label="Votre réponse"></textarea><button class="btn" type="submit">Envoyer</button></form>
    </article>`:_`<article class="detail-pane convo placeholder"><p class="empty">Choisissez un échange.</p></article>`}
    ${b&&_`<${un} st=${n} doc=${b} onClose=${()=>M(null)}/>`}
  </div>`}var TA,hl,Gf,md=He(()=>{bt();sn();Ii();pt();It();Vt();TA=(n,e)=>{var t,i,s;return e.kind==="facture"?"Facture "+((t=n.invoices.find(r=>r.id===e.id))==null?void 0:t.number):e.kind==="devis"?"Devis "+((i=n.quotes.find(r=>r.id===e.id))==null?void 0:i.number):e.kind==="lot"?"Fiche du lot "+((s=ir(n,e.id))==null?void 0:s.ref):"Pièce jointe"},hl=n=>n.messages.at(-1);Gf=({st:n,client:e,id:t})=>_`<header class="c-head"><h1>Messages</h1><p>Lou répond pour la boutique et les abonnements, Nadia pour tout ce qui touche au café lui-même.</p></header>
  <${fl} st=${n} threads=${n.threads.filter(i=>i.clientId===e.id)} as="client" id=${t} base="#/client/messages/" clientId=${e.id}/>`});function Wf({st:n,client:e}){let[t,i]=H(()=>({name:e.name,contact:e.contact,email:e.email,phone:e.phone,address:e.address,zip:e.zip})),[s,r]=H(()=>({...e.prefs||{}})),[a,o]=H(0),c=(h,d,f={})=>_`<${Z} label=${d}><input value=${t[h]} onInput=${m=>i({...t,[h]:m.target.value})} ...${f}/></${Z}>`,l=h=>{h.preventDefault(),ce(()=>Nv(e.id,e.pro?t:{...t,prefs:s}),"Enregistré.",{})},u=n.coffees.find(h=>h.status==="saison");return _`<header class="c-head"><h1>${e.pro?"Profil et conditions":"Profil et aide"}</h1><p>Client depuis ${oi(e.since)}.</p></header>
    <div class="c-split wide">
      <form class="stack" onSubmit=${l}>
        <h2>Coordonnées</h2>
        ${e.pro&&c("name","Établissement")}
        <div class="two">${e.pro?c("contact","Interlocuteur"):c("name","Nom")}${c("phone","Téléphone",{type:"tel"})}</div>
        ${c("email","E-mail",{type:"email"})}
        <div class="two">${c("address","Adresse de livraison")}${c("zip","Code postal",{inputmode:"numeric",maxlength:5})}</div>
        ${!e.pro&&_`
          <${Z} label="Consigne pour le coursier"><textarea rows="2" value=${s.note} onInput=${h=>r({...s,note:h.target.value})}></textarea></${Z}>
          <h2>Ma façon de le préparer</h2>
          <div class="two"><${Z} label="Méthode habituelle"><select value=${s.method} onChange=${h=>r({...s,method:h.target.value})}>${qn.map(h=>_`<option value=${h.id}>${h.name}</option>`)}</select></${Z}>
          <${Z} label="Tasses par jour"><input type="number" min="1" max="12" value=${s.cups} onInput=${h=>r({...s,cups:+h.target.value})}/></${Z}></div>
          <${Z} label="Moulin"><select value=${s.grinder} onChange=${h=>r({...s,grinder:h.target.value})}>${["Moulin manuel à meules coniques","Moulin électrique à meules plates","Pas de moulin, café moulu à la brûlerie"].map(h=>_`<option value=${h}>${h}</option>`)}</select></${Z}>
          <fieldset class="checks"><legend>Me prévenir</legend>${[["roast","Quand mon café est torréfié"],["delivery","Quand le coursier part"],["news","Des nouveaux cafés de saison"]].map(([h,d])=>{var f;return _`<label><input type="checkbox" checked=${(f=s.notify)==null?void 0:f[h]} onChange=${m=>r({...s,notify:{...s.notify,[h]:m.target.checked}})}/>${d}</label>`})}</fieldset>`}
        <div class="row"><button class="btn" type="submit">Enregistrer</button></div>
        ${e.pro&&_`<h2>Vos conditions</h2><dl class="facts"><div><dt>Paiement</dt><dd>${e.pro.delay} jours à réception de facture</dd></div><div><dt>Port</dt><dd>Offert à vélo dans Paris</dd></div><div><dt>Jour de tournée</dt><dd>${["","","Mardi","","Jeudi","","Samedi"][e.pro.day]}</dd></div><div><dt>Consignes</dt><dd>${e.pro.hours||"Aucune"}</dd></div><div><dt>Activité</dt><dd>${e.pro.activity}</dd></div></dl>`}
      </form>
      <section class="stack">
        <h2>Aide</h2>
        <ul class="faq">${AA.map(([h,d],f)=>_`<li key=${f}><button aria-expanded=${a===f} onClick=${()=>o(a===f?-1:f)}>${h}</button>${a===f&&_`<p>${d}</p>`}</li>`)}</ul>
        ${u&&_`<div class="season"><h3>En ce moment</h3><p><strong>${u.name}</strong> : ${u.notes}. ${u.blurb}</p></div>`}
        <h2>L’équipe</h2>
        <ul class="team">${Cn.map(h=>_`<li key=${h.id}><strong>${h.name}</strong><span>${h.role}, ${h.hours}</span><a href=${"tel:"+h.phone.replace(/\s/g,"")}>${h.phone}</a></li>`)}</ul>
      </section>
    </div>`}var AA,A_=He(()=>{bt();Ii();pt();It();Vt();ii();AA=[["Combien de temps garder mon café ?","En grains, dans son sachet refermé, à l’abri de la lumière : il est à son mieux entre cinq et trente jours après la torréfaction. Ne le mettez pas au réfrigérateur, il y prend les odeurs."],["Pourquoi mon café frais mousse-t-il autant ?","Il rejette encore du gaz pendant quelques jours. En espresso, laissez-lui cinq jours ; en filtre, deux suffisent."],["Quelle mouture choisir ?","Grosse pour le piston, comme du sucre cristal pour le filtre, fine pour la moka, très fine pour l’espresso. Dans le doute, prenez-le en grains et passez le samedi : nous réglons votre moulin."],["Puis-je changer un envoi déjà prélevé ?","Tant que la fournée n’a pas tourné, oui : écrivez-nous. Après, nous le ferons partir et changerons le suivant."],["Je ne serai pas chez moi, que se passe-t-il ?","Le coursier laisse le paquet à l’endroit noté dans vos consignes. Sinon il repart et repasse à la tournée suivante, sans frais."],["Comment arrêter ?","Depuis « Mon abonnement », à tout moment, sans préavis."]]});function R_({st:n,client:e}){var m;let t=e.pro,i=Uf(n,e.id),s=me(n,(i==null?void 0:i.lines[0].coffeeId)||((m=t.standing[0])==null?void 0:m.coffeeId)||"marsac"),r=n.quotes.filter(p=>p.clientId===e.id&&p.status==="envoye"),a=n.invoices.filter(p=>p.clientId===e.id&&lt(n,p)>0&&!p.cancelled),o=n.threads.filter(p=>p.clientId===e.id&&p.messages.some(v=>v.from==="marsac"&&!v.readAt)),c=n.equipment.filter(p=>p.clientId===e.id),l=n.appointments.filter(p=>p.clientId===e.id&&p.date>=J()).sort((p,v)=>p.date.localeCompare(v.date))[0],u=n.orders.filter(p=>p.clientId===e.id&&p.status==="livree"),d=u.filter(p=>yt(J(),p.deliveryDate)<=365).reduce((p,v)=>p+Tn(v.lines),0),f=t.standing.reduce((p,v)=>p+v.kg,0)/t.every;return _`
    <${ll} degree=${s.roast}>
      <p class="hi">${e.name}</p>
      <h1>${i?`${ye(Tn(i.lines))} arrivent ${di(i.deliveryDate)}.`:t.status==="actif"?`Prochaine livraison ${di(E_(t.day,t.every,1)[0])}.`:"Vos livraisons sont en pause."}</h1>
      <p>${i?i.lines.map(p=>`${ye(p.format*p.qty)} de ${me(n,p.coffeeId).short}`).join(", "):t.standing.map(p=>`${p.kg} kg de ${me(n,p.coffeeId).short}`).join(", ")}. ${t.hours}</p>
      <div class="row"><a class="btn" href=${i?"#/client/commandes/"+i.id:"#/client/commande"}>${i?"Suivre la livraison":"Voir la commande régulière"}</a><a class="btn ghost" href="#/client/commande">Modifier les quantités</a></div>
    </${ll}>
    ${i&&_`<ol class="steps">${cl(n,i).map(([p,v,g])=>_`<li key=${p} class=${g?"done":""}><strong>${p}</strong><span>${v}</span></li>`)}</ol>`}
    <div class="c-split">
      <div class="c-col">
        ${(r.length>0||a.length>0||o.length>0)&&_`<section><h2>Ce qui vous attend</h2><ul class="asks">
          ${r.map(p=>_`<li key=${p.id}><i class="coin">§</i><div><strong>Devis ${p.number}, ${ie(cs(p).ttc)} TTC</strong><span>${p.note}</span><a class="link" href="#/client/devis">Lire et répondre</a></div></li>`)}
          ${a.length>0&&_`<li><i class="coin">€</i><div><strong>${ie(a.reduce((p,v)=>p+lt(n,v),0))} à régler</strong><span>${xt(a.length,"facture")}${a.some(p=>zn(n,p))?", dont des échues":""}</span><a class="link" href="#/client/reglements">Voir les échéances</a></div></li>`}
          ${o.map(p=>_`<li key=${p.id}><${Vn} name="Nadia" team=${p.messages.at(-1).by||"nadia"} size=${36}/><div><strong>${p.subject}</strong><span>${p.messages.at(-1).text}</span><a class="link" href=${"#/client/messages/"+p.id}>Répondre</a></div></li>`)}
        </ul></section>`}
        <section><h2>Votre rythme</h2>
          <p class="tally"><strong>${ye(d)}</strong> livrés sur douze mois, soit environ <strong>${Math.round(d/8/300).toLocaleString("fr-FR")}</strong> tasses par jour d’ouverture. Commande régulière : <strong>${String(f).replace(".",",")} kg</strong> par semaine.</p>
          <div class="months-mini">${Array.from({length:12},(p,v)=>{let g=Wi(v-11),b=u.filter(y=>y.deliveryDate.startsWith(g)).reduce((y,T)=>y+Tn(T.lines),0),M=Math.max(1,...Array.from({length:12},(y,T)=>u.filter(E=>E.deliveryDate.startsWith(Wi(T-11))).reduce((E,x)=>E+Tn(x.lines),0)));return _`<div key=${g} title=${`${g} : ${ye(b)}`}><i style=${`height:${b/M*100}%`}></i><span>${new Date(g+"-15").toLocaleDateString("fr-FR",{month:"narrow"})}</span></div>`})}</div>
        </section>
      </div>
      <div class="c-col">
        <section><h2>Votre interlocutrice</h2><div class="contact"><${Vn} name="Nadia" team="nadia" size=${52}/><div><strong>Nadia Marsac</strong><span>Torréfactrice, 01 99 00 42 81</span><a class="link" href="#/client/messages">Lui écrire</a></div></div></section>
        ${l&&_`<section class="rdv"><h2>Prochain rendez-vous</h2><p><strong>${Ke(qe(l.date))} à ${Dt(l.at)}</strong>, ${l.kind==="formation"?"formation de l’équipe":l.kind==="entretien"?"entretien du matériel":"visite"} avec ${Ht(l.by)}.</p><p class="muted">${l.prep}</p></section>`}
        <section><h2>Matériel chez vous</h2>${c.length?_`<ul class="gear">${c.map(p=>_`<li key=${p.id}><a href="#/client/materiel"><strong>${p.label}</strong><span class=${p.nextService<=J()?"late":""}>Entretien ${p.nextService<=J()?"en retard":"le "+Be(p.nextService)}</span></a></li>`)}</ul>`:_`<p class="muted">Aucun matériel prêté. ${t.machine}.</p>`}</section>
      </div>
    </div>`}function C_({st:n,client:e}){let t=e.pro,i=vt(n),s=()=>Object.fromEntries(i.map(g=>{var b;return[g.id,((b=t.standing.find(M=>M.coffeeId===g.id))==null?void 0:b.kg)||0]})),[r,a]=H(s),[o,c]=H(t.day),[l,u]=H(t.every),h=i.map(g=>({coffeeId:g.id,kg:r[g.id]})).filter(g=>g.kg>0),d=Qn(w_(n,h),0,"ht"),f=h.reduce((g,b)=>g+b.kg,0),m=JSON.stringify(h)!==JSON.stringify(t.standing.filter(g=>g.kg>0).sort((g,b)=>i.findIndex(M=>M.id===g.coffeeId)-i.findIndex(M=>M.id===b.coffeeId)))||o!==t.day||l!==t.every,p=(g,b)=>a({...r,[g]:Math.max(0,Math.min(60,(r[g]||0)+b))}),v=()=>ce(()=>sd(null,{clientId:e.id,mode:"velo",deliveryDate:ci(),lines:w_(n,h).map(({unit:g,...b})=>b)}),`Commande exceptionnelle enregistrée pour ${qe(ci())}.`);return _`<header class="c-head"><h1>Commande régulière</h1><p>Ce qui part chaque fois, sans que vous ayez à y penser. Modifiable jusqu’à la veille de la torréfaction.</p></header>
    <div class="c-split wide">
      <section class="stack">
        <ul class="standing">${i.map(g=>_`<li key=${g.id} class=${r[g.id]?"on":""}><${Ct} coffee=${g} size=${26}/><span><strong>${g.name}</strong>${g.notes}</span><em>${ie(g.pro)} HT/kg</em>
          <div class="qty"><button aria-label=${"Retirer un kilo de "+g.short} disabled=${!r[g.id]} onClick=${()=>p(g.id,-1)}>−</button><output>${r[g.id]} kg</output><button aria-label=${"Ajouter un kilo de "+g.short} onClick=${()=>p(g.id,1)}>+</button></div></li>`)}</ul>
        <div class="field"><span>Jour de tournée</span><div class="seg" role="group" aria-label="Jour">${wA.map(([g,b])=>_`<button aria-pressed=${o===g} onClick=${()=>c(g)}>${b}</button>`)}</div></div>
        <div class="field"><span>Fréquence</span><div class="seg" role="group" aria-label="Fréquence">${[[1,"Chaque semaine"],[2,"Tous les 15 jours"],[3,"Toutes les 3 semaines"]].map(([g,b])=>_`<button aria-pressed=${l===g} onClick=${()=>u(g)}>${b}</button>`)}</div></div>
      </section>
      <section class="stack">
        <dl class="invoice-preview"><div><dt>${f} kg par livraison</dt><dd>${ie(d.ht)} HT</dd></div><div><dt>TVA 5,5 %</dt><dd>${ie(d.tva)}</dd></div><div class="big"><dt>Par livraison</dt><dd>${ie(d.ttc)}</dd></div><div><dt>Environ par mois</dt><dd>${ie(Math.round(d.ttc*4.33/l))}</dd></div></dl>
        <div class="row"><button class="btn" disabled=${!m} onClick=${()=>ce(()=>Ov(e.id,h,o,l),h.length?"Commande régulière mise à jour.":"Livraisons mises en pause.",{undoable:!0})}>Enregistrer</button>
          ${m&&_`<button class="btn ghost" onClick=${()=>{a(s()),c(t.day),u(t.every)}}>Revenir</button>`}
          <button class="btn ghost" disabled=${!h.length} onClick=${v}>Commander une fois en plus</button></div>
        <h2>Prochaines livraisons</h2>
        ${h.length?_`<ol class="next-list">${E_(o,l,6).map(g=>_`<li key=${g}><time>${Ke(wt(g))}</time><${Ct} coffee=${me(n,h[0].coffeeId)}/><span><strong>${f} kg</strong>${h.map(b=>me(n,b.coffeeId).short).join(", ")}</span><em>${ie(d.ttc)}</em></li>`)}</ol>`:_`<p class="muted">Aucune livraison prévue.</p>`}
      </section>
    </div>`}function $_({st:n,client:e}){let t=n.quotes.filter(c=>c.clientId===e.id&&c.status!=="brouillon").sort((c,l)=>l.date.localeCompare(c.date)),[i,s]=H(null),[r,a]=H(null),o=t.find(c=>c.id===i)||t[0];return o?_`<header class="c-head"><h1>Devis</h1><p>${xt(t.length,"devis","devis")}, ${xt(t.filter(c=>c.status==="envoye").length,"en attente de votre réponse","en attente de votre réponse")}.</p></header>
    <div class="master"><aside class="list"><ul>${t.map(c=>_`<li key=${c.id}><button aria-current=${c.id===o.id?"true":null} onClick=${()=>s(c.id)}><span><strong>${c.number}</strong>${Ke(qe(c.date))}</span><em>${ie(cs(c).ttc)}<${on} s=${c.status}/></em></button></li>`)}</ul></aside>
      <article class="detail-pane preview"><${zf} st=${n} q=${o}/>
        <div class="row">${o.status==="envoye"&&_`<button class="btn" onClick=${()=>ce(()=>If(o.id,!0),c=>`Devis accepté : commande ${c.result} créée.`)}>Accepter le devis</button>
          <button class="btn ghost" onClick=${async()=>{await fn({title:"Refuser ce devis ?",body:"La brûlerie en sera informée.",ok:"Refuser"})&&ce(()=>If(o.id,!1),"Devis refusé.",{undoable:!0})}}>Refuser</button>`}
          <button class="btn ghost" onClick=${()=>a({kind:"devis",id:o.id})}>Ouvrir et imprimer</button></div></article></div>
    ${r&&_`<${un} st=${n} doc=${r} onClose=${()=>a(null)}/>`}`:_`<header class="c-head"><h1>Devis</h1></header><p class="empty">Aucun devis. Demandez-en un à Nadia depuis vos messages.</p>`}function I_({st:n,client:e}){let t=n.equipment.filter(u=>u.clientId===e.id),[i,s]=H(null),[r,a]=H("Contrôle et nettoyage"),o=Nr(n,{count:8}),c=n.appointments.filter(u=>u.clientId===e.id).sort((u,h)=>h.date.localeCompare(u.date)),l=u=>ce(()=>Wa({date:u.date,at:u.at,kind:"entretien",name:e.name,clientId:e.id,place:"Chez eux",prep:r}),`Rendez-vous pris ${wt(u.date)} à ${Dt(u.at)}.`,{});return _`<header class="c-head"><h1>Matériel et entretien</h1><p>${t.length?"Le matériel prêté est entretenu par la brûlerie. Vous gardez le nettoyage quotidien.":"Aucun matériel prêté pour le moment."}</p></header>
    <div class="c-split wide">
      <section class="stack">
        ${t.map(u=>_`<article key=${u.id} class="gear-card"><header><h2>${u.label}</h2><span class="muted">N° ${u.serial}, chez vous depuis le ${qe(u.since)}</span></header>
          <p>Prochain entretien : <strong class=${u.nextService<=J()?"late":""}>${qe(u.nextService)}</strong></p>
          <ol class="timeline-v">${[...u.log].reverse().map(h=>_`<li key=${h.date+h.text}><time>${Be(h.date)}</time><span>${h.text} <em>${Ht(h.by)}</em></span></li>`)}</ol></article>`)}
        ${t.length>0&&_`<div class="row"><button class="btn ghost" onClick=${()=>s({kind:"pret",id:e.id})}>Convention de prêt</button></div>`}
      </section>
      <section class="stack">
        <h2>Demander un passage</h2>
        <${Z} label="Pourquoi"><select value=${r} onChange=${u=>a(u.target.value)}>${["Contrôle et nettoyage","Réglage du moulin","Fuite ou panne","Formation de l’équipe"].map(u=>_`<option value=${u}>${u}</option>`)}</select></${Z}>
        <div class="seg wrap">${o.map(u=>_`<button key=${u.date+u.at} type="button" onClick=${()=>l(u)}>${Ke(wt(u.date))}, ${Dt(u.at)}</button>`)}</div>
        <h2>Vos rendez-vous</h2>
        <ul class="visits">${c.map(u=>_`<li key=${u.id}><time>${Ke(wt(u.date))} ${Dt(u.at)}</time><p>${u.report||u.prep||"Rendez-vous"}</p>${u.date>=J()&&_`<button class="link" onClick=${()=>ce(()=>ar(u.id),"Rendez-vous annulé.",{undoable:!0})}>Annuler</button>`}</li>`)}${!c.length&&_`<li class="empty">Aucun rendez-vous.</li>`}</ul>
      </section>
    </div>
    ${i&&_`<${un} st=${n} doc=${i} onClose=${()=>s(null)}/>`}`}var wA,w_,E_,qf,EA,P_=He(()=>{bt();sn();Ii();pt();hd();It();Vt();wA=[[2,"Mardi"],[4,"Jeudi"],[6,"Samedi"]],w_=(n,e)=>e.map(t=>({coffeeId:t.coffeeId,format:1e3,qty:t.kg,grind:"En grains",unit:me(n,t.coffeeId).pro})),E_=(n,e,t)=>{let i=An(EA());for(;new Date(i+"T12:00").getDay()!==n;)i=An(qf(i,1));return Array.from({length:t},(s,r)=>An(qf(i,r*7*e)))},qf=(n,e)=>{let t=new Date(n+"T12:00");return t.setDate(t.getDate()+e),`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`},EA=()=>qf(J(),1)});var L_={};bd(L_,{Client:()=>$A});function $A({route:n}){let e=st(),t=en(null),i=Ie(e,e.currentClientId)||e.clients[0],s=i.pro?CA:RA,[r,,a]=s.find(d=>d[0]===(n[0]||""))||s[0],o=e.threads.filter(d=>d.clientId===i.id&&d.messages.some(f=>f.from==="marsac"&&!f.readAt)).length,c=e.invoices.filter(d=>d.clientId===i.id&&!d.cancelled&&lt(e,d)>0).length,l=e.quotes.filter(d=>d.clientId===i.id&&d.status==="envoye").length,u={messages:o,reglements:c,devis:l},h=[...D_.filter(([d])=>Ie(e,d)),...D_.some(([d])=>d===i.id)?[]:[[i.id,"Vous, à l’instant"]]];return _t(()=>{scrollTo(0,0);let d=t.current.querySelector("[aria-current]");d&&(t.current.scrollLeft=d.offsetLeft-t.current.clientWidth/2+d.clientWidth/2)},[r,i.id]),_`<div class="client">
    <header class="bar">
      <a class="brand" href="#/"><${jr}/><span>Brûlerie <b>Marsac</b></span></a>
      <label class="as"><span class="sr">Démonstration : voir l’espace de</span>
        <select value=${i.id} onChange=${d=>{ce(()=>ld(d.target.value)),rt("#/client")}}>
          ${h.map(([d,f])=>_`<option value=${d}>${Ie(e,d).name} · ${f}</option>`)}</select></label>
      <${Xr} face="client"/>
    </header>
    <div class="c-frame">
      <aside class="c-rail">
        <div class="me"><${Vn} name=${i.name} size=${46}/><div><strong>${i.name}</strong><span>${i.pro?"Professionnel":"Client"} depuis ${oi(i.since)}</span></div></div>
        <nav ref=${t} aria-label="Mon espace">${s.map(([d,f])=>_`<a key=${d} href=${"#/client"+(d?"/"+d:"")} aria-current=${d===r?"page":null}>${f}${u[d]>0&&_`<b>${u[d]}</b>`}</a>`)}</nav>
        <div class="helper"><span>Une question ?</span><strong>${i.pro?"Nadia":"Lou"} vous répond</strong><a href=${i.pro?"tel:+33199004281":"tel:+33199004283"}>${i.pro?"01 99 00 42 81":"01 99 00 42 83"}</a></div>
      </aside>
      <main class="c-main">
        <${a} key=${r+i.id} st=${e} client=${i} id=${n[1]}/>
        <footer class="foot-static">Projet de démonstration conçu par Venio. Entreprise et données fictives.</footer>
      </main>
    </div>
  </div>`}var RA,CA,D_,N_=He(()=>{bt();sn();pt();It();Vt();hd();h_();g_();__();M_();T_();md();A_();P_();RA=[["","Accueil",o_],["cafe","Mon abonnement",d_],["mescafes","Mes cafés",m_],["recettes","Recettes",v_],["degustation","Dégustation",b_],["commandes","Commandes",Vf],["reglements","Règlements",Hf],["messages","Messages",Gf],["profil","Profil et aide",Wf]],CA=[["","Accueil",R_],["commande","Commande régulière",C_],["devis","Devis",$_],["materiel","Matériel",I_],["commandes","Commandes",Vf],["reglements","Règlements",Hf],["messages","Messages",Gf],["profil","Profil",Wf]],D_=[["camille","Fidèle depuis un an et demi"],["lina","Vient de s’abonner"],["adrien","Espresso chaque semaine"],["lumen","Café de quartier"],["marelle","Professionnel récent"]]});function IA(n,e){let t=Cn.filter(a=>a.days.includes(bn(e))&&!kn(e)),i=[];n.planned.filter(a=>a.date===e).forEach(a=>i.push({by:a.by||"nadia",at:a.at,dur:30,title:`${me(n,a.coffeeId).short} ${ye(a.charge)}`,kind:"roast",link:"#/gestion/torrefaction"})),n.appointments.filter(a=>a.date===e).forEach(a=>i.push({by:a.by,at:a.at,dur:a.duration,title:a.name,kind:"rdv",link:"#/gestion/planning"}));let s=n.tours.find(a=>a.date===e&&a.status!=="terminee");s!=null&&s.stops.length&&i.push({by:"yanis",at:s.start,dur:s.stops.length*30,title:`Tournée, ${xt(s.stops.length,"arrêt")}`,kind:"tour",link:"#/gestion/tournees"});let r=n.orders.filter(a=>a.status==="a_preparer").length;return t.some(a=>a.id==="yanis")&&r&&i.push({by:"yanis",at:s?s.start+s.stops.length*30+30:540,dur:Math.max(60,r*15),title:`Préparer ${xt(r,"commande")}`,kind:"prep",link:"#/gestion/preparation"}),t.some(a=>a.id==="lou")&&i.push({by:"lou",at:540,dur:240,title:"Boutique",kind:"shop",link:"#/gestion/commandes"},{by:"lou",at:840,dur:300,title:"Boutique",kind:"shop",link:"#/gestion/commandes"}),{present:t,items:i}}function F_(){let n=st(),e=J(),[t,i]=H(e),[s,r]=H(""),[a,o]=H("nadia"),{present:c,items:l}=IA(n,t),u=os(n).filter(R=>R.missing>0),h=n.orders.filter(R=>R.status==="a_preparer"),d=sl(n),f=n.invoices.filter(R=>zn(n,R)),m=n.threads.filter(R=>R.messages.some(L=>L.from==="client"&&!L.readAt)),p=n.requests.filter(R=>R.status==="nouvelle"),v=n.equipment.filter(R=>R.nextService<=Ee(e,7)),g=vt(n).map(R=>({c:R,g:n.greenLots.filter(L=>L.coffeeId===R.id&&L.status==="en stock").reduce((L,N)=>L+N.gramsLeft,0)})).filter(R=>R.g<25e3),b=[u.length&&["hot",u.reduce((R,L)=>R+L.batches,0),"fournées à lancer",u.map(R=>`${R.coffee.short} : il manque ${ye(R.missing)}`).join(", "),"Torréfier",()=>rt("#/gestion/torrefaction")],m.length&&["hot",m.length,m.length>1?"messages sans réponse":"message sans réponse",[...new Set(m.map(R=>Ie(n,R.clientId).name))].join(", "),"Lire",()=>rt("#/gestion/messages/"+m[0].id)],p.length&&["hot",p.length,"demande de professionnel",p.map(R=>`${R.name}, ${R.kg} kg par semaine`).join(" ; "),"Répondre",()=>rt("#/gestion/clients/demandes")],h.length&&["",h.length,"commandes à préparer",h.map(R=>Ie(n,R.clientId).name).join(", "),"Préparer",()=>rt("#/gestion/preparation")],d.length&&["",d.length,"abonnements à préparer",d.map(R=>Ie(n,R.clientId).name).join(", "),"Créer les colis",()=>ce(()=>nd(),R=>`${xt(R,"colis","colis")} ajoutés aux commandes.`)],f.length&&["",f.length,f.length>1?"factures en retard":"facture en retard",`${ie(f.reduce((R,L)=>R+lt(n,L),0))}, ${[...new Set(f.map(R=>Ie(n,R.clientId).name))].join(", ")}`,"Voir",()=>rt("#/gestion/factures")],v.length&&["",v.length,"entretiens à prévoir",v.map(R=>`${R.label}${R.clientId?" chez "+Ie(n,R.clientId).name:""}`).join(", "),"Voir",()=>rt("#/gestion/materiel/"+v[0].id)],g.length&&["",g.length,"cafés verts bientôt à court",g.map(R=>`${R.c.short} : ${ye(R.g)}`).join(", "),"Voir les sacs",()=>rt("#/gestion/cafe-vert")]].filter(Boolean),M=Va(n,Wi()),y=Va(n,Wi(-12)),T=+e.slice(8),E=Math.round(y.total*T/30),x=n.invoices.filter(R=>!R.cancelled).reduce((R,L)=>R+lt(n,L),0),S=n.invoices.reduce((R,L)=>R+L.payments.filter(N=>yt(e,N.date)<7).reduce((N,V)=>N+V.amount,0),0),D=n.tasks.filter(R=>!R.done||R.doneAt===e).sort((R,L)=>R.due.localeCompare(L.due)),A=[...n.log.map(R=>({at:`${R.date} ${R.time}`,date:R.date,text:R.text,link:R.link})),...n.invoices.flatMap(R=>R.payments.filter(L=>yt(e,L.date)<5&&L.amount>0).map(L=>({at:L.date+" 00",date:L.date,text:`${ie(L.amount)} reçus de ${Ie(n,R.clientId).name}`,link:"#/gestion/factures/"+R.id}))),...n.roasts.filter(R=>yt(e,R.date)<5).map(R=>({at:R.date+" 0",date:R.date,text:`Fournée ${R.code} : ${ye(R.out)} de ${me(n,R.coffeeId).short}`,link:"#/gestion/torrefaction/fournees"})),...n.threads.flatMap(R=>R.messages.filter(L=>L.from==="client"&&yt(e,L.date)<8).map(L=>({at:L.date+" "+L.time,date:L.date,text:`${Ie(n,R.clientId).name} : ${R.subject}`,link:"#/gestion/messages/"+R.id})))].sort((R,L)=>L.at.localeCompare(R.at)).slice(0,14),F=[0,1,2,3,4].map(R=>Ee(e,R));return _`
    <section class="day">
      <header><div><h2>${Ke(qe(t))}</h2><p class="muted">${kn(t)?`${kn(t)} : la brûlerie est fermée.`:c.length?`${c.map(R=>R.name.split(" ")[0]).join(", ")} à la brûlerie.`:"Fermé ce jour-là."}</p></div>
        <div class="seg" role="group" aria-label="Jour affiché">${F.map(R=>_`<button aria-pressed=${t===R} onClick=${()=>i(R)}>${R===e?"Aujourd’hui":Ke(Be(R))}</button>`)}</div></header>
      ${c.length>0&&_`<div class="day-grid" style=${`--n:${c.length}`}>
        <div class="hours" aria-hidden="true">${Array.from({length:13},(R,L)=>_`<span style=${`top:${L/12*100}%`}>${7+L} h</span>`)}</div>
        ${c.map(R=>_`<div class="lane" key=${R.id}><header><${Vn} name=${R.name} team=${R.id} size=${30}/><strong>${R.name.split(" ")[0]}</strong></header><div class="track">
          ${l.filter(L=>L.by===R.id).map((L,N)=>_`<button key=${N} class=${"slot "+L.kind} style=${`top:${(L.at-Xf)/(jf-Xf)*100}%;height:${Math.min(L.dur,jf-L.at)/(jf-Xf)*100}%`} onClick=${()=>rt(L.link)} title=${`${Dt(L.at)} ${L.title}`}><time>${Dt(L.at)}</time>${L.title}</button>`)}</div></div>`)}
      </div>`}
    </section>
    <div class="cols wide-left">
      <section class="panel">
        <header><h2>Ce qui presse</h2></header>
        <ul class="todo">${b.map(([R,L,N,V,U,B])=>_`<li key=${N} class=${R}><span class="n">${L}</span><div><strong>${N}</strong><span>${V}</span></div><button class=${"btn sm"+(R?"":" ghost")} onClick=${B}>${U}</button></li>`)}${!b.length&&_`<li class="empty">Tout est à jour.</li>`}</ul>
      </section>
      <div class="stack">
        <section class="panel">
          <header><h2>L’argent</h2><button class="link" onClick=${()=>rt("#/gestion/pilotage")}>Pilotage</button></header>
          <p class="money-big">${ie(M.total)}<span>de ventes HT ce mois-ci, ${E?`${M.total>=E?"+":"−"}${Math.abs(Math.round((M.total/E-1)*100))} % sur la même période l’an passé`:""}</span></p>
          <dl class="facts"><div><dt>Encaissé sur sept jours</dt><dd>${ie(S)}</dd></div><div><dt>Reste à encaisser</dt><dd>${ie(x)}</dd></div><div><dt>Dont en retard</dt><dd class=${f.length?"alert":""}>${ie(f.reduce((R,L)=>R+lt(n,L),0))}</dd></div></dl>
        </section>
        <section class="panel">
          <header><h2>Tâches</h2><span class="muted">${n.tasks.filter(R=>!R.done).length} ouvertes</span></header>
          <ul class="tasks">${D.map(R=>_`<li key=${R.id} class=${R.done?"done":""}><label><input type="checkbox" checked=${R.done} onChange=${()=>ce(()=>dd(R.id))}/><span>${R.title}<em class=${!R.done&&R.due<e?"late":""}>${Ht(R.assignee)}, ${Bt(R.due)}</em></span></label>
            <button class="icon-btn" aria-label=${"Supprimer la tâche "+R.title} onClick=${()=>ce(()=>Bv(R.id),"Tâche supprimée.",{undoable:!0})}>×</button></li>`)}</ul>
          <form class="inline-form" onSubmit=${R=>{R.preventDefault(),ce(()=>ud({title:s,assignee:a}),"Tâche ajoutée.")&&r("")}}><input value=${s} onInput=${R=>r(R.target.value)} placeholder="Nouvelle tâche pour aujourd’hui" aria-label="Nouvelle tâche"/><select class="mini" aria-label="Confiée à" value=${a} onChange=${R=>o(R.target.value)}>${Cn.map(R=>_`<option value=${R.id}>${R.name.split(" ")[0]}</option>`)}</select><button class="btn sm ghost" type="submit">Ajouter</button></form>
        </section>
      </div>
    </div>
    <section class="panel"><header><h2>Ce qui vient d’arriver</h2></header>
      <ul class="feed">${A.map((R,L)=>_`<li key=${L}><time>${Ke(Bt(R.date))}</time><a href=${R.link}>${R.text}</a></li>`)}</ul></section>`}var Xf,jf,U_=He(()=>{bt();sn();pt();Qa();It();Vt();ii();Xf=420,jf=1140});function k_(){let n=st(),[e,t]=H(11),[i,s]=H(90),[r,a]=H(""),c=Array.from({length:12},(A,F)=>Wi(F-11)).map((A,F)=>({...Va(n,A),label:PA(A),title:DA(A),compare:Va(n,Wi(F-23)).total})),l=(A,F)=>A.reduce((R,L)=>R+L[F],0),u=l(c.slice(0,11),"total"),h=l(c.slice(0,11),"compare"),d=l(c,"kg"),f=c[e],m=dv(n,Ee(J(),-i)),[p,v]=or(m,[["name","Café",A=>A.coffee.short],["grams","Vendu",A=>A.grams,"num"],["sales","Ventes HT",A=>A.sales,"num"],["cost","Coût",A=>A.cost,"num"],["margin","Marge brute",A=>A.margin,"num"],["rate","Taux",A=>A.rate,"num"]],"margin",-1),g=n.roasts.filter(A=>!r||A.coffeeId===r).slice(-60),b=new Map;n.invoices.filter(A=>!A.cancelled&&A.date.startsWith(f.month)).forEach(A=>b.set(A.clientId,(b.get(A.clientId)||0)+A.ht));let M=[...b].sort((A,F)=>F[1]-A[1]).slice(0,6),y=(A,F,R)=>n.orders.filter(L=>L.clientId===A&&L.status==="livree"&&yt(J(),L.deliveryDate)>=F&&yt(J(),L.deliveryDate)<R).reduce((L,N)=>L+Tn(N.lines),0),T=[];n.clients.filter(A=>{var F;return((F=A.pro)==null?void 0:F.status)==="actif"&&yt(J(),A.since)>130}).forEach(A=>{let F=y(A.id,0,60),R=y(A.id,60,120);R&&F<R*.85&&T.push([`${A.name} commande moins`,`${ye(F)} sur 60 jours contre ${ye(R)} avant`,"#/gestion/clients/"+A.id])});let E=n.roasts.filter(A=>yt(J(),A.date)<21&&Math.abs(A.dropTemp-n.profiles.find(F=>F.coffeeId===A.coffeeId).dropTemp)>=2);E.length&&T.push([`${xt(E.length,"fournée")} hors profil sur trois semaines`,`Écart de 2 °C ou plus : ${E.slice(-3).map(A=>A.code).join(", ")}`,"#/gestion/torrefaction/fournees"]);let x=n.invoices.filter(A=>zn(n,A));x.length&&T.push([`${ie(x.reduce((A,F)=>A+lt(n,F),0))} en retard de paiement`,[...new Set(x.map(A=>Ie(n,A.clientId).name))].join(", "),"#/gestion/factures"]),n.clients.filter(A=>{var F,R;return((F=A.pro)==null?void 0:F.status)==="pause"||((R=A.pro)==null?void 0:R.status)==="perdu"}).forEach(A=>T.push([`${A.name} : ${A.pro.status==="pause"?"en pause":"parti"}`,A.pro.lostReason||A.pro.hours,"#/gestion/clients/"+A.id]));let S=c.map(A=>({label:A.label,title:A.title,gained:A.gained,lost:A.lost})),D=()=>wn("activite-marsac.csv",[["Mois","Professionnels HT","Abonnements HT","Boutique HT","Total HT","Kg torréfiés"],...c.map(A=>[A.month,Zt(A.pro),Zt(A.abo),Zt(A.boutique),Zt(A.total),Jt(A.kg/1e3)])]);return _`
    <section class="panel hero-figure">
      <header><p class="money-big">${ie(l(c,"total"))}<span>de ventes HT sur douze mois. Sur les onze mois clos : ${u>=h?"+":"−"}${Math.abs(Math.round((u/h-1)*100))} % par rapport à l’année précédente, ${ye(d)} torréfiés.</span></p><button class="btn sm ghost" onClick=${D}>Exporter en CSV</button></header>
      <${ul} data=${c} series=${NA} format=${(A,F)=>F?LA(A):ie(A)} height=${270} picked=${e} onPick=${t} compareLabel="Même mois, un an avant"/>
    </section>
    <div class="cols wide-left">
      <section class="panel">
        <header><h2>Marge brute par café</h2><div class="seg" role="group" aria-label="Période">${[[30,"30 jours"],[90,"90 jours"],[365,"12 mois"]].map(([A,F])=>_`<button aria-pressed=${i===A} onClick=${()=>s(A)}>${F}</button>`)}</div></header>
        <div class="scroll"><table class="tbl"><thead>${v}</thead><tbody>${p.map(A=>_`<tr key=${A.coffee.id}><td><span class="with-bean"><${Ct} coffee=${A.coffee}/>${A.coffee.short}</span></td><td class="num">${ye(A.grams)}</td><td class="num">${ie(A.sales)}</td><td class="num">${ie(A.cost)}</td><td class="num"><strong>${ie(A.margin)}</strong></td><td class="num"><span class="rate"><i style=${`width:${Math.max(0,A.rate)*100}%`}></i></span>${Math.round(A.rate*100)} %</td></tr>`)}</tbody></table></div>
        <p class="muted note">Coût : café vert réellement consommé (achat, transport, perte au feu) et emballage. Hors salaires, loyer et énergie.</p>
      </section>
      <section class="panel">
        <header><h2>${f.title}</h2></header>
        <ul class="ranked">${M.map(([A,F])=>_`<li key=${A}><a href=${"#/gestion/clients/"+A}>${Ie(n,A).name}</a><i style=${`width:${F/M[0][1]*100}%`}></i><em>${ie(F)}</em></li>`)}${!M.length&&_`<li class="empty">Rien ce mois-là.</li>`}</ul>
        <p class="muted note">Les six plus gros acheteurs du mois. Touchez une barre du graphique pour changer de mois.</p>
      </section>
    </div>
    <div class="cols">
      <section class="panel">
        <header><h2>Perte au feu</h2><select class="mini" aria-label="Café" value=${r} onChange=${A=>a(A.target.value)}><option value="">Toutes les fournées</option>${vt(n).map(A=>_`<option value=${A.id}>${A.short}</option>`)}</select></header>
        ${g.length>1?_`<${l_} points=${g.map(A=>[`${A.code}, ${Be(A.date)}`,A.loss])} format=${A=>Jt(A)+" %"} height=${170} onPick=${()=>rt("#/gestion/torrefaction/fournees")}/>`:_`<p class="empty">Pas assez de fournées.</p>`}
        <p class="muted note">Les 60 dernières fournées. Une perte qui monte trahit un café plus humide ou un vidage plus tardif.</p>
      </section>
      <section class="panel">
        <header><h2>Abonnés</h2><span class="muted">${n.subscriptions.filter(A=>!A.paused).length} actifs, ${n.subscriptions.filter(A=>A.paused).length} en pause</span></header>
        <${ul} data=${S} series=${[{key:"gained",name:"Arrivés",color:"#9ac585"},{key:"lost",name:"Partis",color:"#ff8a7a"}]} format=${A=>String(Math.round(A))} height=${160}/>
        <ul class="reasons">${[...n.ended].sort((A,F)=>F.until.localeCompare(A.until)).slice(0,5).map(A=>_`<li key=${A.clientId+A.until}><a href=${"#/gestion/clients/"+A.clientId}>${Ie(n,A.clientId).name}</a><span>${Be(A.until)} · ${A.reason}</span></li>`)}</ul>
      </section>
    </div>
    <section class="panel"><header><h2>Par personne, sur ${i===365?"douze mois":i+" jours"}</h2></header>
      <div class="scroll"><table class="tbl"><thead><tr><th>Qui</th><th>Travail</th><th class="num">Volume</th><th>Repère</th></tr></thead><tbody>${Cn.map(A=>{let F=n.roasts.filter(B=>B.by===A.id&&yt(J(),B.date)<=i),R=n.tours.filter(B=>B.driver===A.id&&B.status==="terminee"&&yt(J(),B.date)<=Math.min(i,70)),L=n.orders.filter(B=>B.channel==="site"&&B.status==="livree"&&yt(J(),B.deliveryDate)<=i),[N,V,U]=F.length?["Torréfaction",`${F.length} fournées, ${ye(F.reduce((B,j)=>B+j.out,0))}`,`Perte moyenne ${Jt(Math.round(F.reduce((B,j)=>B+j.loss,0)/F.length*10)/10)} %`]:A.id==="yanis"?["Tournées à vélo",`${R.length} tournées, ${R.reduce((B,j)=>B+j.stops.length,0)} arrêts`,`${Jt(Math.round(R.reduce((B,j)=>B+(j.km||0),0)))} km depuis dix semaines`]:["Boutique",`${L.length} commandes`,ie(L.reduce((B,j)=>B+$i(n,j),0))+" TTC"];return _`<tr key=${A.id}><td><strong>${A.name}</strong></td><td>${N}</td><td class="num">${V}</td><td>${U}</td></tr>`})}</tbody></table></div></section>
    <section class="panel"><header><h2>Ce qui dérape</h2></header>
      <ul class="drift">${T.map(([A,F,R])=>_`<li key=${A}><a href=${R}><strong>${A}</strong><span>${F}</span></a></li>`)}${!T.length&&_`<li class="empty">Rien à signaler.</li>`}</ul></section>`}var PA,DA,LA,NA,O_=He(()=>{bt();sn();lr();pt();It();ii();PA=n=>hn(n+"-15").toLocaleDateString("fr-FR",{month:"short"}).replace(".",""),DA=n=>hn(n+"-15").toLocaleDateString("fr-FR",{month:"long",year:"numeric"}),LA=n=>n>=1e5?Math.round(n/1e5)+" k€":n>=1e3?(n/1e5).toFixed(1).replace(".",",")+" k€":Math.round(n/100)+" €",NA=[{key:"pro",name:"Professionnels",color:"#ff7a2a"},{key:"abo",name:"Abonnements",color:"#d8ab6c"},{key:"boutique",name:"Boutique",color:"#7b5636"}]});function Jf({st:n,item:e,onClose:t}){let[i,s]=H(()=>{var l;return e||{date:((l=Nr(n,{count:1})[0])==null?void 0:l.date)||Ee(J(),1),time:"15:00",kind:"degustation",clientId:"",name:"",by:"nadia",duration:60,prep:""}}),[r,a]=H((e==null?void 0:e.report)||""),o=(l,u)=>s({...i,[l]:u});return e?_`<${ct} title=${e.name} onClose=${t}>
    <div class="stack"><p><strong>${Ke(qe(e.date))} à ${Dt(e.at)}</strong>, ${e.duration} min, ${Yf[e.kind].toLowerCase()} avec ${Ht(e.by)}. ${e.place}.</p>
      ${e.prep&&_`<p class="muted">À préparer : ${e.prep}</p>`}
      <${Z} label="Compte rendu"><textarea rows="3" value=${r} onInput=${l=>a(l.target.value)} placeholder="Ce qui a été dit, goûté, décidé"></textarea></${Z}>
      <div class="row end">${e.clientId&&_`<button class="btn ghost" onClick=${()=>{t(),rt("#/gestion/clients/"+e.clientId)}}>Fiche client</button>`}
        ${e.date>=J()&&_`<button class="btn ghost" onClick=${async()=>{await fn({title:"Annuler ce rendez-vous ?",body:"Pensez à prévenir la personne.",ok:"Annuler le rendez-vous"})&&(ce(()=>ar(e.id),"Rendez-vous annulé.",{undoable:!0}),t())}}>Annuler</button>`}
        <button class="btn" onClick=${()=>ce(()=>kv(e.id,r),"Compte rendu enregistré.")&&t()}>Enregistrer</button></div></div></${ct}>`:_`<${ct} title="Nouveau rendez-vous" onClose=${t}>
    <form onSubmit=${l=>{l.preventDefault();let[u,h]=i.time.split(":").map(Number),d=Ie(n,i.clientId);ce(()=>Wa({date:i.date,at:u*60+h,duration:i.duration,kind:i.kind,clientId:i.clientId||null,name:(d==null?void 0:d.name)||i.name,by:i.by,place:d&&i.kind!=="degustation"?"Chez eux":"À la brûlerie",prep:i.prep}),"Rendez-vous ajouté.")&&t()}}>
      <div class="two"><${Z} label="Nature"><select value=${i.kind} onChange=${l=>o("kind",l.target.value)}>${Object.entries(Yf).map(([l,u])=>_`<option value=${l}>${u}</option>`)}</select></${Z}>
      <${Z} label="Avec"><select value=${i.by} onChange=${l=>o("by",l.target.value)}>${Cn.map(l=>_`<option value=${l.id}>${l.name}</option>`)}</select></${Z}></div>
      <${Z} label="Client"><select value=${i.clientId} onChange=${l=>o("clientId",l.target.value)}><option value="">Autre personne…</option>${[...n.clients].sort((l,u)=>l.name.localeCompare(u.name,"fr")).map(l=>_`<option value=${l.id}>${l.name}</option>`)}</select></${Z}>
      ${!i.clientId&&_`<${Z} label="Nom"><input value=${i.name} onInput=${l=>o("name",l.target.value)}/></${Z}>`}
      <div class="two"><${Z} label="Jour"><input type="date" min=${J()} value=${i.date} onInput=${l=>o("date",l.target.value)}/></${Z}><${Z} label="Heure"><input type="time" value=${i.time} onInput=${l=>o("time",l.target.value)}/></${Z}></div>
      <${Z} label="Durée"><select value=${String(i.duration)} onChange=${l=>o("duration",+l.target.value)}>${[30,60,90,120].map(l=>_`<option value=${String(l)}>${l} minutes</option>`)}</select></${Z}>
      <${Z} label="À préparer"><textarea rows="2" value=${i.prep} onInput=${l=>o("prep",l.target.value)}></textarea></${Z}>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Ajouter</button></div>
    </form></${ct}>`}function z_(){let n=st(),[e,t]=H(()=>B_(bn(J())===0?Ee(J(),1):J())),[i,s]=H(null),[r,a]=H(null),o=[0,1,2,3,4,5].map(f=>Ee(e,f)),c=os(n).filter(f=>f.missing>0),l=f=>m=>{m.preventDefault(),a(null);let p=n.planned.find(g=>g.id===m.dataTransfer.getData("text/plain"));if(!p||p.date===f)return;let v=p.at;for(;Fr(n.planned,f,v,p.id);)v+=30;ce(()=>Nf(p.id,f,v),`Fournée déplacée au ${qe(f)}.`,{undoable:!0})},u=f=>(f<J()?n.roasts.filter(m=>m.date===f).map(m=>({...m,done:!0})):n.planned.filter(m=>m.date===f)).sort((m,p)=>m.at-p.at),h=(f,m)=>{let p=Ee(f.date,m);for(;!lv.includes(bn(p))||kn(p);)p=Ee(p,m);let v=f.at;for(;Fr(n.planned,p,v,f.id);)v+=30;ce(()=>Nf(f.id,p,v),`Fournée déplacée au ${qe(p)}.`,{undoable:!0})},d=[["Tambour",f=>_`${u(f).map(m=>_`<div key=${m.id} class=${"ev roast"+(m.done?" done":"")} draggable=${!m.done} onDragStart=${p=>{p.dataTransfer.setData("text/plain",m.id),p.dataTransfer.effectAllowed="move"}}>
      <${Ct} coffee=${me(n,m.coffeeId)} size=${14}/><button class="ev-main" onClick=${()=>rt("#/gestion/torrefaction"+(m.done?"/fournees/"+m.id:""))}><time>${Dt(m.at)}</time>${me(n,m.coffeeId).short}<em>${ye(m.done?m.out:m.charge)}</em></button>
      ${!m.done&&_`<span class="ev-tools"><button aria-label="Avancer au jour de fournée précédent" onClick=${()=>h(m,-1)}>‹</button><button aria-label="Reporter au jour de fournée suivant" onClick=${()=>h(m,1)}>›</button><button aria-label="Retirer" onClick=${()=>ce(()=>rd(m.id),"Fournée retirée.",{undoable:!0})}>×</button></span>`}</div>`)}`],["Préparation",f=>{let m=n.orders.filter(g=>g.deliveryDate===f&&g.status!=="annulee");if(!m.length)return null;let p=m.reduce((g,b)=>g+Tn(b.lines),0),v=m.filter(g=>g.status!=="a_preparer").length;return _`<button class="ev prep" onClick=${()=>rt("#/gestion/preparation")}><strong>${xt(m.length,"commande")}</strong><span>${ye(p)} · ${v} prête${v>1?"s":""}</span></button>`}],["Tournée",f=>{let m=n.tours.find(p=>p.date===f);return m?_`<button class="ev tour" onClick=${()=>rt("#/gestion/tournees/"+m.id)}><strong>${xt(m.stops.length,"arrêt")}</strong><span>${Ht(m.driver)}, ${Dt(m.start)}${m.status==="terminee"?", faite":""}</span></button>`:null}],["Rendez-vous",f=>_`${n.appointments.filter(m=>m.date===f).sort((m,p)=>m.at-p.at).map(m=>_`<button key=${m.id} class="ev rdv" onClick=${()=>s(m)}><strong>${Dt(m.at)} ${m.name}</strong><span>${Yf[m.kind]}, ${Ht(m.by)}</span></button>`)}`],["Équipe",f=>_`<p class="ev-team">${kn(f)||Cn.filter(m=>m.days.includes(bn(f))).map(m=>m.name.split(" ")[0]).join(", ")}</p>`]];return _`
    <div class="toolbar">
      <div class="seg" role="group" aria-label="Semaine"><button onClick=${()=>t(Ee(e,-7))} aria-label="Semaine précédente">‹</button><button aria-pressed=${o.includes(J())} onClick=${()=>t(B_(J()))}>Cette semaine</button><button onClick=${()=>t(Ee(e,7))} aria-label="Semaine suivante">›</button></div>
      <p class="grow"><strong>Du ${Be(o[0])} au ${Be(o[5])}</strong> <span class="muted">${c.length?`Il manque ${c.map(f=>`${ye(f.missing)} de ${f.coffee.short}`).join(", ")}.`:"Le rayon couvre les commandes."}</span></p>
      <button class="btn ghost" onClick=${()=>s("new")}>Rendez-vous</button>
      <button class="btn" onClick=${()=>ce(()=>Xv(),f=>f?`${xt(f,"fournée")} ajoutées d’après les commandes.`:"Le planning couvre déjà les commandes.")}>Planifier d’après les commandes</button>
    </div>
    <div class="week" role="table" aria-label="Planning de la semaine">
      <div class="week-row head" role="row"><span></span>${o.map(f=>_`<span key=${f} role="columnheader" class=${f===J()?"now":""}>${Ke(Be(f))}<em>${["dim","lun","mar","mer","jeu","ven","sam"][bn(f)]}.</em></span>`)}</div>
      ${d.map(([f,m])=>_`<div class="week-row" role="row" key=${f}><span role="rowheader">${f}</span>${o.map(p=>_`<div key=${p} role="cell" class=${(p===J()?"now ":"")+(kn(p)?"off ":"")+(r===f+p?"over":"")} data-day=${Ke(Be(p))} onDragOver=${f==="Tambour"?v=>{v.preventDefault(),a(f+p)}:null} onDrop=${f==="Tambour"&&p>=J()?l(p):null}>${m(p)}</div>`)}</div>`)}
    </div>
    ${i&&_`<${Jf} st=${n} item=${i==="new"?null:i} onClose=${()=>s(null)}/>`}`}var Yf,B_,Zf=He(()=>{bt();sn();pt();Qa();It();Vt();ii();Yf={degustation:"Dégustation",entretien:"Entretien",formation:"Formation",visite:"Visite",installation:"Installation",atelier:"Atelier"},B_=n=>Ee(n,-((bn(n)+6)%7))});function V_({st:n}){let[e,t]=H("huila"),[i,s]=H(null),[r,a]=H(""),o=n.profiles.find(p=>p.coffeeId===e),c=i||{schedule:o.schedule,dropTemp:o.dropTemp},l=fr(c.schedule,c.dropTemp),u=l.fcAt===null?0:l.duration-l.fcAt,h=!!i&&JSON.stringify(i)!==JSON.stringify({schedule:o.schedule,dropTemp:o.dropTemp}),d=(p,v,g)=>s({...c,schedule:c.schedule.map((b,M)=>M===p?v===0?[g,b[1]]:[b[0],g]:b)}),f=r&&n.profiles.find(p=>p.coffeeId===r),m=me(n,e);return _`
    <div class="toolbar"><div class="seg wrap" role="group" aria-label="Café">${vt(n).map(p=>_`<button key=${p.id} aria-pressed=${e===p.id} onClick=${()=>{t(p.id),s(null)}}>${p.short}</button>`)}</div></div>
    <div class="roast-grid">
      <section class="panel chart-panel">
        <header><h2><span class="with-bean"><${Ct} coffee=${m}/>${m.short}, version ${o.version}</span></h2>
          <select class="mini" aria-label="Superposer un autre profil" value=${r} onChange=${p=>a(p.target.value)}><option value="">Superposer un profil…</option>${n.profiles.filter(p=>p.coffeeId!==e).map(p=>_`<option value=${p.coffeeId}>${p.name}</option>`)}</select></header>
        <${Ps} items=${[["Réglage à l’écran","#ff7a2a"],["Air","#d8ab6c"],["Montée °C/min","#7fc4e8"],["Version enregistrée","rgba(246,238,227,.5)"],...f?[[f.name,"#9ac585"]]:[]]}/>
        <${fs} curve=${l.curve} refCurve=${o} extra=${f?[{color:"#9ac585",curve:f.curve}]:[]} marks=${l.fcAt===null?[]:[{s:l.fcAt,label:"1er craquement"},{s:l.duration,label:"Vidage"}]}/>
      </section>
      <section class="panel stack">
        <h2>Paliers de gaz</h2>
        <ul class="steps-gas">${c.schedule.map(([p,v],g)=>{var b,M;return _`<li key=${g}><label>À ${Fn(p)}${g>0&&_`<input type="range" min=${c.schedule[g-1][0]+15} max=${(((b=c.schedule[g+1])==null?void 0:b[0])??720)-15} step="15" value=${p} style=${`--p:${(p-c.schedule[g-1][0]-15)/Math.max(1,(((M=c.schedule[g+1])==null?void 0:M[0])??720)-c.schedule[g-1][0]-30)*100}%`} onInput=${y=>d(g,0,+y.target.value)} aria-label=${"Instant du palier "+(g+1)}/>`}</label>
          <label>Gaz ${Math.round(v)} %<input type="range" min="20" max="100" value=${v} style=${`--p:${(v-20)/80*100}%`} onInput=${y=>d(g,1,+y.target.value)} aria-label=${"Gaz du palier "+(g+1)}/></label></li>`})}</ul>
        <label class="field"><span>Vidage à ${c.dropTemp} °C</span><input type="range" min="198" max="226" value=${c.dropTemp} style=${`--p:${(c.dropTemp-198)/28*100}%`} onInput=${p=>s({...c,dropTemp:+p.target.value})}/></label>
        <dl class="facts"><div><dt>Premier craquement</dt><dd>${l.fcAt===null?"jamais atteint":Fn(l.fcAt)}</dd></div><div><dt>Durée</dt><dd>${Fn(l.duration)}</dd></div><div><dt>Développement</dt><dd class=${u&&(u/l.duration<.14||u/l.duration>.3)?"alert":""}>${l.fcAt===null?"—":`${Fn(u)}, soit ${Math.round(u/l.duration*100)} %`}</dd></div><div><dt>Perte estimée</dt><dd>${Jt(Li(c.dropTemp,u))} %</dd></div></dl>
        <div class="row"><button class="btn" disabled=${!h} onClick=${()=>ce(()=>qv(e,c.schedule,c.dropTemp,l),"Nouvelle version du profil enregistrée.",{undoable:!0})&&s(null)}>Enregistrer la version ${o.version+1}</button>
          ${h&&_`<button class="btn ghost" onClick=${()=>s(null)}>Revenir</button>`}</div>
      </section>
    </div>`}var H_=He(()=>{bt();sn();pd();Rn();pt();It();Vt()});function G_({coffeeId:n,lotId:e,grams:t,profile:i,planId:s}){ot={coffeeId:n,lotId:e,grams:t,profile:i,planId:s,sim:rm(),curve:[[0,200,232]],gas:i.schedule[0][1],follow:!0,speed:15,marks:[],dropped:!1,carry:0,last:performance.now()},clearInterval(pl),pl=setInterval(FA,100),cr()}function FA(){if(!ot||ot.dropped)return clearInterval(pl);let n=performance.now();for(ot.carry+=Math.min(1,(n-ot.last)/1e3)*ot.speed,ot.last=n;ot.carry>=1&&!ot.dropped;){ot.carry-=1,ot.follow&&(ot.gas=om(ot.profile.schedule,ot.sim.s));let e=ot.sim;ot.sim=am(e,ot.gas,1);let{sim:t}=ot;t.s%5===0&&ot.curve.push([t.s,+t.tp.toFixed(1),+t.et.toFixed(1)]),e.turn===null&&t.turn&&ot.marks.push({s:t.turn.s,label:"Retournement",key:"turn"}),t.turn&&e.tp<152&&t.tp>=152&&ot.marks.push({s:t.s,label:"Jaunissement",key:"yellow"}),e.fcAt===null&&t.fcAt!==null&&!ot.marks.some(i=>i.key==="fc")&&ot.marks.push({s:t.fcAt,label:"1er craquement",key:"fc"}),t.turn&&(t.tp>=232||t.s>=1080)&&Qf()}cr()}function W_(n){ot&&(ot.follow=!1,ot.gas=n,cr())}function q_(n){ot&&(ot.follow=n,cr())}function X_(n){ot&&(ot.speed=n,cr())}function j_(){!ot||ot.dropped||(ot.sim.fcAt=ot.sim.s,ot.marks=[...ot.marks.filter(n=>n.key!=="fc"),{s:ot.sim.s,label:"1er craquement",key:"fc"}],cr())}function Qf(){if(!ot||ot.dropped)return;let{sim:n}=ot;ot.curve.at(-1)[0]!==n.s&&ot.curve.push([n.s,+n.tp.toFixed(1),+n.et.toFixed(1)]),ot.marks.push({s:n.s,label:"Vidage",key:"drop"}),ot.dropped=!0,clearInterval(pl),cr()}function ja(){ot=null,clearInterval(pl),cr()}var ot,pl,Kf,cr,Xa,gd,Y_,ep,vd=He(()=>{Rn();ot=null,pl=0,Kf=new Set,cr=()=>Kf.forEach(n=>n()),Xa=()=>ot,gd=n=>(Kf.add(n),()=>Kf.delete(n));Y_=n=>n.dropped?"Refroidissement":n.sim.turn?n.sim.fcAt!==null?"Développement":n.sim.tp<152?"Séchage":"Brunissement":"Chargement",ep=n=>{if(!n.sim.turn)return .02;let e=im(n.sim.tp);return n.sim.fcAt!==null?Math.max(Fs,e):Math.min(e,Fs-.01)}});function OA({st:n,preset:e}){var g;let t=e||n.planned.slice().sort((b,M)=>b.date.localeCompare(M.date)||b.at-M.at)[0],i=os(n),[s,r]=H((t==null?void 0:t.coffeeId)||((g=i.find(b=>b.missing>0))==null?void 0:g.coffee.id)||"huila"),[a,o]=H((t==null?void 0:t.id)||null),[c,l]=H(((t==null?void 0:t.charge)||1e4)/1e3),u=n.greenLots.filter(b=>b.coffeeId===s&&b.status!=="en route"&&b.gramsLeft>=1e3).sort((b,M)=>b.receivedAt.localeCompare(M.receivedAt)),[h,d]=H(null),f=u.find(b=>b.id===h)||u.find(b=>b.gramsLeft>=c*1e3)||u[0],m=n.profiles.find(b=>b.coffeeId===s),p=i.find(b=>b.coffee.id===s),v=()=>{if(!f)return Os("Plus de café vert pour ce cru. Saisissez une réception.",{error:!0});if(!(c>=1&&c<=12))return Os("Le tambour prend entre 1 et 12 kg.",{error:!0});if(f.gramsLeft<c*1e3)return Os(`Ce lot n’a plus que ${ye(f.gramsLeft)}.`,{error:!0});G_({coffeeId:s,lotId:f.id,grams:Math.round(c*1e3),profile:m,planId:a})};return _`<div class="roast-grid">
    <section class="panel chart-panel">
      <header><h2>Profil ${m.name.replace(", référence","")}</h2><${Ps}/></header>
      <${fs} curve=${[]} refCurve=${m} marks=${[{s:m.fcAt,label:"1er craquement"},{s:m.duration,label:"Vidage"}]}/>
    </section>
    <section class="panel stack setup">
      <h2>Prochaine fournée</h2>
      <${Z} label="Café"><select value=${s} onChange=${b=>{r(b.target.value),o(null),d(null)}}>${vt(n).map(b=>_`<option value=${b.id}>${b.name}</option>`)}</select></${Z}>
      <${Z} label="Lot de café vert"><select value=${(f==null?void 0:f.id)||""} onChange=${b=>d(b.target.value)}>${u.length?u.map(b=>_`<option value=${b.id}>${b.ref}, ${ye(b.gramsLeft)}</option>`):_`<option value="">Aucun sac disponible</option>`}</select></${Z}>
      <${Z} label="Charge en kg"><input type="number" inputmode="decimal" min="1" max="12" step="0.5" value=${c} onInput=${b=>{l(+b.target.value),o(null)}}/></${Z}>
      <dl class="facts">
        <div><dt>Vidage visé</dt><dd>${m.dropTemp} °C à ${Fn(m.duration)}</dd></div>
        <div><dt>Sortie estimée</dt><dd>${ye(Math.round(c*(1-Li(m.dropTemp,m.duration-m.fcAt)/100)*100)*10)}</dd></div>
        <div><dt>Il manque</dt><dd class=${p.missing?"alert":""}>${p.missing?ye(p.missing):"rien"}</dd></div>
      </dl>
      <button class="btn" onClick=${v}>Charger le tambour</button>
    </section>
  </div>`}function BA({st:n,live:e}){let t=me(n,e.coffeeId),{sim:i,profile:s}=e,r=i.turn?Ka(e.curve).at(-1):null,a=s.curve.findIndex(f=>f[0]>=i.s),o=a>=0&&i.turn?i.tp-s.curve[a][1]:null,c=i.fcAt!==null?i.s-i.fcAt:0,l=Li(i.tp,c),u=Math.round(e.grams*(1-l/100)/10)*10,h=()=>ce(()=>bv({coffeeId:e.coffeeId,greenLotId:e.lotId,charge:e.grams,curve:e.curve,duration:i.s,fcAt:i.fcAt,dropTemp:Math.round(i.tp),planId:e.planId}),f=>(ja(),`Fournée ${f.code} enregistrée : ${ye(f.out)} en rayon.`)),d=async()=>{i.fcAt===null&&!await fn({title:"Vider avant le premier craquement ?",body:"Le café sera sous-développé : herbacé et acide.",ok:"Vider quand même"})||Qf()};return _`<div class="roast-grid">
    <section class="panel chart-panel">
      <header><h2>${t.short}, ${ye(e.grams)}</h2><${Ps}/></header>
      <${fs} curve=${e.curve} refCurve=${s} marks=${e.marks}/>
    </section>
    <section class="panel monitor">
      <div class="big-temp"><output>${Math.round(i.tp)}<small>°C</small></output><span style=${`--c:${Us(ep(e),1.2)}`}>${Y_(e)}</span></div>
      <dl class="gauges">
        <div><dt>Temps</dt><dd>${Fn(i.s)}</dd></div>
        <div><dt>Montée</dt><dd>${r==null?"—":Jt(r)}<small> °C/min</small></dd></div>
        <div><dt>Écart au profil</dt><dd class=${o!=null&&Math.abs(o)>6?"alert":""}>${o==null?"—":(o>0?"+":"")+Jt(o)+" °"}</dd></div>
        <div><dt>Développement</dt><dd>${i.fcAt===null?"—":`${Math.round(c/i.s*100)} %`}</dd></div>
      </dl>
      <div class="witness"><${$s} degree=${ep(e)} count=${26} size=${.11} seed=${3}/><span>Témoin</span></div>
      ${e.dropped?_`<div class="result">
          <dl class="facts">
            <div><dt>Entré</dt><dd>${ye(e.grams)}</dd></div>
            <div><dt>Perte au feu</dt><dd>${Jt(l)} %</dd></div>
            <div><dt>Sorti</dt><dd class="strong">${ye(u)}</dd></div>
          </dl>
          <div class="row actions"><button class="btn" onClick=${h}>Enregistrer le lot</button>
          <button class="btn ghost" onClick=${async()=>{await fn({title:"Jeter cette fournée ?",body:"La courbe est perdue et aucun lot n’est créé.",ok:"Jeter"})&&ja()}}>Jeter</button></div>
        </div>`:_`
        <div class="gas">
          <label><span>Gaz ${Math.round(e.gas)} %</span><input type="range" min="0" max="100" value=${e.gas} style=${`--p:${e.gas}%`} onInput=${f=>W_(+f.target.value)}/></label>
          <label class="check"><input type="checkbox" checked=${e.follow} onChange=${f=>q_(f.target.checked)}/>Suivre le profil</label>
          <div class="seg" role="group" aria-label="Vitesse de la simulation">${[1,15,60].map(f=>_`<button aria-pressed=${e.speed===f} onClick=${()=>X_(f)}>×${f}</button>`)}</div>
        </div>
        <div class="row actions">
          <button class="btn ghost" onClick=${j_} disabled=${!i.turn||i.tp<180}>Premier craquement</button>
          <button class="btn" onClick=${d} disabled=${i.s<60}>Vider le tambour</button>
        </div>
        <button class="link danger-link" onClick=${async()=>{await fn({title:"Abandonner la fournée ?",body:"Rien ne sera enregistré et le café vert reste compté dans le sac.",ok:"Abandonner"})&&ja()}}>Abandonner</button>`}
    </section>
  </div>`}function zA({st:n,onPick:e}){let[t,i]=H({date:Mi(),time:"09:00",coffeeId:"marsac",charge:10}),s=n.planned.filter(o=>o.date>=J()).sort((o,c)=>o.date.localeCompare(c.date)||o.at-c.at).slice(0,8),r=o=>{o.preventDefault();let[c,l]=t.time.split(":").map(Number);ce(()=>Mv({date:t.date,at:c*60+l,coffeeId:t.coffeeId,charge:t.charge*1e3}),"Fournée ajoutée au planning.")},a=o=>c=>i({...t,[o]:o==="charge"?+c.target.value:c.target.value});return _`<section class="panel">
    <header><h2>Planning du tambour</h2><span class="muted">25 min par fournée</span></header>
    <ul class="plan">${!s.length&&_`<li class="empty">Aucune fournée prévue.</li>`}
      ${s.map(o=>_`<li key=${o.id}><time>${Ke(Bt(o.date))} ${Dt(o.at)}</time><strong>${me(n,o.coffeeId).short}</strong><span>${ye(o.charge)}</span>
        <button class="btn sm ghost" disabled=${!!Xa()} onClick=${()=>e(o)}>Préparer</button>
        <button class="icon-btn" aria-label="Retirer du planning" onClick=${()=>ce(()=>rd(o.id),"Retirée du planning.",{undoable:!0})}>×</button></li>`)}</ul>
    <form class="plan-form" onSubmit=${r}>
      <${Z} label="Jour"><input type="date" value=${t.date} min=${J()} onInput=${a("date")}/></${Z}>
      <${Z} label="Heure"><input type="time" value=${t.time} onInput=${a("time")}/></${Z}>
      <${Z} label="Café"><select value=${t.coffeeId} onChange=${a("coffeeId")}>${vt(n).map(o=>_`<option value=${o.id}>${o.short}</option>`)}</select></${Z}>
      <${Z} label="kg"><input type="number" min="1" max="12" step="0.5" value=${t.charge} onInput=${a("charge")}/></${Z}>
      <button class="btn ghost" type="submit">Planifier</button>
    </form>
  </section>`}function VA({st:n,id:e}){let[t,i]=H(""),[s,r]=H(14),[a,o]=H([]),[c,l]=H(e||null),[u,h]=H({score:"",note:""}),d=n.roasts.filter(y=>!t||y.coffeeId===t),[f,m]=or(d,[["pick","Comparer"],["code","Lot",y=>y.code],["coffee","Café",y=>me(n,y.coffeeId).short],["date","Date",y=>y.date+String(y.at).padStart(4,"0")],["by","Par",y=>Ht(y.by)],["charge","Entré",y=>y.charge,"num"],["out","Sorti",y=>y.out,"num"],["loss","Perte",y=>y.loss,"num"],["drop","Vidage",y=>y.dropTemp,"num"],["score","Note",y=>{var T;return((T=y.cupping)==null?void 0:T.score)||0},"num"]],"date",-1),p=a.map(y=>Ln(n,y)).filter(Boolean),v=y=>o(T=>T.includes(y)?T.filter(E=>E!==y):[...T.slice(-2),y]),g=c&&Ln(n,c),b=n.profiles.find(y=>{var T;return y.coffeeId===(((T=p[0])==null?void 0:T.coffeeId)||t||"huila")}),M=()=>wn("fournees.csv",[["Lot","Café","Date","Entré (g)","Sorti (g)","Perte %","Vidage °C","Durée s"],...d.map(y=>[y.code,me(n,y.coffeeId).short,y.date,y.charge,y.out,y.loss,y.dropTemp,y.duration])]);return _`
    ${p.length>0&&_`<section class="panel"><header><h2>Fournées superposées</h2><button class="link" onClick=${()=>o([])}>Vider la comparaison</button></header>
      <${Ps} items=${[...p.map((y,T)=>[`${y.code} ${me(n,y.coffeeId).short}, ${wt(y.date)}`,J_[T]]),["Profil de référence","rgba(246,238,227,.5)"]]}/>
      <div class="curve tall"><${fs} curve=${[]} refCurve=${b} extra=${p.map((y,T)=>({color:J_[T],curve:Or(n,y)}))} marks=${[]}/></div></section>`}
    <section class="panel">
      <header><h2>${d.length} fournées</h2><span class="row"><select class="mini" aria-label="Filtrer par café" value=${t} onChange=${y=>i(y.target.value)}><option value="">Tous les cafés</option>${n.coffees.map(y=>_`<option value=${y.id}>${y.short}</option>`)}</select><button class="btn sm ghost" onClick=${M}>CSV</button></span></header>
      <div class="scroll"><table class="tbl rows"><thead>${m}</thead><tbody>${f.slice(0,s).map(y=>_`<tr key=${y.id}>
        <td><input type="checkbox" class="pick" aria-label=${"Comparer "+y.code} checked=${a.includes(y.id)} onChange=${()=>v(y.id)}/></td>
        <td><button class="link" onClick=${()=>{var T,E;l(y.id),h({score:((T=y.cupping)==null?void 0:T.score)??"",note:((E=y.cupping)==null?void 0:E.note)??""})}}>${y.code}</button></td><td><span class="with-bean"><${Ct} coffee=${me(n,y.coffeeId)} size=${14}/>${me(n,y.coffeeId).short}</span></td><td>${wt(y.date)}</td><td>${Ht(y.by)}</td><td class="num">${ye(y.charge)}</td><td class="num">${ye(y.out)}</td><td class="num">${Jt(y.loss)} %</td><td class="num">${y.dropTemp} °C</td><td class="num">${y.cupping?Jt(y.cupping.score):"—"}</td></tr>`)}</tbody></table></div>
      ${d.length>s&&_`<button class="link more" onClick=${()=>r(s+30)}>Voir 30 de plus</button>`}
    </section>
    ${g&&_`<${ct} title=${`Fournée ${g.code}, ${me(n,g.coffeeId).short}`} onClose=${()=>l(null)} wide>
      <div class="stack"><p class="muted">${Ke(qe(g.date))} à ${Dt(g.at)}, par ${Ht(g.by)}. ${ye(g.charge)} entrés, ${ye(g.out)} sortis, ${Jt(g.loss)} % de perte, vidage à ${g.dropTemp} °C. Sac ${ir(n,g.greenLotId).ref}.</p>
      <${Ps}/><div class="curve"><${fs} curve=${Or(n,g)} refCurve=${n.profiles.find(y=>y.coffeeId===g.coffeeId)} marks=${fd(g)}/></div>
      <form class="inline-form" onSubmit=${y=>{y.preventDefault(),ce(()=>Gv(g.id,u.score===""?NaN:+u.score,u.note),"Dégustation notée.")}}>
        <label>Note sur 10<input type="number" min="0" max="10" step="0.1" value=${u.score} onInput=${y=>h({...u,score:y.target.value})}/></label>
        <label class="grow">Remarque<input value=${u.note} onInput=${y=>h({...u,note:y.target.value})}/></label><button class="btn sm" type="submit">Noter</button></form></div>
    </${ct}>`}`}function Z_({route:n}){let e=st(),t=kA(),[i,s]=H(null),r=["profils","fournees"].includes(n[1])?n[1]:"";return _`
    <${ol} value=${r} label="Torréfaction" onChange=${a=>rt("#/gestion/torrefaction"+(a?"/"+a:""))} tabs=${[["",t?"Conduite en cours":"Conduite"],["profils","Profils"],["fournees","Fournées passées"]]}/>
    ${r==="profils"?_`<${V_} st=${e}/>`:r==="fournees"?_`<${VA} st=${e} id=${n[2]}/>`:_`
      ${t?_`<${BA} st=${e} live=${t}/>`:_`<${OA} key=${(i==null?void 0:i.id)||"new"} st=${e} preset=${i}/>`}
      <${zA} st=${e} onPick=${a=>{s(a),scrollTo({top:0,behavior:"smooth"})}}/>`}`}var kA,J_,K_=He(()=>{bt();sn();pd();H_();vd();It();Vt();Vt();Rn();pt();kA=()=>{let[,n]=H(0);return _t(()=>gd(()=>n(e=>e+1)),[]),Xa()};J_=["#7fc4e8","#9ac585","#e88fb0"]});function Q_(){let n=st(),e=n.orders.filter(d=>d.status==="a_preparer"||d.status==="prete").sort((d,f)=>d.deliveryDate.localeCompare(f.deliveryDate)||d.number.localeCompare(f.number)),t=[...new Set(e.map(d=>d.deliveryDate))],[i,s]=H(null),[r,a]=H(null),o=t.includes(i)?i:t[0],c=e.filter(d=>d.deliveryDate===o),l=c.filter(d=>d.status==="a_preparer"),u=new Map;l.forEach(d=>d.lines.forEach(f=>{let m=`${f.coffeeId}|${f.format}|${f.grind}`,p=u.get(m)||{...f,qty:0};p.qty+=f.qty,u.set(m,p)}));let h=new Map;return l.forEach(d=>d.lines.forEach(f=>h.set(f.coffeeId,(h.get(f.coffeeId)||0)+f.format*f.qty))),o?_`
    <div class="toolbar"><div class="seg wrap" role="group" aria-label="Date de départ">${t.map(d=>_`<button key=${d} aria-pressed=${d===o} onClick=${()=>s(d)}>${Ke(qe(d))} · ${e.filter(f=>f.deliveryDate===d).length}</button>`)}</div>
      <button class="btn ghost" onClick=${()=>a({kind:"etiquettes",ids:c.map(d=>d.id)})}>Étiquettes (${c.reduce((d,f)=>d+f.lines.reduce((m,p)=>m+p.qty,0),0)})</button></div>
    <div class="cols prep-cols">
      <section class="panel">
        <header><h2>À peser</h2><span class="muted">${l.length?`pour ${xt(l.length,"commande")}`:"tout est prêt"}</span></header>
        <ul class="scoop">${[...h].map(([d,f])=>{let m=me(n,d),p=Lr(n,d);return _`<li key=${d}><${Ct} coffee=${m} size=${30}/><div><strong>${m.short}</strong><span class=${p<f?"late":""}>${ye(p)} en rayon${p<f?", il en manque":""}</span></div><output>${ye(f)}</output></li>`})}</ul>
        ${u.size>0&&_`<table class="tbl"><thead><tr><th>Café</th><th>Sac</th><th>Mouture</th><th class="num">Nombre</th></tr></thead><tbody>${[...u.values()].sort((d,f)=>d.coffeeId.localeCompare(f.coffeeId)).map(d=>_`<tr key=${d.coffeeId+d.format+d.grind}><td>${me(n,d.coffeeId).short}</td><td>${ye(d.format)}</td><td>${d.grind}</td><td class="num">× ${d.qty}</td></tr>`)}</tbody></table>`}
        <p class="note"><a href="#/gestion/torrefaction">Torréfier ce qui manque</a></p>
      </section>
      <section class="panel">
        <header><h2>Commandes du ${qe(o).replace(/^\S+ /,"")}</h2>${l.length>1&&_`<button class="btn sm" onClick=${()=>ce(()=>rl(l.map(d=>d.id)),d=>d.ko?`${d.ok} prêtes, ${d.ko} sans stock suffisant.`:`${xt(d.ok,"commande")} prêtes.`)}>Tout marquer prêt</button>`}</header>
        <ul class="packs">${c.map(d=>{let f=Ie(n,d.clientId),m=d.lines.filter((v,g)=>{var b;return(b=d.packed)==null?void 0:b[g]}).length,p=d.status==="prete";return _`<li key=${d.id} class=${p?"ready":""}>
          <header><div><a href=${"#/gestion/clients/"+f.id}><strong>${f.name}</strong></a><span>${d.number} · ${Gu(d.mode)}</span></div><${on} s=${d.status}/></header>
          <ul>${d.lines.map((v,g)=>{var b;return _`<li key=${g}><label><input type="checkbox" disabled=${p} checked=${p||!!((b=d.packed)!=null&&b[g])} onChange=${M=>ce(()=>jv(d.id,g,M.target.checked))}/><span>${v.qty} × ${kr(n,v)}</span></label></li>`})}</ul>
          <div class="row">${p?_`<button class="btn sm ghost" onClick=${()=>ce(()=>rr(d.id,"a_preparer"),`${d.number} remise à préparer.`,{undoable:!0})}>Rouvrir</button>`:_`<button class=${"btn sm"+(m===d.lines.length?"":" ghost")} onClick=${()=>ce(()=>rr(d.id,"prete"),`${d.number} prête.`,{undoable:!0})}>Prête${m&&m<d.lines.length?` (${m}/${d.lines.length})`:""}</button>`}
            <button class="link" onClick=${()=>a({kind:"bon",id:d.id})}>Bon de livraison</button></div></li>`})}</ul>
      </section>
    </div>
    ${r&&_`<${un} st=${n} doc=${r} onClose=${()=>a(null)}/>`}`:_`<p class="empty">Rien à préparer : toutes les commandes sont parties.</p>`}var ey=He(()=>{bt();sn();Ii();pt();It();Vt()});function tp({st:n,order:e,clientId:t,onClose:i}){let[s,r]=H(()=>e?{clientId:e.clientId,mode:e.mode,deliveryDate:e.deliveryDate,lines:e.lines.map(c=>({...c}))}:{clientId:t||"",mode:"velo",deliveryDate:ci(),lines:[{coffeeId:"marsac",format:1e3,qty:1,grind:"En grains"}]}),a=(c,l,u)=>r({...s,lines:s.lines.map((h,d)=>d===c?{...h,[l]:u}:h)}),o=c=>{c.preventDefault(),ce(()=>sd(e==null?void 0:e.id,s),e?"Commande modifiée.":"Commande créée.")&&i()};return _`<${ct} title=${e?`Modifier ${e.number}`:"Nouvelle commande"} onClose=${i} wide>
    <form onSubmit=${o} novalidate>
      <${Z} label="Client"><select value=${s.clientId} onChange=${c=>r({...s,clientId:c.target.value})}><option value="">Choisir…</option>${[...n.clients].sort((c,l)=>c.name.localeCompare(l.name)).map(c=>_`<option value=${c.id}>${c.name}${c.type==="pro"?" (pro)":""}</option>`)}</select></${Z}>
      <div class="two"><${Z} label="Réception"><select value=${s.mode} onChange=${c=>r({...s,mode:c.target.value})}>${Object.entries(yi).map(([c,l])=>_`<option value=${c}>${l}</option>`)}</select></${Z}>
      <${Z} label="Date"><input type="date" min=${J()} value=${s.deliveryDate} onInput=${c=>r({...s,deliveryDate:c.target.value})}/></${Z}></div>
      <div class="lines">${s.lines.map((c,l)=>_`<div class="line" key=${l}>
        <select aria-label="Café" value=${c.coffeeId} onChange=${u=>a(l,"coffeeId",u.target.value)}>${vt(n).map(u=>_`<option value=${u.id}>${u.short}</option>`)}</select>
        <select aria-label="Format" value=${c.format} onChange=${u=>a(l,"format",+u.target.value)}>${Vi.map(u=>_`<option value=${u}>${ye(u)}</option>`)}</select>
        <select aria-label="Mouture" value=${c.grind} onChange=${u=>a(l,"grind",u.target.value)}>${Hi.map(u=>_`<option value=${u}>${u}</option>`)}</select>
        <input aria-label="Quantité" type="number" min="1" max="50" value=${c.qty} onInput=${u=>a(l,"qty",+u.target.value)}/>
        <button type="button" class="icon-btn" aria-label="Retirer la ligne" onClick=${()=>r({...s,lines:s.lines.filter((u,h)=>h!==l)})}>×</button>
      </div>`)}</div>
      <button type="button" class="link" onClick=${()=>r({...s,lines:[...s.lines,{coffeeId:"huila",format:1e3,qty:1,grind:"En grains"}]})}>Ajouter un café</button>
      <div class="row end"><button type="button" class="btn ghost" onClick=${i}>Fermer</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  </${ct}>`}function GA({st:n,order:e,onClose:t,onEdit:i}){let s=Ie(n,e.clientId),[r,a]=H(null),o=n.invoices.find(u=>u.id===e.invoiceId),c=iy(e);if(r)return _`<${un} st=${n} doc=${r} onClose=${()=>a(null)}/>`;let l=async()=>{await fn({title:`Annuler ${e.number} ?`,body:"Le café réservé retourne en rayon et la facture est annulée.",ok:"Annuler la commande"})&&ce(()=>rr(e.id,"annulee"),"Commande annulée.",{undoable:!0})};return _`<${ct} title=${`${e.number}, ${s.name}`} onClose=${t}>
    <p><${on} s=${e.status}/> <span class="muted">${yi[e.mode]}, ${Bt(e.deliveryDate)}</span></p>
    <table class="tbl"><tbody>${e.lines.map(u=>_`<tr><td>${u.qty} × ${kr(n,u)}</td><td class="num">${ie(u.unit*u.qty)}</td></tr>`)}
      ${e.shipping>0&&_`<tr><td>Port</td><td class="num">${ie(e.shipping)}</td></tr>`}
      <tr><td><strong>Total TTC</strong></td><td class="num"><strong>${ie(ny(n,e))}</strong></td></tr></tbody></table>
    <p class="muted">${s.address?`${s.address}, ${s.zip} ${s.city}`:"Pas d’adresse"}<br/>${s.phone} ${s.email}</p>
    ${e.allocations.length>0&&_`<p class="muted">Pris sur ${e.allocations.map(u=>{var d;let h=Ln(n,(d=bi(n,u.batchId))==null?void 0:d.roastId);return`${h?h.code:"réserve"} (${ye(u.grams)})`}).join(", ")}.</p>`}
    ${e.note&&_`<p class="quoted">${e.note}</p>`}
    <div class="row">
      ${c&&_`<button class="btn" onClick=${()=>_d(e,c[0])}>${c[1]}</button>`}
      ${e.status==="prete"&&_`<button class="btn ghost" onClick=${()=>_d(e,"a_preparer")}>Remettre à préparer</button>`}
      ${o&&_`<button class="btn ghost" onClick=${()=>a({kind:"facture",id:o.id})}>Facture</button>`}
      <button class="btn ghost" onClick=${()=>a({kind:"bon",id:e.id})}>Bon de livraison</button>
      ${e.status==="a_preparer"&&!e.invoiceId&&_`<button class="btn ghost" onClick=${()=>i(e)}>Modifier</button>`}
      <button class="btn ghost" onClick=${()=>rt("#/gestion/clients/"+s.id)}>Fiche client</button>
      ${(e.status==="a_preparer"||e.status==="prete")&&_`<button class="link danger-link" onClick=${l}>Annuler la commande</button>`}
    </div>
  </${ct}>`}function sy({route:n}){let e=st(),[t,i]=H(ty),[s,r]=H(""),[a,o]=H(""),[c,l]=H(""),[u,h]=H(30),[d,f]=H(30),[m,p]=H([]),[v,g]=H(null),[b,M]=H(null),y=k=>{ty=k,i(k)},T=Ee(J(),-u),E=nn(s),x=k=>(!a||k.channel===a)&&(!E||nn(`${k.number} ${Ie(e,k.clientId).name} ${k.lines.map(Q=>kr(e,Q)).join(" ")}`).includes(E)),S=e.orders.filter(x),D=S.filter(k=>k.status==="a_preparer"),A=S.filter(k=>(!c||k.status===c)&&(E||!u||k.deliveryDate>=T)),[F,R]=or(A,[["pick","Choisir"],["number","Numéro",k=>k.number],["client","Client",k=>Ie(e,k.clientId).name],["what","Contenu"],["date","Livraison",k=>k.deliveryDate+k.number],["status","Statut",k=>xi[k.status]],["total","TTC",k=>$i(e,k),"num"]],"date",-1),L=k=>Q=>{Q.preventDefault(),M(null);let pe=Ci(e,Q.dataTransfer.getData("text/plain"));pe&&pe.status!==k&&_d(pe,k)},N=k=>{let Q=Ie(e,k.clientId),pe=iy(k);return _`<li key=${k.id} draggable=${k.status!=="livree"} onDragStart=${fe=>{fe.dataTransfer.setData("text/plain",k.id),fe.dataTransfer.effectAllowed="move"}}>
    <button class="card-open" onClick=${()=>rt("#/gestion/commandes/"+k.id)}><strong>${Q.name}</strong><span>${k.lines.map(fe=>`${fe.qty} × ${me(e,fe.coffeeId).short} ${ye(fe.format)}`).join(", ")}</span>
    <span class="meta">${k.number}<em>${k.status==="livree"?wt(k.deliveryDate):Ke(Bt(k.deliveryDate))}</em></span></button>
    ${pe&&_`<button class="btn sm ghost" onClick=${()=>_d(k,pe[0])}>${pe[1]}</button>`}
  </li>`},V=n[1]&&Ci(e,n[1]),U=()=>rt("#/gestion/commandes"),B=m.filter(k=>Ci(e,k)),j=()=>wn("commandes.csv",[["Numéro","Client","Commandée","Livraison","Origine","Statut","Poids (g)","TTC"],...(B.length?B.map(k=>Ci(e,k)):F).map(k=>[k.number,Ie(e,k.clientId).name,k.date,k.deliveryDate,nl[k.channel],xi[k.status],Tn(k.lines),Zt($i(e,k))])]);return _`
    <div class="toolbar">
      <input type="search" placeholder="Client, numéro ou café" aria-label="Chercher une commande" value=${s} onInput=${k=>r(k.target.value)}/>
      <select aria-label="Origine" value=${a} onChange=${k=>o(k.target.value)}><option value="">Toutes origines</option>${Object.entries(nl).map(([k,Q])=>_`<option value=${k}>${Q}</option>`)}</select>
      ${t==="list"&&_`<select aria-label="Statut" value=${c} onChange=${k=>l(k.target.value)}><option value="">Tous statuts</option>${Object.entries(xi).map(([k,Q])=>_`<option value=${k}>${Q}</option>`)}</select>
        <select aria-label="Période" value=${String(u)} onChange=${k=>h(+k.target.value)}><option value="30">30 jours</option><option value="90">3 mois</option><option value="365">12 mois</option><option value="0">Depuis toujours</option></select>`}
      <div class="seg" role="group" aria-label="Affichage"><button aria-pressed=${t==="board"} onClick=${()=>y("board")}>Tableau</button><button aria-pressed=${t==="list"} onClick=${()=>y("list")}>Liste</button></div>
      <button class="btn" onClick=${()=>g({})}>Nouvelle commande</button>
    </div>
    ${t==="board"?_`<div class="board">${Wu.map(k=>{let Q=S.filter(fe=>fe.status===k).sort((fe,$e)=>fe.deliveryDate.localeCompare($e.deliveryDate)||fe.number.localeCompare($e.number)),pe=Q.length;return k==="livree"&&(Q=Q.slice(-7).reverse()),_`<section key=${k} class=${b===k?"over":""} onDragOver=${fe=>{fe.preventDefault(),M(k)}} onDragLeave=${fe=>!fe.currentTarget.contains(fe.relatedTarget)&&M(null)} onDrop=${L(k)}>
        <header><h2>${xi[k]}</h2><span>${pe}</span></header>
        ${k==="a_preparer"&&D.length>1&&_`<button class="btn sm ghost wide" onClick=${()=>ce(()=>rl(D.map(fe=>fe.id)),fe=>fe.ko?`${fe.ok} prêtes, ${fe.ko} sans stock suffisant.`:`${xt(fe.ok,"commande")} prêtes.`)}>Tout préparer</button>`}
        <ul>${Q.map(N)}${!Q.length&&_`<li class="empty">Rien ici.</li>`}</ul>
        ${pe>Q.length&&_`<button class="link more" onClick=${()=>{l(k),y("list")}}>Voir les ${pe} livrées</button>`}
      </section>`})}</div>`:_`<section class="panel">
      <header><h2>${F.length} commandes · ${ie(F.filter(k=>k.status!=="annulee").reduce((k,Q)=>k+$i(e,Q),0))}</h2><span class="row">
        ${B.length>0&&_`<button class="btn sm" onClick=${()=>{ce(()=>rl(B),k=>`${k.ok} prêtes${k.ko?`, ${k.ko} impossibles`:""}.`),p([])}}>Marquer ${B.length} prêtes</button><button class="link" onClick=${()=>p([])}>Désélectionner</button>`}
        <button class="btn sm ghost" onClick=${j}>CSV</button></span></header>
      <div class="scroll"><table class="tbl rows"><thead>${R}</thead>
      <tbody>${F.slice(0,d).map(k=>_`<tr key=${k.id}><td><input type="checkbox" class="pick" aria-label=${"Choisir "+k.number} checked=${B.includes(k.id)} onChange=${Q=>p(Q.target.checked?[...B,k.id]:B.filter(pe=>pe!==k.id))}/></td><td><a href=${"#/gestion/commandes/"+k.id}>${k.number}</a></td><td>${Ie(e,k.clientId).name}</td><td><span class="with-bean"><${Ct} coffee=${me(e,k.lines[0].coffeeId)} size=${14}/>${k.lines.map(Q=>`${Q.qty} × ${me(e,Q.coffeeId).short}`).join(", ")}</span></td><td>${wt(k.deliveryDate)}</td><td><${on} s=${k.status}/></td><td class="num">${ie(ny(e,k))}</td></tr>`)}</tbody></table>
      ${!F.length&&_`<p class="empty">Aucune commande ne correspond.</p>`}</div>
      ${F.length>d&&_`<button class="link more" onClick=${()=>f(d+50)}>Voir plus (${F.length-d})</button>`}</section>`}
    ${V&&!v&&_`<${GA} st=${e} order=${V} onClose=${U} onEdit=${k=>g({order:k})}/>`}
    ${v&&_`<${tp} st=${e} order=${v.order} onClose=${()=>g(null)}/>`}`}var ny,HA,iy,_d,ty,np=He(()=>{bt();sn();Ii();pt();It();Vt();ny=(n,e)=>$i(n,e),HA={a_preparer:["prete","Préparer"],prete:["en_livraison","Expédier"],en_livraison:["livree","Livrée"]},iy=n=>n.status==="prete"&&n.mode==="retrait"?["livree","Retirée"]:HA[n.status],_d=(n,e)=>ce(()=>rr(n.id,e),`${n.number} : ${xi[e].toLowerCase()}.`,{undoable:!0});ty="board"});function WA({st:n,sub:e,onClose:t}){let[i,s]=H({coffeeId:e.coffeeId,format:e.format,grind:e.grind,every:e.every,mode:e.mode,nextDate:e.nextDate}),r=(c,l)=>u=>s({...i,[c]:l?+u.target.value:u.target.value}),a=c=>{c.preventDefault(),ce(()=>{if(i.nextDate<J())throw new Error("La prochaine date est passée.");ed(e.id,{...i,nextDate:An(i.nextDate)})},"Abonnement modifié.")&&t()},o=(c,l,u,h)=>_`<${Z} label=${c}><select value=${i[l]} onChange=${r(l,h)}>${u.map(([d,f])=>_`<option value=${d}>${f}</option>`)}</select></${Z}>`;return _`<${ct} title=${"Abonnement de "+Ie(n,e.clientId).name} onClose=${t}>
    <form onSubmit=${a}>
      ${o("Café","coffeeId",vt(n).map(c=>[c.id,c.name]))}
      <div class="two">${o("Poids","format",Vi.map(c=>[c,ye(c)]),!0)}${o("Mouture","grind",Hi.map(c=>[c,c]))}</div>
      <div class="two">${o("Rythme","every",Dr.map(c=>[c,xt(c,"semaine")]),!0)}${o("Réception","mode",Object.entries(yi))}</div>
      <${Z} label="Prochaine livraison" hint="Ramenée au jour de tournée suivant."><input type="date" min=${J()} value=${i.nextDate} onInput=${r("nextDate")}/></${Z}>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  </${ct}>`}function ry(){let n=st(),[e,t]=H(null),[i,s]=H(""),[r,a]=H(!1),o=Ee(J(),28),c={};n.subscriptions.filter(m=>!m.paused).forEach(m=>ls(m,6).filter(p=>p<=o).forEach(p=>(c[p]||(c[p]=[])).push(m)));let l=sl(n),u=n.subscriptions.filter(m=>!m.paused),h=Math.round(u.reduce((m,p)=>m+ei(n,p).total*52/12/p.every,0)),d=n.subscriptions.filter(m=>nn(Ie(n,m.clientId).name).includes(nn(i))).sort((m,p)=>m.nextDate.localeCompare(p.nextDate)),f=e&&n.subscriptions.find(m=>m.id===e);return _`
    <div class="toolbar">
      <p class="grow"><strong>${xt(u.length,"abonnement")}</strong> <span class="muted">actifs, environ ${ie(h)} TTC par mois</span></p>
      <button class="btn ghost" onClick=${()=>wn("abonnes.csv",[["Client","Café","Poids (g)","Mouture","Toutes les n semaines","Prochaine","Par envoi"],...n.subscriptions.map(m=>[Ie(n,m.clientId).name,me(n,m.coffeeId).short,m.format,m.grind,m.every,m.nextDate,Zt(ei(n,m).total)])])}>CSV</button>
      <button class="btn" disabled=${!l.length} onClick=${()=>ce(()=>nd(),m=>`${xt(m,"colis","colis")} créés dans les commandes.`)}>${l.length?`Préparer ${xt(l.length,"expédition")}`:"Expéditions à jour"}</button>
    </div>
    <div class="cols">
      <section class="panel">
        <header><h2>Quatre prochaines semaines</h2></header>
        <ul class="agenda">${Object.keys(c).sort().slice(0,r?void 0:5).map(m=>{let p=c[m].reduce((v,g)=>v+g.format,0);return _`<li key=${m}>
          <div class="day"><strong>${Ke(wt(m))}</strong><span>${ye(p)}</span></div>
          <ul>${c[m].map(v=>_`<li key=${v.id}><button onClick=${()=>t(v.id)}><span>${Ie(n,v.clientId).name}</span><em><${Ct} coffee=${me(n,Bn(n,v,m))} size=${13}/>${me(n,Bn(n,v,m)).short}, ${ye(v.format)}</em></button></li>`)}</ul>
        </li>`})}</ul>
        ${Object.keys(c).length>5&&_`<button class="link more" onClick=${()=>a(!r)}>${r?"Réduire":`Voir les ${Object.keys(c).length} dates`}</button>`}
      </section>
      <section class="panel">
        <header><h2>Abonnés</h2><input type="search" class="mini" placeholder="Nom" aria-label="Chercher un abonné" value=${i} onInput=${m=>s(m.target.value)}/></header>
        <ul class="subs">${d.map(m=>{let p=Ie(n,m.clientId);return _`<li key=${m.id} class=${m.paused?"paused":""}>
          <div><button class="link" onClick=${()=>rt("#/gestion/clients/"+p.id)}>${p.name}</button><span>${m.plan==="rotation"?"Rotation":m.plan==="surprise"?"Au choix de Nadia":me(n,m.coffeeId).short}, ${ye(m.format)}, ${m.grind.toLowerCase()}, ${m.every===1?"chaque semaine":`toutes les ${m.every} semaines`}</span>
          <span>${m.paused?"En pause":`Prochaine : ${wt(m.nextDate)}`}, ${ie(ei(n,m).total)}</span></div>
          <div class="row"><button class="btn sm ghost" onClick=${()=>t(m.id)}>Modifier</button>
          <button class="btn sm ghost" onClick=${()=>ce(()=>zr(m.id,!m.paused),m.paused?"Abonnement repris.":"Abonnement en pause.",{undoable:!0})}>${m.paused?"Reprendre":"Pause"}</button>
          <button class="icon-btn" aria-label=${"Supprimer l’abonnement de "+p.name} onClick=${async()=>{await fn({title:"Supprimer cet abonnement ?",body:`${p.name} ne recevra plus de colis.`})&&ce(()=>td(m.id),"Abonnement supprimé.",{undoable:!0})}}>×</button></div>
        </li>`})}</ul>
        ${!d.length&&_`<p class="empty">Aucun abonné à ce nom.</p>`}
      </section>
    </div>
    ${f&&_`<${WA} st=${n} sub=${f} onClose=${()=>t(null)}/>`}
    <section class="panel"><header><h2>Ceux qui sont partis</h2><span class="muted">${n.ended.length} en quatorze mois</span></header>
      <div class="scroll"><table class="tbl"><thead><tr><th>Client</th><th>Abonné</th><th>Café</th><th>Raison</th></tr></thead><tbody>${[...n.ended].sort((m,p)=>p.until.localeCompare(m.until)).map(m=>_`<tr key=${m.clientId+m.until}><td><a href=${"#/gestion/clients/"+m.clientId}>${Ie(n,m.clientId).name}</a></td><td>du ${wt(m.since)} au ${wt(m.until)}</td><td>${me(n,m.coffeeId).short}, ${ye(m.format)}</td><td>${m.reason}</td></tr>`)}</tbody></table></div></section>`}var ay=He(()=>{bt();sn();pt();It();Vt()});function XA({st:n,tour:e}){let t=e?e.stops.map(r=>n.orders.find(a=>a.id===r)).map(r=>({o:r,p:qA(Ie(n,r.clientId))})):[],i=[ip,...t.map(r=>r.p),ip],s=i.slice(1).reduce((r,a,o)=>r+Math.hypot(a[0]-i[o][0],a[1]-i[o][1]),0)*.033*1.3;return _`<figure class="map">
    <svg viewBox="30 15 320 265" role="img" aria-label=${e?`Plan de la tournée, ${e.stops.length} arrêts`:"Plan de Paris"}>
      <path class="city" d="M105 45 L175 25 L268 30 L318 62 L332 128 L345 190 L312 215 L282 214 L250 262 L190 258 L150 270 L100 240 L62 212 L40 170 L46 128 L84 100 Z"/>
      <path class="seine" d="M338 214 C300 200 268 190 244 172 S206 146 180 144 S134 128 112 138 S78 166 76 190 S62 218 40 224"/>
      ${t.length>0&&_`<polyline class="route" points=${i.map(r=>r.join(",")).join(" ")}/>`}
      <g transform=${`translate(${ip})`}><circle r="8" class="home"/><text y="3.5">M</text></g>
      ${t.map(({o:r,p:a},o)=>_`<g key=${r.id} transform=${`translate(${a})`}><circle r="8" class=${"stop "+r.status}/><text y="3.5">${o+1}</text></g>`)}
    </svg>
    <figcaption>${e?`Environ ${s.toFixed(1).replace(".",",")} km depuis la brûlerie (M)`:"Plan schématique"}</figcaption>
  </figure>`}function ly({route:n}){let e=st(),t=[...e.tours].sort((T,E)=>T.date.localeCompare(E.date)),i=t.filter(T=>T.status!=="terminee"),s=t.filter(T=>T.status==="terminee").reverse(),[r,a]=H(n[1]||null),[o,c]=H(null),[l,u]=H(!1),h=t.find(T=>T.id===r)||i[0]||t.at(-1),[d,f]=H(()=>{let T=An();for(;e.tours.some(E=>E.date===T);)T=An(jA(T));return T}),[m,p]=H(null),v=e.orders.filter(T=>T.mode==="velo"&&!T.tourId&&!["livree","annulee"].includes(T.status)),g=h&&h.status==="prevue",b=T=>E=>{E.dataTransfer.setData("text/plain",T),E.dataTransfer.effectAllowed="move"},M=T=>E=>{E.preventDefault(),E.stopPropagation(),p(null);let x=E.dataTransfer.getData("text/plain");x&&g&&ce(()=>Ha(x,h.id,T),"Tournée mise à jour.",{undoable:!0})},y=T=>E=>{E.preventDefault(),E.stopPropagation(),p(T)};return _`
    <div class="tour-tabs">${[...t.filter(T=>T.status==="terminee").slice(-2),...i,...(h==null?void 0:h.status)==="terminee"&&!s.slice(0,2).includes(h)?[h]:[]].sort((T,E)=>T.date.localeCompare(E.date)).map(T=>_`<button key=${T.id} aria-pressed=${(h==null?void 0:h.id)===T.id} onClick=${()=>a(T.id)}><strong>${Ke(wt(T.date))}</strong><span>${xt(T.stops.length,"arrêt")}, ${{prevue:"prévue",en_cours:"en route",terminee:"terminée"}[T.status]}</span></button>`)}
      <form class="new-tour" onSubmit=${T=>{T.preventDefault();let E=ce(()=>Sv(d,"yanis"),"Tournée créée.");E&&a(E)}}>
        <input type="date" aria-label="Jour de la nouvelle tournée" min=${J()} value=${d} onInput=${T=>f(T.target.value)}/><button class="btn ghost" type="submit">Nouvelle tournée</button></form>
    </div>
    ${h?_`<div class="cols wide-left">
      <section class="panel" onDragOver=${y("end")} onDrop=${M(void 0)}>
        <header><h2>${Ke(qe(h.date))}</h2><span class="muted">${Ht(h.driver)} en vélo cargo, départ ${Dt(h.start)}</span></header>
        <ol class="stops">${h.stops.map((T,E)=>{var D,A;let x=e.orders.find(F=>F.id===T),S=Ie(e,x.clientId);return _`
          <li key=${T} class=${m===E?"over":""} draggable=${g} onDragStart=${b(T)} onDragOver=${y(E)} onDrop=${M(E)}>
            <span class="rank">${E+1}</span><time>${Dt(h.start+E*30)}</time>
            <div><strong>${S.name}</strong><span>${S.address}, ${S.zip}</span><span><button class="link" onClick=${()=>c({kind:"bon",id:x.id})}>${x.number}</button>, ${ye(Tn(x.lines))}${(D=S.pro)!=null&&D.hours?" · "+S.pro.hours:(A=S.prefs)!=null&&A.note?" · "+S.prefs.note:""}</span></div>
            <div class="row">
              <${on} s=${x.status}/>
              ${g&&_`<button class="icon-btn" aria-label=${"Monter "+S.name} disabled=${E===0} onClick=${()=>ce(()=>Ha(T,h.id,E-1))}>↑</button>
                <button class="icon-btn" aria-label=${"Descendre "+S.name} disabled=${E===h.stops.length-1} onClick=${()=>ce(()=>Ha(T,h.id,E+1))}>↓</button>
                <button class="icon-btn" aria-label=${"Retirer "+S.name+" de la tournée"} onClick=${()=>ce(()=>Ha(T,null),"Arrêt retiré.",{undoable:!0})}>×</button>`}
              ${g&&x.status==="a_preparer"&&_`<button class="btn sm ghost" onClick=${()=>ce(()=>rr(T,"prete"),`${x.number} prête.`,{undoable:!0})}>Préparer</button>`}
              ${h.status==="en_cours"&&x.status==="en_livraison"&&_`<button class="btn sm" onClick=${()=>ce(()=>wv(h.id,T),`${S.name} : livré.`)}>Livré</button>`}
            </div>
          </li>`})}
          ${!h.stops.length&&_`<li class="empty">Glissez ici les commandes à livrer, ou ajoutez-les ci-dessous.</li>`}
        </ol>
        <div class="row">
          ${h.status==="prevue"&&_`<button class="btn" disabled=${!h.stops.length} onClick=${()=>ce(()=>Av(h.id),"Bonne route. Les clients voient leur commande en livraison.")}>Partir en tournée</button>
          <button class="link danger-link" onClick=${async()=>{await fn({title:"Supprimer la tournée ?",body:"Ses commandes redeviennent à planifier."})&&ce(()=>Tv(h.id),"Tournée supprimée.",{undoable:!0})}}>Supprimer</button>`}
        </div>
        ${g&&_`<h3 class="sub-h">À planifier</h3>
          <ul class="loose">${v.map(T=>{let E=Ie(e,T.clientId);return _`<li key=${T.id} draggable="true" onDragStart=${b(T.id)}><div><strong>${E.name}</strong><span>${T.number}, ${Bt(T.deliveryDate)}, ${E.zip}</span></div><button class="btn sm ghost" onClick=${()=>ce(()=>Ha(T.id,h.id),`${E.name} ajouté à la tournée.`,{undoable:!0})}>Ajouter</button></li>`})}
          ${!v.length&&_`<li class="empty">Tout est planifié.</li>`}</ul>`}
      </section>
      <section class="panel map-panel"><${XA} st=${e} tour=${h}/></section>
    </div>`:_`<p class="empty">Aucune tournée. Créez-en une.</p>`}
    <section class="panel"><header><h2>Tournées faites</h2><span class="muted">${s.length} sur les dix dernières semaines</span></header>
      <div class="scroll"><table class="tbl rows"><thead><tr><th>Jour</th><th>Par</th><th class="num">Arrêts</th><th class="num">Poids</th><th class="num">Distance</th></tr></thead><tbody>${s.slice(0,l?void 0:8).map(T=>_`<tr key=${T.id}><td><button class="link" onClick=${()=>{a(T.id),scrollTo({top:0})}}>${Ke(wt(T.date))}</button></td><td>${Ht(T.driver)}</td><td class="num">${T.stops.length}</td><td class="num">${ye(T.stops.reduce((E,x)=>E+Tn(Ci(e,x).lines),0))}</td><td class="num">${String(T.km||"").replace(".",",")} km</td></tr>`)}</tbody></table></div>
      ${s.length>8&&_`<button class="link more" onClick=${()=>u(!l)}>${l?"Réduire":`Voir les ${s.length} tournées`}</button>`}</section>
    ${o&&_`<${un} st=${e} doc=${o} onClose=${()=>c(null)}/>`}`}var oy,ip,qA,jA,cy=He(()=>{bt();sn();Ii();pt();It();Vt();oy={1:[186,138],2:[197,119],3:[222,128],4:[220,150],5:[208,185],6:[174,176],7:[132,156],8:[138,105],9:[185,92],10:[228,92],11:[258,138],12:[288,196],13:[226,228],14:[164,224],15:[106,204],16:[62,148],17:[125,65],18:[197,52],19:[272,70],20:[300,128]},ip=[262,134],qA=(n,e)=>{let t=+String(n.zip).slice(3)||11,[i,s]=oy[t]||oy[11],r=[...n.id].reduce((a,o)=>a+o.charCodeAt(0),0);return[i+r%17-8,s+r*7%15-7]};jA=n=>{let e=new Date(n+"T12:00");return e.setDate(e.getDate()+1),e.toISOString().slice(0,10)}});function YA({st:n,quote:e,request:t,onClose:i}){let s=t?Math.round(t.kg):2,[r,a]=H(()=>e?e.lines.map(d=>({...d})):[{coffeeId:"marsac",format:1e3,qty:s,grind:"En grains",unit:me(n,"marsac").pro}]),[o,c]=H((e==null?void 0:e.note)??"Livraison à vélo comprise. Réglage de votre moulin à la première livraison."),l=(d,f)=>a(r.map((m,p)=>p===d?{...m,...f}:m)),u=Qn(r,0,"ht"),h=d=>{let f=ce(()=>$v(e==null?void 0:e.id,{lines:r,note:o,requestId:t==null?void 0:t.id,clientId:t==null?void 0:t.clientId}));f&&(d&&ce(()=>$f((e==null?void 0:e.id)||f),"Devis envoyé : il est dans l’espace du client."),i())};return _`<${ct} title=${e?"Devis "+e.number:"Devis pour "+t.name} onClose=${i} wide>
    <div class="stack">
      <div class="lines">${r.map((d,f)=>_`<div class="line quote" key=${f}>
        <select aria-label="Café" value=${d.coffeeId} onChange=${m=>l(f,{coffeeId:m.target.value,unit:me(n,m.target.value).pro})}>${vt(n).map(m=>_`<option value=${m.id}>${m.short}</option>`)}</select>
        <label>kg<input type="number" min="1" value=${d.qty} onInput=${m=>l(f,{qty:+m.target.value})}/></label>
        <label>€ HT/kg<input type="number" min="0" step="0.5" value=${d.unit/100} onInput=${m=>l(f,{unit:Math.round(+m.target.value*100)})}/></label>
        <button type="button" class="icon-btn" aria-label="Retirer la ligne" onClick=${()=>a(r.filter((m,p)=>p!==f))}>×</button>
      </div>`)}</div>
      <button type="button" class="link" onClick=${()=>a([...r,{coffeeId:"huila",format:1e3,qty:1,grind:"En grains",unit:me(n,"huila").pro}])}>Ajouter un café</button>
      <${Z} label="Mot joint"><textarea rows="2" value=${o} onInput=${d=>c(d.target.value)}></textarea></${Z}>
      <p class="quote-total"><strong>${ie(u.ttc)} TTC</strong><span class="muted">${ie(u.ht)} HT, TVA ${ie(u.tva)}</span></p>
      <div class="row end"><button class="btn ghost" onClick=${()=>h(!1)}>Garder en brouillon</button><button class="btn" onClick=${()=>h(!0)}>Envoyer au client</button></div>
    </div>
  </${ct}>`}function JA({st:n}){let[e,t]=H(null),[i,s]=H(null),r={nouvelle:0,devis:1,gagnee:2,perdue:3},a=[...n.requests].sort((l,u)=>r[l.status]-r[u.status]||u.date.localeCompare(l.date)),o=[...n.quotes].sort((l,u)=>u.date.localeCompare(l.date)),c=l=>{var u,h;return(l.clientId?(u=Ie(n,l.clientId))==null?void 0:u.name:(h=n.requests.find(d=>d.id===l.requestId))==null?void 0:h.name)||"Prospect"};return _`<div class="cols">
    <section class="panel"><header><h2>Demandes reçues</h2><span class="muted">${a.filter(l=>l.status==="gagnee").length} gagnées, ${a.filter(l=>l.status==="perdue").length} perdues</span></header>
      <ul class="requests">${a.map(l=>{let u=n.appointments.find(d=>d.requestId===l.id),h=n.quotes.find(d=>d.requestId===l.id);return _`<li key=${l.id}>
        <div class="o-head"><strong>${l.name}</strong><${on} s=${l.status}/><span class="muted">${Ke(Bt(l.date))}</span></div>
        <p>${l.contact}, ${l.kg} kg par semaine${l.coffees?`, ${l.coffees.toLowerCase()}`:""}. ${l.phone} ${l.email}</p>
        ${l.message&&_`<p class="quoted">${l.message}</p>`}
        ${u&&_`<p class="muted">Dégustation ${qe(u.date)} à ${Dt(u.at)}.</p>`}${l.lost&&_`<p class="muted">Perdue : ${l.lost}</p>`}
        <div class="row">${h?_`<button class="btn sm ghost" onClick=${()=>t({quote:h.id})}>Devis ${h.number}</button>`:l.status!=="perdue"&&_`<button class="btn sm" onClick=${()=>t({request:l.id})}>Préparer le devis</button>`}
          ${l.clientId&&_`<a class="btn sm ghost" href=${"#/gestion/clients/"+l.clientId}>Fiche</a>`}
          ${l.status!=="perdue"&&l.status!=="gagnee"&&_`<button class="btn sm ghost" onClick=${()=>ce(()=>Rv(l.id,"perdue"),"Demande classée.",{undoable:!0})}>Classer</button>`}
          <button class="icon-btn" aria-label=${"Supprimer la demande de "+l.name} onClick=${async()=>{await fn({title:"Supprimer cette demande ?",body:"Son rendez-vous et ses devis non acceptés partent avec."})&&ce(()=>Cv(l.id),"Demande supprimée.",{undoable:!0})}}>×</button>
        </div></li>`})}${!a.length&&_`<li class="empty">Aucune demande.</li>`}</ul></section>
    <section class="panel"><header><h2>Devis</h2></header>
      <ul class="quotes">${o.map(l=>_`<li key=${l.id}><button class="link" onClick=${()=>s({kind:"devis",id:l.id})}>${l.number}</button><span>${c(l)}<small>${Be(l.date)}${l.status==="envoye"?`, valable jusqu’au ${Be(l.validUntil)}`:""}</small></span><${on} s=${l.status}/><em>${ie(cs(l).ttc)}</em>
        ${(l.status==="brouillon"||l.status==="envoye")&&_`<button class="btn sm ghost" onClick=${()=>t({quote:l.id})}>Modifier</button>`}
        ${l.status==="brouillon"&&_`<button class="btn sm" onClick=${()=>ce(()=>$f(l.id),"Devis envoyé.")}>Envoyer</button>`}
        ${l.status!=="accepte"&&_`<button class="icon-btn" aria-label=${"Supprimer le devis "+l.number} onClick=${async()=>{await fn({title:`Supprimer ${l.number} ?`,body:"Le client ne le verra plus."})&&ce(()=>Iv(l.id),"Devis supprimé.",{undoable:!0})}}>×</button>`}</li>`)}</ul></section>
  </div>
  ${e&&_`<${YA} st=${n} quote=${n.quotes.find(l=>l.id===e.quote)} request=${n.requests.find(l=>{var u;return l.id===(e.request||((u=n.quotes.find(h=>h.id===e.quote))==null?void 0:u.requestId))})} onClose=${()=>t(null)}/>`}
  ${i&&_`<${un} st=${n} doc=${i} onClose=${()=>s(null)}/>`}`}function ZA(n,e){let t=[{date:e.since,text:e.pro?"Premier contact et ouverture du compte":"Premier passage",link:null}];return n.appointments.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.date,text:`${s.date>J()?"À venir : ":""}${s.report||s.prep||"Rendez-vous"}`,link:"#/gestion/planning"})),n.threads.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.messages[0].date,text:`Échange : ${s.subject}`,link:"#/gestion/messages/"+s.id})),n.notes.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.date,text:`Note de ${Ht(s.by)} : ${s.text}`,link:null})),n.quotes.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.date,text:`Devis ${s.number} ${s.status==="accepte"?"accepté":s.status==="refuse"?"refusé":"envoyé"}, ${ie(cs(s).ttc)}`,link:null})),n.credits.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.date,text:`Avoir ${s.number} de ${ie(s.ttc)} : ${s.reason}`,link:"#/gestion/factures/"+s.invoiceId})),n.ended.filter(s=>s.clientId===e.id).forEach(s=>t.push({date:s.until,text:`Fin d’abonnement : ${s.reason}`,link:null})),n.equipment.filter(s=>s.clientId===e.id).forEach(s=>s.log.forEach(r=>t.push({date:r.date,text:`${s.label} : ${r.text}`,link:"#/gestion/materiel/"+s.id}))),n.orders.filter(s=>s.clientId===e.id).slice(-14).forEach(s=>t.push({date:s.deliveryDate,text:`${s.number}, ${ye(Tn(s.lines))}, ${xi[s.status].toLowerCase()}`,link:"#/gestion/commandes/"+s.id})),t.sort((s,r)=>r.date.localeCompare(s.date))}function KA({st:n,c:e}){var L,N,V;let[t,i]=H("resume"),[s,r]=H(!1),[a,o]=H(!1),[c,l]=H(""),[u,h]=H(""),[d,f]=H(null),[m,p]=H(12),v=n.orders.filter(U=>U.clientId===e.id).sort((U,B)=>B.deliveryDate.localeCompare(U.deliveryDate)),g=n.invoices.filter(U=>U.clientId===e.id&&!U.cancelled).sort((U,B)=>B.date.localeCompare(U.date)),b=g.reduce((U,B)=>U+lt(n,B),0),M=g.reduce((U,B)=>U+B.ttc,0)-n.credits.filter(U=>U.clientId===e.id).reduce((U,B)=>U+B.ttc,0),y=n.subscriptions.find(U=>U.clientId===e.id),T=n.equipment.filter(U=>U.clientId===e.id),E=n.threads.filter(U=>U.clientId===e.id),x=n.notes.filter(U=>U.clientId===e.id).sort((U,B)=>B.date.localeCompare(U.date)),S=n.tasks.filter(U=>U.clientId===e.id&&!U.done),D=v.filter(U=>!["livree","annulee"].includes(U.status)).at(-1),A=n.appointments.filter(U=>U.clientId===e.id&&U.date>=J()).sort((U,B)=>U.date.localeCompare(B.date))[0],F=Array.from({length:12},(U,B)=>{let j=Wi(B-11);return{label:hn(j+"-15").toLocaleDateString("fr-FR",{month:"narrow"}),title:oi(j+"-15"),kg:v.filter(k=>k.status==="livree"&&k.deliveryDate.startsWith(j)).reduce((k,Q)=>k+Tn(Q.lines),0)/1e3}}),R=new Map;return v.forEach(U=>U.lines.forEach(B=>R.set(B.coffeeId,(R.get(B.coffeeId)||0)+B.format*B.qty))),_`<article class="panel md-fiche sheet">
    <header><a class="btn sm ghost back" href="#/gestion/clients">Retour</a><${Vn} name=${e.name} size=${48}/><div><h2>${e.name}</h2><p class="muted">${e.pro?`${e.contact}, ${e.pro.role.toLowerCase()} · ${e.pro.activity}`:`Particulier · client depuis ${oi(e.since)}`}</p></div>${e.pro&&_`<${on} s=${e.pro.status}/>`}</header>
    <div class="row"><button class="btn sm" onClick=${()=>r(!0)}>Nouvelle commande</button><button class="btn sm ghost" onClick=${()=>o(!0)}>Rendez-vous</button>
      <button class="btn sm ghost" onClick=${()=>{ld(e.id),rt("#/client")}}>Voir son espace</button></div>
    <${ol} label="Fiche client" value=${t} onChange=${i} tabs=${[["resume","Résumé"],["commandes","Commandes"],["argent","Factures"],["echanges","Échanges",E.filter(U=>U.messages.some(B=>B.from==="client"&&!B.readAt)).length],...e.pro?[["materiel","Matériel"]]:[],["notes","Notes"],["histoire","Chronologie"]]}/>
    ${t==="resume"&&_`<div class="stack">
      <p class="tally"><strong>${ie(M)}</strong> facturés TTC depuis le début, <strong class=${b?"alert":""}>${ie(b)}</strong> restant dû.</p>
      <div class="two-col">
        <dl class="facts"><div><dt>Adresse</dt><dd>${e.address?`${e.address}, ${e.zip}`:"à compléter"}</dd></div><div><dt>Téléphone</dt><dd>${e.phone||"—"}</dd></div><div><dt>E-mail</dt><dd>${e.email}</dd></div>
          ${e.pro?_`<div><dt>Paiement</dt><dd>${e.pro.delay} jours</dd></div><div><dt>Tournée</dt><dd>${["","","Mardi","","Jeudi","","Samedi"][e.pro.day]}, ${e.pro.every===1?"chaque semaine":`tous les ${e.pro.every*7} jours`}</dd></div><div><dt>Consignes</dt><dd>${e.pro.hours||"—"}</dd></div><div><dt>Machine</dt><dd>${e.pro.machine}</dd></div>`:_`<div><dt>Méthode</dt><dd>${(L=qn.find(U=>U.id===e.prefs.method))==null?void 0:L.name}</dd></div><div><dt>Moulin</dt><dd>${e.prefs.grinder}</dd></div><div><dt>Consigne</dt><dd>${e.prefs.note||"—"}</dd></div>`}</dl>
        <div><h3 class="sub-h first">Prochaines étapes</h3><ul class="next-steps">
          ${D&&_`<li><a href=${"#/gestion/commandes/"+D.id}>${D.number} ${Bt(D.deliveryDate)}, ${xi[D.status].toLowerCase()}</a></li>`}
          ${y&&_`<li>${y.paused?"Abonnement en pause":`Abonnement : ${me(n,Bn(n,y,y.nextDate)).short} ${Bt(y.nextDate)}`}</li>`}
          ${((N=e.pro)==null?void 0:N.status)==="actif"&&_`<li>Commande régulière : ${e.pro.standing.map(U=>`${U.kg} kg ${me(n,U.coffeeId).short}`).join(", ")}</li>`}
          ${A&&_`<li>Rendez-vous ${Bt(A.date)} à ${Dt(A.at)}</li>`}
          ${S.map(U=>_`<li key=${U.id}><label><input type="checkbox" onChange=${()=>ce(()=>dd(U.id),"Tâche faite.",{})}/>${U.title} <em>${Ht(U.assignee)}, ${Bt(U.due)}</em></label></li>`)}
          ${!D&&!y&&!A&&!S.length&&((V=e.pro)==null?void 0:V.status)!=="actif"&&_`<li class="muted">Rien de prévu.</li>`}</ul>
          <form class="inline-form" onSubmit=${U=>{U.preventDefault(),ce(()=>ud({title:u,clientId:e.id}),"Tâche ajoutée.")&&h("")}}><input value=${u} onInput=${U=>h(U.target.value)} placeholder="Ajouter une tâche" aria-label="Nouvelle tâche"/><button class="btn sm ghost" type="submit">Ajouter</button></form></div>
      </div>
      <h3 class="sub-h">Kilos livrés, mois par mois</h3><${ul} data=${F} series=${[{key:"kg",name:"Kilos",color:"#d8ab6c"}]} format=${U=>`${String(Math.round(U*10)/10).replace(".",",")} kg`} height=${150}/>
      <div class="chips">${[...R].sort((U,B)=>B[1]-U[1]).slice(0,5).map(([U,B])=>_`<span key=${U}><${Ct} coffee=${me(n,U)} size=${16}/>${me(n,U).short} <em>${ye(B)}</em></span>`)}</div>
    </div>`}
    ${t==="commandes"&&_`<div><table class="tbl"><thead><tr><th>Numéro</th><th>Livraison</th><th>Contenu</th><th>Statut</th><th class="num">TTC</th></tr></thead><tbody>${v.slice(0,m).map(U=>_`<tr key=${U.id}><td><a href=${"#/gestion/commandes/"+U.id}>${U.number}</a></td><td>${Be(U.deliveryDate)}</td><td>${U.lines.map(B=>`${B.qty} × ${me(n,B.coffeeId).short}`).join(", ")}</td><td><${on} s=${U.status}/></td><td class="num">${ie($i(n,U))}</td></tr>`)}</tbody></table>
      ${v.length>m&&_`<button class="link more" onClick=${()=>p(m+30)}>Voir plus (${v.length-m})</button>`}</div>`}
    ${t==="argent"&&_`<div><table class="tbl"><thead><tr><th>Numéro</th><th>Date</th><th>État</th><th class="num">TTC</th><th class="num">Reste</th></tr></thead><tbody>${g.slice(0,m).map(U=>_`<tr key=${U.id}><td><button class="link" onClick=${()=>f({kind:"facture",id:U.id})}>${U.number}</button></td><td>${Be(U.date)}</td><td><${on} s=${sr(n,U)}/></td><td class="num">${ie(U.ttc)}</td><td class="num">${ie(lt(n,U))}</td></tr>`)}</tbody></table>
      ${g.length>m&&_`<button class="link more" onClick=${()=>p(m+30)}>Voir plus (${g.length-m})</button>`}</div>`}
    ${t==="echanges"&&_`<${fl} st=${n} threads=${E} as="marsac" base=${"#/gestion/messages/"} clientId=${e.id}/>`}
    ${t==="materiel"&&_`<div class="stack"><table class="tbl"><thead><tr><th>Matériel</th><th>Depuis</th><th>Entretien</th><th class="num">Valeur</th></tr></thead><tbody>${T.map(U=>_`<tr key=${U.id}><td><a href=${"#/gestion/materiel/"+U.id}>${U.label}</a></td><td>${Be(U.since)}</td><td class=${U.nextService<=J()?"late":""}>${Be(U.nextService)}</td><td class="num">${ie(U.value)}</td></tr>`)}</tbody></table>
      ${T.length?_`<div class="row"><button class="btn sm ghost" onClick=${()=>f({kind:"pret",id:e.id})}>Convention de prêt</button></div>`:_`<p class="empty">Aucun matériel prêté.</p>`}</div>`}
    ${t==="notes"&&_`<div class="stack"><form class="inline-form" onSubmit=${U=>{U.preventDefault(),ce(()=>zv(e.id,c),"Note ajoutée.")&&l("")}}><input value=${c} onInput=${U=>l(U.target.value)} placeholder="Note interne, invisible pour le client" aria-label="Nouvelle note"/><button class="btn sm" type="submit">Noter</button></form>
      <ul class="notes">${x.map(U=>_`<li key=${U.id}><p>${U.text}</p><span>${Ht(U.by)}, ${qe(U.date)}</span><button class="link" onClick=${()=>ce(()=>Vv(U.id),"Note supprimée.",{undoable:!0})}>Supprimer</button></li>`)}${!x.length&&_`<li class="empty">Pas encore de note.</li>`}</ul></div>`}
    ${t==="histoire"&&_`<ol class="timeline-v">${ZA(n,e).slice(0,m+12).map((U,B)=>_`<li key=${B}><time>${Be(U.date)}<small>${U.date.slice(0,4)}</small></time><span>${U.link?_`<a href=${U.link}>${U.text}</a>`:U.text}</span></li>`)}</ol><button class="link more" onClick=${()=>p(m+30)}>Remonter plus loin</button>`}
    ${s&&_`<${tp} st=${n} clientId=${e.id} onClose=${()=>r(!1)}/>`}
    ${a&&_`<${Jf} st=${n} onClose=${()=>o(!1)}/>`}
    ${d&&_`<${un} st=${n} doc=${d} onClose=${()=>f(null)}/>`}
  </article>`}function uy({route:n}){let e=st(),[t,i]=H(""),[s,r]=H(""),[a,o]=H("name"),c=n[1]==="demandes"?"demandes":"",l=new Map,u=new Map,h=new Map;for(let g of e.invoices)g.cancelled||(yt(J(),g.date)<=365&&l.set(g.clientId,(l.get(g.clientId)||0)+g.ttc),g.paidAt||u.set(g.clientId,(u.get(g.clientId)||0)+lt(e,g)));for(let g of e.orders)g.status==="livree"&&g.deliveryDate>(h.get(g.clientId)||"")&&h.set(g.clientId,g.deliveryDate);let d={name:(g,b)=>g.name.localeCompare(b.name,"fr"),year:(g,b)=>(l.get(b.id)||0)-(l.get(g.id)||0),last:(g,b)=>(h.get(b.id)||"").localeCompare(h.get(g.id)||""),due:(g,b)=>(u.get(b.id)||0)-(u.get(g.id)||0)},f=e.clients.filter(g=>(!s||(s==="abo"?e.subscriptions.some(b=>b.clientId===g.id):g.type===s))&&nn(`${g.name} ${g.contact} ${g.email} ${g.zip}`).includes(nn(t))).sort(d[a]),m=e.clients.find(g=>g.id===n[1])||(innerWidth>1180?f[0]:null),p=e.requests.filter(g=>g.status==="nouvelle").length,v=()=>wn("clients.csv",[["Nom","Type","Contact","E-mail","Téléphone","Code postal","Facturé 12 mois","Reste dû"],...f.map(g=>[g.name,g.type,g.contact,g.email,g.phone,g.zip,Zt(l.get(g.id)||0),Zt(u.get(g.id)||0)])]);return _`
    <${ol} label="Clients" value=${c} onChange=${g=>rt("#/gestion/clients"+(g?"/demandes":""))} tabs=${[["",`${e.clients.length} clients`],["demandes","Demandes et devis",p]]}/>
    ${c==="demandes"?_`<${JA} st=${e}/>`:_`
    <div class=${"md narrow"+(n[1]?" picked":"")}>
      <section class="panel md-list">
        <div class="filters"><input type="search" placeholder="Nom, e-mail, code postal" aria-label="Chercher un client" value=${t} onInput=${g=>i(g.target.value)}/>
          <select aria-label="Type" value=${s} onChange=${g=>r(g.target.value)}><option value="">Tous</option><option value="pro">Professionnels</option><option value="particulier">Particuliers</option><option value="abo">Abonnés</option></select>
          <select aria-label="Trier par" value=${a} onChange=${g=>o(g.target.value)}><option value="name">Par nom</option><option value="year">Par chiffre sur 12 mois</option><option value="last">Par dernière livraison</option><option value="due">Par reste dû</option></select>
          <button class="btn sm ghost" onClick=${v}>CSV</button></div>
        <ul class="people">${f.map(g=>_`<li key=${g.id}><a href=${"#/gestion/clients/"+g.id} aria-current=${(m==null?void 0:m.id)===g.id?"true":null}><${Vn} name=${g.name} size=${36}/><span><strong>${g.name}</strong><em>${g.pro?g.pro.activity:e.subscriptions.some(b=>b.clientId===g.id)?"Abonné":"Boutique"}${h.get(g.id)?` · ${Be(h.get(g.id))}`:""}</em></span>
          <span class="right">${ie(l.get(g.id)||0)}${(u.get(g.id)||0)>0&&_`<em class="alert">${ie(u.get(g.id))} dû</em>`}</span></a></li>`)}</ul>
        ${!f.length&&_`<p class="empty">Personne ne correspond.</p>`}
      </section>
      ${m&&_`<${KA} key=${m.id} st=${e} c=${m}/>`}
    </div>`}`}var dy=He(()=>{bt();sn();lr();Ii();md();np();Zf();pt();ii();It();Vt()});function QA({st:n,lot:e,onClose:t}){let[i,s]=H(e?{coffeeId:e.coffeeId,supplier:e.supplier,kg:e.kgReceived/1e3,cost:e.costPerKg/100,receivedAt:e.receivedAt}:{coffeeId:"guji",supplier:"",kg:60,cost:"",receivedAt:J()}),r=(o,c)=>l=>s({...i,[o]:c?l.target.value===""?"":+l.target.value:l.target.value}),a=o=>{o.preventDefault(),ce(()=>_v(e==null?void 0:e.id,i),e?"Sac modifié.":"Réception enregistrée.")&&t()};return _`<${ct} title=${e?"Sac "+e.ref:"Réception de café vert"} onClose=${t}>
    <form onSubmit=${a} novalidate>
      <${Z} label="Café"><select value=${i.coffeeId} disabled=${!!e} onChange=${r("coffeeId")}>${vt(n).map(o=>_`<option value=${o.id}>${o.name}</option>`)}</select></${Z}>
      <${Z} label="Fournisseur"><input value=${i.supplier} onInput=${r("supplier")}/></${Z}>
      <div class="two"><${Z} label="Poids reçu en kg"><input type="number" min="1" step="1" value=${i.kg} onInput=${r("kg",!0)}/></${Z}>
      <${Z} label="Prix au kg, en euros"><input type="number" min="0" step="0.1" value=${i.cost} onInput=${r("cost",!0)}/></${Z}></div>
      <${Z} label="Reçu le"><input type="date" max=${J()} value=${i.receivedAt} onInput=${r("receivedAt")}/></${Z}>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  </${ct}>`}function ew({st:n,lot:e,onClose:t}){var o;let[i,s]=H(()=>{var c;return((c=e.cupping)==null?void 0:c.scores)||[7.5,7.5,7.5,7.5,7.5,7.5]}),[r,a]=H(((o=e.cupping)==null?void 0:o.notes)||"");return _`<${ct} title=${"Dégustation du sac "+e.ref} onClose=${t} wide>
    <div class="cup-form">
      <${us} axes=${pr} values=${i} max=${10} size="big" label="Notes"/>
      <form class="stack" onSubmit=${c=>{c.preventDefault(),ce(()=>Hv(e.id,i,r),"Dégustation enregistrée.")&&t()}}>
        ${pr.map((c,l)=>_`<label class="field" key=${c}><span>${c} : ${Jt(i[l])}</span><input type="range" min="5" max="10" step="0.1" value=${i[l]} style=${`--p:${(i[l]-5)/5*100}%`} onInput=${u=>s(i.map((h,d)=>d===l?+u.target.value:h))}/></label>`)}
        <${Z} label="Ce qu’on trouve dans le bol"><textarea rows="3" value=${r} onInput=${c=>a(c.target.value)}></textarea></${Z}>
        <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Enregistrer</button></div>
      </form></div></${ct}>`}function hy({route:n}){let e=st(),[t,i]=H(null),[s,r]=H(!1),[a,o]=H(null),[c,l]=H(""),[u,h]=H("cours"),d=e.greenLots.filter(S=>(u==="tous"||(u==="cours"?S.status!=="épuisé":S.status===u))&&nn(`${S.ref} ${S.supplier} ${me(e,S.coffeeId).name}`).includes(nn(c))),[f,m]=or(d,[["ref","Sac",S=>S.ref],["coffee","Café",S=>me(e,S.coffeeId).short],["received","Arrivée",S=>S.receivedAt],["left","Reste",S=>S.gramsLeft],["score","Note",S=>sp(S.cupping),"num"]],"received",-1),p=e.greenLots.find(S=>S.id===n[1])||(innerWidth>1180?f[0]:null),v=e.greenLots.filter(S=>S.status==="en stock"||S.status==="épuisé"),g=v.reduce((S,D)=>S+D.gramsLeft,0),b=Math.round(v.reduce((S,D)=>S+D.gramsLeft/1e3*D.costPerKg,0)),M=p&&me(e,p.coffeeId),y=p&&Af(e,p),T=p?e.roasts.filter(S=>S.greenLotId===p.id).reverse():[],E=p?e.roasts.filter(S=>S.coffeeId===p.coffeeId&&yt(J(),S.date)<60).reduce((S,D)=>S+D.charge,0)/60:0,x=()=>wn("cafe-vert.csv",[["Sac","Café","Fournisseur","Reçu le","Reçu (g)","Reste (g)","Prix/kg","Humidité %"],...e.greenLots.map(S=>[S.ref,me(e,S.coffeeId).short,S.supplier,S.receivedAt,S.kgReceived,S.gramsLeft,Zt(S.costPerKg),S.moisture??""])]);return _`
    <div class="toolbar"><input type="search" placeholder="Sac, fournisseur, origine" aria-label="Chercher un sac" value=${c} onInput=${S=>l(S.target.value)}/>
      <div class="seg" role="group" aria-label="Sacs">${[["cours","En cours"],["en route","En route"],["épuisé","Épuisés"],["tous","Tous"]].map(([S,D])=>_`<button aria-pressed=${u===S} onClick=${()=>h(S)}>${D}</button>`)}</div>
      <p class="grow muted">${ye(g)} en magasin, ${ie(b)} au prix d’achat</p><button class="btn ghost" onClick=${x}>CSV</button><button class="btn" onClick=${()=>i("new")}>Réception</button></div>
    <div class=${"md"+(n[1]?" picked":"")}>
      <section class="panel md-list"><div class="scroll"><table class="tbl rows"><thead>${m}</thead><tbody>${f.map(S=>_`<tr key=${S.id} class=${(p==null?void 0:p.id)===S.id?"sel":""}>
        <td><a href=${"#/gestion/cafe-vert/"+S.id}>${S.ref}</a></td><td><span class="with-bean"><${Ct} coffee=${me(e,S.coffeeId)} size=${14}/>${me(e,S.coffeeId).short}</span></td><td>${S.status==="en route"?_`<em class="info">attendu ${Be(S.receivedAt)}</em>`:Be(S.receivedAt)}</td>
        <td class="gauge"><i><b class=${S.gramsLeft<12e3?"low":""} style=${`width:${S.gramsLeft/S.kgReceived*100}%`}></b></i><span>${ye(S.gramsLeft)}</span></td><td class="num">${S.cupping?Jt(Math.round(sp(S.cupping)*10)/10):"—"}</td></tr>`)}</tbody></table>
        ${!f.length&&_`<p class="empty">Aucun sac ne correspond.</p>`}</div></section>
      ${p&&_`<article class="panel md-fiche" key=${p.id}>
        <header><a class="btn sm ghost back" href="#/gestion/cafe-vert">Retour</a><div><h2>Sac ${p.ref}</h2><p class="muted">${M.name} · ${p.supplier}</p></div><${on} s=${p.status}/></header>
        <div class="row">${p.status==="en route"&&_`<button class="btn sm" onClick=${()=>ce(()=>Wv(p.id),"Sac entré au magasin.",{undoable:!0})}>Marquer arrivé</button>`}
          <button class="btn sm ghost" onClick=${()=>r(!0)}>${p.cupping?"Regoûter":"Déguster"}</button><button class="btn sm ghost" onClick=${()=>o({kind:"lot",id:p.id})}>Fiche à imprimer</button><button class="btn sm ghost" onClick=${()=>i(p.id)}>Modifier</button>
          <button class="link danger-link" onClick=${async()=>{await fn({title:`Supprimer le sac ${p.ref} ?`,body:"Seulement pour une saisie faite par erreur."})&&ce(()=>yv(p.id),"Sac supprimé.",{undoable:!0})&&rt("#/gestion/cafe-vert")}}>Supprimer</button></div>
        <p>${M.farm}, ${M.producer}. ${M.variety}, ${M.altitude} m. ${M.processNote}</p>
        ${p.remarks&&_`<p class="quoted">${p.remarks}</p>`}
        <div class="two-col">
          <dl class="facts"><div><dt>Reçu</dt><dd>${ye(p.kgReceived)}</dd></div><div><dt>Conditionnement</dt><dd>${p.bags}</dd></div><div><dt>Récolte</dt><dd>${p.harvest}</dd></div><div><dt>Humidité</dt><dd class=${p.moisture>11.4?"alert":""}>${p.moisture?Jt(p.moisture)+" %":"à mesurer"}</dd></div><div><dt>Densité</dt><dd>${p.density?p.density+" g/L":"à mesurer"}</dd></div><div><dt>Calibre</dt><dd>${p.screen||"à mesurer"}</dd></div><div><dt>Défauts sur 300 g</dt><dd>${p.defects??"à compter"}</dd></div></dl>
          <dl class="facts"><div><dt>Achat au kg</dt><dd>${ie(p.costPerKg)}</dd></div><div><dt>Transport au kg</dt><dd>${ie(p.transport)}</dd></div><div><dt>Perte au feu</dt><dd>${Jt(Math.round(y.loss*10)/10)} %</dd></div><div><dt>Coût torréfié au kg</dt><dd class="strong">${ie(y.perKg)}</dd></div><div><dt>Marge au détail, par kg</dt><dd>${ie(Math.round(M.price250*3.6/1.055)-y.perKg)}</dd></div><div><dt>Marge pro, par kg</dt><dd>${ie(M.pro-y.perKg)}</dd></div><div><dt>Épuisé vers</dt><dd>${p.gramsLeft>0&&E?Ke(wt(Ee(J(),Math.round(p.gramsLeft/E)))):"—"}</dd></div></dl>
        </div>
        ${p.cupping?_`<div class="cup-view"><${us} axes=${pr} values=${p.cupping.scores} max=${10} size="big" label="Dégustation"/><div><h3>${Jt(Math.round(sp(p.cupping)*10)/10)} sur 10</h3><p>${p.cupping.notes}</p><p class="muted">Dégusté le ${qe(p.cupping.date)} par ${Ht(p.cupping.by)}.</p></div></div>`:_`<p class="empty">Pas encore dégusté.</p>`}
        <h3 class="sub-h">Histoire du sac</h3>
        <ol class="timeline-v"><li><time>${Be(p.orderedAt)}</time><span>Commandé à ${p.supplier}</span></li><li><time>${Be(p.receivedAt)}</time><span>${p.status==="en route"?"Arrivée prévue":"Entré au magasin"}</span></li>${T.length>0&&_`<li><time>${Be(T.at(-1).date)}</time><span>Première fournée, ${T.at(-1).code}</span></li><li><time>${Be(T[0].date)}</time><span>Dernière fournée, ${T[0].code}</span></li>`}</ol>
        ${T.length>0&&_`<h3 class="sub-h">${T.length} fournées, ${ye(y.out)} de café torréfié</h3>
          <table class="tbl"><tbody>${T.slice(0,6).map(S=>_`<tr key=${S.id}><td><a href=${"#/gestion/torrefaction/fournees/"+S.id}>${S.code}</a></td><td>${wt(S.date)}</td><td class="num">${ye(S.charge)}</td><td class="num">${Jt(S.loss)} %</td></tr>`)}</tbody></table>`}
      </article>`}
    </div>
    ${t&&_`<${QA} st=${e} lot=${e.greenLots.find(S=>S.id===t)} onClose=${()=>i(null)}/>`}
    ${s&&p&&_`<${ew} st=${e} lot=${p} onClose=${()=>r(!1)}/>`}
    ${a&&_`<${un} st=${e} doc=${a} onClose=${()=>o(null)}/>`}`}var sp,fy=He(()=>{bt();sn();lr();Ii();pt();ii();It();Vt();sp=n=>n?n.scores.reduce((e,t)=>e+t,0)/6:0});function tw({st:n,batch:e,onClose:t}){let[i,s]=H(e.remaining),[r,a]=H(""),o=c=>{c.preventDefault(),ce(()=>xv(e.id,i,r),"Stock corrigé.",{})&&t()};return _`<${ct} title=${"Corriger le stock de "+me(n,e.coffeeId).short} onClose=${t}>
    <form onSubmit=${o}>
      <p class="muted">Fournée du ${Be(e.date)}, ${ye(e.grams)} à la sortie, ${ye(e.remaining)} comptés aujourd’hui.</p>
      <${Z} label="Reste réel en grammes"><input type="number" min="0" step="10" value=${i} onInput=${c=>s(+c.target.value)}/></${Z}>
      <${Z} label="Raison"><input value=${r} onInput=${c=>a(c.target.value)} placeholder="Dégustation, casse, inventaire"/></${Z}>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Corriger</button></div>
    </form>
  </${ct}>`}function py(){let n=st(),[e,t]=H(null),i=os(n),s=e&&n.batches.find(l=>l.id===e),r=n.batches.filter(l=>l.remaining>0),a=r.reduce((l,u)=>l+u.remaining,0),o=[["Moins d’une semaine",0,7,"#9ac585"],["Une à deux semaines",7,14,"#d8ab6c"],["Deux à trois semaines",14,21,"#ff7a2a"],["À écouler",21,999,"#ff8a7a"]].map(([l,u,h,d])=>[l,r.filter(f=>{let m=yt(J(),f.date);return m>=u&&m<h}).reduce((f,m)=>f+m.remaining,0),d]),c=()=>wn("rayon.csv",[["Café","Fournée","Torréfié le","Reste (g)"],...r.map(l=>{var u;return[me(n,l.coffeeId).short,((u=Ln(n,l.roastId))==null?void 0:u.code)||"réserve",l.date,l.remaining]})]);return _`<section class="panel"><header><h2>${ye(a)} en rayon</h2><button class="btn sm ghost" onClick=${c}>CSV</button></header>
    <div class="age-bar" role="img" aria-label=${o.map(([l,u])=>`${l} : ${ye(u)}`).join(", ")}>${o.map(([l,u,h])=>_`<i key=${l} style=${`flex:${u};background:${h}`}></i>`)}</div>
    <ul class="age-legend">${o.map(([l,u,h])=>_`<li key=${l}><i style=${`background:${h}`}></i>${l}<b>${ye(u)}</b></li>`)}</ul></section>
  <div class="shelf">${i.map(l=>{let u=n.batches.filter(h=>h.coffeeId===l.coffee.id&&h.remaining>0).sort((h,d)=>h.date.localeCompare(d.date));return _`<section key=${l.coffee.id} class="panel">
      <header><${$s} degree=${l.coffee.roast} count=${14} size=${.2} seed=${l.coffee.price250} cls="chip"/><div><h2>${l.coffee.short}</h2><span class="muted">${ye(l.reserved)} réservés, ${ye(l.subs)} d’abonnements à venir</span></div>
        <output class=${l.missing?"alert":""}>${ye(l.stock)}</output></header>
      ${l.missing>0&&_`<p class="alert">Il manque ${ye(l.missing)} : ${ye(l.green)} de café vert à torréfier. <a href="#/gestion/torrefaction">Torréfier</a></p>`}
      <ul class="batches">${u.map(h=>{let d=n.roasts.find(m=>m.id===h.roastId),f=yt(J(),h.date);return _`<li key=${h.id}>
        <strong>${d?d.code:"Réserve"}</strong><span>torréfié ${f===0?"aujourd’hui":`il y a ${f} j`}${f>21?", à écouler":""}${h.note?`, ${h.note}`:""}</span><em>${ye(h.remaining)}</em>
        <button class="btn sm ghost" onClick=${()=>t(h.id)}>Corriger</button></li>`})}
        ${!u.length&&_`<li class="empty">Plus rien en rayon.</li>`}</ul>
    </section>`})}</div>
    ${s&&_`<${tw} st=${n} batch=${s} onClose=${()=>t(null)}/>`}
  <section class="panel"><header><h2>Sorties hors vente, 60 derniers jours</h2></header>
    <table class="tbl"><tbody>${n.batches.filter(l=>l.note&&yt(J(),l.date)<60).slice(-10).reverse().map(l=>{var u;return _`<tr key=${l.id}><td>${(u=Ln(n,l.roastId))==null?void 0:u.code}</td><td>${me(n,l.coffeeId).short}</td><td>torréfié le ${Be(l.date)}</td><td>${l.note}</td></tr>`})}</tbody></table></section>`}var my=He(()=>{bt();sn();pt();It();Vt()});function gy({route:n}){let e=st(),[t,i]=H(""),[s,r]=H(""),[a,o]=H(()=>Ee(J(),180)),[c,l]=H(null),u=e.equipment.filter(p=>!t||(t==="pret"?p.clientId:t==="maison"?p.own:t==="reserve"?!p.own&&!p.clientId:p.nextService<=Ee(J(),14))).sort((p,v)=>p.nextService.localeCompare(v.nextService)),h=e.equipment.find(p=>p.id===n[1])||(innerWidth>1180?u[0]:null),d=e.equipment.filter(p=>p.clientId),f=p=>{p.preventDefault(),ce(()=>Yv(h.id,s,a),"Entretien consigné.")&&r("")},m=p=>p.own?"À la brûlerie":p.clientId?Ie(e,p.clientId).name:"En réserve à l’atelier";return _`
    <div class="toolbar"><div class="seg" role="group" aria-label="Filtre">${[["","Tout"],["pret","Chez les clients"],["maison","À la brûlerie"],["reserve","En réserve"],["bientot","À entretenir"]].map(([p,v])=>_`<button aria-pressed=${t===p} onClick=${()=>i(p)}>${v}</button>`)}</div>
      <p class="grow muted">${d.length} appareils prêtés, ${ie(d.reduce((p,v)=>p+v.value,0))} de matériel chez les clients</p>
      <button class="btn ghost" onClick=${()=>wn("materiel.csv",[["Appareil","Numéro","Où","Valeur","Prochain entretien"],...e.equipment.map(p=>[p.label,p.serial,m(p),Zt(p.value),p.nextService])])}>CSV</button></div>
    <div class=${"md"+(n[1]?" picked":"")}>
      <section class="panel md-list"><div class="scroll"><table class="tbl rows"><thead><tr><th>Appareil</th><th>Où</th><th>Entretien</th></tr></thead><tbody>${u.map(p=>_`<tr key=${p.id} class=${(h==null?void 0:h.id)===p.id?"sel":""}><td><a href=${"#/gestion/materiel/"+p.id}>${p.label}</a><small>${p.serial}</small></td><td>${m(p)}</td><td class=${p.nextService<=J()?"late":""}>${p.nextService<=J()?"en retard":Be(p.nextService)}</td></tr>`)}</tbody></table>${!u.length&&_`<p class="empty">Rien ici.</p>`}</div></section>
      ${h&&_`<article class="panel md-fiche" key=${h.id}>
        <header><a class="btn sm ghost back" href="#/gestion/materiel">Retour</a><div><h2>${h.label}</h2><p class="muted">N° ${h.serial} · ${m(h)} depuis le ${qe(h.since)}</p></div></header>
        <dl class="facts"><div><dt>Valeur</dt><dd>${ie(h.value)}</dd></div><div><dt>Prochain entretien</dt><dd class=${h.nextService<=J()?"late":""}>${Ke(qe(h.nextService))}</dd></div></dl>
        ${!h.own&&_`<div class="row"><${Z} label="Emplacement"><select value=${h.clientId||""} onChange=${p=>ce(()=>Jv(h.id,p.target.value),"Matériel déplacé.",{undoable:!0})}><option value="">En réserve à l’atelier</option>${e.clients.filter(p=>p.pro).map(p=>_`<option value=${p.id}>${p.name}</option>`)}</select></${Z}>
          ${h.clientId&&_`<button class="btn sm ghost" onClick=${()=>l({kind:"pret",id:h.clientId})}>Convention de prêt</button><a class="btn sm ghost" href=${"#/gestion/clients/"+h.clientId}>Fiche client</a>`}</div>`}
        <h3 class="sub-h">Consigner un entretien</h3>
        <form class="stack" onSubmit=${f}><${Z} label="Ce qui a été fait"><input value=${s} onInput=${p=>r(p.target.value)} placeholder="Meules changées, détartrage, réglage…"/></${Z}>
          <div class="row"><${Z} label="Prochain passage"><input type="date" min=${Ee(J(),1)} value=${a} onInput=${p=>o(p.target.value)}/></${Z}><button class="btn" type="submit">Consigner</button></div></form>
        <h3 class="sub-h">Carnet</h3>
        <ol class="timeline-v">${[...h.log].reverse().map((p,v)=>_`<li key=${v}><time>${Be(p.date)}<small>${p.date.slice(0,4)}</small></time><span>${p.text} <em>${Ht(p.by)}</em></span></li>`)}</ol>
      </article>`}
    </div>
    ${c&&_`<${un} st=${e} doc=${c} onClose=${()=>l(null)}/>`}`}var vy=He(()=>{bt();sn();Ii();pt();It();Vt()});function nw({st:n,f:e,onClose:t}){let i=lt(n,e),[s,r]=H(i/100),[a,o]=H("virement");return _`<${ct} title=${"Encaisser "+e.number} onClose=${t}>
    <form onSubmit=${c=>{c.preventDefault(),ce(()=>ad(e.id,a,Math.round(s*100)),"Règlement enregistré.",{})&&t()}}>
      <p class="muted">${Ie(n,e.clientId).name}, reste ${ie(i)}.</p>
      <div class="two"><${Z} label="Montant reçu, en euros"><input type="number" min="0" step="0.01" value=${s} onInput=${c=>r(+c.target.value)}/></${Z}>
      <${Z} label="Moyen"><select value=${a} onChange=${c=>o(c.target.value)}>${["virement","chèque","carte","espèces","prélèvement"].map(c=>_`<option value=${c}>${Ke(c)}</option>`)}</select></${Z}></div>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Enregistrer</button></div></form></${ct}>`}function iw({st:n,f:e,onClose:t}){let[i,s]=H(""),[r,a]=H("");return _`<${ct} title=${"Avoir sur "+e.number} onClose=${t}>
    <form onSubmit=${o=>{o.preventDefault(),ce(()=>Pv(e.id,Math.round(+i*100),r),"Avoir établi.",{})&&t()}}>
      <p class="muted">${Ie(n,e.clientId).name}, facture de ${ie(e.ttc)}. Ce qui a déjà été payé au-delà du reste dû sera remboursé.</p>
      <${Z} label="Montant TTC, en euros"><input type="number" min="0" step="0.01" value=${i} onInput=${o=>s(o.target.value)}/></${Z}>
      <${Z} label="Raison"><input value=${r} onInput=${o=>a(o.target.value)} placeholder="Retour, erreur, geste"/></${Z}>
      <div class="row end"><button type="button" class="btn ghost" onClick=${t}>Fermer</button><button class="btn" type="submit">Établir l’avoir</button></div></form></${ct}>`}function _y({route:n}){var E,x,S;let e=st(),[t,i]=H(""),[s,r]=H(""),[a,o]=H(1),[c,l]=H(16),[u,h]=H(null),d=D=>(!t||(t==="due"?lt(e,D)>0&&!D.cancelled:sr(e,D)===t))&&nn(`${D.number} ${Ie(e,D.clientId).name}`).includes(nn(s)),f=e.invoices.filter(d).sort((D,A)=>A.date.localeCompare(D.date)||A.number.localeCompare(D.number)),m=e.invoices.filter(D=>zn(e,D)),p=e.invoices.filter(D=>!D.cancelled),v=p.reduce((D,A)=>D+lt(e,A),0),g=[...new Set(f.map(D=>D.date.slice(0,7)))],b=t||s?g:g.slice(0,a),M=e.invoices.find(D=>D.id===n[1])||(innerWidth>1180?f[0]:null),y=[["À échoir",D=>D<0],["0 à 30 jours",D=>D>=0&&D<=30],["31 à 60 jours",D=>D>30&&D<=60],["Au-delà",D=>D>60]].map(([D,A])=>[D,p.filter(F=>!F.paidAt&&A(yt(J(),F.dueDate))).reduce((F,R)=>F+lt(e,R),0)]),T=()=>wn("factures.csv",[["Facture","Date","Échéance","Client","HT","TVA","TTC","Payé","Reste","État"],...f.map(D=>[D.number,D.date,D.dueDate,Ie(e,D.clientId).name,Zt(D.ht),Zt(D.tva),Zt(D.ttc),Zt(Xu(D)),Zt(lt(e,D)),sr(e,D)])]);return _`
    <section class="panel money-strip">
      <p class="money-big">${ie(v)}<span>à encaisser, dont <b class="alert">${ie(m.reduce((D,A)=>D+lt(e,A),0))}</b> en retard</span></p>
      <dl class="aging">${y.map(([D,A])=>_`<div key=${D}><dt>${D}</dt><dd>${ie(A)}</dd></div>`)}</dl>
      ${m.length>0&&_`<button class="btn" onClick=${()=>ce(()=>Df(m.map(D=>D.id)),D=>`${xt(D,"rappel")} envoyés dans la messagerie des clients.`)}>Relancer les ${m.length} retards</button>`}
    </section>
    <div class="toolbar"><input type="search" placeholder="Numéro ou client" aria-label="Chercher une facture" value=${s} onInput=${D=>r(D.target.value)}/>
      <div class="seg" role="group" aria-label="État">${[["","Toutes"],["due","À encaisser"],["En retard","En retard"],["Partielle","Partielles"],["Payée","Payées"],["Annulée","Annulées"]].map(([D,A])=>_`<button aria-pressed=${t===D} onClick=${()=>i(D)}>${A}</button>`)}</div>
      <p class="grow"></p><button class="btn ghost" onClick=${T}>CSV (${f.length})</button></div>
    <div class=${"md wide-list"+(n[1]?" picked":"")}>
      <section class="panel md-list">${b.slice(0,t||s?8:a).map(D=>{let A=f.filter(F=>F.date.startsWith(D));return _`<div key=${D} class="month"><h3>${Ke(oi(D+"-15"))}<span>${A.length} factures · ${ie(A.reduce((F,R)=>F+R.ttc,0))} TTC · TVA ${ie(A.reduce((F,R)=>F+(R.cancelled?0:R.tva),0))}</span></h3>
        <table class="tbl rows"><tbody>${A.slice(0,c).map(F=>_`<tr key=${F.id} class=${(M==null?void 0:M.id)===F.id?"sel":""}><td><a href=${"#/gestion/factures/"+F.id}>${F.number}</a></td><td>${Ie(e,F.clientId).name}</td><td class="opt">${Be(F.date)}</td><td><${on} s=${sr(e,F)}/></td><td class="num">${ie(F.ttc)}</td></tr>`)}</tbody></table>${A.length>c&&_`<button class="link more" onClick=${()=>l(c+40)}>Voir les ${A.length-c} autres</button>`}</div>`})}
        ${!f.length&&_`<p class="empty">Aucune facture ici.</p>`}
        ${!t&&!s&&g.length>a&&_`<button class="link more" onClick=${()=>o(a+2)}>Voir les mois précédents</button>`}</section>
      ${M&&_`<article class="md-fiche invoice-side" key=${M.id}>
        <div class="row"><a class="btn sm ghost back" href="#/gestion/factures">Retour</a>
          ${lt(e,M)>0&&!M.cancelled&&_`<button class="btn sm" onClick=${()=>h({kind:"cash"})}>Encaisser</button>`}
          ${zn(e,M)&&_`<button class="btn sm ghost" disabled=${(E=M.reminders)==null?void 0:E.includes(J())} onClick=${()=>ce(()=>Df(M.id),"Rappel envoyé dans la messagerie du client.")}>${(x=M.reminders)!=null&&x.includes(J())?"Relancée":"Relancer"}</button>`}
          ${!M.cancelled&&_`<button class="btn sm ghost" onClick=${()=>h({kind:"credit"})}>Avoir</button>`}
          <button class="btn sm ghost" onClick=${()=>h({kind:"doc",doc:{kind:"facture",id:M.id}})}>Imprimer</button><a class="link" href=${"#/gestion/clients/"+M.clientId}>Fiche client</a></div>
        ${((S=M.reminders)==null?void 0:S.length)>0&&_`<p class="muted">Relancée le ${M.reminders.map(D=>Be(D)).join(", ")}.</p>`}
        ${Ur(e,M).map(D=>_`<p key=${D.id} class="muted"><button class="link" onClick=${()=>h({kind:"doc",doc:{kind:"avoir",id:D.id}})}>Avoir ${D.number}</button> : ${D.reason}</p>`)}
        <${dl} st=${e} f=${M}/>
      </article>`}
    </div>
    ${(u==null?void 0:u.kind)==="cash"&&M&&_`<${nw} st=${e} f=${M} onClose=${()=>h(null)}/>`}
    ${(u==null?void 0:u.kind)==="credit"&&M&&_`<${iw} st=${e} f=${M} onClose=${()=>h(null)}/>`}
    ${(u==null?void 0:u.kind)==="doc"&&_`<${un} st=${e} doc=${u.doc} onClose=${()=>h(null)}/>`}`}var yy=He(()=>{bt();sn();Ii();pt();It();Vt()});function xy(){let n=st(),[e,t]=H(()=>({freeShipping:n.settings.freeShipping/100,shipping:n.settings.shipping/100,subDiscount:n.settings.subDiscount,proDelay:n.settings.proDelay})),[i,s]=H(()=>Object.fromEntries(vt(n).map(d=>[d.id,{price250:d.price250/100,pro:d.pro/100}]))),[r,a]=H(n.templates[0].id),o=n.templates.find(d=>d.id===r),[c,l]=H(null),u=(d,f)=>_`<${Z} label=${f}><input type="number" min="0" step="0.1" value=${e[d]} onInput=${m=>t({...e,[d]:+m.target.value})}/></${Z}>`;return _`
    <div class="cols wide-left">
      <form class="stack" onSubmit=${d=>{d.preventDefault(),ce(()=>Zv({freeShipping:Math.round(e.freeShipping*100),shipping:Math.round(e.shipping*100),subDiscount:e.subDiscount,proDelay:e.proDelay},Object.fromEntries(Object.entries(i).map(([f,m])=>[f,{price250:Math.round(m.price250*100),pro:Math.round(m.pro*100)}]))),"Enregistré : le site public affiche les nouveaux tarifs.",{undoable:!0})}}>
        <section class="panel"><header><h2>Tarifs</h2></header>
          <table class="tbl"><thead><tr><th>Café</th><th>250 g, TTC</th><th>1 kg au détail</th><th>Pro, HT au kg</th></tr></thead><tbody>${vt(n).map(d=>_`<tr key=${d.id}><td><span class="with-bean"><${Ct} coffee=${d}/>${d.short}</span></td>
            <td><input type="number" min="0" step="0.1" aria-label=${"Prix 250 g "+d.short} value=${i[d.id].price250} onInput=${f=>s({...i,[d.id]:{...i[d.id],price250:+f.target.value}})}/></td>
            <td class="num">${ie(Gi({price250:Math.round(i[d.id].price250*100)},1e3))}</td>
            <td><input type="number" min="0" step="0.5" aria-label=${"Prix pro "+d.short} value=${i[d.id].pro} onInput=${f=>s({...i,[d.id]:{...i[d.id],pro:+f.target.value}})}/></td></tr>`)}</tbody></table></section>
        <section class="panel stack"><h2>Conditions de vente</h2>
          <div class="two">${u("shipping","Port, en euros")}${u("freeShipping","Port offert à partir de, en euros")}</div>
          <div class="two">${u("subDiscount","Remise abonné, en %")}${u("proDelay","Délai de paiement des nouveaux pros, en jours")}</div>
          <div class="row"><button class="btn" type="submit">Enregistrer les tarifs et conditions</button></div></section>
      </form>
      <div class="stack">
        <section class="panel"><header><h2>Équipe</h2></header>
          <ul class="team-list">${Cn.map(d=>_`<li key=${d.id}><${Vn} name=${d.name} team=${d.id}/><div><strong>${d.name}</strong><span>${d.role}</span><span>${["lun","mar","mer","jeu","ven","sam"].filter((f,m)=>d.days.includes(m+1)).join(", ")} · ${d.hours}</span></div></li>`)}</ul></section>
        <section class="panel stack"><h2>Modèles de messages</h2>
          <select aria-label="Modèle" value=${r} onChange=${d=>{a(d.target.value),l(null)}}>${n.templates.map(d=>_`<option value=${d.id}>${d.name}</option>`)}</select>
          <textarea rows="8" aria-label="Texte du modèle" value=${c??o.text} onInput=${d=>l(d.target.value)}></textarea>
          <p class="muted">Repères remplacés à l’envoi : {prenom}, {numero}, {montant}, {echeance}, {cafe}.</p>
          <div class="row"><button class="btn sm" disabled=${c==null||c===o.text} onClick=${()=>ce(()=>Kv(r,{text:c}),"Modèle enregistré.",{undoable:!0})&&l(null)}>Enregistrer le modèle</button></div></section>
        <section class="panel stack"><h2>Démonstration</h2><p class="muted">Remet les données d’exemple comme au premier jour.</p><div class="row"><button class="btn sm ghost" onClick=${async()=>{await Cm()&&ja()}}>Réinitialiser la démonstration</button></div></section>
      </div>
    </div>`}var by=He(()=>{bt();sn();pt();ii();It();Vt();vd()});function sw(n){let e=t=>Ie(n,t).name;return[...n.clients.map(t=>["Client",t.name,`${t.contact!==t.name?t.contact+" · ":""}${t.zip}`,"#/gestion/clients/"+t.id,`${t.email} ${t.phone}`]),...n.orders.map(t=>["Commande",t.number,`${e(t.clientId)} · ${Be(t.deliveryDate)}`,"#/gestion/commandes/"+t.id,""]),...n.invoices.map(t=>["Facture",t.number,`${e(t.clientId)} · ${ie(t.ttc)}`,"#/gestion/factures/"+t.id,""]),...n.greenLots.map(t=>["Sac",t.ref,`${me(n,t.coffeeId).short} · ${ye(t.gramsLeft)}`,"#/gestion/cafe-vert/"+t.id,t.supplier]),...n.roasts.slice(-200).map(t=>["Fournée",t.code,`${me(n,t.coffeeId).short} · ${Be(t.date)}`,"#/gestion/torrefaction/fournees/"+t.id,""]),...n.threads.map(t=>["Échange",t.subject,e(t.clientId),"#/gestion/messages/"+t.id,t.messages.map(i=>i.text).join(" ")])]}function My({onClose:n}){let e=st(),[t,i]=H(""),[s,r]=H(0),[a]=H(()=>sw(e)),o=nn(t).split(/\s+/).filter(Boolean),c=o.length?a.filter(h=>{let d=nn(h.join(" "));return o.every(f=>d.includes(f))}).sort((h,d)=>(nn(d[1]).startsWith(o[0])?1:0)-(nn(h[1]).startsWith(o[0])?1:0)).slice(0,14):[],l=h=>{n(),rt(h[3])};return _`<${ct} title="Chercher" onClose=${n}>
    <input data-autofocus type="search" value=${t} onInput=${h=>{i(h.target.value),r(0)}} onKeyDown=${h=>{h.key==="ArrowDown"&&(h.preventDefault(),r(Math.min(c.length-1,s+1))),h.key==="ArrowUp"&&(h.preventDefault(),r(Math.max(0,s-1))),h.key==="Enter"&&c[s]&&l(c[s])}} placeholder="Un nom, un numéro, un sac, un mot d’un message" aria-label="Chercher partout"/>
    <ul class="results">${c.map((h,d)=>_`<li key=${h[3]}><button class=${d===s?"on":""} onClick=${()=>l(h)}><em>${h[0]}</em><strong>${h[1]}</strong><span>${h[2]}</span></button></li>`)}
      ${o.length>0&&!c.length&&_`<li class="empty">Rien ne correspond.</li>`}</ul>
  </${ct}>`}var Sy=He(()=>{bt();sn();pt();It()});var wy={};bd(wy,{Gestion:()=>aw});function aw({route:n}){let e=st(),t=en(null),[i,s]=H(!1),[r,a,o]=Ty.find(l=>l[0]===(n[0]||""))||Ty[0],c={preparation:e.orders.filter(l=>l.status==="a_preparer").length,clients:e.requests.filter(l=>l.status==="nouvelle").length,messages:e.threads.filter(l=>l.messages.some(u=>u.from==="client"&&!u.readAt)).length,factures:e.invoices.filter(l=>zn(e,l)).length};return _t(()=>{scrollTo(0,0);let l=t.current.querySelector("[aria-current]");l&&(t.current.scrollLeft=l.offsetLeft-t.current.clientWidth/2+l.clientWidth/2)},[r]),_t(()=>{let l=u=>{(u.metaKey||u.ctrlKey)&&u.key.toLowerCase()==="k"&&(u.preventDefault(),s(!0))};return addEventListener("keydown",l),()=>removeEventListener("keydown",l)},[]),_`<div class="g">
    <aside class="side">
      <a class="brand" href="#/gestion"><${jr}/><span>Brûlerie <b>Marsac</b></span></a>
      <nav ref=${t} aria-label="Gestion">${Ay.map(([l,u])=>_`${l&&_`<span class="group">${l}</span>`}${u.map(([h,d])=>_`<a key=${h} href=${"#/gestion"+(h?"/"+h:"")} aria-current=${h===r?"page":null}>${d}${c[h]>0&&_`<b>${c[h]}</b>`}${h==="torrefaction"&&_`<${ow}/>`}</a>`)}`)}</nav>
    </aside>
    <div class="g-main">
      <header class="g-top"><h1>${a}</h1><button class="search-btn" onClick=${()=>s(!0)}><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.500" cy="8.500" r="5.500" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M13 13l4 4" stroke="currentColor" stroke-width="1.800"/></svg><span>Chercher</span><kbd>Ctrl K</kbd></button><${Xr} face="gestion"/></header>
      <div class="g-view"><${o} key=${r} route=${n}/></div>
      <footer class="foot-static">Projet de démonstration conçu par Venio. Entreprise et données fictives.</footer>
    </div>
    ${i&&_`<${My} onClose=${()=>s(!1)}/>`}
  </div>`}function ow(){let n=en(null);return _t(()=>{let e=()=>{n.current&&(n.current.hidden=!Xa()||Xa().dropped)};return e(),gd(e)},[]),_`<i class="live-dot" ref=${n} aria-label="fournée en cours" hidden></i>`}var rw,Ay,Ty,Ey=He(()=>{bt();U_();O_();Zf();K_();ey();np();ay();cy();dy();fy();my();vy();yy();by();Sy();md();vd();It();rw=({route:n})=>{let e=st();return _`<${fl} st=${e} threads=${e.threads} as="marsac" id=${n[1]} base="#/gestion/messages/"/>`},Ay=[["",[["","Aujourd’hui",F_],["pilotage","Pilotage",k_],["planning","Planning",z_]]],["Atelier",[["torrefaction","Torréfaction",Z_],["preparation","Préparation",Q_],["cafe-vert","Café vert",hy],["stock","Stock torréfié",py],["materiel","Matériel",gy]]],["Vente",[["commandes","Commandes",sy],["abonnements","Abonnements",ry],["tournees","Tournées",ly],["clients","Clients",uy],["messages","Messages",rw],["factures","Factures",_y]]],["",[["reglages","Réglages",xy]]]],Ty=Ay.flatMap(n=>n[1])});var Ls=(n,e,t)=>{n[e]||Object.defineProperty(n,e,{value:t,writable:!0,configurable:!0})};Ls(globalThis,"structuredClone",n=>n===void 0?n:JSON.parse(JSON.stringify(n)));function Fy(n){let e=Math.trunc(n)||0,t=e<0?this.length+e:e;return t<0?void 0:this[t]}var Uy=Object.getPrototypeOf(Int8Array);for(let n of[Array,String,Uy])Ls(n.prototype,"at",Fy);Ls(Array.prototype,"findLast",function(n,e){for(let t=this.length-1;t>=0;t--)if(n.call(e,this[t],t,this))return this[t]});Ls(Array.prototype,"findLastIndex",function(n,e){for(let t=this.length-1;t>=0;t--)if(n.call(e,this[t],t,this))return t;return-1});Ls(Object,"hasOwn",(n,e)=>Object.prototype.hasOwnProperty.call(n,e));if(!("showModal"in document.createElement("dialog"))){let n=document.createElement("style");n.textContent="dialog{display:none}dialog[open]{display:block;position:fixed;top:0;right:0;bottom:0;left:0;margin:auto;height:fit-content;height:-moz-fit-content;max-height:100vh;overflow:auto;z-index:9999;color:#111;background:#fff;box-shadow:0 0 0 100vmax rgba(0,0,0,.45)}",document.head.prepend(n);let e=Object.getPrototypeOf(document.createElement("dialog"));Object.defineProperty(e,"open",{configurable:!0,get(){return this.hasAttribute("open")}}),Ls(e,"showModal",function(){this.setAttribute("open","")}),Ls(e,"close",function(){this.removeAttribute("open")}),addEventListener("keydown",t=>{let i=t.key==="Escape"&&[...document.querySelectorAll("dialog[open]")].pop();if(!i)return;["cancel","Cancel"].map(r=>!i.dispatchEvent(new Event(r,{cancelable:!0}))).includes(!0)||i.close()})}Ls(CanvasRenderingContext2D.prototype,"roundRect",function(n,e,t,i,s=0){let r=Math.min(Number(s)||0,Math.abs(t)/2,Math.abs(i)/2);this.moveTo(n+r,e),this.arcTo(n+t,e,n+t,e+i,r),this.arcTo(n+t,e+i,n,e+i,r),this.arcTo(n,e+i,n,e,r),this.arcTo(n,e,n+t,e,r),this.closePath()});var yp="venio-demo-",gp="venio-demos-ouvertes",vp=yp+"13-torrefacteur",ky=3e6,_p=n=>n.startsWith(yp),Md=n=>n===vp||n.startsWith(`${vp}-`),vl=n=>n.length*(/[^\0-\xff]/.test(n)?2:1);try{let n=()=>Object.keys(localStorage).filter(_p),e=Storage.prototype.setItem,t=()=>{try{return JSON.parse(localStorage.getItem(gp))||{}}catch{return{}}},i=a=>{try{e.call(localStorage,gp,JSON.stringify(a))}catch{}},s=a=>{let o=t();i(Object.fromEntries(n().map(c=>[c,a.includes(c)?Date.now():o[c]??0])))},r=(a,o,c)=>{let l=t(),u=new Map(n().filter(f=>f!==a).map(f=>[f,vl(f)+vl(localStorage.getItem(f)??"")])),h=[...u.values()].reduce((f,m)=>f+m,vl(a)+vl(o)),d=[];for(let f of[...u.keys()].filter(m=>!Md(m)).sort((m,p)=>(l[m]??0)-(l[p]??0))){if(h<=c)break;h-=u.get(f),d.push(f),delete l[f]}if(d.length){i(l);for(let f of d)localStorage.removeItem(f)}};s(n().filter(Md)),Storage.prototype.setItem=function(a,o){let c=String(a);if(!_p(c)||this!==localStorage)return e.call(this,a,o);let l=String(o);r(c,l,ky);try{e.call(this,c,l)}catch{r(c,l,0),e.call(this,c,l)}s([c])},addEventListener("storage",a=>{a.key&&Md(a.key)&&a.newValue===null&&!(a.key in t())&&a.stopImmediatePropagation()},!0)}catch{}bt();bt();Oa();bt();Rn();pt();It();Vt();Oa();function Ff({degree:n,size:e="big",ghost:t}){let i=(r,a)=>{let o=r/6*Math.PI*2-Math.PI/2;return`${(Math.cos(o)*a*70).toFixed(1)},${(Math.sin(o)*a*70).toFixed(1)}`},s=Xi(n);return _`<svg class=${"radar "+e} viewBox="-164 -92 328 184" role="img" aria-label=${"Profil d’arômes : "+ks.map((r,a)=>`${r} ${Math.round(s[a]*10)} sur 10`).join(", ")}>
    ${[.33,.66,1].map(r=>_`<polygon class="web" points=${ks.map((a,o)=>i(o,r)).join(" ")}/>`)}
    ${ks.map((r,a)=>_`<line class="web" x1="0" y1="0" x2=${i(a,1).split(",")[0]} y2=${i(a,1).split(",")[1]}/>`)}
    ${t!=null&&_`<polygon class="ghost" points=${Xi(t).map((r,a)=>i(a,r)).join(" ")}/>`}
    <polygon class="shape" points=${s.map((r,a)=>i(a,r)).join(" ")}/>
    ${s.map((r,a)=>_`<circle class="dot" cx=${i(a,r).split(",")[0]} cy=${i(a,r).split(",")[1]} r="2.6"/>`)}
    ${ks.map((r,a)=>{let[o,c]=i(a,1.19).split(",").map(Number);return _`<text x=${o} y=${c+4} text-anchor=${Math.abs(o)<5?"middle":o>0?"start":"end"}>${r}</text>`})}
  </svg>`}var iA=(n,e)=>n.reduce((t,i)=>Math.abs(i.roast-e)<Math.abs(t.roast-e)?i:t);function Qv(){let n=st(),[e,t]=H(Vu()?.66:.3),i=en(null),s=()=>{cancelAnimationFrame(i.current),i.current=null},r=(h=.3,d=.66)=>{if(s(),Vu())return t(d);let f=null,m=0,p=v=>{f??(f=v);let g=Math.min(1,(v-f)/9e3),b=h+(d-h)*(1-Math.pow(1-g,1.5));(v-m>60||g===1)&&(m=v,t(b)),g<1&&(i.current=requestAnimationFrame(p))};i.current=requestAnimationFrame(p)};_t(()=>(r(),s),[]),_t(()=>ka("hero",e),[e]);let a=en(null),o=h=>{if(Mf(h.clientX/innerWidth*2-1,1-h.clientY/innerHeight*2),h.target.closest(".hero-ui"))return a.current=null;a.current&&sv(h.clientX,h.clientY,h.clientX-a.current[0],h.clientY-a.current[1]),a.current=[h.clientX,h.clientY]},c=iA(vt(n),e),l=e<.5,u=Mi(J());return _`<section class="hero" data-scene="hero" onPointerMove=${o} onPointerLeave=${()=>{a.current=null,Mf(0,0)}}>
    <div class="hero-title">
      <h1>Réglez la torréfaction.</h1>
      <p>Brûlerie Marsac, Paris 11<sup>e</sup>. Prochaine fournée ${di(u)}.</p>
    </div>

    <div class="hero-aroma hero-ui">
      <${Ff} degree=${e} />
    </div>

    <div class="hero-match hero-ui" aria-live="polite">
      ${l?_`<h2>Encore trop tôt</h2><p>Sous 196 °C, le grain sent l’herbe et le pain. Poussez la manette.</p>`:_`<h2>${c.name}</h2><p>${c.notes}</p>
        <div class="row"><button class="btn" onClick=${()=>ce(()=>Zu(c.id,250,"En grains"),`${c.short}, 250 g, au panier.`,{undoable:!0})}>Ajouter · ${ie(Gi(c,250))}</button>
        <a class="link" href="#/cafes">Toute la carte</a></div>`}
    </div>

    <div class="roaster hero-ui">
      <div class="readout">
        <output class="temp">${Math.round(Si(e))}<small>°C</small></output>
        <div><strong>${Cd(e)}</strong><span>${Fn(nm(e))}<i> dans le tambour</i></span></div>
        <button class="btn ghost" onClick=${()=>r(.12,.72)}>Rejouer</button>
      </div>
      <div class="lever">
        <input type="range" min="0" max="1000" step="1" value=${Math.round(e*1e3)} style=${`--p:${e*100}%`} aria-label="Degré de torréfaction" aria-valuetext=${`${Cd(e)}, ${Math.round(Si(e))} degrés`}
          onInput=${h=>{s(),t(h.target.value/1e3)}}/>
        <div class="ticks" aria-hidden="true">
          ${[["Vert",0],["Blond",.38],["1er craquement",Fs],["2e craquement",.9]].map(([h,d])=>_`<span style=${`left:${d*100}%`} class=${e>=d?"on":""}>${h}</span>`)}
        </div>
      </div>
    </div>
  </section>`}bt();pt();It();Rn();Vt();Oa();function e_(){let n=st(),[e,t]=H("guji"),[i,s]=H(null),[r,a]=H(250),[o,c]=H("En grains"),l=vt(n).sort((d,f)=>d.roast-f.roast),u=l.find(d=>d.id===(i||e))||l[0];_t(()=>ka("cafes",u.roast),[u.id]);let h=n.roasts.reduce((d,f)=>f.date>d?f.date:d,"");return _`<section class="band cafes" id="cafes" data-scene="cafes">
    <div class="column">
      <h2>La carte</h2>
      <p class="lead">${l.length} cafés, dernière fournée le ${qe(h)}. Touchez un nom : le tambour prend sa couleur.</p>
      <ul class="crus" onMouseLeave=${()=>s(null)}>
        ${l.map(d=>{let f=e===d.id,m=Lr(n,d.id);return _`<li key=${d.id} class=${f?"on":""} onMouseEnter=${()=>s(d.id)}>
          <button class="cru" aria-expanded=${f} onClick=${()=>{t(d.id),s(null)}}>
            <i class="swatch" style=${`--c:${Us(d.roast,1.15)}`}></i>
            <span class="who"><strong>${d.name}</strong><span>${d.notes}</span></span>
            <span class="price">${ie(Gi(d,250))}<span>les 250 g</span></span>
          </button>
          ${f&&_`<div class="detail">
            <div>
              <p>${d.blurb}</p>
              <dl>
                <div><dt>Région</dt><dd>${d.region}</dd></div>
                <div><dt>Procédé</dt><dd>${d.process}</dd></div>
                <div><dt>Altitude</dt><dd>${d.altitude.toLocaleString("fr-FR")} m</dd></div>
                <div><dt>Sorti à</dt><dd>${Math.round(Si(d.roast))} °C</dd></div>
              </dl>
            </div>
            <${Ff} degree=${d.roast} size="small" />
            <div class="buy">
              <div class="seg" role="group" aria-label="Poids">${Vi.map(p=>_`<button aria-pressed=${r===p} onClick=${()=>a(p)}>${p===1e3?"1 kg":p+" g"}</button>`)}</div>
              <select aria-label="Mouture" value=${o} onChange=${p=>c(p.target.value)}>${Hi.map(p=>_`<option value=${p}>${p}</option>`)}</select>
              <button class="btn" onClick=${()=>ce(()=>Zu(d.id,r,o),`${d.short}, ${ye(r)}, au panier.`,{undoable:!0})}>Ajouter · ${ie(Gi(d,r))}</button>
              <p class="stock">${m>=2e3?"En rayon, torréfié cette semaine.":`Presque épuisé : nouvelle fournée ${di(Mi())}.`}</p>
            </div>
          </div>`}
        </li>`})}
      </ul>
    </div>
  </section>`}bt();pt();It();Vt();Oa();function t_(){let n=st(),[e,t]=H({coffeeId:"huila",format:500,grind:"En grains",every:2,mode:"velo"}),[i,s]=H(1),[r,a]=H({name:"",email:"",address:"",zip:"75011"}),[o,c]=H(""),[l,u]=H(null),h=me(n,e.coffeeId);_t(()=>ka("abo",h.roast),[e.coffeeId]);let d=ei(n,e),f=ls({...e,nextDate:ci()}),m=(b,M)=>{t({...e,[b]:M}),u(null)},p=b=>{b.preventDefault(),c("");try{u(Qu(r,e)),s(1)}catch(M){c(M.message)}},v=(b,M)=>_`<input value=${r[b]} onInput=${y=>a({...r,[b]:y.target.value})} ...${M}/>`,g=(b,M,y)=>_`<div class="seg wrap" role="group">${M.map(T=>_`<button type="button" aria-pressed=${e[b]===T} onClick=${()=>m(b,T)}>${y(T)}</button>`)}</div>`;return _`<section class="band abo" id="abonnement" data-scene="abo">
    <div class="column right">
      <h2>Votre café arrive avant la fin du paquet.</h2>
      <p class="lead">Torréfié deux jours avant de partir, ${n.settings.subDiscount} % de moins qu’à la boutique. Sautez, avancez ou arrêtez quand vous voulez.</p>

      ${l?_`<div class="done" role="status">
        <h3>C’est parti.</h3>
        <p>Première livraison ${qe(l.nextDate)}. Elle figure déjà dans votre espace.</p>
        <div class="row"><button class="btn" onClick=${()=>rt("#/client")}>Voir mon espace</button><button class="btn ghost" onClick=${()=>u(null)}>Autre abonnement</button></div>
      </div>`:i===1?_`<div class="config">
        <${Z} label="Café"><select value=${e.coffeeId} onChange=${b=>m("coffeeId",b.target.value)}>${vt(n).map(b=>_`<option value=${b.id}>${b.name}</option>`)}</select></${Z}>
        <div class="field"><span>Poids par envoi</span>${g("format",Vi,b=>b===1e3?"1 kg":b+" g")}</div>
        <div class="field"><span>Mouture</span>${g("grind",Hi,b=>b)}</div>
        <div class="field"><span>Rythme</span>${g("every",Dr,b=>b===1?"Chaque semaine":`Toutes les ${b} semaines`)}</div>
        <div class="field"><span>Réception</span>${g("mode",Object.keys(yi),b=>({velo:"Vélo, Paris",colis:"Colis",retrait:"Retrait"})[b])}</div>
        <ol class="timeline" aria-label="Prochaines livraisons">${f.map(b=>_`<li key=${b}><i></i><span>${Ke(wt(b))}</span></li>`)}</ol>
        <div class="total"><div><strong>${ie(d.total)}</strong><span>par envoi${d.shipping?`, dont ${ie(d.shipping)} de port`:", port offert"}</span></div>
          <button class="btn" onClick=${()=>s(2)}>Continuer</button></div>
      </div>`:_`<form class="config" onSubmit=${p} novalidate>
        <p class="recap">${h.short} · ${e.format>=1e3?"1 kg":e.format+" g"} · ${e.grind.toLowerCase()} · ${e.every===1?"chaque semaine":`toutes les ${e.every} semaines`} · ${ie(d.total)}</p>
        <div class="two"><${Z} label="Nom">${v("name",{autocomplete:"name"})}</${Z}>
        <${Z} label="E-mail">${v("email",{type:"email",autocomplete:"email",placeholder:"vous@exemple.example"})}</${Z}></div>
        ${e.mode!=="retrait"&&_`<div class="two"><${Z} label="Adresse">${v("address",{autocomplete:"street-address"})}</${Z}>
        <${Z} label="Code postal">${v("zip",{inputmode:"numeric",maxlength:5})}</${Z}></div>`}
        <p class="sim">Paiement simulé : aucune carte n’est demandée.</p>
        ${o&&_`<p class="error" role="alert">${o}</p>`}
        <div class="row"><button type="button" class="btn ghost" onClick=${()=>s(1)}>Modifier</button><button class="btn" type="submit">Commencer l’abonnement</button></div>
      </form>`}
    </div>
  </section>`}bt();pt();It();Vt();var n_={name:"",contact:"",email:"",phone:"",kg:5,coffees:"Espresso",message:""};function i_(){let n=st(),[e,t]=H(n_),[i,s]=H(null),[r,a]=H(""),[o,c]=H(null),l=uv(n,6),u=f=>m=>t({...e,[f]:f==="kg"?+m.target.value:m.target.value}),h=Math.round(e.kg*4.33*n.coffees.find(f=>f.id==="marsac").pro);return _`<section class="band pros" id="pros" data-scene="pros">
    <div class="column">
      <h2>Le café de votre comptoir, torréfié le matin même.</h2>
      <p class="lead">Cafés, restaurants, bureaux : livraison à vélo les mardis, jeudis et samedis, facture à trente jours, réglage de votre moulin sur place.</p>
      ${o?_`<div class="done" role="status">
        <h3>Demande reçue, ${o.contact}.</h3>
        <p>${o.slot?`Dégustation réservée ${qe(o.slot.date)} à ${Dt(o.slot.at)}.`:"Nous vous rappelons sous deux jours."} Le devis arrivera ensuite dans votre espace client.</p>
        <div class="row"><button class="btn" onClick=${()=>rt("#/gestion/clients")}>Voir côté brûlerie</button><button class="btn ghost" onClick=${()=>c(null)}>Nouvelle demande</button></div>
      </div>`:_`<form class="config" onSubmit=${f=>{f.preventDefault(),a("");try{let m=Ev({...e,slot:i&&l.find(p=>p.date===i.date&&p.at===i.at)?i:null});c({...m,slot:i}),t(n_),s(null)}catch(m){a(m.message)}}} novalidate>
        <div class="two"><${Z} label="Établissement"><input value=${e.name} onInput=${u("name")} autocomplete="organization"/></${Z}>
        <${Z} label="Votre nom"><input value=${e.contact} onInput=${u("contact")} autocomplete="name"/></${Z}></div>
        <div class="two"><${Z} label="E-mail"><input type="email" value=${e.email} onInput=${u("email")} autocomplete="email"/></${Z}>
        <${Z} label="Téléphone"><input type="tel" value=${e.phone} onInput=${u("phone")} autocomplete="tel"/></${Z}></div>
        <${Z} label=${`Par semaine : ${e.kg} kg`} hint=${`Environ ${ie(h)} HT par mois en Mélange Marsac.`}>
          <input type="range" min="1" max="30" value=${e.kg} style=${`--p:${(e.kg-1)/29*100}%`} onInput=${u("kg")}/></${Z}>
        <div class="field"><span>Dégustation à la brûlerie (facultatif)</span>
          <div class="seg wrap">${l.map(f=>_`<button type="button" aria-pressed=${!!i&&i.date===f.date&&i.at===f.at} onClick=${()=>s(i&&i.date===f.date&&i.at===f.at?null:f)}>${Ke(wt(f.date))}, ${Dt(f.at)}</button>`)}</div></div>
        <${Z} label="Votre projet"><textarea rows="2" value=${e.message} onInput=${u("message")} placeholder="Machine, volume, envies"></textarea></${Z}>
        ${r&&_`<p class="error" role="alert">${r}</p>`}
        <button class="btn" type="submit">Demander un devis</button>
      </form>`}
      <table class="tarifs"><caption>Au kilo, hors taxes</caption><tbody>
        ${vt(n).sort((f,m)=>f.pro-m.pro).map(f=>_`<tr><th scope="row">${f.name}</th><td>${ie(f.pro)}</td></tr>`)}
      </tbody></table>
    </div>
  </section>`}function s_(){return _`<section class="band maison" id="brulerie" data-scene="maison">
    <div class="column right">
      <h2>Passez sentir la fournée.</h2>
      <p class="lead">Le tambour de 12 kg tourne derrière le comptoir. Les grains tombent ensuite dans le bac, où l’air et les bras les refroidissent en quatre minutes.</p>
      <dl class="infos">
        <div><dt>Adresse</dt><dd>17 rue des Trois-Tonneliers<br/>75011 Paris</dd></div>
        <div><dt>Boutique</dt><dd>Mardi au samedi<br/>9 h à 19 h</dd></div>
        <div><dt>Fournées</dt><dd>Lundi, mercredi, vendredi<br/>prochaine ${Bt(Mi())}</dd></div>
        <div><dt>Tournée à vélo</dt><dd>Mardi, jeudi, samedi<br/>prochaine ${Bt(An())}</dd></div>
        <div><dt>Téléphone</dt><dd><a href="tel:+33199004280">01 99 00 42 80</a></dd></div>
        <div><dt>Courriel</dt><dd><a href="mailto:bonjour@brulerie-marsac.example">bonjour@brulerie-marsac.example</a></dd></div>
      </dl>
    </div>
    <footer class="foot">Projet de démonstration conçu par Venio. Entreprise et données fictives.</footer>
  </section>`}bt();pt();It();Vt();function r_({onClose:n}){let e=st(),t=Cf(e),[i,s]=H({name:"",email:"",address:"",zip:"75011",mode:"velo"}),[r,a]=H(1),[o,c]=H(""),[l,u]=H(null),h=Qn(t),d=Ba(e,i.mode,h.ttc),f=Qn(t,d),m=v=>{v.preventDefault(),c("");try{u(pv(i))}catch(g){c(g.message)}},p=(v,g)=>_`<input value=${i[v]} onInput=${b=>s({...i,[v]:b.target.value})} ...${g}/>`;return _`<${ct} title=${l?"Merci":"Votre panier"} onClose=${n} side>
    ${l?_`<div class="done">
      <h3>Commande ${l.number}</h3>
      <p>${ie(l.ttc)} réglés (paiement simulé). Arrivée prévue ${qe(l.date)}.</p>
      <div class="row"><button class="btn" onClick=${()=>{n(),rt("#/client/commandes")}}>Suivre ma commande</button><button class="btn ghost" onClick=${n}>Fermer</button></div>
    </div>`:t.length?_`<ul class="cart">${t.map((v,g)=>_`<li key=${v.coffeeId+v.format+v.grind}>
        <div><strong>${me(e,v.coffeeId).short}</strong><span>${ye(v.format)} · ${v.grind.toLowerCase()}</span></div>
        <div class="qty"><button aria-label="Moins un" onClick=${()=>ce(()=>Ku(g,v.qty-1))}>−</button><output>${v.qty}</output><button aria-label="Plus un" onClick=${()=>ce(()=>Ku(g,v.qty+1))}>+</button></div>
        <span class="amount">${ie(v.unit*v.qty)}</span>
        <button class="link" onClick=${()=>ce(()=>Ku(g,0),"Article retiré.",{undoable:!0})}>Retirer</button>
      </li>`)}</ul>
      <dl class="sum"><div><dt>Cafés</dt><dd>${ie(h.ttc)}</dd></div>
        <div><dt>Port</dt><dd>${d?ie(d):"offert"}</dd></div>
        <div class="big"><dt>Total TTC</dt><dd>${ie(f.ttc)}</dd></div>
        <div><dt>dont TVA 5,5 %</dt><dd>${ie(f.tva)}</dd></div></dl>
      ${d>0&&_`<p class="hint">Encore ${ie(e.settings.freeShipping-h.ttc)} et le port est offert.</p>`}
      ${r===1?_`<button class="btn full" onClick=${()=>a(2)}>Commander</button>`:_`<form onSubmit=${m} novalidate>
        <${Z} label="Réception"><select value=${i.mode} onChange=${v=>s({...i,mode:v.target.value})}>${Object.entries(yi).map(([v,g])=>_`<option value=${v}>${g}</option>`)}</select></${Z}>
        <${Z} label="Nom">${p("name",{autocomplete:"name","data-autofocus":!0})}</${Z}>
        <${Z} label="E-mail">${p("email",{type:"email",autocomplete:"email"})}</${Z}>
        ${i.mode!=="retrait"&&_`<${Z} label="Adresse">${p("address",{autocomplete:"street-address"})}</${Z}>
          <${Z} label="Code postal">${p("zip",{inputmode:"numeric",maxlength:5})}</${Z}>`}
        <p class="sim">Paiement simulé : aucune carte n’est demandée, rien n’est débité.</p>
        ${o&&_`<p class="error" role="alert">${o}</p>`}
        <button class="btn full" type="submit">Payer ${ie(f.ttc)} (simulé)</button>
      </form>`}`:_`<p class="empty">Le panier est vide.</p><button class="btn" onClick=${()=>{n(),rt("#/cafes")}}>Voir la carte</button>`}
  </${ct}>`}var sA={cafes:"cafes",abonnement:"abonnement",pros:"pros",brulerie:"brulerie"};function a_({route:n}){let e=st(),[t,i]=H(!1),[s,r]=H(!1),a=en(null),o=e.cart.reduce((l,u)=>l+u.qty,0);return _t(()=>{bf(!0);let l=0,u=()=>{l=0;let d=innerHeight,f=[...a.current.querySelectorAll("[data-scene]")],m="hero",p="hero",v=0;for(let g=1;g<f.length;g++){let b=Math.min(1,Math.max(0,(d*.92-f[g].getBoundingClientRect().top)/(d*.72)));b>0&&(m=f[g-1].dataset.scene,p=f[g].dataset.scene,v=b)}iv(m,p,v),r(scrollY>innerHeight*.5)},h=()=>{l||(l=requestAnimationFrame(u))};return addEventListener("scroll",h,{passive:!0}),addEventListener("resize",h),u(),()=>{removeEventListener("scroll",h),removeEventListener("resize",h),cancelAnimationFrame(l),bf(!1)}},[]),_t(()=>{var h;let l=sA[n[0]],u=matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth";l?(h=document.getElementById(l))==null||h.scrollIntoView({behavior:u}):scrollY>0&&scrollTo({top:0,behavior:u})},[n]),_`<div class="site" ref=${a} onClick=${l=>{let u=l.target.closest('a[href^="#/"]');u&&u.getAttribute("href")===(location.hash||"#/")&&(l.preventDefault(),dispatchEvent(new HashChangeEvent("hashchange")))}}>
    <header class=${"top"+(s?" solid":"")}>
      <a class="brand" href="#/"><${jr}/><span>Brûlerie <b>Marsac</b></span></a>
      <nav class="menu" aria-label="La brûlerie">
        <a href="#/cafes">Les cafés</a><a href="#/abonnement">Abonnement</a><a href="#/pros">Professionnels</a><a href="#/brulerie">Venir</a>
      </nav>
      <button class="cart-btn" onClick=${()=>i(!0)} aria-label=${`Panier, ${o} article${o>1?"s":""}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2zM9 8V6.500a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
        ${o>0&&_`<b>${o}</b>`}
      </button>
      <${Xr} face="site"/>
    </header>
    <main><${Qv}/><${e_}/><${t_}/><${i_}/><${s_}/></main>
    ${t&&_`<${r_} onClose=${()=>i(!1)}/>`}
  </div>`}var Ry=()=>location.hash.replace(/^#\/?/,"").split("/").filter(Boolean),lw={site:"Brûlerie Marsac, torréfacteur à Paris",client:"Espace client · Brûlerie Marsac",gestion:"Gestion · Brûlerie Marsac"};function cw(){let[n,e]=H(Ry),[t,i]=H({});_t(()=>{let a=()=>e(Ry());return addEventListener("hashchange",a),()=>removeEventListener("hashchange",a)},[]);let s=n[0]==="client"?"client":n[0]==="gestion"?"gestion":"site";_t(()=>{document.title=lw[s],document.body.dataset.face=s,s!=="site"&&scrollTo(0,0),s==="client"&&!t.client&&Promise.resolve().then(()=>(N_(),L_)).then(a=>i(o=>({...o,client:a.Client}))),s==="gestion"&&!t.gestion&&Promise.resolve().then(()=>(Ey(),wy)).then(a=>i(o=>({...o,gestion:a.Gestion})))},[s]);let r=s==="site"?a_:t[s];return _`${r?_`<${r} key=${s} route=${s==="site"?n:n.slice(1)}/>`:_`<p class="loading">Ouverture…</p>`}
    <${Em}/><${Rm}/>`}var Cy=document.getElementById("app");Cy.textContent="";wd(_`<${cw}/>`,Cy);
