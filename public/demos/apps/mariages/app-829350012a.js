var h_=Object.defineProperty;var et=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var _l=(n,e)=>{for(var t in e)h_(n,t,{get:e[t],enumerable:!0})};function Es(n,e){for(var t in e)n[t]=e[t];return n}function Cf(n){var e=n.parentNode;e&&e.removeChild(n)}function Rf(n,e,t){var i,s,r,a={};for(r in e)r=="key"?i=e[r]:r=="ref"?s=e[r]:a[r]=e[r];if(arguments.length>2&&(a.children=arguments.length>3?Al.call(arguments,2):t),typeof n=="function"&&n.defaultProps!=null)for(r in n.defaultProps)a[r]===void 0&&(a[r]=n.defaultProps[r]);return yl(n,a,i,s,null)}function yl(n,e,t,i,s){var r={type:n,props:e,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:s??++Ef};return ft.vnode!=null&&ft.vnode(r),r}function Cl(n){return n.children}function Ml(n,e){this.props=n,this.context=e}function Er(n,e){if(e==null)return n.__?Er(n.__,n.__.__k.indexOf(n)+1):null;for(var t;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null)return t.__e;return typeof n.type=="function"?Er(n):null}function If(n){var e,t;if((n=n.__)!=null&&n.__c!=null){for(n.__e=n.__c.base=null,e=0;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null){n.__e=n.__c.base=t.__e;break}return If(n)}}function pf(n){(!n.__d&&(n.__d=!0)&&Va.push(n)&&!El.__r++||hf!==ft.debounceRendering)&&((hf=ft.debounceRendering)||Tf)(El)}function El(){for(var n;El.__r=Va.length;)n=Va.sort(function(e,t){return e.__v.__b-t.__v.__b}),Va=[],n.some(function(e){var t,i,s,r,a,o;e.__d&&(a=(r=(t=e).__v).__e,(o=t.__P)&&(i=[],(s=Es({},r)).__v=r.__v+1,Bd(o,r,s,t.__n,o.ownerSVGElement!==void 0,r.__h!=null?[a]:null,i,a??Er(r),r.__h),Df(i,r),r.__e!=a&&If(r)))})}function $f(n,e,t,i,s,r,a,o,l,c){var u,d,h,p,m,y,f,g=i&&i.__k||Af,M=g.length;for(t.__k=[],u=0;u<e.length;u++)if((p=t.__k[u]=(p=e[u])==null||typeof p=="boolean"?null:typeof p=="string"||typeof p=="number"||typeof p=="bigint"?yl(null,p,null,null,p):Array.isArray(p)?yl(Cl,{children:p},null,null,null):p.__b>0?yl(p.type,p.props,p.key,null,p.__v):p)!=null){if(p.__=t,p.__b=t.__b+1,(h=g[u])===null||h&&p.key==h.key&&p.type===h.type)g[u]=void 0;else for(d=0;d<M;d++){if((h=g[d])&&p.key==h.key&&p.type===h.type){g[d]=void 0;break}h=null}Bd(n,p,h=h||wl,s,r,a,o,l,c),m=p.__e,(d=p.ref)&&h.ref!=d&&(f||(f=[]),h.ref&&f.push(h.ref,null,p),f.push(d,p.__c||m,p)),m!=null?(y==null&&(y=m),typeof p.type=="function"&&p.__k!=null&&p.__k===h.__k?p.__d=l=Pf(p,l,n):l=Lf(n,p,h,g,m,l),c||t.type!=="option"?typeof t.type=="function"&&(t.__d=l):n.value=""):l&&h.__e==l&&l.parentNode!=n&&(l=Er(h))}for(t.__e=y,u=M;u--;)g[u]!=null&&(typeof t.type=="function"&&g[u].__e!=null&&g[u].__e==t.__d&&(t.__d=Er(i,u+1)),Uf(g[u],g[u]));if(f)for(u=0;u<f.length;u++)Nf(f[u],f[++u],f[++u])}function Pf(n,e,t){var i,s;for(i=0;i<n.__k.length;i++)(s=n.__k[i])&&(s.__=n,e=typeof s.type=="function"?Pf(s,e,t):Lf(t,s,s,n.__k,s.__e,e));return e}function Lf(n,e,t,i,s,r){var a,o,l;if(e.__d!==void 0)a=e.__d,e.__d=void 0;else if(t==null||s!=r||s.parentNode==null)e:if(r==null||r.parentNode!==n)n.appendChild(s),a=null;else{for(o=r,l=0;(o=o.nextSibling)&&l<i.length;l+=2)if(o==s)break e;n.insertBefore(s,r),a=r}return a!==void 0?a:s.nextSibling}function ff(n,e,t){e[0]==="-"?n.setProperty(e,t):n[e]=t==null?"":typeof t!="number"||v_.test(e)?t:t+"px"}function bl(n,e,t,i,s){var r;e:if(e==="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof i=="string"&&(n.style.cssText=i=""),i)for(e in i)t&&e in t||ff(n.style,e,"");if(t)for(e in t)i&&t[e]===i[e]||ff(n.style,e,t[e])}else if(e[0]==="o"&&e[1]==="n")r=e!==(e=e.replace(/Capture$/,"")),e=e.toLowerCase()in n?e.toLowerCase().slice(2):e.slice(2),n.l||(n.l={}),n.l[e+r]=t,t?i||n.addEventListener(e,r?gf:mf,r):n.removeEventListener(e,r?gf:mf,r);else if(e!=="dangerouslySetInnerHTML"){if(s)e=e.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(e!=="href"&&e!=="list"&&e!=="form"&&e!=="tabIndex"&&e!=="download"&&e in n)try{n[e]=t??"";break e}catch{}typeof t=="function"||(t!=null&&(t!==!1||e[0]==="a"&&e[1]==="r")?n.setAttribute(e,t):n.removeAttribute(e))}}function mf(n){this.l[n.type+!1](ft.event?ft.event(n):n)}function gf(n){this.l[n.type+!0](ft.event?ft.event(n):n)}function Bd(n,e,t,i,s,r,a,o,l){var c,u,d,h,p,m,y,f,g,M,E,S=e.type;if(e.constructor!==void 0)return null;t.__h!=null&&(l=t.__h,o=e.__e=t.__e,e.__h=null,r=[o]),(c=ft.__b)&&c(e);try{e:if(typeof S=="function"){if(f=e.props,g=(c=S.contextType)&&i[c.__c],M=c?g?g.props.value:c.__:i,t.__c?y=(u=e.__c=t.__c).__=u.__E:("prototype"in S&&S.prototype.render?e.__c=u=new S(f,M):(e.__c=u=new Ml(f,M),u.constructor=S,u.render=x_),g&&g.sub(u),u.props=f,u.state||(u.state={}),u.context=M,u.__n=i,d=u.__d=!0,u.__h=[]),u.__s==null&&(u.__s=u.state),S.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=Es({},u.__s)),Es(u.__s,S.getDerivedStateFromProps(f,u.__s))),h=u.props,p=u.state,d)S.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(S.getDerivedStateFromProps==null&&f!==h&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(f,M),!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(f,u.__s,M)===!1||e.__v===t.__v){u.props=f,u.state=u.__s,e.__v!==t.__v&&(u.__d=!1),u.__v=e,e.__e=t.__e,e.__k=t.__k,e.__k.forEach(function(x){x&&(x.__=e)}),u.__h.length&&a.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(f,u.__s,M),u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(h,p,m)})}u.context=M,u.props=f,u.state=u.__s,(c=ft.__r)&&c(e),u.__d=!1,u.__v=e,u.__P=n,c=u.render(u.props,u.state,u.context),u.state=u.__s,u.getChildContext!=null&&(i=Es(Es({},i),u.getChildContext())),d||u.getSnapshotBeforeUpdate==null||(m=u.getSnapshotBeforeUpdate(h,p)),E=c!=null&&c.type===Cl&&c.key==null?c.props.children:c,$f(n,Array.isArray(E)?E:[E],e,t,i,s,r,a,o,l),u.base=e.__e,e.__h=null,u.__h.length&&a.push(u),y&&(u.__E=u.__=null),u.__e=!1}else r==null&&e.__v===t.__v?(e.__k=t.__k,e.__e=t.__e):e.__e=__(t.__e,e,t,i,s,r,a,l);(c=ft.diffed)&&c(e)}catch(x){e.__v=null,(l||r!=null)&&(e.__e=o,e.__h=!!l,r[r.indexOf(o)]=null),ft.__e(x,e,t)}}function Df(n,e){ft.__c&&ft.__c(e,n),n.some(function(t){try{n=t.__h,t.__h=[],n.some(function(i){i.call(t)})}catch(i){ft.__e(i,t.__v)}})}function __(n,e,t,i,s,r,a,o){var l,c,u,d=t.props,h=e.props,p=e.type,m=0;if(p==="svg"&&(s=!0),r!=null){for(;m<r.length;m++)if((l=r[m])&&(l===n||(p?l.localName==p:l.nodeType==3))){n=l,r[m]=null;break}}if(n==null){if(p===null)return document.createTextNode(h);n=s?document.createElementNS("http://www.w3.org/2000/svg",p):document.createElement(p,h.is&&h),r=null,o=!1}if(p===null)d===h||o&&n.data===h||(n.data=h);else{if(r=r&&Al.call(n.childNodes),c=(d=t.props||wl).dangerouslySetInnerHTML,u=h.dangerouslySetInnerHTML,!o){if(r!=null)for(d={},m=0;m<n.attributes.length;m++)d[n.attributes[m].name]=n.attributes[m].value;(u||c)&&(u&&(c&&u.__html==c.__html||u.__html===n.innerHTML)||(n.innerHTML=u&&u.__html||""))}if((function(y,f,g,M,E){var S;for(S in g)S==="children"||S==="key"||S in f||bl(y,S,null,g[S],M);for(S in f)E&&typeof f[S]!="function"||S==="children"||S==="key"||S==="value"||S==="checked"||g[S]===f[S]||bl(y,S,f[S],g[S],M)})(n,h,d,s,o),u)e.__k=[];else if(m=e.props.children,$f(n,Array.isArray(m)?m:[m],e,t,i,s&&p!=="foreignObject",r,a,r?r[0]:t.__k&&Er(t,0),o),r!=null)for(m=r.length;m--;)r[m]!=null&&Cf(r[m]);o||("value"in h&&(m=h.value)!==void 0&&(m!==n.value||p==="progress"&&!m)&&bl(n,"value",m,d.value,!1),"checked"in h&&(m=h.checked)!==void 0&&m!==n.checked&&bl(n,"checked",m,d.checked,!1))}return n}function Nf(n,e,t){try{typeof n=="function"?n(e):n.current=e}catch(i){ft.__e(i,t)}}function Uf(n,e,t){var i,s;if(ft.unmount&&ft.unmount(n),(i=n.ref)&&(i.current&&i.current!==n.__e||Nf(i,null,e)),(i=n.__c)!=null){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(r){ft.__e(r,e)}i.base=i.__P=null}if(i=n.__k)for(s=0;s<i.length;s++)i[s]&&Uf(i[s],e,typeof n.type!="function");t||n.__e==null||Cf(n.__e),n.__e=n.__d=void 0}function x_(n,e,t){return this.constructor(n,t)}function Ff(n,e,t){var i,s,r;ft.__&&ft.__(n,e),s=(i=typeof t=="function")?null:t&&t.__k||e.__k,r=[],Bd(e,n=(!i&&t||e).__k=Rf(Cl,null,[n]),s||wl,wl,e.ownerSVGElement!==void 0,!i&&t?[t]:s?null:e.firstChild?Al.call(e.childNodes):null,r,!i&&t?t:s?s.__e:e.firstChild,i),Df(r,n)}function kd(n,e){ft.__h&&ft.__h(yi,n,Tl||e),Tl=0;var t=yi.__H||(yi.__H={__:[],__h:[]});return n>=t.__.length&&t.__.push({}),t.__[n]}function me(n){return Tl=1,b_(Bf,n)}function b_(n,e,t){var i=kd(Rl++,2);return i.t=n,i.__c||(i.__=[t?t(e):Bf(void 0,e),function(s){var r=i.t(i.__[0],s);i.__[0]!==r&&(i.__=[r,i.__[1]],i.__c.setState({}))}],i.__c=yi),i.__}function Vt(n,e){var t=kd(Rl++,3);!ft.__s&&Of(t.__H,e)&&(t.__=n,t.__H=e,yi.__H.__h.push(t))}function rs(n){return Tl=5,y_(function(){return{current:n}},[])}function y_(n,e){var t=kd(Rl++,7);return Of(t.__H,e)&&(t.__=n(),t.__H=e,t.__h=n),t.__}function M_(){Fd.forEach(function(n){if(n.__P)try{n.__H.__h.forEach(Sl),n.__H.__h.forEach(Od),n.__H.__h=[]}catch(e){n.__H.__h=[],ft.__e(e,n.__v)}}),Fd=[]}function Sl(n){var e=yi;typeof n.__c=="function"&&n.__c(),yi=e}function Od(n){var e=yi;n.__c=n.__(),yi=e}function Of(n,e){return!n||n.length!==e.length||e.some(function(t,i){return t!==n[i]})}function Bf(n,e){return typeof e=="function"?e(n):e}var Al,ft,Ef,Va,Tf,hf,g_,wl,Af,v_,Rl,yi,vf,Tl,Fd,_f,xf,bf,yf,Mf,Sf,kf,wf,b,Ft=et(()=>{wl={},Af=[],v_=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;Al=Af.slice,ft={__e:function(n,e){for(var t,i,s;e=e.__;)if((t=e.__c)&&!t.__)try{if((i=t.constructor)&&i.getDerivedStateFromError!=null&&(t.setState(i.getDerivedStateFromError(n)),s=t.__d),t.componentDidCatch!=null&&(t.componentDidCatch(n),s=t.__d),s)return t.__E=t}catch(r){n=r}throw n}},Ef=0,Ml.prototype.setState=function(n,e){var t;t=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=Es({},this.state),typeof n=="function"&&(n=n(Es({},t),this.props)),n&&Es(t,n),n!=null&&this.__v&&(e&&this.__h.push(e),pf(this))},Ml.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),pf(this))},Ml.prototype.render=Cl,Va=[],Tf=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,El.__r=0,g_=0;Tl=0,Fd=[],_f=ft.__b,xf=ft.__r,bf=ft.diffed,yf=ft.__c,Mf=ft.unmount;ft.__b=function(n){yi=null,_f&&_f(n)},ft.__r=function(n){xf&&xf(n),Rl=0;var e=(yi=n.__c).__H;e&&(e.__h.forEach(Sl),e.__h.forEach(Od),e.__h=[])},ft.diffed=function(n){bf&&bf(n);var e=n.__c;e&&e.__H&&e.__H.__h.length&&(Fd.push(e)!==1&&vf===ft.requestAnimationFrame||((vf=ft.requestAnimationFrame)||function(t){var i,s=function(){clearTimeout(r),Sf&&cancelAnimationFrame(i),setTimeout(t)},r=setTimeout(s,100);Sf&&(i=requestAnimationFrame(s))})(M_)),yi=void 0},ft.__c=function(n,e){e.some(function(t){try{t.__h.forEach(Sl),t.__h=t.__h.filter(function(i){return!i.__||Od(i)})}catch(i){e.some(function(s){s.__h&&(s.__h=[])}),e=[],ft.__e(i,t.__v)}}),yf&&yf(n,e)},ft.unmount=function(n){Mf&&Mf(n);var e=n.__c;if(e&&e.__H)try{e.__H.__.forEach(Sl)}catch(t){ft.__e(t,e.__v)}};Sf=typeof requestAnimationFrame=="function";kf=function(n,e,t,i){var s;e[0]=0;for(var r=1;r<e.length;r++){var a=e[r++],o=e[r]?(e[0]|=a?1:2,t[e[r++]]):e[++r];a===3?i[0]=o:a===4?i[1]=Object.assign(i[1]||{},o):a===5?(i[1]=i[1]||{})[e[++r]]=o:a===6?i[1][e[++r]]+=o+"":a?(s=n.apply(o,kf(n,o,t,["",null])),i.push(s),o[0]?e[0]|=2:(e[r-2]=0,e[r]=s)):i.push(o)}return i},wf=new Map,b=(function(n){var e=wf.get(this);return e||(e=new Map,wf.set(this,e)),(e=kf(this,e.get(n)||(e.set(n,e=(function(t){for(var i,s,r=1,a="",o="",l=[0],c=function(h){r===1&&(h||(a=a.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?l.push(0,h,a):r===3&&(h||a)?(l.push(3,h,a),r=2):r===2&&a==="..."&&h?l.push(4,h,0):r===2&&a&&!h?l.push(5,0,!0,a):r>=5&&((a||!h&&r===5)&&(l.push(r,0,a,s),r=6),h&&(l.push(r,h,0,s),r=6)),a=""},u=0;u<t.length;u++){u&&(r===1&&c(),c(u));for(var d=0;d<t[u].length;d++)i=t[u][d],r===1?i==="<"?(c(),l=[l],r=3):a+=i:r===4?a==="--"&&i===">"?(r=1,a=""):a=i+a[0]:o?i===o?o="":a+=i:i==='"'||i==="'"?o=i:i===">"?(c(),r=1):r&&(i==="="?(r=5,s=a,a=""):i==="/"&&(r<5||t[u][d+1]===">")?(c(),r===3&&(l=l[0]),r=l,(l=l[0]).push(2,0,r),r=0):i===" "||i==="	"||i===`
`||i==="\r"?(c(),r=2):a+=i),r===3&&a==="!--"&&(r=4,l=l[0])}return c(),l})(n)),e),arguments,[])).length>1?e:e[0]}).bind(Rf)});var Tr,ui,Zt,re,ce,zd,Bn,S_,w_,Il,as,Ga,Wa,Hd,Ot,Nt,Xe,Mi,qa,Mn,Hi,Ut,zf,Hf,E_,T_,ae,Vn,Mt,Ln,Bt=et(()=>{Tr=n=>String(n).padStart(2,"0"),ui=n=>`${n.getFullYear()}-${Tr(n.getMonth()+1)}-${Tr(n.getDate())}`,Zt=n=>{let[e,t,i]=n.split("-").map(Number);return new Date(e,t-1,i,12)},re=()=>ui(new Date),ce=(n,e)=>{let t=Zt(n);return t.setDate(t.getDate()+e),ui(t)},zd=(n,e)=>Math.round((Zt(e)-Zt(n))/864e5),Bn=n=>zd(re(),n),S_=n=>{let e=n%19,t=Math.floor(n/100),i=n%100,s=(19*e+t-Math.floor(t/4)-Math.floor((t-Math.floor((t+8)/25)+1)/3)+15)%30,r=(32+2*(t%4)+2*Math.floor(i/4)-s-i%4)%7,a=Math.floor((e+11*s+22*r)/451),o=Math.floor((s+r-7*a+114)/31);return ui(new Date(n,o-1,(s+r-7*a+114)%31+1,12))},w_=n=>{let e=Zt(n),t=S_(e.getFullYear());return e.getDay()===0||["01-01","05-01","05-08","07-14","08-15","11-01","11-11","12-25"].includes(n.slice(5))||[1,39,50].some(i=>ce(t,i)===n)},Il=n=>w_(n)?Il(ce(n,1)):n,as=n=>ce(n,(6-Zt(n).getDay()+7)%7),Ga=n=>new Intl.DateTimeFormat("fr-FR",n),Wa={long:Ga({weekday:"long",day:"numeric",month:"long",year:"numeric"}),medium:Ga({day:"numeric",month:"long",year:"numeric"}),short:Ga({day:"numeric",month:"short"}),month:Ga({month:"long",year:"numeric"}),mon:Ga({month:"short"})},Hd=n=>n.replace(/^1 /,"1er ").replace(/ 1 /," 1er "),Ot=n=>Hd(Wa.long.format(Zt(n))),Nt=n=>Hd(Wa.medium.format(Zt(n))),Xe=n=>Hd(Wa.short.format(Zt(n))),Mi=n=>Wa.month.format(Zt(n)),qa=n=>Wa.mon.format(Zt(n)).replace(".",""),Mn=n=>{let e=Bn(n);return e===0?"aujourd’hui":e===1?"demain":e===-1?"hier":e>0?`dans ${e} jours`:`il y a ${-e} jours`},Hi=n=>{let e=Bn(n);return e>0?`J−${e}`:e===0?"Jour J":`J+${-e}`},Ut=n=>{let e=(n%1440+1440)%1440;return`${Tr(Math.floor(e/60))} h ${Tr(e%60)}`},zf=n=>{let e=(n%1440+1440)%1440;return`${Tr(Math.floor(e/60))}:${Tr(e%60)}`},Hf=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},E_=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0}),T_=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}),ae=n=>(n%100===0?E_:T_).format(n/100),Vn=n=>{let e=Number(String(n).replace(/[\s\u00a0\u202f€]/g,"").replace(",","."));return Number.isFinite(e)?Math.round(e*100):NaN},Mt=(n,e,t=e+"s")=>`${n} ${n>1?t:e}`,Ln=n=>n.split(/[\s-]+/).filter(Boolean).map(e=>e[0]).slice(0,2).join("").toUpperCase()});var di,on,Gn,Ar,$l,Vf,Gf,Wf,qf,Pl,Cr,Ll,Rr,Xf,Zs,Vi,Sn=et(()=>{di=[{id:"complete",nom:"Organisation complète",prix:69e4,resume:"Du premier rendez-vous au dernier départ.",inclus:"Lieu, prestataires, budget, invités, plan de table et jour J."},{id:"coordination",nom:"Coordination du jour J",prix:24e4,resume:"Vous avez tout réservé, nous tenons la journée.",inclus:"Reprise des contrats, déroulé minute par minute, présence de 12 h à 3 h."},{id:"decor",nom:"Décor et table",prix:32e4,resume:"La table, les fleurs, la lumière.",inclus:"Direction artistique, fleuriste, vaisselle, nappage et mise en place."}],on=n=>di.find(e=>e.id===n)||di[0],Gn=["Lieu","Traiteur","Fleurs et décor","Photo et film","Musique","Papeterie","Tenues et beauté","Divers"],Ar="Honoraires Célandre",$l={Lieu:.24,Traiteur:.36,"Fleurs et décor":.11,"Photo et film":.09,Musique:.07,Papeterie:.02,"Tenues et beauté":.08,Divers:.03},Vf=[{id:"lieu",j:330,q:"maison",cat:"Lieu",t:"Visiter et réserver le lieu"},{id:"budget",j:300,q:"maries",cat:"Budget",t:"Valider le budget poste par poste"},{id:"traiteur",j:270,q:"maison",cat:"Traiteur",t:"Retenir le traiteur"},{id:"photo",j:250,q:"maison",cat:"Photo et film",t:"Retenir le photographe"},{id:"liste",j:210,q:"maries",cat:"Invités",t:"Dresser la liste des invités"},{id:"savedate",j:180,q:"maries",cat:"Papeterie",t:"Envoyer les « save the date »"},{id:"musique",j:165,q:"maison",cat:"Musique",t:"Retenir les musiciens et le DJ"},{id:"fleurs",j:140,q:"maison",cat:"Fleurs et décor",t:"Arrêter la direction florale"},{id:"fairepart",j:100,q:"maries",cat:"Papeterie",t:"Envoyer les faire-part"},{id:"mairie",j:75,q:"maries",cat:"Démarches",t:"Déposer le dossier en mairie"},{id:"degustation",j:60,q:"maries",cat:"Traiteur",t:"Dégustation et choix du menu"},{id:"relance",j:45,q:"maries",cat:"Invités",t:"Relancer les invités sans réponse"},{id:"plan",j:21,q:"maries",cat:"Invités",t:"Arrêter le plan de table"},{id:"effectifs",j:14,q:"maison",cat:"Traiteur",t:"Confirmer les couverts au traiteur"},{id:"deroule",j:7,q:"maison",cat:"Jour J",t:"Envoyer le déroulé aux prestataires"},{id:"repetition",j:1,q:"maries",cat:"Jour J",t:"Répétition de la cérémonie"},{id:"soldes",j:-10,q:"maison",cat:"Budget",t:"Solder les prestataires"}],Gf=[{t:600,d:150,titre:"Installation florale et décor",who:"Fleurs et décor",lieu:"Salle et jardin"},{t:750,d:120,titre:"Dressage des tables",who:"Traiteur",lieu:"Salle"},{t:810,d:120,titre:"Préparatifs des mariés",who:"Tenues et beauté",lieu:"Suite"},{t:870,d:45,titre:"Balances et sonorisation",who:"Musique",lieu:"Jardin"},{t:930,d:30,titre:"Arrivée des invités",who:"Maison",lieu:"Allée"},{t:960,d:45,titre:"Cérémonie laïque",who:"Musique",lieu:"Jardin"},{t:1005,d:30,titre:"Photos des familles",who:"Photo et film",lieu:"Parc"},{t:1035,d:105,titre:"Vin d’honneur",who:"Traiteur",lieu:"Terrasse"},{t:1140,d:20,titre:"Entrée des mariés",who:"Maison",lieu:"Salle"},{t:1160,d:40,titre:"Entrée",who:"Traiteur",lieu:"Salle"},{t:1200,d:55,titre:"Plat",who:"Traiteur",lieu:"Salle"},{t:1255,d:20,titre:"Discours des témoins",who:"Maison",lieu:"Salle"},{t:1275,d:30,titre:"Fromages",who:"Traiteur",lieu:"Salle"},{t:1320,d:25,titre:"Pièce montée",who:"Traiteur",lieu:"Salle"},{t:1345,d:20,titre:"Ouverture du bal",who:"Musique",lieu:"Piste"},{t:1365,d:195,titre:"Soirée dansante",who:"Musique",lieu:"Piste"},{t:1560,d:60,titre:"Rangement et départ",who:"Maison",lieu:"Salle"}],Wf=["Aucun","Végétarien","Végétalien","Sans gluten","Sans porc","Sans lactose","Allergie aux noix"],qf=["Famille","Amis","Collègues","Témoins"],Pl={entree:["Velouté de potimarron, noisettes torréfiées","Saint-jacques snackées, poireau fondant","Betteraves rôties, chèvre frais et agrumes"],plat:["Filet de bœuf, pommes fondantes","Volaille fermière au jus, légumes d’hiver","Lieu jaune, beurre blanc et fenouil"],fromage:["Brie de Meaux et salade d’herbes","Trois fromages de la ferme","Tomme au foin, confiture de coing"],dessert:["Pièce montée en choux","Tarte fine aux poires, crème vanille","Entremets chocolat et noisette"],vin:["Chablis et Saint-Nicolas-de-Bourgueil","Mâcon blanc et Côtes-du-Rhône","Sancerre et Haut-Médoc"],champagne:["Champagne brut de vigneron","Crémant de Bourgogne","Champagne blanc de blancs"]},Cr={entree:"Entrée",plat:"Plat",fromage:"Fromage",dessert:"Dessert",vin:"Vins du dîner",champagne:"Au toast"},Ll={Végétarien:"Assiette de légumes rôtis et céréales",Végétalien:"Assiette végétale complète, sans produit animal","Sans gluten":"Même menu, sauces et pain sans gluten","Sans porc":"Même menu, jus et bouillons sans porc","Sans lactose":"Même menu, sans beurre ni crème","Allergie aux noix":"Dressage séparé, aucune trace de fruits à coque"},Rr={fleurs:{label:"Fleurs",items:[{id:"f1",nom:"Blanc de lisière",texte:"Anémones, hellébores et branches nues. Très clair, un peu sauvage.",tons:["#f4efe2","#dfe4d3","#6d8367","#2d4434"]},{id:"f2",nom:"Fin d’été",texte:"Dahlias cuivre, graminées, feuilles de vigne. Chaud au coucher du soleil.",tons:["#c4804f","#e0ac85","#8a5a33","#55683f"]},{id:"f3",nom:"Vert profond",texte:"Eucalyptus, fougères, quelques renoncules ivoire. Sobre, presque architectural.",tons:["#2e4a39","#4f6f58","#8fa993","#ede6d5"]}]},table:{label:"La table",items:[{id:"t1",nom:"Lin et grès",texte:"Nappage en lin lavé non repassé, assiettes en grès, couverts laiton.",tons:["#d8cdb6","#8d8274","#b89b62"]},{id:"t2",nom:"Blanc de cérémonie",texte:"Nappe blanche au sol, porcelaine fine à filet or, cristal.",tons:["#fbf9f4","#c9a861","#dfe6ea"]},{id:"t3",nom:"Vert de chasse",texte:"Nappe vert sombre, vaisselle ivoire, chandeliers hauts.",tons:["#1f3a2b","#f1ead9","#c4804f"]}]},papeterie:{label:"Papeterie",items:[{id:"p1",nom:"Typographie creusée",texte:"Coton épais, encre vert sombre pressée dans le papier.",tons:["#f7f3e8","#1f3a2b"]},{id:"p2",nom:"Cuivre à chaud",texte:"Papier ivoire, initiales en dorure cuivre, enveloppe doublée.",tons:["#f2e9da","#a9673a"]},{id:"p3",nom:"Nuit et blanc",texte:"Carton vert nuit, lettres blanches, ruban de soie.",tons:["#14251b","#f5f2ea"]}]},lumiere:{label:"Lumière",items:[{id:"l1",nom:"Guinguette",texte:"Guirlandes tendues au-dessus des tables, lumière chaude et basse.",tons:["#ffc877","#3a2b1b","#1a2418"]},{id:"l2",nom:"Bougies seulement",texte:"Chandeliers et photophores partout, aucun plafonnier après 20 h.",tons:["#ffb45e","#2b1a10","#0f0b08"]},{id:"l3",nom:"Heure bleue",texte:"Parc éclairé en bleu froid, table en ambre : deux températures.",tons:["#4a6b8a","#ffc877","#111d28"]}]}},Xf=[["Jusqu’à quand peut-on modifier le nombre d’invités ?","Le traiteur attend les effectifs définitifs quatorze jours avant. Après cette date, les couverts annoncés sont facturés."],["Que se passe-t-il s’il pleut ?","Chaque lieu a son plan de repli, décrit dans la rubrique Le jour J. Nous décidons avec le gestionnaire la veille à midi, et vous n’avez rien à faire."],["Qui répond le jour même ?","Votre référent, du premier prestataire au dernier départ. Son numéro est en haut de la feuille de route : donnez-le aux témoins, pas le vôtre."],["Comment sont réglés les prestataires ?","Trente pour cent à la validation, le solde quinze jours avant. Chaque règlement a son reçu dans la rubrique Règlements."],["Peut-on changer d’avis sur un prestataire validé ?","Oui, mais l’acompte est en général conservé. Écrivez-nous d’abord : nous négocions."],["Les fleurs demandées seront-elles disponibles ?","Nous travaillons avec des fleurs de saison. Si une variété manque, le fleuriste propose un équivalent dans les mêmes tons."]],Zs={lointain:"Ne choisissez pas la robe avant le lieu : la lumière et le sol changent tout.",milieu:"Envoyez les faire-part cent jours avant, et demandez les régimes dans la même réponse.",proche:"Préparez une enveloppe par prestataire pour les pourboires et confiez-les à un témoin.",apres:"Déposez la robe au pressing spécialisé dans les trois semaines."},Vi={messages:[{id:"m-bienvenue",nom:"Bienvenue",sujet:"Bienvenue chez Maison Célandre",texte:`Bonjour {couple},

Votre dossier est ouvert. Votre rétroplanning est calculé à partir du {date}. Dites-nous ce qui vous tient le plus à cœur.

{referent}`},{id:"m-relance",nom:"Relance invités",sujet:"Les réponses qui manquent",texte:`Bonjour {couple},

Il reste des invités sans réponse pour le {date}. Le traiteur attend les effectifs deux semaines avant : un petit message de votre part suffit souvent.

{referent}`},{id:"m-pluie",nom:"Décision météo",sujet:"Décision pour la cérémonie",texte:`Bonjour {couple},

Vu les prévisions, nous basculons la cérémonie en repli à {lieu}. Tout est prêt, vous n’avez rien à faire.

{referent}`},{id:"m-echeance",nom:"Échéance à venir",sujet:"Une échéance approche",texte:`Bonjour {couple},

Une échéance arrive à son terme. Vous la trouverez dans votre rubrique Règlements, avec la facture.

{referent}`},{id:"m-merci",nom:"Après la fête",sujet:"Merci",texte:`Bonjour {couple},

Merci pour cette journée à {lieu}. La galerie arrive dans quelques semaines et le compte rendu est dans vos documents.

{referent}`}],contrats:[{id:"c-complete",nom:"Contrat d’organisation complète",articles:["La maison accompagne les mariés du premier rendez-vous au dernier départ : lieu, prestataires, budget, invités, plan de table, jour J.","Les honoraires sont réglés en trois fois : 30 % à la signature, 40 % cent vingt jours avant, 30 % trente jours avant.","Les prestataires sont choisis par les mariés sur proposition de la maison. Chaque acompte est réglé après leur validation.","En cas d’annulation, les sommes échues restent acquises à la maison et les acomptes des prestataires suivent leurs propres conditions."]},{id:"c-coordination",nom:"Contrat de coordination du jour J",articles:["La maison reprend les contrats signés par les mariés, établit le déroulé minute par minute et tient la journée de 12 h à 3 h.","Un rendez-vous de reprise a lieu trois mois avant, une visite du lieu six semaines avant.","Les honoraires sont réglés en trois échéances. Toute heure au-delà de 3 h est convenue par écrit avant la fête."]},{id:"c-decor",nom:"Contrat de direction artistique",articles:["La maison conçoit la table, les fleurs et la lumière, choisit les prestataires du décor et dirige la mise en place.","La maquette de table est présentée soixante jours avant et validée par écrit.","Le matériel loué est repris le lendemain ; toute casse est facturée au prix du loueur."]}]}});var jf,vn,A_,Yf,Vd,Ts=et(()=>{jf=[{id:"s1",name:"Joséphine Célandre",role:"Fondatrice, direction des mariages",tel:"01 99 00 10 01",email:"josephine@celandre.example"},{id:"s2",name:"Aurélien Maubert",role:"Coordination et jour J",tel:"01 99 00 10 02",email:"aurelien@celandre.example"},{id:"s3",name:"Maïa Lefort",role:"Direction artistique",tel:"01 99 00 10 03",email:"maia@celandre.example"},{id:"s4",name:"Ninon Carré",role:"Invités, logistique et prestataires",tel:"01 99 00 10 04",email:"ninon@celandre.example"}],vn={v1:{type:"orangerie",ville:"Senlis",km:14,trajet:22,capacite:180,pluie:"La cérémonie passe sous la verrière de l’orangerie, côté sud. Vin d’honneur dans le hall, portes ouvertes sur le jardin.",acces:"Parking de 60 places derrière la grange. Gare de Senlis à 9 minutes en navette."},v2:{type:"verriere",ville:"Versailles",km:62,trajet:75,capacite:140,pluie:"Cérémonie sous la verrière, chaises en demi-cercle. Le vin d’honneur se tient dans la galerie.",acces:"Dépose à l’entrée des livraisons, parking municipal à 200 mètres."},v3:{type:"ferme",ville:"Provins",km:118,trajet:105,capacite:200,pluie:"Cérémonie dans la grange, rideaux de lin tirés. La cour reste ouverte si la pluie cesse avant 17 h.",acces:"Chemin de gravier : prévenir les talons fins. Navettes depuis la gare de Provins."},v4:{type:"bastide",ville:"Fontainebleau",km:72,trajet:80,capacite:100,pluie:"Cérémonie dans la salle voûtée, puis bascule du mobilier pendant le vin d’honneur (30 minutes).",acces:"Accès par l’allée des cyprès, sens unique après 15 h."},v5:{type:"manoir",ville:"Chantilly",km:28,trajet:40,capacite:160,pluie:"Barnum cristal de 120 m² sur la roseraie, à confirmer au loueur dix jours avant.",acces:"Grille ouverte à partir de 13 h. Stationnement dans le pré, à baliser."}},A_=n=>n.map(([e,t])=>({label:e,price:t})),Yf=[["v1","Domaine des Tilleuls","Lieu","Hélène Varennes",92e4,2,"Orangerie de 180 places, parc clos, hébergement 24 lits.",[["Privatisation du samedi, 10 h à 4 h",76e4],["Vendredi soir, installation",9e4],["Ménage de fin de réception",7e4]]],["v2","Orangerie de la Closeraie","Lieu","Marc Ribault",64e4,1,"Verrière, 140 places assises, musique jusqu’à 3 h.",[["Verrière et galerie, journée complète",56e4],["Régisseur sur place",45e3],["Ménage",35e3]]],["v3","Ferme de Clairval","Lieu","Solenne Aymard",71e4,1,"Grange en pierre, grande cour, 200 places.",[["Grange et cour, week-end",64e4],["Chauffage de la grange",4e4],["Ménage",3e4]]],["v4","Bastide des Cyprès","Lieu","Julien Sarti",58e4,1,"Terrasse et salle voûtée, 100 places.",[["Salle voûtée et terrasse",52e4],["Mobilier extérieur",35e3],["Ménage",25e3]]],["v5","Manoir d’Aubépine","Lieu","Claire Vasseur",86e4,2,"Salle de réception et roseraie, 160 places.",[["Manoir et roseraie, samedi",74e4],["Suite de préparation",6e4],["Voiturier",6e4]]],["v6","Maison Vaillant Traiteur","Traiteur","Thomas Vaillant",138e4,14,"Cuisine de saison, menu dégustation inclus.",[["Cocktail, douze pièces par personne",24e4],["Dîner servi en quatre temps",69e4],["Vins et boissons",27e4],["Service et vaisselle",18e4]]],["v7","Les Tables d’Ysée","Traiteur","Ysée Morvan",115e4,10,"Buffet et dîner assis, options végétales.",[["Vin d’honneur végétal",19e4],["Dîner assis en trois temps",61e4],["Vins et boissons",21e4],["Équipe de salle",14e4]]],["v8","Atelier Glaïeul","Fleurs et décor","Lise Aubry",385e3,3,"Fleurs françaises, compositions basses et arches.",[["Bouquet et boutonnières",42e3],["Arche de cérémonie",118e3],["Compositions de table",165e3],["Installation et reprise",6e4]]],["v9","Feuillage et Cie","Fleurs et décor","Oscar Bel",27e4,2,"Location de vaisselle, nappage en lin, bougeoirs.",[["Vaisselle et verres",12e4],["Nappage en lin lavé",8e4],["Bougeoirs et chandeliers",4e4],["Livraison et reprise",3e4]]],["v10","Studio Lenoir","Photo et film","Antoine Lenoir",29e4,2,"Reportage argentique et numérique, galerie privée.",[["Reportage, 12 heures",21e4],["Film court de cinq minutes",6e4],["Tirages et coffret",2e4]]],["v11","Iris Collet Images","Photo et film","Iris Collet",245e3,1,"Photo et film court du jour J.",[["Reportage, 10 heures",185e3],["Film court",6e4]]],["v12","Quatuor Aubade","Musique","Margaux Fontenay",14e4,4,"Cordes pour la cérémonie et le vin d’honneur.",[["Cérémonie, trois morceaux choisis",75e3],["Vin d’honneur, une heure",65e3]]],["v13","DJ Sacha Rivière","Musique","Sacha Rivière",16e4,1,"Sonorisation, lumières et soirée.",[["Sonorisation de la journée",55e3],["Soirée jusqu’à 3 h",85e3],["Lumières de piste",2e4]]],["v14","Papeterie Orme","Papeterie","Nina Orme",68e3,1,"Faire-part, menus et marque-places en typographie.",[["Faire-part et enveloppes",34e3],["Menus et marque-places",22e3],["Plan de table imprimé",12e3]]],["v15","Salon Adèle Roux","Tenues et beauté","Adèle Roux",62e3,2,"Coiffure et maquillage sur place.",[["Essai coiffure et maquillage",18e3],["Jour J, mariée et deux proches",44e3]]],["v16","Atelier Solis Couture","Tenues et beauté","Inès Solis",21e4,1,"Robe et costume sur mesure.",[["Robe sur mesure, trois essayages",15e4],["Retouches du costume",6e4]]],["v17","Navettes du Valois","Divers","Paul Dargent",74e3,2,"Minibus aller et retour pour les invités.",[["Deux minibus, aller",34e3],["Deux minibus, retour de nuit",4e4]]],["v18","Cave Brémont","Traiteur","Luc Brémont",118e3,1,"Vins de propriétaires et champagne, reprise des invendus.",[["Champagne, cuvée de la maison",68e3],["Vins du dîner",5e4]]],["v19","Maison Farine","Traiteur","Agnès Farine",62e3,2,"Pièces montées et desserts de saison.",[["Pièce montée, trois choux par personne",52e3],["Livraison et montage",1e4]]],["v20","Lumières Prisme","Fleurs et décor","Yann Prigent",134e3,2,"Guirlandes, lanternes et mise en lumière des arbres.",[["Guirlandes guinguette, 120 mètres",58e3],["Mise en lumière du parc",46e3],["Pose et dépose",3e4]]],["v21","Tentes Aubry","Divers","Rémy Aubry",156e3,3,"Barnums cristal et planchers, repli de pluie.",[["Barnum cristal 120 m²",112e3],["Plancher et montage",44e3]]],["v22","Cérémonies d’Élise","Divers","Élise Marchal",68e3,1,"Officiante de cérémonie laïque, deux rendez-vous d’écriture.",[["Écriture et deux rendez-vous",28e3],["Cérémonie le jour J",4e4]]],["v23","Atelier Nadège Photo","Photo et film","Nadège Fabry",198e3,1,"Reportage discret, lumière naturelle.",[["Reportage, 9 heures",168e3],["Galerie privée",3e4]]],["v24","Trio Bellecour","Musique","Simon Bellecour",118e3,3,"Guitare, contrebasse et voix pour le vin d’honneur.",[["Vin d’honneur, deux sets",9e4],["Déplacement et matériel",28e3]]]].map(([n,e,t,i,s,r,a,o],l)=>({id:n,name:e,cat:t,contact:i,price:s,team:r,note:a,tarifs:A_(o),email:`contact@${e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z]+/g,"-").replace(/^-|-$/g,"")}.example`,tel:`01 99 00 ${String(20+l).padStart(2,"0")} ${String(11+l*3).padStart(2,"0")}`})),Vd={v1:["Hélène garde toujours la clé de la grange : la demander dès 8 h. Le parc ferme à 3 h pile.","À reprendre"],v2:["Acoustique dure sous la verrière : tapis et rideaux à prévoir pour les discours.","À reprendre"],v3:["Solenne répond lentement en été. Les toilettes sèches doivent être commandées à part.","Avec réserve"],v4:["Cuisine étroite : un traiteur à plus de 90 couverts doit apporter son four.","Avec réserve"],v5:["Très rigoureuse sur les horaires de départ. Roseraie magnifique de mai à juillet seulement.","À reprendre"],v6:["Équipe ponctuelle, chef à l’écoute des allergies. Exige les effectifs définitifs à J−14.","À reprendre"],v7:["Très belle cuisine végétale. Un service trop lent en octobre chez les Ferrand : revoir le nombre de serveurs.","Avec réserve"],v8:["Lise refuse les fleurs hors saison et elle a raison. Reprise des vases le dimanche avant midi.","À reprendre"],v9:["Compter les verres à la livraison : deux manquants facturés à tort en juin.","À reprendre"],v10:["Antoine préfère arriver une heure avant les préparatifs. Livraison de la galerie en cinq semaines.","À reprendre"],v11:["Excellente en lumière basse. Ne filme pas les discours en entier.","À reprendre"],v12:["Prévoir des chaises sans accoudoirs et un abri : les instruments rentrent dès la première goutte.","À reprendre"],v13:["Lit bien la piste. Limiter les basses après 1 h au domaine.","À reprendre"],v14:["Délai de trois semaines pour les faire-part, à respecter.","À reprendre"],v15:["Essai obligatoire. Adèle part à 15 h.","À reprendre"],v16:["Dernier essayage à J−10 au plus tard.","Avec réserve"],v17:["Chauffeurs fiables. Confirmer le nombre de passagers l’avant-veille.","À reprendre"],v18:["Reprend les bouteilles fermées, à compter avec eux le lendemain.","À reprendre"],v19:["Pièce montée livrée à 21 h, chambre froide nécessaire.","À reprendre"],v20:["Besoin d’une arrivée électrique de 16 A près du parc.","À reprendre"],v21:["Montage la veille. Acompte non remboursable à moins de quinze jours.","Avec réserve"],v22:["Textes justes et sobres, très appréciée des familles.","À reprendre"],v23:["Très discrète. Galerie livrée en six semaines.","À reprendre"],v24:["Répertoire large, volume à surveiller pendant le repas.","Avec réserve"]}});var Jf,Zf,Gd,Kf=et(()=>{Jf={e1:[["Plan de table",[["s4",6,"Camille, Hugo : il reste une poignée de confirmés à placer. Dites-moi qui doit rester loin de qui, et je complète."],["m",5,"Chloé et Ismaël ne doivent vraiment pas partager une table. Le reste, on vous fait confiance."],["s4",4,"Noté et signalé sur le plan. Je vous envoie une version à relire avant la répétition.","plan"]]],["Coiffure et navettes",[["s2",2,"Deux propositions vous attendent : la coiffure d’Adèle Roux (essai compris) et les deux minibus du Valois entre la gare et le domaine."],["m",1,"Les navettes, oui sans hésiter. Pour la coiffure on en parle ce soir."]]],["Cérémonie et météo",[["s1",12,"En janvier je ne parie pas sur le jardin. L’orangerie est réservée pour la cérémonie : c’est le plan le plus beau, pas un repli.","pluie"],["m",11,"On est d’accord. Est-ce qu’on peut garder les portes ouvertes s’il fait doux ?"],["s1",11,"Oui, avec les chauffages d’appoint en veille. Je décide avec Hélène la veille à midi."]]]],e3:[["Liste des invités",[["s4",16,"Sarah, il me manque toujours votre liste pour lancer les save the date. Une version incomplète suffit pour commencer."],["m",14,"Désolée, on bloque sur la famille de Tom. Liste cette semaine, promis."],["s4",5,"Je reviens vers vous : sans liste, pas d’adresses pour la papeterie. Je peux passer vous aider mercredi."]]],["Photographe",[["s3",9,"Studio Lenoir a encore votre date. Leur travail à la grange de Clairval vaut le détour, je vous joins la proposition.","devis"],["m",8,"Très beau. Est-ce qu’on peut avoir une alternative un peu moins chère avant de dire oui ?"],["s3",6,"Je demande à Nadège Fabry et je vous mets les deux côte à côte."]]]],e6:[["Bienvenue",[["s1",9,"Salomé, Nathan, bienvenue. Votre dossier est ouvert. Première étape : le lieu. Je vous propose la Closeraie et le manoir d’Aubépine, deux ambiances très différentes."],["m",8,"Merci ! On hésite entre la verrière et la roseraie. Peut-on visiter les deux le même samedi ?"],["s1",7,"Oui, je réserve les visites et je vous envoie les deux devis détaillés.","devis"]]],["Fleurs",[["s3",3,"Pour démarrer la direction artistique, choisissez vos coups de cœur dans le carnet d’inspiration. Cela me suffit pour dessiner."]]]],e0:[["Merci",[["m",62,"Nous rentrons à peine sur terre. Merci à toute l’équipe, la grange aux bougies était exactement ce qu’on avait rêvé."],["s2",61,"Merci à vous. La galerie de Studio Lenoir arrive dans quatre semaines, et le compte rendu est dans vos documents.","cr"]]],["Album",[["s3",20,"La galerie est en ligne. Choisissez une soixantaine d’images pour l’album, je m’occupe de la mise en page."],["m",14,"On en a déjà soixante-douze, c’est un problème ?"],["s3",13,"Du tout, je passe à un format de quarante pages sans supplément."]]]],p1:[["Service du dîner",[["m",98,"Nous avons été déçus du plat : servi tiède à deux tables, avec quarante minutes de retard. Nous demandons un geste."],["s1",96,"Vous avez raison de le dire. J’ai repris le déroulé avec Ysée Morvan et je lui demande un avoir sur la prestation de salle.","cr"],["s1",60,"Ysée Morvan propose 450 €. Je juge la somme trop faible et je maintiens 900 €. Le solde reste suspendu jusqu’à l’accord."],["m",41,"Merci de tenir bon. Nous attendons votre retour."]]]],p2:[["Solde des honoraires",[["s2",34,"Héloïse, Victor : le solde de nos honoraires est échu. Voici la facture, dites-moi si un échelonnement vous aide.","facture"],["m",30,"Nous avons eu un gros imprévu. Peut-on régler en deux fois ?"],["s2",29,"Bien sûr. Première moitié à la fin du mois, je note la seconde pour le mois suivant."]]]],e7:[["Traiteur : changement",[["s2",3,"Margot, Félix : Les Tables d’Ysée se désistent, leur cuisine est fermée après un dégât des eaux. Ne vous inquiétez pas, je vous propose Maison Vaillant sur la même enveloppe.","devis"],["m",2,"Gros coup de stress. Vous êtes sûrs que Vaillant peut tenir en sept semaines ?"],["s2",2,"Oui, Thomas a gardé la date et la dégustation est possible samedi. Il me faut votre accord avant vendredi."]]]],e8:[["Annulation",[["m",40,"Nous annulons le mariage. C’est une décision difficile et personnelle, merci de votre discrétion."],["s1",40,"Je suis désolée. Je m’occupe des prestataires et je vous envoie l’avenant d’annulation : vous n’aurez rien à relancer.","avenant"],["s1",26,"La bastide a relouée la date, son acompte vous est donc rendu. Le remboursement part cette semaine."]]]]},Zf={"e1:decouverte":"Camille veut une cérémonie au jardin, Hugo tient à un vrai dîner assis, long et sans interruption. Budget annoncé : 46 500 €, dont les honoraires. Priorités dans l’ordre : lieu, table, musique. À éviter : lâcher de ballons, photobooth.","e1:repere":"Visite du domaine avec Hélène Varennes. Orangerie confirmée pour le dîner, allée de tilleuls pour l’arrivée. Électricité vérifiée côté terrasse. Prévoir deux chauffages extérieurs et un paillasson à l’entrée de la salle.","e1:degustation":"Retenu : velouté de potimarron en mise en bouche, volaille fermière au jus, tarte fine aux poires. Camille souhaite une option sans gluten pour cinq couverts. Le chef ajoute une assiette enfant.","e3:decouverte":"Sarah et Tom veulent une fête de famille large, dans une grange, avec beaucoup de lumière chaude. Deux cent personnes au maximum, plutôt cent vingt. Tom s’occupe de la musique avec son frère pour l’apéritif.","e3:repere":"Ferme de Clairval : grange superbe, sol inégal près de la porte nord. Prévoir un plancher de 40 m² pour la piste.","e0:decouverte":"Julie et Antoine souhaitent une journée simple à Clairval, dîner en longues tables, bougies partout, pas de discours après le plat.","e0:debrief":"Cérémonie à l’heure, vin d’honneur prolongé de vingt minutes à cause de la lumière. Traiteur impeccable, aucune bouteille manquante à la reprise. Un verre cassé pris en charge par la maison. La galerie est attendue en quatre semaines.","p1:debrief":"Retard de quarante minutes sur le plat : une seule personne au passe en cuisine pour 74 couverts. Deux tables servies tiède. À retenir : exiger deux personnes au passe au-delà de soixante couverts. Avoir demandé : 900 €.","p2:debrief":"Belle journée malgré l’orage de 18 h, bascule en salle voûtée en vingt-deux minutes. Un micro a grillé, le DJ avait un second.","e7:decouverte":"Mariage d’hiver à la Closeraie, cinquante-quatre invités, coiffures et fleurs blanches. Margot travaille de nuit : rendez-vous le matin."},Gd={e1:["Le père de Camille se déplace avec une canne : table d’honneur près de l’entrée.","Surprise prévue par les témoins à 22 h 30, ne pas en parler devant les mariés."],e3:["Tom répond mieux par téléphone le soir.","Relancer la liste des invités : la papeterie attend."],e6:["Budget prudent : présenter d’abord les options du milieu de gamme."],p1:["Litige ouvert avec Les Tables d’Ysée. Solde de salle suspendu."],p2:["Échelonnement accordé. Ne pas relancer avant la date convenue."],e7:["Urgence traiteur : accord des mariés attendu avant vendredi."],e8:["Annulation : discrétion absolue, aucun contact commercial."]}});function C_(n){let e=n;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function R_(n,e,t){let i=C_(t),s=n.a.split(" ").slice(1).join(" "),r=n.b.split(" ").slice(1).join(" "),a=new Set,o=n.status==="termine",l=[];for(let c=0;c<e;c++){let u=c%2?"b":"a",d=c<4?"Témoins":c<e*.4?"Famille":c<e*.82?"Amis":"Collègues",h=d==="Famille"&&i()<.6?u==="a"?s:r:Dl[i()*Dl.length|0],p,m=0;do p=`${Qf[i()*Qf.length|0]} ${m++>20?Dl[i()*Dl.length|0]:h}`;while(a.has(p));a.add(p);let y=i(),f=o?y<.92?"oui":"non":y<.82?"oui":y<.93?"attente":"non",g=i(),M=g<.07?"Végétarien":g<.1?"Sans gluten":g<.13?"Sans porc":g<.15?"Allergie aux noix":g<.165?"Végétalien":"Aucun",E=i();l.push({id:`${n.id}-g${c+1}`,eventId:n.id,name:p,side:u,groupe:d,rsvp:f,regime:M,enfant:i()<.07,tableId:null,avoid:[],heberg:E<.14?"Sur place":E<.32?"Hôtel":"",navette:E>.72,menu:""})}return l}function I_(n,e){let t=[{id:`${n}-t0`,name:"Table d’honneur",shape:"long",x:9,y:1.7,rot:0,seats:12}],i=[2.7,6.9,11.1,15.3];for(let s=0;s<e;s++)t.push({id:`${n}-t${s+1}`,name:`Table ${s+1}`,shape:"round",x:i[s%4],y:4.7+Math.floor(s/4)*3.6,rot:0,seats:10});return t}function $_(n,e,t){let s=[...n.filter(l=>l.rsvp==="oui")].sort((l,c)=>l.groupe==="Témoins"?-1:c.groupe==="Témoins"?1:(l.groupe+l.side).localeCompare(c.groupe+c.side)),r=Math.floor(s.length*t),a=0,o=0;for(let l of s.slice(0,r)){for(;a<e.length&&o>=e[a].seats-(a===0?2:1);)a++,o=0;if(!e[a])break;l.tableId=e[a].id,o++}}function Wd(n){return Gf.map((e,t)=>({id:`${n}-s${t+1}`,note:"",done:null,...e}))}function em(){let n=re(),e=f=>as(ce(n,f*7)),t={events:[],guests:[],bookings:[],payments:[],requests:[],appointments:[],credits:[],vendors:[],team:jf.map(f=>({...f})),history:[],settings:{},journal:[]};t.vendors=Yf.map(f=>{var g,M;return{...f,tarifs:f.tarifs.map(E=>({...E})),internal:((g=Vd[f.id])==null?void 0:g[0])||"",verdict:((M=Vd[f.id])==null?void 0:M[1])||"À reprendre"}}),t.settings={acompte:30,soldeJours:15,formules:{complete:69e4,coordination:24e4,decor:32e4}},t.history=D_.map(([f,g,M,E,S,x,v])=>({id:f,couple:g,date:e(M),formule:E,venue:t.vendors.find(_=>_.id===S).name,budget:x*100,guests:v,honoraires:on(E).prix-2e4}));let i=1,s=1,r=[],a=(f,g,M,E,S,{issued:x=null,paid:v=!1,method:_="Virement"}={})=>{let w={id:`p${i++}`,eventId:f,bookingId:g,label:M,amount:E,due:S,issued:x,paidAt:null,method:null,num:""};return v&&(w.paidAt=S<=n?S:n,w.method=_,w.issued=w.issued&&w.issued<=w.paidAt?w.issued:ce(w.paidAt,-8)),w.issued&&w.issued>n&&(w.issued=null),t.payments.push(w),w};L_.forEach(([f,g,M,E,S,x,v,_,w,$,R,L,O],P)=>{let z=e(E),C=on(x),U=S?t.vendors.find(xe=>xe.id===S):null,F=O==="debut"?Bn(z)+10:250+P*37%90,V=ce(z,-F);V>ce(n,-3)&&(V=ce(n,-10-P%20));let H=_*100,G={id:f,a:g,b:M,lead:$,second:R,flag:O,date:z,status:v,formule:x,budget:H,honoraires:C.prix,palette:L,email:`${g.split(" ")[0]}.${g.split(" ").slice(1).join("")}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")+"@courriel.example",tel:`01 99 00 ${String(40+P).padStart(2,"0")} ${String(12+P*3).padStart(2,"0")}`,venue:U?U.name:"Lieu à choisir",venueId:S||"",ville:S?vn[S].ville:"",signed:V,notes:(Gd[f]||[]).join(" "),done:{},taskExtra:[],postes:P_(H,C.prix),tables:I_(f,Math.max(1,Math.ceil((w-10)/10)+(w>90?1:0))),jourj:Wd(f),guestsExpected:w,rain:{on:!1,choice:""},menu:{entree:0,plat:1,fromage:0,dessert:0,vin:0,champagne:0},inspi:{fleurs:O==="debut"?"":["f1","f2","f3"][P%3],table:O==="debut"?"":["t1","t2","t3"][(P+1)%3],papeterie:O==="debut"?"":["p1","p2","p3"][P%3],lumiere:O==="debut"?"":["l1","l2","l3"][(P+2)%3]},threads:[],internal:(Gd[f]||[]).map((xe,Je)=>({id:`${f}-n${Je}`,at:ce(n,-8-Je*5),by:$,text:xe}))};t.events.push(G);let le=R_(G,O==="debut"?26:v==="annule"?0:w,11+P*13);$_(le,G.tables,v==="termine"?1:f==="e1"?.84:f==="e2"?.35:f==="e7"?.6:0),O==="debut"&&le.forEach((xe,Je)=>{xe.rsvp="attente",xe.enfant=Je===9||Je===17}),t.guests.push(...le);let _e=[["Honoraires, acompte à la signature",.3,ce(V,7)],["Honoraires, deuxième versement",.4,ce(z,-120)],["Honoraires, solde",.3,ce(z,-30)]],j=0;_e.forEach(([xe,Je,ye],Qe)=>{let at=Qe===2?C.prix-j:Math.round(C.prix*Je);if(j+=at,v==="annule"&&Qe>0)return;let K=ye<ce(V,7)?ce(V,7):ye,J=O==="impaye"&&Qe===2||v==="option",te=ce(K,-15)<V?V:ce(K,-15);a(f,null,xe,at,K,{issued:te<=n?te:null,paid:!J&&K<ce(n,-2)})});let oe=[];v==="termine"?oe=[[S,U.price],...N_[P%3]].map(xe=>[...xe,"valide"]):f==="e1"?oe=[["v1",92e4,"valide"],["v6",142e4,"valide"],["v8",392e3,"valide"],["v10",29e4,"valide"],["v12",14e4,"valide"],["v13",16e4,"valide"],["v14",71e3,"valide"],["v15",62e3,"propose","Essai coiffure compris. Réponse souhaitée cette semaine."],["v17",74e3,"propose","Deux minibus entre la gare de Senlis et le domaine."],["v21",156e3,"refuse","Barnum envisagé pour le vin d’honneur, écarté au profit du hall."]]:f==="e7"?oe=[["v2",64e4,"valide"],["v7",98e4,"refuse","Désistement après un dégât des eaux."],["v6",101e4,"propose","Même enveloppe, menu d’hiver, dégustation possible samedi."],["v8",31e4,"valide"],["v23",198e3,"valide"],["v13",16e4,"valide"]]:f==="e2"?oe=[["v2",64e4,"valide"],["v7",101e4,"valide"],["v11",245e3,"valide"],["v13",16e4,"propose","Il a mixé chez la sœur d’Inès : vous le connaissez."]]:f==="e9"?oe=[["v3",71e4,"valide"],["v6",136e4,"valide"],["v8",42e4,"valide"],["v23",198e3,"valide"],["v24",118e3,"propose","Guitare et voix pour le vin d’honneur, à la place du quatuor."]]:f==="e8"?oe=[["v4",58e4,"refuse"],["v6",118e4,"refuse"]]:f==="e3"?oe=[["v3",71e4,"valide"],["v7",124e4,"valide"],["v10",29e4,"propose","Reportage argentique, leur travail à Clairval est très beau."],["v23",198e3,"propose","Alternative plus sobre, galerie sous six semaines."],["v20",134e3,"propose","Guirlandes dans la cour et lanternes à l’entrée."]]:f==="e10"?oe=[["v1",92e4,"valide"],["v9",27e4,"valide"],["v20",134e3,"valide"]]:f==="e4"?oe=[["v4",58e4,"valide"],["v9",27e4,"valide"],["v8",24e4,"propose","Compositions basses en eucalyptus et renoncules."]]:f==="e11"?oe=[["v5",86e4,"valide"],["v7",112e4,"valide"],["v24",118e3,"valide"]]:f==="e5"?oe=[["v5",86e4,"propose","Manoir et roseraie, option tenue jusqu’à la fin du mois."]]:f==="e6"&&(oe=[["v2",64e4,"propose","La verrière : lumière toute l’année, centre-ville, dîner possible jusqu’à 3 h."],["v5",86e4,"propose","La roseraie : plus grand, plus champêtre, à quarante minutes de Paris."]]),oe.forEach(([xe,Je,ye,Qe],at)=>{let K=t.vendors.find(Et=>Et.id===xe),J=ce(V,6+at*9);J>ce(n,-2)&&(J=ce(n,-2-at%3)),f==="e7"&&xe==="v6"&&(J=ce(n,-3));let te=ce(J,4);te>n&&(te=n);let De={id:`b${s++}`,eventId:f,vendorId:xe,cat:K.cat,amount:Je,status:ye,note:Qe||"",createdAt:J,answeredAt:ye==="propose"?null:te};if(t.bookings.push(De),ye!=="valide")return;let pe=Math.round(Je*.3),Ze=ce(te,10);a(f,De.id,`${K.name}, acompte`,pe,Ze,{issued:te,paid:Ze<ce(n,-2)});let We=ce(z,-15),ut=We<Ze?Ze:We,gt=O==="litige"&&xe==="v6";a(f,De.id,`${K.name}, solde`,Je-pe,ut,{issued:ce(ut,-15)<=n?ce(ut,-15):null,paid:!gt&&ut<ce(n,-2)})});let be=Jf[f];G.threads=(be||[[`Bienvenue, ${g.split(" ")[0]} et ${M.split(" ")[0]}`,[[$,v==="termine"?30:12,v==="termine"?`Merci pour cette journée du ${Xe(z)} à ${U.name}. Le compte rendu est rangé dans vos documents, avec les factures soldées.`:`Votre dossier est à jour : ${U?U.name:"le lieu reste à choisir"}, palette « ${L.toLowerCase()} ». Dites-moi ce qui vous préoccupe en ce moment.`],["m",v==="termine"?27:9,v==="termine"?"Merci à vous, on en parle encore à table.":`On avance. Notre principale question : ${["la musique du vin d’honneur","le nombre d’enfants à table","l’hébergement des grands-parents","le choix du dessert","le trajet des navettes"][P%5]}.`]]]]).map(([xe,Je],ye)=>({id:`${f}-th${ye}`,subject:xe,messages:Je.map(([Qe,at,K,J],te)=>({id:`${f}-th${ye}-m${te}`,from:Qe==="m"?"maries":"maison",by:Qe==="m"?"":Qe,at:ce(n,-at),text:K,attach:J||"",readAt:at<=2?null:ce(n,-(at-1))}))}));let ze={e1:["plan","effectifs"],e2:["mairie"],e3:["liste","savedate"],e9:["degustation"],e7:["degustation"]},ve={lieu:330,budget:300,traiteur:270,photo:250,liste:210,savedate:180,musique:165,fleurs:140,fairepart:100,mairie:75,degustation:60,relance:45,plan:21,effectifs:14,deroule:7,repetition:1,soldes:-10};O==="debut"&&(G.opened=V);for(let[xe,Je]of Object.entries(ve)){let ye=ce(z,-Je);v==="termine"||ye<n&&ye>=V&&!(ze[f]||[]).includes(xe)?G.done[xe]=ye>n?n:ye:ye<V&&!(ze[f]||[]).includes(xe)&&O!=="debut"&&(G.done[xe]=V)}}),t.credits.push({id:"c1",eventId:"p1",vendorId:"v7",amount:9e4,label:"Avoir demandé au traiteur, service en retard",date:ce(e(-15),6),status:"demande"}),t.credits.push({id:"c2",eventId:"e8",vendorId:"v4",amount:174e3,label:"Acompte de la bastide rendu après relocation de la date",date:ce(n,-26),status:"accorde"});let o=(f,g)=>{f.avoid.push(g.id),g.avoid.push(f.id)},l=t.guests.filter(f=>f.eventId==="e1"&&f.rsvp==="oui"&&f.tableId);o(l[14],l[15]),o(l[30],l[52]);let c=t.guests.filter(f=>f.eventId==="e3"&&f.rsvp==="oui");o(c[8],c[40]);let u=1,d=[],h=(f,g,M,E)=>{let[S,x]=g.split(":").map(Number),v=S*60+x;for(;d.some(_=>_.date===f&&_.who===E&&v<_.end&&_.start<v+M);)v+=30;return d.push({date:f,who:E,start:v,end:v+M}),`${String(Math.floor(v/60)).padStart(2,"0")}:${String(v%60).padStart(2,"0")}`},p={decouverte:f=>`Premier rendez-vous avec ${f.a.split(" ")[0]} et ${f.b.split(" ")[0]} : ${f.guestsExpected} invités envisagés, palette « ${f.palette.toLowerCase()} », formule « ${on(f.formule).nom} ».`,repere:f=>`Repérage à ${f.venue} : accès, électricité, sens de circulation et repli en cas de pluie vérifiés avec le gestionnaire du lieu.`,degustation:f=>`Dégustation faite. Menu arrêté pour ${f.guestsExpected} couverts, assiettes adaptées prévues pour les régimes signalés.`,final:f=>`Dernière réunion : déroulé relu ligne par ligne avec ${f.a.split(" ")[0]}, numéros des prestataires confirmés.`,debrief:f=>`Retour sur la journée : déroulé tenu, prestataires ponctuels, aucune réclamation de ${f.a.split(" ")[0]} et ${f.b.split(" ")[0]}.`};for(let f of t.events){let g=vn[f.venueId],M=[["decouverte","Premier rendez-vous",ce(f.signed,-6),"10:00",90,"Atelier Célandre",f.lead],["repere","Repérage du lieu",ce(f.signed,24),"14:00",120,f.venue,f.lead],["degustation","Dégustation",ce(f.date,-64),"11:00",150,"Cuisine du traiteur",f.second],["final","Réunion finale",ce(f.date,-19),"17:30",90,"Atelier Célandre",f.lead],["debrief","Retour sur la journée",ce(f.date,12),"09:30",60,"Atelier Célandre",f.lead]];for(let[E,S,x,v,_,w,$]of M){let R=Il(x);f.status==="annule"&&R>ce(n,-40)||f.flag==="debut"&&E!=="decouverte"&&E!=="repere"||!g&&E==="repere"||f.status==="option"&&E!=="decouverte"&&E!=="repere"||t.appointments.push({id:`a${u++}`,eventId:f.id,requestId:null,kind:E,title:S,date:R,time:h(R,v,_,$),dur:_,place:w,who:$,travel:E==="repere"&&g?g.trajet:E==="degustation"?35:0,report:R<n?Zf[`${f.id}:${E}`]||p[E](f):"",prep:E==="repere"?`Apporter le plan de salle et le mètre. ${g?g.acces:""}`:E==="degustation"?"Venir avec la liste des régimes et des allergies.":E==="final"?"Relire le déroulé et le plan de table avant de venir.":E==="debrief"?"Rassembler vos souvenirs et vos remarques sur les prestataires.":"Apporter vos envies, même floues."})}}let m=(f,g,M,E,S,x,v=null,_=null,w="atelier")=>{let $=f===n?n:Il(f);t.appointments.push({id:`a${u++}`,eventId:v,requestId:_,kind:w,title:E,date:$,time:h($,g,M,S),dur:M,place:x,who:S,travel:0,report:"",prep:""})};m(n,"16:00",60,"Choix du nappage chez Feuillage et Cie","s3","Feuillage et Cie"),m(n,"09:30",45,"Appel : traiteur de Margot et Félix","s2","Téléphone","e7",null,"appel"),m(n,"11:00",60,"Point invités avec Camille et Hugo","s4","Téléphone","e1",null,"appel"),m(ce(n,2),"10:00",90,"Plan de table avec Camille et Hugo","s1","Atelier Célandre","e1"),m(ce(n,3),"14:00",60,"Premier rendez-vous, Elsa et Romain","s1","Atelier Célandre",null,"r2"),m(ce(n,4),"10:00",150,"Dégustation Maison Vaillant, mariage d’hiver","s2","Cuisine du traiteur","e7",null,"degustation"),m(ce(n,5),"15:00",90,"Visite de la Closeraie, Salomé et Nathan","s1","Orangerie de la Closeraie","e6",null,"repere");let y=f=>t.requests.push({eventId:null,notes:"",...f});return y({id:"r1",createdAt:ce(n,-1),a:"Margaux Lecomte",b:"Théo Bazin",email:"margaux.lecomte@courriel.example",tel:"01 99 00 31 08",date:e(46),guests:110,lieu:"Pas encore choisi, plutôt l’Oise",formule:"complete",budget:38e5,message:"Nous cherchons un lieu avec un grand jardin. Une cérémonie laïque en fin d’après-midi.",status:"nouvelle"}),y({id:"r2",createdAt:ce(n,-4),a:"Elsa Marin",b:"Romain Coste",email:"elsa.marin@courriel.example",tel:"01 99 00 32 17",date:e(33),guests:60,lieu:"Jardin de famille à Chevreuse",formule:"decor",budget:14e5,message:"Dîner à la maison sous tente. Nous voulons de la lumière et des fleurs simples.",status:"contactee"}),y({id:"r3",createdAt:ce(n,-9),a:"Clémence Odin",b:"Bastien Roux",email:"clemence.odin@courriel.example",tel:"01 99 00 33 46",date:e(52),guests:130,lieu:"Manoir d’Aubépine",formule:"coordination",budget:3e6,message:"Tout est presque réservé, il nous manque quelqu’un le jour même.",status:"contactee"}),y({id:"r4",createdAt:ce(n,-21),a:"Ines Lafaye",b:"Mathieu Sorbier",email:"ines.lafaye@courriel.example",tel:"01 99 00 34 52",date:e(21),guests:40,lieu:"Paris",formule:"decor",budget:9e5,message:"Dîner intime au restaurant, une direction florale.",status:"refusee",notes:"Date déjà prise par les Delmas. Confrère recommandé."}),t.payments.filter(f=>f.issued&&f.bookingId===null).sort((f,g)=>f.issued.localeCompare(g.issued)||f.id.localeCompare(g.id)).forEach(f=>{let g=f.issued.slice(0,4);r[g]=(r[g]||0)+1,f.num=`F-${g}-${String(r[g]).padStart(3,"0")}`}),t}var Qf,Dl,P_,L_,D_,N_,qd=et(()=>{Bt();Sn();Ts();Kf();Qf=["Alice","Benoît","Chloé","Damien","Élise","Florian","Gaëlle","Hadrien","Irène","Jules","Karim","Louise","Mathis","Nadia","Olivier","Pauline","Quentin","Rose","Samir","Tiphaine","Ugo","Victoire","William","Yasmine","Zoé","Adrien","Béatrice","Cédric","Delphine","Émile","Fanny","Gaspard","Héloïse","Ismaël","Juliette","Lucien","Manon","Noé","Ophélie","Raphaëlle","Simon","Théa","Valentin","Agathe","Basile","Capucine"],Dl=["Aubert","Lemaire","Perrin","Guérin","Faure","Marchand","Colin","Vidal","Caron","Picard","Roy","Schmitt","Meunier","Blanc","Lacroix","Renard","Barbier","Maillard","Cordier","Besson","Delorme","Hamon","Prévost","Tessier"];P_=(n,e)=>Gn.map(t=>({cat:t,prevu:Math.max(0,Math.round((n-e)*$l[t]/1e4)*1e4)}));L_=[["e1","Camille Aubert","Hugo Lemaire",3,"v1","complete","confirme",46500,96,"s1","s4","Ivoire, vert profond, cuivre","modele"],["e7","Margot Lenz","Félix Aubrac",7,"v2","complete","confirme",31e3,54,"s2","s3","Blanc, argent, sapin","urgence"],["e2","Inès Moreau","Yanis Carrel",11,"v2","coordination","confirme",24e3,72,"s4","s2","Blanc, sauge, verre fumé",""],["e9","Élodie Saget","Karim Benali",16,"v3","complete","confirme",38e3,102,"s1","s3","Safran, lin, olivier",""],["e8","Chloé Martel","Vincent Aubin",18,"v4","complete","annule",3e4,70,"s1","s4","Blanc, rose ancien","annule"],["e3","Sarah Delmas","Tom Rivet",21,"v3","complete","confirme",41e3,118,"s3","s2","Lin, olive, terre brûlée","retard"],["e10","Justine Morel","Gaël Le Gall",25,"v1","decor","confirme",29e3,88,"s3","s4","Écru, bleu ardoise, laiton",""],["e4","Léa Fabre","Marc Ollier",29,"v4","decor","confirme",23e3,64,"s3","s2","Blanc cassé, eucalyptus",""],["e11","Anaïs Dubreuil","Rémi Ferrier",34,"v5","coordination","confirme",26e3,96,"s4","s2","Abricot, ivoire, feuillage",""],["e5","Nour Haddad","Paul Verdier",38,"v5","complete","option",43e3,88,"s1","s3","Ivoire, prune, laiton",""],["e6","Salomé Kerr","Nathan Voisin",44,null,"complete","confirme",36e3,80,"s1","s4","À définir ensemble","debut"],["e0","Julie Sorel","Antoine Brun",-10,"v3","complete","termine",34e3,90,"s2","s3","Blanc, vert sombre","fini"],["p1","Manon Ferrand","Louis Pascal",-15,"v1","complete","termine",33e3,78,"s1","s4","Terre cuite, crème","litige"],["p2","Héloïse Marceau","Victor Lanne",-13,"v4","decor","termine",19500,62,"s3","s2","Sauge, blanc","impaye"],["p3","Zoé Carpentier","Elias Roche",-19,"v5","complete","termine",44e3,112,"s1","s3","Framboise, ivoire",""],["p4","Amandine Vial","Thibault Renaud",-22,"v2","coordination","termine",21e3,70,"s4","s2","Bleu nuit, blanc",""],["p5","Noémie Gros","Samuel Dyer",-25,"v3","complete","termine",37e3,104,"s3","s2","Ocre, blé",""],["p6","Charlotte Aymé","Baptiste Oury",-28,"v1","complete","termine",41e3,120,"s1","s4","Blanc, pivoine",""],["p7","Maud Tellier","Nicolas Pham",-33,"v4","decor","termine",18e3,58,"s3","s4","Citron, lin",""],["p8","Lina Sauvage","Arthur Mallet",-38,"v5","coordination","termine",27e3,84,"s2","s4","Rouille, forêt",""],["p9","Pauline Hervé","Julien Costa",-44,"v2","complete","termine",26500,48,"s1","s3","Noir, ivoire, or pâle",""],["p10","Fanny Leroux","Olivier Berthet",-50,"v3","coordination","termine",22500,76,"s2","s3","Vert amande, blanc",""]],D_=[["h1","Claire et Mathieu",-102,"complete","v1",39e3,108],["h2","Jade et Loïc",-96,"coordination","v3",24e3,82],["h3","Ambre et Kevin",-90,"decor","v4",17500,52],["h4","Solène et Adrien",-83,"complete","v5",45e3,134],["h5","Maya et Robin",-79,"complete","v2",29e3,66],["h6","Eva et Tanguy",-76,"coordination","v1",23e3,90],["h7","Lou et Corentin",-68,"complete","v3",36e3,98],["h8","Agnès et Théo",-59,"decor","v5",25e3,74],["h9","Sabrina et Yves",-55,"complete","v2",31e3,60]],N_=[[["v6",118e4],["v8",348e3],["v11",245e3],["v13",16e4]],[["v7",101e4],["v8",385e3],["v10",29e4],["v12",14e4],["v14",68e3]],[["v6",132e4],["v20",134e3],["v23",198e3],["v13",16e4]]]});function nm(){return{version:tm,born:re(),data:em(),ui:{couple:"e1"}}}function im(){var n;try{let e=JSON.parse(jd.read());if(e&&e.version===tm&&((n=e.data)!=null&&n.events)&&e.born>=ce(re(),-21))return e}catch{}return nm()}function Ce(n){let e=JSON.stringify(Si.data),t=JSON.parse(e),i=n(t);return i===!1?!1:(Ir.push(e),Ir.length>12&&Ir.shift(),Si={...Si,data:t},Fl(),i??!0)}function $r(n){Si={...Si,ui:{...Si.ui,...n}},Fl()}function Ol(){let n=Ir.pop();return n?(Si={...Si,data:JSON.parse(n)},Fl(),!0):!1}function kl(){jd.clear(),Si=nm(),Ir=[],Fl()}function Te(){let[,n]=me(0);return Vt(()=>{let e=()=>n(t=>t+1);return Ul.add(e),()=>Ul.delete(e)},[]),Si}var Nl,tm,Xd,jd,Si,Ul,Ir,Fl,Bl,St,Gt=et(()=>{Ft();qd();Bt();Nl="venio-demo-12-mariages",tm=2,Xd=null,jd={read(){try{return localStorage.getItem(Nl)}catch{return Xd}},write(n){Xd=n;try{localStorage.setItem(Nl,n)}catch{}},clear(){Xd=null;try{localStorage.removeItem(Nl)}catch{}}};Si=im(),Ul=new Set,Ir=[],Fl=()=>{jd.write(JSON.stringify(Si)),Ul.forEach(n=>n())};Bl=()=>Ir.length>0;St=n=>`${n}-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`;window.addEventListener("storage",n=>{n.key===Nl&&(Si=im(),Ul.forEach(e=>e()))})});function Ae(n,{undoable:e=!1,tone:t="ok"}={}){let i=Math.random().toString(36).slice(2);Ks=[...Ks.slice(-2),{id:i,text:n,undoable:e,tone:t}],ja(),setTimeout(()=>{Ks=Ks.filter(s=>s.id!==i),ja()},e?7e3:4200)}function dn({title:n,body:e,action:t,danger:i=!0,onConfirm:s}){$t(()=>b`
    <${Wt} title=${n} onClose=${Ye} small>
      <p class="modal-text">${e}</p>
      <div class="modal-actions">
        <button class="btn ghost" onClick=${Ye}>Annuler</button>
        <button class=${i?"btn danger":"btn primary"} data-autofocus onClick=${()=>{Ye(),s()}}>${t}</button>
      </div>
    <//>`)}function Wt({title:n,onClose:e,children:t,small:i,wide:s}){let r=rs();return Vt(()=>{var u;let a=document.activeElement,o=r.current,l=()=>[...o.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(d=>!d.disabled);(u=o.querySelector("[data-autofocus]")||o.querySelector("input, select, textarea")||l()[0])==null||u.focus();let c=d=>{if(d.key==="Escape"&&(d.preventDefault(),e()),d.key!=="Tab")return;let h=l();h.length&&(d.shiftKey&&document.activeElement===h[0]?(d.preventDefault(),h.at(-1).focus()):!d.shiftKey&&document.activeElement===h.at(-1)&&(d.preventDefault(),h[0].focus()))};return document.addEventListener("keydown",c),document.documentElement.classList.add("locked"),()=>{var d;document.removeEventListener("keydown",c),document.documentElement.classList.remove("locked"),(d=a==null?void 0:a.focus)==null||d.call(a)}},[]),b`
    <div class="modal-back" onPointerDown=${a=>a.target===a.currentTarget&&e()}>
      <div class=${`modal${i?" small":""}${s?" wide":""}`} role="dialog" aria-modal="true" aria-label=${n} ref=${r}>
        <header class="modal-head">
          <h2>${n}</h2>
          <button class="icon-btn" onClick=${e} aria-label="Fermer">${Le({n:"close"})}</button>
        </header>
        ${t}
      </div>
    </div>`}function sm(){let[,n]=me(0);return Vt(()=>{let e=()=>n(t=>t+1);return Yd.add(e),()=>Yd.delete(e)},[]),b`
    ${Xa&&b`<div key=${Xa.key}>${Xa.render()}</div>`}
    <div class="toasts" role="status" aria-live="polite">
      ${Ks.map(e=>b`
        <div class=${`toast ${e.tone}`} key=${e.id}>
          <span>${e.text}</span>
          ${e.undoable&&e===Ks.at(-1)&&Bl()&&b`<button onClick=${()=>{Ol(),Ks=[],ja(),Ae("Modification annulée.")}}>Annuler</button>`}
        </div>`)}
    </div>`}function rm({face:n}){let e=[["site","Site","#/"],["client","Espace des mariés","#/client"],["gestion","Gestion","#/gestion"]];return b`
    <div class=${`switcher on-${n}`}>
      <span class="switcher-label">Démonstration</span>
      <nav aria-label="Changer de vue de la démonstration">
        ${e.map(([t,i,s])=>b`<a href=${s} aria-current=${n===t?"page":void 0}>${t==="client"?b`<span class="sw-long">${i}</span><span class="sw-short">Mariés</span>`:i}</a>`)}
      </nav>
      <button class="switcher-reset" onClick=${()=>dn({title:"Réinitialiser la démonstration",body:"Toutes les données reviennent à leur état de départ. Vos essais seront effacés.",action:"Réinitialiser",onConfirm:()=>{kl(),location.hash=n==="site"?"#/":n==="client"?"#/client":"#/gestion",Ae("Démonstration réinitialisée.")}})}>${Le({n:"reset"})}<span>Réinitialiser</span></button>
    </div>`}function fe({label:n,error:e,hint:t,children:i,wide:s}){return b`
    <label class=${`field${s?" wide":""}${e?" invalid":""}`}>
      <span class="field-label">${n}</span>
      ${i}
      ${e?b`<span class="field-error" role="alert">${e}</span>`:t&&b`<span class="field-hint">${t}</span>`}
    </label>`}function Qt(n,e){let[t,i]=me(n),[s,r]=me({});return{values:t,errors:s,bind:l=>({name:l,value:t[l]??"",onInput:c=>{i(u=>({...u,[l]:c.target.value})),r(u=>u[l]?{...u,[l]:null}:u)},"aria-invalid":s[l]?"true":void 0}),submit:l=>c=>{c.preventDefault();let u=e?e(t):{};r(u),Object.values(u).some(Boolean)?requestAnimationFrame(()=>{var d;return(d=c.target.querySelector('[aria-invalid="true"]'))==null?void 0:d.focus()}):l(t)},set:i}}function Gi(n,e){let t=r=>{let a=String(r??""),o=/^[=+\-@]/.test(a)?`'${a}`:a;return/[";\n]/.test(o)?`"${o.replaceAll('"','""')}"`:o},i=URL.createObjectURL(new Blob(["\uFEFF"+e.map(r=>r.map(t).join(";")).join(`
`)],{type:"text/csv;charset=utf-8"})),s=Object.assign(document.createElement("a"),{href:i,download:`celandre-${n}.csv`});document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3),Ae("Fichier CSV préparé.")}var Ks,Xa,Yd,ja,$t,Ye,qt,wn,As,U_,Le,en=et(()=>{Ft();Gt();Ks=[],Xa=null,Yd=new Set,ja=()=>Yd.forEach(n=>n());$t=n=>{Xa={render:n,key:Date.now()},ja()},Ye=()=>{Xa=null,ja()};qt=({title:n,children:e})=>b`<div class="empty"><strong>${n}</strong>${e}</div>`,wn=({tone:n="neutral",children:e})=>b`<span class=${`tag ${n}`}>${e}</span>`,As=({value:n,max:e,tone:t})=>b`
  <span class="bar" role="img" aria-label=${`${Math.round(100*n/(e||1))} pour cent`}><span class=${t||(n>e?"over":"")} style=${`width:${Math.min(100,100*n/(e||1))}%`}></span></span>`,U_={close:"M6 6l12 12M18 6L6 18",reset:"M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4",plus:"M12 5v14M5 12h14",check:"M5 12.5l4.5 4.5L19 7.5",back:"M14.5 6l-6 6 6 6",next:"M9.5 6l6 6-6 6",trash:"M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12",edit:"M4 20l4-1 11-11-3-3L5 16l-1 4M14 6l3 3",search:"M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12M20 20l-4.5-4.5",undo:"M9 7L4 12l5 5M5 12h9a5 5 0 0 1 0 10",rotate:"M20 12a8 8 0 1 1-2.4-5.7M20 4v4h-4",print:"M7 9V4h10v5M7 18H4v-7h16v7h-3M7 14h10v6H7z",home:"M4 11l8-7 8 7M6 10v10h12V10",inbox:"M4 13l3-8h10l3 8v6H4zM4 13h5l1 2h4l1-2h5",rings:"M9 10a5 5 0 1 0 0 10 5 5 0 0 0 0-10M15 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10",table:"M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M18.4 5.6l-1.1 1.1M6.7 17.3l-1.1 1.1",clock:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l4 2",people:"M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 6.5M17 14.5a6 6 0 0 1 4 5.5",euro:"M17 6a7 7 0 1 0 0 12M4 10h9M4 14h9",calendar:"M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",more:"M5 12h.01M12 12h.01M19 12h.01",bloom:"M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M12 9.5C9 3 15 3 12 9.5M14.5 12c6.500-3 6.500 3 0 0M12 14.5c3 6.500-3 6.500 0 0M9.500 12c-6.500 3-6.500-3 0 0",glass:"M7 4h10l-1 6a4 4 0 0 1-8 0zM12 14v6M8 20h8",chat:"M4 5h16v11H9l-5 4z",doc:"M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",card:"M3 6h18v12H3zM3 10h18M7 15h3",gear:"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100",chart:"M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-7",book:"M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"},Le=({n,size:e=18})=>b`<svg viewBox="0 0 24 24" width=${e} height=${e} fill="none" stroke="currentColor" stroke-width=${n==="more"?2.8:1.6} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${U_[n]} /></svg>`});function Dn(n){let e=Vf.map(i=>({id:i.id,title:i.t,cat:i.cat,who:i.q,due:ce(n.date,-i.j),offset:i.j,custom:!1}));if(n.opened){let i=e.filter(r=>r.due<n.opened),s=Math.max(0,Math.floor((zd(n.opened,n.date)-7)*.6));i.forEach((r,a)=>{r.due=ce(n.opened,Math.min(s,Math.max(3,Math.round(s*(a+1)/i.length)))),r.tight=!0})}let t=n.taskExtra.map(i=>({...i,custom:!0,offset:null}));return[...e,...t].map(i=>({...i,eventId:n.id,doneOn:n.done[i.id]||null,late:!n.done[i.id]&&i.due<re()})).filter(i=>n.status!=="annule"||i.doneOn).sort((i,s)=>i.due.localeCompare(s.due))}function Wn(n,e){let t=ln(n,e.id),i=_n(n,e.id),s=[...Gn,Ar].map(a=>{var y;let o=a===Ar,l=e.status==="annule"?i.filter(f=>f.bookingId===null).reduce((f,g)=>f+g.amount,0):e.honoraires,c=o?l:((y=e.postes.find(f=>f.cat===a))==null?void 0:y.prevu)||0,u=t.filter(f=>f.cat===a),d=o?l:u.filter(f=>O_(f.status)).reduce((f,g)=>f+g.amount,0),h=u.filter(f=>f.status==="propose").reduce((f,g)=>f+g.amount,0),p=new Set(u.map(f=>f.id)),m=i.filter(f=>f.paidAt&&(o?f.bookingId===null:p.has(f.bookingId))).reduce((f,g)=>f+g.amount,0);return{cat:a,prevu:c,engage:d,propose:h,paye:m}}),r=a=>s.reduce((o,l)=>o+l[a],0);return{rows:s,budget:e.budget,prevu:r("prevu"),engage:r("engage"),propose:r("propose"),paye:r("paye"),reste:r("engage")-r("paye"),disponible:e.budget-r("engage")}}function Hl(n,e,t){var a;let i=n.bookings.find(o=>o.id===e);if(!i)return!1;let s=we(n,i.eventId),r=Tt(n,i.vendorId);if(i.status=t,i.answeredAt=t==="propose"?null:re(),n.payments=n.payments.filter(o=>!(o.bookingId===i.id&&!o.paidAt)),t==="valide"){let o=n.payments.filter(l=>l.bookingId===i.id).reduce((l,c)=>l+c.amount,0);if(o)i.amount>o&&n.payments.push({id:St("p"),eventId:s.id,bookingId:i.id,label:`${r.name}, solde`,amount:i.amount-o,due:ce(s.date,-15),issued:null,paidAt:null,method:null,num:""});else{let l=Math.round(i.amount*.3),c=ce(s.date,-15);n.payments.push({id:St("p"),eventId:s.id,bookingId:i.id,label:`${r.name}, acompte`,amount:l,due:ce(re(),10),issued:re(),paidAt:null,method:null,num:""}),n.payments.push({id:St("p"),eventId:s.id,bookingId:i.id,label:`${r.name}, solde`,amount:i.amount-l,due:c>ce(re(),10)?c:ce(re(),10),issued:null,paidAt:null,method:null,num:""})}i.cat==="Lieu"&&(s.venue=r.name,s.venueId=r.id,s.ville=((a=vn[r.id])==null?void 0:a.ville)||s.ville);for(let l of n.bookings)l.eventId===s.id&&l.cat===i.cat&&l.id!==i.id&&l.status==="propose"&&i.cat!=="Divers"&&(l.status="refuse",l.answeredAt=re())}return!0}function lm(n,e,t,i,s){let r=we(n,e),a=Tt(n,t);return Vl(n,t,r.date,e)||n.bookings.some(o=>o.eventId===e&&o.vendorId===t&&o.status!=="refuse")?!1:(n.bookings.push({id:St("b"),eventId:e,vendorId:t,cat:a.cat,amount:i,status:"propose",note:s||"",createdAt:re()}),!0)}function cm(n,e){n.bookings=n.bookings.filter(t=>t.id!==e),n.payments=n.payments.filter(t=>!(t.bookingId===e&&!t.paidAt))}function um(n,e,t){let i=n.payments.find(s=>s.id===e);if(!i||i.paidAt)return!1;i.paidAt=re(),i.method=t,Lr(n,i)}function Lr(n,e){if(e.issued||(e.issued=re()),e.bookingId!==null||e.num)return;let t=e.issued.slice(0,4),i=n.payments.reduce((s,r)=>{var a;return(a=r.num)!=null&&a.startsWith(`F-${t}-`)?Math.max(s,Number(r.num.slice(-3))):s},0);e.num=`F-${t}-${String(i+1).padStart(3,"0")}`}function hi(n,e,t){let i=n.events.find(s=>s.date===e&&s.id!==t&&s.status!=="annule");return i?i.status==="option"?{state:"option",event:i}:{state:"pris",event:i}:{state:"libre"}}function Gl(n,e){let t=St("r");return n.requests.unshift({id:t,createdAt:re(),eventId:null,notes:"",status:"nouvelle",...e}),t}function hm(n,e,{honoraires:t,venue:i,date:s}){var M,E,S;let r=n.requests.find(x=>x.id===e);if(!r||r.eventId||hi(n,s).state!=="libre")return!1;let a=St("e"),o={...on(r.formule),prix:n.settings.formules[r.formule]},l=Math.max(r.budget,t),c=l-t,u=Math.max(1,Math.ceil((r.guests-10)/10)),d=[{id:`${a}-t0`,name:"Table d’honneur",shape:"long",x:9,y:1.7,rot:0,seats:12}];for(let x=0;x<Math.min(u,16);x++)d.push({id:`${a}-t${x+1}`,name:`Table ${x+1}`,shape:"round",x:[2.7,6.9,11.1,15.3][x%4],y:4.7+Math.floor(x/4)*3.6,rot:0,seats:10});n.events.push({id:a,a:r.a,b:r.b,email:r.email,tel:r.tel,date:s,venue:i||"Lieu à choisir",venueId:((M=n.vendors.find(x=>x.name===i))==null?void 0:M.id)||"",ville:((S=vn[(E=n.vendors.find(x=>x.name===i))==null?void 0:E.id])==null?void 0:S.ville)||"",lead:"s1",second:"s4",flag:"debut",signed:re(),rain:{on:!1,choice:""},menu:{entree:0,plat:1,fromage:0,dessert:0,vin:0,champagne:0},inspi:{fleurs:"",table:"",papeterie:"",lumiere:""},internal:[],formule:r.formule,status:"confirme",opened:re(),budget:l,honoraires:t,palette:"À définir ensemble",notes:r.message,done:{},taskExtra:[],postes:Gn.map(x=>({cat:x,prevu:Math.round(c*$l[x]/1e4)*1e4})),tables:d,jourj:Wd(a),guestsExpected:r.guests,threads:[{id:`${a}-th0`,subject:"Bienvenue",messages:[{id:St("m"),from:"maison",by:"s1",at:re(),attach:"",readAt:null,text:`Bienvenue chez Maison Célandre. Votre dossier est ouvert pour la formule « ${o.nom} ». Le rétroplanning est calculé à partir de votre date : dites-nous ce qui vous tient le plus à cœur.`}]}]});let h=Math.round(t*.3),p=Math.round(t*.4),m=(x,v)=>x>v?x:v,y=ce(re(),8),f=m(ce(s,-120),ce(re(),30)),g=m(ce(s,-30),ce(f,15));return[["Honoraires, acompte à la signature",h,y],["Honoraires, deuxième versement",p,f],["Honoraires, solde",t-h-p,g]].forEach(([x,v,_],w)=>{let $={id:St("p"),eventId:a,bookingId:null,label:x,amount:v,due:_,issued:null,paidAt:null,method:null,num:""};n.payments.push($),w===0&&Lr(n,$)}),n.appointments.filter(x=>x.requestId===e).forEach(x=>{x.eventId=a}),r.eventId=a,r.status="acceptee",a}function pm(n,e){n.events=n.events.filter(t=>t.id!==e),n.guests=n.guests.filter(t=>t.eventId!==e),n.bookings=n.bookings.filter(t=>t.eventId!==e),n.payments=n.payments.filter(t=>t.eventId!==e),n.appointments=n.appointments.filter(t=>t.eventId!==e),n.credits=n.credits.filter(t=>t.eventId!==e),n.requests.forEach(t=>{t.eventId===e&&(t.eventId=null,t.status="refusee")})}function cn(n,e){let t=e.status==="annule"?[]:qn(n,e.id),i=t.filter(a=>a.rsvp==="oui"),s={};for(let a of i)a.regime!=="Aucun"&&(s[a.regime]=(s[a.regime]||0)+1);let r=e.status==="annule"?0:ln(n,e.id).filter(a=>a.status==="valide"&&["Photo et film","Musique"].includes(a.cat)).reduce((a,o)=>{var l;return a+(((l=Tt(n,o.vendorId))==null?void 0:l.team)||0)},0)+1;return{total:t.length,heberg:i.filter(a=>a.heberg).length,navette:i.filter(a=>a.navette).length,oui:i.length,attente:t.filter(a=>a.rsvp==="attente").length,non:t.filter(a=>a.rsvp==="non").length,enfants:i.filter(a=>a.enfant).length,regimes:s,presta:r,couverts:i.length+r,places:e.tables.reduce((a,o)=>a+o.seats,0),assis:i.filter(a=>a.tableId).length,aPlacer:i.filter(a=>!a.tableId).length}}function Cs(n,e){let t=qn(n,e.id).filter(r=>r.rsvp!=="non"),i=[],s=new Set;for(let r of e.tables){let a=t.filter(l=>l.tableId===r.id);a.length>r.seats&&i.push({type:"capacite",tableId:r.id,text:`${r.name} : ${a.length} invités pour ${r.seats} places.`});for(let l of a)for(let c of l.avoid){let u=a.find(h=>h.id===c),d=[l.id,c].sort().join("|");u&&!s.has(d)&&(s.add(d),i.push({type:"incompatible",tableId:r.id,ids:[l.id,u.id],text:`${l.name} et ${u.name} ne doivent pas partager une table (${r.name}).`}))}let o=a.filter(l=>l.rsvp==="attente");o.length&&i.push({type:"attente",tableId:r.id,text:`${r.name} : ${o.length} invité(s) sans réponse.`})}return i}function fm(n,e,t){let i=n.guests.find(s=>s.id===e);if(!i)return!1;if(t){let r=we(n,i.eventId).tables.find(o=>o.id===t),a=n.guests.filter(o=>o.tableId===t&&o.id!==i.id&&o.rsvp!=="non").length;if(!r||a>=r.seats)return!1}i.tableId=t||null}function mm(n,e){let t=we(n,e),i=n.guests.filter(a=>a.eventId===e&&a.rsvp==="oui"),s=i.filter(a=>!a.tableId).sort((a,o)=>(a.groupe+a.side).localeCompare(o.groupe+o.side)),r=0;for(let a of s){let o=null,l=-1/0;for(let c of t.tables){let u=i.filter(m=>m.tableId===c.id);if(u.length>=c.seats||u.some(m=>a.avoid.includes(m.id)||m.avoid.includes(a.id)))continue;let d=u.reduce((m,y)=>m+(y.groupe===a.groupe?2:0)+(y.side===a.side?1:0),0),h=u.length?d/u.length+u.length*.05:.6,p=c.shape==="long"&&a.groupe!=="Témoins"&&a.groupe!=="Famille"?-3:0;h+p>l&&(o=c,l=h+p)}o&&(a.tableId=o.id,r++)}return{placed:r,left:s.length-r}}function gm(n){let e=[...n.jourj].sort((i,s)=>i.t-s.t),t=new Map;for(let i=0;i<e.length;i++)for(let s=i+1;s<e.length;s++){let r=e[i],a=e[s];if(a.t>=r.t+r.d)break;r.who===a.who&&r.who!=="Maison"&&(t.set(a.id,`${r.who} est déjà sur « ${r.titre} »`),t.set(r.id,`Chevauche « ${a.titre} »`))}return t}function Wl(n,e){if(e.status==="annule"||e.status==="termine"&&Bn(e.date)<-60&&!["litige","impaye"].includes(e.flag))return[];let t=[],i=(o,l,c,u)=>t.push({rank:o,tone:l,text:c,sub:u,event:e}),s=ln(n,e.id),r=s.filter(o=>o.status==="refuse"&&/désiste/i.test(o.note));for(let o of r)s.some(l=>l.cat===o.cat&&l.status==="valide")||i(0,"bad",`${Tt(n,o.vendorId).name} s’est désisté`,"mariages/"+e.id+"/prestataires");let a=_n(n,e.id).filter(o=>En(o)==="retard");a.length&&e.status!=="option"&&i(1,"bad",`${a.length>1?`${a.length} échéances en retard`:"Une échéance en retard"} : ${(a.reduce((o,l)=>o+l.amount,0)/100).toLocaleString("fr-FR")} €`,"mariages/"+e.id+"/argent");for(let o of n.credits.filter(l=>l.eventId===e.id&&l.status==="demande"))i(1,"bad",`Litige : ${o.label.toLowerCase()}`,"mariages/"+e.id+"/argent");if(e.status!=="termine"){let o=Dn(e).filter(d=>d.late);o.length&&i(2,"warn",`${o.length>1?`${o.length} tâches en retard`:"Tâche en retard"} : ${o[0].title.toLowerCase()}`,"mariages/"+e.id+"/retroplanning");let l=Wn(n,e);l.engage>l.budget&&i(2,"warn","Budget dépassé","mariages/"+e.id+"/budget");let c=cn(n,e);Bn(e.date)<45&&c.attente>3&&i(3,"warn",`${c.attente} invités sans réponse`,"mariages/"+e.id+"/invites");let u=s.filter(d=>d.status==="propose");u.length&&i(4,"neutral",`${u.length>1?`${u.length} propositions attendent`:"Une proposition attend"} l’accord des mariés`,"mariages/"+e.id+"/prestataires")}return t}function Xl(n,e){var s;let t=[],i=(r,a,o)=>r&&r<=re()&&t.push({at:r,text:a,by:o});i(e.signed,"Contrat d’honoraires signé","Mariés");for(let r of ln(n,e.id)){let a=Tt(n,r.vendorId);i(r.createdAt,`${a.name} proposé (${r.cat.toLowerCase()})`,"Maison"),r.answeredAt&&r.status!=="propose"&&i(r.answeredAt,r.status==="valide"?`${a.name} validé`:`${a.name} écarté`,"Mariés")}for(let r of _n(n,e.id))r.bookingId===null&&i(r.issued,`Facture ${r.num} émise`,"Maison"),i(r.paidAt,`Règlement reçu : ${r.label}`,r.method);for(let r of n.appointments.filter(a=>a.eventId===e.id&&a.date<re()))i(r.date,`${r.title} (compte rendu rédigé)`,(s=wt(n,r.who))==null?void 0:s.name);for(let r of Dn(e).filter(a=>a.doneOn))i(r.doneOn,`Fait : ${r.title.toLowerCase()}`,r.who==="maries"?"Mariés":"Maison");for(let r of n.journal.filter(a=>a.eventId===e.id))i(r.at,r.text,r.by);return t.sort((r,a)=>a.at.localeCompare(r.at))}function Ya(n,e){var a;let t=Wn(n,e).rows.at(-1).engage,i=os(t).ht,s=((a=vn[e.venueId])==null?void 0:a.km)||30,r=e.status==="annule"?12*om:am[e.formule]*om+s*2*4*60;return{fee:t,ht:i,cost:r,margin:i-r,hours:am[e.formule]}}function Rs(n){var e;return((e=vn[n.venueId])==null?void 0:e.pluie)||"Le repli sera défini à la visite du lieu."}var F_,os,we,Tt,Oe,zl,wt,Pr,Qs,ln,_n,O_,En,Vl,B_,dm,qn,wi,ql,am,om,Dr,vm,Yt=et(()=>{Bt();Sn();Ts();Gt();qd();F_=.2,os=n=>{let e=Math.round(n/(1+F_));return{ht:e,tva:n-e,ttc:n}},we=(n,e)=>n.events.find(t=>t.id===e),Tt=(n,e)=>n.vendors.find(t=>t.id===e),Oe=n=>`${n.a.split(" ")[0]} et ${n.b.split(" ")[0]}`,zl=n=>n.events.filter(e=>e.status!=="annule"&&Bn(e.date)>=0).sort((e,t)=>e.date.localeCompare(t.date)),wt=(n,e)=>n.team.find(t=>t.id===e);Pr=(n,e,t)=>{let i=we(n,e);i.done[t]?delete i.done[t]:i.done[t]=re()},Qs=n=>{let e=Dn(n);return{done:e.filter(t=>t.doneOn).length,total:e.length,late:e.filter(t=>t.late).length}},ln=(n,e)=>n.bookings.filter(t=>t.eventId===e),_n=(n,e)=>n.payments.filter(t=>t.eventId===e).sort((t,i)=>t.due.localeCompare(i.due)),O_=n=>n==="valide";En=n=>n.paidAt?"paye":n.due<re()?"retard":Bn(n.due)<=30?"proche":"avenir";Vl=(n,e,t,i)=>n.bookings.find(s=>{if(s.vendorId!==e||s.status==="refuse"||s.eventId===i)return!1;let r=we(n,s.eventId);return r&&r.status!=="annule"&&r.date===t});B_=(n,e)=>{let t=i=>{let[s,r]=i.time.split(":").map(Number);return s*60+r};return n.date===e.date&&t(n)<t(e)+e.dur&&t(e)<t(n)+n.dur},dm=(n,e)=>n.appointments.find(t=>t.id!==e.id&&t.who===e.who&&B_(t,e));qn=(n,e)=>n.guests.filter(t=>t.eventId===e);wi=n=>{let e=Vn(n);return Number.isFinite(e)&&e>0?e:null};ql=n=>n.events.flatMap(e=>Wl(n,e)).sort((e,t)=>e.rank-t.rank||e.event.date.localeCompare(t.event.date));am={complete:95,coordination:28,decor:40},om=3800;Dr=(n,e)=>n.threads.reduce((t,i)=>t+i.messages.filter(s=>s.from!==e&&!s.readAt).length,0),vm=n=>n.threads.flatMap(e=>e.messages.map(t=>({...t,thread:e}))).sort((e,t)=>t.at.localeCompare(e.at))[0]});function k_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function H_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bg(){let n=mo("canvas");return n.style.display="block",n}function go(...n){let e="THREE."+n.shift();na?na("log",e,...n):console.log(e,...n)}function kg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=kg(n);let e="THREE."+n.shift();if(na)na("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=kg(n);let e="THREE."+n.shift();if(na)na("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ai(...n){let e=n.join(" ");e in _m||(_m[e]=!0,it(...n))}function zg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function ys(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function tp(n,e){return(n%e+e)%e}function V_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function G_(n,e,t){return n!==e?(t-n)/(e-n):0}function lo(n,e,t){return(1-t)*n+t*e}function W_(n,e,t,i){return lo(n,e,1-Math.exp(-t*i))}function q_(n,e=1){return e-Math.abs(tp(n,e*2)-e)}function X_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function j_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Y_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function J_(n,e){return n+Math.random()*(e-n)}function Z_(n){return n*(.5-Math.random())}function K_(n){n!==void 0&&(xm=n);let e=xm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Q_(n){return n*oo}function ex(n){return n*ia}function tx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function nx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ol(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ix(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*u,o*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function np(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ip(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function sx(){let n={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[po]:{primaries:e,whitePoint:i,transfer:fo,toXYZ:ym,fromXYZ:Mm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:ym,fromXYZ:Mm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),n}function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Kd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}function ih(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function dh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){nr.fromArray(n,r);let o=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=e.dot(nr),c=t.dot(nr),u=i.dot(nr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function $m(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ys()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function sc(n,e,t,i,s,r){jr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(to.x=r*jr.x-s*jr.y,to.y=s*jr.x+r*jr.y):to.copy(jr),n.copy(e),n.x+=to.x,n.y+=to.y,n.applyMatrix4(Gg)}function yx(n,e,t,i,s,r,a,o){let l;if(e.side===kn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Vs,o),l===null)return null;mc.copy(o),mc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(mc);return c<t.near||c>t.far?null:{distance:c,point:mc.clone(),object:n}}function gc(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,lc),n.getVertexAttribute("position",l,cc),n.getVertexAttribute("position",c,uc);let u=yx(n,e,t,i,lc,cc,uc,Bm);if(u){let d=new D;oa.getBarycoord(Bm,lc,cc,uc,d),s&&(n.getVertexAttribute("uv",o,dc),n.getVertexAttribute("uv",l,hc),n.getVertexAttribute("uv",c,pc),u.uv=new ne().addScaledVector(dc,d.x).addScaledVector(hc,d.y).addScaledVector(pc,d.z)),r&&(n.getVertexAttribute("uv1",o,dc),n.getVertexAttribute("uv1",l,hc),n.getVertexAttribute("uv1",c,pc),u.uv1=new ne().addScaledVector(dc,d.x).addScaledVector(hc,d.y).addScaledVector(pc,d.z)),a&&(n.getVertexAttribute("normal",o,Um),n.getVertexAttribute("normal",l,Fm),n.getVertexAttribute("normal",c,Om),u.normal=new D().addScaledVector(Um,d.x).addScaledVector(Fm,d.y).addScaledVector(Om,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new D,materialIndex:0};oa.getNormal(lc,cc,uc,h.normal),u.face=h,u.barycoord=d}return u}function bc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Gc.fromBufferAttribute(o,s),Wc.fromBufferAttribute(o,r),t.distanceSqToSegment(Gc,Wc,_h,Gm)>i)return;_h.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(_h);if(!(c<e.near||c>e.far))return{distance:c,point:Gm.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}function qm(n,e,t,i,s,r,a){let o=Ah.distanceSqToPoint(n);if(o<t){let l=new D;Ah.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function sp(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,p*=u,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}function Ym(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function wx(n,e){let t=1-n;return t*t*e}function Ex(n,e){return 2*(1-n)*n*e}function Tx(n,e){return n*n*e}function co(n,e,t,i){return wx(n,e)+Ex(n,t)+Tx(n,i)}function Ax(n,e){let t=1-n;return t*t*t*e}function Cx(n,e){let t=1-n;return 3*t*t*n*e}function Rx(n,e){return 3*(1-n)*n*n*e}function Ix(n,e){return n*n*n*e}function uo(n,e,t,i,s){return Ax(n,e)+Cx(n,t)+Rx(n,i)+Ix(n,s)}function $x(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Wg(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Ux(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let h=t;h<s;h+=t){let p=n[h],m=n[h+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Do(r,a,t,o,l,c,0),a}function Wg(n,e,t,i,s){let r;if(s===Xx(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Jm(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Jm(a/i|0,n[a],n[a+1],r);return r&&va(r,r.next)&&(Uo(r),r=r.next),r}function cr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(va(t,t.next)||tn(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Do(n,e,t,i,s,r,a){if(!n)return;!a&&r&&zx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Lx(n,i,s,r):Px(n)){e.push(l.i,n.i,c.i),Uo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Dx(cr(n),e),Do(n,e,t,i,s,r,2)):a===2&&Nx(n,e,t,i,s,r):Do(cr(n),e,t,i,s,r,1);break}}}function Px(n){let e=n.prev,t=n,i=n.next;if(tn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=p&&ao(s,o,r,l,a,c,m.x,m.y)&&tn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Lx(n,e,t,i){let s=n.prev,r=n,a=n.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,p=Math.min(o,l,c),m=Math.min(u,d,h),y=Math.max(o,l,c),f=Math.max(u,d,h),g=Ch(p,m,e,t,i),M=Ch(y,f,e,t,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=g&&S&&S.z<=M;){if(E.x>=p&&E.x<=y&&E.y>=m&&E.y<=f&&E!==s&&E!==a&&ao(o,u,l,d,c,h,E.x,E.y)&&tn(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=p&&S.x<=y&&S.y>=m&&S.y<=f&&S!==s&&S!==a&&ao(o,u,l,d,c,h,S.x,S.y)&&tn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=g;){if(E.x>=p&&E.x<=y&&E.y>=m&&E.y<=f&&E!==s&&E!==a&&ao(o,u,l,d,c,h,E.x,E.y)&&tn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=M;){if(S.x>=p&&S.x<=y&&S.y>=m&&S.y<=f&&S!==s&&S!==a&&ao(o,u,l,d,c,h,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Dx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!va(i,s)&&Xg(i,t,t.next,s)&&No(i,s)&&No(s,i)&&(e.push(i.i,t.i,s.i),Uo(t),Uo(t.next),t=n=s),t=t.next}while(t!==n);return cr(t)}function Nx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gx(a,o)){let l=jg(a,o);a=cr(a,a.next),l=cr(l,l.next),Do(a,e,t,i,s,r,0),Do(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ux(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Wg(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Vx(c))}s.sort(Fx);for(let r=0;r<s.length;r++)t=Ox(s[r],t);return t}function Fx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ox(n,e){let t=Bx(n,e);if(!t)return e;let i=jg(t,n);return cr(i,i.next),cr(t,t.next)}function Bx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(va(n,t))return t;do{if(va(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&qg(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);No(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&kx(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function kx(n,e){return tn(n.prev,n,e.prev)<0&&tn(e.next,n,n.next)<0}function zx(n,e,t,i){let s=n;do s.z===0&&(s.z=Ch(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Hx(s)}function Hx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ch(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Vx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function qg(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ao(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&qg(n,e,t,i,s,r,a,o)}function Gx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Wx(n,e)&&(No(n,e)&&No(e,n)&&qx(n,e)&&(tn(n.prev,n,e.prev)||tn(n,e.prev,e))||va(n,e)&&tn(n.prev,n,n.next)>0&&tn(e.prev,e,e.next)>0)}function tn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function va(n,e){return n.x===e.x&&n.y===e.y}function Xg(n,e,t,i){let s=wc(tn(n,e,t)),r=wc(tn(n,e,i)),a=wc(tn(t,i,n)),o=wc(tn(t,i,e));return!!(s!==r&&a!==o||s===0&&Sc(n,t,e)||r===0&&Sc(n,i,e)||a===0&&Sc(t,n,i)||o===0&&Sc(t,e,i))}function Sc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function wc(n){return n>0?1:n<0?-1:0}function Wx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Xg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function No(n,e){return tn(n.prev,n,n.next)<0?tn(n,e,n.next)>=0&&tn(n,n.prev,e)>=0:tn(n,e,n.prev)<0||tn(n,n.next,e)<0}function qx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function jg(n,e){let t=Rh(n.i,n.x,n.y),i=Rh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Jm(n,e,t,i){let s=Rh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Uo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function Zm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Km(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function Yx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Jx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function _r(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Qm(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Qm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Jn(n){let e={};for(let t=0;t<n.length;t++){let i=_r(n[t]);for(let s in i)e[s]=i[s]}return e}function Qm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}function Jr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ec(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Yg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function eb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function tb(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Yg(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=eb(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function eg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function tg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function nb(){this._document.hidden===!1&&this.reset()}function og(n,e){return n.distance-e.distance}function Dh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Dh(r[a],e,t,!0)}}function lp(n,e,t,i){let s=db(i);switch(t){case jh:return n*e;case vu:return n*e/s.components*s.byteLength;case _u:return n*e/s.components*s.byteLength;case Ws:return n*e*2/s.components*s.byteLength;case xu:return n*e*2/s.components*s.byteLength;case Yh:return n*e*3/s.components*s.byteLength;case Bi:return n*e*4/s.components*s.byteLength;case bu:return n*e*4/s.components*s.byteLength;case tl:case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case il:case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mu:case wu:return Math.max(n,16)*Math.max(e,8)/4;case yu:case Su:return Math.max(n,8)*Math.max(e,8)/2;case Eu:case Tu:case Cu:case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Au:case rl:case Iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wu:case qu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ju:case Yu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case al:case Ju:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function db(n){switch(n){case oi:case Gh:return{byteLength:1,components:1};case wa:case Wh:case Rn:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case Oi:case fu:case si:return{byteLength:4,components:1};case qh:case Xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var lg,Uh,cg,fr,hu,Ma,Vs,kn,Cn,gs,Sa,vs,Fh,Oh,ug,mr,dg,hg,pg,fg,mg,gg,vg,_g,Bh,kh,xg,bg,yg,Mg,Sg,wg,Eg,Tg,Ag,$c,Pc,Lc,ea,Dc,Nc,Uc,Fc,zh,Cg,Rg,ts,Xo,jo,Yo,_s,Jo,Zo,Ko,Hh,xs,Gs,Qo,el,rr,Xi,Oc,nn,pu,Vh,ni,Ig,gr,oi,Gh,Wh,wa,fu,Oi,si,Rn,mu,gu,vr,qh,Xh,jh,Yh,Bi,Yi,ns,vu,_u,Ws,xu,bu,tl,nl,il,sl,yu,Mu,Su,wu,Eu,Tu,Au,Cu,Ru,rl,Iu,$u,Pu,Lu,Du,Nu,Uu,Fu,Ou,Bu,ku,zu,Hu,Vu,Gu,Wu,qu,Xu,ju,Yu,al,Ju,ho,Bc,Rc,Sh,wh,Eh,Th,$g,Zu,Pg,bs,Yn,po,fo,Lt,Ic,Lg,Dg,Ng,Ug,Jh,Fg,Og,Zh,Kh,Qh,Ku,ep,Ti,ta,z_,_m,na,Hg,Ji,Xn,xm,oo,ia,Fn,cp,ne,Zi,up,D,Jd,bm,dp,ct,Zd,ym,Mm,xt,Nr,kc,rx,sa,ax,Qd,ii,hp,Xt,zc,hn,vo,Hc,du,At,Ur,Li,ox,lx,Is,jl,pi,Sm,wm,fs,ra,cx,Em,Fr,ls,Yl,Ja,ux,dx,Tm,Am,Cm,Rm,hx,Or,eh,th,nh,Tn,Un,px,aa,Vg,Di,er,ke,jn,_o,xo,Ds,Ni,cs,sh,us,Br,kr,Im,rh,ah,oh,lh,ch,uh,oa,Ki,ds,Ui,Jl,zr,Hr,Vr,$s,Ps,tr,Za,Zl,Kl,nr,fx,xn,Ql,mx,bn,la,ca,lt,gx,Ka,hh,Qi,vx,Ei,ph,Gr,fi,Qa,Wi,ec,tc,Pt,bo,ti,ua,fh,_x,xx,mi,bx,Fi,da,Wr,eo,qr,Xr,jr,to,Gg,nc,no,ic,Pm,mh,Lm,yo,hs,gh,rc,ac,ar,gi,Dm,ir,oc,Nm,lc,cc,uc,Um,Fm,Om,dc,hc,pc,vh,fc,Bm,mc,bt,Mo,ha,Yr,km,vc,zm,Mx,io,so,or,sr,Sx,_c,Ns,Hm,Vc,Us,Gc,Wc,Vm,ro,xc,_h,Gm,lr,pa,Wm,Ah,yc,Mc,So,wo,Fs,ms,Eo,To,vi,Ao,Os,fa,qc,_i,ma,Xc,Xm,jm,xh,bh,yh,ga,Co,jc,Ro,Yc,Io,$o,Po,Jc,Zc,Lo,es,Ih,ji,Fo,jx,_a,Oo,ai,ur,Ci,Bo,ko,Ms,Kx,Qx,un,xa,An,zo,Kc,Qc,Bs,eu,tu,nu,iu,xi,ks,su,ru,au,Ho,zs,ou,lu,Jg,cu,ba,dr,Mh,ng,ig,Vo,Tc,Ac,qi,Go,Ls,sg,rg,Nn,$h,hr,pr,Ph,Hs,Zr,Kr,ya,uu,Wo,ap,ib,op,sb,rb,ab,ob,lb,cb,ub,Cc,Lh,Kt,uT,ag,qo,pp,Nh,fp=et(()=>{lg=0,Uh=1,cg=2,fr=1,hu=2,Ma=3,Vs=0,kn=1,Cn=2,gs=0,Sa=1,vs=2,Fh=3,Oh=4,ug=5,mr=100,dg=101,hg=102,pg=103,fg=104,mg=200,gg=201,vg=202,_g=203,Bh=204,kh=205,xg=206,bg=207,yg=208,Mg=209,Sg=210,wg=211,Eg=212,Tg=213,Ag=214,$c=0,Pc=1,Lc=2,ea=3,Dc=4,Nc=5,Uc=6,Fc=7,zh=0,Cg=1,Rg=2,ts=0,Xo=1,jo=2,Yo=3,_s=4,Jo=5,Zo=6,Ko=7,Hh=300,xs=301,Gs=302,Qo=303,el=304,rr=1e3,Xi=1001,Oc=1002,nn=1003,pu=1004,Vh=1005,ni=1006,Ig=1007,gr=1008,oi=1009,Gh=1010,Wh=1011,wa=1012,fu=1013,Oi=1014,si=1015,Rn=1016,mu=1017,gu=1018,vr=1020,qh=35902,Xh=35899,jh=1021,Yh=1022,Bi=1023,Yi=1026,ns=1027,vu=1028,_u=1029,Ws=1030,xu=1031,bu=1033,tl=33776,nl=33777,il=33778,sl=33779,yu=35840,Mu=35841,Su=35842,wu=35843,Eu=36196,Tu=37492,Au=37496,Cu=37488,Ru=37489,rl=37490,Iu=37491,$u=37808,Pu=37809,Lu=37810,Du=37811,Nu=37812,Uu=37813,Fu=37814,Ou=37815,Bu=37816,ku=37817,zu=37818,Hu=37819,Vu=37820,Gu=37821,Wu=36492,qu=36494,Xu=36495,ju=36283,Yu=36284,al=36285,Ju=36286,ho=2300,Bc=2301,Rc=2302,Sh=2303,wh=2400,Eh=2401,Th=2402,$g=3200,Zu=0,Pg=1,bs="",Yn="srgb",po="srgb-linear",fo="linear",Lt="srgb",Ic=7680,Lg=519,Dg=512,Ng=513,Ug=514,Jh=515,Fg=516,Og=517,Zh=518,Kh=519,Qh=35044,Ku=35048,ep="300 es",Ti=2e3,ta=2001;z_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(z_.Float16Array=Float16Array);_m={},na=null;Hg={[$c]:$c,[Lc]:Uc,[Dc]:Dc,[ea]:Nc,[Pc]:Pc,[Uc]:Lc,[Fc]:Fc,[Nc]:ea},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xm=1234567,oo=Math.PI/180,ia=180/Math.PI;Fn={DEG2RAD:oo,RAD2DEG:ia,generateUUID:ys,clamp:ht,euclideanModulo:tp,mapLinear:V_,inverseLerp:G_,lerp:lo,damp:W_,pingpong:q_,smoothstep:X_,smootherstep:j_,randInt:Y_,randFloat:J_,randFloatSpread:Z_,seededRandom:K_,degToRad:Q_,radToDeg:ex,isPowerOfTwo:tx,ceilPowerOfTwo:nx,floorPowerOfTwo:ol,setQuaternionFromProperEuler:ix,normalize:ip,denormalize:np},cp=class cp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cp.prototype.isVector2=!0;ne=cp,Zi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==p||u!==m){let f=l*h+c*p+u*m+d*y;f<0&&(h=-h,p=-p,m=-m,y=-y,f=-f);let g=1-o;if(f<.9995){let M=Math.acos(f),E=Math.sin(M);g=Math.sin(g*M)/E,o=Math.sin(o*M)/E,l=l*g+h*o,c=c*g+p*o,u=u*g+m*o,d=d*g+y*o}else{l=l*g+h*o,c=c*g+p*o,u=u*g+m*o,d=d*g+y*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*p-c*h,e[t+1]=l*m+u*h+c*d-o*p,e[t+2]=c*m+u*p+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"YXZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"ZXY":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"ZYX":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"YZX":this._x=h*u*d+c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d-h*p*m;break;case"XZY":this._x=h*u*d-c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d+h*p*m;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},up=class up{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jd.copy(this).projectOnVector(e),this.sub(Jd)}reflect(e){return this.sub(Jd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};up.prototype.isVector3=!0;D=up,Jd=new D,bm=new Zi,dp=class dp{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],m=i[8],y=s[0],f=s[3],g=s[6],M=s[1],E=s[4],S=s[7],x=s[2],v=s[5],_=s[8];return r[0]=a*y+o*M+l*x,r[3]=a*f+o*E+l*v,r[6]=a*g+o*S+l*_,r[1]=c*y+u*M+d*x,r[4]=c*f+u*E+d*v,r[7]=c*g+u*S+d*_,r[2]=h*y+p*M+m*x,r[5]=h*f+p*E+m*v,r[8]=h*g+p*S+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,m=t*d+i*h+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(s*c-u*i)*y,e[2]=(o*i-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zd.makeScale(e,t)),this}rotate(e){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zd.makeRotation(-e)),this}translate(e,t){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dp.prototype.isMatrix3=!0;ct=dp,Zd=new ct,ym=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mm=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xt=sx();kc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Nr===void 0&&(Nr=mo("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ps(t[i]/255)*255):t[i]=ps(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rx=0,sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kd(s[a].image)):r.push(Kd(s[a]))}else r=Kd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};ax=0,Qd=new D,ii=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xi,s=Xi,r=ni,a=gr,o=Bi,l=oi,c=n.DEFAULT_ANISOTROPY,u=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=ys(),this.name="",this.source=new sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qd).x}get height(){return this.source.getSize(Qd).y}get depth(){return this.source.getSize(Qd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case Oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case Oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=Hh;ii.DEFAULT_ANISOTROPY=1;hp=class hp{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],m=l[9],y=l[2],f=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(p+1)/2,x=(g+1)/2,v=(u+h)/4,_=(d+y)/4,w=(m+f)/4;return E>S&&E>x?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=v/i,r=_/i):S>x?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=v/s,r=w/s):x<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),i=_/r,s=w/r),this.set(i,s,r,t),this}let M=Math.sqrt((f-m)*(f-m)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(f-m)/M,this.y=(d-y)/M,this.z=(h-u)/M,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hp.prototype.isVector4=!0;Xt=hp,zc=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ii({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends zc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},vo=class extends ii{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hc=class extends ii{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},du=class du{constructor(e,t,i,s,r,a,o,l,c,u,d,h,p,m,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,p,m,y,f)}set(e,t,i,s,r,a,o,l,c,u,d,h,p,m,y,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=p,g[7]=m,g[11]=y,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new du().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ur.setFromMatrixColumn(e,0).length(),r=1/Ur.setFromMatrixColumn(e,1).length(),a=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,p=a*d,m=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,m=c*u,y=c*d;t[0]=h+y*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,m=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,p=a*d,m=o*u,y=o*d;t[0]=l*u,t[4]=m*c-p,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=m*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+m,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,p=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ox,e,lx)}lookAt(e,t,i){let s=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Is.crossVectors(i,pi),Is.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Is.crossVectors(i,pi)),Is.normalize(),jl.crossVectors(pi,Is),s[0]=Is.x,s[4]=jl.x,s[8]=pi.x,s[1]=Is.y,s[5]=jl.y,s[9]=pi.y,s[2]=Is.z,s[6]=jl.z,s[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],m=i[2],y=i[6],f=i[10],g=i[14],M=i[3],E=i[7],S=i[11],x=i[15],v=s[0],_=s[4],w=s[8],$=s[12],R=s[1],L=s[5],O=s[9],P=s[13],z=s[2],C=s[6],U=s[10],F=s[14],V=s[3],H=s[7],G=s[11],se=s[15];return r[0]=a*v+o*R+l*z+c*V,r[4]=a*_+o*L+l*C+c*H,r[8]=a*w+o*O+l*U+c*G,r[12]=a*$+o*P+l*F+c*se,r[1]=u*v+d*R+h*z+p*V,r[5]=u*_+d*L+h*C+p*H,r[9]=u*w+d*O+h*U+p*G,r[13]=u*$+d*P+h*F+p*se,r[2]=m*v+y*R+f*z+g*V,r[6]=m*_+y*L+f*C+g*H,r[10]=m*w+y*O+f*U+g*G,r[14]=m*$+y*P+f*F+g*se,r[3]=M*v+E*R+S*z+x*V,r[7]=M*_+E*L+S*C+x*H,r[11]=M*w+E*O+S*U+x*G,r[15]=M*$+E*P+S*F+x*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],m=e[3],y=e[7],f=e[11],g=e[15],M=l*p-c*h,E=o*p-c*d,S=o*h-l*d,x=a*p-c*u,v=a*h-l*u,_=a*d-o*u;return t*(y*M-f*E+g*S)-i*(m*M-f*x+g*v)+s*(m*E-y*x+g*_)-r*(m*S-y*v+f*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],m=e[12],y=e[13],f=e[14],g=e[15],M=t*o-i*a,E=t*l-s*a,S=t*c-r*a,x=i*l-s*o,v=i*c-r*o,_=s*c-r*l,w=u*y-d*m,$=u*f-h*m,R=u*g-p*m,L=d*f-h*y,O=d*g-p*y,P=h*g-p*f,z=M*P-E*O+S*L+x*R-v*$+_*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/z;return e[0]=(o*P-l*O+c*L)*C,e[1]=(s*O-i*P-r*L)*C,e[2]=(y*_-f*v+g*x)*C,e[3]=(h*v-d*_-p*x)*C,e[4]=(l*R-a*P-c*$)*C,e[5]=(t*P-s*R+r*$)*C,e[6]=(f*S-m*_-g*E)*C,e[7]=(u*_-h*S+p*E)*C,e[8]=(a*O-o*R+c*w)*C,e[9]=(i*R-t*O-r*w)*C,e[10]=(m*v-y*S+g*M)*C,e[11]=(d*S-u*v-p*M)*C,e[12]=(o*$-a*L-l*w)*C,e[13]=(t*L-i*$+s*w)*C,e[14]=(y*E-m*x-f*M)*C,e[15]=(u*x-d*E+h*M)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,m=r*d,y=a*u,f=a*d,g=o*d,M=l*c,E=l*u,S=l*d,x=i.x,v=i.y,_=i.z;return s[0]=(1-(y+g))*x,s[1]=(p+S)*x,s[2]=(m-E)*x,s[3]=0,s[4]=(p-S)*v,s[5]=(1-(h+g))*v,s[6]=(f+M)*v,s[7]=0,s[8]=(m+E)*_,s[9]=(f-M)*_,s[10]=(1-(h+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),l=Ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Li.copy(this);let c=1/a,u=1/o,d=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,t.setFromRotationMatrix(Li),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ti,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Ti)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ta)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ti,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),p=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Ti)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===ta)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};du.prototype.isMatrix4=!0;At=du,Ur=new D,Li=new At,ox=new D(0,0,0),lx=new D(1,1,1),Is=new D,jl=new D,pi=new D,Sm=new At,wm=new Zi,fs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wm.setFromEuler(this),this.setFromQuaternion(wm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fs.DEFAULT_ORDER="XYZ";ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cx=0,Em=new D,Fr=new Zi,ls=new At,Yl=new D,Ja=new D,ux=new D,dx=new Zi,Tm=new D(1,0,0),Am=new D(0,1,0),Cm=new D(0,0,1),Rm={type:"added"},hx={type:"removed"},Or={type:"childadded",child:null},eh={type:"childremoved",child:null},th=!0,nh=!0,Tn=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new fs,i=new Zi,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new ct}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=th,this.matrixWorldAutoUpdate=nh,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(Tm,e)}rotateY(e){return this.rotateOnAxis(Am,e)}rotateZ(e){return this.rotateOnAxis(Cm,e)}translateOnAxis(e,t){return Em.copy(e).applyQuaternion(this.quaternion),this.position.add(Em.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tm,e)}translateY(e){return this.translateOnAxis(Am,e)}translateZ(e){return this.translateOnAxis(Cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yl.copy(e):Yl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Ja,Yl,this.up):ls.lookAt(Yl,Ja,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(ls),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rm),Or.child=e,this.dispatchEvent(Or),Or.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hx),eh.child=e,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rm),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,ux),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,dx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nh=e}};Tn.DEFAULT_UP=new D(0,1,0);Un=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},px={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,i),g=this._getHandJoint(c,y);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(px)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Un;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},er={h:0,s:0,l:0};ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=tp(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ih(a,r,e+1/3),this.g=ih(a,r,e),this.b=ih(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Yn){function i(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){let i=Vg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return xt.workingToColorSpace(jn.copy(this),e),Math.round(ht(jn.r*255,0,255))*65536+Math.round(ht(jn.g*255,0,255))*256+Math.round(ht(jn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(jn.copy(this),t);let i=jn.r,s=jn.g,r=jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=Yn){xt.workingToColorSpace(jn.copy(this),e);let t=jn.r,i=jn.g,s=jn.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(er),Di.s===0&&(Di.h=er.h),er.s===0&&(er.h=Di.h);let i=lo(Di.h,er.h,t),s=lo(Di.s,er.s,t),r=lo(Di.l,er.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jn=new ke;ke.NAMES=Vg;_o=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},xo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ds=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new D,cs=new D,sh=new D,us=new D,Br=new D,kr=new D,Im=new D,rh=new D,ah=new D,oh=new D,lh=new Xt,ch=new Xt,uh=new Xt,oa=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ni.subVectors(s,t),cs.subVectors(i,t),sh.subVectors(e,t);let a=Ni.dot(Ni),o=Ni.dot(cs),l=Ni.dot(sh),c=cs.dot(cs),u=cs.dot(sh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(a,us.y),l.addScaledVector(o,us.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return lh.setScalar(0),ch.setScalar(0),uh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,i),uh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lh,r.x),a.addScaledVector(ch,r.y),a.addScaledVector(uh,r.z),a}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),cs.subVectors(e,t),Ni.cross(cs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Ni.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Br.subVectors(s,i),kr.subVectors(r,i),rh.subVectors(e,i);let l=Br.dot(rh),c=kr.dot(rh);if(l<=0&&c<=0)return t.copy(i);ah.subVectors(e,s);let u=Br.dot(ah),d=kr.dot(ah);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Br,a);oh.subVectors(e,r);let p=Br.dot(oh),m=kr.dot(oh);if(m>=0&&p<=m)return t.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(kr,o);let f=u*m-p*d;if(f<=0&&d-u>=0&&p-m>=0)return Im.subVectors(r,s),o=(d-u)/(d-u+(p-m)),t.copy(s).addScaledVector(Im,o);let g=1/(f+y+h);return a=y*g,o=h*g,t.copy(i).addScaledVector(Br,a).addScaledVector(kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ki=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jl.copy(i.boundingBox)),Jl.applyMatrix4(e.matrixWorld),this.union(Jl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Za),Zl.subVectors(this.max,Za),zr.subVectors(e.a,Za),Hr.subVectors(e.b,Za),Vr.subVectors(e.c,Za),!dh(fx,zr,Hr,Vr,Zl)))return!1;$s.subVectors(Hr,zr),Ps.subVectors(Vr,Hr),tr.subVectors(zr,Vr);let t=[0,-$s.z,$s.y,0,-Ps.z,Ps.y,0,-tr.z,tr.y,$s.z,0,-$s.x,Ps.z,0,-Ps.x,tr.z,0,-tr.x,-$s.y,$s.x,0,-Ps.y,Ps.x,0,-tr.y,tr.x,0];return dh(t,zr,Hr,Vr,Zl)?(Kl.crossVectors($s,Ps),t=[Kl.x,Kl.y,Kl.z],dh(t,zr,Hr,Vr,Zl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ds=[new D,new D,new D,new D,new D,new D,new D,new D],Ui=new D,Jl=new Ki,zr=new D,Hr=new D,Vr=new D,$s=new D,Ps=new D,tr=new D,Za=new D,Zl=new D,Kl=new D,nr=new D,fx=[1,0,0,0,1,0,0,0,1];xn=new D,Ql=new ne,mx=0,bn=class extends Ji{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qh,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?Qu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ql.fromBufferAttribute(this,t),Ql.applyMatrix3(e),this.setXY(t,Ql.x,Ql.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):np(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ip(e,this.array)}},la=class extends bn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ca=class extends bn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},lt=class extends bn{constructor(e,t,i){super(new Float32Array(e),t,i)}},gx=new Ki,Ka=new D,hh=new D,Qi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ka.subVectors(e,this.center);let t=Ka.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ka,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ka.copy(e.center).add(hh)),this.expandByPoint(Ka.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vx=0,Ei=new At,ph=new Tn,Gr=new D,fi=new Ki,Qa=new Ki,Wi=new D,ec=new D,tc=new D,Pt=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(k_(e)?ca:la)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(ec.addVectors(this.boundingBox.min,fi.min),tc.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(ec),this.boundingBox.expandByPoint(tc)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qa.setFromBufferAttribute(o),this.morphTargetsRelative?(ec.addVectors(fi.min,Qa.min),tc.addVectors(fi.max,Qa.max),fi.expandByPoint(ec),fi.expandByPoint(tc)):(fi.expandByPoint(Qa.min),fi.expandByPoint(Qa.max))}fi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Wi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Wi.fromBufferAttribute(o,c),l&&(Gr.fromBufferAttribute(e,c),Wi.add(Gr)),s=Math.max(s,i.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new bn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let $=0;$<i.count;$++)o[$]=new D,l[$]=new D;let u=new D,d=new D,h=new D,p=new ne,m=new ne,y=new ne,f=new D,g=new D;function M($,R,L){c[$]=c[R]=c[L]=1,u.fromBufferAttribute(i,$),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,L),p.fromBufferAttribute(r,$),m.fromBufferAttribute(r,R),y.fromBufferAttribute(r,L),d.sub(u),h.sub(u),m.sub(p),y.sub(p);let O=1/(m.x*y.y-y.x*m.y);isFinite(O)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(O),g.copy(h).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(O),o[$].add(f),o[R].add(f),o[L].add(f),l[$].add(g),l[R].add(g),l[L].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let $=0,R=E.length;$<R;++$){let L=E[$],O=L.start,P=L.count;for(let z=O,C=Math.min(e.count,O+P);z<C;z+=3)M(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let S=new D,x=new D,v=new D,_=new D;function w($){v.fromBufferAttribute(s,$),_.copy(v);let R=o[$];S.copy(R),S.sub(v.multiplyScalar(v.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),x.crossVectors(_,R);let O=x.dot(l[$])<0?-1:1;a.setXYZW($,S.x,S.y,S.z,O)}for(let $=0,R=i.count;$<R;++$)c[$]&&w($);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new bn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,d=new D;if(e)for(let h=0,p=e.count;h<p;h+=3){let m=e.getX(h+0),y=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wi.fromBufferAttribute(e,t),Wi.normalize(),e.setXYZ(t,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,m=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let g=0;g<u;g++)h[m++]=c[p++]}return new bn(h,u,d)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$m(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$m(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};ti=new D,ua=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Qu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):np(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ip(e,this.data.array)}},fh=new D,_x=new D,xx=new ct,mi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=fh.subVectors(i,t).cross(_x.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xx.getNormalMatrix(e),s=this.coplanarPoint(fh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bx=0,Fi=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Sa,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=kh,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ic,this.stencilZFail=Ic,this.stencilZPass=Ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},da=class extends Fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eo=new D,qr=new D,Xr=new D,jr=new ne,to=new ne,Gg=new At,nc=new D,no=new D,ic=new D,Pm=new ne,mh=new ne,Lm=new ne,yo=class extends Tn{constructor(e=new da){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bo(t,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new ua(i,3,0,!1)),Wr.setAttribute("uv",new ua(i,2,3,!1))}this.geometry=Wr,this.material=e,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),Gg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Xr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;sc(nc.set(-.5,-.5,0),Xr,a,qr,s,r),sc(no.set(.5,-.5,0),Xr,a,qr,s,r),sc(ic.set(.5,.5,0),Xr,a,qr,s,r),Pm.set(0,0),mh.set(1,0),Lm.set(1,1);let o=e.ray.intersectTriangle(nc,no,ic,!1,eo);if(o===null&&(sc(no.set(-.5,.5,0),Xr,a,qr,s,r),mh.set(0,1),o=e.ray.intersectTriangle(nc,ic,no,!1,eo),o===null))return;let l=e.ray.origin.distanceTo(eo);l<e.near||l>e.far||t.push({distance:l,point:eo.clone(),uv:oa.getInterpolation(eo,nc,no,ic,Pm,mh,Lm,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};hs=new D,gh=new D,rc=new D,ac=new D,ar=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gh.copy(e).add(t).multiplyScalar(.5),rc.copy(t).sub(e).normalize(),ac.copy(this.origin).sub(gh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(rc),o=ac.dot(this.direction),l=-ac.dot(rc),c=ac.lengthSq(),u=Math.abs(1-a*a),d,h,p,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let y=1/u;d*=y,h*=y,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gh).addScaledVector(rc,h),p}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let i=hs.dot(this.direction),s=hs.dot(hs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,p=e.z-a.z,m=t.x-a.x,y=t.y-a.y,f=t.z-a.z,g=i.x-a.x,M=i.y-a.y,E=i.z-a.z,S=Math.abs(l),x=Math.abs(c),v=Math.abs(u),_,w,$,R,L,O,P,z,C,U,F,V;if(S>=x&&S>=v?($=l,O=d,C=m,V=g,l>=0?(_=c,w=u,R=h,L=p,P=y,z=f,U=M,F=E):(_=u,w=c,R=p,L=h,P=f,z=y,U=E,F=M)):x>=v?($=c,O=h,C=y,V=M,c>=0?(_=u,w=l,R=p,L=d,P=f,z=m,U=E,F=g):(_=l,w=u,R=d,L=p,P=m,z=f,U=g,F=E)):($=u,O=p,C=f,V=E,u>=0?(_=l,w=c,R=d,L=h,P=m,z=y,U=g,F=M):(_=c,w=l,R=h,L=d,P=y,z=m,U=M,F=g)),$===0)return null;let H=_/$,G=w/$,se=1/$,le=R-H*O,_e=L-G*O,j=P-H*C,oe=z-G*C,be=U-H*V,ze=F-G*V,ve=be*oe-ze*j,xe=le*ze-_e*be,Je=j*_e-oe*le;if(s){if(ve<0||xe<0||Je<0)return null}else if((ve<0||xe<0||Je<0)&&(ve>0||xe>0||Je>0))return null;let ye=ve+xe+Je;if(ye===0)return null;let Qe=se*(ve*O+xe*C+Je*V);return(ye>0?Qe<0:Qe>0)?null:this.at(Qe/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dm=new At,ir=new ar,oc=new Qi,Nm=new D,lc=new D,cc=new D,uc=new D,Um=new D,Fm=new D,Om=new D,dc=new ne,hc=new ne,pc=new ne,vh=new Xt,fc=new Xt,Bm=new D,mc=new D,bt=class extends Tn{constructor(e=new Pt,t=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){fc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(vh.fromBufferAttribute(a[c],t),o?fc.addScaledVector(vh,d):fc.addScaledVector(vh.sub(i),d))}i.add(fc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(oc.containsPoint(ir.origin)===!1&&(ir.intersectSphere(oc,Nm)===null||ir.origin.distanceToSquared(Nm)>(e.far-e.near)**2))&&(Dm.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Dm),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let f=h[m],g=a[f.materialIndex],M=Math.max(f.start,p.start),E=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let S=M,x=E;S<x;S+=3){let v=o.getX(S),_=o.getX(S+1),w=o.getX(S+2);s=gc(this,g,e,i,c,u,d,v,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let f=m,g=y;f<g;f+=3){let M=o.getX(f),E=o.getX(f+1),S=o.getX(f+2);s=gc(this,a,e,i,c,u,d,M,E,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let f=h[m],g=a[f.materialIndex],M=Math.max(f.start,p.start),E=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let S=M,x=E;S<x;S+=3){let v=S,_=S+1,w=S+2;s=gc(this,g,e,i,c,u,d,v,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=m,g=y;f<g;f+=3){let M=f,E=f+1,S=f+2;s=gc(this,a,e,i,c,u,d,M,E,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};Mo=class extends ii{constructor(e=null,t=1,i=1,s,r,a,o,l,c=nn,u=nn,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ha=class extends bn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new At,km=new At,vc=[],zm=new Ki,Mx=new At,io=new bt,so=new Qi,or=class extends bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Mx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),zm.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(zm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),so.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(i),e.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),km.multiplyMatrices(i,Yr),io.matrixWorld=km,io.raycast(e,vc);for(let a=0,o=vc.length;a<o;a++){let l=vc[a];l.instanceId=r,l.object=this,t.push(l)}vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mo(new Float32Array(s*this.count),s,this.count,vu,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sr=new Qi,Sx=new ne(.5,.5),_c=new D,Ns=class{constructor(e=new mi,t=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],m=r[8],y=r[9],f=r[10],g=r[11],M=r[12],E=r[13],S=r[14],x=r[15];if(s[0].setComponents(c-a,p-u,g-m,x-M).normalize(),s[1].setComponents(c+a,p+u,g+m,x+M).normalize(),s[2].setComponents(c+o,p+d,g+y,x+E).normalize(),s[3].setComponents(c-o,p-d,g-y,x-E).normalize(),i)s[4].setComponents(l,h,f,S).normalize(),s[5].setComponents(c-l,p-h,g-f,x-S).normalize();else if(s[4].setComponents(c-l,p-h,g-f,x-S).normalize(),t===Ti)s[5].setComponents(c+l,p+h,g+f,x+S).normalize();else if(t===ta)s[5].setComponents(l,h,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=Sx.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(_c.x=s.normal.x>0?e.max.x:e.min.x,_c.y=s.normal.y>0?e.max.y:e.min.y,_c.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_c)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hm=new At,Vc=class n{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Hm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ns),i[s].setFromProjectionMatrix(Hm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ns),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},Us=class extends Fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gc=new D,Wc=new D,Vm=new At,ro=new ar,xc=new Qi,_h=new D,Gm=new D,lr=class extends Tn{constructor(e=new Pt,t=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Gc.fromBufferAttribute(t,s-1),Wc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Gc.distanceTo(Wc);e.setAttribute("lineDistance",new lt(i,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;Vm.copy(s).invert(),ro.copy(e.ray).applyMatrix4(Vm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let y=p,f=m-1;y<f;y+=c){let g=u.getX(y),M=u.getX(y+1),E=bc(this,e,ro,l,g,M,y);E&&t.push(E)}if(this.isLineLoop){let y=u.getX(m-1),f=u.getX(p),g=bc(this,e,ro,l,y,f,m-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=p,f=m-1;y<f;y+=c){let g=bc(this,e,ro,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=bc(this,e,ro,l,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};pa=class extends Fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wm=new At,Ah=new ar,yc=new Qi,Mc=new D,So=class extends Tn{constructor(e=new Pt,t=new pa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(s),yc.radius+=r,e.ray.intersectsSphere(yc)===!1)return;Wm.copy(s).invert(),Ah.copy(e.ray).applyMatrix4(Wm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=h,y=p;m<y;m++){let f=c.getX(m);Mc.fromBufferAttribute(d,f),qm(Mc,f,l,s,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=h,y=p;m<y;m++)Mc.fromBufferAttribute(d,m),qm(Mc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};wo=class extends ii{constructor(e=[],t=xs,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fs=class extends ii{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ms=class extends ii{constructor(e,t,i=Oi,s,r,a,o=nn,l=nn,c,u=Yi,d=1){if(u!==Yi&&u!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eo=class extends ms{constructor(e,t=Oi,i=xs,s,r,a=nn,o=nn,l,c=Yi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},To=class extends ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vi=class n extends Pt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(d,2));function m(y,f,g,M,E,S,x,v,_,w,$){let R=S/_,L=x/w,O=S/2,P=x/2,z=v/2,C=_+1,U=w+1,F=0,V=0,H=new D;for(let G=0;G<U;G++){let se=G*L-P;for(let le=0;le<C;le++){let _e=le*R-O;H[y]=_e*M,H[f]=se*E,H[g]=z,c.push(H.x,H.y,H.z),H[y]=0,H[f]=0,H[g]=v>0?1:-1,u.push(H.x,H.y,H.z),d.push(le/_),d.push(1-G/w),F+=1}}for(let G=0;G<w;G++)for(let se=0;se<_;se++){let le=h+se+C*G,_e=h+se+C*(G+1),j=h+(se+1)+C*(G+1),oe=h+(se+1)+C*G;l.push(le,_e,oe),l.push(_e,j,oe),V+=6}o.addGroup(p,V,$),p+=V,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ao=class n extends Pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,u=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Os=class n extends Pt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],p=[],m=0,y=[],f=i/2,g=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(p,2));function M(){let S=new D,x=new D,v=0,_=(t-e)/i;for(let w=0;w<=r;w++){let $=[],R=w/r,L=R*(t-e)+e;for(let O=0;O<=s;O++){let P=O/s,z=P*l+o,C=Math.sin(z),U=Math.cos(z);x.x=L*C,x.y=-R*i+f,x.z=L*U,d.push(x.x,x.y,x.z),S.set(C,_,U).normalize(),h.push(S.x,S.y,S.z),p.push(P,1-R),$.push(m++)}y.push($)}for(let w=0;w<s;w++)for(let $=0;$<r;$++){let R=y[$][w],L=y[$+1][w],O=y[$+1][w+1],P=y[$][w+1];(e>0||$!==0)&&(u.push(R,L,P),v+=3),(t>0||$!==r-1)&&(u.push(L,O,P),v+=3)}c.addGroup(g,v,0),g+=v}function E(S){let x=m,v=new ne,_=new D,w=0,$=S===!0?e:t,R=S===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,f*R,0),h.push(0,R,0),p.push(.5,.5),m++;let L=m;for(let O=0;O<=s;O++){let z=O/s*l+o,C=Math.cos(z),U=Math.sin(z);_.x=$*U,_.y=f*R,_.z=$*C,d.push(_.x,_.y,_.z),h.push(0,R,0),v.x=C*.5+.5,v.y=U*.5*R+.5,p.push(v.x,v.y),m++}for(let O=0;O<s;O++){let P=x+O,z=L+O;S===!0?u.push(z,z+1,P):u.push(z+1,z,P),w+=3}c.addGroup(g,w,S===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fa=class n extends Os{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qc=class n extends Pt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let E=new D,S=new D,x=new D;for(let v=0;v<t.length;v+=3)p(t[v+0],E),p(t[v+1],S),p(t[v+2],x),l(E,S,x,M)}function l(M,E,S,x){let v=x+1,_=[];for(let w=0;w<=v;w++){_[w]=[];let $=M.clone().lerp(S,w/v),R=E.clone().lerp(S,w/v),L=v-w;for(let O=0;O<=L;O++)O===0&&w===v?_[w][O]=$:_[w][O]=$.clone().lerp(R,O/L)}for(let w=0;w<v;w++)for(let $=0;$<2*(v-w)-1;$++){let R=Math.floor($/2);$%2===0?(h(_[w][R+1]),h(_[w+1][R]),h(_[w][R])):(h(_[w][R+1]),h(_[w+1][R+1]),h(_[w+1][R]))}}function c(M){let E=new D;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(M),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function u(){let M=new D;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let S=f(M)/2/Math.PI+.5,x=g(M)/Math.PI+.5;a.push(S,1-x)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){let E=a[M+0],S=a[M+2],x=a[M+4],v=Math.max(E,S,x),_=Math.min(E,S,x);v>.9&&_<.1&&(E<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),x<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function p(M,E){let S=M*3;E.x=e[S+0],E.y=e[S+1],E.z=e[S+2]}function m(){let M=new D,E=new D,S=new D,x=new D,v=new ne,_=new ne,w=new ne;for(let $=0,R=0;$<r.length;$+=9,R+=6){M.set(r[$+0],r[$+1],r[$+2]),E.set(r[$+3],r[$+4],r[$+5]),S.set(r[$+6],r[$+7],r[$+8]),v.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),x.copy(M).add(E).add(S).divideScalar(3);let L=f(x);y(v,R+0,M,L),y(_,R+2,E,L),y(w,R+4,S,L)}}function y(M,E,S,x){x<0&&M.x===1&&(a[E]=M.x-1),S.x===0&&S.z===0&&(a[E]=x/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},_i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ne:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new At;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ht(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ht(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ma=class extends _i{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*d+this.aX,c=h*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xc=class extends ma{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Xm=new D,jm=new D,xh=new sp,bh=new sp,yh=new sp,ga=class extends _i{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(jm.subVectors(s[0],s[1]).add(s[0]),c=jm);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Xm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Xm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(h),p),f=Math.pow(h.distanceToSquared(u),p);y<1e-4&&(y=1),m<1e-4&&(m=y),f<1e-4&&(f=y),xh.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,y,f),bh.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,y,f),yh.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,y,f)}else this.curveType==="catmullrom"&&(xh.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),bh.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),yh.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(xh.calc(l),bh.calc(l),yh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Co=class extends _i{constructor(e=new ne,t=new ne,i=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(uo(e,s.x,r.x,a.x,o.x),uo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jc=class extends _i{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(uo(e,s.x,r.x,a.x,o.x),uo(e,s.y,r.y,a.y,o.y),uo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends _i{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends _i{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends _i{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(co(e,s.x,r.x,a.x),co(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends _i{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(co(e,s.x,r.x,a.x),co(e,s.y,r.y,a.y),co(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Ym(o,l.x,c.x,u.x,d.x),Ym(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:ga,CubicBezierCurve:Co,CubicBezierCurve3:jc,EllipseCurve:ma,LineCurve:Ro,LineCurve3:Yc,QuadraticBezierCurve:Io,QuadraticBezierCurve3:$o,SplineCurve:Po}),Zc=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Lo=class extends Zc{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ro(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Io(this.currentPoint.clone(),new ne(e,t),new ne(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Co(this.currentPoint.clone(),new ne(e,t),new ne(i,s),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Po(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ma(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},es=class extends Lo{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Lo().fromJSON(s))}return this}};Ih=class{static triangulate(e,t,i=2){return $x(e,t,i)}},ji=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Zm(e),Km(i,e);let a=e.length;t.forEach(Zm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Km(i,t[l]);let o=Ih.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Fo=class n extends Pt{constructor(e=new es([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:jx,E,S=!1,x,v,_,w;if(g){E=g.getSpacedPoints(u),S=!0,h=!1;let K=g.isCatmullRomCurve3?g.closed:!1;x=g.computeFrenetFrames(u,K),v=new D,_=new D,w=new D}h||(f=0,p=0,m=0,y=0);let $=o.extractPoints(c),R=$.shape,L=$.holes;!ji.isClockWise(R)&&(R=R.reverse());for(let K=0,J=L.length;K<J;K++){let te=L[K];ji.isClockWise(te)&&(L[K]=te.reverse())}function P(K){let te=10000000000000001e-36,De=K[0];for(let pe=1;pe<=K.length;pe++){let Ze=pe%K.length,We=K[Ze],ut=We.x-De.x,gt=We.y-De.y,Et=ut*ut+gt*gt,k=Math.max(Math.abs(We.x),Math.abs(We.y),Math.abs(De.x),Math.abs(De.y)),mn=te*k*k;if(Et<=mn){K.splice(Ze,1),pe--;continue}De=We}}P(R),L.forEach(P);let z=L.length,C=R;for(let K=0;K<z;K++){let J=L[K];R=R.concat(J)}function U(K,J,te){return J||tt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(J,te)}let F=R.length;function V(K,J,te){let De,pe,Ze,We=K.x-J.x,ut=K.y-J.y,gt=te.x-K.x,Et=te.y-K.y,k=We*We+ut*ut,mn=We*Et-ut*gt;if(Math.abs(mn)>Number.EPSILON){let vt=Math.sqrt(k),zt=Math.sqrt(gt*gt+Et*Et),Me=J.x-ut/vt,rn=J.y+We/vt,nt=te.x-Et/zt,ot=te.y+gt/zt,I=((nt-Me)*Et-(ot-rn)*gt)/(We*Et-ut*gt);De=Me+We*I-K.x,pe=rn+ut*I-K.y;let T=De*De+pe*pe;if(T<=2)return new ne(De,pe);Ze=Math.sqrt(T/2)}else{let vt=!1;We>Number.EPSILON?gt>Number.EPSILON&&(vt=!0):We<-Number.EPSILON?gt<-Number.EPSILON&&(vt=!0):Math.sign(ut)===Math.sign(Et)&&(vt=!0),vt?(De=-ut,pe=We,Ze=Math.sqrt(k)):(De=We,pe=ut,Ze=Math.sqrt(k/2))}return new ne(De/Ze,pe/Ze)}let H=[];for(let K=0,J=C.length,te=J-1,De=K+1;K<J;K++,te++,De++)te===J&&(te=0),De===J&&(De=0),H[K]=V(C[K],C[te],C[De]);let G=[],se,le=H.concat();for(let K=0,J=z;K<J;K++){let te=L[K];se=[];for(let De=0,pe=te.length,Ze=pe-1,We=De+1;De<pe;De++,Ze++,We++)Ze===pe&&(Ze=0),We===pe&&(We=0),se[De]=V(te[De],te[Ze],te[We]);G.push(se),le=le.concat(se)}let _e;if(f===0)_e=ji.triangulateShape(C,L);else{let K=[],J=[];for(let te=0;te<f;te++){let De=te/f,pe=p*Math.cos(De*Math.PI/2),Ze=m*Math.sin(De*Math.PI/2)+y;for(let We=0,ut=C.length;We<ut;We++){let gt=U(C[We],H[We],Ze);xe(gt.x,gt.y,-pe),De===0&&K.push(gt)}for(let We=0,ut=z;We<ut;We++){let gt=L[We];se=G[We];let Et=[];for(let k=0,mn=gt.length;k<mn;k++){let vt=U(gt[k],se[k],Ze);xe(vt.x,vt.y,-pe),De===0&&Et.push(vt)}De===0&&J.push(Et)}}_e=ji.triangulateShape(K,J)}let j=_e.length,oe=m+y;for(let K=0;K<F;K++){let J=h?U(R[K],le[K],oe):R[K];S?(_.copy(x.normals[0]).multiplyScalar(J.x),v.copy(x.binormals[0]).multiplyScalar(J.y),w.copy(E[0]).add(_).add(v),xe(w.x,w.y,w.z)):xe(J.x,J.y,0)}for(let K=1;K<=u;K++)for(let J=0;J<F;J++){let te=h?U(R[J],le[J],oe):R[J];S?(_.copy(x.normals[K]).multiplyScalar(te.x),v.copy(x.binormals[K]).multiplyScalar(te.y),w.copy(E[K]).add(_).add(v),xe(w.x,w.y,w.z)):xe(te.x,te.y,d/u*K)}for(let K=f-1;K>=0;K--){let J=K/f,te=p*Math.cos(J*Math.PI/2),De=m*Math.sin(J*Math.PI/2)+y;for(let pe=0,Ze=C.length;pe<Ze;pe++){let We=U(C[pe],H[pe],De);xe(We.x,We.y,d+te)}for(let pe=0,Ze=L.length;pe<Ze;pe++){let We=L[pe];se=G[pe];for(let ut=0,gt=We.length;ut<gt;ut++){let Et=U(We[ut],se[ut],De);S?xe(Et.x,Et.y+E[u-1].y,E[u-1].x+te):xe(Et.x,Et.y,d+te)}}}be(),ze();function be(){let K=s.length/3;if(h){let J=0,te=F*J;for(let De=0;De<j;De++){let pe=_e[De];Je(pe[2]+te,pe[1]+te,pe[0]+te)}J=u+f*2,te=F*J;for(let De=0;De<j;De++){let pe=_e[De];Je(pe[0]+te,pe[1]+te,pe[2]+te)}}else{for(let J=0;J<j;J++){let te=_e[J];Je(te[2],te[1],te[0])}for(let J=0;J<j;J++){let te=_e[J];Je(te[0]+F*u,te[1]+F*u,te[2]+F*u)}}i.addGroup(K,s.length/3-K,0)}function ze(){let K=s.length/3,J=0;ve(C,J),J+=C.length;for(let te=0,De=L.length;te<De;te++){let pe=L[te];ve(pe,J),J+=pe.length}i.addGroup(K,s.length/3-K,1)}function ve(K,J){let te=K.length;for(;--te>=0;){let De=te,pe=te-1;pe<0&&(pe=K.length-1);for(let Ze=0,We=u+f*2;Ze<We;Ze++){let ut=F*Ze,gt=F*(Ze+1),Et=J+De+ut,k=J+pe+ut,mn=J+pe+gt,vt=J+De+gt;ye(Et,k,mn,vt)}}}function xe(K,J,te){l.push(K),l.push(J),l.push(te)}function Je(K,J,te){Qe(K),Qe(J),Qe(te);let De=s.length/3,pe=M.generateTopUV(i,s,De-3,De-2,De-1);at(pe[0]),at(pe[1]),at(pe[2])}function ye(K,J,te,De){Qe(K),Qe(J),Qe(De),Qe(J),Qe(te),Qe(De);let pe=s.length/3,Ze=M.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);at(Ze[0]),at(Ze[1]),at(Ze[3]),at(Ze[1]),at(Ze[2]),at(Ze[3])}function Qe(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function at(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Yx(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jc[s.type]().fromJSON(s)),new n(i,e.options)}},jx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ne(r,a),new ne(o,l),new ne(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],p=e[s*3+1],m=e[s*3+2],y=e[r*3],f=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ne(a,1-l),new ne(c,1-d),new ne(h,1-m),new ne(y,1-g)]:[new ne(o,1-l),new ne(u,1-d),new ne(p,1-m),new ne(f,1-g)]}};_a=class n extends qc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Oo=class n extends Pt{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new D,h=new ne,p=new D,m=new D,y=new D,f=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:f=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,p.x=g*1,p.y=-f,p.z=g*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:f=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,p.x=g*1,p.y=-f,p.z=g*0,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let M=0;M<=t;M++){let E=i+M*u*s,S=Math.sin(E),x=Math.cos(E);for(let v=0;v<=e.length-1;v++){d.x=e[v].x*S,d.y=e[v].y,d.z=e[v].x*x,a.push(d.x,d.y,d.z),h.x=M/t,h.y=v/(e.length-1),o.push(h.x,h.y);let _=l[3*v+0]*S,w=l[3*v+1],$=l[3*v+0]*x;c.push(_,w,$)}}for(let M=0;M<t;M++)for(let E=0;E<e.length-1;E++){let S=E+M*e.length,x=S,v=S+e.length,_=S+e.length+1,w=S+1;r.push(x,v,w),r.push(_,w,v)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ai=class n extends Pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,p=[],m=[],y=[],f=[];for(let g=0;g<u;g++){let M=g*h-a;for(let E=0;E<c;E++){let S=E*d-r;m.push(S,-M,0),y.push(0,0,1),f.push(E/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let E=M+c*g,S=M+c*(g+1),x=M+1+c*(g+1),v=M+1+c*g;p.push(E,S,v),p.push(S,x,v)}this.setIndex(p),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ur=class n extends Pt{constructor(e=new es([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(r,3)),this.setAttribute("uv",new lt(a,2));function c(u){let d=s.length/3,h=u.extractPoints(t),p=h.shape,m=h.holes;ji.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let M=m[f];ji.isClockWise(M)===!0&&(m[f]=M.reverse())}let y=ji.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let M=m[f];p=p.concat(M)}for(let f=0,g=p.length;f<g;f++){let M=p[f];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let f=0,g=y.length;f<g;f++){let M=y[f],E=M[0]+d,S=M[1]+d,x=M[2]+d;i.push(E,S,x),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Jx(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};Ci=class n extends Pt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new D,h=new D,p=[],m=[],y=[],f=[];for(let g=0;g<=i;g++){let M=[],E=g/i,S=a+E*o,x=e*Math.cos(S),v=Math.sqrt(e*e-x*x),_=0;g===0&&a===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let $=w/t,R=s+$*r;d.x=-v*Math.cos(R),d.y=x,d.z=v*Math.sin(R),m.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),f.push($+_,1-E),M.push(c++)}u.push(M)}for(let g=0;g<i;g++)for(let M=0;M<t;M++){let E=u[g][M+1],S=u[g][M],x=u[g+1][M],v=u[g+1][M+1];(g!==0||a>0)&&p.push(E,S,v),(g!==i-1||l<Math.PI)&&p.push(S,x,v)}this.setIndex(p),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Bo=class n extends Pt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new D,p=new D,m=new D;for(let y=0;y<=i;y++){let f=a+y/i*o;for(let g=0;g<=s;g++){let M=g/s*r;p.x=(e+t*Math.cos(f))*Math.cos(M),p.y=(e+t*Math.cos(f))*Math.sin(M),p.z=t*Math.sin(f),c.push(p.x,p.y,p.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),m.subVectors(p,h).normalize(),u.push(m.x,m.y,m.z),d.push(g/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let f=1;f<=s;f++){let g=(s+1)*y+f-1,M=(s+1)*(y-1)+f-1,E=(s+1)*(y-1)+f,S=(s+1)*y+f;l.push(g,M,S),l.push(M,E,S)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},ko=class n extends Pt{constructor(e=new $o(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new ne,u=new D,d=[],h=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(p,2));function y(){for(let E=0;E<t;E++)f(E);f(r===!1?t:0),M(),g()}function f(E){u=e.getPointAt(E/t,u);let S=a.normals[E],x=a.binormals[E];for(let v=0;v<=s;v++){let _=v/s*Math.PI*2,w=Math.sin(_),$=-Math.cos(_);l.x=$*S.x+w*x.x,l.y=$*S.y+w*x.y,l.z=$*S.z+w*x.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let E=1;E<=t;E++)for(let S=1;S<=s;S++){let x=(s+1)*(E-1)+(S-1),v=(s+1)*E+(S-1),_=(s+1)*E+S,w=(s+1)*(E-1)+S;m.push(x,v,w),m.push(v,_,w)}}function M(){for(let E=0;E<=t;E++)for(let S=0;S<=s;S++)c.x=E/t,c.y=S/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Jc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Ms={clone:_r,merge:Jn},Kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kx,this.fragmentShader=Qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=Zx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[i].value=new At().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xa=class extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},An=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zo=class extends An{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Kc=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qc=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Bs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eu=class extends Bs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Eh:r=e,o=2*t-i;break;case Th:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eh:a=e,l=2*i-t;break;case Th:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),y=m*m,f=y*m,g=-h*f+2*h*y-h*m,M=(1+h)*f+(-1.5-2*h)*y+(-.5+h)*m+1,E=(-1-p)*f+(1.5+p)*y+.5*m,S=p*f-p*y;for(let x=0;x!==o;++x)r[x]=g*a[u+x]+M*a[c+x]+E*a[l+x]+S*a[d+x];return r}},tu=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},nu=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},iu=class extends Bs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-t)/(s-t),y=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*m;return r}let h=o*2,p=e-1;for(let m=0;m!==o;++m){let y=a[c+m],f=a[l+m],g=p*h+m*2,M=d[g],E=d[g+1],S=e*h+m*2,x=u[S],v=u[S+1],_=tb(i,t,M,x,s);r[m]=Yg(_,y,E,v,f)}return r}};xi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ec(e.settings)&&(i.settings={inTangents:Jr(e.settings.inTangents,Array),outTangents:Jr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new iu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case Bc:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break;case Sh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return it("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return Rc;case this.InterpolantFactoryMethodBezier:return Sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ec(this.settings)&&(eg(this.settings.inTangents,e),eg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ec(this.settings)&&(tg(this.settings.inTangents,e),tg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&H_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,p=d+i;for(let m=0;m!==i;++m){let y=t[d+m];if(y!==t[h+m]||y!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let p=0;p!==i;++p)t[h+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Bc;ks=class extends xi{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=ho;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;su=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};su.prototype.ValueTypeName="color";ru=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};ru.prototype.ValueTypeName="number";au=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Zi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ho=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new au(this.times,this.values,this.getValueSize(),e)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;zs=class extends xi{constructor(e,t,i){super(e,t,i)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=ho;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;ou=class extends xi{constructor(e,t,i,s){super(e,t,i,s)}};ou.prototype.ValueTypeName="vector";lu=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jg=new lu,cu=class{constructor(e){this.manager=e!==void 0?e:Jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cu.DEFAULT_MATERIAL_NAME="__DEFAULT";ba=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},dr=class extends ba{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Mh=new At,ng=new D,ig=new D,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ng.setFromMatrixPosition(e.matrixWorld),t.position.copy(ng),ig.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ig),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Mh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ta||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tc=new D,Ac=new Zi,qi=new D,Go=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tc,Ac,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Tc,Ac,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,Ac,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ls=new D,sg=new ne,rg=new ne,Nn=class extends Go{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,sg,rg),t.subVectors(rg,sg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$h=class extends Vo{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},hr=class extends ba{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new $h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pr=class extends Go{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ph=class extends Vo{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Ph}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Zr=-90,Kr=1,ya=class extends Tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Zr,Kr,e,t);s.layers=this.layers,this.add(s);let r=new Nn(Zr,Kr,e,t);r.layers=this.layers,this.add(r);let a=new Nn(Zr,Kr,e,t);a.layers=this.layers,this.add(a);let o=new Nn(Zr,Kr,e,t);o.layers=this.layers,this.add(o);let l=new Nn(Zr,Kr,e,t);l.layers=this.layers,this.add(l);let c=new Nn(Zr,Kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},uu=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Wo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=nb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};ap="\\[\\]\\.:\\/",ib=new RegExp("["+ap+"]","g"),op="[^"+ap+"]",sb="[^"+ap.replace("\\.","")+"]",rb=/((?:WC+[\/:])*)/.source.replace("WC",op),ab=/(WCOD+)?/.source.replace("WCOD",sb),ob=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",op),lb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",op),cb=new RegExp("^"+rb+ab+ob+lb+"$"),ub=["material","materials","bones","map"],Cc=["__proto__","constructor","prototype"],Lh=class{constructor(e,t,i){let s=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ib,"")}static parseTrackName(e){let t=cb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ub.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cc.includes(i)||Cc.includes(t.objectIndex)||Cc.includes(s)||Cc.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Lh;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];uT=new Float32Array(1),ag=new At,qo=class{constructor(e,t,i=0,s=1/0){this.ray=new ar(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ag.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ag),this}intersectObject(e,t=!0,i=[]){return Dh(e,this,i,t),i.sort(og),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Dh(e[s],this,i,t);return i.sort(og),i}};pp=class pp{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};pp.prototype.isMatrix2=!0;Nh=pp;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function _0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function gb(n){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let p=0;for(let m=1;m<h.length;m++){let y=h[p],f=h[m];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++p,h[p]=f)}h.length=p+1;for(let m=0,y=h.length;m<y;m++){let f=h[m];n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}function id(n,e,t){return new ul(n,{minFilter:gr,generateMipmaps:e,type:Rn,colorSpace:po,depthBuffer:t})}function Ca(n,e,t){return new un({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:kn,blending:gs,depthTest:!1,depthWrite:!1})}function Zg(n){return Ca(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kg(n){return Ca(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function KM(){return Ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function eS(n,e,t,i,s,r){let a=new ke(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,p=new WeakMap,m=null;function y(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let _=v.mapping;(_===xs||_===Gs||_===Qo||_===el)&&x.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=f(x):v=e.get(v)}return v}function f(x){let v=x.background,_=p.get(x);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(x,_));let w=x.backgroundBlurriness;if(_.texture!==v||_.version!==v.pmremVersion||_.blurriness!==w){let $=v.image;if(!($&&(v.isCubeTexture===!0?$.length===6&&$.includes(void 0)===!1:$.height>0)))return null;m===null&&(m=new vp(n)),_.renderTarget=m.fromTexture(v,w,_.renderTarget),_.texture!==v&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),v.addEventListener("dispose",_.onTextureDispose),_.texture=v),_.version=v.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(x){let v=!1,_=y(x);_===null?E(a,o):_&&_.isColor&&(E(_,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(x,v){let _=y(v);_&&_.isCubeTexture?(c===void 0&&(c=new bt(new vi(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:_r(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,$,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(QM.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(x0),c.material.toneMapped=xt.getTransfer(_.colorSpace)!==Lt,(u!==_||d!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new bt(new ai(2,2),new un({name:"BackgroundMaterial",uniforms:_r(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=xt.getTransfer(_.colorSpace)!==Lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function E(x,v){x.getRGB(ed,rp(n)),t.buffers.color.setClear(ed.r,ed.g,ed.b,v,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),o=v,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,E(a,o)},render:g,addToRenderList:M,dispose:S}}function tS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(L,O,P,z,C){let U=!1,F=d(L,z,P,O);r!==F&&(r=F,c(r.object)),U=p(L,z,P,C),U&&m(L,z,P,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,S(L,O,P,z),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function d(L,O,P,z){let C=z.wireframe===!0,U=i[O.id];U===void 0&&(U={},i[O.id]=U);let F=L.isInstancedMesh===!0?L.id:0,V=U[F];V===void 0&&(V={},U[F]=V);let H=V[P.id];H===void 0&&(H={},V[P.id]=H);let G=H[C];return G===void 0&&(G=h(l()),H[C]=G),G}function h(L){let O=[],P=[],z=[];for(let C=0;C<t;C++)O[C]=0,P[C]=0,z[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:z,object:L,attributes:{},index:null}}function p(L,O,P,z){let C=r.attributes,U=O.attributes,F=0,V=P.getAttributes();for(let H in V)if(V[H].location>=0){let se=C[H],le=U[H];if(le===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(le=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(le=L.instanceColor)),se===void 0||se.attribute!==le||le&&se.data!==le.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function m(L,O,P,z){let C={},U=O.attributes,F=0,V=P.getAttributes();for(let H in V)if(V[H].location>=0){let se=U[H];se===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(se=L.instanceColor));let le={};le.attribute=se,se&&se.data&&(le.data=se.data),C[H]=le,F++}r.attributes=C,r.attributesNum=F,r.index=z}function y(){let L=r.newAttributes;for(let O=0,P=L.length;O<P;O++)L[O]=0}function f(L){g(L,0)}function g(L,O){let P=r.newAttributes,z=r.enabledAttributes,C=r.attributeDivisors;P[L]=1,z[L]===0&&(n.enableVertexAttribArray(L),z[L]=1),C[L]!==O&&(n.vertexAttribDivisor(L,O),C[L]=O)}function M(){let L=r.newAttributes,O=r.enabledAttributes;for(let P=0,z=O.length;P<z;P++)O[P]!==L[P]&&(n.disableVertexAttribArray(P),O[P]=0)}function E(L,O,P,z,C,U,F){F===!0?n.vertexAttribIPointer(L,O,P,C,U):n.vertexAttribPointer(L,O,P,z,C,U)}function S(L,O,P,z){y();let C=z.attributes,U=P.getAttributes(),F=O.defaultAttributeValues;for(let V in U){let H=U[V];if(H.location>=0){let G=C[V];if(G===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(G=L.instanceColor)),G!==void 0){let se=G.normalized,le=G.itemSize,_e=e.get(G);if(_e===void 0)continue;let j=_e.buffer,oe=_e.type,be=_e.bytesPerElement,ze=oe===n.INT||oe===n.UNSIGNED_INT||G.gpuType===fu;if(G.isInterleavedBufferAttribute){let ve=G.data,xe=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Je=G.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ye=0;ye<H.locationSize;ye++)g(H.location+ye,ve.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ye=0;ye<H.locationSize;ye++)f(H.location+ye);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ye=0;ye<H.locationSize;ye++)E(H.location+ye,le/H.locationSize,oe,se,xe*be,(Je+le/H.locationSize*ye)*be,ze)}else{if(G.isInstancedBufferAttribute){for(let ve=0;ve<H.locationSize;ve++)g(H.location+ve,G.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ve=0;ve<H.locationSize;ve++)f(H.location+ve);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ve=0;ve<H.locationSize;ve++)E(H.location+ve,le/H.locationSize,oe,se,le*be,le/H.locationSize*ve*be,ze)}}else if(F!==void 0){let se=F[V];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(H.location,se);break;case 3:n.vertexAttrib3fv(H.location,se);break;case 4:n.vertexAttrib4fv(H.location,se);break;default:n.vertexAttrib1fv(H.location,se)}}}}M()}function x(){$();for(let L in i){let O=i[L];for(let P in O){let z=O[P];for(let C in z){let U=z[C];for(let F in U)u(U[F].object),delete U[F];delete z[C]}}delete i[L]}}function v(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let P in O){let z=O[P];for(let C in z){let U=z[C];for(let F in U)u(U[F].object),delete U[F];delete z[C]}}delete i[L.id]}function _(L){for(let O in i){let P=i[O];for(let z in P){let C=P[z];if(C[L.id]===void 0)continue;let U=C[L.id];for(let F in U)u(U[F].object),delete U[F];delete C[L.id]}}}function w(L){for(let O in i){let P=i[O],z=L.isInstancedMesh===!0?L.id:0,C=P[z];if(C!==void 0){for(let U in C){let F=C[U];for(let V in F)u(F[V].object),delete F[V];delete C[U]}delete P[z],Object.keys(P).length===0&&delete i[O]}}}function $(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:$,resetDefaultState:R,dispose:x,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:f,disableUnusedAttributes:M}}function nS(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function iS(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Bi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==oi&&_!==si&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(it("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:S,maxSamples:x,samples:v}}function sS(n){let e=this,t=null,i=0,s=!1,r=!1,a=new mi,o=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let m=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,g=n.get(d);if(!s||m===null||m.length===0||r&&!f)r?u(null):c();else{let M=r?0:i,E=M*4,S=g.clippingState||null;l.value=S,S=u(m,h,E,p);for(let x=0;x!==E;++x)S[x]=t[x];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,m){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,m!==!0||f===null){let g=p+y*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<g)&&(f=new Float32Array(g));for(let E=0,S=p;E!==y;++E,S+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}function uS(){return Ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b0}u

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
	`)}function dS(){return Ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:y0}},`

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
	`)}function hS(){return Ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${aS}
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
	`)}function pS(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Qo||p===el)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new ul(m.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,m=p===Qo||p===el,y=p===xs||p===Gs;if(m||y){let f=t.get(h),g=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Ta(n)),f=m?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let M=h.image;return m&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new Ta(n)),f=m?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,p){return p===Qo?h.mapping=xs:p===el&&(h.mapping=Gs),h}function l(h){let p=0,m=6;for(let y=0;y<m;y++)h[y]!==void 0&&p++;return p===m}function c(h){let p=h.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function fS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ai("WebGLRenderer: "+i+" extension not supported."),s}}}function mS(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let f in m.attributes)e.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let f in y)e.update(y[f],n.ARRAY_BUFFER)}function d(m){let y=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let M=y!==null?y.count:f.count-1,E=f.count>=65535?ca:la,S=new E(Math.ceil(M/3)*6,1),x=S.array;if(y!==null){let _=y.array;g=y.version;for(let w=0,$=0;w<M;w+=3){let R=_[w+0],L=_[w+1],O=_[w+2];x[$++]=R,x[$++]=L,x[$++]=L,x[$++]=O,x[$++]=O,x[$++]=R}}else{g=f.version;for(let _=0,w=0;_<M;_+=3){let $=_+0,R=_+1,L=_+2;x[w++]=$,x[w++]=R,x[w++]=R,x[w++]=L,x[w++]=L,x[w++]=$}}S.version=g;let v=r.get(m);v&&e.remove(v),r.set(m,S)}function h(m){let y=r.get(m);if(y){let f=m.index;f!==null&&y.version<f.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function gS(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,d*a,p),t.update(h,i,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,p);let y=0;for(let f=0;f<p;f++)y+=h[f];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function vS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _S(n,e,t){let i=new WeakMap,s=new Xt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let $=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",$)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;p===!0&&(E=1),m===!0&&(E=2),y===!0&&(E=3);let S=o.attributes.position.count*E,x=1;S>e.maxTextureSize&&(x=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let v=new Float32Array(S*x*4*d),_=new vo(v,S,x,d);_.type=si,_.needsUpdate=!0;let w=E*4;for(let R=0;R<d;R++){let L=f[R],O=g[R],P=M[R],z=S*x*4*R;for(let C=0;C<L.count;C++){let U=C*w;p===!0&&(s.fromBufferAttribute(L,C),v[z+U+0]=s.x,v[z+U+1]=s.y,v[z+U+2]=s.z,v[z+U+3]=0),m===!0&&(s.fromBufferAttribute(O,C),v[z+U+4]=s.x,v[z+U+5]=s.y,v[z+U+6]=s.z,v[z+U+7]=0),y===!0&&(s.fromBufferAttribute(P,C),v[z+U+8]=s.x,v[z+U+9]=s.y,v[z+U+10]=s.z,v[z+U+11]=P.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new ne(S,x)},i.set(o,h),o.addEventListener("dispose",$)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function xS(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function yS(n,e,t,i,s,r){let a=new hn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Pt;u.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new lt([0,2,0,0,2,0],2));let d=new xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new bt(u,d),p=new pr(-1,1,1,-1,0,1),m=null,y=null,f=!1,g,M=null,E=[],S=!1,x=performance.now();this.setSize=function(v,_){a.setSize(v,_),o!==null&&o.setSize(v,_),l!==null&&l.setSize(v,_);for(let w=0;w<E.length;w++){let $=E[w];$.setSize&&$.setSize(v,_)}},this.setEffects=function(v){E=v,S=E.length>0&&E[0].isRenderPass===!0;let _=a.width,w=a.height;E.length>0&&o===null&&(o=new hn(_,w,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(_,w,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let $=s===!0&&E.some(R=>R.needsDepthTexture===!0);$!==(a.depthTexture!==null)&&($===!0&&c===null&&(c=new ms(_,w),r===!0&&(c.format=ns,c.type=vr)),a.dispose(),a.depthTexture=$?c:null,a.resolveDepthBuffer=$,a.storeMultisampledDepthBuffer=$);for(let R=0;R<E.length;R++){let L=E[R];L.setSize&&L.setSize(_,w),$&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(v,_){if(f||v.toneMapping===ts&&E.length===0)return!1;if(M=_,_!==null){let w=_.width,$=_.height;(a.width!==w||a.height!==$)&&this.setSize(w,$)}return S===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=ts,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=g,f=!0;let _=performance.now(),w=(_-x)/1e3;x=_;let $=a,R=o;for(let L=0;L<E.length;L++){let O=E[L];O.enabled!==!1&&(O.render(v,R,$,w),O.needsSwap!==!1&&($=R,R=R===o?l:o))}if(m!==v.outputColorSpace||y!==v.toneMapping){m=v.outputColorSpace,y=v.toneMapping,d.defines={},xt.getTransfer(m)===Lt&&(d.defines.SRGB_TRANSFER="");let L=bS[y];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=$.texture,v.setRenderTarget(M),v.render(h,p),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}function Ra(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=t0[s];if(r===void 0&&(r=new Float32Array(s),t0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function In(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $n(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sd(n,e){let t=n0[e];t===void 0&&(t=new Int32Array(e),n0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function MS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function SS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2fv(this.addr,e),$n(t,e)}}function wS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;n.uniform3fv(this.addr,e),$n(t,e)}}function ES(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4fv(this.addr,e),$n(t,e)}}function TS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$n(t,e)}else{if(In(t,i))return;r0.set(i),n.uniformMatrix2fv(this.addr,!1,r0),$n(t,i)}}function AS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$n(t,e)}else{if(In(t,i))return;s0.set(i),n.uniformMatrix3fv(this.addr,!1,s0),$n(t,i)}}function CS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$n(t,e)}else{if(In(t,i))return;i0.set(i),n.uniformMatrix4fv(this.addr,!1,i0),$n(t,i)}}function RS(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function IS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2iv(this.addr,e),$n(t,e)}}function $S(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3iv(this.addr,e),$n(t,e)}}function PS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4iv(this.addr,e),$n(t,e)}}function LS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function DS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2uiv(this.addr,e),$n(t,e)}}function NS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3uiv(this.addr,e),$n(t,e)}}function US(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4uiv(this.addr,e),$n(t,e)}}function rd(n){return n.version===0&&(n.compareFunction=Kh,n.needsUpdate=!0),n}function FS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=rd(S0):r=M0,t.setTexture2D(e||r,s)}function OS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||T0,s)}function BS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=rd(w0):r=A0,t.setTextureCube(e||r,s)}function kS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||E0,s)}function zS(n){switch(n){case 5126:return MS;case 35664:return SS;case 35665:return wS;case 35666:return ES;case 35674:return TS;case 35675:return AS;case 35676:return CS;case 5124:case 35670:return RS;case 35667:case 35671:return IS;case 35668:case 35672:return $S;case 35669:case 35673:return PS;case 5125:return LS;case 36294:return DS;case 36295:return NS;case 36296:return US;case 35678:case 36198:case 36298:case 36306:case 35682:return FS;case 35679:case 36299:case 36307:return OS;case 35680:case 36300:case 36308:case 36293:return BS;case 36289:case 36303:case 36311:case 36292:return kS}}function HS(n,e){n.uniform1fv(this.addr,e)}function VS(n,e){let t=Ra(e,this.size,2);n.uniform2fv(this.addr,t)}function GS(n,e){let t=Ra(e,this.size,3);n.uniform3fv(this.addr,t)}function WS(n,e){let t=Ra(e,this.size,4);n.uniform4fv(this.addr,t)}function qS(n,e){let t=Ra(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function XS(n,e){let t=Ra(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jS(n,e){let t=Ra(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function YS(n,e){n.uniform1iv(this.addr,e)}function JS(n,e){n.uniform2iv(this.addr,e)}function ZS(n,e){n.uniform3iv(this.addr,e)}function KS(n,e){n.uniform4iv(this.addr,e)}function QS(n,e){n.uniform1uiv(this.addr,e)}function e1(n,e){n.uniform2uiv(this.addr,e)}function t1(n,e){n.uniform3uiv(this.addr,e)}function n1(n,e){n.uniform4uiv(this.addr,e)}function i1(n,e,t){let i=this.cache,s=e.length,r=sd(t,s);In(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=rd(S0):a=M0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function s1(n,e,t){let i=this.cache,s=e.length,r=sd(t,s);In(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||T0,r[a])}function r1(n,e,t){let i=this.cache,s=e.length,r=sd(t,s);In(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=rd(w0):a=A0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function a1(n,e,t){let i=this.cache,s=e.length,r=sd(t,s);In(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||E0,r[a])}function o1(n){switch(n){case 5126:return HS;case 35664:return VS;case 35665:return GS;case 35666:return WS;case 35674:return qS;case 35675:return XS;case 35676:return jS;case 5124:case 35670:return YS;case 35667:case 35671:return JS;case 35668:case 35672:return ZS;case 35669:case 35673:return KS;case 5125:return QS;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return a1}}function a0(n,e){n.seq.push(e),n.map[e.id]=e}function l1(n,e,t){let i=n.name,s=i.length;for(mp.lastIndex=0;;){let r=mp.exec(i),a=mp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){a0(t,c===void 0?new _p(o,n,e):new xp(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new bp(o),a0(t,d)),t=d}}}function o0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function d1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function h1(n){xt._getMatrix(l0,xt.workingColorSpace,n);let e=`mat3( ${l0.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case fo:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function c0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+d1(n.getShaderSource(e),o)}else return r}function p1(n,e){let t=h1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function m1(n,e){let t=f1[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function g1(){xt.getLuminanceCoefficients(td);let n=td.x.toFixed(4),e=td.y.toFixed(4),t=td.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}function _1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function x1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function cl(n){return n!==""}function u0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function d0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function yp(n){return n.replace(b1,y1)}function y1(n,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yp(t)}function h0(n){return n.replace(M1,S1)}function S1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function p0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function E1(n){return w1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function A1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":T1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function R1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":C1[n.combine]||"ENVMAP_BLENDING_NONE"}function I1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=E1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=A1(t),d=R1(t),h=v1(t),p=_1(r),m=s.createProgram(),y,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(cl).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(cl).join(`
`),f.length>0&&(f+=`
`)):(y=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),f=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?mt.tonemapping_pars_fragment:"",t.toneMapping!==ts?m1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,p1("linearToOutputTexel",t.outputColorSpace),g1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cl).join(`
`)),a=yp(a),a=u0(a,t),a=d0(a,t),o=yp(o),o=u0(o,t),o=d0(o,t),a=h0(a),o=h0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===ep?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ep?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=g+y+a,E=g+f+o,S=o0(s,s.VERTEX_SHADER,M),x=o0(s,s.FRAGMENT_SHADER,E);s.attachShader(m,S),s.attachShader(m,x),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(x)||"",z=L.trim(),C=O.trim(),U=P.trim(),F=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,x);else{let H=c0(s,S,"vertex"),G=c0(s,x,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+H+`
`+G)}else z!==""?it("WebGLProgram: Program Info Log:",z):(C===""||U==="")&&(V=!1);V&&(R.diagnostics={runnable:F,programLog:z,vertexShader:{log:C,prefix:y},fragmentShader:{log:U,prefix:f}})}s.deleteShader(S),s.deleteShader(x),_=new Ea(s,m),w=x1(s,m)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let $=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=s.getProgramParameter(m,c1)),$},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=x,this}function P1(n){return n===Ws||n===rl||n===al}function L1(n,e,t,i,s,r){let a=new ra,o=new Mp,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,$,R,L,O){let P=R.fog,z=L.geometry,C=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||C,U),V=h[_.type],H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&it("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,se=G!==void 0?G.length:0,le=0;z.morphAttributes.position!==void 0&&(le=1),z.morphAttributes.normal!==void 0&&(le=2),z.morphAttributes.color!==void 0&&(le=3);let _e,j,oe,be;if(V){let Ue=ss[V];_e=Ue.vertexShader,j=Ue.fragmentShader}else{_e=_.vertexShader,j=_.fragmentShader;let Ue=o.getVertexShaderStage(_),pt=o.getFragmentShaderStage(_);o.update(_,Ue,pt),oe=Ue.id,be=pt.id}let ze=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),xe=L.isInstancedMesh===!0,Je=L.isBatchedMesh===!0,ye=!!_.map,Qe=!!_.matcap,at=!!F,K=at&&F.isPMREMTexture===!0,J=!!_.aoMap,te=!!_.lightMap,De=!!_.bumpMap&&_.wireframe===!1,pe=!!_.normalMap,Ze=!!_.displacementMap,We=!!_.emissiveMap,ut=!!_.metalnessMap,gt=!!_.roughnessMap,Et=_.anisotropy>0,k=_.clearcoat>0,mn=_.diffuseRoughness>0,vt=_.dispersion>0,zt=_.retroreflectivity>0,Me=_.iridescence>0,rn=_.sheen>0,nt=_.transmission>0,ot=Et&&!!_.anisotropyMap,I=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,W=k&&!!_.clearcoatRoughnessMap,ue=mn&&!!_.diffuseRoughnessMap,ie=Me&&!!_.iridescenceMap,Se=Me&&!!_.iridescenceThicknessMap,Re=rn&&!!_.sheenColorMap,Q=rn&&!!_.sheenRoughnessMap,ee=!!_.specularMap,Ee=!!_.specularColorMap,He=!!_.specularIntensityMap,N=nt&&!!_.transmissionMap,Z=nt&&!!_.thicknessMap,de=!!_.gradientMap,ge=!!_.alphaMap,Pe=_.alphaTest>0,Ne=!!_.alphaHash,st=!!_.extensions,he=ts;_.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(he=n.toneMapping);let dt=K?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,je={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:_e,fragmentShader:j,defines:_.defines,customVertexShaderID:oe,customFragmentShaderID:be,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Je,batchingColor:Je&&L._colorsTexture!==null,instancing:xe,instancingColor:xe&&L.instanceColor!==null,instancingMorph:xe&&L.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ye,matcap:Qe,envMap:at,envMapMode:at&&F.mapping,envMapPMREM:K,envMapMaxLod:K?dt.length-1:null,envMapSize:K?dt[0].width:null,aoMap:J,lightMap:te,bumpMap:De,normalMap:pe,displacementMap:Ze,emissiveMap:We,normalMapObjectSpace:pe&&_.normalMapType===Pg,normalMapTangentSpace:pe&&_.normalMapType===Zu,packedNormalMap:pe&&_.normalMapType===Zu&&P1(_.normalMap.format),metalnessMap:ut,roughnessMap:gt,anisotropy:Et,anisotropyMap:ot,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:mn,diffuseRoughnessMap:ue,dispersion:vt,retroreflection:zt,iridescence:Me,iridescenceMap:ie,iridescenceThicknessMap:Se,sheen:rn,sheenColorMap:Re,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:Ee,specularIntensityMap:He,transmission:nt,transmissionMap:N,thicknessMap:Z,gradientMap:de,opaque:_.transparent===!1&&_.blending===Sa&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:Pe,alphaHash:Ne,combine:_.combine,mapUv:ye&&p(_.map.channel),aoMapUv:J&&p(_.aoMap.channel),lightMapUv:te&&p(_.lightMap.channel),bumpMapUv:De&&p(_.bumpMap.channel),normalMapUv:pe&&p(_.normalMap.channel),displacementMapUv:Ze&&p(_.displacementMap.channel),emissiveMapUv:We&&p(_.emissiveMap.channel),metalnessMapUv:ut&&p(_.metalnessMap.channel),roughnessMapUv:gt&&p(_.roughnessMap.channel),anisotropyMapUv:ot&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(_.sheenRoughnessMap.channel),specularMapUv:ee&&p(_.specularMap.channel),specularColorMapUv:Ee&&p(_.specularColorMap.channel),specularIntensityMapUv:He&&p(_.specularIntensityMap.channel),transmissionMapUv:N&&p(_.transmissionMap.channel),thicknessMapUv:Z&&p(_.thicknessMap.channel),alphaMapUv:ge&&p(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pe||Et),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(ye||ge),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:le,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&$.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:ye&&_.map.isVideoTexture===!0&&xt.getTransfer(_.map.colorSpace)===Lt,decodeVideoTextureEmissive:We&&_.emissiveMap.isVideoTexture===!0&&xt.getTransfer(_.emissiveMap.colorSpace)===Lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Cn,flipSided:_.side===kn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function y(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let $ in _.defines)w.push($),w.push(_.defines[$]);return _.isRawShaderMaterial===!1&&(f(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function f(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let w=h[_.type],$;if(w){let R=ss[w];$=Ms.clone(R.uniforms)}else $=_.uniforms;return $}function E(_,w){let $=u.get(w);return $!==void 0?++$.usedTimes:($=new I1(n,w,_,s),c.push($),u.set(w,$)),$}function S(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function x(_){o.remove(_)}function v(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:S,releaseShaderCache:x,programs:c,dispose:v}}function D1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function N1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function f0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function m0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,m,y,f,g){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:p,material:m,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:f,group:g},n[e]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=m,M.materialVariant=a(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=f,M.group=g),e++,M}function l(h,p,m,y,f,g,M){M.reversedDepth===!0&&(f=-f);let E=o(h,p,m,y,f,g);m.transmission>0?i.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(h,p,m,y,f,g){let M=o(h,p,m,y,f,g);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,p){t.length>1&&t.sort(h||N1),i.length>1&&i.sort(p||f0),s.length>1&&s.sort(p||f0)}function d(){for(let h=e,p=n.length;h<p;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function U1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new m0,n.set(i,[a])):s>=r.length?(a=new m0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function F1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new ke};break;case"SpotLight":t={position:new D,direction:new D,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function O1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function k1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function z1(n){let e=new F1,t=O1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new At,a=new At;function o(c){let u=0,d=0,h=0,p=0,m=0,y=0,f=0,g=0,M=0,E=0,S=0,x=0,v=0,_=0,w=0,$=0;c.sort(k1);for(let L=0,O=c.length;L<O;L++){let P=c[L],z=P.color,C=P.intensity,U=P.distance,F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ws?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=z.r*C,d+=z.g*C,h+=z.b*C;else if(P.isSunLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,G=t.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=G,i.sunShadowMap[m]=F;let se=H.getViewportCount();for(let le=0;le<se;le++)i.sunShadowMatrix[y+le]=H.getMatrix(le),i.sunShadowCascade[y+le]=H._cascadeData[le];y+=se,m++}i.sun[p]=V,p++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,G=t.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=P.shadow.matrix,x++}i.directional[f]=V,f++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(z).multiplyScalar(C),V.distance=U,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[M]=V;let H=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,H.updateMatrices(P),P.castShadow&&$++),i.spotLightMatrix[M]=H.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,i.spotShadow[M]=G,i.spotShadowMap[M]=F,_++}M++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(z).multiplyScalar(C),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=V,E++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let H=P.shadow,G=t.get(P);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=V,g++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(C),V.groundColor.copy(P.groundColor).multiplyScalar(C),i.hemi[S]=V,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let R=i.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==g||R.spotLength!==M||R.rectAreaLength!==E||R.hemiLength!==S||R.numSunShadows!==m||R.numDirectionalShadows!==x||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=f,i.spot.length=M,i.rectArea.length=E,i.point.length=g,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.directionalShadowMatrix.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-$,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=$,R.sunLength=p,R.directionalLength=f,R.pointLength=g,R.spotLength=M,R.rectAreaLength=E,R.hemiLength=S,R.numSunShadows=m,R.numDirectionalShadows=x,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=w,i.version=B1++)}function l(c,u){let d=0,h=0,p=0,m=0,y=0,f=0,g=u.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let S=c[M];if(S.isSunLight){let x=i.sun[d];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(S.isSpotLight){let x=i.spot[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let x=i.rectArea[y];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let x=i.hemi[f];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:i}}function g0(n){let e=new z1(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function H1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new g0(n),e.set(s,[o])):r>=a.length?(o=new g0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function X1(n,e,t){let i=new Ns,s=new ne,r=new ne,a=new Xt,o=new Kc,l=new Qc,c={},u=t.maxTextureSize,d={[Vs]:kn,[kn]:Vs,[Cn]:Cn},h=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:V1,fragmentShader:G1}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new Pt;m.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new bt(m,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let g=this.type;this.render=function(v,_,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||v.length===0)return;this.type===hu&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let $=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(gs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=g!==this.type;P&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(C=>C.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,C=v.length;z<C;z++){let U=v[z],F=U.shadow;if(F===void 0){it("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();s.multiply(V),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,F.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ma){if(U.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new hn(s.x,s.y,{format:Ws,type:Rn,minFilter:ni,magFilter:ni,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new ms(s.x,s.y,si),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=Yi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=nn,F.map.depthTexture.magFilter=nn}else U.isPointLight?(F.map=new ul(s.x),F.map.depthTexture=new Eo(s.x,Oi)):(F.map=new hn(s.x,s.y),F.map.depthTexture=new ms(s.x,s.y,Oi)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=Yi,this.type===fr?(F.map.depthTexture.compareFunction=H?Zh:Jh,F.map.depthTexture.minFilter=ni,F.map.depthTexture.magFilter=ni):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=nn,F.map.depthTexture.magFilter=nn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let G=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,w);let se=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:w.layers;for(let le=0;le<G;le++){let _e=F.getCamera(le);if(U.isPointLight){let j=F.camera,oe=F.matrix,be=U.distance||j.far;be!==j.far&&(j.far=be,j.updateProjectionMatrix()),ll.setFromMatrixPosition(U.matrixWorld),j.position.copy(ll),gp.copy(j.position),gp.add(W1[le]),j.up.copy(q1[le]),j.lookAt(gp),j.updateMatrixWorld(),oe.makeTranslation(-ll.x,-ll.y,-ll.z),v0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix(v0,j.coordinateSystem,j.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,le),n.clear();else{le===0&&(n.setRenderTarget(F.map),n.clear());let j=F.getViewport(le);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),O.viewport(a)}i=F.getFrustum(le),S(_,w,_e,U,se,this.type)}F.isPointLightShadow!==!0&&this.type===Ma&&M(F,w),F.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget($,R,L)};function M(v,_){let w=e.update(y);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new hn(s.x,s.y,{format:Ws,type:Rn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),h.uniforms.shadow_pass.value=v.map.depthTexture,h.uniforms.resolution.value.set(v.map.width,v.map.height),h.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(_,null,w,h,y,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(_,null,w,p,y,null)}function E(v,_,w,$){let R=null,L=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)R=L;else if(R=w.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,P=_.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let C=z[P];C===void 0&&(C=R.clone(),z[P]=C,_.addEventListener("dispose",x)),R=C}if(R.visible=_.visible,R.wireframe=_.wireframe,$===Ma?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=w}return R}function S(v,_,w,$,R,L){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&L===Ma)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let z=e.update(v),C=v.material;if(Array.isArray(C)){let U=z.groups;for(let F=0,V=U.length;F<V;F++){let H=U[F],G=C[H.materialIndex];if(G&&G.visible){let se=E(v,G,$,L);v.onBeforeShadow(n,v,_,w,z,se,H),n.renderBufferDirect(w,null,z,se,v,H),v.onAfterShadow(n,v,_,w,z,se,H)}}}else if(C.visible){let U=E(v,C,$,L);v.onBeforeShadow(n,v,_,w,z,U,null),n.renderBufferDirect(w,null,z,U,v,null),v.onAfterShadow(n,v,_,w,z,U,null)}}let P=v.children;for(let z=0,C=P.length;z<C;z++)S(P[z],_,w,$,R,L)}function x(v){v.target.removeEventListener("dispose",x);for(let w in c){let $=c[w],R=v.target.uuid;R in $&&($[R].dispose(),delete $[R])}}}function j1(n,e){function t(){let N=!1,Z=new Xt,de=null,ge=new Xt(0,0,0,0);return{setMask:function(Pe){de!==Pe&&!N&&(n.colorMask(Pe,Pe,Pe,Pe),de=Pe)},setLocked:function(Pe){N=Pe},setClear:function(Pe,Ne,st,he,dt){dt===!0&&(Pe*=he,Ne*=he,st*=he),Z.set(Pe,Ne,st,he),ge.equals(Z)===!1&&(n.clearColor(Pe,Ne,st,he),ge.copy(Z))},reset:function(){N=!1,de=null,ge.set(-1,0,0,0)}}}function i(){let N=!1,Z=!1,de=null,ge=null,Pe=null;return{setReversed:function(Ne){if(Z!==Ne){let st=e.get("EXT_clip_control");Ne?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),Z=Ne;let he=Pe;Pe=null,this.setClear(he)}},getReversed:function(){return Z},setTest:function(Ne){Ne?ve(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(Ne){de!==Ne&&!N&&(n.depthMask(Ne),de=Ne)},setFunc:function(Ne){if(Z&&(Ne=Hg[Ne]),ge!==Ne){switch(Ne){case $c:n.depthFunc(n.NEVER);break;case Pc:n.depthFunc(n.ALWAYS);break;case Lc:n.depthFunc(n.LESS);break;case ea:n.depthFunc(n.LEQUAL);break;case Dc:n.depthFunc(n.EQUAL);break;case Nc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Ne}},setLocked:function(Ne){N=Ne},setClear:function(Ne){Pe!==Ne&&(Pe=Ne,Z&&(Ne=1-Ne),n.clearDepth(Ne))},reset:function(){N=!1,de=null,ge=null,Pe=null,Z=!1}}}function s(){let N=!1,Z=null,de=null,ge=null,Pe=null,Ne=null,st=null,he=null,dt=null;return{setTest:function(je){N||(je?ve(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(je){Z!==je&&!N&&(n.stencilMask(je),Z=je)},setFunc:function(je,Ue,pt){(de!==je||ge!==Ue||Pe!==pt)&&(n.stencilFunc(je,Ue,pt),de=je,ge=Ue,Pe=pt)},setOp:function(je,Ue,pt){(Ne!==je||st!==Ue||he!==pt)&&(n.stencilOp(je,Ue,pt),Ne=je,st=Ue,he=pt)},setLocked:function(je){N=je},setClear:function(je){dt!==je&&(n.clearStencil(je),dt=je)},reset:function(){N=!1,Z=null,de=null,ge=null,Pe=null,Ne=null,st=null,he=null,dt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},p=new WeakMap,m=[],y=null,f=!1,g=null,M=null,E=null,S=null,x=null,v=null,_=null,w=new ke(0,0,0),$=0,R=!1,L=null,O=null,P=null,z=null,C=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=V>=2);let G=null,se={},le=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),j=new Xt().fromArray(le),oe=new Xt().fromArray(_e);function be(N,Z,de,ge){let Pe=new Uint8Array(4),Ne=n.createTexture();n.bindTexture(N,Ne),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<de;st++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(Z+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return Ne}let ze={};ze[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(ea),pe(!1),Ze(Uh),ve(n.CULL_FACE),te(gs);function ve(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function xe(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Je(N,Z){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Z&&h[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),h[n.DRAW_FRAMEBUFFER]=Z,h[n.READ_FRAMEBUFFER]=Z,!0):h[N]===Z?!1:(n.bindFramebuffer(N,Z),h[N]=Z,!0)}function ye(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function Qe(N,Z){let de=m,ge=!1;if(N){de=p.get(Z),de===void 0&&(de=[],p.set(Z,de));let Pe=N.textures;if(de.length!==Pe.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Ne=0,st=Pe.length;Ne<st;Ne++)de[Ne]=n.COLOR_ATTACHMENT0+Ne;de.length=Pe.length,ge=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,ge=!0);ge&&n.drawBuffers(de)}function at(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let K={[mr]:n.FUNC_ADD,[dg]:n.FUNC_SUBTRACT,[hg]:n.FUNC_REVERSE_SUBTRACT};K[pg]=n.MIN,K[fg]=n.MAX;let J={[mg]:n.ZERO,[gg]:n.ONE,[vg]:n.SRC_COLOR,[Bh]:n.SRC_ALPHA,[Sg]:n.SRC_ALPHA_SATURATE,[yg]:n.DST_COLOR,[xg]:n.DST_ALPHA,[_g]:n.ONE_MINUS_SRC_COLOR,[kh]:n.ONE_MINUS_SRC_ALPHA,[Mg]:n.ONE_MINUS_DST_COLOR,[bg]:n.ONE_MINUS_DST_ALPHA,[wg]:n.CONSTANT_COLOR,[Eg]:n.ONE_MINUS_CONSTANT_COLOR,[Tg]:n.CONSTANT_ALPHA,[Ag]:n.ONE_MINUS_CONSTANT_ALPHA};function te(N,Z,de,ge,Pe,Ne,st,he,dt,je){if(N===gs){f===!0&&(xe(n.BLEND),f=!1);return}if(f===!1&&(ve(n.BLEND),f=!0),N!==ug){if(N!==g||je!==R){if((M!==mr||x!==mr)&&(n.blendEquation(n.FUNC_ADD),M=mr,x=mr),je)switch(N){case Sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vs:n.blendFunc(n.ONE,n.ONE);break;case Fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",N);break}else switch(N){case Sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",N);break}E=null,S=null,v=null,_=null,w.set(0,0,0),$=0,g=N,R=je}return}Pe=Pe||Z,Ne=Ne||de,st=st||ge,(Z!==M||Pe!==x)&&(n.blendEquationSeparate(K[Z],K[Pe]),M=Z,x=Pe),(de!==E||ge!==S||Ne!==v||st!==_)&&(n.blendFuncSeparate(J[de],J[ge],J[Ne],J[st]),E=de,S=ge,v=Ne,_=st),(he.equals(w)===!1||dt!==$)&&(n.blendColor(he.r,he.g,he.b,dt),w.copy(he),$=dt),g=N,R=!1}function De(N,Z){N.side===Cn?xe(n.CULL_FACE):ve(n.CULL_FACE);let de=N.side===kn;Z&&(de=!de),pe(de),N.blending===Sa&&N.transparent===!1?te(gs):te(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ge=N.stencilWrite;o.setTest(ge),ge&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function Ze(N){N!==lg?(ve(n.CULL_FACE),N!==O&&(N===Uh?n.cullFace(n.BACK):N===cg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),O=N}function We(N){N!==P&&(F&&n.lineWidth(N),P=N)}function ut(N,Z,de){N?(ve(n.POLYGON_OFFSET_FILL),(z!==Z||C!==de)&&(z=Z,C=de,a.getReversed()&&(Z=-Z,de=-de),n.polygonOffset(Z,de))):xe(n.POLYGON_OFFSET_FILL)}function gt(N){N?ve(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function Et(N){N===void 0&&(N=n.TEXTURE0+U-1),G!==N&&(n.activeTexture(N),G=N)}function k(N,Z,de){de===void 0&&(G===null?de=n.TEXTURE0+U-1:de=G);let ge=se[de];ge===void 0&&(ge={type:void 0,texture:void 0},se[de]=ge),(ge.type!==N||ge.texture!==Z)&&(G!==de&&(n.activeTexture(de),G=de),n.bindTexture(N,Z||ze[N]),ge.type=N,ge.texture=Z)}function mn(){let N=se[G];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function vt(){try{n.compressedTexImage2D(...arguments)}catch(N){tt("WebGLState:",N)}}function zt(){try{n.compressedTexImage3D(...arguments)}catch(N){tt("WebGLState:",N)}}function Me(){try{n.texSubImage2D(...arguments)}catch(N){tt("WebGLState:",N)}}function rn(){try{n.texSubImage3D(...arguments)}catch(N){tt("WebGLState:",N)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){tt("WebGLState:",N)}}function ot(){try{n.compressedTexSubImage3D(...arguments)}catch(N){tt("WebGLState:",N)}}function I(){try{n.texStorage2D(...arguments)}catch(N){tt("WebGLState:",N)}}function T(){try{n.texStorage3D(...arguments)}catch(N){tt("WebGLState:",N)}}function W(){try{n.texImage2D(...arguments)}catch(N){tt("WebGLState:",N)}}function ue(){try{n.texImage3D(...arguments)}catch(N){tt("WebGLState:",N)}}function ie(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function Se(N,Z){d[N]!==Z&&(n.pixelStorei(N,Z),d[N]=Z)}function Re(N){j.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function Q(N){oe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),oe.copy(N))}function ee(N,Z){let de=c.get(Z);de===void 0&&(de=new WeakMap,c.set(Z,de));let ge=de.get(N);ge===void 0&&(ge=n.getUniformBlockIndex(Z,N.name),n.uniformBlockBinding(Z,ge,ge),de.set(N,ge))}function Ee(N,Z,de){let Pe=c.get(Z).get(N);l[Pe]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,Pe,de),l[Pe]=de)}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},G=null,se={},h={},l={},p=new WeakMap,m=[],y=null,f=!1,g=null,M=null,E=null,S=null,x=null,v=null,_=null,w=new ke(0,0,0),$=0,R=!1,L=null,O=null,P=null,z=null,C=null,j.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:xe,bindFramebuffer:Je,getBoundFramebuffer:ye,drawBuffers:Qe,useProgram:at,setBlending:te,setMaterial:De,setFlipSided:pe,setCullFace:Ze,setLineWidth:We,setPolygonOffset:ut,setScissorTest:gt,activeTexture:Et,bindTexture:k,unbindTexture:mn,compressedTexImage2D:vt,compressedTexImage3D:zt,texImage2D:W,texImage3D:ue,pixelStorei:Se,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:Ee,texStorage2D:I,texStorage3D:T,texSubImage2D:Me,texSubImage3D:rn,compressedTexSubImage2D:nt,compressedTexSubImage3D:ot,scissor:Re,viewport:Q,reset:He}}function Y1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,u=new WeakMap,d=new Set,h,p=new WeakMap,m=new Set,y=new FinalizationRegistry(I=>m.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return f?new OffscreenCanvas(I,T):mo("canvas")}function M(I,T,W){let ue=1,ie=ot(I);if((ie.width>W||ie.height>W)&&(ue=W/Math.max(ie.width,ie.height)),ue<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Se=Math.floor(ue*ie.width),Re=Math.floor(ue*ie.height);h===void 0&&(h=g(Se,Re));let Q=T?g(Se,Re):h;return Q.width=Se,Q.height=Re,Q.getContext("2d").drawImage(I,0,0,Se,Re),it("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Se+"x"+Re+")."),Q}else return"data"in I&&it("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function E(I){return I.type===si&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){n.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,T,W,ue,ie,Se=!1){if(I!==null){if(n[I]!==void 0)return n[I];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Re;ue&&(Re=e.get("EXT_texture_norm16"),Re||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8),W===n.UNSIGNED_SHORT&&Re&&(Q=Re.R16_EXT),W===n.SHORT&&Re&&(Q=Re.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),T===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8),W===n.UNSIGNED_SHORT&&Re&&(Q=Re.RG16_EXT),W===n.SHORT&&Re&&(Q=Re.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&Re&&(Q=Re.RGB16_EXT),W===n.SHORT&&Re&&(Q=Re.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),T===n.RGBA){let ee=Se?fo:xt.getTransfer(ie);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=ee===Lt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&Re&&(Q=Re.RGBA16_EXT),W===n.SHORT&&Re&&(Q=Re.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(I,T){let W;return I?T===null||T===Oi||T===vr?W=n.DEPTH24_STENCIL8:T===si?W=n.DEPTH32F_STENCIL8:T===wa&&(W=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===vr?W=n.DEPTH_COMPONENT24:T===si?W=n.DEPTH_COMPONENT32F:T===wa&&(W=n.DEPTH_COMPONENT16),W}function w(I,T){return E(I)===!0||I.isFramebufferTexture&&I.minFilter!==nn&&I.minFilter!==ni?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function $(I){let T=new WeakRef(I);i.get(I).__ref=T,m.add(T),y.register(I,T,T)}function R(I){let T=i.get(I).__ref;T!==void 0&&(m.delete(T),y.unregister(T))}function L(I){P(I.target)}function O(I){z(I.target)}function P(I){I.removeEventListener("dispose",L),R(I),U(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function z(I){I.removeEventListener("dispose",O),R(I),V(I)}function C(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):P(T))}m.clear(),d.clear()}function U(I){let T=i.get(I);if(T.__webglInit===void 0)return;let W=I.source,ue=p.get(W);if(ue){let ie=ue[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&F(I),Object.keys(ue).length===0&&p.delete(W)}i.remove(I)}function F(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let W=I.source,ue=p.get(W);delete ue[T.__cacheKey],a.memory.textures--}function V(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&P(W),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let Se=0;Se<T.__webglFramebuffer[ie].length;Se++)n.deleteFramebuffer(T.__webglFramebuffer[ie][Se]);else n.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[ie]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ue=I.textures;for(let ie=0,Se=ue.length;ie<Se;ie++){let Re=i.get(ue[ie]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),a.memory.textures--),i.remove(ue[ie])}i.remove(I)}let H=0;function G(){H=0}function se(){return H}function le(I){H=I}function _e(){let I=H;return I>=s.maxTextures&&it("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function j(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function oe(I,T){let W=i.get(I);if(I.isVideoTexture&&rn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let ue=I.image;if(ue===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{te(W,I,T);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function be(I,T){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){te(W,I,T);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function ze(I,T){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){te(W,I,T);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function ve(I,T){let W=i.get(I);if(I.version>0&&W.__version!==I.version){De(W,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}let xe={[rr]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[Oc]:n.MIRRORED_REPEAT},Je={[nn]:n.NEAREST,[pu]:n.NEAREST_MIPMAP_NEAREST,[Vh]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[Ig]:n.LINEAR_MIPMAP_NEAREST,[gr]:n.LINEAR_MIPMAP_LINEAR},ye={[Dg]:n.NEVER,[Kh]:n.ALWAYS,[Ng]:n.LESS,[Jh]:n.LEQUAL,[Ug]:n.EQUAL,[Zh]:n.GEQUAL,[Fg]:n.GREATER,[Og]:n.NOTEQUAL};function Qe(I,T){let W=T.magFilter,ue=T.minFilter;if(T.type===si&&T.format!==Yi&&T.format!==ns&&e.has("OES_texture_float_linear")===!1&&((W!==nn||ue!==nn&&ue!==pu)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=nn,ue=ue!==nn&&ue!==ni&&T.mipmaps.length>0?pu:nn),n.texParameteri(I,n.TEXTURE_WRAP_S,xe[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,xe[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,xe[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Je[W]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Je[ue]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==Vh&&T.minFilter!==gr||T.type===si&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function at(I,T){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L),$(T));let ue=T.source,ie=p.get(ue);ie===void 0&&(ie={},p.set(ue,ie));let Se=j(T);if(Se!==I.__cacheKey){ie[Se]===void 0&&(ie[Se]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ie[Se].usedTimes++;let Re=ie[I.__cacheKey];Re!==void 0&&(ie[I.__cacheKey].usedTimes--,Re.usedTimes===0&&F(T)),I.__cacheKey=Se,I.__webglTexture=ie[Se].texture}return W}function K(I,T,W){return Math.floor(Math.floor(I/W)/T)}function J(I,T,W,ue){let Se=I.updateRanges;if(Se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,ue,T.data);else{Se.sort((He,N)=>He.start-N.start);let Re=0;for(let He=1;He<Se.length;He++){let N=Se[Re],Z=Se[He],de=N.start+N.count,ge=K(Z.start,T.width,4),Pe=K(N.start,T.width,4);Z.start<=de+1&&ge===Pe&&K(Z.start+Z.count-1,T.width,4)===ge?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++Re,Se[Re]=Z)}Se.length=Re+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let He=0,N=Se.length;He<N;He++){let Z=Se[He],de=Math.floor(Z.start/4),ge=Math.ceil(Z.count/4),Pe=de%T.width,Ne=Math.floor(de/T.width),st=ge,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,Pe,Ne,st,he,W,ue,T.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function te(I,T,W){let ue=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=n.TEXTURE_3D);let ie=at(I,T),Se=T.source;t.bindTexture(ue,I.__webglTexture,n.TEXTURE0+W);let Re=i.get(Se);if(Se.version!==Re.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let he=xt.getPrimaries(xt.workingColorSpace),dt=T.colorSpace===bs?null:xt.getPrimaries(T.colorSpace),je=T.colorSpace===bs||he===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=M(T.image,!1,s.maxTextureSize);ee=nt(T,ee);let Ee=r.convert(T.format,T.colorSpace),He=r.convert(T.type),N=v(T.internalFormat,Ee,He,T.normalized,T.colorSpace,T.isVideoTexture);Qe(ue,T);let Z,de=T.mipmaps,ge=T.isVideoTexture!==!0,Pe=Re.__version===void 0||ie===!0,Ne=Se.dataReady,st=w(T,ee);if(T.isDepthTexture)N=_(T.format===ns,T.type),Pe&&(ge?t.texStorage2D(n.TEXTURE_2D,1,N,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,N,ee.width,ee.height,0,Ee,He,null));else if(T.isDataTexture)if(de.length>0){ge&&Pe&&t.texStorage2D(n.TEXTURE_2D,st,N,de[0].width,de[0].height);for(let he=0,dt=de.length;he<dt;he++)Z=de[he],ge?Ne&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Z.width,Z.height,Ee,He,Z.data):t.texImage2D(n.TEXTURE_2D,he,N,Z.width,Z.height,0,Ee,He,Z.data);T.generateMipmaps=!1}else ge?(Pe&&t.texStorage2D(n.TEXTURE_2D,st,N,ee.width,ee.height),Ne&&J(T,ee,Ee,He)):t.texImage2D(n.TEXTURE_2D,0,N,ee.width,ee.height,0,Ee,He,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,N,de[0].width,de[0].height,ee.depth);for(let he=0,dt=de.length;he<dt;he++)if(Z=de[he],T.format!==Bi)if(Ee!==null)if(ge){if(Ne)if(T.layerUpdates.size>0){let je=lp(Z.width,Z.height,T.format,T.type);for(let Ue of T.layerUpdates){let pt=Z.data.subarray(Ue*je/Z.data.BYTES_PER_ELEMENT,(Ue+1)*je/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ue,Z.width,Z.height,1,Ee,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Z.width,Z.height,ee.depth,Ee,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,N,Z.width,Z.height,ee.depth,0,Z.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Z.width,Z.height,ee.depth,Ee,He,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,N,Z.width,Z.height,ee.depth,0,Ee,He,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&Pe&&t.texStorage2D(n.TEXTURE_2D,st,N,de[0].width,de[0].height);for(let he=0,dt=de.length;he<dt;he++)Z=de[he],T.format!==Bi?Ee!==null?ge?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Z.width,Z.height,Ee,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,he,N,Z.width,Z.height,0,Z.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ne&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Z.width,Z.height,Ee,He,Z.data):t.texImage2D(n.TEXTURE_2D,he,N,Z.width,Z.height,0,Ee,He,Z.data)}else if(T.isDataArrayTexture)if(ge){if(Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,N,ee.width,ee.height,ee.depth),Ne)if(T.layerUpdates.size>0){let he=lp(ee.width,ee.height,T.format,T.type);for(let dt of T.layerUpdates){let je=ee.data.subarray(dt*he/ee.data.BYTES_PER_ELEMENT,(dt+1)*he/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,ee.width,ee.height,1,Ee,He,je)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,Ee,He,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,ee.width,ee.height,ee.depth,0,Ee,He,ee.data);else if(T.isData3DTexture)ge?(Pe&&t.texStorage3D(n.TEXTURE_3D,st,N,ee.width,ee.height,ee.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,Ee,He,ee.data)):t.texImage3D(n.TEXTURE_3D,0,N,ee.width,ee.height,ee.depth,0,Ee,He,ee.data);else if(T.isFramebufferTexture){if(Pe)if(ge)t.texStorage2D(n.TEXTURE_2D,st,N,ee.width,ee.height);else{let he=ee.width,dt=ee.height;for(let je=0;je<st;je++)t.texImage2D(n.TEXTURE_2D,je,N,he,dt,0,Ee,He,null),he>>=1,dt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let he=n.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==he){he.appendChild(ee),d.add(T),he.onpaint=pt=>{let gn=pt.changedElements;for(let $i of d)gn.includes($i.image)&&($i.needsUpdate=!0)},he.requestPaint();return}let dt;try{dt=he.getElementImageDefaultSize(ee)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;he.requestPaint();return}let je=Math.ceil(dt.width),Ue=Math.ceil(dt.height);if(je===0||Ue===0)return;(Pe||I.__width!==je||I.__height!==Ue)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,je,Ue,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=je,I.__height=Ue),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:je,height:Ue}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ge&&Pe){let he=ot(de[0]);t.texStorage2D(n.TEXTURE_2D,st,N,he.width,he.height)}for(let he=0,dt=de.length;he<dt;he++)Z=de[he],ge?Ne&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Ee,He,Z):t.texImage2D(n.TEXTURE_2D,he,N,Ee,He,Z);T.generateMipmaps=!1}else if(ge){if(Pe){let he=ot(ee);t.texStorage2D(n.TEXTURE_2D,st,N,he.width,he.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,He,ee)}else t.texImage2D(n.TEXTURE_2D,0,N,Ee,He,ee);E(T)&&T.mipmapsAutoUpdate===!0&&S(ue),Re.__version=Se.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function De(I,T,W){if(T.image.length!==6)return;let ue=at(I,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);let Se=i.get(ie);if(ie.version!==Se.__version||ue===!0){t.activeTexture(n.TEXTURE0+W);let Re=xt.getPrimaries(xt.workingColorSpace),Q=T.colorSpace===bs?null:xt.getPrimaries(T.colorSpace),ee=T.colorSpace===bs||Re===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,He=T.image[0]&&T.image[0].isDataTexture,N=[];for(let Ue=0;Ue<6;Ue++)!Ee&&!He?N[Ue]=M(T.image[Ue],!0,s.maxCubemapSize):N[Ue]=He?T.image[Ue].image:T.image[Ue],N[Ue]=nt(T,N[Ue]);let Z=N[0],de=r.convert(T.format,T.colorSpace),ge=r.convert(T.type),Pe=v(T.internalFormat,de,ge,T.normalized,T.colorSpace),Ne=T.isVideoTexture!==!0,st=Se.__version===void 0||ue===!0,he=ie.dataReady,dt=w(T,Z);Qe(n.TEXTURE_CUBE_MAP,T);let je;if(T.isDepthTexture){if(Pe=_(T.format===ns,T.type),st)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Pe,Z.width,Z.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Pe,Z.width,Z.height,0,de,ge,null)}else if(Ee){Ne&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Pe,Z.width,Z.height);for(let Ue=0;Ue<6;Ue++){je=N[Ue].mipmaps;for(let pt=0;pt<je.length;pt++){let gn=je[pt];T.format!==Bi?de!==null?Ne?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt,0,0,gn.width,gn.height,de,gn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt,Pe,gn.width,gn.height,0,gn.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt,0,0,gn.width,gn.height,de,ge,gn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt,Pe,gn.width,gn.height,0,de,ge,gn.data)}}}else{if(je=T.mipmaps,Ne&&st){je.length>0&&dt++;let Ue=ot(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Pe,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(He){Ne?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,N[Ue].width,N[Ue].height,de,ge,N[Ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Pe,N[Ue].width,N[Ue].height,0,de,ge,N[Ue].data);for(let pt=0;pt<je.length;pt++){let $i=je[pt].image[Ue].image;Ne?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt+1,0,0,$i.width,$i.height,de,ge,$i.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt+1,Pe,$i.width,$i.height,0,de,ge,$i.data)}}else{Ne?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,de,ge,N[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Pe,de,ge,N[Ue]);for(let pt=0;pt<je.length;pt++){let gn=je[pt];Ne?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt+1,0,0,de,ge,gn.image[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,pt+1,Pe,de,ge,gn.image[Ue])}}}E(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Se.__version=ie.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function pe(I,T,W,ue,ie,Se){let Re=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),ee=v(W.internalFormat,Re,Q,W.normalized,W.colorSpace),Ee=i.get(T),He=i.get(W);if(He.__renderTarget=T,!Ee.__hasExternalTextures){let N=Math.max(1,T.width>>Se),Z=Math.max(1,T.height>>Se);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Se,ee,N,Z,T.depth,0,Re,Q,null):t.texImage2D(ie,Se,ee,N,Z,0,Re,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ie,He.__webglTexture,0,zt(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,ie,He.__webglTexture,Se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(I,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let ue=T.depthTexture,ie=ue&&ue.isDepthTexture?ue.type:null,Se=_(T.stencilBuffer,ie),Re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(T),Se,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(T),Se,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Se,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,I)}else{let ue=T.textures;for(let ie=0;ie<ue.length;ie++){let Se=ue[ie],Re=r.convert(Se.format,Se.colorSpace),Q=r.convert(Se.type),ee=v(Se.internalFormat,Re,Q,Se.normalized,Se.colorSpace);Me(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(T),ee,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(T),ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ee,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(I,T,W){let ue=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(T.depthTexture);ie.__renderTarget=T;let Se=ue?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||Se.width!==T.width||Se.height!==T.height)&&(Se.width=T.width,Se.height=T.height,T.depthTexture.needsUpdate=!0),ue?ve(T.depthTexture,0):oe(T.depthTexture,0);let Re=ie.__webglTexture,Q=zt(T),ee=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,Ee=T.depthTexture.format===ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yi)Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ee,Re,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ee,Re,0);else if(T.depthTexture.format===ns)Me(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ee,Re,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ee,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(I){let T=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ue=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",ie)};ue.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=ue}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ue=0;ue<6;ue++)We(T.__webglFramebuffer[ue],I,ue);else I.texture.mipmaps.length>0?We(T.__webglFramebuffer[0],I,0):We(T.__webglFramebuffer,I,0);else if(W){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=n.createRenderbuffer(),Ze(T.__webglDepthbuffer[ue],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Se)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ze(T.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(I,T,W){let ue=i.get(I);T!==void 0&&pe(ue.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&ut(I)}function Et(I){let T=I.texture,W=i.get(I),ue=i.get(T);I.addEventListener("dispose",O),$(I);let ie=I.textures,Se=I.isWebGLCubeRenderTarget===!0,Re=ie.length>1;if(Re||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=T.version,a.memory.textures++),Se){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let ee=0;ee<T.mipmaps.length;ee++)W.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else W.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)W.__webglFramebuffer[Q]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Re)for(let Q=0,ee=ie.length;Q<ee;Q++){let Ee=i.get(ie[Q]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Me(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];W.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let Ee=r.convert(ee.format,ee.colorSpace),He=r.convert(ee.type),N=v(ee.internalFormat,Ee,He,ee.normalized,ee.colorSpace,I.isXRRenderTarget===!0),Z=zt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,N,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Se){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)pe(W.__webglFramebuffer[Q][ee],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else pe(W.__webglFramebuffer[Q],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);E(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let Q=0,ee=ie.length;Q<ee;Q++){let Ee=ie[Q],He=i.get(Ee),N=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,He.__webglTexture),Qe(N,Ee),pe(W.__webglFramebuffer,I,Ee,n.COLOR_ATTACHMENT0+Q,N,0),E(Ee)&&S(N)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,ue.__webglTexture),Qe(Q,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)pe(W.__webglFramebuffer[ee],I,T,n.COLOR_ATTACHMENT0,Q,ee);else pe(W.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,Q,0);E(T)?S(Q):T.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ut(I)}function k(I){let T=I.textures;for(let W=0,ue=T.length;W<ue;W++){let ie=T[W];if(E(ie)&&ie.mipmapsAutoUpdate===!0){let Se=x(I),Re=i.get(ie).__webglTexture;t.bindTexture(Se,Re),S(Se),t.unbindTexture()}}}let mn=[];function vt(I){if(I.samples>0){if(Me(I)===!1){let T=I.textures,W=I.width,ue=I.height,ie=n.COLOR_BUFFER_BIT,Se=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(I),Q=T.length>1;if(Q)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let He=i.get(T[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,He,0)}n.blitFramebuffer(0,0,W,ue,0,0,W,ue,ie,n.NEAREST),l===!0&&(mn.length=0,mn.push(n.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&mn.push(Se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);let He=i.get(T[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,He,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function zt(I){return Math.min(s.maxSamples,I.samples)}function Me(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function rn(I){let T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function nt(I,T){let W=I.colorSpace,ue=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==po&&W!==bs&&(xt.getTransfer(W)===Lt?(ue!==Bi||ie!==oi)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",W)),T}function ot(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=G,this.getTextureUnits=se,this.setTextureUnits=le,this.setTexture2D=oe,this.setTexture2DArray=be,this.setTexture3D=ze,this.setTextureCube=ve,this.rebindTextures=gt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Me,this.dispose=C}function J1(n,e){function t(i,s=bs){let r,a=xt.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===fu)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===Rn)return n.HALF_FLOAT;if(i===jh)return n.ALPHA;if(i===Yh)return n.RGB;if(i===Bi)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===vu)return n.RED;if(i===_u)return n.RED_INTEGER;if(i===Ws)return n.RG;if(i===xu)return n.RG_INTEGER;if(i===bu)return n.RGBA_INTEGER;if(i===tl||i===nl||i===il||i===sl)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yu||i===Mu||i===Su||i===wu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eu||i===Tu||i===Au||i===Cu||i===Ru||i===rl||i===Iu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Eu||i===Tu)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Au)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cu)return r.COMPRESSED_R11_EAC;if(i===Ru)return r.COMPRESSED_SIGNED_R11_EAC;if(i===rl)return r.COMPRESSED_RG11_EAC;if(i===Iu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$u||i===Pu||i===Lu||i===Du||i===Nu||i===Uu||i===Fu||i===Ou||i===Bu||i===ku||i===zu||i===Hu||i===Vu||i===Gu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$u)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Du)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ou)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ku)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gu)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wu||i===qu||i===Xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Wu)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ju||i===Yu||i===al||i===Ju)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ju)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ju)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function ew(n,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,rp(n)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,M,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),d(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),h(f,g),g.isMeshPhysicalMaterial&&p(f,g,S)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),y(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,M,E):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===kn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===kn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let M=e.get(g),E=M.envMap,S=M.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(C0),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,M,E){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*M,f.scale.value=E*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function h(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,M){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function y(f,g){let M=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tw(n,e,t,i){let s={},r={};function a(M,E){let S=E.program;i.uniformBlockBinding(M,S,s[M.id])}function o(M,E){let S=s[M.id];S===void 0&&(m(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",f));let x=E.program;i.updateUBOMapping(M,x);let v=e.render.frame;r[M.id]!==v&&(c(M),r[M.id]=v)}function l(M){let E=n.createBuffer(),S=M.__size,x=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,x),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],S=M.uniforms,x=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let v=0,_=S.length;v<_;v++){let w=S[v];if(Array.isArray(w))for(let $=0,R=w.length;$<R;$++)u(w[$],v,$,x);else u(w,v,0,x)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,E,S,x){if(h(M,E,S,x)===!0){let v=M.__offset,_=M.value;if(Array.isArray(_)){let w=0;for(let $=0;$<_.length;$++){let R=_[$],L=y(R,!0);d(R,M.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,M.__data)}}function d(M,E,S){typeof M=="number"||typeof M=="boolean"?E[S]=M:M.isMatrix3?(E[S]=M.elements[0],E[S+1]=M.elements[1],E[S+2]=M.elements[2],E[S+3]=0,E[S+4]=M.elements[3],E[S+5]=M.elements[4],E[S+6]=M.elements[5],E[S+7]=0,E[S+8]=M.elements[6],E[S+9]=M.elements[7],E[S+10]=M.elements[8],E[S+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-S),S):M.toArray(E,S)}function h(M,E,S,x){let v=M.value,_=E+"_"+S;if(Array.isArray(v)){x[_]===void 0&&(x[_]=[]);let w=x[_],$=!1;for(let R=0;R<v.length;R++)p(v[R],w,R)===!0&&($=!0);return $}return p(v,x,_)}function p(M,E,S){if(E[S]===void 0)return typeof M=="number"||typeof M=="boolean"?E[S]=M:ArrayBuffer.isView(M)?E[S]=M.slice():E[S]=M.clone(),!0;{let x=E[S];if(typeof M=="number"||typeof M=="boolean"){if(x!==M)return E[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(x.equals(M)===!1)return x.copy(M),!0}}return!1}function m(M){let E=M.uniforms,S=0,x=16;for(let _=0,w=E.length;_<w;_++){let $=Array.isArray(E[_])?E[_]:[E[_]];for(let R=0,L=$.length;R<L;R++){let O=$[R],P=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(E[_])||Array.isArray(O.value),C=S;for(let F=0,V=P.length;F<V;F++){let H=P[F],G=y(H,z),se=S%x,le=se%G.boundary,_e=se+le;S+=le,_e!==0&&x-_e<G.storage&&(S+=x-_e),F===0&&(C=S),S+=G.storage}let U=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new U((S-C)/Float32Array.BYTES_PER_ELEMENT),O.__offset=C}}let v=S%x;return v>0&&(S+=x-v),M.__size=S,M.__cache={},this}function y(M,E){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):it("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(M){let E=M.target;E.removeEventListener("dispose",f),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}function iw(){return is===null&&(is=new Mo(nw,16,16,Ws,Rn),is.name="DFG_LUT",is.minFilter=ni,is.magFilter=ni,is.wrapS=Xi,is.wrapT=Xi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var vb,_b,xb,bb,yb,Mb,Sb,wb,Eb,Tb,Ab,Cb,Rb,Ib,$b,Pb,Lb,Db,Nb,Ub,Fb,Ob,Bb,kb,zb,Hb,Vb,Gb,Wb,qb,Xb,jb,Yb,Jb,Zb,Kb,Qb,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,uy,dy,hy,py,fy,my,gy,vy,_y,xy,by,yy,My,Sy,wy,Ey,Ty,Ay,Cy,Ry,Iy,$y,Py,Ly,Dy,Ny,Uy,Fy,Oy,By,ky,zy,Hy,Vy,Gy,Wy,qy,Xy,jy,Yy,Jy,Zy,Ky,Qy,eM,tM,nM,iM,sM,rM,aM,oM,lM,cM,uM,dM,hM,pM,fM,mM,gM,vM,_M,xM,bM,yM,MM,SM,wM,EM,TM,AM,CM,RM,IM,$M,PM,LM,DM,NM,UM,FM,OM,BM,kM,zM,HM,VM,GM,WM,qM,XM,jM,YM,mt,ul,nd,JM,Qg,ZM,vp,Fe,ss,ed,QM,x0,e0,rS,aS,b0,y0,oS,lS,cS,Ta,bS,M0,S0,w0,E0,T0,A0,t0,n0,i0,s0,r0,_p,xp,bp,mp,Ea,c1,u1,l0,f1,td,b1,M1,w1,T1,C1,$1,Mp,Sp,B1,V1,G1,W1,q1,v0,ll,gp,Z1,K1,wp,Ep,Q1,C0,nw,is,Aa,ri=et(()=>{fp();fp();vb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_b=`#ifdef USE_ALPHAHASH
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
#endif`,xb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sb=`#ifdef USE_AOMAP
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
#endif`,wb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eb=`#ifdef USE_BATCHING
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
#endif`,Tb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ib=`#ifdef USE_IRIDESCENCE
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
#endif`,$b=`#ifdef USE_BUMPMAP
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
#endif`,Pb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kb=`#define PI 3.141592653589793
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
} // validated`,zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Hb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jb=`#ifdef USE_ENVMAP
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
#endif`,Yb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jb=`#ifdef USE_ENVMAP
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
#endif`,Zb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kb=`#ifdef USE_ENVMAP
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
#endif`,Qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ny=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iy=`#ifdef USE_GRADIENTMAP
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
}`,sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ry=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ly=`#ifdef USE_ANISOTROPY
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
#endif`,cy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,py=`PhysicalMaterial material;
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
#endif`,fy=`uniform sampler2D dfgLUT;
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
}`,my=`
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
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
#endif`,vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_y=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,by=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,My=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ey=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ty=`#if defined( USE_POINTS_UV )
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
#endif`,Ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ry=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iy=`#if defined( USE_MORPHCOLORS )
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
#endif`,$y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`#ifdef USE_MORPHTARGETS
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
#endif`,Ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,By=`#ifdef USE_NORMALMAP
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
#endif`,ky=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tM=`float getShadowMask() {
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
}`,nM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iM=`#ifdef USE_SKINNING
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
#endif`,sM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rM=`#ifdef USE_SKINNING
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
#endif`,aM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uM=`#ifdef USE_TRANSMISSION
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
#endif`,dM=`#ifdef USE_TRANSMISSION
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
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vM=`uniform sampler2D t2D;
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xM=`uniform float backgroundBlurriness;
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`#include <common>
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
}`,SM=`#if DEPTH_PACKING == 3200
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
}`,wM=`#define DISTANCE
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
}`,EM=`#define DISTANCE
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`uniform float scale;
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
}`,RM=`uniform vec3 diffuse;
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
}`,IM=`#include <common>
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
}`,$M=`uniform vec3 diffuse;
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
}`,PM=`#define LAMBERT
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
}`,LM=`#define LAMBERT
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
}`,DM=`#define MATCAP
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
}`,NM=`#define MATCAP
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
}`,UM=`#define NORMAL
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
}`,FM=`#define NORMAL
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
}`,OM=`#define PHONG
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
}`,BM=`#define PHONG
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
}`,kM=`#define STANDARD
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
}`,zM=`#define STANDARD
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
}`,HM=`#define TOON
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
}`,VM=`#define TOON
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
}`,GM=`uniform float size;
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
}`,WM=`uniform vec3 diffuse;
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
}`,qM=`#include <common>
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
}`,XM=`uniform vec3 color;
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
}`,jM=`uniform float rotation;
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
}`,YM=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:vb,alphahash_pars_fragment:_b,alphamap_fragment:xb,alphamap_pars_fragment:bb,alphatest_fragment:yb,alphatest_pars_fragment:Mb,aomap_fragment:Sb,aomap_pars_fragment:wb,batching_pars_vertex:Eb,batching_vertex:Tb,begin_vertex:Ab,beginnormal_vertex:Cb,bsdfs:Rb,iridescence_fragment:Ib,bumpmap_pars_fragment:$b,clipping_planes_fragment:Pb,clipping_planes_pars_fragment:Lb,clipping_planes_pars_vertex:Db,clipping_planes_vertex:Nb,color_fragment:Ub,color_pars_fragment:Fb,color_pars_vertex:Ob,color_vertex:Bb,common:kb,defaultnormal_vertex:zb,displacementmap_pars_vertex:Hb,displacementmap_vertex:Vb,emissivemap_fragment:Gb,emissivemap_pars_fragment:Wb,colorspace_fragment:qb,colorspace_pars_fragment:Xb,envmap_fragment:jb,envmap_common_pars_fragment:Yb,envmap_pars_fragment:Jb,envmap_pars_vertex:Zb,envmap_physical_pars_fragment:ly,envmap_vertex:Kb,fog_vertex:Qb,fog_pars_vertex:ey,fog_fragment:ty,fog_pars_fragment:ny,gradientmap_pars_fragment:iy,lightmap_pars_fragment:sy,lights_lambert_fragment:ry,lights_lambert_pars_fragment:ay,lights_pars_begin:oy,lights_toon_fragment:cy,lights_toon_pars_fragment:uy,lights_phong_fragment:dy,lights_phong_pars_fragment:hy,lights_physical_fragment:py,lights_physical_pars_fragment:fy,lights_fragment_begin:my,lights_fragment_maps:gy,lights_fragment_end:vy,lightprobes_pars_fragment:_y,logdepthbuf_fragment:xy,logdepthbuf_pars_fragment:by,logdepthbuf_pars_vertex:yy,logdepthbuf_vertex:My,map_fragment:Sy,map_pars_fragment:wy,map_particle_fragment:Ey,map_particle_pars_fragment:Ty,metalnessmap_fragment:Ay,metalnessmap_pars_fragment:Cy,morphinstance_vertex:Ry,morphcolor_vertex:Iy,morphnormal_vertex:$y,morphtarget_pars_vertex:Py,morphtarget_vertex:Ly,normal_fragment_begin:Dy,normal_fragment_maps:Ny,normal_pars_fragment:Uy,normal_pars_vertex:Fy,normal_vertex:Oy,normalmap_pars_fragment:By,clearcoat_normal_fragment_begin:ky,clearcoat_normal_fragment_maps:zy,clearcoat_pars_fragment:Hy,iridescence_pars_fragment:Vy,opaque_fragment:Gy,packing:Wy,premultiplied_alpha_fragment:qy,project_vertex:Xy,dithering_fragment:jy,dithering_pars_fragment:Yy,roughnessmap_fragment:Jy,roughnessmap_pars_fragment:Zy,shadowmap_pars_fragment:Ky,shadowmap_pars_vertex:Qy,shadowmap_vertex:eM,shadowmask_pars_fragment:tM,skinbase_vertex:nM,skinning_pars_vertex:iM,skinning_vertex:sM,skinnormal_vertex:rM,specularmap_fragment:aM,specularmap_pars_fragment:oM,tonemapping_fragment:lM,tonemapping_pars_fragment:cM,transmission_fragment:uM,transmission_pars_fragment:dM,uv_pars_fragment:hM,uv_pars_vertex:pM,uv_vertex:fM,worldpos_vertex:mM,background_vert:gM,background_frag:vM,backgroundCube_vert:_M,backgroundCube_frag:xM,cube_vert:bM,cube_frag:yM,depth_vert:MM,depth_frag:SM,distance_vert:wM,distance_frag:EM,equirect_vert:TM,equirect_frag:AM,linedashed_vert:CM,linedashed_frag:RM,meshbasic_vert:IM,meshbasic_frag:$M,meshlambert_vert:PM,meshlambert_frag:LM,meshmatcap_vert:DM,meshmatcap_frag:NM,meshnormal_vert:UM,meshnormal_frag:FM,meshphong_vert:OM,meshphong_frag:BM,meshphysical_vert:kM,meshphysical_frag:zM,meshtoon_vert:HM,meshtoon_frag:VM,points_vert:GM,points_frag:WM,shadow_vert:qM,shadow_frag:XM,sprite_vert:jM,sprite_frag:YM},ul=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:gs});r.uniforms.tEquirect.value=t;let a=new bt(s,r),o=t.minFilter;return t.minFilter===gr&&(t.minFilter=ni),new ya(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},nd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ya(1,10,null),this._boxMesh=new bt(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===xs||e.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};JM=256,Qg=256,ZM=512,vp=class{constructor(e){this._cubeMapGenerator=new nd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ol(6/r),16),JM),o=Math.min(2*a,Qg),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=id(a,!1,!1),i.texture.minFilter=ni);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=KM());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===xs||e.mapping===Gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ol(s),Qg),ZM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=id(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Fe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},ss={basic:{uniforms:Jn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Jn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Jn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Jn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Jn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new ke(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Jn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Jn([Fe.points,Fe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Jn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Jn([Fe.common,Fe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Jn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Jn([Fe.sprite,Fe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Jn([Fe.common,Fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Jn([Fe.lights,Fe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};ss.physical={uniforms:Jn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};ed={r:0,b:0,g:0},QM=new At,x0=new ct;x0.set(-1,0,0,0,1,0,0,0,1);e0=256,rS=3,aS=20,b0=256,y0=16,oS=3,lS=new D,cS=new ke,Ta=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=lS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(cS));let f=new ya(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(e0,ol(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===Gs?this._setSize(e.image.length===0?e0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=id(e,!1,!1),i=Math.log2(e)-rS;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=id(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uS(),this._integrationMaterial=dS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/y0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-oS)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(b0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hS());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};bS={[Xo]:"LINEAR_TONE_MAPPING",[jo]:"REINHARD_TONE_MAPPING",[Yo]:"CINEON_TONE_MAPPING",[_s]:"ACES_FILMIC_TONE_MAPPING",[Zo]:"AGX_TONE_MAPPING",[Ko]:"NEUTRAL_TONE_MAPPING",[Jo]:"CUSTOM_TONE_MAPPING"};M0=new ii,S0=new ms(1,1),w0=new Eo(1),E0=new vo,T0=new Hc,A0=new wo,t0=[],n0=[],i0=new Float32Array(16),s0=new Float32Array(9),r0=new Float32Array(4);_p=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zS(t.type)}},xp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o1(t.type)}},bp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},mp=/(\w+)(\])?(\[|\.)?/g;Ea=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);l1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};c1=37297,u1=0;l0=new ct;f1={[Xo]:"Linear",[jo]:"Reinhard",[Yo]:"Cineon",[_s]:"ACESFilmic",[Zo]:"AgX",[Ko]:"Neutral",[Jo]:"Custom"};td=new D;b1=/^[ \t]*#include +<([\w\d./]+)>/gm;M1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;w1={[fr]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};T1={[Gs]:"ENVMAP_MODE_REFRACTION"};C1={[zh]:"ENVMAP_BLENDING_MULTIPLY",[Cg]:"ENVMAP_BLENDING_MIX",[Rg]:"ENVMAP_BLENDING_ADD"};$1=0,Mp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sp(e),t.set(e,i)),i}},Sp=class{constructor(e){this.id=$1++,this.code=e,this.usedTimes=0}};B1=0;V1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G1=`uniform sampler2D shadow_pass;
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
}`,W1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],q1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],v0=new At,ll=new D,gp=new D;Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K1=`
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

}`,wp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new To(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new un({vertexShader:Z1,fragmentShader:K1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ep=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,m=null,y=typeof XRWebGLBinding<"u",f=new wp,g={},M=t.getContextAttributes(),E=null,S=null,x=[],v=[],_=new ne,w=null,$=null,R=new Nn;R.viewport=new Xt;let L=new Nn;L.viewport=new Xt;let O=[R,L],P=new uu,z=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=x[j];return oe===void 0&&(oe=new aa,x[j]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=x[j];return oe===void 0&&(oe=new aa,x[j]=oe),oe.getGripSpace()},this.getHand=function(j){let oe=x[j];return oe===void 0&&(oe=new aa,x[j]=oe),oe.getHandSpace()};function U(j){let oe=v.indexOf(j.inputSource);if(oe===-1)return;let be=x[oe];be!==void 0&&(be.update(j.inputSource,j.frame,c||a),be.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let j=0;j<x.length;j++){let oe=v[j];oe!==null&&(v[j]=null,x[j].disconnect(oe))}z=null,C=null,f.reset();for(let j in g)delete g[j];if(e.setRenderTarget(E),p=null,h=null,d=null,s=null,S=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),$!==null){let j=$.camera;j.fov=$.fov,j.zoom=$.zoom,j.updateProjectionMatrix(),$=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,ze=null,ve=null;M.depth&&(ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=M.stencil?ns:Yi,ze=M.stencil?vr:Oi);let xe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(xe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new hn(h.textureWidth,h.textureHeight,{format:Bi,type:oi,depthTexture:new ms(h.textureWidth,h.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new hn(p.framebufferWidth,p.framebufferHeight,{format:Bi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function V(j){for(let oe=0;oe<j.removed.length;oe++){let be=j.removed[oe],ze=v.indexOf(be);ze>=0&&(v[ze]=null,x[ze].disconnect(be))}for(let oe=0;oe<j.added.length;oe++){let be=j.added[oe],ze=v.indexOf(be);if(ze===-1){for(let xe=0;xe<x.length;xe++)if(xe>=v.length){v.push(be),ze=xe;break}else if(v[xe]===null){v[xe]=be,ze=xe;break}if(ze===-1)break}let ve=x[ze];ve&&ve.connect(be)}}function H(j,oe){oe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let oe=j.near,be=j.far;f.texture!==null&&(f.depthNear>0&&(oe=f.depthNear),f.depthFar>0&&(be=f.depthFar)),P.near=L.near=R.near=oe,P.far=L.far=R.far=be,(z!==P.near||C!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,C=P.far),P.layers.mask=j.layers.mask|6,R.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let ze=j.parent,ve=P.cameras;H(P,ze);for(let xe=0;xe<ve.length;xe++)H(ve[xe],ze);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),$===null&&j.isPerspectiveCamera&&($={camera:j,fov:j.fov,zoom:j.zoom}),G(j,P,ze)};function G(j,oe,be){be===null?j.matrix.copy(oe.matrixWorld):(j.matrix.copy(be.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ia*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(j){return g[j]};let se=null;function le(j,oe){if(u=oe.getViewerPose(c||a),m=oe,u!==null){let be=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ze=!1;be.length!==P.cameras.length&&(P.cameras.length=0,ze=!0);for(let ye=0;ye<be.length;ye++){let Qe=be[ye],at=null;if(p!==null)at=p.getViewport(Qe);else{let J=d.getViewSubImage(h,Qe);at=J.viewport,ye===0&&(e.setRenderTargetTextures(S,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(S))}let K=O[ye];K===void 0&&(K=new Nn,K.layers.enable(ye),K.viewport=new Xt,O[ye]=K),K.matrix.fromArray(Qe.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Qe.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(at.x,at.y,at.width,at.height),ye===0&&(P.matrix.copy(K.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ze===!0&&P.cameras.push(K)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let ye=d.getDepthInformation(be[0]);ye&&ye.isValid&&ye.texture&&f.init(ye,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let ye=0;ye<be.length;ye++){let Qe=be[ye].camera;if(Qe){let at=g[Qe];at||(at=new To,g[Qe]=at);let K=d.getCameraImage(Qe);at.sourceTexture=K}}}}for(let be=0;be<x.length;be++){let ze=v[be],ve=x[be];ze!==null&&ve!==void 0&&ve.update(ze,oe,c||a)}se&&se(j,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}let _e=new _0;_e.setAnimationLoop(le),this.setAnimationLoop=function(j){se=j},this.dispose=function(){}}},Q1=new At,C0=new ct;C0.set(-1,0,0,0,1,0,0,0,1);nw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;Aa=class{constructor(e={}){let{canvas:t=Bg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=oi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=p,f=new Set([bu,xu,_u]),g=new Set([oi,Oi,wa,vr,mu,gu]),M=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,v=null,_=[],w=[],$=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,O=null,P=null,z=null,C=null;this._outputColorSpace=Yn;let U=0,F=0,V=null,H=-1,G=null,se=new Xt,le=new Xt,_e=null,j=new ke(0),oe=0,be=t.width,ze=t.height,ve=1,xe=null,Je=null,ye=new Xt(0,0,be,ze),Qe=new Xt(0,0,be,ze),at=!1,K=new Ns,J=new Vc,te=!1,De=!1,pe=new At,Ze=new D,We=new Xt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Et(){return V===null?ve:1}let k=i;function mn(A,B){return t.getContext(A,B)}let vt,zt,Me,rn,nt,ot,I,T,W,ue,ie,Se,Re,Q,ee,Ee,He,N,Z,de,ge,Pe,Ne;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),k===null){let B="webgl2";if(k=mn(B,A),k===null)throw mn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(A){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),tt("WebGLRenderer: "+A.message),A}function st(){vt=new fS(k),vt.init(),ge=new J1(k,vt),zt=new iS(k,vt,e,ge),Me=new j1(k,vt),zt.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),P=k.createFramebuffer(),z=k.createFramebuffer(),C=k.createFramebuffer(),rn=new vS(k),nt=new D1,ot=new Y1(k,vt,Me,nt,zt,ge,rn),I=new pS(R),T=new gb(k),Pe=new tS(k,T),W=new mS(k,T,rn,Pe),ue=new xS(k,W,T,Pe,rn),N=new _S(k,zt,ot),ee=new sS(nt),ie=new L1(R,I,vt,zt,Pe,ee),Se=new ew(R,nt),Re=new U1,Q=new H1(vt),He=new eS(R,I,Me,ue,m,l),Ee=new X1(R,ue,zt),Ne=new tw(k,rn,zt,Me),Z=new nS(k,vt,rn),de=new gS(k,vt,rn),rn.programs=ie.programs,R.capabilities=zt,R.extensions=vt,R.properties=nt,R.renderLists=Re,R.shadowMap=Ee,R.state=Me,R.info=rn}y!==oi&&($=new yS(y,t.width,t.height,o,s,r));let he=new Ep(R,k);this.xr=he,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A===void 0||A===ve||(ve=A,this.setSize(be,ze,!1))},this.getSize=function(A){return A.set(be,ze)},this.setSize=function(A,B,Y=!0){if(he.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}be=A,ze=B,t.width=Math.floor(A*ve),t.height=Math.floor(B*ve),Y===!0&&(t.style.width=A+"px",t.style.height=B+"px"),$!==null&&$.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(be*ve,ze*ve).floor()},this.setDrawingBufferSize=function(A,B,Y){be=A,ze=B,ve=Y,t.width=Math.floor(A*Y),t.height=Math.floor(B*Y),$!==null&&$.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(y===oi){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(se)},this.getViewport=function(A){return A.copy(ye)},this.setViewport=function(A,B,Y,q){A.isVector4?ye.set(A.x,A.y,A.z,A.w):ye.set(A,B,Y,q),Me.viewport(se.copy(ye).multiplyScalar(Et()).round())},this.getScissor=function(A){return A.copy(Qe)},this.setScissor=function(A,B,Y,q){A.isVector4?Qe.set(A.x,A.y,A.z,A.w):Qe.set(A,B,Y,q),Me.scissor(le.copy(Qe).multiplyScalar(Et()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(A){Me.setScissorTest(at=A)},this.setOpaqueSort=function(A){xe=A},this.setTransparentSort=function(A){Je=A},this.getClearColor=function(A){return A.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Y=!0){let q=0;if(A){let X=!1;if(V!==null){let Ie=V.texture.format;X=f.has(Ie)}if(X){let Ie=V.texture.type,Ve=g.has(Ie),$e=He.getClearColor(),Be=He.getClearAlpha(),Ke=$e.r,rt=$e.g,yt=$e.b;Ve?(M[0]=Ke,M[1]=rt,M[2]=yt,M[3]=Be,k.clearBufferuiv(k.COLOR,0,M)):(E[0]=Ke,E[1]=rt,E[2]=yt,E[3]=Be,k.clearBufferiv(k.COLOR,0,E))}else q|=k.COLOR_BUFFER_BIT}B&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),$!==null&&$.dispose(),He.dispose(),Re.dispose(),Q.dispose(),ot.dispose(),nt.dispose(),I.dispose(),ue.dispose(),W.dispose(),Pe.dispose(),Ne.dispose(),ie.dispose(),he.dispose(),he.removeEventListener("sessionstart",Zp),he.removeEventListener("sessionend",Kp),js.stop()};function dt(A){A.preventDefault(),go("WebGLRenderer: Context Lost."),L=!0}function je(){go("WebGLRenderer: Context Restored."),L=!1;let A=rn.autoReset,B=Ee.enabled,Y=Ee.autoUpdate,q=Ee.needsUpdate,X=Ee.type;st(),rn.autoReset=A,Ee.enabled=B,Ee.autoUpdate=Y,Ee.needsUpdate=q,Ee.type=X}function Ue(A){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pt(A){let B=A.target;B.removeEventListener("dispose",pt),gn(B)}function gn(A){$i(A),nt.remove(A)}function $i(A){let B=nt.get(A).programs;B!==void 0&&(B.forEach(function(Y){ie.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Y,q,X,Ie){B===null&&(B=ut);let Ve=X.isMesh&&X.matrixWorld.determinantAffine()<0,$e=c_(A,B,Y,q,X);Me.setMaterial(q,Ve);let Be=Y.index,Ke=1;if(q.wireframe===!0){if(Be=W.getWireframeAttribute(Y),Be===void 0)return;Ke=2}let rt=Y.drawRange,yt=Y.attributes.position,qe=rt.start*Ke,_t=(rt.start+rt.count)*Ke;Ie!==null&&(qe=Math.max(qe,Ie.start*Ke),_t=Math.min(_t,(Ie.start+Ie.count)*Ke)),Be!==null?(qe=Math.max(qe,0),_t=Math.min(_t,Be.count)):yt!=null&&(qe=Math.max(qe,0),_t=Math.min(_t,yt.count));let an=_t-qe;if(an<0||an===1/0)return;Pe.setup(X,q,$e,Y,Be);let jt,Ht=Z;if(Be!==null&&(jt=T.get(Be),Ht=de,Ht.setIndex(jt)),X.isMesh)q.wireframe===!0?(Me.setLineWidth(q.wireframeLinewidth*Et()),Ht.setMode(k.LINES)):Ht.setMode(k.TRIANGLES);else if(X.isLine){let zn=q.linewidth;zn===void 0&&(zn=1),Me.setLineWidth(zn*Et()),X.isLineSegments?Ht.setMode(k.LINES):X.isLineLoop?Ht.setMode(k.LINE_LOOP):Ht.setMode(k.LINE_STRIP)}else X.isPoints?Ht.setMode(k.POINTS):X.isSprite&&Ht.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let zn=X._multiDrawStarts,Ge=X._multiDrawCounts,ei=X._multiDrawCount,Dt=Be?T.get(Be).bytesPerElement:1,Ys=nt.get(q).currentProgram.getUniforms();for(let Hn=0;Hn<ei;Hn++)Ys.setValue(k,"_gl_DrawID",Hn),Ht.render(zn[Hn]/Dt,Ge[Hn])}else if(X.isInstancedMesh)Ht.renderInstances(qe,an,X.count);else if(Y.isInstancedBufferGeometry){let zn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ge=Math.min(Y.instanceCount,zn);Ht.renderInstances(qe,an,Ge)}else Ht.render(qe,an)};function Jp(A,B,Y,q){O!==null&&A.isNodeMaterial&&O.setObject(q,A),te===!0&&ee.setState(A,Y,!1),A.transparent===!0&&A.side===Cn&&A.forceSinglePass===!1?(A.side=kn,A.needsUpdate=!0,Ha(A,B,q),A.side=Vs,A.needsUpdate=!0,Ha(A,B,q),A.side=Cn):Ha(A,B,q)}this.compile=function(A,B,Y=null){Y===null&&(Y=A),O!==null&&O.renderStart(A,B,Y),v=Q.get(Y),v.init(B),w.push(v),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),A!==Y&&A.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),O!==null&&O.updateLights(v.state.lightsArray),De=this.localClippingEnabled,te=ee.init(this.clippingPlanes,De),te===!0&&ee.setGlobalState(this.clippingPlanes,B),O!==null&&Ee.render(v.state.shadowsArray,Y,B);let q=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ie=X.material;if(Ie)if(Array.isArray(Ie))for(let Ve=0;Ve<Ie.length;Ve++){let $e=Ie[Ve];Jp($e,Y,B,X),q.add($e)}else Jp(Ie,Y,B,X),q.add(Ie)}),v=w.pop(),O!==null&&O.renderEnd(),q},this.compileAsync=function(A,B,Y=null){let q=this.compile(A,B,Y);return new Promise(X=>{function Ie(){if(q.forEach(function(Ve){let Be=nt.get(Ve).currentProgram;(Be===void 0||Be.isReady())&&q.delete(Ve)}),q.size===0){X(A);return}setTimeout(Ie,10)}vt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Dd=null;function o_(A){Dd&&Dd(A)}function Zp(){js.stop()}function Kp(){js.start()}let js=new _0;js.setAnimationLoop(o_),typeof self<"u"&&js.setContext(self),this.setAnimationLoop=function(A){Dd=A,he.setAnimationLoop(A),A===null?js.stop():js.start()},he.addEventListener("sessionstart",Zp),he.addEventListener("sessionend",Kp),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(A,B);let Y=he.enabled===!0&&he.isPresenting===!0,q=$!==null&&(V===null||Y)&&$.begin(R,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(B),B=he.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,B,V),v=Q.get(A,w.length),v.init(B),v.state.textureUnits=ot.getTextureUnits(),w.push(v),pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?J.setFromArrayCamera(B):K.setFromProjectionMatrix(pe,Ti,B.reversedDepth),De=this.localClippingEnabled,te=ee.init(this.clippingPlanes,De),x=Re.get(A,_.length),x.init(),_.push(x),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ve=R.xr.getDepthSensingMesh();Ve!==null&&Nd(Ve,B,-1/0,R.sortObjects)}Nd(A,B,0,R.sortObjects),x.finish(),O!==null&&O.updateLights(v.state.lightsArray),R.sortObjects===!0&&x.sort(xe,Je),gt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,gt&&He.addToRenderList(x,A),this.info.autoReset===!0&&this.info.reset(),te===!0&&ee.beginShadows();let X=v.state.shadowsArray;if(Ee.render(X,A,B),te===!0&&ee.endShadows(),(q&&$.hasRenderPass())===!1){let Ve=x.opaque,$e=x.transmissive;if(v.setupLights(),B.isArrayCamera){let Be=B.cameras;if($e.length>0)for(let Ke=0,rt=Be.length;Ke<rt;Ke++){let yt=Be[Ke];ef(Ve,$e,A,yt)}gt&&He.render(A);for(let Ke=0,rt=Be.length;Ke<rt;Ke++){let yt=Be[Ke];Qp(x,A,yt,yt.viewport)}}else $e.length>0&&ef(Ve,$e,A,B),gt&&He.render(A),Qp(x,A,B)}V!==null&&F===0&&(ot.updateMultisampleRenderTarget(V),ot.updateRenderTargetMipmap(V)),q&&$.end(R),A.isScene===!0&&A.onAfterRender(R,A,B),Pe.resetDefaultState(),H=-1,G=null,w.pop(),w.length>0?(v=w[w.length-1],ot.setTextureUnits(v.state.textureUnits),te===!0&&ee.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?x=_[_.length-1]:x=null,O!==null&&O.renderEnd()};function Nd(A,B,Y,q){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let Ve=B.isArrayCamera?J:K;if(!A.frustumCulled||A.intersectsFrustum(Ve)){q&&We.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pe);let $e=ue.update(A),Be=A.material;Be.visible&&x.push(A,$e,Be,Y,We.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Ve=B.isArrayCamera?J:K;if(!A.frustumCulled||A.intersectsFrustum(Ve)){let $e=ue.update(A),Be=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),We.copy(A.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),We.copy($e.boundingSphere.center)),We.applyMatrix4(A.matrixWorld).applyMatrix4(pe)),Array.isArray(Be)){let Ke=$e.groups;for(let rt=0,yt=Ke.length;rt<yt;rt++){let qe=Ke[rt],_t=Be[qe.materialIndex];_t&&_t.visible&&x.push(A,$e,_t,Y,We.z,qe,B)}}else Be.visible&&x.push(A,$e,Be,Y,We.z,null,B)}}}let Ie=A.children;for(let Ve=0,$e=Ie.length;Ve<$e;Ve++)Nd(Ie[Ve],B,Y,q)}function Qp(A,B,Y,q){let{opaque:X,transmissive:Ie,transparent:Ve}=A;v.setupLightsView(Y),te===!0&&ee.setGlobalState(R.clippingPlanes,Y),q&&Me.viewport(se.copy(q)),X.length>0&&gl(X,B,Y),Ie.length>0&&gl(Ie,B,Y),Ve.length>0&&gl(Ve,B,Y),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ef(A,B,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[q.id]===void 0){let qe=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[q.id]=new hn(1,1,{generateMipmaps:!0,type:qe?Rn:oi,minFilter:gr,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ie=v.state.transmissionRenderTarget[q.id],Ve=q.viewport||se;Ie.setSize(Ve.z*R.transmissionResolutionScale,Ve.w*R.transmissionResolutionScale);let $e=R.getRenderTarget(),Be=R.getActiveCubeFace(),Ke=R.getActiveMipmapLevel();R.setRenderTarget(Ie),R.getClearColor(j),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),gt&&He.render(Y);let rt=R.toneMapping;R.toneMapping=ts;let yt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),v.setupLightsView(q),te===!0&&ee.setGlobalState(R.clippingPlanes,q),gl(A,Y,q),ot.updateMultisampleRenderTarget(Ie),ot.updateRenderTargetMipmap(Ie),vt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let _t=0,an=B.length;_t<an;_t++){let jt=B[_t],{object:Ht,geometry:zn,material:Ge,group:ei}=jt;if(Ge.side===Cn&&Ht.layers.test(q.layers)){let Dt=Ge.side;Ge.side=kn,Ge.needsUpdate=!0,tf(Ht,Y,q,zn,Ge,ei),Ge.side=Dt,Ge.needsUpdate=!0,qe=!0}}qe===!0&&(ot.updateMultisampleRenderTarget(Ie),ot.updateRenderTargetMipmap(Ie))}R.setRenderTarget($e,Be,Ke),R.setClearColor(j,oe),yt!==void 0&&(q.viewport=yt),R.toneMapping=rt}function gl(A,B,Y){let q=B.isScene===!0?B.overrideMaterial:null;for(let X=0,Ie=A.length;X<Ie;X++){let Ve=A[X],{object:$e,geometry:Be,group:Ke}=Ve,rt=Ve.material;rt.allowOverride===!0&&q!==null&&(rt=q),$e.layers.test(Y.layers)&&tf($e,B,Y,Be,rt,Ke)}}function tf(A,B,Y,q,X,Ie){O!==null&&X.isNodeMaterial&&O.setObject(A,X),A.onBeforeRender(R,B,Y,q,X,Ie),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(R,B,Y,q,A,Ie),X.transparent===!0&&X.side===Cn&&X.forceSinglePass===!1?(X.side=kn,X.needsUpdate=!0,R.renderBufferDirect(Y,B,q,X,A,Ie),X.side=Vs,X.needsUpdate=!0,R.renderBufferDirect(Y,B,q,X,A,Ie),X.side=Cn):R.renderBufferDirect(Y,B,q,X,A,Ie),A.onAfterRender(R,B,Y,q,X,Ie)}function nf(A){let B=0;for(let Y of A)Y.texture!==null&&B++;return B}function Ha(A,B,Y){B.isScene!==!0&&(B=ut);let q=nt.get(A),X=v.state.lights,Ie=v.state.shadowsArray,Ve=X.state.version,$e=ie.getParameters(A,X.state,Ie,B,Y,v.state.lightProbeGridArray),Be=ie.getProgramCacheKey($e),Ke=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=I.get(A.envMap||q.environment,rt),q.envMapRotation=q.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ke===void 0&&(A.addEventListener("dispose",pt),Ke=new Map,q.programs=Ke,q.programVariants=new Map);let yt=Ke.get(Be);if(yt!==void 0){if(q.currentProgram===yt&&q.lightsStateVersion===Ve)return rf(A,$e),yt}else $e.uniforms=ie.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,Y,$e),A.onBeforeCompile($e,R),yt=ie.acquireProgram($e,Be),Ke.set(Be,yt),q.uniforms=$e.uniforms;let qe=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=ee.uniform),rf(A,$e),q.needsLights=d_(A),q.lightsStateVersion=Ve,q.needsLights&&(qe.ambientLightColor.value=X.state.ambient,qe.sunLights.value=X.state.sun,qe.sunLightShadows.value=X.state.sunShadow,qe.directionalLights.value=X.state.directional,qe.directionalLightShadows.value=X.state.directionalShadow,qe.spotLights.value=X.state.spot,qe.spotLightShadows.value=X.state.spotShadow,qe.rectAreaLights.value=X.state.rectArea,qe.ltc_1.value=X.state.rectAreaLTC1,qe.ltc_2.value=X.state.rectAreaLTC2,qe.pointLights.value=X.state.point,qe.pointLightShadows.value=X.state.pointShadow,qe.hemisphereLights.value=X.state.hemi,qe.sunShadowMatrix.value=X.state.sunShadowMatrix,qe.sunShadowCascade.value=X.state.sunShadowCascade,qe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,qe.spotLightMatrix.value=X.state.spotLightMatrix,qe.spotLightMap.value=X.state.spotLightMap,qe.pointShadowMatrix.value=X.state.pointShadowMatrix),q.numLightProbeGrids=nf(v.state.lightProbeGridArray),q.currentProgram=yt,q.uniformsList=null,yt}function l_(A,B,Y,q,X){let Ie=nt.get(A),Ve=Ie.currentProgram.id+","+q+","+X,$e=Ie.programVariants.get(Ve);return $e===void 0?($e=Ha(A,B,Y),Ie.programVariants.set(Ve,$e)):(Ie.currentProgram=$e,Ie.uniformsList=null,Ie.outputColorSpace=q,Ie.toneMapping=X),$e}function sf(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Ea.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function rf(A,B){let Y=nt.get(A);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function c_(A,B,Y,q,X){B.isScene!==!0&&(B=ut),ot.resetTextureUnits();let Ie=B.fog,Ve=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,$e=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:xt.workingColorSpace,Be=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ke=I.get(q.envMap||Ve,Be),rt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,yt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),qe=!!Y.morphAttributes.position,_t=!!Y.morphAttributes.normal,an=!!Y.morphAttributes.color,jt=ts;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(jt=R.toneMapping);let Ht=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,zn=Ht!==void 0?Ht.length:0,Ge=nt.get(q),ei=v.state.lights;if(te===!0&&(De===!0||A!==G)){let Jt=A===G&&q.id===H;ee.setState(q,A,Jt)}let Dt=!1,Ys=!1;q.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==ei.state.version||X.isBatchedMesh&&Ge.batching===!1||!X.isBatchedMesh&&Ge.batching===!0||X.isBatchedMesh&&Ge.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ge.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ge.instancing===!1||!X.isInstancedMesh&&Ge.instancing===!0||X.isSkinnedMesh&&Ge.skinning===!1||!X.isSkinnedMesh&&Ge.skinning===!0||X.isInstancedMesh&&Ge.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ge.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ge.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ge.instancingMorph===!1&&X.morphTexture!==null||Ge.envMap!==Ke||q.fog===!0&&Ge.fog!==Ie||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ee.numPlanes||Ge.numIntersection!==ee.numIntersection)||Ge.vertexAlphas!==rt||Ge.vertexTangents!==yt||Ge.morphTargets!==qe||Ge.morphNormals!==_t||Ge.morphColors!==an||Ge.morphTargetsCount!==zn||Ge.numLightProbeGrids!==nf(v.state.lightProbeGridArray)?Dt=!0:(Ge.outputColorSpace!==$e||Ge.toneMapping!==jt)&&(Ys=!0):(Dt=!0,Ge.__version=q.version);let Hn=Ge.currentProgram;(Dt===!0||Ys===!0)&&(Hn=Ys===!0?l_(q,B,X,$e,jt):Ha(q,B,X),O&&q.isNodeMaterial&&O.onUpdateProgram(q,Hn,Ge));let vl=!1,Ss=!1,Js=!1,It=Hn.getUniforms(),Pn=Ge.uniforms;if(Me.useProgram(Hn.program)&&(vl=!0,Ss=!0,Js=!0),q.id!==H&&(H=q.id,Ss=!0),vl||G!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),It.setValue(k,"projectionMatrix",A.projectionMatrix),It.setValue(k,"viewMatrix",A.matrixWorldInverse);let yn=It.map.cameraPosition;yn!==void 0&&yn.setValue(k,Ze.setFromMatrixPosition(A.matrixWorld)),zt.logarithmicDepthBuffer&&It.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&It.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,Ss=!0,Js=!0)}if(Ge.needsLights&&(ei.state.sunShadowMap.length>0&&It.setValue(k,"sunShadowMap",ei.state.sunShadowMap,ot),ei.state.directionalShadowMap.length>0&&It.setValue(k,"directionalShadowMap",ei.state.directionalShadowMap,ot),ei.state.spotShadowMap.length>0&&It.setValue(k,"spotShadowMap",ei.state.spotShadowMap,ot),ei.state.pointShadowMap.length>0&&It.setValue(k,"pointShadowMap",ei.state.pointShadowMap,ot)),X.isSkinnedMesh){It.setOptional(k,X,"bindMatrix"),It.setOptional(k,X,"bindMatrixInverse");let Jt=X.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),It.setValue(k,"boneTexture",Jt.boneTexture,ot))}X.isBatchedMesh&&(It.setOptional(k,X,"batchingTexture"),It.setValue(k,"batchingTexture",X._matricesTexture,ot),It.setOptional(k,X,"batchingIdTexture"),It.setValue(k,"batchingIdTexture",X._indirectTexture,ot),It.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&It.setValue(k,"batchingColorTexture",X._colorsTexture,ot));let Pi=Y.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&N.update(X,Y,Hn),(Ss||Ge.receiveShadow!==X.receiveShadow)&&(Ge.receiveShadow=X.receiveShadow,It.setValue(k,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(Pn.envMapIntensity.value=B.environmentIntensity),Pn.dfgLUT!==void 0&&(Pn.dfgLUT.value=iw()),Ss){if(It.setValue(k,"toneMappingExposure",R.toneMappingExposure),Ge.needsLights&&u_(Pn,Js),Ie&&q.fog===!0&&Se.refreshFogUniforms(Pn,Ie),Se.refreshMaterialUniforms(Pn,q,ve,ze,v.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Jt=S,yn=0;for(let zi of v.state.lightProbeGridArray)zi.texture!==null&&(Jt.textures[yn]=zi.texture,Jt.min[yn]=zi.boundingBox.min,Jt.max[yn]=zi.boundingBox.max,Jt.resolution[yn]=zi.resolution,Jt.intensity[yn]=zi.intensity,yn++);for(let zi in Jt)Jt[zi].length=yn;Pn.probesSH.value=Jt.textures,Pn.probesMin.value=Jt.min,Pn.probesMax.value=Jt.max,Pn.probesResolution.value=Jt.resolution,Pn.probesIntensity.value=Jt.intensity}Ea.upload(k,sf(Ge),Pn,ot)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ea.upload(k,sf(Ge),Pn,ot),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&It.setValue(k,"center",X.center),It.setValue(k,"modelViewMatrix",X.modelViewMatrix),It.setValue(k,"normalMatrix",X.normalMatrix),It.setValue(k,"modelMatrix",X.matrixWorld),q.uniformsGroups!==void 0){let Jt=q.uniformsGroups;for(let yn=0,zi=Jt.length;yn<zi;yn++){let of=Jt[yn];Ne.update(of,Hn),Ne.bind(of,Hn)}}return Hn}function u_(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function d_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,B,Y){let q=nt.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),nt.get(A.texture).__webglTexture=B,nt.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let Y=nt.get(A);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Y=0){V=A,U=B,F=Y;let q=null,X=!1,Ie=!1;if(A){let $e=nt.get(A);if($e.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(k.FRAMEBUFFER,$e.__webglFramebuffer),se.copy(A.viewport),le.copy(A.scissor),_e=A.scissorTest,Me.viewport(se),Me.scissor(le),Me.setScissorTest(_e),H=-1;return}else if($e.__webglFramebuffer===void 0)ot.setupRenderTarget(A);else if($e.__hasExternalTextures)ot.rebindTextures(A,nt.get(A.texture).__webglTexture,nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if($e.__boundDepthTexture!==rt){if(rt!==null&&nt.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(A)}}let Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ie=!0);let Ke=nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[B])?q=Ke[B][Y]:q=Ke[B],X=!0):A.samples>0&&ot.useMultisampledRTT(A)===!1?q=nt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?q=Ke[Y]:q=Ke,se.copy(A.viewport),le.copy(A.scissor),_e=A.scissorTest}else se.copy(ye).multiplyScalar(ve).round(),le.copy(Qe).multiplyScalar(ve).round(),_e=at;if(Y!==0&&(q=P),Me.bindFramebuffer(k.FRAMEBUFFER,q)&&Me.drawBuffers(A,q),Me.viewport(se),Me.scissor(le),Me.setScissorTest(_e),X){let $e=nt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,$e.__webglTexture,Y)}else if(Ie){let $e=B;for(let Be=0;Be<A.textures.length;Be++){let Ke=nt.get(A.textures[Be]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Be,Ke.__webglTexture,Y,$e)}}else if(A!==null&&Y!==0){let $e=nt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$e.__webglTexture,Y)}H=-1};function af(A){let B=nt.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=zt.textureFormatReadable(A.format),B.__typeReadable=zt.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Y,q,X,Ie,Ve,$e=0){if(!(A&&A.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Be=Be[Ve]),Array.isArray(Be)&&(Be=Be[0]),Be){let Ke=Me.getBoundFramebuffer(k.READ_FRAMEBUFFER);Me.bindFramebuffer(k.READ_FRAMEBUFFER,Be);try{let rt=A.textures[$e],yt=rt.format,qe=rt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+$e);let _t=af(rt);if(_t.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-q&&Y>=0&&Y<=A.height-X&&k.readPixels(B,Y,q,X,ge.convert(yt),ge.convert(qe),Ie)}finally{Me.bindFramebuffer(k.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(A,B,Y,q,X,Ie,Ve,$e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Be=Be[Ve]),Array.isArray(Be)&&(Be=Be[0]),Be)if(B>=0&&B<=A.width-q&&Y>=0&&Y<=A.height-X){let Ke=Me.getBoundFramebuffer(k.READ_FRAMEBUFFER);Me.bindFramebuffer(k.READ_FRAMEBUFFER,Be);let rt=A.textures[$e],yt=rt.format,qe=rt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+$e);let _t=af(rt);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,an),k.bufferData(k.PIXEL_PACK_BUFFER,Ie.byteLength,k.STREAM_READ),k.readPixels(B,Y,q,X,ge.convert(yt),ge.convert(qe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(k.READ_FRAMEBUFFER,Ke);let jt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await zg(k,jt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,an),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ie),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(an),k.deleteSync(jt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Y=0){let q=Math.pow(2,-Y),X=Math.floor(A.image.width*q),Ie=Math.floor(A.image.height*q),Ve=B!==null?B.x:0,$e=B!==null?B.y:0;ot.setTexture2D(A,0),Me.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Ve,$e,X,Ie),Me.unbindTexture()},this.copyTextureToTexture=function(A,B,Y=null,q=null,X=0,Ie=0){let Ve,$e,Be,Ke,rt,yt,qe,_t,an,jt=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(Y!==null)Ve=Y.max.x-Y.min.x,$e=Y.max.y-Y.min.y,Be=Y.isBox3?Y.max.z-Y.min.z:1,Ke=Y.min.x,rt=Y.min.y,yt=Y.isBox3?Y.min.z:0;else{let It=Math.pow(2,-X);Ve=Math.floor(A.width*It),$e=Math.floor(A.height*It),A.isDataArrayTexture?Be=jt.depth:A.isData3DTexture?Be=Math.floor(jt.depth*It):Be=1,Ke=0,rt=0,yt=0}q!==null?(qe=q.x,_t=q.y,an=q.z):(qe=0,_t=0,an=0);let Ht=ge.convert(B.format),zn=ge.convert(B.type),Ge;B.isData3DTexture?(ot.setTexture3D(B,0),Ge=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ot.setTexture2DArray(B,0),Ge=k.TEXTURE_2D_ARRAY):(ot.setTexture2D(B,0),Ge=k.TEXTURE_2D),Me.activeTexture(k.TEXTURE0),Me.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),Me.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Me.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let ei=Me.getParameter(k.UNPACK_ROW_LENGTH),Dt=Me.getParameter(k.UNPACK_IMAGE_HEIGHT),Ys=Me.getParameter(k.UNPACK_SKIP_PIXELS),Hn=Me.getParameter(k.UNPACK_SKIP_ROWS),vl=Me.getParameter(k.UNPACK_SKIP_IMAGES);Me.pixelStorei(k.UNPACK_ROW_LENGTH,jt.width),Me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,jt.height),Me.pixelStorei(k.UNPACK_SKIP_PIXELS,Ke),Me.pixelStorei(k.UNPACK_SKIP_ROWS,rt),Me.pixelStorei(k.UNPACK_SKIP_IMAGES,yt);let Ss=A.isDataArrayTexture||A.isData3DTexture,Js=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let It=nt.get(A),Pn=nt.get(B),Pi=nt.get(It.__renderTarget),Jt=nt.get(Pn.__renderTarget);Me.bindFramebuffer(k.READ_FRAMEBUFFER,Pi.__webglFramebuffer),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let yn=0;yn<Be;yn++)Ss&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get(A).__webglTexture,X,yt+yn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nt.get(B).__webglTexture,Ie,an+yn)),k.blitFramebuffer(Ke,rt,Ke+Ve,rt+$e,qe,_t,qe+Ve,_t+$e,k.DEPTH_BUFFER_BIT,k.NEAREST);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||nt.has(A)){let It=nt.get(A),Pn=nt.get(B);Me.bindFramebuffer(k.READ_FRAMEBUFFER,z),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,C);for(let Pi=0;Pi<Be;Pi++)Ss?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,X,yt+Pi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,It.__webglTexture,X),Js?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pn.__webglTexture,Ie,an+Pi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pn.__webglTexture,Ie),X!==0?k.blitFramebuffer(Ke,rt,Ke+Ve,rt+$e,qe,_t,qe+Ve,_t+$e,k.COLOR_BUFFER_BIT,k.NEAREST):Js?k.copyTexSubImage3D(Ge,Ie,qe,_t,an+Pi,Ke,rt,Ve,$e):k.copyTexSubImage2D(Ge,Ie,qe,_t,Ke,rt,Ve,$e);Me.bindFramebuffer(k.READ_FRAMEBUFFER,null),Me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Js?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ge,Ie,qe,_t,an,Ve,$e,Be,Ht,zn,jt.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Ge,Ie,qe,_t,an,jt.width,jt.height,Be,Ht,jt.data):k.texSubImage3D(Ge,Ie,qe,_t,an,Ve,$e,Be,Ht,zn,jt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ie,qe,_t,Ve,$e,Ht,zn,jt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ie,qe,_t,jt.width,jt.height,Ht,jt.data):k.texSubImage2D(k.TEXTURE_2D,Ie,qe,_t,Ve,$e,Ht,zn,jt);Me.pixelStorei(k.UNPACK_ROW_LENGTH,ei),Me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Dt),Me.pixelStorei(k.UNPACK_SKIP_PIXELS,Ys),Me.pixelStorei(k.UNPACK_SKIP_ROWS,Hn),Me.pixelStorei(k.UNPACK_SKIP_IMAGES,vl),Ie===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Ge),Me.unbindTexture()},this.initRenderTarget=function(A){nt.get(A).__webglFramebuffer===void 0&&ot.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ot.setTextureCube(A,0):A.isData3DTexture?ot.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ot.setTexture2DArray(A,0):ot.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){U=0,F=0,V=null,Me.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}});var $a,Tp=et(()=>{$a={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var bi,sw,Ap,rw,qs,Pa=et(()=>{ri();bi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sw=new pr(-1,1,1,-1,0,1),Ap=class extends Pt{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},rw=new Ap,qs=class{constructor(e){this._mesh=new bt(rw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var La,Cp=et(()=>{ri();Pa();La=class extends bi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof un?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ms.clone(e.uniforms),this.material=new un({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new qs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var dl,ad,R0=et(()=>{Pa();dl=class extends bi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ad=class extends bi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var od,I0=et(()=>{ri();Tp();Cp();R0();od=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ne);this._width=i.width,this._height=i.height,t=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new La($a),this.copyPass.material.blending=gs,this.timer=new Wo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}dl!==void 0&&(a instanceof dl?i=!0:a instanceof ad&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var ld,$0=et(()=>{ri();Pa();ld=class extends bi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ke}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}});var P0,L0=et(()=>{ri();P0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Da,D0=et(()=>{ri();Pa();Tp();L0();Da=class n extends bi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:Rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new hn(r,a,{type:Rn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new hn(r,a,{type:Rn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=P0;this.highPassUniforms=Ms.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new un({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ms.clone($a.uniforms),this.blendMaterial=new un({uniforms:this.copyUniforms,vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader,premultipliedAlpha:!0,blending:vs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ke,this._oldClearAlpha=1,this._basic=new gi,this._fsQuad=new qs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ne(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new un({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new un({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Da.BlurDirectionX=new ne(1,0);Da.BlurDirectionY=new ne(0,1)});var hl,N0=et(()=>{hl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var cd,U0=et(()=>{ri();Pa();N0();cd=class extends bi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ms.clone(hl.uniforms),this.material=new xa({name:hl.name,uniforms:this.uniforms,vertexShader:hl.vertexShader,fragmentShader:hl.fragmentShader}),this._fsQuad=new qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===Lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_s?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Jo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function Rp(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let d=n[u],h=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,d=[];for(let h=0;h<n.length;++h){let p=n[h].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=F0(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let p=[];for(let y=0;y<a[u].length;++y)p.push(a[u][y][h]);let m=F0(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function F0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?si:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new bn(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,p=u.count;h<p;h++)for(let m=0;m<t;m++){let y=u.getComponent(h,m);o.setComponent(h+d,m,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var aw,I2,O0=et(()=>{ri();aw=new Float64Array(1),I2=new Int32Array(aw.buffer)});function dd(n,e){let[t,i]=ud(256,256);i.fillStyle="#808080",i.fillRect(0,0,256,256);for(let r=0;r<1400;r++){let a=90+Math.random()*80;i.fillStyle=`rgba(${a},${a},${a},0.45)`,r%2?i.fillRect(Math.random()*256,Math.random()*256,12+Math.random()*40,1):i.fillRect(Math.random()*256,Math.random()*256,1,12+Math.random()*40)}let s=new Fs(t);return s.wrapS=s.wrapT=rr,s.repeat.set(n,e),s.anisotropy=8,s}function B0(){let[n,e]=ud(128,256),t=e.createRadialGradient(64,150,0,64,150,64);t.addColorStop(0,"rgba(255,170,70,0.35)"),t.addColorStop(1,"rgba(255,120,30,0)"),e.fillStyle=t,e.fillRect(0,0,128,256),e.beginPath(),e.moveTo(64,72),e.bezierCurveTo(78,112,88,140,82,164),e.bezierCurveTo(76,188,52,188,46,164),e.bezierCurveTo(40,140,52,112,64,72);let i=e.createLinearGradient(0,72,0,186);i.addColorStop(0,"rgba(255,190,90,0.7)"),i.addColorStop(.55,"rgba(255,238,190,1)"),i.addColorStop(1,"rgba(255,150,50,0.85)"),e.fillStyle=i,e.fill();let s=new Fs(n);return s.colorSpace=Yn,s}function k0(){let[n,e]=ud(128,128),t=e.createRadialGradient(64,64,0,64,64,62);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.55,"rgba(255,255,255,0.55)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Fs(n)}function z0(){let[n,e]=ud(512,512);e.fillStyle="#17231c",e.fillRect(0,0,512,512);for(let i=0;i<9e3;i++){let s=Math.random();e.fillStyle=s<.5?"rgba(8,16,12,0.6)":s<.9?"rgba(52,70,50,0.5)":"rgba(120,110,80,0.35)";let r=1+Math.random()*3;e.fillRect(Math.random()*512,Math.random()*512,r,r*.6)}let t=new Fs(n);return t.wrapS=t.wrapT=rr,t.repeat.set(9,9),t.colorSpace=Yn,t.anisotropy=4,t}var ud,Ip=et(()=>{ri();ud=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,[t,t.getContext("2d")]}});function li(n,e,t,{shadow:i=!0,receive:s=!0}={}){let r=new or(n,e,t.length);return t.forEach((a,o)=>{xr.position.set(...a.p),xr.rotation.set(...a.r||[0,0,0]),xr.scale.setScalar(1),typeof a.s=="number"?xr.scale.setScalar(a.s):a.s&&xr.scale.set(...a.s),xr.updateMatrix(),r.setMatrixAt(o,xr.matrix),a.c&&r.setColorAt(o,a.c)}),r.castShadow=i,r.receiveShadow=s,r}function ow(){let n=Ri.width/2,e=.09,{z0:t,z1:i,top:s}=Ri,r=[],a=(E,S,x,v,_)=>{for(let w=0;w<_;w++){let $=w/_;r.push([E[0]+(S[0]-E[0])*$,E[1]+(S[1]-E[1])*$,x,v])}},o=(E,S,x)=>{for(let v=0;v<8;v++){let _=x+v/8*(Math.PI/2);r.push([E+Math.cos(_)*e,S+Math.sin(_)*e,Math.cos(_),Math.sin(_)])}};a([-n+e,t],[n-e,t],0,1,46),o(n-e,t-e,Math.PI/2-Math.PI/2+Math.PI/2),a([n,t-e],[n,i+e],1,0,420),a([n-e,i],[-n+e,i],0,-1,46),a([-n,i+e],[-n,t-e],-1,0,420);let l=r.length,c=14,u=[],d=[],h=[],p=0;for(let E=0;E<=l;E++){let[S,x,v,_]=r[E%l];E&&(p+=Math.hypot(S-r[(E-1)%l][0],x-r[(E-1)%l][1]));for(let w=0;w<=c;w++){let $=w/c,R=$*.93,L=Math.sin(p*17+Math.sin(p*3.1)*2)*.045*Math.pow($,.8)+Math.sin(p*41)*.008*$,O=(w?.012:0)+$*.05+L;u.push(S+v*O,s-R,x+_*O),d.push(p,R)}}for(let E=0;E<l;E++)for(let S=0;S<c;S++){let x=E*(c+1)+S,v=x+c+1;h.push(x,x+1,v,v,x+1,v+1)}let m=new Pt;m.setAttribute("position",new lt(u,3)),m.setAttribute("uv",new lt(d,2)),m.setIndex(h),m.computeVertexNormals();let y=new ai(Ri.width,t-i,1,1);y.rotateX(-Math.PI/2),y.translate(0,s,(t+i)/2);let f=new An({color:15327956,roughness:.86,bumpMap:dd(1,9),bumpScale:.5,side:Cn}),g=new Un;for(let E of[m,y]){let S=new bt(E,f);S.castShadow=S.receiveShadow=!0,g.add(S)}let M=new bt(new ai(.56,t-i+.3).rotateX(-Math.PI/2).translate(0,s+.004,(t+i)/2),new An({color:2046507,roughness:.95,bumpMap:dd(2,40),bumpScale:.6}));return M.receiveShadow=!0,g.add(M),g}function lw(n){let e=new Un,t=[],i=[],s=[],r=[],a=[],o=[],l=[],c=[],u=Ri.top;for(let f of[-1,1])for(let g of H0){let M=f*.58;t.push({p:[M,u+.004,g]}),i.push({p:[M,u+.016,g]}),s.push({p:[M,u+.042,g],r:[0,f*.22+(kt()-.5)*.14,0]}),r.push({p:[f*.42,u,g-.25]}),a.push({p:[f*.56,u,g-.3],s:.82});for(let E of[.25,.3])o.push({p:[M,u+.008,g+E*1],r:[0,0,0]});l.push({p:[M,u+.008,g-.215]}),c.push({p:[f*.34,u+.038,g+.02],r:[0,f*-Math.PI/2,0]})}e.add(li(Na([[.001,0],[.165,.002],[.2,.012],[.198,.016],[.16,.009],[.001,.008]],40),n.copper,t)),e.add(li(Na([[.001,0],[.095,0],[.14,.022],[.137,.026],[.09,.008],[.001,.008]],40),n.porcelain,i));let d=new vi(.09,.022,.25,6,1,1),h=d.attributes.position;for(let f=0;f<h.count;f++)h.getY(f)>0&&h.setY(f,h.getY(f)+Math.cos(h.getX(f)*60)*.006);d.computeVertexNormals(),e.add(li(d,n.napkin,s));let p=Na([[.001,0],[.05,.003],[.007,.012],[.006,.13],[.02,.145],[.052,.19],[.055,.23],[.045,.285],[.043,.285],[.052,.23],[.048,.19],[.001,.146]],28);e.add(li(p,n.glass,r,{shadow:!1,receive:!1})),e.add(li(Na([[.001,.004],[.042,0],[.052,.14],[.049,.14],[.039,.012],[.001,.012]],28),n.glass,a,{shadow:!1,receive:!1}));let m=new vi(.21,.006,.018);e.add(li(m,n.copper,[...o.filter((f,g)=>!(g%2)),...l]));let y=new vi(.11,.072,.004).rotateX(-.25);return e.add(li(y,n.porcelain,c)),e}function cw(n){let e=new Un,t=[],i=[],s=[],r=[],a=[],o=Ri.top,l=0;for(let d=3.2;d>Ri.z1+.5;d-=.62,l++){let h=(l%2?1:-1)*(.12+kt()*.08),p=[.34,.5,.26,.44][l%4];t.push({p:[h,o,d],s:[1,p/.34,1]});let m=o+.2*(p/.34),y=.19+kt()*.1;i.push({p:[h,m+y/2,d],s:[1,y,1]}),s.push([h,m+y+.052,d])}for(let d=0;d<40;d++){let h=(kt()<.5?-1:1)*(.24+kt()*.07),p=3.6-kt()*13.6;r.push({p:[h,o+.026,p]}),s.push([h,o+.078,p,.55])}e.add(li(Na([[.001,0],[.072,.004],[.06,.016],[.016,.03],[.011,.09],[.022,.105],[.011,.12],[.012,.175],[.03,.19],[.03,.2],[.001,.2]],24),n.copper,t)),e.add(li(new Os(.019,.019,1,16),n.wax,i,{shadow:!1,receive:!1})),e.add(li(Na([[.001,0],[.034,0],[.038,.055],[.034,.055],[.031,.008],[.001,.008]],20).translate(0,-.026,0),n.glass,r,{shadow:!1})),e.add(li(new Os(.026,.026,.03,14),n.wax,r.map(d=>({p:[d.p[0],d.p[1]-.008,d.p[2]]})),{shadow:!1}));let c=B0(),u=s.map(([d,h,p,m=1],y)=>{let f=new yo(new da({map:c,transparent:!0,depthWrite:!1,blending:vs,color:new ke(1.9,1.6,1.3)}));return f.position.set(d,h,p),f.scale.set(.1*m,.2*m,1),f.userData={s:m,phase:y*1.7},e.add(f),f});for(let d of[2.6,.4,-2.2,-5,-8.2]){let h=new hr(16751173,1.2,4.2,1.6);h.position.set(0,o+.8,d),h.userData={phase:d*3.1},e.add(h),a.push(h)}return{group:e,sprites:u,lights:a}}function uw(){let n=new es;n.moveTo(0,0),n.quadraticCurveTo(.045,.035,0,.13),n.quadraticCurveTo(-.045,.035,0,0);let e=new ur(n,5),t=e.attributes.position;for(let i=0;i<t.count;i++)t.setZ(i,Math.abs(t.getX(i))*.5-t.getY(i)*t.getY(i)*1.6);return e.computeVertexNormals(),e}function dw(){let n=[];return[[6,.052,.35],[6,.04,.75],[5,.028,1.15]].forEach(([t,i,s],r)=>{for(let a=0;a<t;a++){let o=new Ci(i,10,6,0,Math.PI,0,Math.PI/2);o.scale(1,.32,1.05),o.translate(0,0,i*.55),o.rotateX(-s),o.rotateY(a/t*Math.PI*2+r*.5),n.push(o)}}),n.push(new Ci(.014,8,6)),Rp(n)}function hw(n){let e=new Un,t=[],i=[],s=[5007946,7177574,3099187,9083772,3889727].map(o=>new ke(o)),r=[16183266,15983567,16447472,14262906,12087370].map(o=>new ke(o)),a=Ri.top;for(let o=0;o<2600;o++){let l=Ri.z0-.5-kt()*(Ri.z0-Ri.z1-.8),c=.55+.45*Math.sin(l*2.4),u=(kt()-.5)*(.22+c*.26)+Math.sin(l*1.3)*.05,d=kt()*kt()*(.06+c*.11);t.push({p:[u,a+.012+d,l],r:[-Math.PI/2+(kt()-.5)*1.3,(kt()-.5)*.9,kt()*Math.PI*2],s:.6+kt()*.8,c:s[kt()*s.length|0]})}for(let o=Ri.z0-.85;o>Ri.z1+.4;o-=.42){let l=2+(kt()*4|0);for(let c=0;c<l;c++)i.push({p:[(kt()-.5)*.24,a+.075+kt()*.08,o+(kt()-.5)*.24],r:[(kt()-.5)*.8,kt()*6,(kt()-.5)*.8],s:.55+kt()*.75,c:r[kt()*kt()*r.length|0]})}return e.add(li(uw(),n.leaf,t)),e.add(li(dw(),n.petal,i)),e}function pw(n){let e=[],t=(a,o,l,c,u,d,h=0)=>{let p=new vi(a,o,l);h&&p.rotateX(h),p.translate(c,u,d),e.push(p)},i=(a,o)=>e.push(new ko(new ga(a.map(l=>new D(...l))),24,o,8));e.push(new Os(.22,.215,.04,32).translate(0,.58,0));for(let[a,o]of[[-.16,-.15],[.16,-.15],[-.16,.15],[.16,.15]])i([[a*1.2,0,o*1.25],[a,.3,o],[a*.92,.57,o*.95]],.017);i([[-.17,.58,.14],[-.19,.9,.2],[-.15,1.13,.235],[0,1.19,.25],[.15,1.13,.235],[.19,.9,.2],[.17,.58,.14]],.018),i([[-.17,.62,.16],[.11,.95,.215],[.16,1.1,.232]],.009),i([[.17,.62,.16],[-.11,.95,.215],[-.16,1.1,.232]],.009),t(.02,.02,.34,-.17,.22,0),t(.02,.02,.34,.17,.22,0),t(.34,.02,.02,0,.22,0);let s=Rp(e.map(a=>a.toNonIndexed())),r=[];for(let a of[-1,1])for(let o of H0)r.push({p:[a*(1.16+kt()*.07),0,o+(kt()-.5)*.08],r:[0,a*(Math.PI/2)+(kt()-.5)*.16,0]});return li(s,n.wood,r)}function V0(){let n={copper:new An({color:13073743,metalness:1,roughness:.27}),porcelain:new An({color:15130836,roughness:.46,metalness:.03}),napkin:new An({color:2442543,roughness:.92,bumpMap:dd(1,2),bumpScale:.5}),glass:new zo({color:16777215,metalness:0,roughness:.03,transparent:!0,opacity:.22,envMapIntensity:3.2,clearcoat:1,side:Cn,depthWrite:!1}),wax:new An({color:15853264,roughness:.55,emissive:16752714,emissiveIntensity:.13}),leaf:new An({roughness:.66,side:Cn,envMapIntensity:.6}),petal:new An({roughness:.6,side:Cn,emissive:2759184,emissiveIntensity:.35}),wood:new An({color:4860955,roughness:.42,metalness:.08})},e=new Un,t=cw(n);return e.add(ow(),lw(n),t.group,hw(n),pw(n)),{group:e,sprites:t.sprites,lights:t.lights}}var Ri,H0,$p,kt,xr,Na,G0=et(()=>{ri();O0();Ip();Ri={top:1,width:1.72,z0:4.2,z1:-10.6},H0=Array.from({length:15},(n,e)=>3.45-e*.98),$p=7,kt=()=>($p=$p*16807%2147483647,($p-1)/2147483646),xr=new Tn;Na=(n,e=32)=>new Oo(n.map(([t,i])=>new ne(t,i)),e)});function q0(){let n=Ct*ci,e=new Float32Array(n*3),t=new Float32Array(n*3),i=new Float32Array(n*2),s=new Float32Array(n*3),r=fw/(Ct-1),a=mw/(ci-1),o=3.32,l=Ct/2,c=C=>1-.07*(1-Math.min(1,Math.abs(C-.5)*2.4)),u=C=>Math.sin(C*Math.PI*22+Math.sin(C*9)*1.4)*.085+Math.sin(C*Math.PI*7+.6)*.05;for(let C=0;C<ci;C++)for(let U=0;U<Ct;U++){let F=C*Ct+U,V=U/(Ct-1),H=(V-.5)*W0,G=o-C*a*c(V)-.05*Math.pow(Math.sin(V*Math.PI*6),2)*(C/ci),se=u(V)*(1+1.3*C/ci);e.set([H,G,se],F*3),t.set([H,G,se],F*3),i.set([V,C/(ci-1)],F*2)}let d=e.slice(),h=[],p=(C,U)=>U===l-1&&C>=2;for(let C=0;C<ci-1;C++)for(let U=0;U<Ct-1;U++){if(p(C,U))continue;let F=C*Ct+U;h.push(F,F+Ct,F+1,F+1,F+Ct,F+Ct+1)}let m=new Pt,y=new bn(e,3).setUsage(Ku);m.setAttribute("position",y),m.setAttribute("uv",new bn(i,2));let f=new bn(s,3).setUsage(Ku);m.setAttribute("tangentV",f),m.setIndex(h);let g=[],M=(C,U,F,V)=>{let H=C%Ct,G=U%Ct;Math.min(H,G)<l&&Math.max(H,G)>=l&&Math.floor(C/Ct)>=2||g.push([C,U,F,V])};for(let C=0;C<ci;C++)for(let U=0;U<Ct;U++){let F=C*Ct+U,V=a*c(U/(Ct-1));U<Ct-1&&M(F,F+1,r,1),C<ci-1&&M(F,F+Ct,V,1),U<Ct-1&&C<ci-1&&(M(F,F+Ct+1,Math.hypot(r,V),.12),M(F+1,F+Ct,Math.hypot(r,V),.12)),U<Ct-2&&M(F,F+2,r*2,.05),C<ci-2&&M(F,F+Ct*2,V*2,.14)}let E=Int32Array.from(g,C=>C[0]*3),S=Int32Array.from(g,C=>C[1]*3),x=Float32Array.from(g,C=>C[2]),v=Float32Array.from(g,C=>C[3]*.5),_={uSunDir:{value:new D(-.6,.35,-.7)},uSunColor:{value:new ke(1,.68,.38)},uCandle:{value:new ke(1,.55,.22)},uNight:{value:0},uOpacity:{value:1}},w=new bt(m,new un({vertexShader:gw,fragmentShader:vw,uniforms:_,side:Cn,transparent:!0}));w.frustumCulled=!1,w.renderOrder=5;let $=Math.round(ci*.6),R=[{i:($*Ct+l-1)*3,at:[-1.06,1.93,-.1],dir:-1},{i:($*Ct+l)*3,at:[1.02,2,-.1],dir:1}],L={x:0,y:0,vx:0,vy:0,on:0},O=0;function P(C,U){for(let H=0;H<n;H++){let G=H*3,se=e[G],le=e[G+1],_e=e[G+2],j=(se-t[G])*.975,oe=(le-t[G+1])*.975+-.0017,be=(_e-t[G+2])*.975,ze=i[H*2+1];if(be+=(Math.sin(C*.9+se*1.7+le*1.1)+Math.sin(C*.53-se*2.9)*.6)*34e-5*ze,j+=Math.sin(C*.37+le*2)*8e-5*ze,L.on>.001){let ve=se-L.x,xe=le-O*3.5-L.y,Je=ve*ve+xe*xe;if(Je<1){let ye=(1-Je)**2*L.on;oe+=ye*(.012+Math.max(L.vy,0)*.08),be+=ye*(-.011-Math.abs(L.vx)*.03),j+=ye*(ve*.006+L.vx*.075)}}t[G]=se,t[G+1]=le,t[G+2]=_e,e[G]=se+j,e[G+1]=le+oe,e[G+2]=_e+be}for(let H=0;H<Ct;H++){let G=H*3,se=H/(Ct-1),le=1+O*.18;e[G]=(se-.5)*W0*le,e[G+1]=o+O*3.5-.035*Math.pow(Math.sin(se*Math.PI*9),2),e[G+2]=d[G+2]}for(let H of R)e[H.i]+=(H.at[0]+H.dir*O*.7-e[H.i])*.35,e[H.i+1]+=(H.at[1]+O*3.5-e[H.i+1])*.35,e[H.i+2]+=(H.at[2]-e[H.i+2])*.35;for(let H=0;H<3;H++)for(let G=0;G<E.length;G++){let se=E[G],le=S[G],_e=e[le]-e[se],j=e[le+1]-e[se+1],oe=e[le+2]-e[se+2],be=Math.sqrt(_e*_e+j*j+oe*oe)||1e-6,ze=(be-x[G])/be*v[G],ve=se<Ct*3,xe=le<Ct*3,Je=ve?0:xe?ze*2:ze,ye=xe?0:ve?ze*2:ze;e[se]+=_e*Je,e[se+1]+=j*Je,e[se+2]+=oe*Je,e[le]-=_e*ye,e[le+1]-=j*ye,e[le+2]-=oe*ye}L.on*=Math.pow(.9,U*60),L.vx*=.82,L.vy*=.82}function z(){for(let C=0;C<ci;C++)for(let U=0;U<Ct;U++){let F=(C*Ct+U)*3,V=(Math.max(C-1,0)*Ct+U)*3,H=(Math.min(C+1,ci-1)*Ct+U)*3,G=e[H]-e[V],se=e[H+1]-e[V+1],le=e[H+2]-e[V+2],_e=Math.sqrt(G*G+se*se+le*le)||1;s[F]=G/_e,s[F+1]=se/_e,s[F+2]=le/_e}y.needsUpdate=!0,f.needsUpdate=!0,m.computeVertexNormals()}for(let C=0;C<64;C++)P(C/60,1/60);return z(),{mesh:w,uniforms:_,hand:L,setLift(C){O=C},get lift(){return O},update(C,U){P(C,U),z()},settle(C=60){for(let U=0;U<C;U++)P(U/60,1/60);z()}}}var Ct,ci,fw,W0,mw,gw,vw,X0=et(()=>{ri();Ct=92,ci=60,fw=8.6,W0=5.3,mw=2.7,gw=`
  varying vec3 vN;
  varying vec3 vW;
  varying vec2 vUv;
  varying vec3 vT;
  attribute vec3 tangentV;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vT = normalize(mat3(modelMatrix) * tangentV);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,vw=`
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uCandle;
  uniform float uNight;
  uniform float uOpacity;
  varying vec3 vN;
  varying vec3 vW;
  varying vec2 vUv;
  varying vec3 vT;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }

  void main() {
    vec3 V = normalize(cameraPosition - vW);
    vec3 N = normalize(vN);
    if (dot(N, V) < 0.0) N = -N;
    vec3 L = normalize(uSunDir);
    float ndv = max(dot(N, V), 0.0);

    // Trame du tissu, à peine visible.
    float weave = sin(vUv.x * 1900.0) * sin(vUv.y * 1500.0) * 0.5 + 0.5;
    float grain = hash(floor(vUv * vec2(520.0, 380.0)));

    // Lumière rasante venue de la gauche : elle dessine chaque pli.
    vec3 R = normalize(vec3(-0.86, 0.16, 0.48));
    float fold = smoothstep(-0.12, 0.98, dot(N, R));
    float wrap = max((dot(N, L) + 0.55) / 1.55, 0.0);
    float through = pow(max(dot(-V, L) * 0.6 + 0.4, 0.0), 2.0) * (0.25 + 0.75 * abs(dot(N, L)));

    // Reflet satiné étiré le long de la chaîne (Kajiya-Kay).
    vec3 H = normalize(L + V);
    float th = dot(normalize(vT + N * 0.08), H);
    float sheen = pow(max(sqrt(1.0 - th * th), 0.0), 60.0) * 0.34 * fold;
    vec3 H2 = normalize(normalize(vec3(0.7, 0.5, 0.6)) + V);
    float th2 = dot(normalize(vT - N * 0.12), H2);
    float sheen2 = pow(max(sqrt(1.0 - th2 * th2), 0.0), 14.0) * 0.14;

    float rim = pow(1.0 - ndv, 2.2);
    vec3 ivory = vec3(0.93, 0.885, 0.80);
    vec3 shade = vec3(0.070, 0.115, 0.088);
    vec3 col = mix(shade, ivory * 0.97, clamp(pow(fold, 2.1) * 0.93 + pow(wrap, 2.0) * 0.12, 0.0, 1.0));
    col += uSunColor * through * (0.16 + 0.34 * smoothstep(0.2, 1.0, 1.0 - vUv.y) * 0.4 + 0.3 * pow(vUv.x, 2.0));
    col += uSunColor * sheen;
    col += ivory * sheen2 * fold;
    col += mix(vec3(1.0, 0.86, 0.66), uSunColor, 0.5) * rim * 0.22;
    col *= 0.95 + 0.05 * weave + 0.03 * grain;
    col = mix(col, col * vec3(0.42, 0.45, 0.43) + uCandle * pow(1.0 - vUv.y, 1.0) * 0.07, uNight);

    // Plus opaque dans les plis et en lisière, plus transparent de face.
    float a = mix(0.64, 0.97, pow(1.0 - ndv, 0.75));
    float hem = smoothstep(0.026, 0.018, 1.0 - vUv.y) + smoothstep(0.010, 0.004, abs(vUv.x - 0.5));
    a = clamp(a + hem * 0.3, 0.0, 1.0);
    col += hem * uSunColor * 0.12;
    gl_FragColor = vec4(col, a * uOpacity);
  }
`});function j0(){let n=new Un,e={uSun:{value:hd},uNight:{value:0}},t=new bt(new Ci(60,48,32),new un({uniforms:e,side:kn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:_w}));t.renderOrder=-1,n.add(t);let i=new bt(new ai(90,90).rotateX(-Math.PI/2),new An({map:z0(),roughness:1,color:10135698}));i.receiveShadow=!0,n.add(i);let s=[],r=new Us({color:791567});for(let[p,m,y]of[[2.2,3.85,.72],[-1.2,3.7,.62],[-4.6,3.8,.7],[-8.2,3.65,.6],[-12.4,3.9,.8]]){let f=[];for(let g=0;g<=60;g++){let M=g/60,E=-5.2+M*10.4,S=m-y*(1-(2*M-1)**2);f.push(new D(E,S,p+Math.sin(M*Math.PI)*.35))}n.add(new lr(new Pt().setFromPoints(f),r));for(let g=1;g<60;g+=2)s.push(f[g].clone().add(new D(0,-.045,0)))}let a=new gi({color:new ke(3.2,2,.95)}),o=new or(new Ci(.026,10,8),a,s.length),l=new At;s.forEach((p,m)=>o.setMatrixAt(m,l.makeTranslation(p.x,p.y,p.z))),n.add(o);let c=k0(),u=(p,m,y,f,g)=>{let M=new Float32Array(p*3);for(let v=0;v<p;v++){let _=Math.random()<.5?-1:1;M.set([_*(1.5+Math.random()*13),.3+Math.random()*Math.random()*3.4,f+Math.random()*(g-f)],v*3)}let E=new Pt;E.setAttribute("position",new bn(M,3));let S=new pa({map:c,size:m,color:new ke(1.5,.95,.45),transparent:!0,opacity:y,depthWrite:!1,blending:vs}),x=new So(E,S);return n.add(x),S},d=u(70,.5,.32,-26,-12),h=u(90,.12,.7,-16,-4);return{group:n,skyUniforms:e,setNight(p,m){e.uNight.value=p,d.opacity=.2+p*.3,h.opacity=.45+p*.35+Math.sin(m*1.3)*.05,a.color.setRGB(2.4+p*1.6,1.5+p*.95,.7+p*.45)}}}var hd,_w,Y0=et(()=>{ri();Ip();hd=new D(-.52,.27,-.81).normalize(),_w=`
  uniform vec3 uSun;
  uniform float uNight;
  varying vec3 vP;
  float h(float x) { return fract(sin(x * 91.7) * 4375.85); }
  float noise(float x) { float i = floor(x); float f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h(i), h(i + 1.0), f); }
  void main() {
    vec3 d = normalize(vP);
    float y = d.y;
    vec3 top = mix(vec3(0.022, 0.060, 0.050), vec3(0.004, 0.012, 0.012), uNight);
    vec3 mid = mix(vec3(0.165, 0.215, 0.145), vec3(0.018, 0.038, 0.034), uNight);
    vec3 low = mix(vec3(0.82, 0.50, 0.24), vec3(0.115, 0.085, 0.052), uNight);
    vec3 col = mix(low, mid, smoothstep(-0.02, 0.17, y));
    col = mix(col, top, smoothstep(0.14, 0.62, y));
    float s = max(dot(d, uSun), 0.0);
    col += vec3(1.0, 0.62, 0.28) * (pow(s, 90.0) * 1.3 + pow(s, 9.0) * 0.30) * (1.0 - uNight * 0.93);
    // Lisière d’arbres à l’horizon.
    float a = atan(d.x, -d.z);
    float ridge = 0.03 + noise(a * 11.0 + 4.3) * 0.045 + noise(a * 37.0 + 1.7) * 0.024 + noise(a * 110.0) * 0.006;
    float tree = smoothstep(ridge + 0.012, ridge - 0.012, y);
    vec3 treeCol = mix(vec3(0.030, 0.062, 0.040), vec3(0.006, 0.014, 0.012), uNight);
    treeCol += vec3(0.28, 0.15, 0.05) * pow(s, 14.0) * (1.0 - uNight);
    col = mix(col, treeCol, tree);
    gl_FragColor = vec4(col, 1.0);
  }
`});var Z0={};_l(Z0,{createScene:()=>yw});function bw(n){let e=new Ds;e.background=new ke(924179);let t=(r,a,o,l,c)=>{let u=new bt(new ai(o,l),new gi({color:new ke(r).multiplyScalar(a),side:Cn}));u.position.set(...c),u.lookAt(0,0,0),e.add(u)};t(16754259,7,5,2.6,[-5,2.2,-7]),t(16773596,1.4,8,6,[0,8,2]),t(16766888,1,3,4,[7,2,3]),t(3756351,1,14,4,[0,-3,0]);for(let r=0;r<26;r++)t(16762999,9,.18,.18,[Math.sin(r*2.4)*6,2.5+Math.cos(r*1.7),Math.cos(r*2.4)*6]);let i=new Ta(n),s=i.fromScene(e,.02).texture;return i.dispose(),s}async function yw(n,{still:e=!1}={}){let t=new Aa({canvas:n,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),i=Math.min(window.devicePixelRatio||1,1.5);t.setPixelRatio(i),t.toneMapping=_s,t.toneMappingExposure=1.04,t.shadowMap.enabled=!0,t.shadowMap.type=fr,t.shadowMap.autoUpdate=!1;let s=new Ds;s.fog=new _o(1911326,.026),s.environment=bw(t);let r=new Nn(40,1,.1,140),a=V0(),o=q0();o.mesh.position.z=J0,o.uniforms.uSunDir.value.copy(hd);let l=j0();s.add(l.group,a.group,o.mesh);let c=new Hs(16756322,4.2);c.position.copy(hd).multiplyScalar(16).add(new D(0,0,-3)),c.target.position.set(0,.8,-3),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:4,far:34}),c.shadow.bias=-4e-4,c.shadow.normalBias=.02;let u=new dr(12899008,1780255,.7),d=new Hs(16770244,.85);d.position.set(5,6,8),s.add(c,c.target,u,d);let h=new ne(1,1),p=new hn(1,1,{type:Rn,samples:4}),m=new od(t,p);m.addPass(new ld(s,r));let y=new Da(new ne(256,256),.3,.42,.96);m.addPass(y),m.addPass(new cd);let f=new La(xw);m.addPass(f);let g=0,M=0,E=!1,S=0,x=0,v=e?1:0,_=!0,w=0,$=0,R=0,L=0,O=0,P=new ne,z=new ne;function C(){let J=n.clientWidth||window.innerWidth,te=n.clientHeight||window.innerHeight;h.set(J,te),t.setPixelRatio(i),t.setSize(J,te,!1),m.setPixelRatio(i),m.setSize(J,te),r.aspect=J/te,e&&_e(0)}let U=new ke().setRGB(.003,.008,.008),F=new D,V=new D,H=new D,G=J=>J*J*(3-2*J);function se(){let J=Math.min(Pp.length-2,Math.max(0,Math.floor(g))),te=G(Math.min(1,Math.max(0,g-J))),De=Pp[J],pe=Pp[J+1];r.position.copy(F.set(...De.p)).lerp(V.set(...pe.p),te),H.set(...De.t).lerp(V.set(...pe.t),te);let Ze=r.aspect<.9;r.fov=Ze?56:r.aspect<1.35?46:40,Ze&&r.position.sub(H).multiplyScalar(1.04).add(H),r.position.x+=P.x*.22,r.position.y+=P.y*.1,r.lookAt(H);let We=Ze?0:Fn.lerp(De.shift,pe.shift,te);return r.setViewOffset(h.x,h.y,h.x*We,0,h.x,h.y),r.updateProjectionMatrix(),Fn.lerp(De.night,pe.night,te)}function le(){let J=E?.66:0;return g<.08?J:g<.8?Fn.lerp(J,1.05,G((g-.08)/.72)):g<3.3?1.05:Fn.lerp(1.05,.56,G(Math.min(1,(g-3.3)/.7)))}function _e(J){R+=J,v=Math.min(1,v+J/2.2),g=e?Math.round(M):g+(M-g)*Math.min(1,J*4.2),P.lerp(z,Math.min(1,J*2));let te=se();c.intensity=4.2*(1-te*.88),c.color.setRGB(1,Fn.lerp(.43,.26,te),Fn.lerp(.13,.14,te)),u.intensity=.7-te*.42,d.intensity=.85-te*.62,s.environmentIntensity=.62-te*.3,s.fog.color.setRGB(.014,.024,.015).lerp(U,te),l.setNight(te,R);for(let pe of a.lights)pe.intensity=(.4+te*1.35)*(1+Math.sin(R*9+pe.userData.phase)*.06+Math.sin(R*23+pe.userData.phase)*.03);for(let pe of a.sprites){let Ze=1+Math.sin(R*11+pe.userData.phase)*.07+Math.sin(R*5.3+pe.userData.phase*2)*.05;pe.scale.set(.1*pe.userData.s*(2-Ze),.2*pe.userData.s*Ze,1)}x=Math.max(0,x-J*.11-x*J*.28);let De=le()+(g<.2?x:0);S=e?De:S+(De-S)*Math.min(1,J*2.6),o.setLift(S),o.uniforms.uNight.value=te,o.mesh.visible=S<1.02,o.mesh.visible&&(e?o.settle(50):(v<1&&g<.1&&(o.hand.x=-1.7+v*3.6,o.hand.y=1.05+Math.sin(v*Math.PI)*.45,o.hand.vx=.012,o.hand.vy=.01,o.hand.on=Math.sin(v*Math.PI)*.8),o.update(R,Math.min(J,1/30)||1/60))),f.uniforms.uTime.value=e?0:R,m.render()}function j(J){w=requestAnimationFrame(j);let te=Math.min(.05,(J-($||J))/1e3);$=J,_e(te),O++,L+=te,O===90&&(L/O>.026&&i>.75&&(i=Math.max(.75,i-.35),C()),O=0,L=0)}let oe=()=>{e||w||!_||document.hidden||($=0,w=requestAnimationFrame(j))},be=()=>{cancelAnimationFrame(w),w=0},ze=new qo,ve=new mi(new D(0,0,1),-J0),xe=new ne,Je=new D,ye=null;function Qe(J){!_||e||(xe.set(J.clientX/window.innerWidth*2-1,-(J.clientY/window.innerHeight)*2+1),z.copy(xe),ze.setFromCamera(xe,r),ze.ray.intersectPlane(ve,Je)&&(ye&&(o.hand.vx=Fn.clamp(o.hand.vx+(Je.x-ye.x)*.12,-.035,.035),o.hand.vy=Fn.clamp(o.hand.vy+(Je.y-ye.y)*.12,-.035,.035)),ye&&(x=Math.min(.42,x+Math.min(.2,ye.distanceTo(Je))*.11)),ye=ye||new D,ye.copy(Je),o.hand.x=Je.x,o.hand.y=Je.y,o.hand.on=1,v=1))}let at=()=>{ye=null,z.set(0,0)},K=()=>document.hidden?be():oe();return window.addEventListener("pointermove",Qe,{passive:!0}),window.addEventListener("pointerdown",Qe,{passive:!0}),window.addEventListener("pointerup",at,{passive:!0}),window.addEventListener("pointercancel",at,{passive:!0}),window.addEventListener("resize",C),document.addEventListener("visibilitychange",K),C(),t.setRenderTarget(p),await t.compileAsync(s,r).catch(()=>{}),t.setRenderTarget(null),t.shadowMap.needsUpdate=!0,_e(e?0:1/60),oe(),{setProgress(J){if(e&&Math.round(J)===Math.round(M)){M=J;return}M=J,e&&_e(0)},setRevealed(J){E=J,e&&_e(0)},setActive(J){_=J,J?(C(),oe()):be()}}}var J0,Pp,xw,K0=et(()=>{ri();I0();$0();D0();U0();Cp();G0();X0();Y0();J0=6.6,Pp=[{p:[0,2.2,9.7],t:[0,1.22,-1],shift:0,night:0},{p:[2.35,2.35,3.7],t:[-.3,.95,-1.5],shift:-.19,night:.08},{p:[.1,8.4,1.6],t:[0,.9,-2.5],shift:-.21,night:.34},{p:[-3.5,1.95,1.9],t:[.25,1.05,-2.8],shift:.2,night:.68},{p:[.7,2.45,10.3],t:[0,1.32,-2],shift:-.2,night:.94}],xw={uniforms:{tDiffuse:{value:null},uTime:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    varying vec2 vUv;
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float d = distance(vUv * vec2(1.15, 1.0), vec2(0.575, 0.52));
      c *= 1.0 - smoothstep(0.34, 0.86, d) * 0.55;
      c = mix(c, c * vec3(0.92, 1.03, 0.98) + vec3(0.004, 0.012, 0.008), 1.0 - smoothstep(0.0, 0.45, dot(c, vec3(0.33))));
      float n = fract(sin(dot(vUv + fract(uTime), vec2(12.9898, 78.233))) * 43758.5453);
      c += (n - 0.5) * 0.022;
      gl_FragColor = vec4(c, 1.0);
    }
  `}});function pd(n,e){let t=n.tarifs.reduce((s,r)=>s+r.price,0)||1,i=0;return n.tarifs.map((s,r)=>{let a=r===n.tarifs.length-1?e-i:Math.round(e*s.price/t);i+=a;let o=n.cat==="Traiteur"?/vin|champagne|boisson/i.test(s.label)?20:10:20;return{label:s.label,value:a,rate:o,tva:a-Math.round(a/(1+o/100))}})}function Lw({kind:n,refId:e,data:t,e:i}){var a,o,l;if(n==="facture"||n==="recu"){let c=t.payments.find(m=>m.id===e),u=os(c.amount),d=c.bookingId&&t.bookings.find(m=>m.id===c.bookingId),h=d&&Tt(t,d.vendorId),p=n==="facture";return b`
      <${Xs} title=${p?"Facture":"Reçu"} num=${p?c.num:c.num?`Sur facture ${c.num}`:""} date=${Nt(p?c.issued:c.paidAt)} ...${Mr} to=${i} />
      <p class="paper-object">Mariage du ${Ot(i.date)}, ${i.venue}.</p>
      ${h?b`<${Np} showTva rows=${[{label:`${c.label} (encaissé pour ${h.name})`,value:c.amount,rate:h.cat==="Traiteur"?10:20,tva:c.amount-Math.round(c.amount/(h.cat==="Traiteur"?1.1:1.2))}]} total=${c.amount} />`:b`<${Np} showTva rows=${[{label:c.label,value:c.amount,rate:20,tva:u.tva}]} total=${c.amount} />`}
      <p class="paper-note">${c.paidAt?`Réglé le ${Nt(c.paidAt)} par ${c.method.toLowerCase()}. Solde de cette pièce : ${ae(0)}.`:`À régler avant le ${Nt(c.due)}. Aucun escompte pour paiement anticipé.`}</p>
      <p class="paper-fine">Document de démonstration, sans valeur comptable.</p>`}if(n==="devis"||n==="presta"){let c=t.bookings.find(p=>p.id===e),u=Tt(t,c.vendorId),d=pd(u,c.amount),h=_n(t,i.id).filter(p=>p.bookingId===c.id);return b`
      <${Xs} title=${n==="devis"?"Devis":"Contrat de prestation"} num=${`${n==="devis"?"D":"C"}-${u.id.slice(1).padStart(2,"0")}-${c.id.replace(/\D/g,"").slice(0,4).padStart(3,"0")}`} date=${Nt(n==="devis"?c.createdAt:c.answeredAt)} from=${u.name} sub=${`${u.contact}. ${u.tel}, ${u.email}`} to=${i} />
      <p class="paper-object">${c.cat} pour le mariage du ${Ot(i.date)}, ${i.venue}. ${u.note}</p>
      <${Np} rows=${d} total=${c.amount} showTva />
      <p class="paper-note">Acompte de 30\u00a0% à la validation, solde quinze jours avant la date.${n==="devis"?" Devis valable un mois.":""}</p>
      ${n==="presta"&&b`<ul class="paper-list">${h.map(p=>b`<li>${p.label.split(", ").at(-1)==="acompte"?"Acompte":"Solde"} : ${ae(p.amount)}, ${p.paidAt?`réglé le ${Nt(p.paidAt)}`:`dû le ${Nt(p.due)}`}</li>`)}</ul><${iv} left="Le prestataire" right="Les mariés" />`}
      <p class="paper-fine">Document de démonstration, sans valeur juridique.</p>`}if(n==="contrat"||n==="avenant"){let c=Vi.contrats.find(d=>d.id===`c-${i.formule}`),u=_n(t,i.id).filter(d=>d.bookingId===null&&d.paidAt).reduce((d,h)=>d+h.amount,0);return b`
      <${Xs} title=${n==="contrat"?c.nom:"Avenant d’annulation"} num=${`Dossier ${i.id.toUpperCase()}`} date=${Nt(n==="contrat"?i.signed:new Date(Date.now()-39*864e5).toISOString().slice(0,10))} ...${Mr} to=${i} />
      <p class="paper-object">Mariage prévu le ${Ot(i.date)}, ${i.venue}. Formule « ${on(i.formule).nom} », honoraires ${ae(i.honoraires)} TTC.</p>
      ${n==="contrat"?b`<ol class="paper-articles">${c.articles.map((d,h)=>b`<li><h4>Article ${h+1}</h4><p>${d}</p></li>`)}</ol>`:b`<p class="paper-note">Les mariés annulent le mariage. La maison conserve l’acompte d’honoraires versé, soit ${ae(u)}. Aucun autre versement n’est dû à la maison. Les prestataires ont été prévenus ; les sommes récupérées auprès d’eux sont reversées intégralement aux mariés.</p>`}
      <${iv} left="Maison Célandre" right="Les mariés" />
      <p class="paper-fine">Document de démonstration, sans valeur juridique.</p>`}if(n==="cr"){let c=t.appointments.find(u=>u.id===e);return b`
      <${Xs} title="Compte rendu" num=${c.title} date=${`${Nt(c.date)}, ${c.time}`} ...${Mr} />
      <p class="paper-object">${Oe(i)}. Rédigé par ${(a=wt(t,c.who))==null?void 0:a.name}. Lieu : ${c.place}.</p>
      <p class="paper-text">${c.report}</p>
      <p class="paper-fine">Les mariés peuvent répondre depuis leur rubrique Échanges.</p>`}if(n==="avoir"){let c=t.credits.find(d=>d.id===e),u=Tt(t,c.vendorId);return b`
      <${Xs} title=${c.status==="accorde"?"Avoir":"Demande d’avoir"} num=${u.name} date=${Nt(c.date)} ...${Mr} to=${i} />
      <p class="paper-object">${c.label}.</p>
      <p class="paper-amount">${ae(c.amount)}</p>
      <p class="paper-note">${c.status==="accorde"?"Accordé par le prestataire et reversé aux mariés.":"En attente de l’accord du prestataire. Le solde concerné reste suspendu."}</p>`}let s=cn(t,i);if(n==="traiteur"){let u=qn(t,i.id).filter(d=>d.rsvp==="oui").filter(d=>d.regime!=="Aucun");return b`
      <${Xs} title="Fiche traiteur" num=${Oe(i)} date=${Nt(i.date)} ...${Mr} />
      <p class="paper-amount">${Mt(s.couverts,"couvert")}</p>
      <p class="paper-object">${s.oui} invités dont ${Mt(s.enfants,"enfant")}, et ${s.presta} personnes de l’équipe.</p>
      <h4>Menu retenu</h4>
      <ul class="paper-list">${Object.entries(Cr).map(([d,h])=>b`<li><b>${h}.</b> ${Pl[d][i.menu[d]]}</li>`)}</ul>
      <h4>Assiettes adaptées (${u.length})</h4>
      <table class="paper-table"><thead><tr><th>Invité</th><th>Table</th><th>Régime</th><th>Consigne</th></tr></thead>
        <tbody>${u.map(d=>{var h;return b`<tr><td>${d.name}</td><td>${((h=i.tables.find(p=>p.id===d.tableId))==null?void 0:h.name)||"à placer"}</td><td>${d.regime}</td><td>${Ll[d.regime]}</td></tr>`})}</tbody></table>`}if(n==="deroule")return b`
      <${Xs} title="Feuille de route" num=${Oe(i)} date=${Ot(i.date)} ...${Mr} />
      <p class="paper-object">${i.venue}. Référent : ${(o=wt(t,i.lead))==null?void 0:o.name}, ${(l=wt(t,i.lead))==null?void 0:l.tel}.</p>
      <table class="paper-table"><thead><tr><th>Heure</th><th>Moment</th><th>Lieu</th><th>Qui mène</th></tr></thead>
        <tbody>${[...i.jourj].sort((c,u)=>c.t-u.t).map(c=>b`<tr><td class="num">${Ut(c.t)}</td><td>${c.titre}${c.note?b`<br /><small>${c.note}</small>`:""}</td><td>${c.lieu}</td><td>${c.who}</td></tr>`)}</tbody></table>
      <p class="paper-note"><b>En cas de pluie.</b> ${Rs(i)}</p>`;let r=i.tables.map(c=>({t:c,here:qn(t,i.id).filter(u=>u.tableId===c.id&&u.rsvp!=="non")})).filter(c=>c.here.length);return b`
    <${Xs} title="Cartons de table" num=${Oe(i)} date=${Nt(i.date)} ...${Mr} />
    <div class="cards">${r.flatMap(({t:c,here:u})=>u.map(d=>b`<div class="place-card"><strong>${d.name}</strong><span>${c.name}</span></div>`))}</div>`}function Dw({kind:n,refId:e,eventId:t}){let{data:i}=Te(),s=we(i,t);return s?b`
    <${Wt} title="Document" onClose=${Ye} wide>
      <article class="paper"><${Lw} kind=${n} refId=${e} data=${i} e=${s} /></article>
      <div class="modal-actions"><button class="btn ghost" onClick=${()=>window.print()}>${Le({n:"print",size:16})} Imprimer</button><button class="btn primary" onClick=${Ye}>Fermer</button></div>
    <//>`:null}var Rt,Xs,Mr,iv,Np,ki=et(()=>{Ft();Gt();Yt();Bt();Sn();en();Rt=(n,e,t)=>$t(()=>b`<${Dw} kind=${n} refId=${e} eventId=${t} />`);Xs=({title:n,num:e,date:t,from:i,sub:s,to:r})=>b`
  <header class="paper-head">
    <div><p class="paper-brand">${i}</p><p class="paper-sub">${s}</p></div>
    <div class="paper-ref"><h3>${n}</h3><p>${e}</p><p>${t}</p></div>
  </header>
  ${r&&b`<p class="paper-to"><span>À l’attention de</span><strong>${r.a} et ${r.b}</strong>${r.email}<br />${r.tel}</p>`}`,Mr={from:"Maison Célandre",sub:"14, rue des Tanneurs, 60300 Senlis. 01 99 00 10 00, bonjour@celandre.example"},iv=({left:n,right:e})=>b`<div class="paper-sign"><p>${n}<span></span></p><p>${e}<span></span></p></div>`,Np=({rows:n,total:e,showTva:t})=>b`
  <table class="paper-table">
    <thead><tr><th>Désignation</th>${t&&b`<th class="num">TVA</th>`}<th class="num">Montant TTC</th></tr></thead>
    <tbody>${n.map(i=>b`<tr><td>${i.label}</td>${t&&b`<td class="num">${i.rate}\u00a0%</td>`}<td class="num">${ae(i.value)}</td></tr>`)}</tbody>
    <tfoot>
      <tr><td colspan=${t?2:1}>Total hors taxes</td><td class="num">${ae(e-n.reduce((i,s)=>i+s.tva,0))}</td></tr>
      <tr><td colspan=${t?2:1}>TVA</td><td class="num">${ae(n.reduce((i,s)=>i+s.tva,0))}</td></tr>
      <tr class="sum"><td colspan=${t?2:1}>Total TTC</td><td class="num">${ae(e)}</td></tr>
    </tfoot>
  </table>`});function md({event:n,mine:e}){let[t,i]=me("afaire"),s=Dn(n).filter(c=>!e||c.who==="maries"),r=s.filter(c=>t==="tout"?!0:t==="fait"?c.doneOn:!c.doneOn),a={afaire:s.filter(c=>!c.doneOn).length,fait:s.filter(c=>c.doneOn).length,tout:s.length},o=[];for(let c of r){let u=Math.round((new Date(n.date)-new Date(c.due))/864e5),d=c.late?"En retard":u<0?"Après le mariage":u<=30?"Le dernier mois":u<=90?"De trois mois à un mois avant":u<=180?"De six à trois mois avant":"Plus de six mois avant",h=o.find(p=>p.label===d);h||o.push(h={label:d,items:[]}),h.items.push(c)}o.sort((c,u)=>c.label==="En retard"?-1:u.label==="En retard"?1:0);let l=()=>$t(()=>b`<${Nw} event=${n} mine=${e} />`);return b`
    <div class="toolbar">
      <div class="seg" role="group" aria-label="Filtrer les tâches">
        ${[["afaire","À faire"],["fait","Faites"],["tout","Toutes"]].map(([c,u])=>b`<button aria-pressed=${t===c} onClick=${()=>i(c)}>${u} <b>${a[c]}</b></button>`)}
      </div>
      <button class="btn ghost small" onClick=${l}>${Le({n:"plus",size:15})} Ajouter une tâche</button>
    </div>
    ${!r.length&&b`<${qt} title="Rien à afficher">${t==="afaire"?"Toutes les tâches de cette liste sont faites.":"Aucune tâche dans ce filtre."}<//>`}
    ${o.map(c=>b`
      <section class="task-group" key=${c.label}>
        <h3 class=${c.label==="En retard"?"late":""}>${c.label}</h3>
        <ul class="rows">
          ${c.items.map(u=>b`
            <li class=${`task${u.doneOn?" done":""}`} key=${u.id}>
              <label class="check">
                <input type="checkbox" checked=${!!u.doneOn} onChange=${()=>{Ce(d=>Pr(d,n.id,u.id)),Ae(u.doneOn?"Tâche rouverte.":"Tâche faite.",{undoable:!0})}} />
                <span class="box">${Le({n:"check",size:14})}</span>
                <span class="task-title">${u.title}<small>${u.cat}${e?"":u.who==="maries"?", à la charge des mariés":", à notre charge"}${u.tight?", échéance resserrée":""}</small></span>
              </label>
              <span class=${`task-due${u.late?" late":""}`}>${Xe(u.due)}<small>${u.doneOn?"fait":Mn(u.due)}</small></span>
              ${u.custom&&b`<button class="icon-btn" aria-label=${`Supprimer « ${u.title} »`} onClick=${()=>{Ce(d=>{let h=we(d,n.id);h.taskExtra=h.taskExtra.filter(p=>p.id!==u.id),delete h.done[u.id]}),Ae("Tâche supprimée.",{undoable:!0})}}>${Le({n:"trash",size:16})}</button>`}
            </li>`)}
        </ul>
      </section>`)}`}function Nw({event:n,mine:e}){let t=Qt({title:"",due:n.date>re()?re():n.date,who:e?"maries":"maison"},i=>({title:i.title.trim().length<3?"Décrivez la tâche.":null,due:i.due?null:"Une échéance."}));return b`
    <${Wt} title="Nouvelle tâche" onClose=${Ye} small>
      <form noValidate onSubmit=${t.submit(i=>{Ce(s=>{we(s,n.id).taskExtra.push({id:St("t"),title:i.title.trim(),due:i.due,who:i.who,cat:"Ajoutée"})}),Ye(),Ae("Tâche ajoutée.",{undoable:!0})})}>
        <div class="grid">
          <${fe} label="Tâche" error=${t.errors.title} wide><input ...${t.bind("title")} /><//>
          <${fe} label="Échéance" error=${t.errors.due}><input type="date" ...${t.bind("due")} /><//>
          ${!e&&b`<${fe} label="Qui s’en charge"><select ...${t.bind("who")}><option value="maison">La maison</option><option value="maries">Les mariés</option></select><//>`}
        </div>
        <div class="modal-actions"><button type="button" class="btn ghost" onClick=${Ye}>Annuler</button><button class="btn primary">Ajouter</button></div>
      </form>
    <//>`}function gd({event:n,editable:e}){let{data:t}=Te(),i=Wn(t,n),s=(a,o)=>{var u;let l=o.trim()===""?0:wi(o);if(l===null){Ae("Montant non reconnu.",{tone:"bad"});return}((u=n.postes.find(d=>d.cat===a))==null?void 0:u.prevu)!==l&&(Ce(d=>{we(d,n.id).postes.find(h=>h.cat===a).prevu=l}),Ae("Poste mis à jour.",{undoable:!0}))},r=i.engage-i.budget;return b`
    <div class="figures">
      <div><span>Budget fixé</span><strong>${ae(i.budget)}</strong></div>
      <div><span>Engagé</span><strong>${ae(i.engage)}</strong></div>
      <div><span>Déjà payé</span><strong>${ae(i.paye)}</strong></div>
      <div class=${r>0?"bad":""}><span>${r>0?"Dépassement":"Encore disponible"}</span><strong>${ae(Math.abs(i.disponible))}</strong></div>
    </div>
    <div class="stack" role="img" aria-label=${`Engagé ${ae(i.engage)}, proposé ${ae(i.propose)}, sur un budget de ${ae(i.budget)}`}>
      <i class="paid" style=${`width:${100*i.paye/Math.max(i.budget,i.engage+i.propose)}%`}></i>
      <i class="eng" style=${`width:${100*(i.engage-i.paye)/Math.max(i.budget,i.engage+i.propose)}%`}></i>
      <i class="prop" style=${`width:${100*i.propose/Math.max(i.budget,i.engage+i.propose)}%`}></i>
    </div>
    <p class="legend"><span><i class="paid"></i>Payé</span><span><i class="eng"></i>Engagé, reste à payer</span><span><i class="prop"></i>En attente de validation (${ae(i.propose)})</span></p>
    <div class="table-wrap">
      <table class="data budget">
        <thead><tr><th scope="col">Poste</th><th scope="col" class="num">Prévu</th><th scope="col" class="num">Engagé</th><th scope="col" class="num">Payé</th><th scope="col">Consommé</th></tr></thead>
        <tbody>
          ${i.rows.map(a=>b`
            <tr key=${a.cat}>
              <th scope="row">${a.cat}${a.propose>0&&b`<small>${ae(a.propose)} à valider</small>`}
                <span class="quotes">${t.bookings.filter(o=>o.eventId===n.id&&o.cat===a.cat&&o.status!=="refuse").map(o=>b`<button onClick=${()=>Rt("devis",o.id,n.id)}>${t.vendors.find(l=>l.id===o.vendorId).name}</button>`)}${a.cat===Ar&&b`<button onClick=${()=>Rt("contrat",n.id,n.id)}>Contrat d’honoraires</button>`}</span></th>
              <td class="num" data-label="Prévu">${e&&a.cat!==Ar?b`<input class="input money" inputmode="decimal" aria-label=${`Budget prévu, ${a.cat}`} value=${(a.prevu/100).toLocaleString("fr-FR")} onChange=${o=>s(a.cat,o.target.value)} />`:ae(a.prevu)}</td>
              <td class=${`num${a.engage>a.prevu?" bad":""}`} data-label="Engagé">${ae(a.engage)}</td>
              <td class="num" data-label="Payé">${ae(a.paye)}</td>
              <td class="gauge"><${As} value=${a.engage} max=${a.prevu||a.engage||1} /></td>
            </tr>`)}
        </tbody>
        <tfoot><tr><th scope="row">Total</th><td class="num" data-label="Prévu">${ae(i.prevu)}</td><td class="num" data-label="Engagé">${ae(i.engage)}</td><td class="num" data-label="Payé">${ae(i.paye)}</td><td></td></tr></tfoot>
      </table>
    </div>`}function Up({payments:n,role:e,showEvent:t}){let{data:i}=Te();return n.length?b`
    <ul class="rows payments">
      ${n.map(s=>{let r=En(s),a=we(i,s.eventId);return b`
          <li key=${s.id}>
            <span class="pay-main"><strong>${s.label}</strong><small>${t?`${a.a.split(" ")[0]} et ${a.b.split(" ")[0]}, `:""}${s.paidAt?`réglé le ${Nt(s.paidAt)}, ${s.method.toLowerCase()}`:`échéance le ${Nt(s.due)}`}</small></span>
            <span class="pay-amount">${ae(s.amount)}</span>
            <${wn} tone=${sv[r][0]}>${sv[r][1]}<//>
            <span class="pay-action">
              ${s.paidAt?b`<button class="btn ghost small" onClick=${()=>Rt("recu",s.id,s.eventId)}>Reçu</button>`:b`${s.num&&b`<button class="btn ghost small" onClick=${()=>Rt("facture",s.id,s.eventId)}>Facture</button>`}<button class=${`btn small ${r==="retard"||r==="proche"?"primary":"ghost"}`} onClick=${()=>$t(()=>b`<${Uw} id=${s.id} role=${e} />`)}>${e==="maries"?"Régler":"Encaisser"}</button>`}
            </span>
          </li>`})}
    </ul>`:b`<${qt} title="Aucune échéance">Rien à régler pour ce filtre.<//>`}function Uw({id:n,role:e}){let{data:t}=Te(),i=t.payments.find(a=>a.id===n),[s,r]=me(e==="maries"?"Carte":"Virement");return i?b`
    <${Wt} title=${e==="maries"?"Régler une échéance":"Noter un encaissement"} onClose=${Ye} small>
      <p class="modal-text">${i.label}</p>
      <p class="big-amount">${ae(i.amount)}</p>
      <${fe} label="Moyen de paiement">
        <select value=${s} onChange=${a=>r(a.target.value)}>${["Carte","Virement","Chèque"].map(a=>b`<option value=${a}>${a}</option>`)}</select>
      <//>
      <p class="sim">Paiement simulé : aucune somme n’est débitée et aucune coordonnée bancaire n’est demandée.</p>
      <div class="modal-actions">
        <button class="btn ghost" onClick=${Ye}>Annuler</button>
        <button class="btn primary" data-autofocus onClick=${()=>{Ce(a=>um(a,n,s)),Ye(),Ae(`Paiement simulé de ${ae(i.amount)} enregistré.`,{undoable:!0})}}>${e==="maries"?"Simuler le paiement":"Enregistrer"}</button>
      </div>
    <//>`:null}function vd({event:n,role:e}){let{data:t}=Te(),i=_n(t,n.id),s=i.filter(a=>!a.paidAt),r=a=>a.reduce((o,l)=>o+l.amount,0);return b`
    <div class="figures">
      <div><span>Réglé</span><strong>${ae(r(i.filter(a=>a.paidAt)))}</strong></div>
      <div><span>Reste à régler</span><strong>${ae(r(s))}</strong></div>
      <div class=${s.some(a=>En(a)==="retard")?"bad":""}><span>Prochaine échéance</span><strong>${s[0]?Xe(s[0].due):"aucune"}</strong></div>
    </div>
    ${e==="maries"&&b`<p class="sim">Les paiements sont simulés : rien n’est débité.</p>`}
    <${Up} payments=${[...s,...i.filter(a=>a.paidAt)]} role=${e} />`}function _d({event:n}){let{data:e}=Te(),[t,i]=me(""),[s,r]=me("tous"),[a,o]=me(30),l=cn(e,n),c=qn(e,n.id).filter(p=>s==="tous"?!0:s==="regime"?p.regime!=="Aucun":s==="enfants"?p.enfant:s==="nuit"?!!p.heberg:s==="navette"?p.navette:s==="avec"?p.avoid.length:p.rsvp===s).filter(p=>p.name.toLowerCase().includes(t.trim().toLowerCase())).sort((p,m)=>p.name.localeCompare(m.name,"fr")),u=p=>{var m;return(m=n.tables.find(y=>y.id===p))==null?void 0:m.name},d=p=>$t(()=>b`<${Fp} eventId=${n.id} id=${p} />`),h=(p,m)=>{Ce(y=>{let f=y.guests.find(g=>g.id===p.id);f.rsvp=m,m==="non"&&(f.tableId=null)}),Ae(`${p.name} : ${fd[m][1].toLowerCase()}.`,{undoable:!0})};return b`
    <div class="figures">
      <div><span>Invités</span><strong>${l.total}</strong></div>
      <div><span>Viennent</span><strong>${l.oui}</strong></div>
      <div><span>Sans réponse</span><strong>${l.attente}</strong></div>
      <div><span>Couverts à prévoir</span><strong>${l.couverts}</strong><small>dont ${l.presta} pour l’équipe</small></div>
      <div><span>Nuits à prévoir</span><strong>${l.heberg}</strong><small>sur place ou à l’hôtel</small></div>
      <div><span>En navette</span><strong>${l.navette}</strong><small>depuis la gare</small></div>
    </div>
    ${Object.keys(l.regimes).length>0&&b`<p class="regimes">${Object.entries(l.regimes).map(([p,m])=>b`<${wn}>${m} × ${p.toLowerCase()}<//>`)}${l.enfants>0&&b`<${wn}>${Mt(l.enfants,"enfant")}<//>`}</p>`}
    <div class="toolbar">
      <label class="search">${Le({n:"search",size:16})}<span class="vh">Chercher un invité</span><input type="search" placeholder="Chercher un nom" value=${t} onInput=${p=>i(p.target.value)} /></label>
      <select class="input auto" aria-label="Filtrer les invités" value=${s} onChange=${p=>{r(p.target.value),o(30)}}>
        <option value="tous">Tous</option><option value="oui">Viennent</option><option value="attente">Sans réponse</option><option value="non">Ne viennent pas</option><option value="regime">Avec un régime</option><option value="enfants">Enfants</option><option value="nuit">Dorment sur place ou à l’hôtel</option><option value="navette">Prennent la navette</option><option value="avec">Avec une incompatibilité</option>
      </select>
      <button class="btn ghost small" onClick=${()=>Gi("invites",[["Nom","Cercle","Réponse","Régime","Enfant","Table","Nuit","Navette"],...c.map(p=>[p.name,p.groupe,fd[p.rsvp][1],p.regime,p.enfant?"oui":"non",u(p.tableId)||"",p.heberg,p.navette?"oui":"non"])])}>Exporter en CSV</button>
      <button class="btn primary small" onClick=${()=>d(null)}>${Le({n:"plus",size:15})} Inviter</button>
    </div>
    ${!c.length&&b`<${qt} title="Personne ici">${t?"Aucun nom ne correspond à cette recherche.":"Ajoutez un premier invité."}<//>`}
    <ul class="rows guests">
      ${c.slice(0,a).map(p=>b`
        <li key=${p.id}>
          <span class="avatar">${Ln(p.name)}</span>
          <span class="guest-main"><strong>${p.name}</strong><small>${[p.groupe,p.regime!=="Aucun"&&p.regime.toLowerCase(),p.enfant&&"enfant",p.heberg&&`nuit : ${p.heberg.toLowerCase()}`,p.navette&&"navette",p.tableId&&u(p.tableId),p.avoid.length&&"à éloigner de quelqu’un"].filter(Boolean).join(", ")}</small></span>
          <select class=${`rsvp ${p.rsvp}`} aria-label=${`Réponse de ${p.name}`} value=${p.rsvp} onChange=${m=>h(p,m.target.value)}>${Object.entries(fd).map(([m,y])=>b`<option value=${m}>${y[1]}</option>`)}</select>
          <button class="icon-btn" aria-label=${`Modifier ${p.name}`} onClick=${()=>d(p.id)}>${Le({n:"edit",size:16})}</button>
        </li>`)}
    </ul>
    ${c.length>a&&b`<button class="btn ghost small more" onClick=${()=>o(a+40)}>Afficher la suite (${c.length-a})</button>`}`}function Fp({eventId:n,id:e}){let{data:t}=Te(),i=t.guests.find(c=>c.id===e),s=qn(t,n).filter(c=>c.id!==e).sort((c,u)=>c.name.localeCompare(u.name,"fr")),r=we(t,n),a=Qt(i?{...i,enfant:i.enfant?"oui":"non",navette:i.navette?"oui":"non",avoid:i.avoid[0]||""}:{name:"",groupe:"Amis",side:"a",rsvp:"attente",regime:"Aucun",enfant:"non",avoid:"",heberg:"",navette:"non"},c=>({name:c.name.trim().length<3?"Prénom et nom.":s.some(u=>u.name.toLowerCase()===c.name.trim().toLowerCase())?"Cette personne est déjà sur la liste.":null})),o=a.submit(c=>{Ce(u=>{let d=u.guests.find(p=>p.id===e);d||(d={id:St("g"),eventId:n,tableId:null,avoid:[]},u.guests.push(d)),Object.assign(d,{name:c.name.trim(),groupe:c.groupe,side:c.side,rsvp:c.rsvp,regime:c.regime,enfant:c.enfant==="oui",heberg:c.heberg||"",navette:c.navette==="oui"}),d.rsvp==="non"&&(d.tableId=null);let h=d.avoid[0]||"";if(c.avoid!==h){u.guests.filter(m=>m.eventId===n).forEach(m=>{m.avoid=m.avoid.filter(y=>y!==d.id)}),d.avoid=[];let p=u.guests.find(m=>m.id===c.avoid);p&&(d.avoid=[p.id],p.avoid.push(d.id))}}),Ye(),Ae(e?"Invité mis à jour.":"Invité ajouté.",{undoable:!0})}),l=()=>dn({title:"Retirer cet invité",body:`${i.name} sera retiré de la liste et du plan de table.`,action:"Retirer",onConfirm:()=>{Ce(c=>{c.guests=c.guests.filter(u=>u.id!==e),c.guests.forEach(u=>{u.avoid=u.avoid.filter(d=>d!==e)})}),Ae("Invité retiré.",{undoable:!0})}});return b`
    <${Wt} title=${i?i.name:"Nouvel invité"} onClose=${Ye}>
      <form noValidate onSubmit=${o}>
        <div class="grid">
          <${fe} label="Prénom et nom" error=${a.errors.name} wide><input autocomplete="off" ...${a.bind("name")} /><//>
          <${fe} label="Réponse"><select ...${a.bind("rsvp")}>${Object.entries(fd).map(([c,u])=>b`<option value=${c}>${u[1]}</option>`)}</select><//>
          <${fe} label="Côté"><select ...${a.bind("side")}><option value="a">${r.a.split(" ")[0]}</option><option value="b">${r.b.split(" ")[0]}</option></select><//>
          <${fe} label="Cercle"><select ...${a.bind("groupe")}>${qf.map(c=>b`<option value=${c}>${c}</option>`)}</select><//>
          <${fe} label="Régime"><select ...${a.bind("regime")}>${Wf.map(c=>b`<option value=${c}>${c}</option>`)}</select><//>
          <${fe} label="Enfant"><select ...${a.bind("enfant")}><option value="non">Non</option><option value="oui">Oui</option></select><//>
          <${fe} label="Nuit"><select ...${a.bind("heberg")}><option value="">Rentre chez lui</option><option value="Sur place">Sur place</option><option value="Hôtel">À l’hôtel</option></select><//>
          <${fe} label="Navette"><select ...${a.bind("navette")}><option value="non">Non</option><option value="oui">Oui</option></select><//>
          <${fe} label="Ne pas asseoir avec"><select ...${a.bind("avoid")}><option value="">Personne en particulier</option>${s.map(c=>b`<option value=${c.id}>${c.name}</option>`)}</select><//>
        </div>
        <div class="modal-actions">
          ${i&&b`<button type="button" class="btn ghost" style="margin-right:auto" onClick=${l}>Retirer</button>`}
          <button type="button" class="btn ghost" onClick=${Ye}>Annuler</button>
          <button class="btn primary">Enregistrer</button>
        </div>
      </form>
    <//>`}var sv,fd,Ua=et(()=>{Ft();Gt();Yt();Bt();Sn();en();ki();sv={paye:["good","Payé"],retard:["bad","En retard"],proche:["warn","À régler"],avenir:["neutral","À venir"]};fd={oui:["good","Vient"],attente:["warn","Sans réponse"],non:["neutral","Ne vient pas"]}});function Oa(n,e){let t=[],i=(s,r,a,o,l,c="")=>t.push({kind:s,ref:r,title:a,date:o,group:l,note:c,eventId:e.id,key:`${s}-${r}`});i("contrat",e.id,"Contrat d’honoraires",e.signed,"Maison","Signé");for(let s of _n(n,e.id))s.bookingId===null&&s.num&&i("facture",s.id,`Facture ${s.num}`,s.issued,"Maison",s.paidAt?"Réglée":s.due<re()?"En retard":"À régler"),s.paidAt&&i("recu",s.id,`Reçu : ${s.label}`,s.paidAt,s.bookingId===null?"Maison":"Prestataires");for(let s of ln(n,e.id)){let r=Tt(n,s.vendorId);i("devis",s.id,`Devis ${r.name}`,s.createdAt,"Prestataires",s.status==="valide"?"Accepté":s.status==="propose"?"À valider":"Écarté"),s.status==="valide"&&i("presta",s.id,`Contrat ${r.name}`,s.answeredAt,"Prestataires","Signé")}for(let s of n.appointments.filter(r=>r.eventId===e.id&&r.report))i("cr",s.id,`Compte rendu : ${s.title.toLowerCase()}`,s.date,"Comptes rendus");for(let s of n.credits.filter(r=>r.eventId===e.id))i("avoir",s.id,s.status==="accorde"?"Avoir":"Demande d’avoir",s.date,"Prestataires",s.status==="accorde"?"Accordé":"En attente");return e.status==="annule"?i("avenant",e.id,"Avenant d’annulation",ce(re(),-39),"Maison","Signé"):(i("deroule",e.id,"Feuille de route du jour J",ce(e.date,-7)<re()?ce(e.date,-7):re(),"Le jour J",ce(e.date,-7)<=re()?"Envoyée":"Provisoire"),i("traiteur",e.id,"Fiche traiteur : couverts et régimes",ce(e.date,-14)<re()?ce(e.date,-14):re(),"Le jour J",ce(e.date,-14)<=re()?"Envoyée":"Provisoire")),t.sort((s,r)=>r.date.localeCompare(s.date))}var Fa,xd=et(()=>{Bt();Yt();Fa={contrat:"Contrat",facture:"Facture",recu:"Reçu",devis:"Devis",presta:"Contrat",cr:"Compte rendu",traiteur:"Fiche traiteur",deroule:"Feuille de route",avoir:"Avoir",avenant:"Avenant",cartons:"Cartons de table"}});function Fw(n,e,t){if(!t.attach)return null;let i=Oa(n,e),s={plan:"cartons",pluie:"deroule",devis:"devis",cr:"cr",facture:"facture",avenant:"avenant"}[t.attach];return i.find(r=>r.kind===s)||i.find(r=>r.kind==="contrat")}function Ow({eventId:n,me:e}){let{data:t}=Te(),i=we(t,n),s=Qt({subject:"",text:""},r=>({subject:r.subject.trim().length<3?"Un sujet.":null,text:r.text.trim()?null:"Un message."}));return b`
    <${Wt} title="Nouveau sujet" onClose=${Ye}>
      <form noValidate onSubmit=${s.submit(r=>{Ce(a=>{we(a,n).threads.push({id:St("th"),subject:r.subject.trim(),messages:[{id:St("m"),from:e,by:e==="maison"?i.lead:"",at:re(),text:r.text.trim(),attach:"",readAt:null}]})}),Ye(),Ae("Sujet ouvert.",{undoable:!0})})}>
        ${e==="maison"&&b`<${fe} label="Partir d’un modèle"><select onChange=${r=>{let a=Vi.messages.find(o=>o.id===r.target.value);a&&s.set({subject:a.sujet,text:pl(t,i,a.texte)})}}><option value="">Message libre</option>${Vi.messages.map(r=>b`<option value=${r.id}>${r.nom}</option>`)}</select><//>`}
        <${fe} label="Sujet" error=${s.errors.subject}><input ...${s.bind("subject")} /><//>
        <${fe} label="Message" error=${s.errors.text}><textarea rows="7" ...${s.bind("text")}></textarea><//>
        <div class="modal-actions"><button type="button" class="btn ghost" onClick=${Ye}>Annuler</button><button class="btn primary">Envoyer</button></div>
      </form>
    <//>`}function bd({event:n,me:e}){var f;let{data:t}=Te(),i=g=>g.messages.at(-1),s=[...n.threads].sort((g,M)=>i(M).at.localeCompare(i(g).at)),[r,a]=me((f=s[0])==null?void 0:f.id),[o,l]=me(""),[c,u]=me(!1),d=rs(),h=s.find(g=>g.id===r)||s[0],p=g=>g.messages.filter(M=>M.from!==e&&!M.readAt).length;Vt(()=>{h&&p(h)&&Ce(g=>{for(let M of we(g,n.id).threads.find(E=>E.id===h.id).messages)M.from!==e&&(M.readAt||(M.readAt=re()))})},[h==null?void 0:h.id,h==null?void 0:h.messages.length,e]),Vt(()=>{d.current&&(d.current.scrollTop=d.current.scrollHeight)},[h==null?void 0:h.id,h==null?void 0:h.messages.length]);let m=g=>{g.preventDefault(),o.trim()&&(Ce(M=>{we(M,n.id).threads.find(E=>E.id===h.id).messages.push({id:St("m"),from:e,by:e==="maison"?n.lead:"",at:re(),text:o.trim(),attach:"",readAt:null})}),l(""))},y=g=>{var M;return g.from==="maison"?((M=wt(t,g.by))==null?void 0:M.name)||"Maison Célandre":Oe(n)};return b`
    <div class=${`threads${c?" reading":""}`}>
      <aside class="thread-list">
        <button class="btn ghost small" onClick=${()=>$t(()=>b`<${Ow} eventId=${n.id} me=${e} />`)}>${Le({n:"plus",size:15})} Nouveau sujet</button>
        <ul>${s.map(g=>b`
          <li key=${g.id}><button aria-current=${g.id===(h==null?void 0:h.id)?"true":void 0} onClick=${()=>{a(g.id),u(!0)}}>
            <strong>${g.subject}${p(g)?b`<b>${p(g)}</b>`:""}</strong>
            <span>${i(g).text}</span><small>${Mn(i(g).at)}, ${g.messages.length} message(s)</small>
          </button></li>`)}</ul>
      </aside>
      ${h&&b`
        <section class="thread-view">
          <header><button class="back" onClick=${()=>u(!1)}>${Le({n:"back"})} Sujets</button><h2>${h.subject}</h2></header>
          <div class="thread" ref=${d}>
            ${h.messages.map(g=>{let M=Fw(t,n,g);return b`
                <div class=${`msg${g.from===e?" mine":""}`} key=${g.id}>
                  <small class="msg-who">${y(g)}, ${Mn(g.at)}</small>
                  <p>${g.text}</p>
                  ${M&&b`<button class="attach" onClick=${()=>Rt(M.kind,M.ref,n.id)}><strong>${M.title}</strong><small>${Fa[M.kind]}, ouvrir</small></button>`}
                  ${g.from===e&&b`<small>${g.readAt?`Lu le ${Xe(g.readAt)}`:"Envoyé, pas encore lu"}</small>`}
                </div>`})}
          </div>
          <form class="compose" onSubmit=${m}>
            <label class="vh" for="msg">Votre message</label>
            <textarea id="msg" class="input" rows="2" placeholder="Répondre sur ce sujet" value=${o} onInput=${g=>l(g.target.value)}></textarea>
            <button class="btn primary" disabled=${!o.trim()}>Envoyer</button>
          </form>
        </section>`}
    </div>`}var pl,fl=et(()=>{Ft();Gt();Yt();xd();Bt();Sn();en();ki();pl=(n,e,t)=>{var i;return t.replaceAll("{couple}",Oe(e)).replaceAll("{date}",Xe(e.date)).replaceAll("{lieu}",e.venue).replaceAll("{referent}",((i=wt(n,e.lead))==null?void 0:i.name)||"La maison")}});function Bw(n){let e=kp(n);if(n.shape==="round")return Array.from({length:n.seats},(r,a)=>{let o=-Math.PI/2+a/n.seats*Math.PI*2;return{x:Math.cos(o)*(e.r+30),y:Math.sin(o)*(e.r+30),a:o*180/Math.PI+90}});let t=Math.ceil(n.seats/2),i=n.seats-t,s=(r,a,o)=>Array.from({length:r},(l,c)=>({x:(c-(r-1)/2)*Op,y:a,a:o}));return[...s(t,-80,0),...s(i,80,180)]}function yd(n){let e=[];for(let t=0;t<n.length;t++)for(let i=t+1;i<n.length;i++){let s=n[t],r=n[i],a=Bp(s),o=Bp(r),l=Math.abs(s.x-r.x)*100,c=Math.abs(s.y-r.y)*100;(s.shape==="round"&&r.shape==="round"?Math.hypot(l,c)<(a.w+o.w)/2-30:l<(a.w+o.w)/2-30&&c<(a.h+o.h)/2-30)&&e.push([s,r])}return e}function rv(n,e,t,i){Ce(s=>{let r=we(s,n).tables.find(o=>o.id===e),a=av(r,t,i);if(a.x===r.x&&a.y===r.y)return!1;Object.assign(r,a)})}function Ba({event:n,readOnly:e,selected:t,onSelect:i,onGuestDown:s,picked:r,movable:a=!0,lens:o=""}){let{data:l}=Te(),[c,u]=me(null),d=rs(),h=qn(l,n.id).filter(x=>x.rsvp!=="non"),p=Cs(l,n),m=new Set(p.filter(x=>x.type==="incompatible").flatMap(x=>x.ids)),y=new Set(yd(n.tables).flat().map(x=>x.id)),f=x=>{let v=d.current.createSVGPoint();v.x=x.clientX,v.y=x.clientY;let _=v.matrixTransform(d.current.getScreenCTM().inverse());return{x:_.x/100,y:_.y/100}},g=(x,v)=>{if(e||x.button>0||(i==null||i(v.id),!a||r))return;let _=f(x);x.currentTarget.setPointerCapture(x.pointerId),u({id:v.id,dx:v.x-_.x,dy:v.y-_.y,x:v.x,y:v.y,moved:!1})},M=x=>{if(!c)return;let v=f(x),_=n.tables.find($=>$.id===c.id),w=av(_,v.x+c.dx,v.y+c.dy);u({...c,...w,moved:c.moved||Math.hypot(w.x-_.x,w.y-_.y)>.05})},E=()=>{c!=null&&c.moved&&rv(n.id,c.id,c.x,c.y),u(null)},S=(x,v)=>{let _=x.shiftKey?1:.2,w={ArrowLeft:[-_,0],ArrowRight:[_,0],ArrowUp:[0,-_],ArrowDown:[0,_]}[x.key];w&&(x.preventDefault(),i==null||i(v.id),rv(n.id,v.id,v.x+w[0],v.y+w[1])),(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),i==null||i(v.id))};return b`
    <div class=${`room${a&&!e?" movable":""}${r?" placing":""}${o?" lensed":""}`}>
      <svg ref=${d} viewBox=${`0 0 ${Kn.w} ${Kn.h}`} role="group" aria-label=${`Plan de la salle, ${n.tables.length} tables`} onPointerMove=${M} onPointerUp=${E} onPointerCancel=${()=>u(null)}>
        <defs>
          <pattern id="parquet" width="150" height="50" patternUnits="userSpaceOnUse">
            <rect width="150" height="50" fill="#e9e4d8" />
            <path d="M0 0H150M0 25H150M75 0V25M20 25V50" stroke="#ded7c7" stroke-width="2" fill="none" />
          </pattern>
          <radialGradient id="linen" cx="40%" cy="35%" r="75%">
            <stop offset="0" stop-color="#ffffff" /><stop offset="1" stop-color="#f1ece0" />
          </radialGradient>
        </defs>
        <rect width=${Kn.w} height=${Kn.h} rx="28" fill="url(#parquet)" />
        <rect x="14" y="14" width=${Kn.w-28} height=${Kn.h-28} rx="18" fill="none" stroke="#bdb49f" stroke-width="6" />
        <g class="room-marks">
          <path d=${`M${Kn.w/2-190} ${Kn.h-14}H${Kn.w/2+190}`} stroke="#e9e4d8" stroke-width="10" />
          <text x=${Kn.w/2} y=${Kn.h-36}>Portes sur le jardin</text>
          <text class="dim" x="52" y="66">18 m × 14 m</text>
        </g>
        ${n.tables.map(x=>{let v=(c==null?void 0:c.id)===x.id?{...x,x:c.x,y:c.y}:x,_=kp(v),w=Bw(v),$=h.filter(L=>L.tableId===v.id),R=$.length>v.seats;return b`
            <g key=${v.id} data-table=${v.id} class=${`tbl${t===v.id?" selected":""}${R?" over":""}${y.has(v.id)?" tight":""}${(c==null?void 0:c.id)===v.id?" dragging":""}`}
               transform=${`translate(${v.x*100} ${v.y*100})`}
               tabindex=${e?void 0:0} role=${e?"img":"button"} aria-label=${`${v.name}, ${$.length} sur ${v.seats} places. ${e?$.map(L=>L.name).join(", "):"Flèches pour déplacer."}`}
               onPointerDown=${L=>g(L,v)} onKeyDown=${L=>!e&&S(L,v)}
               onClick=${L=>{r&&(L.stopPropagation(),i==null||i(v.id,!0))}}>
              <g transform=${`rotate(${v.rot})`}>
                <g class="halo">${v.shape==="round"?b`<circle r=${_.r+62} />`:b`<rect x=${-_.w/2-34} y=${-112} width=${_.w+68} height="224" rx="40" />`}</g>
                ${v.shape==="round"?b`<circle class="shadow" r=${_.r} cy="9" /><circle class="top" r=${_.r} /><circle class="ring" r=${_.r-16} />`:b`<rect class="shadow" x=${-_.w/2} y="-41" width=${_.w} height="100" rx="10" /><rect class="top" x=${-_.w/2} y="-50" width=${_.w} height="100" rx="10" /><rect class="runner" x=${-_.w/2+14} y="-11" width=${_.w-28} height="22" rx="4" />`}
                ${w.map((L,O)=>{let P=$[O];return b`
                    <g key=${O} transform=${`translate(${L.x} ${L.y})`}>
                      <rect class="chair-back" x="-21" y="-30" width="42" height="9" rx="4" transform=${`rotate(${L.a})`} />
                      <g class=${P?`seat full side-${P.side}${P.rsvp==="attente"?" pending":""}${m.has(P.id)?" clash":""}${r===P.id?" picked":""}${o==="regime"&&P.regime!=="Aucun"||o==="enfant"&&P.enfant||o==="navette"&&P.navette||o==="temoins"&&P.groupe==="Témoins"?" lit":""}`:"seat"}
                         onPointerDown=${P&&!e?z=>{z.stopPropagation(),s==null||s(z,P)}:void 0}>
                        <circle r="26" />
                        ${P&&b`<text transform=${`rotate(${-v.rot})`} dy="7">${Ln(P.name)}</text>`}
                        ${P&&P.regime!=="Aucun"&&b`<circle class="diet" r="8" cx="19" cy="-19" />`}
                        ${P&&b`<title>${P.name}${P.regime!=="Aucun"?`, ${P.regime.toLowerCase()}`:""}${P.rsvp==="attente"?", sans réponse":""}</title>`}
                      </g>
                    </g>`})}
              </g>
              <text class="tbl-name" dy=${v.shape==="round"?-4:-16}>${v.name}</text>
              <text class="tbl-count" dy=${v.shape==="round"?30:38}>${$.length} / ${v.seats}</text>
            </g>`})}
      </svg>
    </div>`}var Kn,Op,kp,Bp,av,Md=et(()=>{Ft();Gt();Yt();Bt();Kn={w:1800,h:1400},Op=62,kp=n=>{if(n.shape==="round"){let t=Math.max(72,n.seats*Op/(2*Math.PI));return{r:t,w:t*2,h:t*2}}return{w:Math.max(160,Math.ceil(n.seats/2)*Op+24),h:100}};Bp=n=>{let e=kp(n),t=56,i=n.rot%180!==0;return{w:(i?e.h:e.w)+t*2,h:(i?e.w:e.h)+t*2}};av=(n,e,t)=>{let i=Bp(n),s=i.w/200,r=i.h/200;return{x:Math.round(Math.min(Kn.w/100-s,Math.max(s,e))*10)/10,y:Math.round(Math.min(Kn.h/100-r,Math.max(r,t))*10)/10}}});var lv={};_l(lv,{createVenue:()=>Ww});function pn(n,e,t,i,s,r=0,a=0,o=0){let l=new bt(new vi(e,t,i),s);return l.position.set(r,a+t/2,o),l.castShadow=l.receiveShadow=!0,n.add(l),l}function ka(n,e,t,i,s,r,a,o){let l=new es;l.moveTo(-i/2,0),l.lineTo(i/2,0),l.lineTo(0,t),l.closePath();let c=new Fo(l,{depth:e,bevelEnabled:!1});c.rotateY(Math.PI/2),c.translate(-e/2,0,0);let u=new bt(c,s);u.position.set(r,a,o),u.castShadow=!0,n.add(u)}function ov(n,e){let t=new es;return t.moveTo(-n/2,0),t.lineTo(n/2,0),t.lineTo(n/2,e-n/2),t.absarc(0,e-n/2,n/2,0,Math.PI),t.closePath(),new ur(t,16)}function kw(n,e){let t=new Un,i=fn(13483939),s=fn(3883078,{roughness:.6}),r=fn(9128502),a=fn(5913898),o=(l,c,u,d,h)=>{let p=new bt(ov(l+.14,c+.08),a);p.position.set(u,d-.02,h);let m=new bt(ov(l,c),e);m.position.set(u,d,h+.012),t.add(p,m);for(let y of[-l/6,l/6])pn(t,.025,c-l/4,.01,a,u+y,d,h+.02);pn(t,l,.025,.01,a,u,d+c*.55,h+.02)};if(n==="orangerie"||n==="verriere"){if(pn(t,12,3.1,3.4,i,0,0,0),pn(t,12.3,.22,3.7,i,0,3.1,0),n==="orangerie")ka(t,11.8,1.1,3.5,s,0,3.32,0);else{let l=fn(10470592,{transparent:!0,opacity:.35,roughness:.1,metalness:.3});ka(t,11.6,1.7,3.4,l,0,3.32,0);for(let c=-5;c<=5;c++)pn(t,.05,1.75,.05,s,c*1.14,3.32,0);pn(t,11.6,.08,.08,s,0,5.02,0)}for(let l=-3;l<=3;l++)o(1.05,2.35,l*1.6,.14,1.71);for(let l=-4;l<=4;l++)pn(t,.2,3.1,.1,i,l*1.6-.8,0,1.73)}else if(n==="ferme"){pn(t,8,3,3.6,fn(12166530),-1.4,0,0),ka(t,8.3,2.2,4,r,-1.4,3,0),o(2.2,2.6,-1.4,0,1.81);for(let l of[-4.4,-3,.2,1.6])o(.6,1,l,.9,1.81);pn(t,3.4,2.4,3.4,i,4.5,0,.5),ka(t,3.6,1.5,3.8,r,4.5,2.4,.5);for(let l of[3.6,5.4])o(.8,1.3,l,.3,2.21)}else if(n==="bastide"){let l=fn(14267004);pn(t,8.4,3.6,3.2,l),ka(t,8.7,.9,3.7,r,0,3.6,0);for(let c=-2;c<=2;c++)o(.85,1.7,c*1.55,.02,1.61),o(.7,1,c*1.55,2.2,1.61);for(let c of[-5.6,-4.8,4.8,5.6]){let u=new bt(new fa(.36,3.8,10),fn(2177576));u.position.set(c,1.9,1.4),u.castShadow=!0,t.add(u)}}else{pn(t,8,3.8,3.4,i),ka(t,8.2,2.1,3.7,s,0,3.8,0);for(let l of[-4.7,4.7]){pn(t,1.7,4.6,1.9,i,l,0,.3);let c=new bt(new fa(1.35,2.3,4),s);c.position.set(l,5.75,.3),c.rotation.y=Math.PI/4,c.castShadow=!0,t.add(c),o(.7,1.3,l,1.9,1.26),o(.7,1.3,l,.1,1.26)}for(let l=-2;l<=2;l++)o(.8,1.6,l*1.45,.05,1.71),o(.65,1.2,l*1.45,2.1,1.71)}return t}function zw(n){let e=fn(4863526),t=[fn(3099182,{flatShading:!0}),fn(4481338,{flatShading:!0}),fn(7039541,{flatShading:!0})],i=new _a(1,1);[[-9,-1],[-11,3],[-8.4,-5],[9,-2],[11,2.5],[8,-5.5],[-4,-7],[2,-8],[6.5,-7.5],[-12,-6],[12.5,-6],[-10,8],[10.5,8.5]].forEach(([r,a],o)=>{let l=.9+o*7%5/8;pn(n,.22,1.5*l,.22,e,r,0,a);for(let c=0;c<3;c++){let u=new bt(i,t[(o+c)%3]);u.position.set(r+(c-1)*.55*l,1.9*l+(c===1?.55:0),a+c%2*.3),u.scale.setScalar(l*(c===1?1.05:.8)),u.castShadow=!0,n.add(u)}})}function Hw(n,e){let t=fn(15920350,{roughness:.95}),i=fn(6965810),s=new gi({color:16762218}),r=new Un;for(let o of[-2.1,2.1]){pn(r,1.15,.52,4.6,t,o,0,6),pn(r,.36,.015,4.6,fn(2902584),o,.52,6);for(let l=0;l<7;l++){let c=4+l*.66;pn(r,.045,.2,.045,t,o,.53,c);let u=new bt(new Ci(.035,8,8),s);u.position.set(o,.78,c),u.scale.y=1.7,r.add(u),e.push(u);for(let d of[-.82,.82])pn(r,.3,.3,.3,i,o+d,0,c),pn(r,.05,.36,.3,i,o+d*1.17,.3,c)}}pn(r,1.3,.012,7.2,fn(15195332),0,0,6);let a=new bt(new Bo(1.15,.09,8,40,Math.PI),fn(5599306,{flatShading:!0}));a.position.set(0,.95,10),r.add(a);for(let o of[-1.15,1.15])pn(r,.09,.95,.09,i,o,0,10);for(let o=0;o<=12;o++){let l=o/12*Math.PI,c=new bt(new _a(.13+o%3*.035,0),fn(o%3?16183264:12877903,{flatShading:!0}));c.position.set(Math.cos(l)*1.15,.95+Math.sin(l)*1.15,10),r.add(c)}n.add(r)}function Vw(n,e){let t=new gi({color:16767392}),i=new Ci(.05,8,8),s=fn(3812384),r=new Us({color:1709070});for(let a of[3.6,5.8,8]){for(let l of[-4.2,4.2])pn(n,.07,2.9,.07,s,l,0,a);let o=[];for(let l=0;l<=24;l++){let c=l/24,u=new D(-4.2+c*8.4,2.9-Math.sin(c*Math.PI)*.65,a);o.push(u);let d=new bt(i,t);d.position.copy(u).y-=.06,n.add(d),e.push(d)}n.add(new lr(new Pt().setFromPoints(o),r))}}function Ww(n,{type:e="orangerie",minutes:t=960,still:i=!1}={}){let s=new Aa({canvas:n,antialias:!0,powerPreference:"low-power"});s.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),s.shadowMap.enabled=!0,s.shadowMap.type=hu,s.toneMapping=_s;let r=new Ds;r.fog=new xo(0,24,60);let a=new Nn(34,2,.1,100),o=new An({color:2240568,roughness:.15,metalness:.4,emissive:16755018,emissiveIntensity:0}),l=[],c=[],u=kw(e,o);u.position.z=-1.5,r.add(u),zw(r),Hw(r,l),Vw(r,c);let d=new bt(new Ao(40,64),fn(5662783,{roughness:1}));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,r.add(d);let h=new bt(new ai(12,10),fn(12036492));h.rotation.x=-Math.PI/2,h.position.set(0,.004,4.6),h.receiveShadow=!0,r.add(h);let p=new Hs(16777215,2);p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:2,far:50}),p.shadow.bias=-5e-4;let m=new dr(14674158,3359782,1),y=[[0,2.4,3],[-2.1,1.2,6],[2.1,1.2,6]].map(([C,U,F])=>{let V=new hr(16757854,0,12,1.6);return V.position.set(C,U,F),r.add(V),V});r.add(p,m);let f=.12,g=t,M=0,E=0,S=0;function x(){let C=a.aspect,U=C<1?31:C<1.6?25:21;a.position.set(Math.sin(f)*U,C<1?9:6.6,Math.cos(f)*U+1),a.lookAt(0,C<1.2?-1.6:.4,2),s.render(r,a)}function v(){let C=(g-420)/720,U=Math.sin(Fn.clamp(C,0,1)*Math.PI);S=Fn.clamp((g-1050)/150,0,1),p.position.set(Fn.lerp(-18,18,Fn.clamp(C,0,1)),3+U*16,10),p.color.set(16751178).lerp(new ke(16774370),U),p.intensity=(.7+U*2)*(1-S)+S*.18,S>.5&&p.color.set(9414872),m.intensity=1.15-S*.9;let F=Gw(g);r.background=F,r.fog.color.copy(F),o.emissiveIntensity=S*1.5;for(let V of y)V.intensity=S*22;for(let V of c)V.scale.setScalar(.5+S*.8);for(let V of l)V.visible=g>990;s.toneMappingExposure=1+S*.12}function _(){if(M=requestAnimationFrame(_),++E%4)return;let C=performance.now()/1e3;for(let U=0;U<l.length;U++)l[U].scale.y=1.6+Math.sin(C*9+U*2.1)*.35;y[1].intensity=S*(22+Math.sin(C*11)*2),y[2].intensity=S*(22+Math.sin(C*13+1)*2),x()}let w=()=>{let C=!i&&S>.05&&!document.hidden;C&&!M&&(M=requestAnimationFrame(_)),!C&&M&&(cancelAnimationFrame(M),M=0)};function $(){let C=n.clientWidth||800,U=n.clientHeight||420;s.setSize(C,U,!1),a.aspect=C/U,a.updateProjectionMatrix(),x()}let R=null,L=C=>{R={x:C.clientX,turn:f}},O=C=>{R&&(f=Fn.clamp(R.turn-(C.clientX-R.x)/320,-.75,.75),x())},P=()=>{R=null};n.addEventListener("pointerdown",L),window.addEventListener("pointermove",O),window.addEventListener("pointerup",P),window.addEventListener("pointercancel",P),document.addEventListener("visibilitychange",w);let z=new ResizeObserver($);return z.observe(n),v(),$(),w(),{setTime(C){g=C,v(),x(),w()},dispose(){cancelAnimationFrame(M),z.disconnect(),n.removeEventListener("pointerdown",L),window.removeEventListener("pointermove",O),window.removeEventListener("pointerup",P),window.removeEventListener("pointercancel",P),document.removeEventListener("visibilitychange",w),r.traverse(C=>{var U,F,V;(U=C.geometry)==null||U.dispose(),(V=(F=C.material)==null?void 0:F.dispose)==null||V.call(F)}),s.dispose(),s.forceContextLoss()}}}var fn,Sd,Gw,cv=et(()=>{ri();fn=(n,e={})=>new An({color:n,roughness:.85,...e});Sd=[[0,"#0b1420"],[360,"#2a3550"],[480,"#c9d6dc"],[780,"#b9d0da"],[960,"#d9cfae"],[1050,"#e8a864"],[1110,"#b4674a"],[1170,"#3c3f5c"],[1260,"#121b2a"],[1680,"#070d16"]],Gw=n=>{let e=0;for(;e<Sd.length-2&&n>Sd[e+1][0];)e++;let[t,i]=Sd[e],[s,r]=Sd[e+1];return new ke(i).lerp(new ke(r),Fn.clamp((n-t)/(s-t),0,1))}});function Xw({type:n}){let e=n==="orangerie"||n==="verriere",t=(i,s,r,a,o,l)=>Array.from({length:s},(c,u)=>b`<path d=${`M${i+u*r} ${a}v${-l+o/2}a${o/2} ${o/2} 0 0 1 ${o} 0v${l-o/2}z`} fill="#f2b76b" opacity=".85" />`);return b`<svg viewBox="0 0 600 240" aria-hidden="true">
    <path d="M0 214H600" stroke="#c4804f" stroke-opacity=".5" />
    ${e?b`<path d="M60 112h480v102H60z" fill="#cdbfa3" /><path d="M54 112l44-44h404l44 44z" fill=${n==="verriere"?"#6f918d":"#3b4046"} />${t(84,9,50,214,32,80)}`:b`<path d="M130 100h340v114H130z" fill=${n==="bastide"?"#d9b27c":"#cdbfa3"} /><path d="M118 100l70-52h224l70 52z" fill=${n==="manoir"?"#3b4046":"#8b4a36"} />${t(158,5,64,214,30,62)}${t(166,5,64,138,18,28)}
      ${n==="manoir"&&b`<path d="M88 82h48v132H88zM464 82h48v132h-48z" fill="#cdbfa3" /><path d="M80 82l32-58 32 58zM456 82l32-58 32 58z" fill="#3b4046" />`}
      ${n==="bastide"&&[70,100,500,530].map(i=>b`<ellipse cx=${i} cy="150" rx="12" ry="66" fill="#2f5238" />`)}`}
  </svg>`}function wd({event:n,initial:e=1050}){var d;let t=rs(),i=rs(),[s,r]=me(e),[a,o]=me(!1),l=((d=vn[n.venueId])==null?void 0:d.type)||"manoir";Vt(()=>{let h=!0,p=null;return Promise.resolve().then(()=>(cv(),lv)).then(m=>{!h||!t.current||(p=m.createVenue(t.current,{type:l,minutes:s,still:matchMedia("(prefers-reduced-motion: reduce)").matches}),i.current=p)}).catch(m=>{console.warn("Vue du lieu indisponible :",m.message),o(!0)}),()=>{h=!1,p==null||p.dispose(),i.current=null}},[l]),Vt(()=>{var h;return(h=i.current)==null?void 0:h.setTime(s)},[s]);let u=[...[...n.jourj].sort((h,p)=>h.t-p.t)].reverse().find(h=>h.t<=s);return b`
    <figure class="venue">
      ${a?b`<div class="venue-flat"><${Xw} type=${l} /><strong>${n.venue}</strong></div>`:b`<canvas key=${l} ref=${t} role="img" aria-label=${`${n.venue} à ${Ut(s)}. Glissez pour tourner autour.`}></canvas>`}
      <figcaption>
        <div class="venue-now"><time>${Ut(s)}</time><span>${u?u.titre:"Le domaine attend"}<small>${u?u.lieu:n.venue}</small></span></div>
        <label class="venue-range"><span class="vh">Heure de la journée</span>
          <input type="range" min="600" max="1500" step="5" value=${s} onInput=${h=>r(Number(h.target.value))} />
        </label>
        <div class="venue-moments">${qw.map(([h,p])=>b`<button aria-pressed=${s===h} onClick=${()=>r(h)}>${p}</button>`)}</div>
      </figcaption>
    </figure>`}function zp({event:n,compact:e}){let{data:t}=Te(),i=wt(t,n.lead),s=wt(t,n.second);return b`
    <section class="ref-card">
      <span class="avatar big">${Ln(i.name)}</span>
      <div>
        <strong>${i.name}</strong><small>${i.role}</small>
        <p><a href=${`tel:${i.tel.replace(/ /g,"")}`}>${i.tel}</a><br /><a href=${`mailto:${i.email}`}>${i.email}</a></p>
        ${!e&&s&&b`<small>Avec ${s.name}, ${s.role.toLowerCase()}.</small>`}
      </div>
    </section>`}function jw({event:n}){let e=Dn(n),t=e.filter(s=>!s.doneOn).slice(0,4),i=Qs(n);return b`
    <section class="pane">
      <header><h2>La préparation</h2><a href="#/client/retroplanning">Mois par mois</a></header>
      <p class="pane-big">${i.done}<small> étapes faites sur ${i.total}</small></p>
      <span class="ticks" aria-hidden="true">${e.map(s=>b`<i class=${s.doneOn?"on":s.late?"late":""}></i>`)}</span>
      <ul class="rows">${t.map(s=>b`<li><span class="guest-main"><strong>${s.title}</strong><small>${s.who==="maries"?"À vous":"À la maison"}, ${s.late?"en retard":Mn(s.due)}</small></span><span class="when-r">${Xe(s.due)}</span></li>`)}</ul>
    </section>`}function Yw({event:n,options:e}){let{data:t}=Te(),[i,s]=me(e[0].vendorId),r=e.some(o=>o.vendorId===i)?i:e[0].vendorId,a=Tt(t,r).name;return b`
    <div class="visit">
      <div class="visit-pick" role="group" aria-label="Lieu à visiter">
        ${e.map(o=>b`<button aria-pressed=${o.vendorId===r} onClick=${()=>s(o.vendorId)}><strong>${Tt(t,o.vendorId).name}</strong><small>${ae(o.amount)}</small></button>`)}
        <a class="btn copper small" href="#/client/prestataires">Comparer et choisir</a>
      </div>
      <${wd} key=${r} event=${{...n,venueId:r,venue:a}} />
    </div>`}function uv({event:n}){var y;let{data:e}=Te(),t=Bn(n.date),i=ln(e,n.id).filter(f=>f.status==="propose"),s=_n(e,n.id).filter(f=>!f.paidAt&&["retard","proche"].includes(En(f))),r=cn(e,n),a=Wn(e,n),o=Dn(n).filter(f=>!f.doneOn&&f.who==="maries"),l=e.appointments.filter(f=>f.eventId===n.id&&f.date>=re()).sort((f,g)=>(f.date+f.time).localeCompare(g.date+g.time))[0],c=vm(n),u=ln(e,n.id).filter(f=>f.cat==="Lieu"&&f.status==="propose"&&vn[f.vendorId]),d=t<0,h=n.status==="annule",p=[i.length&&["prestataires",`${Mt(i.length,"proposition")} à étudier`,i.map(f=>Tt(e,f.vendorId).name).join(", ")],s.length&&["reglements",`${Mt(s.length,"échéance")} à régler`,`${ae(s.reduce((f,g)=>f+g.amount,0))}, la première le ${Xe(s[0].due)}`],!d&&!n.inspi.fleurs&&["inspiration","Composer votre carnet d’inspiration","Fleurs, table, papeterie, lumière"],!d&&r.attente>0&&["invites",`${Mt(r.attente,"invité")} sans réponse`,`${r.oui} confirmés sur ${r.total}`],...o.slice(0,3).map(f=>["retroplanning",f.title,`${f.late?"En retard, ":""}pour le ${Nt(f.due)}`])].filter(Boolean),m=d?Zs.apres:t>200?Zs.lointain:t>60?Zs.milieu:Zs.proche;return b`
    <header class="home-head">
      <div>
        <h1>${Oe(n)}</h1>
        <p>${Ot(n.date)}, ${n.venue}${n.ville?`, ${n.ville}`:""}. ${on(n.formule).nom}.</p>
      </div>
      <p class="home-count">${h?b`<span>Mariage annulé</span>`:t===0?b`<strong>Aujourd’hui</strong>`:b`<strong>${Math.abs(t)}</strong><span>${d?"jours depuis votre fête":"jours avant le grand jour"}</span>`}</p>
    </header>

    <div class="home-top">
      ${n.venueId&&!h?b`<${wd} event=${n} initial=${d?1365:1050} />`:u.length&&!h?b`<${Yw} event=${n} options=${u} />`:b`<div class="venue venue-empty"><p><strong>${h?"Ce dossier est clos.":"Votre lieu reste à choisir."}</strong>${h?"Les documents et les règlements restent accessibles.":"Dès que vous l’aurez retenu, il apparaîtra ici dans sa lumière."}</p><a class="btn primary" href=${h?"#/client/documents":"#/client/prestataires"}>${h?"Voir les documents":"Comparer les lieux proposés"}</a></div>`}
      <div class="home-side">
        <section class="pane">
          <header><h2>${d?"Encore à faire":"On vous attend"}</h2></header>
          ${!p.length&&b`<p class="muted">Tout est à jour. Profitez.</p>`}
          <ul class="asks">${p.map(([f,g,M])=>b`<li><a href=${`#/client/${f}`}><strong>${g}</strong><small>${M}</small>${Le({n:"next"})}</a></li>`)}</ul>
        </section>
        <${zp} event=${n} />
      </div>
    </div>

    <div class="home-bottom">
      ${d||h?b`
        <section class="pane">
          <header><h2>${h?"Ce qui reste au dossier":"Votre journée, rangée"}</h2></header>
          <ul class="rows links">
            ${e.appointments.filter(f=>f.eventId===n.id&&f.report).slice(-3).reverse().map(f=>b`<li><button onClick=${()=>Rt("cr",f.id,n.id)}><span class="guest-main"><strong>${f.title}</strong><small>${f.report.slice(0,92)}…</small></span><span class="when-r">${Xe(f.date)}</span></button></li>`)}
          </ul>
        </section>`:b`<${jw} event=${n} />`}
      <section class="pane">
        <header><h2>Dernière nouvelle</h2><a href="#/client/echanges">Tous les échanges</a></header>
        ${c&&b`<blockquote class="news"><p>${c.text}</p><footer>${c.from==="maison"?(y=wt(e,c.by))==null?void 0:y.name:"Vous"}, ${c.thread.subject.toLowerCase()}, ${Mn(c.at)}</footer></blockquote>`}
        <header class="sub"><h3>Prochain rendez-vous</h3><a href="#/client/rendez-vous">Agenda</a></header>
        ${l?b`<p class="next-rdv"><time><b>${Xe(l.date)}</b>${l.time}</time><span><strong>${l.title}</strong><small>${l.place}</small></span></p>`:b`<p class="muted">Aucun rendez-vous à venir.</p>`}
      </section>
      <section class="pane">
        <header><h2>Budget et invités</h2></header>
        <p class="pane-big">${ae(a.engage)}<small> engagés sur ${ae(a.budget)}</small></p>
        <${As} value=${a.engage} max=${a.budget} />
        <dl class="mini">
          <div><dt>Déjà réglé</dt><dd>${ae(a.paye)}</dd></div>
          <div><dt>Reste à régler</dt><dd>${ae(a.reste)}</dd></div>
          <div><dt>${d?"Invités présents":"Confirmés"}</dt><dd>${r.oui}</dd></div>
          <div><dt>Couverts</dt><dd>${r.couverts}</dd></div>
        </dl>
        <p class="conseil"><b>Le conseil du moment.</b> ${m}</p>
      </section>
    </div>`}var qw,Ed=et(()=>{Ft();Gt();Yt();Bt();Sn();Ts();en();ki();qw=[[600,"Installation"],[960,"Cérémonie"],[1050,"Vin d’honneur"],[1200,"Dîner"],[1365,"Bal"]]});function Jw({tons:n,seed:e}){let[t,i,s,r=s]=n,a=Array.from({length:34},(l,c)=>{let u=-Math.PI/2+(On(c,e)-.5)*2.5,d=70+On(c,e+1)*80;return{x:200+Math.cos(u)*d*1.25,y:215+Math.sin(u)*d,i:c}}),o=(l,c,u,d,h)=>b`<g transform=${`translate(${l} ${c})`}>
    ${Array.from({length:e===2?11:6},(p,m)=>b`<ellipse rx=${u*.42} ry=${u} fill=${d} opacity="0.9" transform=${`rotate(${m*360/(e===2?11:6)+h*17}) translate(0 ${-u*.62})`} />`)}
    <circle r=${u*.28} fill=${r} /></g>`;return b`<svg viewBox="0 0 400 300" aria-hidden="true">
    <rect width="400" height="300" fill=${e===3?"#e9e4d6":"#18271e"} />
    ${a.map(l=>b`<path d=${`M200 285Q${(200+l.x)/2-12} ${(285+l.y)/2+10} ${l.x} ${l.y}`} fill="none" stroke=${e===3?i:s} stroke-width="1.6" />`)}
    ${a.map(l=>b`<ellipse cx=${(l.x+200)/2} cy=${(l.y+250)/2} rx=${13+On(l.i,5)*10} ry="6" fill=${l.i%2?s:r} opacity=".9" transform=${`rotate(${On(l.i,7)*180} ${(l.x+200)/2} ${(l.y+250)/2})`} />`)}
    ${a.filter(l=>e!==3||l.i%4===0).filter(l=>l.i%2===0||e===2).map(l=>o(l.x,l.y,11+On(l.i,e+4)*14,l.i%3?t:i,l.i))}
    ${e===3&&a.filter(l=>l.i%4).map(l=>b`<ellipse cx=${l.x} cy=${l.y} rx="16" ry="9" fill=${l.i%3?t:i} transform=${`rotate(${On(l.i,9)*180} ${l.x} ${l.y})`} />`)}
    <path d="M178 262h44l-7 34h-30z" fill="#cdbb99" />
  </svg>`}function Zw({tons:n}){let[e,t,i]=n,s=e.startsWith("#1"),r=(a,o,l)=>b`<g transform=${`translate(${a} ${o}) scale(1 ${l})`}>
    <circle r="54" fill=${t} opacity=".98" /><circle r="54" fill="none" stroke=${i} stroke-width="2.5" /><circle r="36" fill="none" stroke=${i} stroke-opacity=".5" />
    <path d="M-76-34v68M-68-34v22q0 8-8 8t-8-8v-22" stroke=${i} stroke-width="3" fill="none" /><path d="M72 34v-68q12 8 8 34h-8" stroke=${i} stroke-width="3" fill="none" />
    <rect x="-24" y="-20" width="48" height="40" rx="3" fill=${s?"#c4804f":"#2c4a38"} opacity=".92" /><circle cx="70" cy="-62" r="17" fill="none" stroke=${i} stroke-width="2" /><circle cx="44" cy="-70" r="12" fill="none" stroke=${i} stroke-width="2" /></g>`;return b`<svg viewBox="0 0 400 300" aria-hidden="true">
    <rect width="400" height="300" fill=${e} />
    ${Array.from({length:70},(a,o)=>b`<path d=${`M0 ${o*4.4}H400`} stroke="#fff" stroke-opacity=${.03+On(o)*.05} />`)}
    <rect y="128" width="400" height="44" fill="#000" opacity=".06" />
    ${r(104,78,1)}${r(296,222,-1)}
    ${[[170,150],[232,142],[318,96],[70,214]].map(([a,o],l)=>b`<g><circle cx=${a} cy=${o} r="26" fill="#ffb45e" opacity=".22" /><circle cx=${a} cy=${o} r=${l%2?9:12} fill=${i} /><ellipse cx=${a} cy=${o} rx="3" ry="6" fill="#ffd58a" /></g>`)}
    ${Array.from({length:16},(a,o)=>b`<ellipse cx=${150+On(o,3)*100} cy=${135+On(o,4)*30} rx="12" ry="5" fill=${o%3?"#56724f":"#f4efe2"} transform=${`rotate(${On(o)*180} ${150+On(o,3)*100} ${135+On(o,4)*30})`} />`)}
  </svg>`}function Kw({tons:n,id:e,a:t,b:i,date:s}){let[r,a]=n;return b`<svg viewBox="0 0 400 300" aria-hidden="true">
    <rect width="400" height="300" fill=${e==="p3"?"#cbc4b2":"#3a4a3f"} />
    <g transform="rotate(-6 200 150)"><rect x="118" y="44" width="200" height="236" fill=${e==="p2"?"#a9673a":"#e6dfce"} opacity=".75" /></g>
    <g transform="rotate(2 200 150)">
      <rect x="96" y="22" width="208" height="256" fill=${r} />
      ${e==="p2"&&b`<rect x="106" y="32" width="188" height="236" fill="none" stroke=${a} />`}
      <g fill=${a} text-anchor="middle" font-family="Playfair, serif">
        <text x="200" y="92" font-size="34">${t}</text><text x="200" y="128" font-size="20">${"&"}</text><text x="200" y="170" font-size="34">${i}</text>
        <text x="200" y="224" font-size="12" font-family="Instrument Sans, sans-serif">${s}</text>
      </g>
      <path d="M176 196h48" stroke=${a} stroke-width="1" />
    </g>
    ${e==="p3"&&b`<path d="M96 58Q200 82 310 52" stroke="#c4804f" stroke-width="7" fill="none" />`}
  </svg>`}function Qw({tons:n,id:e}){let[t,i,s]=e==="l3"?[n[1],"#1d3342",n[2]]:n;return b`<svg viewBox="0 0 400 300" aria-hidden="true">
    <rect width="400" height="300" fill=${s} />
    <rect y="196" width="400" height="104" fill=${i} />
    ${e==="l3"&&Array.from({length:34},(r,a)=>b`<circle cx=${On(a,11)*400} cy=${On(a,12)*110} r=${.6+On(a,13)} fill="#dfe9f2" opacity=".8" />`)}
    ${e==="l3"&&[34,92,318,372].map((r,a)=>b`<g><rect x=${r-3} y="160" width="6" height="44" fill="#1d2c38" />${[[0,0,26],[-18,18,20],[18,16,21],[0,28,24],[-4,-20,18]].map(([o,l,c],u)=>b`<circle cx=${r+o} cy=${130+l+a%2*10} r=${c} fill=${u%2?"#2f5f7d":"#3f7a98"} opacity=".92" />`)}<ellipse cx=${r} cy="204" rx="30" ry="6" fill="#7fc0e0" opacity=".45" /></g>`)}
    <path d="M70 232h260l34 68H36z" fill="#e8dcc2" opacity=".85" />
    ${e==="l1"&&[40,96,152].map((r,a)=>b`<g><path d=${`M0 ${r-20}Q200 ${r+46} 400 ${r-20}`} fill="none" stroke="#0007" />${Array.from({length:15},(o,l)=>{let c=(l+.5)/15,u=(1-c)*(1-c)*(r-20)+2*c*(1-c)*(r+46)+c*c*(r-20);return b`<circle cx=${c*400} cy=${u+5} r=${11-a} fill=${t} opacity=".2" /><circle cx=${c*400} cy=${u+5} r=${4-a*.6} fill="#fff0cf" />`})}</g>`)}
    ${Array.from({length:e==="l2"?26:9},(r,a)=>{let o=e==="l2"?46+On(a,2)*308:90+a*27,l=e==="l2"?214+On(a,3)*76:250,c=e==="l2"?10+On(a,4)*34:16;return b`<g><circle cx=${o} cy=${l-c} r=${e==="l2"?17:12} fill=${t} opacity=".25" /><rect x=${o-2.5} y=${l-c} width="5" height=${c} fill="#f6eed9" /><ellipse cx=${o} cy=${l-c-5} rx="2.8" ry="6" fill="#ffd58a" /></g>`})}
  </svg>`}function Td({event:n,readOnly:e}){let[t,i]=me("fleurs"),[s,r]=me(""),a=Rr[t],o=n.inspi[t],l=a.items.find(d=>d.id===(s||o))||a.items[0],c=()=>{Ce(d=>{we(d,n.id).inspi[t]=l.id,d.journal.push({eventId:n.id,at:new Date().toISOString().slice(0,10),text:`Coup de cœur ${a.label.toLowerCase()} : « ${l.nom} »`,by:e?"Maison":"Mariés"})}),Ae(`« ${l.nom} » retenu. La maison le voit dans votre dossier.`,{undoable:!0})},u=Object.values(n.inspi).filter(Boolean).length;return b`
    <div class="inspi">
      <div class="inspi-main">
        <nav class="seg wide" aria-label="Planches">${Object.entries(Rr).map(([d,h])=>b`<button aria-pressed=${d===t} onClick=${()=>{i(d),r("")}}>${h.label}</button>`)}</nav>
        <figure class="board">
          <${Hp} kind=${t} item=${l} event=${n} />
          <figcaption>
            <div><h2>${l.nom}</h2><p>${l.texte}</p><p class="swatches">${l.tons.map(d=>b`<i style=${`background:${d}`} title=${d}></i>`)}</p></div>
            ${o===l.id?b`<p class="chosen">${eE()}Retenu</p>`:b`<button class="btn copper" onClick=${c}>Retenir cette planche</button>`}
          </figcaption>
        </figure>
        <div class="thumbs">${a.items.map(d=>b`<button aria-pressed=${d.id===l.id} onClick=${()=>r(d.id)}><${Hp} kind=${t} item=${d} event=${n} /><span>${d.nom}${o===d.id?b`<small>retenu</small>`:""}</span></button>`)}</div>
      </div>
      <aside class="inspi-side">
        <h2>Votre univers</h2>
        <p class="muted">${u} planche(s) retenue(s) sur 4. ${Oe(n)}, palette « ${n.palette.toLowerCase()} ».</p>
        <ul>${Object.entries(Rr).map(([d,h])=>{let p=h.items.find(m=>m.id===n.inspi[d]);return b`<li><button onClick=${()=>{i(d),r("")}}>${p?b`<${Hp} kind=${d} item=${p} event=${n} />`:b`<i class="blank"></i>`}<span><small>${h.label}</small><strong>${p?p.nom:"À choisir"}</strong></span></button></li>`})}</ul>
      </aside>
    </div>`}var On,Hp,eE,Vp=et(()=>{Ft();Gt();Yt();Sn();Bt();en();On=(n,e=1)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};Hp=({kind:n,item:e,event:t})=>{let i=Number(e.id.slice(1));return n==="fleurs"?Jw({tons:e.tons,seed:i}):n==="table"?Zw({tons:e.tons}):n==="papeterie"?Kw({tons:e.tons,id:e.id,a:t.a.split(" ")[0],b:t.b.split(" ")[0],date:Ot(t.date)}):Qw({tons:e.tons,id:e.id})};eE=()=>b`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>`});function dv(n,e,t){let i=Tt(n,e.vendorId),s=()=>{Ce(r=>Hl(r,e.id,t)),Ae(t==="valide"?`${i.name} validé. L’acompte apparaît dans vos règlements.`:`${i.name} écarté.`,{undoable:!0})};t==="refuse"?dn({title:"Écarter cette proposition",body:`${i.name} ne sera pas retenu pour votre mariage.`,action:"Écarter",onConfirm:s}):s()}function tE({id:n}){let{data:e}=Te(),t=e.bookings.find(r=>r.id===n),i=Tt(e,t.vendorId),s=_n(e,t.eventId).filter(r=>r.bookingId===t.id);return b`
    <${Wt} title=${i.name} onClose=${Ye} wide>
      <p class="modal-text">${t.cat}. ${i.note}</p>
      ${t.note&&b`<blockquote>${t.note}</blockquote>`}
      <table class="data lines"><tbody>${pd(i,t.amount).map(r=>b`<tr><td>${r.label}</td><td class="num">${ae(r.value)}</td></tr>`)}</tbody>
        <tfoot><tr><th>Total TTC</th><td class="num">${ae(t.amount)}</td></tr></tfoot></table>
      <dl class="kv">
        <div><dt>Interlocuteur</dt><dd>${i.contact}</dd></div>
        <div><dt>Joindre</dt><dd><a href=${`tel:${i.tel.replace(/ /g,"")}`}>${i.tel}</a><br /><a href=${`mailto:${i.email}`}>${i.email}</a></dd></div>
        <div><dt>Sur place le jour J</dt><dd>${i.team} personne(s)</dd></div>
        ${s.map(r=>b`<div><dt>${r.label.split(", ").at(-1)}</dt><dd>${ae(r.amount)}, ${r.paidAt?`réglé le ${Nt(r.paidAt)}`:`dû le ${Nt(r.due)}`}</dd></div>`)}
      </dl>
      <div class="modal-actions">
        <button class="btn ghost" onClick=${()=>Rt("devis",t.id,t.eventId)}>Ouvrir le devis</button>
        ${t.status==="valide"&&b`<button class="btn ghost" onClick=${()=>Rt("presta",t.id,t.eventId)}>Voir le contrat</button>`}
        <button class="btn primary" onClick=${Ye}>Fermer</button>
      </div>
    <//>`}function nE({event:n,cat:e,options:t}){let{data:i}=Te(),s=Wn(i,n).rows.find(o=>o.cat===e),r=t.map(o=>pd(Tt(i,o.vendorId),o.amount)),a=Math.min(...t.map(o=>o.amount));return b`
    <section class="compare" style=${`--n:${t.length}`}>
      <header><h2>${e}</h2><p>${t.length>1?`${t.length} propositions à comparer. En retenir une écarte les autres.`:"Une proposition de la maison."} ${s.prevu?`Poste prévu : ${ae(s.prevu)}.`:""}</p></header>
      <div class="compare-grid">
        ${t.map((o,l)=>{let c=Tt(i,o.vendorId),u=s.engage+o.amount-s.prevu;return b`
            <article key=${o.id}>
              <h3>${c.name}</h3>
              <p class="compare-price">${ae(o.amount)}<small>TTC</small>${t.length>1&&o.amount===a?b`<em>le plus doux</em>`:""}</p>
              <p>${c.note}</p>
              ${o.note&&b`<p class="house-word"><b>Notre mot.</b> ${o.note}</p>`}
              <ul class="included">${r[l].map(d=>b`<li><span>${d.label}</span><b>${ae(d.value)}</b></li>`)}</ul>
              <p class=${u>0?"prop-budget over":"prop-budget"}>${u>0?`Dépasse le poste de ${ae(u)}.`:`Laisse ${ae(-u)} sur le poste.`} ${c.team} personne(s) le jour J.</p>
              <div class="prop-actions">
                <button class="btn primary" onClick=${()=>dv(i,o,"valide")}>Valider</button>
                <button class="btn ghost" onClick=${()=>dv(i,o,"refuse")}>Écarter</button>
                <button class="link" onClick=${()=>Rt("devis",o.id,n.id)}>Devis</button>
              </div>
            </article>`})}
      </div>
    </section>`}function pv({event:n}){let{data:e}=Te(),[t,i]=me(!1),s=ln(e,n.id),r=s.filter(c=>c.status==="propose"),a=s.filter(c=>c.status==="valide"),o=s.filter(c=>c.status==="refuse"),l=[...new Set(r.map(c=>c.cat))];return b`
    ${!r.length&&b`<${qt} title="Rien à valider">La maison vous préviendra dès qu’un prestataire attend votre accord.<//>`}
    ${l.map(c=>b`<${nE} key=${c} event=${n} cat=${c} options=${r.filter(u=>u.cat===c)} />`)}
    <h2 class="h-section">Votre équipe de fête</h2>
    ${!a.length&&b`<p class="muted">Aucun prestataire retenu pour l’instant.</p>`}
    <ul class="crew">
      ${a.map(c=>{let u=Tt(e,c.vendorId),h=_n(e,n.id).filter(p=>p.bookingId===c.id).filter(p=>p.paidAt).reduce((p,m)=>p+m.amount,0);return b`
          <li key=${c.id}><button onClick=${()=>hv(c.id)}>
            <small>${c.cat}</small><strong>${u.name}</strong><span>${u.contact}, ${u.tel}</span>
            <span class="bar"><span style=${`width:${100*h/c.amount}%`}></span></span>
            <span class="crew-money">${ae(h)} réglés sur ${ae(c.amount)}</span>
          </button></li>`})}
    </ul>
    ${o.length>0&&b`
      <button class="link" onClick=${()=>i(!t)} aria-expanded=${t}>${t?"Masquer":"Voir"} les propositions écartées (${o.length}) ${Le({n:"next",size:14})}</button>
      ${t&&b`<ul class="rows links">${o.map(c=>b`<li key=${c.id}><button onClick=${()=>hv(c.id)}><span class="guest-main"><strong>${Tt(e,c.vendorId).name}</strong><small>${c.cat}. ${c.note}</small></span><span class="pay-amount">${ae(c.amount)}</span><${wn}>Écarté<//></button></li>`)}</ul>`}`}`}var hv,fv=et(()=>{Ft();Gt();Yt();Bt();en();ki();hv=n=>$t(()=>b`<${tE} id=${n} />`)});function gv({event:n}){let[e,t]=me("mois"),i=Dn(n),s=[];for(let l of i){let c=l.due.slice(0,7),u=s.find(d=>d.key===c);u||s.push(u={key:c,items:[]}),u.items.push(l)}let r=re().slice(0,7),a=n.date.slice(0,7),o=l=>{Ce(c=>Pr(c,n.id,l.id)),Ae(l.doneOn?"Tâche rouverte.":"Tâche faite.",{undoable:!0})};return b`
    <div class="toolbar">
      <div class="seg" role="group" aria-label="Présentation">
        <button aria-pressed=${e==="mois"} onClick=${()=>t("mois")}>Mois par mois</button>
        <button aria-pressed=${e==="liste"} onClick=${()=>t("liste")}>En liste</button>
      </div>
      <p class="muted">${i.filter(l=>l.doneOn).length} faites, ${i.filter(l=>!l.doneOn&&l.who==="maries").length} à vous, ${i.filter(l=>!l.doneOn&&l.who==="maison").length} à la maison.</p>
    </div>
    ${e==="liste"?b`<div class="card"><${md} event=${n} mine /></div>`:b`
      <ol class="months">
        ${s.map(l=>b`
          <li key=${l.key} class=${l.key<r?"past":l.key===r?"now":""}>
            <h2>${Mi(l.key+"-01")}${l.key===r?b`<em>ce mois-ci</em>`:""}${l.key===a?b`<em>le mariage</em>`:""}</h2>
            <ul>${l.items.map(c=>b`
              <li class=${`${c.doneOn?"done":""}${c.late?" late":""}`} key=${c.id}>
                ${c.who==="maries"?b`<label class="check"><input type="checkbox" checked=${!!c.doneOn} onChange=${()=>o(c)} /><span class="box">${Le({n:"check",size:14})}</span><span class="task-title">${c.title}<small>${Xe(c.due)}, à vous</small></span></label>`:b`<p class="house-task"><i>${c.doneOn?"✓":""}</i><span class="task-title">${c.title}<small>${Xe(c.due)}, la maison s’en charge</small></span></p>`}
              </li>`)}</ul>
          </li>`)}
      </ol>`}`}function Ad({event:n,readOnly:e}){let{data:t}=Te(),i=cn(t,n),s=i.oui-i.enfants,r=ln(t,n.id).find(c=>c.cat==="Traiteur"&&c.status==="valide"),a=qn(t,n.id).filter(c=>c.rsvp==="oui"&&c.regime!=="Aucun"),o=(c,u)=>{Ce(d=>{we(d,n.id).menu[c]=u,d.journal.push({eventId:n.id,at:re(),text:`Menu : ${Cr[c].toLowerCase()} choisi`,by:e?"Maison":"Mariés"})}),Ae(`${Cr[c]} : choix noté.`,{undoable:!0})},l=[["Champagne au toast",Math.ceil(s/6),"bouteilles"],["Vin blanc",Math.ceil(s/5),"bouteilles"],["Vin rouge",Math.ceil(s/4),"bouteilles"],["Eau plate et pétillante",Math.ceil(i.couverts*.9),"litres"]];return b`
    <div class="menu-layout">
      <div class="carte">
        <header><p>${n.a.split(" ")[0]} et ${n.b.split(" ")[0]}</p><h2>${Ot(n.date)}</h2></header>
        ${Object.entries(Cr).map(([c,u])=>b`
          <fieldset key=${c}><legend>${u}</legend>
            ${Pl[c].map((d,h)=>b`<label class=${n.menu[c]===h?"on":""}><input type="radio" name=${`m-${c}`} checked=${n.menu[c]===h} onChange=${()=>o(c,h)} /><span>${d}</span></label>`)}
          </fieldset>`)}
      </div>
      <aside class="menu-side">
        <section class="pane">
          <header><h2>En cuisine</h2></header>
          <p class="muted">${r?`${Tt(t,r.vendorId).name} reçoit ces choix avec les effectifs, quatorze jours avant.`:"Le traiteur reste à retenir : ces choix lui seront transmis."}</p>
          <dl class="mini">
            <div><dt>Couverts</dt><dd>${i.couverts}</dd></div><div><dt>Menus enfant</dt><dd>${i.enfants}</dd></div>
            <div><dt>Assiettes adaptées</dt><dd>${a.length}</dd></div><div><dt>Adultes</dt><dd>${s}</dd></div>
          </dl>
        </section>
        <section class="pane">
          <header><h2>Les bouteilles</h2></header>
          <ul class="rows">${l.map(([c,u,d])=>b`<li><span class="guest-main"><strong>${c}</strong></span><span class="pay-amount">${u} ${d}</span></li>`)}</ul>
          <p class="muted">Calcul : une bouteille de champagne pour six adultes, une de blanc pour cinq, une de rouge pour quatre.</p>
        </section>
        <section class="pane">
          <header><h2>Pour chacun</h2></header>
          ${!a.length&&b`<p class="muted">Aucun régime signalé.</p>`}
          <ul class="rows">${Object.entries(i.regimes).map(([c,u])=>b`<li><span class="guest-main"><strong>${c}</strong><small>${Ll[c]}</small></span><span class="pay-amount">${u}</span></li>`)}</ul>
        </section>
      </aside>
    </div>`}function sE({current:n,rain:e}){let t=(o,l,c,u,d,h,p=14)=>b`<g class=${`zone ${h||""}`}><rect x=${o} y=${l} width=${c} height=${u} rx=${p} /><text x=${o+c/2} y=${l+u-12}>${d}</text></g>`,i=n==null?void 0:n.lieu,[s,r]=iE(e&&["Jardin","Allée","Parc","Terrasse"].includes(i)?"Salle":i),a=o=>i===o||i==="Salle et jardin"&&(o==="Salle"||o==="Jardin")?"on":"";return b`<svg class=${`siteplan${e?" rain":""}`} viewBox="0 0 760 500" role="img" aria-label=${n?`${n.titre}, ${n.lieu}`:"Plan du lieu"}>
    <rect width="760" height="500" rx="18" class="grounds" />
    <path d="M40 500C90 430 120 440 180 410S290 390 330 380" class="path" />
    ${t(70,56,190,120,"Suite de préparation",a("Suite"))}
    ${t(290,40,340,160,"Orangerie, salle du dîner",a("Salle"))}
    <g class=${`zone dance ${a("Piste")}`}><circle cx="560" cy="120" r="48" /><text x="560" y="150">Piste</text></g>
    ${t(290,214,220,78,"Terrasse",a("Terrasse"))}
    ${t(240,320,190,130,"Jardin, cérémonie",a("Jardin"))}
    ${t(510,320,210,140,"Parc",a("Parc"),60)}
    ${t(60,370,150,80,"Allée et parking",a("Allée"))}
    ${Array.from({length:16},(o,l)=>b`<circle class="tree" cx=${l<8?40+l*98:l%2?742:24} cy=${l<8?l%2?478:18:90+(l-8)*46} r=${9+l%3*3} />`)}
    ${Array.from({length:7},(o,l)=>b`<circle class="tbl-dot" cx=${322+l*44} cy=${88+l%2*36} r="11" />`)}
    ${n&&b`<g class="pin" style=${`transform:translate(${s}px, ${r}px)`}><circle r="22" class="halo" /><circle r="9" /></g>`}
    ${e&&b`<text class="rain-note" x="380" y="482">Repli : les moments du jardin passent sous abri</text>`}
  </svg>`}function vv({event:n}){var d;let{data:e}=Te(),t=[...n.jourj].sort((h,p)=>h.t-p.t),[i,s]=me(()=>{var h,p;return((h=t.find(m=>m.titre.startsWith("Cérémonie")))==null?void 0:h.id)||((p=t[0])==null?void 0:p.id)}),[r,a]=me(!1),o=t.find(h=>h.id===i)||t[0],l=t.indexOf(o),c=wt(e,n.lead),u=ln(e,n.id).filter(h=>h.status==="valide"&&h.cat===(o==null?void 0:o.who));return b`
    <div class="day-layout">
      <ol class="hours">
        ${t.map(h=>b`<li key=${h.id}><button aria-pressed=${h.id===(o==null?void 0:o.id)} onClick=${()=>s(h.id)}><time>${Ut(h.t)}</time><span>${h.titre}<small>${h.lieu}, ${h.d} min</small></span></button></li>`)}
      </ol>
      <div class="day-main">
        <div class="day-now">
          <div><time>${Ut(o.t)}</time><h2>${o.titre}</h2><p>${o.lieu}, jusqu’à ${Ut(o.t+o.d)}. ${o.note}</p></div>
          <div class="day-nav"><button class="btn ghost small" disabled=${l<=0} onClick=${()=>s(t[l-1].id)}>Avant</button><button class="btn primary small" disabled=${l>=t.length-1} onClick=${()=>s(t[l+1].id)}>Ensuite</button></div>
        </div>
        <${sE} current=${o} rain=${r} />
        <label class="switch"><input type="checkbox" checked=${r} onChange=${h=>a(h.target.checked)} /><span></span>Voir le plan de pluie</label>
        ${r&&b`<p class="rain-text">${Rs(n)}</p>`}
        <dl class="mini wide">
          <div><dt>Qui mène ce moment</dt><dd>${u.length?Tt(e,u[0].vendorId).name:o.who==="Maison"?c.name:o.who}</dd></div>
          <div><dt>Le numéro du jour</dt><dd><a href=${`tel:${c.tel.replace(/ /g,"")}`}>${c.tel}</a></dd></div>
          <div><dt>Accès</dt><dd>${((d=vn[n.venueId])==null?void 0:d.acces)||"Précisé après le choix du lieu."}</dd></div>
        </dl>
      </div>
    </div>`}var mv,iE,Gp=et(()=>{Ft();Gt();Yt();Bt();Sn();Ts();en();Ua();mv={Allée:[140,420],Jardin:[330,380],Parc:[610,400],Terrasse:[400,250],Salle:[400,120],Piste:[560,130],Suite:[170,110],"Salle et jardin":[370,250]},iE=n=>mv[n]||mv.Salle});function _v({event:n}){let{data:e}=Te(),[t,i]=me(""),s=Oa(e,n),r=s.filter(o=>o.title.toLowerCase().includes(t.trim().toLowerCase())),a=["Maison","Prestataires","Le jour J","Comptes rendus"];return b`
    <div class="toolbar">
      <label class="search">${Le({n:"search",size:16})}<span class="vh">Chercher un document</span><input type="search" placeholder="Chercher une pièce" value=${t} onInput=${o=>i(o.target.value)} /></label>
      <p class="muted">${s.length} documents. Ils se lisent ici et s’impriment.</p>
    </div>
    <div class="doc-groups">
      ${a.map(o=>{let l=r.filter(c=>c.group===o);return l.length?b`
          <section class="pane" key=${o}>
            <header><h2>${o==="Maison"?"Avec la maison":o}</h2><span class="muted">${l.length}</span></header>
            <ul class="files">${l.map(c=>b`
              <li key=${c.key}><button onClick=${()=>Rt(c.kind,c.ref,c.eventId)}>
                <i class="sheet-ico" data-k=${c.kind} aria-hidden="true"></i>
                <span><strong>${c.title}</strong><small>${Fa[c.kind]}, ${Xe(c.date)}${c.note?`, ${c.note.toLowerCase()}`:""}</small></span>
              </button></li>`)}</ul>
          </section>`:null})}
    </div>`}function rE({eventId:n}){let{data:e}=Te(),t=we(e,n),i=Qt({date:ce(re(),7),time:"18:00",topic:""},s=>({date:s.date>re()?null:"Une date à venir.",topic:s.topic.trim().length<3?"De quoi voulez-vous parler ?":null}));return b`
    <${Wt} title="Demander un rendez-vous" onClose=${Ye} small>
      <form noValidate onSubmit=${i.submit(s=>{let r=t.lead;if(e.appointments.some(o=>o.who===r&&o.date===s.date&&Math.abs(Number(o.time.slice(0,2))*60+Number(o.time.slice(3))-(Number(s.time.slice(0,2))*60+Number(s.time.slice(3))))<60)){Ae("Votre référent est déjà pris à cette heure. Choisissez-en une autre.",{tone:"bad"});return}Ce(o=>{o.appointments.push({id:`a-${Date.now()}`,eventId:n,requestId:null,kind:"demande",title:s.topic.trim(),date:s.date,time:s.time,dur:60,place:"Atelier Célandre",who:r,travel:0,report:"",prep:"Demandé par les mariés."})}),Ye(),Ae("Rendez-vous inscrit à l’agenda de la maison.",{undoable:!0})})}>
        <div class="grid">
          <${fe} label="Jour" error=${i.errors.date}><input type="date" ...${i.bind("date")} /><//>
          <${fe} label="Heure"><input type="time" ...${i.bind("time")} /><//>
          <${fe} label="Sujet" error=${i.errors.topic} wide><input ...${i.bind("topic")} /><//>
        </div>
        <div class="modal-actions"><button type="button" class="btn ghost" onClick=${Ye}>Annuler</button><button class="btn primary">Demander</button></div>
      </form>
    <//>`}function xv({event:n}){let{data:e}=Te(),t=e.appointments.filter(r=>r.eventId===n.id).sort((r,a)=>(r.date+r.time).localeCompare(a.date+a.time)),i=t.filter(r=>r.date>=re()),s=t.filter(r=>r.date<re()).reverse();return b`
    <div class="toolbar"><p class="muted grow">Les rendez-vous se préparent ici, les comptes rendus y restent.</p>
      <button class="btn primary small" onClick=${()=>$t(()=>b`<${rE} eventId=${n.id} />`)}>${Le({n:"plus",size:15})} Demander un rendez-vous</button></div>
    <div class="meet-layout">
      <section>
        <h2 class="h-section">À venir</h2>
        ${!i.length&&b`<p class="muted">Aucun rendez-vous prévu pour le moment.</p>`}
        <ol class="meet">${i.map(r=>{var a;return b`
          <li key=${r.id}>
            <p class="meet-date"><b>${Xe(r.date)}</b>${r.time}<small>${Mn(r.date)}</small></p>
            <div>
              <h3>${r.title}</h3>
              <p>${r.place}. Avec ${(a=wt(e,r.who))==null?void 0:a.name}, ${r.dur} minutes.</p>
              ${r.prep&&b`<p class="house-word"><b>À préparer.</b> ${r.prep}</p>`}
              ${r.travel>0&&b`<p class="muted">Compter ${Ut(r.travel).replace(/^0/,"")} de trajet depuis Senlis.</p>`}
            </div>
          </li>`})}</ol>
      </section>
      <section>
        <h2 class="h-section">Déjà passés</h2>
        <ul class="rows links">${s.map(r=>b`
          <li key=${r.id}><button onClick=${()=>r.report&&Rt("cr",r.id,n.id)}>
            <span class="guest-main"><strong>${r.title}</strong><small>${r.report?r.report:"Sans compte rendu."}</small></span>
            <span class="when-r">${Xe(r.date)}</span>
          </button></li>`)}</ul>
      </section>
    </div>`}function bv({event:n}){let{data:e}=Te(),t=n.prefs||{email:!0,sms:!1,partage:!0},i=(a,o)=>{Ce(l=>{we(l,n.id).prefs={...t,[a]:o}}),Ae("Préférence enregistrée.",{undoable:!0})},s=Qt({email:n.email,tel:n.tel,adresse:n.adresse||""},a=>({email:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email.trim())?null:"Adresse incomplète.",tel:a.tel.trim().length>=10?null:"Un numéro."})),r=(a,o,l)=>b`<label class="switch row"><input type="checkbox" checked=${t[a]} onChange=${c=>i(a,c.target.checked)} /><span></span><i>${o}<small>${l}</small></i></label>`;return b`
    <div class="account">
      <form class="card" noValidate onSubmit=${s.submit(a=>{Ce(o=>Object.assign(we(o,n.id),{email:a.email.trim(),tel:a.tel.trim(),adresse:a.adresse.trim()})),Ae("Coordonnées enregistrées. La maison les voit à jour.",{undoable:!0})})}>
        <h2>Vos coordonnées</h2>
        <p class="muted">${n.a} et ${n.b}.</p>
        <div class="form-stack">
          <${fe} label="Adresse électronique" error=${s.errors.email}><input type="email" ...${s.bind("email")} /><//>
          <${fe} label="Téléphone" error=${s.errors.tel}><input ...${s.bind("tel")} /><//>
          <${fe} label="Adresse postale"><input placeholder="Pour l’envoi de l’album" ...${s.bind("adresse")} /><//>
        </div>
        <button class="btn primary">Enregistrer</button>
        <h2 class="spaced">Vos préférences</h2>
        ${r("email","Résumé par courriel","Un message chaque semaine avec ce qui vous attend.")}
        ${r("sms","Rappels par SMS","La veille des rendez-vous. Simulé : rien n’est envoyé.")}
        ${r("partage","Partager la feuille de route aux témoins","Ils reçoivent le déroulé sans les montants.")}
      </form>
      <div class="stack-col">
        <${zp} event=${n} />
        <section class="card">
          <h2>Questions fréquentes</h2>
          ${Xf.map(([a,o])=>b`<details><summary>${a}</summary><p>${o}</p></details>`)}
        </section>
        <section class="card">
          <h2>Conseils du moment</h2>
          <ul class="tips">${Object.values(Zs).slice(0,3).map(a=>b`<li>${a}</li>`)}</ul>
          ${n.venueId&&b`<p class="muted">${vn[n.venueId].acces}</p>`}
        </section>
      </div>
    </div>`}var yv=et(()=>{Ft();Gt();Yt();xd();Bt();Sn();Ts();en();ki();Ed()});var Mv={};_l(Mv,{Client:()=>uE});function lE({request:n}){let e=["Demande reçue","Premier échange","Dossier ouvert"],t=n.status==="nouvelle"?0:1;return b`
    <section class="cl-wait">
      <h1>${n.status==="refusee"?"Nous ne pourrons pas vous accompagner":"Votre demande est entre nos mains"}</h1>
      <p>${n.status==="refusee"?"La date demandée n’est plus tenable de notre côté. Écrivez-nous si une autre date vous convient.":`Reçue ${Mn(n.createdAt)} pour le ${Ot(n.date)}, ${n.guests} invités, formule « ${on(n.formule).nom} ».`}</p>
      ${n.status!=="refusee"&&b`<ol class="steps">${e.map((i,s)=>b`<li class=${s<=t?"on":""}><span></span>${i}</li>`)}</ol>`}
      <p>Dès que la maison ouvre votre dossier, le rétroplanning, le budget et la liste des invités apparaissent ici.</p>
      <a class="btn primary" href=${`#/gestion/demandes/${n.id}`}>Traiter la demande côté maison</a>
    </section>`}function cE({event:n}){let{data:e}=Te(),t=cn(e,n),i=Cs(e,n).filter(s=>s.type!=="attente");return b`
    <div class="seating-view">
      <${Ba} event=${n} readOnly />
      <aside class="pane">
        <header><h2>${t.assis} placés sur ${t.oui}</h2></header>
        <p class="muted">${i.length?`${Mt(i.length,"point","points")} à corriger par la maison.`:"Aucun voisinage à corriger."} Pour un changement, écrivez sur le sujet « Plan de table ».</p>
        <ul class="tables">${n.tables.map(s=>{let r=e.guests.filter(a=>a.eventId===n.id&&a.tableId===s.id&&a.rsvp!=="non");return r.length?b`<li><details><summary><b>${s.name}</b><span>${r.length} / ${s.seats}</span></summary><p>${r.map(a=>a.name).join(", ")}</p></details></li>`:null})}</ul>
        <a class="btn ghost" href="#/client/echanges">Demander un changement</a>
      </aside>
    </div>`}function uE({tab:n=""}){let{data:e,ui:t}=Te(),i=e.requests.filter(f=>!f.eventId&&f.status!=="refusee"),s=["e6","e3","e1","e0"],r=[...e.events].filter(f=>!s.includes(f.id)).sort((f,g)=>f.date.localeCompare(g.date)),a=e.requests.find(f=>f.id===t.couple),o=(a==null?void 0:a.eventId)||t.couple,l=we(e,o),c=!l&&e.requests.find(f=>f.id===o),u=l||(c?null:we(e,"e1")||e.events[0]);Vt(()=>{let f=document.querySelector(".cl-nav [aria-current]");f==null||f.scrollIntoView({inline:"center",block:"nearest"})},[n]);let d=u?ln(e,u.id).filter(f=>f.status==="propose").length:0,h=u?{prestataires:d,echanges:Dr(u,"maries"),reglements:_n(e,u.id).filter(f=>!f.paidAt&&En(f)==="retard").length}:{},p=f=>`${Oe(f)}, ${Xe(f.date)}`,[m,y]=oE[n]||[];return b`
    <div class="client">
      <aside class="cl-rail">
        <p class="cl-brand">Maison Célandre<small>Espace des mariés</small></p>
        <label class="cl-who">
          <span>Vous voyez l’espace de</span>
          <select value=${u?u.id:c.id} onChange=${f=>{$r({couple:f.target.value}),location.hash="#/client"}}>
            <optgroup label="Quatre moments du parcours">
              ${[["e6","au début"],["e3","en pleine préparation"],["e1","à quelques semaines"],["e0","après la fête"]].map(([f,g])=>{let M=we(e,f);return M?b`<option value=${f}>${Oe(M)}, ${g}</option>`:null})}
            </optgroup>
            <optgroup label="Autres dossiers">${r.map(f=>b`<option value=${f.id}>${p(f)}</option>`)}</optgroup>
            ${i.length>0&&b`<optgroup label="Demandes en cours">${i.map(f=>b`<option value=${f.id}>${Oe(f)}</option>`)}</optgroup>`}
          </select>
        </label>
        ${u&&b`
          <nav class="cl-nav" aria-label="Rubriques de l’espace">
            ${aE.map(([f,g])=>b`<p>${f}</p>${g.map(([M,E,S])=>b`
              <a href=${`#/client${M?`/${M}`:""}`} aria-current=${n===M?"page":void 0}>${Le({n:S,size:18})}<span>${E}</span>${h[M]?b`<b>${h[M]}</b>`:""}</a>`)}`)}
          </nav>`}
      </aside>
      <main class=${`cl-main cl-${n||"home"}`}>
        ${c?b`<${lE} request=${c} />`:b`
          ${m&&b`<header class="cl-title"><h1>${m}</h1><p>${y}</p></header>`}
          <div key=${`${u.id}-${n}`}>
            ${n==="inspiration"?b`<${Td} event=${u} />`:n==="prestataires"?b`<${pv} event=${u} />`:n==="budget"?b`<div class="card"><${gd} event=${u} /></div>`:n==="retroplanning"?b`<${gv} event=${u} />`:n==="invites"?b`<div class="card"><${_d} event=${u} /></div>`:n==="menu"?b`<${Ad} event=${u} />`:n==="table"?b`<${cE} event=${u} />`:n==="jour-j"?b`<${vv} event=${u} />`:n==="echanges"?b`<${bd} event=${u} me="maries" />`:n==="rendez-vous"?b`<${xv} event=${u} />`:n==="documents"?b`<${_v} event=${u} />`:n==="reglements"?b`<div class="card"><${vd} event=${u} role="maries" /></div>`:n==="profil"?b`<${bv} event=${u} />`:b`<${uv} event=${u} />`}
          </div>`}
        <footer class="app-foot">Projet de démonstration conçu par Venio. Entreprise et données fictives.</footer>
      </main>
    </div>`}var aE,oE,Sv=et(()=>{Ft();Gt();Yt();Bt();Sn();en();Ua();fl();Md();Ed();Vp();fv();Gp();yv();aE=[["Vous",[["","Notre mariage","home"],["inspiration","Inspiration","bloom"],["prestataires","Prestataires","people"],["budget","Budget","euro"]]],["La fête",[["retroplanning","Rétroplanning","calendar"],["invites","Invités","inbox"],["menu","Menu et vins","glass"],["table","Plan de table","table"],["jour-j","Le jour J","clock"]]],["Avec la maison",[["echanges","Échanges","chat"],["rendez-vous","Rendez-vous","calendar"],["documents","Documents","doc"],["reglements","Règlements","card"],["profil","Profil et aide","gear"]]]],oE={inspiration:["Carnet d’inspiration","La maison a composé des planches. Retenez ce qui vous ressemble."],prestataires:["Prestataires","La maison propose, vous comparez et vous décidez."],budget:["Budget","Poste par poste, avec chaque devis à portée de main. Les honoraires sont compris."],retroplanning:["Rétroplanning","Les dates suivent celle de votre mariage."],invites:["Invités","Réponses, régimes, enfants, nuits et navettes : tout arrive au plan de table et au traiteur."],menu:["Menu et vins","Composez la carte. Les quantités suivent vos réponses."],table:["Plan de table","La salle telle que la maison la dresse."],"jour-j":["Le jour J","Heure par heure, sur le plan du lieu."],echanges:["Échanges","Un sujet par question, avec les pièces."],"rendez-vous":["Rendez-vous","Ceux qui viennent, ceux qui ont eu lieu."],documents:["Documents","Contrats, devis, factures, comptes rendus et feuille de route."],reglements:["Règlements","Échéancier, factures et reçus."],profil:["Profil et aide","Vos coordonnées, vos préférences et les réponses aux questions fréquentes."]}});function Cd({value:n,base:e}){let{data:t}=Te(),i=[...t.events].sort((s,r)=>s.date.localeCompare(r.date));return b`
    <label class="picker"><span class="vh">Mariage affiché</span>
      <select class="input auto" value=${n} onChange=${s=>location.hash=`#/gestion/${e}/${s.target.value}`}>
        ${i.map(s=>b`<option value=${s.id}>${Oe(s)}, ${Xe(s.date)}</option>`)}
      </select>
    </label>`}var sn,wv,Ii=et(()=>{Ft();Gt();Yt();Bt();sn=({title:n,sub:e,children:t})=>b`
  <header class="view-head">
    <div><h1>${n}</h1>${e&&b`<p>${e}</p>`}</div>
    <div class="view-actions">${t}</div>
  </header>`,wv=n=>{var t;let e=[...n.events].sort((i,s)=>i.date.localeCompare(s.date));return(t=e.find(i=>Bn(i.date)>=0)||e.at(-1))==null?void 0:t.id}});function hE({data:n}){let e=n.appointments.filter(s=>s.date===re()).sort((s,r)=>s.time.localeCompare(r.time)),t=480,i=1200;return b`
    <section class="card day-board">
      <header class="card-head"><h2>La journée</h2><a href=${`#/gestion/agenda/${re()}`}>Ouvrir l’agenda</a></header>
      <div class="lanes">
        <div class="lane-hours"><span></span><div>${[8,10,12,14,16,18,20].map(s=>b`<time style=${`left:${(s*60-t)/(i-t)*100}%`}>${s} h</time>`)}</div></div>
        ${n.team.map(s=>b`
          <div class="lane" key=${s.id}>
            <a href=${`#/gestion/equipe/${s.id}`}><span class="avatar">${Ln(s.name)}</span>${s.name.split(" ")[0]}</a>
            <div>${e.filter(r=>r.who===s.id).map(r=>b`
              <a class=${`slot ${r.kind==="appel"?"call":""}`} href=${r.eventId?`#/gestion/mariages/${r.eventId}`:r.requestId?`#/gestion/demandes/${r.requestId}`:`#/gestion/agenda/${r.date}`}
                style=${`left:${(dE(r.time)-t)/(i-t)*100}%;width:${r.dur/(i-t)*100}%`} title=${`${r.time}, ${r.title}, ${r.place}`}><b>${r.time}</b> ${r.title}</a>`)}</div>
          </div>`)}
      </div>
      <ul class="rows day-list">${e.map(s=>{var r;return b`<li><span class="when"><b>${s.time}</b>${s.dur} min</span><span class="guest-main"><strong>${s.title}</strong><small>${(r=wt(n,s.who))==null?void 0:r.name}, ${s.place}</small></span></li>`})}${!e.length&&b`<li><p class="muted">Aucun rendez-vous aujourd’hui.</p></li>`}</ul>
    </section>`}function Ev(){let{data:n}=Te(),e=ql(n),t=zl(n).filter(p=>p.status==="confirme").slice(0,3),i=ce(re(),10),s=n.events.filter(p=>p.status==="confirme").flatMap(p=>Dn(p).filter(m=>!m.doneOn&&m.who==="maison"&&m.due<=i).map(m=>({...m,event:p}))).sort((p,m)=>p.due.localeCompare(m.due)),r=n.payments.filter(p=>we(n,p.eventId).status!=="option"),a=r.filter(p=>En(p)==="retard"),o=r.filter(p=>!p.paidAt&&p.due>=re()&&p.due<=ce(re(),30)),l=r.filter(p=>p.paidAt&&p.bookingId===null&&p.paidAt>=ce(re(),-30)),c=p=>p.reduce((m,y)=>m+y.amount,0),u=n.requests.filter(p=>p.status==="nouvelle"),d=n.events.flatMap(p=>Xl(n,p).slice(0,4).map(m=>({...m,e:p}))).sort((p,m)=>m.at.localeCompare(p.at)).slice(0,9),h=n.events.flatMap(p=>p.threads.flatMap(m=>m.messages.filter(y=>y.from==="maries"&&!y.readAt).map(y=>({m:y,th:m,e:p}))));return b`
    <${sn} title="Aujourd’hui" sub=${`${Ot(re())}. ${Mt(e.filter(p=>p.tone==="bad").length,"urgence")}, ${Mt(n.appointments.filter(p=>p.date===re()).length,"rendez-vous","rendez-vous")} aujourd’hui.`}>
      <a class="btn ghost small" href="#/gestion/pilotage">${Le({n:"chart",size:16})} Pilotage</a>
      <a class="btn primary small" href="#/gestion/demandes">${u.length?`${Mt(u.length,"demande nouvelle","demandes nouvelles")}`:"Demandes"}</a>
    <//>

    <div class="next-strip">
      ${t.map((p,m)=>{let y=Qs(p),f=cn(n,p),g=Wn(n,p);return b`
          <a class=${`next-card${m===0?" lead":""}`} key=${p.id} href=${`#/gestion/mariages/${p.id}`}>
            <span class="next-count">${Hi(p.date)}</span>
            <strong>${Oe(p)}</strong><small>${Xe(p.date)}, ${p.venue}</small>
            <${As} value=${y.done} max=${y.total} />
            <small>${y.done}/${y.total} étapes, ${f.oui} confirmés, ${Math.round(100*g.engage/g.budget)} % du budget</small>
          </a>`})}
    </div>

    <div class="today-cols">
      <div class="stack-col">
        <section class="card urgent">
          <header class="card-head"><h2>À traiter en premier <b>${e.length}</b></h2></header>
          ${!e.length&&b`<p class="muted">Rien d’urgent.</p>`}
          <ul class="alerts-list">${e.slice(0,9).map(p=>b`<li class=${p.tone}><a href=${`#/gestion/${p.sub}`}><strong>${p.text}</strong><small>${Oe(p.event)}, ${Hi(p.event.date)}</small>${Le({n:"next"})}</a></li>`)}</ul>
        </section>
        <${hE} data=${n} />
      </div>
      <div class="stack-col">
        ${u.length>0&&b`<section class="card urgent">
          <header class="card-head"><h2>Nouvelles demandes <b>${u.length}</b></h2><a href="#/gestion/demandes">Toutes</a></header>
          <ul class="rows links">${u.slice(0,3).map(p=>b`<li><a href=${`#/gestion/demandes/${p.id}`}><span class="guest-main"><strong>${p.a} et ${p.b}</strong><small>${Xe(p.date)} ${p.date.slice(0,4)}, ${p.guests} invités, ${ae(p.budget)}</small></span></a></li>`)}</ul>
        </section>`}
        <section class="card">
          <header class="card-head"><h2>L’argent</h2><a href="#/gestion/argent">Détail</a></header>
          <dl class="mini">
            <div><dt>Encaissé sur 30 jours</dt><dd>${ae(c(l))}</dd></div>
            <div><dt>Attendu sous 30 jours</dt><dd>${ae(c(o))}</dd></div>
            <div class=${a.length?"bad":""}><dt>En retard</dt><dd>${ae(c(a))}</dd></div>
          </dl>
          <ul class="rows links">${a.slice(0,3).map(p=>{let m=we(n,p.eventId);return b`<li><a href=${`#/gestion/mariages/${m.id}/argent`}><span class="guest-main"><strong>${Oe(m)}</strong><small>${p.label}</small></span><span class="pay-amount">${ae(p.amount)}</span></a></li>`})}</ul>
        </section>
        <section class="card">
          <header class="card-head"><h2>Messages non lus <b>${h.length}</b></h2></header>
          ${!h.length&&b`<p class="muted">Tout est lu.</p>`}
          <ul class="rows links">${h.slice(0,4).map(({m:p,th:m,e:y})=>b`<li><a href=${`#/gestion/mariages/${y.id}/echanges`}><span class="guest-main"><strong>${Oe(y)}, ${m.subject.toLowerCase()}</strong><small>${p.text}</small></span></a></li>`)}</ul>
        </section>
        <section class="card">
          <header class="card-head"><h2>Tâches de la maison <b>${s.length}</b></h2></header>
          ${!s.length&&b`<${qt} title="Rien à faire sous dix jours" />`}
          <ul class="rows">${s.slice(0,6).map(p=>{var m;return b`
            <li class="task" key=${p.event.id+p.id}>
              <label class="check"><input type="checkbox" onChange=${()=>{Ce(y=>Pr(y,p.event.id,p.id)),Ae("Tâche faite.",{undoable:!0})}} /><span class="box">${Le({n:"check",size:14})}</span><span class="task-title">${p.title}<small>${Oe(p.event)}, ${(m=wt(n,p.event.lead))==null?void 0:m.name.split(" ")[0]}</small></span></label>
              <span class=${`task-due${p.late?" late":""}`}>${Xe(p.due)}<small>${Mn(p.due)}</small></span>
            </li>`})}</ul>
        </section>
        <section class="card">
          <header class="card-head"><h2>Activité récente</h2></header>
          <ol class="feed">${d.map(p=>b`<li><time>${Xe(p.at)}</time><a href=${`#/gestion/mariages/${p.e.id}/journal`}><b>${Oe(p.e)}</b> ${p.text}</a></li>`)}</ol>
        </section>
      </div>
    </div>`}var dE,Tv=et(()=>{Ft();Gt();Yt();Bt();en();Ii();dE=n=>Number(n.slice(0,2))*60+Number(n.slice(3))});function Av(n,e){let t=Zt(re());return Array.from({length:e},(i,s)=>ui(new Date(t.getFullYear(),t.getMonth()+n+s,1,12)).slice(0,7))}function pE({months:n,series:e,sel:t,onSelect:i,unit:s=ae}){let r=Math.max(1,...n.flatMap(a=>e.map(o=>o.get(a))));return b`
    <div class="bars" style=${`--n:${n.length}`}>
      ${n.map(a=>b`
        <button key=${a} class=${t===a?"on":""} aria-pressed=${t===a} onClick=${()=>i(a)} onMouseEnter=${()=>i(a)}
          aria-label=${`${Mi(a+"-01")} : ${e.map(o=>`${o.label} ${s(o.get(a))}`).join(", ")}`}>
          <span class="bars-col">${e.map(o=>b`<i class=${o.cls} style=${`height:${o.get(a)/r*100}%`}></i>`)}</span>
          <small>${qa(a+"-01")}</small>
        </button>`)}
    </div>`}function Cv(){let{data:n}=Te(),e=n.events.filter(v=>v.status!=="annule"&&v.status!=="option"),t=Av(-11,15),[i,s]=me(()=>(e.map(v=>v.date).filter(v=>v<=re()).sort().at(-1)||re()).slice(0,7)),r=[...e.map(v=>({...v,couple:Oe(v)})),...n.history],a=v=>r.filter(_=>_.date.slice(0,7)===v),o=v=>`${Number(v.slice(0,4))-1}${v.slice(4)}`,l=v=>v.threads?os(Wn(n,v).rows.at(-1).engage).ht:os(v.honoraires).ht,c=ce(re(),-365),u=r.filter(v=>v.date>c&&v.date<=re()),d=r.filter(v=>v.date>ce(c,-365)&&v.date<=c),h=r.filter(v=>v.date>re()&&v.date<=ce(re(),365)),p=e.filter(v=>v.date>c).map(v=>({e:v,...Ya(n,v)})).sort((v,_)=>v.margin/Math.max(1,v.ht)-_.margin/Math.max(1,_.ht)),m=(v,_)=>_?Math.round(100*(v-_)/_):0,y=[["Mariages sur 12 mois",u.length,d.length,v=>v],["Honoraires hors taxes",Qn(u,l),Qn(d,l),ae],["Budgets confiés",Qn(u,v=>v.budget),Qn(d,v=>v.budget),ae],["Invités accueillis",Qn(u,v=>v.guests||v.guestsExpected),Qn(d,v=>v.guests||v.guestsExpected),v=>v]],f=di.map(v=>{let _=[...u,...h].filter(w=>w.formule===v.id);return{f:v,n:_.length,ht:Qn(_,l)}}),g=Math.max(1,...f.map(v=>v.ht)),M=Av(-2,8),E=a(i).sort((v,_)=>v.date.localeCompare(_.date)),S=ql(n).filter(v=>v.tone!=="neutral"),x=n.payments.filter(v=>En(v)==="retard"&&we(n,v.eventId).status!=="option");return b`
    <${sn} title="Pilotage" sub="Calculé à partir des dossiers, des factures et du rétroplanning.">
      <button class="btn ghost small" onClick=${()=>Gi("pilotage",[["Mois","Mariages","Honoraires HT","Mariages un an avant","Honoraires HT un an avant"],...t.map(v=>[v,a(v).length,(Qn(a(v),l)/100).toFixed(2),a(o(v)).length,(Qn(a(o(v)),l)/100).toFixed(2)])])}>Exporter en CSV</button>
    <//>

    <section class="card headline">
      ${y.map(([v,_,w,$])=>b`<div><span>${v}</span><strong>${$(_)}</strong><small class=${_>=w?"up":"down"}>${m(_,w)>=0?"+":""}${m(_,w)} % sur un an (${$(w)})</small></div>`)}
    </section>

    <div class="pilot-cols">
      <section class="card">
        <header class="card-head"><h2>Honoraires par mois de mariage</h2><p class="legend"><span><i class="paid"></i>Cette saison</span><span><i class="prev"></i>Un an avant</span></p></header>
        <${pE} months=${t} sel=${i} onSelect=${s} series=${[{label:"saison",cls:"prev",get:v=>Qn(a(o(v)),l)},{label:"honoraires",cls:"paid",get:v=>Qn(a(v),l)}]} />
      </section>
      <section class="card">
        <header class="card-head"><h2>${Mi(i+"-01")}</h2><span class="muted">${Mt(E.length,"mariage")}</span></header>
        ${!E.length&&b`<p class="muted">Aucun mariage ce mois-là.</p>`}
        <ul class="rows links">${E.map(v=>b`<li>${v.threads?b`<a href=${`#/gestion/mariages/${v.id}`}><span class="guest-main"><strong>${v.couple}</strong><small>${Xe(v.date)}, ${v.venue}</small></span><span class="pay-amount">${ae(l(v))}</span></a>`:b`<details class="arch"><summary><span class="guest-main"><strong>${v.couple}</strong><small>${Xe(v.date)} ${v.date.slice(0,4)}, archive</small></span><span class="pay-amount">${ae(l(v))}</span></summary><p>${on(v.formule).nom} à ${v.venue}. ${v.guests} invités, budget de ${ae(v.budget)}, honoraires ${ae(v.honoraires)} TTC, soldés.</p></details>`}</li>`)}</ul>
        <p class="total-line">Total : <strong>${ae(Qn(E,l))}</strong> HT</p>
      </section>

      <section class="card">
        <header class="card-head"><h2>Charge de l’équipe</h2><span class="muted">Mariages par mois, référent et second</span></header>
        <div class="table-wrap"><table class="heat">
          <thead><tr><th></th>${M.map(v=>b`<th>${qa(v+"-01")}</th>`)}</tr></thead>
          <tbody>${n.team.map(v=>b`<tr><th><a href=${`#/gestion/equipe/${v.id}`}>${v.name.split(" ")[0]}</a></th>${M.map(_=>{let w=e.filter(R=>R.date.startsWith(_)&&(R.lead===v.id||R.second===v.id)),$=w.filter(R=>R.lead===v.id).length;return b`<td style=${`--v:${Math.min(1,w.length/3)}`} title=${w.map(R=>`${Oe(R)} (${Xe(R.date)})`).join(", ")}>${w.length?b`<b>${w.length}</b><small>${$?`${$} réf.`:"second"}</small>`:""}</td>`})}</tr>`)}</tbody>
        </table></div>
      </section>
      <section class="card">
        <header class="card-head"><h2>Par formule</h2><span class="muted">12 mois passés et à venir</span></header>
        <ul class="shares">${f.map(({f:v,n:_,ht:w})=>b`<li><a href=${`#/gestion/mariages/formule/${v.id}`}><span>${v.nom}<small>${Mt(_,"mariage")}</small></span><b>${ae(w)}</b><i style=${`width:${100*w/g}%`}></i></a></li>`)}</ul>
      </section>

      <section class="card">
        <header class="card-head"><h2>Marge par dossier</h2><span class="muted">Honoraires HT moins heures à 38 € et déplacements</span></header>
        <div class="table-wrap"><table class="data compact">
          <thead><tr><th>Dossier</th><th class="num">Honoraires HT</th><th class="num">Coût estimé</th><th class="num">Marge</th></tr></thead>
          <tbody>${p.slice(0,9).map(v=>b`<tr><td><a href=${`#/gestion/mariages/${v.e.id}`}>${Oe(v.e)}</a></td><td class="num">${ae(v.ht)}</td><td class="num">${ae(v.cost)}</td><td class=${`num${v.margin/Math.max(1,v.ht)<.2?" bad":""}`}>${ae(v.margin)}</td></tr>`)}</tbody>
          <tfoot><tr><th>Sur ${p.length} dossiers</th><td class="num">${ae(Qn(p,v=>v.ht))}</td><td class="num">${ae(Qn(p,v=>v.cost))}</td><td class="num">${ae(Qn(p,v=>v.margin))}</td></tr></tfoot>
        </table></div>
      </section>
      <section class="card">
        <header class="card-head"><h2>Ce qui dérape</h2><span class="muted">${ae(Qn(x,v=>v.amount))} en retard</span></header>
        <ul class="alerts-list">${S.map(v=>b`<li class=${v.tone}><a href=${`#/gestion/${v.sub}`}><strong>${v.text}</strong><small>${Oe(v.event)}</small>${Le({n:"next"})}</a></li>`)}</ul>
      </section>
    </div>`}var Qn,Rv=et(()=>{Ft();Gt();Yt();Bt();Sn();en();Ii();Qn=(n,e)=>n.reduce((t,i)=>t+e(i),0)});function Rd({id:n,preset:e={},onSaved:t}){let{data:i}=Te(),s=i.appointments.find(o=>o.id===n),r=Qt(s?{...s,dur:String(s.dur),eventId:s.eventId||""}:{date:ce(re(),3),time:"10:00",dur:"60",title:"",kind:"rdv",who:"s1",place:"Atelier Célandre",eventId:"",...e},o=>{let l=o.date&&o.time&&dm(i,{id:n,date:o.date,time:o.time,dur:Number(o.dur),who:o.who});return{title:o.title.trim().length<3?"Un intitulé.":null,date:o.date?!s&&o.date<re()?"Cette date est passée.":null:"Une date.",time:o.time?l?`Déjà pris : « ${l.title} » à ${l.time}.`:null:"Une heure."}}),a=r.submit(o=>{let l={date:o.date,time:o.time,dur:Number(o.dur),title:o.title.trim(),kind:o.kind,who:o.who,place:o.place.trim()};Ce(c=>{let u=c.appointments.find(d=>d.id===n);u||(u={id:St("a"),eventId:null,requestId:e.requestId||null},c.appointments.push(u)),Object.assign(u,l,{eventId:o.eventId||u.eventId||null})}),t==null||t(),Ye(),Ae(s?"Rendez-vous déplacé.":"Rendez-vous noté.",{undoable:!0})});return b`
    <${Wt} title=${s?"Rendez-vous":"Nouveau rendez-vous"} onClose=${Ye}>
      <form noValidate onSubmit=${a}>
        <div class="grid">
          <${fe} label="Intitulé" error=${r.errors.title} wide><input ...${r.bind("title")} /><//>
          <${fe} label="Date" error=${r.errors.date}><input type="date" ...${r.bind("date")} /><//>
          <${fe} label="Heure" error=${r.errors.time}><input type="time" ...${r.bind("time")} /><//>
          <${fe} label="Durée"><select ...${r.bind("dur")}>${[30,60,90,120,180,240].map(o=>b`<option value=${o}>${o} minutes</option>`)}</select><//>
          <${fe} label="Nature"><select ...${r.bind("kind")}>${fE.map(([o,l])=>b`<option value=${o}>${l}</option>`)}</select><//>
          <${fe} label="Qui s’en charge"><select ...${r.bind("who")}>${i.team.map(o=>b`<option value=${o.id}>${o.name}</option>`)}</select><//>
          <${fe} label="Lieu"><input ...${r.bind("place")} /><//>
          <${fe} label="Dossier"><select ...${r.bind("eventId")}><option value="">Aucun</option>${i.events.map(o=>b`<option value=${o.id}>${Oe(o)}</option>`)}</select><//>
        </div>
        <div class="modal-actions">
          ${s&&b`<button type="button" class="btn ghost" style="margin-right:auto" onClick=${()=>dn({title:"Annuler ce rendez-vous",body:`« ${s.title} » sera retiré de l’agenda.`,action:"Retirer",onConfirm:()=>{Ce(o=>{o.appointments=o.appointments.filter(l=>l.id!==n)}),Ae("Rendez-vous retiré.",{undoable:!0})}})}>Retirer</button>`}
          <button type="button" class="btn ghost" onClick=${Ye}>Fermer</button>
          <button class="btn primary">Enregistrer</button>
        </div>
      </form>
    <//>`}function Iv({date:n}){let{data:e}=Te(),t=/^\d{4}-\d{2}-\d{2}$/.test(n||"")?n:re(),[i,s]=me(t.slice(0,7)),[r,a]=me(t),o=Zt(`${i}-01`),l=ce(ui(o),-((o.getDay()+6)%7)),c=Array.from({length:42},(f,g)=>ce(l,g)),u=c.slice(35).some(f=>f.startsWith(i))?c:c.slice(0,35),d=e.events.flatMap(f=>Dn(f).filter(g=>g.who==="maison"&&!g.doneOn).map(g=>({...g,e:f}))),h=f=>[...e.events.filter(g=>g.date===f).map(g=>({kind:"wed",key:g.id,label:Oe(g),sub:g.venue,href:`#/gestion/mariages/${g.id}`,time:"Jour J"})),...e.appointments.filter(g=>g.date===f).sort((g,M)=>g.time.localeCompare(M.time)).map(g=>{var M;return{kind:"appt",key:g.id,label:g.title,sub:`${((M=e.team.find(E=>E.id===g.who))==null?void 0:M.name.split(" ")[0])||""}, ${g.place}`,id:g.id,time:g.time}}),...d.filter(g=>g.due===f).map(g=>({kind:"task",key:g.e.id+g.id,label:g.title,sub:Oe(g.e),href:`#/gestion/mariages/${g.e.id}/retroplanning`,time:"Échéance"}))],p=f=>{let g=Zt(`${i}-01`),M=ui(new Date(g.getFullYear(),g.getMonth()+f,1,12));s(M.slice(0,7)),a(M)},m=h(r),y=()=>$t(()=>b`<${Rd} preset=${{date:r<re()?re():r}} />`);return b`
    <${sn} title="Agenda" sub="Mariages, rendez-vous et échéances de la maison">
      <button class="btn primary small" onClick=${y}>${Le({n:"plus",size:15})} Rendez-vous</button>
    <//>
    <div class="agenda">
      <section class="cal card">
        <header>
          <button class="icon-btn" aria-label="Mois précédent" onClick=${()=>p(-1)}>${Le({n:"back"})}</button>
          <h2>${Mi(`${i}-01`)}</h2>
          <button class="icon-btn" aria-label="Mois suivant" onClick=${()=>p(1)}>${Le({n:"next"})}</button>
          <button class="btn ghost small" onClick=${()=>{s(re().slice(0,7)),a(re())}}>Aujourd’hui</button>
        </header>
        <div class="cal-grid">
          ${["lun","mar","mer","jeu","ven","sam","dim"].map(f=>b`<span class="cal-dow">${f}</span>`)}
          ${u.map(f=>{let g=h(f);return b`
              <button key=${f} class=${`cal-day${f.startsWith(i)?"":" out"}${f===re()?" today":""}${g.some(M=>M.kind==="wed")?" wed":""}`} aria-pressed=${r===f}
                aria-label=${`${Ot(f)}, ${g.length} élément(s)`} onClick=${()=>a(f)}>
                <b>${Zt(f).getDate()}</b>
                ${g.slice(0,3).map(M=>b`<span class=${`ev ${M.kind}`}>${M.label}</span>`)}
                ${g.length>3&&b`<span class="ev more">+${g.length-3}</span>`}
              </button>`})}
        </div>
      </section>
      <section class="card day-panel">
        <h2>${Ot(r)}</h2>
        ${!m.length&&b`<${qt} title="Journée libre"><button class="btn ghost small" onClick=${y}>Noter un rendez-vous</button><//>`}
        <ul class="rows links">
          ${m.map(f=>b`
            <li key=${f.key}>${f.href?b`<a href=${f.href}><span class="when"><b>${f.time}</b></span><span class="guest-main"><strong>${f.label}</strong><small>${f.sub}</small></span></a>`:b`<button onClick=${()=>$t(()=>b`<${Rd} id=${f.id} />`)}><span class="when"><b>${f.time}</b></span><span class="guest-main"><strong>${f.label}</strong><small>${f.sub}</small></span></button>`}
            </li>`)}
        </ul>
      </section>
    </div>`}var fE,Wp=et(()=>{Ft();Gt();Yt();Bt();en();Ii();fE=[["rdv","Rendez-vous"],["decouverte","Premier rendez-vous"],["repere","Repérage"],["degustation","Dégustation"],["final","Réunion finale"],["debrief","Retour"],["appel","Appel"],["atelier","Atelier"],["demande","Demande des mariés"]]});function mE({id:n}){var a;let{data:e}=Te(),t=e.requests.find(o=>o.id===n),i=e.vendors.filter(o=>o.cat==="Lieu"),s=Qt({date:t.date,honoraires:String(e.settings.formules[t.formule]/100),venue:((a=i.find(o=>o.name===t.lieu))==null?void 0:a.name)||""},o=>({date:o.date?o.date<=re()?"La date doit être à venir.":hi(e,o.date).state!=="libre"?`Ce jour est ${hi(e,o.date).state==="option"?"en option pour":"réservé par"} ${Oe(hi(e,o.date).event)}.`:null:"Une date.",honoraires:wi(o.honoraires)?null:"Un montant positif."})),r=Vn(s.values.honoraires);return b`
    <${Wt} title=${`Ouvrir le dossier de ${Oe(t)}`} onClose=${Ye}>
      <form noValidate onSubmit=${s.submit(o=>{let l;Ce(c=>(l=hm(c,n,{honoraires:Vn(o.honoraires),venue:o.venue,date:o.date}),!!l)),Ye(),l&&(Ae("Dossier ouvert : rétroplanning, budget et échéances sont prêts."),location.hash=`#/gestion/mariages/${l}`)})}>
        <div class="grid">
          <${fe} label="Date du mariage" error=${s.errors.date}><input type="date" ...${s.bind("date")} /><//>
          <${fe} label="Honoraires TTC, en euros" error=${s.errors.honoraires} hint=${r>0?`Acompte de 30 % : ${ae(Math.round(r*.3))}`:""}><input inputmode="decimal" ...${s.bind("honoraires")} /><//>
          <${fe} label="Lieu" wide><select ...${s.bind("venue")}><option value="">À choisir ensemble</option>${i.map(o=>b`<option value=${o.name}>${o.name}</option>`)}</select><//>
        </div>
        <p class="modal-text">Sont créés : le rétroplanning calculé depuis la date, le budget par poste (${ae(t.budget)}), trois échéances d’honoraires, le déroulé type et les tables pour ${t.guests} invités. L’espace des mariés s’ouvre aussitôt.</p>
        <div class="modal-actions"><button type="button" class="btn ghost" onClick=${Ye}>Annuler</button><button class="btn primary">Ouvrir le dossier</button></div>
      </form>
    <//>`}function gE(){let{data:n}=Te(),e=Qt({a:"",b:"",email:"",tel:"",date:as(ce(re(),200)),guests:"80",formule:"complete",budget:"28000",lieu:"",message:""},t=>({a:t.a.trim().split(/\s+/).length<2?"Prénom et nom.":null,b:t.b.trim().split(/\s+/).length<2?"Prénom et nom.":null,email:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t.email.trim())?null:"Une adresse complète.",date:!t.date||t.date<=re()?"Une date à venir.":hi(n,t.date).state==="pris"?"Jour déjà réservé.":null,guests:Number(t.guests)>=2&&Number(t.guests)<=220?null:"Entre 2 et 220.",budget:wi(t.budget)?null:"Un montant positif."}));return b`
    <${Wt} title="Demande reçue par téléphone" onClose=${Ye}>
      <form noValidate onSubmit=${e.submit(t=>{let i;Ce(s=>{i=Gl(s,{a:t.a.trim(),b:t.b.trim(),email:t.email.trim(),tel:t.tel.trim(),date:t.date,guests:Number(t.guests),formule:t.formule,budget:Vn(t.budget),lieu:t.lieu.trim()||"Pas encore choisi",message:t.message.trim()})}),Ye(),Ae("Demande enregistrée.",{undoable:!0}),location.hash=`#/gestion/demandes/${i}`})}>
        <div class="grid">
          <${fe} label="L’une ou l’un" error=${e.errors.a}><input ...${e.bind("a")} /><//>
          <${fe} label="L’autre" error=${e.errors.b}><input ...${e.bind("b")} /><//>
          <${fe} label="Courriel" error=${e.errors.email}><input type="email" ...${e.bind("email")} /><//>
          <${fe} label="Téléphone"><input type="tel" ...${e.bind("tel")} /><//>
          <${fe} label="Date" error=${e.errors.date}><input type="date" ...${e.bind("date")} /><//>
          <${fe} label="Invités" error=${e.errors.guests}><input type="number" ...${e.bind("guests")} /><//>
          <${fe} label="Formule"><select ...${e.bind("formule")}>${di.map(t=>b`<option value=${t.id}>${t.nom}</option>`)}</select><//>
          <${fe} label="Budget, en euros" error=${e.errors.budget}><input inputmode="decimal" ...${e.bind("budget")} /><//>
          <${fe} label="Lieu envisagé" wide><input ...${e.bind("lieu")} /><//>
          <${fe} label="Notes de l’appel" wide><textarea rows="2" ...${e.bind("message")}></textarea><//>
        </div>
        <div class="modal-actions"><button type="button" class="btn ghost" onClick=${Ye}>Annuler</button><button class="btn primary">Enregistrer</button></div>
      </form>
    <//>`}function vE({r:n}){let{data:e}=Te(),t=hi(e,n.date,n.eventId),i=e.appointments.filter(a=>a.requestId===n.id).sort((a,o)=>a.date.localeCompare(o.date)),s=(a,o)=>{Ce(l=>{l.requests.find(c=>c.id===n.id).status=a}),Ae(o,{undoable:!0})},r=n.status==="nouvelle"||n.status==="contactee";return b`
    <article class="detail card">
      <a class="back" href="#/gestion/demandes">${Le({n:"back"})} Toutes les demandes</a>
      <header><h2>${n.a} et ${n.b}</h2><${wn} tone=${Id[n.status][0]}>${Id[n.status][1]}<//></header>
      <p class="muted">Reçue ${Mn(n.createdAt)}</p>
      <dl class="kv">
        <div><dt>Date souhaitée</dt><dd>${Ot(n.date)}${!n.eventId&&b` <${wn} tone=${t.state==="libre"?"good":t.state==="option"?"warn":"bad"}>${t.state==="libre"?"Libre":t.state==="option"?`En option, ${Oe(t.event)}`:`Prise par ${Oe(t.event)}`}<//>`}</dd></div>
        <div><dt>Formule</dt><dd>${on(n.formule).nom}</dd></div>
        <div><dt>Invités</dt><dd>${n.guests}</dd></div>
        <div><dt>Budget envisagé</dt><dd>${ae(n.budget)}</dd></div>
        <div><dt>Lieu</dt><dd>${n.lieu}</dd></div>
        <div><dt>Contact</dt><dd><a href=${`mailto:${n.email}`}>${n.email}</a>${n.tel&&b`<br /><a href=${`tel:${n.tel.replace(/ /g,"")}`}>${n.tel}</a>`}</dd></div>
      </dl>
      ${n.message&&b`<blockquote>${n.message}</blockquote>`}
      ${i.length>0&&b`<h3>Rendez-vous</h3><ul class="rows">${i.map(a=>b`<li><span class="when"><b>${a.time}</b>${Xe(a.date)}</span><span class="guest-main"><strong>${a.title}</strong><small>${a.place}</small></span></li>`)}</ul>`}
      <${fe} label="Notes de la maison">
        <textarea rows="3" value=${n.notes} placeholder="Ce que vous avez retenu de l’échange" onChange=${a=>{Ce(o=>{o.requests.find(l=>l.id===n.id).notes=a.target.value}),Ae("Note enregistrée.")}}></textarea>
      <//>
      <div class="actions">
        ${r&&b`<button class="btn primary" onClick=${()=>$t(()=>b`<${mE} id=${n.id} />`)}>Ouvrir le dossier</button>`}
        ${r&&b`<button class="btn ghost" onClick=${()=>$t(()=>b`<${Rd} preset=${{requestId:n.id,title:`Rendez-vous, ${Oe(n)}`}} onSaved=${()=>Ce(a=>{let o=a.requests.find(l=>l.id===n.id);o.status==="nouvelle"&&(o.status="contactee")})} />`)}>Caler un rendez-vous</button>`}
        ${n.status==="nouvelle"&&b`<button class="btn ghost" onClick=${()=>s("contactee","Demande marquée en échange.")}>Marquer comme rappelée</button>`}
        ${r&&b`<button class="btn ghost" onClick=${()=>dn({title:"Décliner la demande",body:`${Oe(n)} verront que la maison ne peut pas les accompagner.`,action:"Décliner",onConfirm:()=>s("refusee","Demande déclinée.")})}>Décliner</button>`}
        ${n.status==="refusee"&&b`<button class="btn ghost" onClick=${()=>s("contactee","Demande rouverte.")}>Rouvrir</button>`}
        ${n.eventId&&b`<a class="btn primary" href=${`#/gestion/mariages/${n.eventId}`}>Voir le dossier</a>`}
        ${!n.eventId&&b`<button class="btn ghost" onClick=${()=>dn({title:"Supprimer la demande",body:"La demande et ses notes seront effacées.",action:"Supprimer",onConfirm:()=>{Ce(a=>{a.requests=a.requests.filter(o=>o.id!==n.id),a.appointments=a.appointments.filter(o=>o.requestId!==n.id||o.eventId)}),Ae("Demande supprimée.",{undoable:!0}),location.hash="#/gestion/demandes"}})}>Supprimer</button>`}
      </div>
    </article>`}function $v({id:n}){let{data:e}=Te(),[t,i]=me("ouvertes"),s=e.requests.filter(a=>t==="toutes"?!0:t==="ouvertes"?!["acceptee","refusee"].includes(a.status):a.status===t),r=e.requests.find(a=>a.id===n)||(matchMedia("(max-width: 860px)").matches?null:s[0]);return b`
    <${sn} title="Demandes" sub="Du premier message à l’ouverture du dossier">
      <button class="btn primary small" onClick=${()=>$t(()=>b`<${gE} />`)}>${Le({n:"plus",size:15})} Ajouter une demande</button>
    <//>
    <div class=${`split${n?" has-id":""}`}>
      <div class="split-list">
        <div class="seg wide" role="group" aria-label="Filtrer les demandes">
          ${[["ouvertes","En cours"],["acceptee","Acceptées"],["refusee","Déclinées"],["toutes","Toutes"]].map(([a,o])=>b`<button aria-pressed=${t===a} onClick=${()=>i(a)}>${o}</button>`)}
        </div>
        ${!s.length&&b`<${qt} title="Aucune demande ici">Changez de filtre, ou envoyez une demande depuis le site.<//>`}
        <ul class="pick">
          ${s.map(a=>b`
            <li key=${a.id}><a href=${`#/gestion/demandes/${a.id}`} aria-current=${(r==null?void 0:r.id)===a.id?"true":void 0}>
              <span class="guest-main"><strong>${a.a} et ${a.b}</strong><small>${Nt(a.date)}, ${a.guests} invités</small></span>
              <${wn} tone=${Id[a.status][0]}>${Id[a.status][1]}<//>
            </a></li>`)}
        </ul>
      </div>
      <div class="split-detail">${r?b`<${vE} r=${r} key=${r.id} />`:b`<${qt} title="Choisissez une demande">Son détail s’affiche ici.<//>`}</div>
    </div>`}var Id,Pv=et(()=>{Ft();Gt();Yt();Bt();Sn();en();Ii();Wp();Id={nouvelle:["warn","Nouvelle"],contactee:["neutral","En échange"],acceptee:["good","Dossier ouvert"],refusee:["bad","Déclinée"]}});function Nv({preset:n}){let{data:e}=Te(),[t,i]=me(""),[s,r]=me(n?"tous":"avenir"),[a,o]=me(""),[l,c]=me(n||""),[u,d]=me(["date",1]),[h,p]=me([]),m=e.events.map(x=>({e:x,p:Qs(x),b:Wn(e,x),s:cn(e,x),a:Wl(e,x)})).filter(({e:x})=>s==="avenir"?Bn(x.date)>=0&&x.status!=="annule":["tous","alerte"].includes(s)||x.status===s).filter(x=>s!=="alerte"||x.a.some(v=>v.tone!=="neutral")).filter(({e:x})=>(!a||x.lead===a)&&(!l||x.formule===l)).filter(({e:x})=>`${x.a} ${x.b} ${x.venue} ${x.ville}`.toLowerCase().includes(t.trim().toLowerCase())),y={date:x=>x.e.date,nom:x=>Oe(x.e),etapes:x=>x.p.done/x.p.total,budget:x=>x.b.engage,invites:x=>x.s.oui}[u[0]];m.sort((x,v)=>(y(x)>y(v)?1:y(x)<y(v)?-1:0)*u[1]);let f=(x,v,_)=>b`<th class=${_?"num":""} aria-sort=${u[0]===x?u[1]>0?"ascending":"descending":"none"}><button onClick=${()=>d([x,u[0]===x?-u[1]:1])}>${v}${u[0]===x?u[1]>0?" ↑":" ↓":""}</button></th>`,g=m.filter(x=>h.includes(x.e.id)),M=x=>{Ce(v=>{for(let _ of h)we(v,_).lead=x}),Ae(`${Mt(h.length,"dossier confié","dossiers confiés")} à ${wt(e,x).name}.`,{undoable:!0}),p([])},E=()=>{Ce(x=>{for(let v of h){let _=we(x,v);_.status!=="annule"&&_.threads.push({id:St("th"),subject:"Point sur vos prochaines étapes",messages:[{id:St("m"),from:"maison",by:_.lead,at:re(),attach:"",readAt:null,text:"Un petit point : vos prochaines étapes sont à jour dans le rétroplanning. Dites-nous si une date vous gêne."}]})}}),Ae(`Message envoyé à ${Mt(h.length,"couple")} dans leur espace.`,{undoable:!0}),p([])},S=()=>Gi("mariages",[["Date","Couple","Lieu","Formule","État","Référent","Budget","Engagé","Confirmés"],...(g.length?g:m).map(({e:x,b:v,s:_})=>{var w;return[x.date,Oe(x),x.venue,on(x.formule).nom,za[x.status][1],(w=wt(e,x.lead))==null?void 0:w.name,v.budget/100,v.engage/100,_.oui]})]);return b`
    <${sn} title="Mariages" sub=${`${m.length} dossiers affichés sur ${e.events.length}.`}>
      <button class="btn ghost small" onClick=${S}>Exporter en CSV</button>
      <a class="btn primary small" href="#/gestion/demandes">Les demandes</a>
    <//>
    <div class="toolbar">
      <label class="search">${Le({n:"search",size:16})}<span class="vh">Chercher un mariage</span><input type="search" placeholder="Nom, lieu, ville" value=${t} onInput=${x=>i(x.target.value)} /></label>
      <div class="seg" role="group" aria-label="Filtrer">
        ${[["avenir","À venir"],["alerte","À surveiller"],["termine","Passés"],["option","Options"],["annule","Annulés"],["tous","Tous"]].map(([x,v])=>b`<button aria-pressed=${s===x} onClick=${()=>r(x)}>${v}</button>`)}
      </div>
      <select class="input auto" aria-label="Référent" value=${a} onChange=${x=>o(x.target.value)}><option value="">Toute l’équipe</option>${e.team.map(x=>b`<option value=${x.id}>${x.name}</option>`)}</select>
      <select class="input auto" aria-label="Formule" value=${l} onChange=${x=>c(x.target.value)}><option value="">Toutes formules</option><option value="complete">Organisation complète</option><option value="coordination">Coordination du jour J</option><option value="decor">Décor et table</option></select>
    </div>
    ${h.length>0&&b`
      <div class="bulk">
        <strong>${Mt(h.length,"dossier")}</strong>
        <label>Confier à <select class="input auto" value="" onChange=${x=>x.target.value&&M(x.target.value)}><option value="">choisir</option>${e.team.map(x=>b`<option value=${x.id}>${x.name}</option>`)}</select></label>
        <button class="btn ghost small" onClick=${E}>Envoyer un point d’étape</button>
        <button class="btn ghost small" onClick=${S}>Exporter la sélection</button>
        <button class="link" onClick=${()=>p([])}>Abandonner</button>
      </div>`}
    ${!m.length&&b`<${qt} title="Aucun mariage">Rien ne correspond à ces filtres.<//>`}
    ${m.length>0&&b`
      <div class="card flush"><table class="data wed-table">
        <thead><tr><th><input type="checkbox" aria-label="Tout sélectionner" checked=${h.length===m.length} onChange=${x=>p(x.target.checked?m.map(v=>v.e.id):[])} /></th>${f("date","Date")}${f("nom","Couple")}<th>Référent</th>${f("etapes","Rétroplanning")}${f("budget","Engagé",!0)}${f("invites","Confirmés",!0)}<th>À surveiller</th><th>État</th></tr></thead>
        <tbody>${m.map(({e:x,p:v,b:_,s:w,a:$})=>{var R,L;return b`
          <tr key=${x.id} onClick=${O=>{O.target.closest("a, input, button, label")||(location.hash=`#/gestion/mariages/${x.id}`)}}>
            <td class="c-tick"><label class="tick"><input type="checkbox" aria-label=${`Sélectionner ${Oe(x)}`} checked=${h.includes(x.id)} onChange=${O=>p(O.target.checked?[...h,x.id]:h.filter(P=>P!==x.id))} /></label></td>
            <td class="c-date"><b>${Xe(x.date)}</b><small>${x.date.slice(0,4)}, ${Hi(x.date)}</small></td>
            <td class="c-who"><a href=${`#/gestion/mariages/${x.id}`}>${Oe(x)}</a><small>${x.venue}, ${on(x.formule).nom}</small></td>
            <td class="c-lead"><span class="avatar" title=${(R=wt(e,x.lead))==null?void 0:R.name}>${Ln(((L=wt(e,x.lead))==null?void 0:L.name)||"?")}</span></td>
            <td class="c-bar"><small>${v.done}/${v.total}${v.late?b`<em> dont ${v.late} en retard</em>`:""}</small><${As} value=${v.done} max=${v.total} tone=${v.late?"warn":""} /></td>
            <td class="num c-money">${ae(_.engage)}<small>sur ${ae(_.budget)}</small></td>
            <td class="num c-n">${w.oui||(x.status==="annule"?"":x.guestsExpected)}<small>${w.oui?"confirmés":x.status==="annule"?"":"attendus"}</small></td>
            <td class="c-alert">${$[0]?b`<span class=${`dot ${$[0].tone}`}></span>${$[0].text}`:b`<span class="muted">Rien</span>`}</td>
            <td class="c-state"><${wn} tone=${za[x.status][0]}>${za[x.status][1]}<//></td>
          </tr>`})}</tbody>
      </table></div>`}`}function _E({eventId:n}){let{data:e}=Te(),t=we(e,n),[i,s]=me(Gn.find(d=>!e.bookings.some(h=>h.eventId===n&&h.cat===d&&h.status!=="refuse"))||"Lieu"),r=e.vendors.filter(d=>d.cat===i),a=d=>Vl(e,d.id,t.date,n),o=d=>e.bookings.some(h=>h.eventId===n&&h.vendorId===d.id&&h.status!=="refuse"),l=r.filter(d=>!a(d)&&!o(d)),c=Qt({vendorId:"",amount:"",note:""},d=>({vendorId:d.vendorId?null:"Choisissez un prestataire libre.",amount:wi(d.amount)?null:"Un montant positif."})),u=Wn(e,t).rows.find(d=>d.cat===i);return b`
    <${Wt} title="Proposer un prestataire" onClose=${Ye}>
      <form noValidate onSubmit=${c.submit(d=>{let h=Ce(p=>lm(p,n,d.vendorId,Vn(d.amount),d.note.trim()));Ye(),Ae(h?"Proposition envoyée dans l’espace des mariés.":"Ce prestataire n’est plus disponible.",{undoable:h,tone:h?"ok":"bad"})})}>
        <div class="grid">
          <${fe} label="Poste"><select value=${i} onChange=${d=>{s(d.target.value),c.set(h=>({...h,vendorId:"",amount:""}))}}>${Gn.map(d=>b`<option value=${d}>${d}</option>`)}</select><//>
          <${fe} label="Prestataire" error=${c.errors.vendorId} hint=${l.length?"":"Aucun prestataire libre à cette date dans ce poste."}>
            <select name="vendorId" value=${c.values.vendorId} aria-invalid=${c.errors.vendorId?"true":void 0} onChange=${d=>{let h=e.vendors.find(p=>p.id===d.target.value);c.set(p=>({...p,vendorId:d.target.value,amount:h?String(h.price/100):""}))}}>
              <option value="">Choisir</option>
              ${r.map(d=>b`<option value=${d.id} disabled=${!!a(d)||o(d)}>${d.name}${a(d)?", pris ce jour-là":o(d)?", déjà au dossier":""}</option>`)}
            </select>
          <//>
          <${fe} label="Montant TTC, en euros" error=${c.errors.amount} hint=${`Poste prévu ${ae(u.prevu)}, déjà engagé ${ae(u.engage)}`}><input inputmode="decimal" ...${c.bind("amount")} /><//>
          <${fe} label="Un mot pour les mariés" wide><textarea rows="2" ...${c.bind("note")}></textarea><//>
        </div>
        <div class="modal-actions"><button type="button" class="btn ghost" onClick=${Ye}>Annuler</button><button class="btn primary">Proposer aux mariés</button></div>
      </form>
    <//>`}function xE({event:n}){let{data:e}=Te(),t=ln(e,n.id),i=(r,a)=>{Ce(o=>Hl(o,r.id,a)),Ae(a==="valide"?"Noté validé pour les mariés.":"Noté écarté.",{undoable:!0})},s=Gn.filter(r=>r!=="Divers"&&!t.some(a=>a.cat===r&&a.status!=="refuse"));return b`
    <div class="toolbar">
      <p class="muted grow">Les propositions en attente s’affichent dans l’espace des mariés. La validation crée l’acompte et le solde.</p>
      <button class="btn primary small" onClick=${()=>$t(()=>b`<${_E} eventId=${n.id} />`)}>${Le({n:"plus",size:15})} Proposer un prestataire</button>
    </div>
    ${s.length>0&&n.status!=="termine"&&n.status!=="annule"&&b`<p class="banner warn">Postes sans prestataire : ${s.join(", ").toLowerCase()}.</p>`}
    ${!t.length&&b`<${qt} title="Aucun prestataire">Proposez le lieu en premier : il fixe le reste.<//>`}
    <ul class="rows bookings">
      ${t.map(r=>{let a=Tt(e,r.vendorId),o=_n(e,n.id).filter(l=>l.bookingId===r.id&&l.paidAt).reduce((l,c)=>l+c.amount,0);return b`
          <li key=${r.id}>
            <span class="guest-main"><strong><a href=${`#/gestion/prestataires/${a.id}`}>${a.name}</a></strong><small>${r.cat}, ${a.contact}, ${a.tel}${r.note?`. ${r.note}`:""}</small></span>
            <span class="pay-amount">${ae(r.amount)}<small>${r.status==="valide"?`${ae(o)} réglés`:""}</small></span>
            <${wn} tone=${Lv[r.status][0]}>${Lv[r.status][1]}<//>
            <span class="row-actions">
              <button class="btn ghost small" onClick=${()=>Rt(r.status==="valide"?"presta":"devis",r.id,n.id)}>${r.status==="valide"?"Contrat":"Devis"}</button>
              ${r.status==="propose"&&b`<button class="btn ghost small" onClick=${()=>i(r,"valide")}>Accord reçu</button>`}
              <button class="icon-btn" aria-label=${`Retirer ${a.name}`} onClick=${()=>dn({title:"Retirer ce prestataire",body:`${a.name} sort du dossier. Les échéances non payées sont annulées.`,action:"Retirer",onConfirm:()=>{Ce(l=>cm(l,r.id)),Ae("Prestataire retiré.",{undoable:!0})}})}>${Le({n:"trash",size:16})}</button>
            </span>
          </li>`})}
    </ul>`}function bE({event:n}){let{data:e}=Te(),t=Wl(e,n),i=Qs(n),s=cn(e,n),r=Wn(e,n),a=Ya(e,n),o=Dn(n).filter(d=>!d.doneOn).slice(0,5),l=e.appointments.filter(d=>d.eventId===n.id&&d.date>=re()).sort((d,h)=>d.date.localeCompare(h.date)),c=Qt({date:n.date,venue:n.venue,ville:n.ville,budget:String(n.budget/100),palette:n.palette,status:n.status,lead:n.lead,second:n.second},d=>({date:d.date?d.date!==n.date&&d.date<=re()?"La date doit être à venir.":d.date!==n.date&&hi(e,d.date,n.id).state!=="libre"?"Ce jour est déjà réservé.":d.date!==n.date&&ln(e,n.id).some(h=>h.status!=="refuse"&&Vl(e,h.vendorId,d.date,n.id))?"Un prestataire du dossier est déjà pris ce jour-là.":null:"Une date.",venue:d.venue.trim()?null:"Un lieu, même provisoire.",budget:wi(d.budget)?null:"Un montant positif."})),u=c.submit(d=>{Ce(h=>{let p=we(h,n.id);if(p.date!==d.date){let m=Math.round((new Date(d.date)-new Date(p.date))/864e5);for(let y of h.payments)y.eventId===p.id&&!y.paidAt&&(y.due=ce(y.due,m)<re()?re():ce(y.due,m))}Object.assign(p,{date:d.date,venue:d.venue.trim(),ville:d.ville.trim(),budget:Vn(d.budget),palette:d.palette.trim(),status:d.status,lead:d.lead,second:d.second})}),Ae(d.date!==n.date?"Date changée : rétroplanning et échéances recalculés.":"Dossier enregistré.",{undoable:!0})});return b`
    <div class="overview">
      <div class="stack-col">
        ${t.length>0&&b`<section class="card urgent"><h2>À traiter</h2><ul class="alerts-list">${t.map(d=>b`<li class=${d.tone}><a href=${`#/gestion/${d.sub}`}><strong>${d.text}</strong>${Le({n:"next"})}</a></li>`)}</ul></section>`}
        <section class="card summary">
          <dl class="mini wide">
            <div><dt>Rétroplanning</dt><dd>${i.done} / ${i.total}</dd></div>
            <div><dt>Budget engagé</dt><dd>${ae(r.engage)}</dd></div>
            <div><dt>Reste à payer</dt><dd>${ae(r.reste)}</dd></div>
            <div><dt>Confirmés</dt><dd>${s.oui}</dd></div>
            <div><dt>Couverts</dt><dd>${s.couverts}</dd></div>
            <div><dt>Marge estimée</dt><dd>${ae(a.margin)}</dd></div>
          </dl>
          <h3>Prochaines étapes</h3>
          ${!o.length&&b`<p class="muted">${n.status==="annule"?"Dossier clos : plus d’étape à suivre.":"Tout est fait."}</p>`}
          <ul class="rows">${o.map(d=>{var h;return b`<li><span class="guest-main"><strong>${d.title}</strong><small>${d.who==="maries"?"Les mariés":(h=wt(e,n.lead))==null?void 0:h.name}</small></span><span class=${`task-due${d.late?" late":""}`}>${Xe(d.due)}<small>${Mn(d.due)}</small></span></li>`})}</ul>
        </section>
        <section class="card">
          <h2>Les mariés</h2>
          <div class="couple"><span class="avatar big">${Ln(n.a)}</span><span class="avatar big">${Ln(n.b)}</span><p><strong>${n.a}</strong> et <strong>${n.b}</strong><br /><a href=${`mailto:${n.email}`}>${n.email}</a><br /><a href=${`tel:${n.tel.replace(/ /g,"")}`}>${n.tel}</a></p></div>
          <p class="muted">${on(n.formule).nom}, honoraires ${ae(n.honoraires)}, signé le ${Nt(n.signed)}. Palette : ${n.palette.toLowerCase()}.</p>
          <p class="swatches">${Object.entries(Rr).map(([d,h])=>{let p=h.items.find(m=>m.id===n.inspi[d]);return p?b`<span><i style=${`background:${p.tons[0]}`}></i>${h.label} : ${p.nom}</span>`:b`<span class="muted">${h.label} : à choisir</span>`})}</p>
        </section>
      </div>
      <div class="stack-col">
        <form class="card" noValidate onSubmit=${u}>
          <h2>Le mariage</h2>
          <div class="grid">
            <${fe} label="Date" error=${c.errors.date}><input type="date" ...${c.bind("date")} /><//>
            <${fe} label="État"><select ...${c.bind("status")}>${Object.entries(za).map(([d,h])=>b`<option value=${d}>${h[1]}</option>`)}</select><//>
            <${fe} label="Lieu" error=${c.errors.venue}><input ...${c.bind("venue")} /><//>
            <${fe} label="Ville"><input ...${c.bind("ville")} /><//>
            <${fe} label="Budget total, en euros" error=${c.errors.budget}><input inputmode="decimal" ...${c.bind("budget")} /><//>
            <${fe} label="Palette"><input ...${c.bind("palette")} /><//>
            <${fe} label="Référent"><select ...${c.bind("lead")}>${e.team.map(d=>b`<option value=${d.id}>${d.name}</option>`)}</select><//>
            <${fe} label="Second"><select ...${c.bind("second")}>${e.team.map(d=>b`<option value=${d.id}>${d.name}</option>`)}</select><//>
          </div>
          <div class="actions"><button class="btn primary">Enregistrer</button></div>
        </form>
        <section class="card">
          <h2>Rendez-vous à venir</h2>
          ${!l.length&&b`<p class="muted">Aucun rendez-vous prévu.</p>`}
          <ul class="rows links">${l.map(d=>b`<li><a href=${`#/gestion/agenda/${d.date}`}><span class="when"><b>${d.time}</b>${Xe(d.date)}</span><span class="guest-main"><strong>${d.title}</strong><small>${d.place}</small></span></a></li>`)}</ul>
        </section>
        <button class="btn ghost" onClick=${()=>dn({title:`Supprimer le dossier de ${Oe(n)}`,body:"Invités, plan de table, prestataires et échéances seront effacés.",action:"Supprimer le dossier",onConfirm:()=>{Ce(d=>pm(d,n.id)),Ae("Dossier supprimé.",{undoable:!0}),location.hash="#/gestion/mariages"}})}>${Le({n:"trash",size:16})} Supprimer le dossier</button>
      </div>
    </div>`}function yE({event:n}){let{data:e}=Te(),t=vn[n.venueId],i=Tt(e,n.venueId),s=r=>{Ce(a=>{var l;let o=we(a,n.id);o.rain.on=r;for(let c of o.jourj)r&&["Jardin","Allée","Parc","Terrasse"].includes(c.lieu)?(c.dry=c.lieu,c.lieu="Salle"):!r&&c.dry&&(c.lieu=c.dry,delete c.dry);a.journal.push({eventId:o.id,at:re(),text:r?"Plan de pluie activé":"Retour au plan prévu",by:(l=wt(a,o.lead))==null?void 0:l.name}),o.threads.push({id:St("th"),subject:"Météo",messages:[{id:St("m"),from:"maison",by:o.lead,at:re(),attach:"pluie",readAt:null,text:r?`Nous passons en plan de pluie. ${Rs(o)}`:"Bonne nouvelle : nous revenons au plan prévu."}]})}),Ae(r?"Plan de pluie activé : déroulé modifié et mariés prévenus.":"Plan prévu rétabli.",{undoable:!0})};return t?b`
    <div class="place-layout">
      <${wd} event=${n} initial=${960} />
      <div class="stack-col">
        <section class="card">
          <h2>${n.venue}</h2>
          <dl class="kv">
            <div><dt>Ville</dt><dd>${t.ville}, ${t.km} km de l’atelier</dd></div>
            <div><dt>Capacité</dt><dd>${t.capacite} places assises</dd></div>
            <div><dt>Contact</dt><dd>${i.contact}, <a href=${`tel:${i.tel.replace(/ /g,"")}`}>${i.tel}</a></dd></div>
            <div><dt>Accès</dt><dd>${t.acces}</dd></div>
            <div><dt>Note interne</dt><dd>${i.internal}</dd></div>
          </dl>
        </section>
        <section class=${`card rain-card${n.rain.on?" on":""}`}>
          <h2>Plan de pluie</h2>
          <p>${t.pluie}</p>
          <p class="muted">Décision la veille à midi, avec ${i.contact}. ${n.rain.on?"Le repli est actif : les moments du jardin sont passés en salle.":"Le plan prévu est en place."}</p>
          <button class=${`btn ${n.rain.on?"ghost":"copper"}`} disabled=${n.status==="termine"||n.status==="annule"} onClick=${()=>s(!n.rain.on)}>${n.rain.on?"Revenir au plan prévu":"Activer le plan de pluie"}</button>
        </section>
      </div>
    </div>`:b`<${qt} title="Lieu à choisir">Proposez un lieu dans l’onglet Prestataires : sa vue et son plan de pluie apparaîtront ici.<//>`}function ME({event:n}){let{data:e}=Te(),t=e.credits.filter(r=>r.eventId===n.id),i=Ya(e,n),s=_n(e,n.id).find(r=>r.bookingId===null&&!r.num);return b`
    ${t.map(r=>b`
      <div class=${`banner ${r.status==="demande"?"warn":"ok"}`} key=${r.id}>
        <span>${r.label} : <b>${ae(r.amount)}</b>, ${r.status==="demande"?"en attente":"accordé"}.</span>
        <button class="link" onClick=${()=>Rt("avoir",r.id,n.id)}>Ouvrir</button>
        ${r.status==="demande"&&b`<button class="btn ghost small" onClick=${()=>{Ce(a=>{a.credits.find(o=>o.id===r.id).status="accorde",a.journal.push({eventId:n.id,at:re(),text:"Avoir accordé par le prestataire",by:"Maison"})}),Ae("Avoir noté comme accordé.",{undoable:!0})}}>Noter l’accord</button>`}
      </div>`)}
    <div class="card"><${vd} event=${n} role="maison" />
      ${s&&b`<p class="actions"><button class="btn ghost small" onClick=${()=>{Ce(r=>Lr(r,r.payments.find(a=>a.id===s.id))),Ae("Facture émise et rangée dans les documents.",{undoable:!0})}}>Émettre la facture : ${s.label.toLowerCase()}</button></p>`}
    </div>
    <div class="card margin-card"><h2>Ce que le dossier rapporte</h2>
      <dl class="mini wide"><div><dt>Honoraires TTC</dt><dd>${ae(i.fee)}</dd></div><div><dt>Hors taxes</dt><dd>${ae(i.ht)}</dd></div><div><dt>Temps prévu</dt><dd>${i.hours} h</dd></div><div><dt>Coût estimé</dt><dd>${ae(i.cost)}</dd></div><div><dt>Marge</dt><dd>${ae(i.margin)}</dd></div></dl>
    </div>`}function SE({event:n}){let{data:e}=Te();return b`<div class="card"><ul class="files cols">
    ${Oa(e,n).map(t=>b`<${Dv} key=${t.key} kind=${t.kind} refId=${t.ref} eventId=${t.eventId} title=${t.title} sub=${`${Fa[t.kind]}, ${Xe(t.date)}${t.note?`, ${t.note.toLowerCase()}`:""}`} />`)}
    <${Dv} kind="cartons" refId=${n.id} eventId=${n.id} title="Cartons de table à imprimer" sub="Selon le plan de table actuel" />
  </ul></div>`}function wE({event:n}){let{data:e}=Te(),[t,i]=me(""),[s,r]=me(""),[a,o]=me(n.lead),l=d=>{d.preventDefault(),t.trim()&&(Ce(h=>{we(h,n.id).internal.unshift({id:St("n"),at:re(),by:n.lead,text:t.trim()})}),i(""),Ae("Note ajoutée.",{undoable:!0}))},c=d=>{d.preventDefault(),!(s.trim().length<3)&&(Ce(h=>{we(h,n.id).taskExtra.push({id:St("t"),title:s.trim(),due:ce(re(),7),who:"maison",cat:wt(h,a).name})}),r(""),Ae(`Tâche confiée à ${wt(e,a).name}.`,{undoable:!0}))},u=n.taskExtra.filter(d=>!n.done[d.id]);return b`
    <div class="two-col">
      <section class="card"><h2>Journal du dossier</h2>
        <ol class="feed long">${Xl(e,n).map(d=>b`<li><time>${Xe(d.at)}</time><span>${d.text}<small>${d.by||""}</small></span></li>`)}</ol>
      </section>
      <div class="stack-col">
        <section class="card"><h2>Notes internes</h2><p class="muted">Jamais visibles des mariés.</p>
          <form class="compose" onSubmit=${l}><label class="vh" for="note">Nouvelle note</label><textarea id="note" class="input" rows="2" placeholder="Ce qu’il faut savoir" value=${t} onInput=${d=>i(d.target.value)}></textarea><button class="btn primary" disabled=${!t.trim()}>Noter</button></form>
          <ul class="notes">${n.internal.map(d=>{var h;return b`<li key=${d.id}><p>${d.text}</p><small>${(h=wt(e,d.by))==null?void 0:h.name}, ${Mn(d.at)}</small><button class="icon-btn" aria-label="Supprimer la note" onClick=${()=>{Ce(p=>{let m=we(p,n.id);m.internal=m.internal.filter(y=>y.id!==d.id)}),Ae("Note supprimée.",{undoable:!0})}}>${Le({n:"trash",size:15})}</button></li>`})}</ul>
        </section>
        <section class="card"><h2>Confier une tâche</h2>
          <form class="assign" onSubmit=${c}><label class="vh" for="atask">Tâche</label><input id="atask" class="input" placeholder="À faire sous une semaine" value=${s} onInput=${d=>r(d.target.value)} /><select class="input" aria-label="Assignée à" value=${a} onChange=${d=>o(d.target.value)}>${e.team.map(d=>b`<option value=${d.id}>${d.name}</option>`)}</select><button class="btn ghost">Confier</button></form>
          <ul class="rows">${u.map(d=>b`<li><span class="guest-main"><strong>${d.title}</strong><small>${d.cat}</small></span><span class="task-due">${Xe(d.due)}</span></li>`)}</ul>
        </section>
      </div>
    </div>`}function EE({event:n}){let{data:e}=Te(),t=cn(e,n),i=Cs(e,n).filter(s=>s.type!=="attente");return b`
    <div class="toolbar"><p class="muted grow">${t.assis} placés sur ${t.oui} confirmés, ${t.places} chaises, ${Mt(i.length,"alerte")}.</p>
      <button class="btn ghost small" onClick=${()=>Rt("cartons",n.id,n.id)}>Cartons de table</button>
      <a class="btn primary small" href=${`#/gestion/plan/${n.id}`}>Modifier le plan</a></div>
    <div class="seat-preview"><${Ba} event=${n} readOnly /></div>`}function TE({event:n}){return b`<div class="card">
    <div class="toolbar"><p class="muted grow">Déroulé envoyé aux prestataires sept jours avant.</p><button class="btn ghost small" onClick=${()=>Rt("deroule",n.id,n.id)}>Feuille de route</button><button class="btn ghost small" onClick=${()=>Rt("traiteur",n.id,n.id)}>Fiche traiteur</button><a class="btn primary small" href=${`#/gestion/jourj/${n.id}`}>Ouvrir la régie</a></div>
    <ol class="run compact">${[...n.jourj].sort((e,t)=>e.t-t.t).map(e=>b`<li><time>${Ut(e.t)}</time><span><strong>${e.titre}</strong><small>${e.who}, ${e.lieu}</small></span></li>`)}</ol>
  </div>`}function Uv({id:n,sub:e="apercu"}){var a;let{data:t}=Te(),i=we(t,n);if(!i)return b`<${qt} title="Dossier introuvable"><a class="link" href="#/gestion/mariages">Retour à la liste</a><//>`;let s=cn(t,i),r=Dr(i,"maison");return b`
    <a class="back" href="#/gestion/mariages">${Le({n:"back"})} Mariages</a>
    <${sn} title=${Oe(i)} sub=${`${Ot(i.date)}, ${i.venue}. ${Hi(i.date)}. Référent : ${(a=wt(t,i.lead))==null?void 0:a.name}.`}>
      <${wn} tone=${za[i.status][0]}>${za[i.status][1]}<//>
      <a class="btn ghost small" href="#/client" onClick=${()=>$r({couple:i.id})}>Voir comme les mariés</a>
      <a class="btn ghost small" href=${`#/gestion/jourj/${i.id}`}>${Le({n:"clock",size:16})} Régie</a>
    <//>
    <nav class="tabs" role="tablist" aria-label="Parties du dossier">
      ${AE.map(([o,l])=>b`<a role="tab" href=${`#/gestion/mariages/${i.id}/${o}`} aria-current=${e===o?"page":void 0}>${l}${o==="invites"&&s.total?b`<b>${s.total}</b>`:""}${o==="echanges"&&r?b`<b class="hot">${r}</b>`:""}</a>`)}
    </nav>
    <div key=${`${i.id}-${e}`}>
      ${e==="lieu"?b`<${yE} event=${i} />`:e==="retroplanning"?b`<div class="card"><${md} event=${i} /></div>`:e==="prestataires"?b`<div class="card"><${xE} event=${i} /></div>`:e==="budget"?b`<div class="card"><${gd} event=${i} editable /></div>`:e==="argent"?b`<${ME} event=${i} />`:e==="invites"?b`<div class="card"><${_d} event=${i} /></div>`:e==="table"?b`<${EE} event=${i} />`:e==="menu"?b`<${Ad} event=${i} readOnly />`:e==="inspiration"?b`<${Td} event=${i} readOnly />`:e==="jourj"?b`<${TE} event=${i} />`:e==="echanges"?b`<${bd} event=${i} me="maison" />`:e==="documents"?b`<${SE} event=${i} />`:e==="journal"?b`<${wE} event=${i} />`:b`<${bE} event=${i} />`}
    </div>`}var za,Lv,Dv,AE,Fv=et(()=>{Ft();Gt();Yt();Bt();Sn();Ts();xd();en();Ua();fl();ki();Gp();Vp();Ed();Md();Ii();za={confirme:["good","Confirmé"],option:["warn","En option"],termine:["neutral","Terminé"],annule:["bad","Annulé"]},Lv={propose:["warn","En attente des mariés"],valide:["good","Validé"],refuse:["neutral","Écarté"]};Dv=({kind:n,refId:e,eventId:t,title:i,sub:s})=>b`
  <li><button onClick=${()=>Rt(n,e,t)}><i class="sheet-ico" data-k=${n} aria-hidden="true"></i><span><strong>${i}</strong><small>${s}</small></span></button></li>`;AE=[["apercu","Aperçu"],["lieu","Lieu et pluie"],["budget","Budget"],["prestataires","Prestataires"],["retroplanning","Rétroplanning"],["invites","Invités"],["table","Plan de table"],["menu","Menu"],["inspiration","Inspiration"],["jourj","Jour J"],["echanges","Échanges"],["argent","Argent"],["documents","Documents"],["journal","Journal et notes"]]});function $d(n,e){let t="",i=Ce(s=>{let r=s.guests.find(a=>a.id===n);return t=r.name,r.tableId===(e||null)?!1:fm(s,n,e)});return i&&Ae(e?`${t} a sa place.`:`${t} est retiré de sa table.`,{undoable:!0}),i}function Ov(n,e,t,i){let s=n.tables.find(c=>c.id===i),r=e.guests.find(c=>c.id===t);if(r.tableId===i)return!1;if(qn(e,n.id).filter(c=>c.tableId===i&&c.rsvp!=="non").length>=s.seats)return Ae(`${s.name} est complète : ${s.seats} places.`,{tone:"bad"}),!1;let o=qn(e,n.id).find(c=>c.tableId===i&&r.avoid.includes(c.id)),l=$d(t,i);return l&&o&&Ae(`Attention : ${o.name} est à la même table.`,{tone:"bad"}),l}function Bv({eventId:n}){let{data:e}=Te(),t=we(e,n),[i,s]=me(null),[r,a]=me(null),[o,l]=me(null),[c,u]=me(""),[d,h]=me(()=>!CE()),[p,m]=me("");Vt(()=>{s(null),a(null)},[n]),Vt(()=>{let C=U=>U.key==="Escape"&&a(null);return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[]);let y=cn(e,t),f=qn(e,t.id).filter(C=>C.rsvp!=="non"),g=f.filter(C=>!C.tableId).filter(C=>C.name.toLowerCase().includes(c.trim().toLowerCase())).sort((C,U)=>C.rsvp===U.rsvp?C.name.localeCompare(U.name,"fr"):C.rsvp==="oui"?-1:1),M=Cs(e,t),E=yd(t.tables),S=t.tables.find(C=>C.id===i),x=S?f.filter(C=>C.tableId===S.id):[],v=f.find(C=>C.id===r);function _(C,U){if(C.button>0)return;let F=C.pointerType==="touch"&&C.currentTarget.closest(".plan-guests"),V={x:C.clientX,y:C.clientY},H=!1,G=_e=>{var oe;if(F||!H&&Math.hypot(_e.clientX-V.x,_e.clientY-V.y)<6)return;H=!0;let j=(oe=document.elementFromPoint(_e.clientX,_e.clientY))==null?void 0:oe.closest("[data-table]");document.querySelectorAll(".tbl.drop").forEach(be=>be.classList.remove("drop")),j==null||j.classList.add("drop"),l({x:_e.clientX,y:_e.clientY,name:U.name})},se=_e=>{if(window.removeEventListener("pointermove",G),window.removeEventListener("pointerup",se),window.removeEventListener("pointercancel",le),document.querySelectorAll(".tbl.drop").forEach(be=>be.classList.remove("drop")),l(null),!H){Math.hypot(_e.clientX-V.x,_e.clientY-V.y)<8&&a(be=>be===U.id?null:U.id);return}let j=document.elementFromPoint(_e.clientX,_e.clientY),oe=j==null?void 0:j.closest("[data-table]");oe?(Ov(t,e,U.id,oe.dataset.table),s(oe.dataset.table)):j!=null&&j.closest("[data-unseat]")&&U.tableId&&$d(U.id,null),a(null)},le=()=>{window.removeEventListener("pointermove",G),window.removeEventListener("pointerup",se),l(null)};window.addEventListener("pointermove",G),window.addEventListener("pointerup",se),window.addEventListener("pointercancel",le)}let w=(C,U)=>{U&&r&&Ov(t,e,r,C)&&a(null),s(C)},$=C=>{let U=St("t");Ce(F=>{let V=we(F,t.id),H=V.tables.map(le=>{var _e;return Number(((_e=le.name.match(/^Table (\d+)$/))==null?void 0:_e[1])||0)}),G=C==="round"?10:8,se={x:9,y:7};e:for(let le=2;le<=Kn.h/100-1.8;le+=.4)for(let _e=2.2;_e<=Kn.w/100-2;_e+=.4){let j={id:U,shape:C,seats:G,rot:0,x:_e,y:le};if(!yd([...V.tables,j]).some(([oe,be])=>oe.id===U||be.id===U)){se={x:Math.round(_e*10)/10,y:Math.round(le*10)/10};break e}}V.tables.push({id:U,name:`Table ${Math.max(0,...H)+1}`,shape:C,rot:0,seats:G,...se})}),s(U),Ae("Table ajoutée.",{undoable:!0})},R=C=>Ce(U=>{Object.assign(we(U,t.id).tables.find(F=>F.id===S.id),C)}),L=C=>{if(!(C<2||C>24)){if(C<x.length){Ae(`${x.length} personnes sont assises ici : déplacez-en d’abord.`,{tone:"bad"});return}R({seats:C})}},O=()=>dn({title:`Supprimer ${S.name}`,body:x.length?`Les ${x.length} invités assis repasseront dans la liste à placer.`:"La table est vide.",action:"Supprimer",onConfirm:()=>{Ce(C=>{let U=we(C,t.id);U.tables=U.tables.filter(F=>F.id!==S.id),C.guests.forEach(F=>{F.tableId===S.id&&(F.tableId=null)})}),s(null),Ae("Table supprimée.",{undoable:!0})}}),P=()=>{let C;Ce(F=>(C=mm(F,t.id),!!C.placed))?Ae(`${Mt(C.placed,"invité placé","invités placés")}${C.left?`, ${C.left} sans place : ajoutez une table`:""}.`,{undoable:!0}):Ae(y.aPlacer?"Plus de place libre : ajoutez une table.":"Tous les confirmés ont déjà une place.")},z=x.filter(C=>C.regime!=="Aucun");return b`
    <${sn} title="Plan de table" sub=${`${Xe(t.date)}, ${t.venue}`}>
      <${Cd} value=${t.id} base="plan" />
      <button class="btn ghost small" onClick=${()=>Rt("traiteur",t.id,t.id)}>Fiche traiteur</button>
      <button class="btn ghost small" onClick=${()=>Rt("cartons",t.id,t.id)}>Cartons de table</button>
      <button class="btn ghost small" onClick=${()=>window.print()}>${Le({n:"print",size:16})} Imprimer le plan</button>
    <//>
    <div class="plan-figures">
      <div><strong>${y.couverts}</strong><span>couverts au traiteur<small>${y.oui} invités et ${y.presta} de l’équipe</small></span></div>
      <div><strong>${y.assis}<i> / ${y.oui}</i></strong><span>confirmés placés</span></div>
      <div><strong>${y.places}</strong><span>chaises dressées</span></div>
      <div class=${M.some(C=>C.type!=="attente")?"bad":""}><strong>${M.filter(C=>C.type!=="attente").length}</strong><span>alertes de voisinage<br />ou de capacité</span></div>
    </div>
    <div class="plan">
      <aside class="plan-guests" data-unseat>
        <h2>À placer <b>${f.filter(C=>!C.tableId).length}</b></h2>
        <label class="search">${Le({n:"search",size:16})}<span class="vh">Chercher un invité à placer</span><input type="search" placeholder="Chercher" value=${c} onInput=${C=>u(C.target.value)} /></label>
        ${!g.length&&b`<${qt} title=${c?"Aucun nom":"Tout le monde est assis"}>${c?"Essayez un autre nom.":"Les nouveaux invités confirmés apparaîtront ici."}<//>`}
        <ul>
          ${g.map(C=>b`
            <li key=${C.id}>
              <button class=${`chip side-${C.side}${r===C.id?" picked":""}${C.rsvp==="attente"?" pending":""}`} aria-pressed=${r===C.id}
                onPointerDown=${U=>_(U,C)} onKeyDown=${U=>{(U.key==="Enter"||U.key===" ")&&(U.preventDefault(),a(r===C.id?null:C.id))}}>
                <span class="avatar">${Ln(C.name)}</span>
                <span>${C.name}<small>${[C.groupe,C.regime!=="Aucun"&&C.regime.toLowerCase(),C.rsvp==="attente"&&"sans réponse"].filter(Boolean).join(", ")}</small></span>
              </button>
            </li>`)}
        </ul>
      </aside>

      <section class="plan-stage">
        <div class="plan-tools">
          <button class="btn ghost small" onClick=${()=>$("round")}>${Le({n:"plus",size:15})} Table ronde</button>
          <button class="btn ghost small" onClick=${()=>$("long")}>${Le({n:"plus",size:15})} Table longue</button>
          <button class="btn primary small" onClick=${P}>Placer les restants</button>
          <button class="btn ghost small" disabled=${!Bl()} onClick=${()=>{Ol(),Ae("Modification annulée.")}}>${Le({n:"undo",size:15})} Annuler</button>
          <button class=${`btn small touch-only ${d?"primary":"ghost"}`} aria-pressed=${d} onClick=${()=>h(!d)}>${d?"Tables libres":"Déplacer les tables"}</button>
        </div>
        ${v&&b`<p class="placing-note">Choisissez une table pour <strong>${v.name}</strong>.
          ${v.tableId&&b` <button class="link" onClick=${()=>{$d(v.id,null),a(null)}}>Retirer de sa table</button>`}
          <button class="link" onClick=${()=>a(null)}>Abandonner</button></p>`}
        <div class="lenses" role="group" aria-label="Mettre en lumière">
          <span>Éclairer</span>
          ${[["","Tout"],["regime","Régimes"],["enfant","Enfants"],["temoins","Témoins"],["navette","Navette"]].map(([C,U])=>b`<button aria-pressed=${p===C} onClick=${()=>m(C)}>${U}</button>`)}
        </div>
        <${Ba} lens=${p} event=${t} selected=${i} onSelect=${w} onGuestDown=${_} picked=${r} movable=${d} />
        <p class="plan-key"><span><i class="k-a"></i>côté ${t.a.split(" ")[0]}</span><span><i class="k-b"></i>côté ${t.b.split(" ")[0]}</span><span><i class="k-diet"></i>régime</span><span><i class="k-pending"></i>sans réponse</span><span><i class="k-clash"></i>voisinage à éviter</span></p>
      </section>

      <aside class="plan-side">
        ${S?b`
          <div class="table-card">
            <label class="vh" for="tname">Nom de la table</label>
            <input id="tname" class="input title" value=${S.name} onChange=${C=>C.target.value.trim()?R({name:C.target.value.trim()}):C.target.value=S.name} />
            <div class="table-ctrl">
              <span class="stepper" role="group" aria-label="Nombre de places">
                <button onClick=${()=>L(S.seats-1)} aria-label="Une place de moins">−</button>
                <output>${S.seats} places</output>
                <button onClick=${()=>L(S.seats+1)} aria-label="Une place de plus">+</button>
              </span>
              ${S.shape==="long"&&b`<button class="icon-btn" aria-label="Pivoter la table" onClick=${()=>R({rot:(S.rot+90)%180})}>${Le({n:"rotate"})}</button>`}
              <button class="icon-btn" aria-label="Supprimer la table" onClick=${O}>${Le({n:"trash"})}</button>
            </div>
            <ul class="seated">
              ${x.map(C=>b`
                <li key=${C.id}><button class="seated-name" onClick=${()=>$t(()=>b`<${Fp} eventId=${t.id} id=${C.id} />`)}>${C.name}</button>
                  <small>${C.regime!=="Aucun"?C.regime.toLowerCase():""}${C.enfant?" enfant":""}</small>
                  <button class="icon-btn" aria-label=${`Retirer ${C.name} de la table`} onClick=${()=>$d(C.id,null)}>${Le({n:"close",size:15})}</button></li>`)}
            </ul>
            ${!x.length&&b`<p class="muted">Table vide. Glissez-y des invités.</p>`}
            ${z.length>0&&b`<p class="diet-sum">${Mt(z.length,"assiette adaptée","assiettes adaptées")} à cette table.</p>`}
          </div>`:b`<p class="muted pad">Touchez une table pour voir ses convives, changer sa taille ou la renommer. Glissez un invité d’une chaise à l’autre.</p>`}
        <h2>Points d’attention</h2>
        ${!M.length&&!E.length&&b`<p class="ok-line">${Le({n:"check"})} Rien à signaler.</p>`}
        <ul class="alerts">
          ${M.map(C=>b`<li class=${C.type}><button onClick=${()=>s(C.tableId)}>${C.text}</button></li>`)}
          ${E.slice(0,3).map(([C,U])=>b`<li class="capacite"><button onClick=${()=>s(C.id)}>${C.name} et ${U.name} sont trop proches pour circuler.</button></li>`)}
        </ul>
        <h2>Régimes à signaler</h2>
        ${Object.keys(y.regimes).length?b`<ul class="diets">${Object.entries(y.regimes).map(([C,U])=>b`<li><span>${C}</span><b>${U}</b></li>`)}<li><span>Enfants</span><b>${y.enfants}</b></li></ul>`:b`<p class="muted">Aucun régime particulier parmi les confirmés.</p>`}
      </aside>
    </div>
    ${o&&b`<div class="drag-ghost" style=${`left:${o.x}px;top:${o.y}px`}><span class="avatar">${Ln(o.name)}</span>${o.name}</div>`}`}var CE,kv=et(()=>{Ft();Gt();Yt();Bt();en();Ua();Md();Ii();ki();CE=()=>matchMedia("(pointer: coarse)").matches});function Hv(n,e,t){Ce(i=>{for(let s of we(i,n).jourj)s.t>=e&&(s.t+=t)})}function Vv({eventId:n,id:e}){let{data:t}=Te(),i=we(t,n).jourj.find(a=>a.id===e),s=Qt(i?{titre:i.titre,at:zf(i.t),next:i.t>=1440?"oui":"non",d:String(i.d),who:i.who,lieu:i.lieu,note:i.note,cascade:"non"}:{titre:"",at:"16:00",next:"non",d:"30",who:"Maison",lieu:"",note:"",cascade:"non"},a=>({titre:a.titre.trim().length<3?"Un intitulé.":null,at:a.at?null:"Une heure.",d:Number(a.d)>=5&&Number(a.d)<=600?null:"Entre 5 et 600 minutes."})),r=s.submit(a=>{let o=Hf(a.at)+(a.next==="oui"?1440:0),l={titre:a.titre.trim(),t:o,d:Number(a.d),who:a.who,lieu:a.lieu.trim(),note:a.note.trim()};Ce(c=>{let u=we(c,n),d=u.jourj.find(m=>m.id===e);if(!d){u.jourj.push({id:St("s"),...l});return}let h=o+l.d-(d.t+d.d),p=d.t+d.d;if(a.cascade==="oui"&&h)for(let m of u.jourj)m.id!==d.id&&m.t>=p&&(m.t+=h);Object.assign(d,l)}),Ye(),Ae(i?"Moment mis à jour.":"Moment ajouté.",{undoable:!0})});return b`
    <${Wt} title=${i?i.titre:"Nouveau moment"} onClose=${Ye}>
      <form noValidate onSubmit=${r}>
        <div class="grid">
          <${fe} label="Intitulé" error=${s.errors.titre} wide><input ...${s.bind("titre")} /><//>
          <${fe} label="Début" error=${s.errors.at}><input type="time" ...${s.bind("at")} /><//>
          <${fe} label="Durée en minutes" error=${s.errors.d}><input type="number" min="5" step="5" ...${s.bind("d")} /><//>
          <${fe} label="Jour"><select ...${s.bind("next")}><option value="non">Le jour du mariage</option><option value="oui">Après minuit</option></select><//>
          <${fe} label="Qui mène"><select ...${s.bind("who")}>${zv.map(a=>b`<option value=${a}>${a}</option>`)}</select><//>
          <${fe} label="Lieu"><input ...${s.bind("lieu")} /><//>
          ${i&&b`<${fe} label="Si l’horaire de fin change"><select ...${s.bind("cascade")}><option value="non">Ne toucher qu’à ce moment</option><option value="oui">Décaler toute la suite d’autant</option></select><//>`}
          <${fe} label="Consigne pour l’équipe" wide><textarea rows="2" ...${s.bind("note")}></textarea><//>
        </div>
        <div class="modal-actions">
          ${i&&b`<button type="button" class="btn ghost" style="margin-right:auto" onClick=${()=>dn({title:"Retirer ce moment",body:`« ${i.titre} » sortira du déroulé.`,action:"Retirer",onConfirm:()=>{Ce(a=>{let o=we(a,n);o.jourj=o.jourj.filter(l=>l.id!==e)}),Ae("Moment retiré.",{undoable:!0})}})}>Retirer</button>`}
          <button type="button" class="btn ghost" onClick=${Ye}>Annuler</button>
          <button class="btn primary">Enregistrer</button>
        </div>
      </form>
    <//>`}function IE({eventId:n}){var c,u;let{data:e}=Te(),t=[...we(e,n).jourj].sort((d,h)=>d.t-h.t),[i,s]=me(((c=t.find(d=>d.titre.startsWith("Cérémonie")))==null?void 0:c.id)||((u=t[0])==null?void 0:u.id)),[r,a]=me(15),o=t.find(d=>d.id===i),l=t.filter(d=>d.t>=o.t).length;return b`
    <${Wt} title="Annoncer un retard" onClose=${Ye} small>
      <p class="modal-text">Ce moment et tout ce qui suit glissent ensemble.</p>
      <div class="form-stack">
        <${fe} label="À partir de"><select value=${i} onChange=${d=>s(d.target.value)}>${t.map(d=>b`<option value=${d.id}>${Ut(d.t)}, ${d.titre}</option>`)}</select><//>
        <${fe} label="Décalage"><select value=${r} onChange=${d=>a(Number(d.target.value))}>${[-30,-15,-10,-5,5,10,15,20,30,45,60].map(d=>b`<option value=${d}>${d>0?`+${d}`:d} minutes</option>`)}</select><//>
      </div>
      <p class="modal-text">${Mt(l,"moment déplacé","moments déplacés")} : ${o.titre} passe à ${Ut(o.t+r)}.</p>
      <div class="modal-actions">
        <button class="btn ghost" onClick=${Ye}>Annuler</button>
        <button class="btn primary" data-autofocus onClick=${()=>{Hv(n,o.t,r),Ye(),Ae(`Suite décalée de ${r} minutes.`,{undoable:!0})}}>Décaler la suite</button>
      </div>
    <//>`}function $E({event:n}){let{data:e}=Te(),t=[...n.jourj].sort((x,v)=>x.t-v.t),i=Bn(n.date)===0,s=()=>{let x=new Date;return x.getHours()*60+x.getMinutes()},[r,a]=me(()=>{var x;return i?s():((x=t.find(v=>!v.done))==null?void 0:x.t)??960}),[o,l]=me(""),c=t.find(x=>x.done==null),u=c?t[t.indexOf(c)+1]:null,d=t.filter(x=>x.done!=null),h=c?Math.max(0,r-c.t):0,p=wt(e,n.lead),m=wt(e,n.second),y=ln(e,n.id).filter(x=>x.status==="valide").map(x=>({...Tt(e,x.vendorId),cat:x.cat})),f=cn(e,n),g=n.log||[],M=x=>{Ce(v=>{we(v,n.id).jourj.find(_=>_.id===x.id).done=r}),Ae(`${x.titre} : terminé à ${Ut(r)}.`,{undoable:!0})},E=x=>{Ce(v=>{let _=we(v,n.id);(_.log||(_.log=[])).unshift({id:St("l"),t:r,text:x})}),Ae("Noté dans la main courante.",{undoable:!0})},S=()=>Ce(x=>{let v=we(x,n.id);v.jourj.forEach(_=>{_.done=null}),v.log=[]});return b`
    <div class="live">
      <div class="live-main">
        ${!i&&b`<p class="rehearsal">Répétition à blanc : ${Hi(n.date)}. Réglez l’heure pour simuler la journée.</p>`}
        <div class="live-clock">
          <button onClick=${()=>a(r-5)} aria-label="Cinq minutes plus tôt">−5</button>
          <time>${Ut(r)}</time>
          <button onClick=${()=>a(r+5)} aria-label="Cinq minutes plus tard">+5</button>
        </div>
        ${c?b`
          <section class=${`now-card${h>=10?" late":""}`}>
            <p class="now-state">${r<c.t?`Dans ${c.t-r} min`:h?`${h} min de retard sur le début`:"En cours"}</p>
            <h2>${c.titre}</h2>
            <p>${Ut(c.t)}, ${c.d} min, ${c.lieu}. ${c.who==="Maison"?p.name:c.who}.</p>
            ${c.note&&b`<p class="now-note">${c.note}</p>`}
            <div class="now-actions">
              <button class="btn copper" onClick=${()=>M(c)}>C’est fait</button>
              ${h>=5&&b`<button class="btn on-dark" onClick=${()=>{Hv(n.id,c.t,h-h%5),Ae(`Suite décalée de ${h-h%5} minutes. Les mariés la voient.`,{undoable:!0})}}>Décaler la suite de ${h-h%5} min</button>`}
              <button class="btn on-dark" onClick=${()=>$t(()=>b`<${Vv} eventId=${n.id} id=${c.id} />`)}>Modifier</button>
            </div>
          </section>`:b`<section class="now-card"><h2>La journée est terminée</h2><p>${d.length} moments cochés.</p><div class="now-actions"><button class="btn on-dark" onClick=${S}>Recommencer la répétition</button></div></section>`}
        ${u&&b`<p class="then"><span>Ensuite, ${Ut(u.t)}</span><strong>${u.titre}</strong><small>${u.lieu}, ${u.who}</small></p>`}
        <div class="progress-line" role="img" aria-label=${`${d.length} moments faits sur ${t.length}`}>${t.map(x=>b`<i class=${x.done!=null?"on":x===c?"cur":""}></i>`)}</div>
        <ol class="run">
          ${t.map(x=>b`<li key=${x.id} class=${x.done!=null?"done":x===c?"cur":""}><time>${Ut(x.t)}</time><span><strong>${x.titre}</strong><small>${x.done!=null?`fait à ${Ut(x.done)}`:`${x.who}, ${x.lieu}`}</small></span>
            ${x.done!=null?b`<button class="link" onClick=${()=>Ce(v=>{we(v,n.id).jourj.find(_=>_.id===x.id).done=null})}>Rouvrir</button>`:b`<button class="tick-btn" aria-label=${`Marquer « ${x.titre} » comme fait`} onClick=${()=>M(x)}>${Le({n:"check"})}</button>`}</li>`)}
        </ol>
      </div>
      <aside class="live-side">
        <section class="card">
          <h2>Appeler</h2>
          <ul class="calls">
            ${[{cat:"Référent",name:p.name,tel:p.tel},{cat:"Second",name:m.name,tel:m.tel},{cat:"Mariés",name:Oe(n),tel:n.tel},...y.map(x=>({cat:x.cat,name:x.name,tel:x.tel}))].map(x=>b`<li><a href=${`tel:${x.tel.replace(/ /g,"")}`}><small>${x.cat}</small><strong>${x.name}</strong><span>${x.tel}</span></a></li>`)}
          </ul>
        </section>
        <section class="card">
          <h2>Main courante</h2>
          <div class="quick">${["Averse, bascule à prévoir","Prestataire en retard","Allergie signalée à table","Objet trouvé"].map(x=>b`<button onClick=${()=>E(x)}>${x}</button>`)}</div>
          <form class="compose" onSubmit=${x=>{x.preventDefault(),o.trim()&&(E(o.trim()),l(""))}}><label class="vh" for="inc">Incident</label><input id="inc" class="input" placeholder="Ce qui vient d’arriver" value=${o} onInput=${x=>l(x.target.value)} /><button class="btn ghost" disabled=${!o.trim()}>Noter</button></form>
          <ul class="rows">${g.map(x=>b`<li key=${x.id}><span class="when"><b>${Ut(x.t)}</b></span><span class="guest-main"><strong>${x.text}</strong></span></li>`)}</ul>
        </section>
        <section class="card">
          <h2>À portée de main</h2>
          <p class="muted">${f.couverts} couverts, ${Object.values(f.regimes).reduce((x,v)=>x+v,0)} assiettes adaptées, ${f.navette} en navette.</p>
          <p class="actions"><button class="btn ghost small" onClick=${()=>Rt("traiteur",n.id,n.id)}>Fiche traiteur</button><button class="btn ghost small" onClick=${()=>Rt("deroule",n.id,n.id)}>Feuille de route</button></p>
          <p class="muted"><b>Pluie.</b> ${Rs(n)}</p>
        </section>
      </aside>
    </div>`}function Gv({eventId:n}){let{data:e}=Te(),t=we(e,n),[i,s]=me(null),[r,a]=me("regie"),[o,l]=me(""),c=[...t.jourj].sort((x,v)=>x.t-v.t),u=gm(t),d=zv.filter(x=>c.some(v=>v.who===x)),h=c.length?Math.floor(c[0].t/60)*60:600,p=c.length?Math.ceil(Math.max(...c.map(x=>x.t+x.d))/60)*60:1440,m=Array.from({length:(p-h)/60+1},(x,v)=>h+v*60),y=ln(e,t.id).filter(x=>x.status==="valide").map(x=>({...Tt(e,x.vendorId),cat:x.cat})),f=x=>$t(()=>b`<${Vv} eventId=${t.id} id=${x} />`),g=(x,v,_)=>{x.button>0||(x.stopPropagation(),x.currentTarget.setPointerCapture(x.pointerId),s({id:v.id,kind:_,y:x.clientY,t:v.t,d:v.d,moved:!1}))},M=x=>{if(!i)return;let v=RE((x.clientY-i.y)/ml),_=t.jourj.find($=>$.id===i.id),w=i.kind==="move"?{t:Math.max(360,_.t+v),d:_.d}:{t:_.t,d:Math.max(10,_.d+v)};s({...i,...w,moved:i.moved||Math.abs(x.clientY-i.y)>4})},E=(x,v)=>{i&&(i.moved?(Pd(t.id,i.id,{t:i.t,d:i.d}),Ae(`${v.titre} : ${Ut(i.t)}, ${i.d} minutes.`,{undoable:!0})):i.kind==="move"&&f(v.id),s(null))},S=o?c.filter(x=>x.who===o):c;return b`
    <${sn} title="Régie du jour J" sub=${`${Oe(t)}, ${Ot(t.date)}, ${t.venue}`}>
      <${Cd} value=${t.id} base="jourj" />
    <//>
    <div class="toolbar">
      <div class="seg" role="group" aria-label="Présentation">
        <button aria-pressed=${r==="regie"} onClick=${()=>a("regie")}>En direct</button>
        <button aria-pressed=${r==="portee"} onClick=${()=>a("portee")}>Portée</button>
        <button aria-pressed=${r==="liste"} onClick=${()=>a("liste")}>Feuille de route</button>
      </div>
      <button class="btn ghost small" disabled=${!c.length} onClick=${()=>$t(()=>b`<${IE} eventId=${t.id} />`)}>${Le({n:"clock",size:16})} Annoncer un retard</button>
      <button class="btn primary small" onClick=${()=>f(null)}>${Le({n:"plus",size:15})} Ajouter un moment</button>
    </div>
    ${u.size>0&&b`<p class="banner warn">${Mt(u.size,"moment se chevauche","moments se chevauchent")} chez un même intervenant. Ils sont cernés de rouge.</p>`}
    ${!c.length&&b`<${qt} title="Le déroulé est vide">Ajoutez le premier moment de la journée.<//>`}

    ${c.length>0&&r==="regie"&&b`<${$E} event=${t} key=${t.id} />`}

    ${c.length>0&&r==="portee"&&b`
      <div class="score-wrap">
        <div class="score" style=${`--lanes:${d.length};height:${(p-h)*ml+66}px`}>
          <div class="score-head"><span></span>${d.map(x=>b`<span>${x}</span>`)}</div>
          <div class="score-body">
            ${m.map(x=>b`<i class="hour" style=${`top:${(x-h)*ml}px`}><time>${Ut(x)}</time></i>`)}
            ${c.map(x=>{let v=(i==null?void 0:i.id)===x.id?{...x,t:i.t,d:i.d}:x,_=d.indexOf(x.who);return b`
                <div key=${x.id} class=${`block${u.has(x.id)?" clash":""}${(i==null?void 0:i.id)===x.id?" dragging":""}${v.d<30?" short":""}`}
                  style=${`--lane:${_};top:${(v.t-h)*ml+1}px;height:${v.d*ml-3}px`}
                  tabindex="0" role="button" aria-label=${`${x.titre}, ${Ut(x.t)}, ${x.d} minutes, ${x.who}. Entrée pour modifier, flèches pour déplacer de cinq minutes.`}
                  onPointerDown=${w=>g(w,x,"move")} onPointerMove=${M} onPointerUp=${w=>E(w,x)} onPointerCancel=${()=>s(null)}
                  onKeyDown=${w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),f(x.id)),(w.key==="ArrowUp"||w.key==="ArrowDown")&&(w.preventDefault(),Pd(t.id,x.id,{t:x.t+(w.key==="ArrowUp"?-5:5)}))}}>
                  <time>${Ut(v.t)}</time><strong>${x.titre}</strong><small>${x.lieu}</small>
                  <span class="grip" aria-hidden="true" onPointerDown=${w=>g(w,x,"resize")}></span>
                </div>`})}
          </div>
        </div>
      </div>
      <p class="muted">Glissez un bloc pour changer son heure, son bord inférieur pour sa durée. Un clic ouvre le détail.</p>`}

    ${c.length>0&&r==="liste"&&b`
      <div class="toolbar">
        <select class="input auto" aria-label="Feuille de route de" value=${o} onChange=${x=>l(x.target.value)}>
          <option value="">Toute la journée</option>${d.map(x=>b`<option value=${x}>Feuille de ${x.toLowerCase()}</option>`)}
        </select>
        <button class="btn ghost small" onClick=${()=>window.print()}>${Le({n:"print",size:16})} Imprimer</button>
      </div>
      <ol class="roadmap">
        ${S.map(x=>b`
          <li key=${x.id} class=${u.has(x.id)?"clash":""}>
            <time>${Ut(x.t)}<small>${x.d} min</small></time>
            <button class="road-main" onClick=${()=>f(x.id)}><strong>${x.titre}</strong><small>${x.who}, ${x.lieu}${x.note?`. ${x.note}`:""}${u.has(x.id)?`. ${u.get(x.id)}`:""}</small></button>
            <span class="nudge"><button aria-label=${`Avancer ${x.titre} de cinq minutes`} onClick=${()=>Pd(t.id,x.id,{t:x.t-5})}>−5</button><button aria-label=${`Retarder ${x.titre} de cinq minutes`} onClick=${()=>Pd(t.id,x.id,{t:x.t+5})}>+5</button></span>
          </li>`)}
      </ol>`}

    ${y.length>0&&r!=="regie"&&b`
      <h2 class="h-section">Numéros du jour</h2>
      <ul class="contacts">
        ${y.map(x=>b`<li><span>${x.cat}</span><strong>${x.name}</strong><a href=${`tel:${x.tel.replace(/ /g,"")}`}>${x.tel}</a></li>`)}
      </ul>`}`}var ml,zv,RE,Pd,Wv=et(()=>{Ft();Gt();Yt();ki();Bt();Sn();en();Ii();ml=1.5,zv=["Maison",...Gn.filter(n=>!["Lieu","Papeterie","Divers"].includes(n))],RE=n=>Math.round(n/5)*5,Pd=(n,e,t)=>Ce(i=>{Object.assign(we(i,n).jourj.find(s=>s.id===e),t)})});function qv({id:n}){let{data:e}=Te(),t=Tt(e,n),i=Qt(t?{...t,price:String(t.price/100),team:String(t.team)}:{name:"",cat:"Traiteur",contact:"",email:"",tel:"",price:"",team:"1",note:""},r=>({name:r.name.trim().length<3?"Un nom.":e.vendors.some(a=>a.id!==n&&a.name.toLowerCase()===r.name.trim().toLowerCase())?"Déjà au carnet.":null,email:!r.email.trim()||/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(r.email.trim())?null:"Adresse incomplète.",price:wi(r.price)?null:"Un montant positif.",team:Number(r.team)>=0&&Number(r.team)<=40?null:"Entre 0 et 40."})),s=i.submit(r=>{let a=n,o={name:r.name.trim(),cat:r.cat,contact:r.contact.trim(),email:r.email.trim(),tel:r.tel.trim(),price:Vn(r.price),team:Number(r.team),note:r.note.trim()};Ce(l=>{let c=l.vendors.find(u=>u.id===n);c?c.tarifs.length===1&&(c.tarifs[0].price=o.price):(a=St("v"),c={id:a,internal:"",verdict:"À reprendre",tarifs:[{label:"Prestation",price:o.price}]},l.vendors.push(c)),Object.assign(c,o)}),Ye(),Ae(t?"Fiche mise à jour.":"Prestataire ajouté.",{undoable:!0}),location.hash=`#/gestion/prestataires/${a}`});return b`
    <${Wt} title=${t?t.name:"Nouveau prestataire"} onClose=${Ye}>
      <form noValidate onSubmit=${s}>
        <div class="grid">
          <${fe} label="Nom" error=${i.errors.name} wide><input ...${i.bind("name")} /><//>
          <${fe} label="Métier"><select ...${i.bind("cat")}>${Gn.map(r=>b`<option value=${r}>${r}</option>`)}</select><//>
          <${fe} label="Interlocuteur"><input ...${i.bind("contact")} /><//>
          <${fe} label="Courriel" error=${i.errors.email}><input type="email" ...${i.bind("email")} /><//>
          <${fe} label="Téléphone"><input ...${i.bind("tel")} /><//>
          <${fe} label="Tarif habituel, en euros" error=${i.errors.price}><input inputmode="decimal" ...${i.bind("price")} /><//>
          <${fe} label="Personnes sur place" error=${i.errors.team}><input type="number" min="0" ...${i.bind("team")} /><//>
          <${fe} label="Ce qu’il propose" wide><textarea rows="2" ...${i.bind("note")}></textarea><//>
        </div>
        <div class="modal-actions"><button type="button" class="btn ghost" onClick=${Ye}>Annuler</button><button class="btn primary">Enregistrer</button></div>
      </form>
    <//>`}function PE({vendor:n}){let{data:e}=Te(),t=Xp(e,n.id).sort((d,h)=>h.e.date.localeCompare(d.e.date)),[i,s]=me(n.internal),r=new Set(n.off||[]),a=Array.from({length:52},(d,h)=>as(ce(re(),h*7))),o=[];for(let d of a){let h=d.slice(0,7),p=o.find(m=>m.k===h);p||o.push(p={k:h,days:[]}),p.days.push(d)}let l=d=>{Ce(h=>{let p=h.vendors.find(m=>m.id===n.id);p.off=r.has(d)?(p.off||[]).filter(m=>m!==d):[...p.off||[],d]}),Ae(r.has(d)?"Samedi rouvert.":"Samedi noté indisponible.",{undoable:!0})},c=t.filter(d=>d.b.status==="valide").reduce((d,h)=>d+h.b.amount,0),u=()=>{Ce(d=>{d.vendors.find(h=>h.id===n.id).internal=i.trim()}),Ae("Retour interne enregistré.",{undoable:!0})};return b`
    <div class="vendor-sheet">
      <header class="sheet-head">
        <div><h2>${n.name}</h2><p>${n.cat}. ${n.note}</p></div>
        <${wn} tone=${qp[n.verdict]}>${n.verdict}<//>
        <button class="btn ghost small" onClick=${()=>$t(()=>b`<${qv} id=${n.id} />`)}>Modifier</button>
      </header>
      <div class="sheet-cols">
        <section>
          <h3>Joindre</h3>
          <p><strong>${n.contact}</strong><br /><a href=${`tel:${n.tel.replace(/ /g,"")}`}>${n.tel}</a><br /><a href=${`mailto:${n.email}`}>${n.email}</a></p>
          <p class="muted">${n.team} personne(s) sur place${vn[n.id]?`, ${vn[n.id].capacite} places assises`:""}. ${ae(c)} confiés par la maison.</p>
          <h3>Tarifs</h3>
          <table class="data lines"><tbody>${n.tarifs.map(d=>b`<tr><td>${d.label}</td><td class="num">${ae(d.price)}</td></tr>`)}</tbody></table>
        </section>
        <section>
          <h3>Retour interne</h3>
          <label class="vh" for="vnote">Retour interne</label>
          <textarea id="vnote" class="input" rows="4" value=${i} onInput=${d=>s(d.target.value)}></textarea>
          <div class="verdict" role="group" aria-label="Avis de la maison">${Object.keys(qp).map(d=>b`<button aria-pressed=${n.verdict===d} onClick=${()=>{Ce(h=>{h.vendors.find(p=>p.id===n.id).verdict=d}),Ae("Avis mis à jour.",{undoable:!0})}}>${d}</button>`)}<button class="btn primary small" disabled=${i.trim()===n.internal} onClick=${u}>Enregistrer</button></div>
          <p class="muted">Jamais visible des mariés ni du prestataire.</p>
        </section>
      </div>
      <h3>Ses samedis, douze mois</h3>
      <div class="avail">
        ${o.map(d=>b`<div key=${d.k}><span>${new Intl.DateTimeFormat("fr-FR",{month:"short"}).format(Zt(d.k+"-01"))}</span>${d.days.map(h=>{let p=t.find(m=>m.e.date===h);return p?b`<a class="busy" href=${`#/gestion/mariages/${p.e.id}/prestataires`} title=${`${Nt(h)} : ${Oe(p.e)}`} aria-label=${`${Nt(h)} : pris par ${Oe(p.e)}`}>${Number(h.slice(8))}</a>`:b`<button class=${r.has(h)?"off":""} aria-pressed=${r.has(h)} onClick=${()=>l(h)} title=${`${Nt(h)} : ${r.has(h)?"indisponible":"libre"}`}>${Number(h.slice(8))}</button>`})}</div>`)}
      </div>
      <p class="legend"><span><i class="paid"></i>Retenu par la maison</span><span><i class="due"></i>Indisponible</span><span>Touchez un samedi libre pour le fermer.</span></p>
      <h3>Historique avec la maison</h3>
      ${!t.length&&b`<p class="muted">Aucun dossier pour l’instant.</p>`}
      <ul class="rows links">${t.map(({b:d,e:h})=>b`<li><button onClick=${()=>Rt(d.status==="valide"?"presta":"devis",d.id,h.id)}><span class="guest-main"><strong>${Oe(h)}</strong><small>${Nt(h.date)}, ${d.status==="valide"?"contrat":"proposé"}</small></span><span class="pay-amount">${ae(d.amount)}</span></button></li>`)}</ul>
      <button class="btn ghost small" onClick=${()=>dn({title:"Retirer du carnet",body:t.length?`${n.name} figure dans ${Mt(t.length,"dossier")} : retirez-le d’abord de ces dossiers.`:`${n.name} sort du carnet.`,action:t.length?"Compris":"Retirer",danger:!t.length,onConfirm:()=>{t.length||(Ce(d=>{d.vendors=d.vendors.filter(h=>h.id!==n.id),d.bookings=d.bookings.filter(h=>h.vendorId!==n.id)}),Ae("Prestataire retiré.",{undoable:!0}),location.hash="#/gestion/prestataires")}})}>Retirer du carnet</button>
    </div>`}function Xv({id:n}){let{data:e}=Te(),[t,i]=me(""),[s,r]=me(""),[a,o]=me(""),l=e.vendors.filter(d=>(!s||d.cat===s)&&`${d.name} ${d.contact} ${d.note} ${d.cat}`.toLowerCase().includes(t.trim().toLowerCase())).filter(d=>!a||!(d.off||[]).includes(a)&&!Xp(e,d.id).some(h=>h.e.date===a)).sort((d,h)=>Gn.indexOf(d.cat)-Gn.indexOf(h.cat)||d.name.localeCompare(h.name,"fr")),c=Tt(e,n)||l[0],u=e.events.filter(d=>d.date>=re()&&d.status!=="annule").sort((d,h)=>d.date.localeCompare(h.date));return b`
    <${sn} title="Prestataires" sub=${`${e.vendors.length} maisons au carnet, avec leurs tarifs et ce qu’on en pense.`}>
      <button class="btn ghost small" onClick=${()=>Gi("prestataires",[["Nom","Métier","Interlocuteur","Téléphone","Courriel","Tarif habituel","Avis"],...l.map(d=>[d.name,d.cat,d.contact,d.tel,d.email,d.price/100,d.verdict])])}>Exporter en CSV</button>
      <button class="btn primary small" onClick=${()=>$t(()=>b`<${qv} />`)}>${Le({n:"plus",size:15})} Ajouter</button>
    <//>
    <div class=${`split${n?" has-id":""}`}>
      <div class="split-list">
        <div class="toolbar">
          <label class="search">${Le({n:"search",size:16})}<span class="vh">Chercher un prestataire</span><input type="search" placeholder="Nom, contact, mot-clé" value=${t} onInput=${d=>i(d.target.value)} /></label>
          <select class="input auto" aria-label="Métier" value=${s} onChange=${d=>r(d.target.value)}><option value="">Tous les métiers</option>${Gn.map(d=>b`<option value=${d}>${d}</option>`)}</select>
          <select class="input auto" aria-label="Libre pour le mariage de" value=${a} onChange=${d=>o(d.target.value)}><option value="">Toutes dates</option>${u.map(d=>b`<option value=${d.date}>Libres le ${Xe(d.date)} (${Oe(d)})</option>`)}</select>
        </div>
        ${!l.length&&b`<${qt} title="Aucun prestataire">Élargissez la recherche.<//>`}
        <ul class="pick">${l.map(d=>b`<li key=${d.id}><a href=${`#/gestion/prestataires/${d.id}`} aria-current=${(c==null?void 0:c.id)===d.id?"true":void 0}>
          <span class=${`dot ${qp[d.verdict]}`} title=${d.verdict}></span>
          <span class="guest-main"><strong>${d.name}</strong><small>${d.cat}, ${Mt(Xp(e,d.id).length,"dossier")}</small></span><span class="pay-amount">${ae(d.price)}</span></a></li>`)}</ul>
      </div>
      <div class="split-detail card">
        ${c?b`<div class="detail"><a class="back" href="#/gestion/prestataires">${Le({n:"back"})} Carnet</a><${PE} vendor=${c} key=${c.id} /></div>`:b`<p class="muted">Choisissez un prestataire.</p>`}
      </div>
    </div>`}var qp,Xp,jv=et(()=>{Ft();Gt();Yt();Bt();Sn();Ts();en();ki();Ii();qp={"À reprendre":"good","Avec réserve":"warn","À éviter":"bad"};Xp=(n,e)=>n.bookings.filter(t=>t.vendorId===e&&t.status!=="refuse").map(t=>({b:t,e:we(n,t.eventId)})).filter(t=>t.e&&t.e.status!=="annule")});function LE({fees:n}){let[e,t]=me(null),i=Zt(re()),s=Array.from({length:14},(o,l)=>ui(new Date(i.getFullYear(),i.getMonth()+l-8,1,12)).slice(0,7)).map(o=>({m:o,paid:Sr(n.filter(l=>{var c;return(c=l.paidAt)==null?void 0:c.startsWith(o)})),due:Sr(n.filter(l=>!l.paidAt&&l.due.startsWith(o)))})),r=Math.max(1,...s.map(o=>o.paid+o.due)),a=e??8;return b`
    <section class="card flow">
      <header class="card-head"><h2>Honoraires, mois par mois</h2><p><b>${Mi(`${s[a].m}-01`)}</b> : ${ae(s[a].paid)} reçus, ${ae(s[a].due)} attendus</p></header>
      <div class="bars" style="--n:14">
        ${s.map((o,l)=>b`
          <button key=${o.m} class=${l===a?"on":""} aria-label=${`${Mi(`${o.m}-01`)} : ${ae(o.paid)} reçus, ${ae(o.due)} attendus`} onMouseEnter=${()=>t(l)} onFocus=${()=>t(l)} onClick=${()=>t(l)}>
            <span class="bars-col stacked"><i class="due" style=${`height:${100*o.due/r}%`}></i><i class="paid" style=${`height:${100*o.paid/r}%`}></i></span>
            <small>${qa(`${o.m}-01`)}</small>
          </button>`)}
      </div>
      <p class="legend"><span><i class="paid"></i>Reçu</span><span><i class="due"></i>Attendu</span></p>
    </section>`}function Jv(){let{data:n}=Te(),[e,t]=me("factures"),[i,s]=me(""),[r,a]=me(""),[o,l]=me(14),c=n.payments.filter(v=>we(n,v.eventId).status!=="option"),u=c.filter(v=>v.bookingId===null),d=re().slice(0,4),h=u.filter(v=>{var _;return(_=v.paidAt)==null?void 0:_.startsWith(d)}),p=c.filter(v=>En(v)==="retard"),m=c.filter(v=>!v.paidAt&&v.due>=re()&&v.due<=ce(re(),30)),y=os(Sr(h)).tva,f=v=>Oe(we(n,v.eventId)).toLowerCase().includes(i.trim().toLowerCase())||v.num.toLowerCase().includes(i.trim().toLowerCase()),g=n.payments.filter(v=>v.num).filter(f).filter(v=>!r||En(v)===r).sort((v,_)=>_.num.localeCompare(v.num)),M=u.filter(v=>!v.num&&!v.paidAt&&v.due<=ce(re(),60)).sort((v,_)=>v.due.localeCompare(_.due)),E=c.filter(v=>v.bookingId!==null).filter(f).filter(v=>r?En(v)===r:!v.paidAt).sort((v,_)=>v.due.localeCompare(_.due)),S=()=>Gi(e,e==="factures"?[["Numéro","Couple","Objet","Émise le","Échéance","Réglée le","HT","TVA","TTC"],...g.map(v=>{let _=os(v.amount);return[v.num,Oe(we(n,v.eventId)),v.label,v.issued,v.due,v.paidAt||"",_.ht/100,_.tva/100,_.ttc/100]})]:[["Couple","Objet","Échéance","Montant","Réglé le"],...E.map(v=>[Oe(we(n,v.eventId)),v.label,v.due,v.amount/100,v.paidAt||""])]),x=v=>{let _=we(n,v.eventId),w=Vi.messages.find($=>$.id==="m-echeance");Ce($=>{let R=we($,v.eventId);R.threads.push({id:St("th"),subject:w.sujet,messages:[{id:St("m"),from:"maison",by:R.lead,at:re(),attach:"facture",readAt:null,text:pl(n,_,w.texte)}]}),$.payments.find(L=>L.id===v.id).reminded=re()}),Ae(`Relance envoyée dans l’espace de ${Oe(_)}.`,{undoable:!0})};return b`
    <${sn} title="Argent" sub="Les honoraires de la maison et les règlements des prestataires qu’elle suit.">
      <button class="btn ghost small" onClick=${S}>Exporter en CSV</button>
    <//>
    <section class="card headline">
      <div><span>Honoraires reçus en ${d}</span><strong>${ae(Sr(h))}</strong><small>dont ${ae(y)} de TVA</small></div>
      <div><span>Honoraires à recevoir</span><strong>${ae(Sr(u.filter(v=>!v.paidAt)))}</strong><small>${Mt(u.filter(v=>!v.paidAt).length,"échéance")}</small></div>
      <div><span>Attendu sous 30 jours</span><strong>${ae(Sr(m))}</strong><small>honoraires et prestataires</small></div>
      <div class=${p.length?"bad":""}><span>En retard</span><strong>${ae(Sr(p))}</strong><small>${Mt(p.length,"échéance")}</small></div>
    </section>
    <div class="money-cols">
      <div class="stack-col">
        <section class="card">
          <div class="toolbar">
            <div class="seg" role="group" aria-label="Pièces"><button aria-pressed=${e==="factures"} onClick=${()=>{t("factures"),l(14)}}>Factures d’honoraires</button><button aria-pressed=${e==="presta"} onClick=${()=>{t("presta"),l(14)}}>Prestataires</button></div>
            <label class="search">${Le({n:"search",size:16})}<span class="vh">Chercher</span><input type="search" placeholder="Couple ou numéro" value=${i} onInput=${v=>s(v.target.value)} /></label>
            <select class="input auto" aria-label="État" value=${r} onChange=${v=>a(v.target.value)}><option value="">${e==="factures"?"Tous les états":"À régler"}</option><option value="retard">En retard</option><option value="proche">Sous 30 jours</option><option value="paye">Réglés</option></select>
          </div>
          ${e==="factures"?b`
            ${!g.length&&b`<${qt} title="Aucune facture">Rien ne correspond.<//>`}
            <div class="table-wrap"><table class="data invoices">
              <thead><tr><th>Numéro</th><th>Couple</th><th>Échéance</th><th class="num">TTC</th><th>État</th><th></th></tr></thead>
              <tbody>${g.slice(0,o).map(v=>{let _=we(n,v.eventId),w=En(v);return b`
                <tr key=${v.id}>
                  <td><button class="link" onClick=${()=>Rt("facture",v.id,v.eventId)}>${v.num}</button></td>
                  <td><a href=${`#/gestion/mariages/${_.id}/argent`}>${Oe(_)}</a><small>${v.label.replace("Honoraires, ","")}</small></td>
                  <td>${Xe(v.paidAt||v.due)}<small>${v.paidAt?"réglée":v.reminded?`relancée le ${Xe(v.reminded)}`:""}</small></td>
                  <td class="num">${ae(v.amount)}</td>
                  <td><${wn} tone=${Yv[w][0]}>${Yv[w][1]}<//></td>
                  <td class="num">${!v.paidAt&&b`<button class="btn ghost small" onClick=${()=>x(v)} disabled=${v.reminded===re()}>Relancer</button>`}</td>
                </tr>`})}</tbody>
            </table></div>
            ${g.length>o&&b`<button class="btn ghost small more" onClick=${()=>l(o+20)}>Afficher la suite (${g.length-o})</button>`}
          `:b`<${Up} payments=${E.slice(0,o)} role="maison" showEvent />
            ${E.length>o&&b`<button class="btn ghost small more" onClick=${()=>l(o+20)}>Afficher la suite (${E.length-o})</button>`}`}
        </section>
      </div>
      <div class="stack-col">
        <${LE} fees=${u} />
        <section class="card">
          <header class="card-head"><h2>À facturer <b>${M.length}</b></h2></header>
          ${!M.length&&b`<p class="muted">Aucune échéance à facturer sous soixante jours.</p>`}
          <ul class="rows">${M.map(v=>b`<li><span class="guest-main"><strong>${Oe(we(n,v.eventId))}</strong><small>${v.label.replace("Honoraires, ","")}, ${Xe(v.due)}</small></span><span class="pay-amount">${ae(v.amount)}</span><button class="btn ghost small" onClick=${()=>{Ce(_=>Lr(_,_.payments.find(w=>w.id===v.id))),Ae("Facture émise.",{undoable:!0})}}>Émettre</button></li>`)}</ul>
        </section>
        <section class="card">
          <header class="card-head"><h2>Avoirs et remboursements</h2></header>
          <ul class="rows links">${n.credits.map(v=>{let _=we(n,v.eventId);return b`<li><button onClick=${()=>Rt("avoir",v.id,v.eventId)}><span class="guest-main"><strong>${Oe(_)}</strong><small>${v.label}, ${Nt(v.date)}</small></span><span class="pay-amount">${ae(v.amount)}</span><${wn} tone=${v.status==="accorde"?"good":"warn"}>${v.status==="accorde"?"Accordé":"En attente"}<//></button></li>`})}</ul>
        </section>
      </div>
    </div>`}var Sr,Yv,Zv=et(()=>{Ft();Gt();Yt();Bt();en();Ua();ki();fl();Sn();Ii();Sr=n=>n.reduce((e,t)=>e+t.amount,0),Yv={paye:["good","Réglée"],retard:["bad","En retard"],proche:["warn","À régler"],avenir:["neutral","À venir"]}});function DE({data:n,s:e}){let t=n.events.filter(r=>(r.lead===e.id||r.second===e.id)&&r.date>=re()&&r.status!=="annule").sort((r,a)=>r.date.localeCompare(a.date)),i=n.events.filter(r=>r.lead===e.id&&r.status==="confirme").flatMap(r=>Dn(r).filter(a=>!a.doneOn&&a.who==="maison"&&a.due<=ce(re(),30)).map(a=>({...a,e:r}))).sort((r,a)=>r.due.localeCompare(a.due)),s=n.appointments.filter(r=>r.who===e.id&&r.date>=re()).sort((r,a)=>(r.date+r.time).localeCompare(a.date+a.time));return b`
    <section class="card member">
      <header class="sheet-head"><span class="avatar big">${Ln(e.name)}</span><div><h2>${e.name}</h2><p>${e.role}. <a href=${`tel:${e.tel.replace(/ /g,"")}`}>${e.tel}</a>, <a href=${`mailto:${e.email}`}>${e.email}</a></p></div></header>
      <div class="member-cols">
        <div><h3>Ses mariages à venir</h3><ul class="rows links">${t.slice(0,7).map(r=>b`<li><a href=${`#/gestion/mariages/${r.id}`}><span class="guest-main"><strong>${Oe(r)}</strong><small>${Xe(r.date)}, ${r.lead===e.id?"référent":"second"}</small></span><span class="when-r">${Hi(r.date)}</span></a></li>`)}</ul></div>
        <div><h3>Ses prochains rendez-vous</h3><ul class="rows links">${s.slice(0,7).map(r=>b`<li><a href=${`#/gestion/agenda/${r.date}`}><span class="when"><b>${r.time}</b>${Xe(r.date)}</span><span class="guest-main"><strong>${r.title}</strong><small>${r.place}</small></span></a></li>`)}${!s.length&&b`<li><p class="muted">Agenda libre.</p></li>`}</ul></div>
        <div><h3>À faire sous un mois</h3><ul class="rows links">${i.slice(0,7).map(r=>b`<li><a href=${`#/gestion/mariages/${r.e.id}/retroplanning`}><span class="guest-main"><strong>${r.title}</strong><small>${Oe(r.e)}</small></span><span class=${`task-due${r.late?" late":""}`}>${Xe(r.due)}</span></a></li>`)}${!i.length&&b`<li><p class="muted">Rien en attente.</p></li>`}</ul></div>
      </div>
    </section>`}function Kv({id:n}){let{data:e}=Te(),t=wt(e,n)||e.team[0];return b`
    <${sn} title="Équipe" sub="Qui porte quoi, et quand." />
    <div class="team-strip">${e.team.map(i=>{let s=e.events.filter(r=>r.lead===i.id&&r.date>=re()&&r.status!=="annule").length;return b`<a key=${i.id} href=${`#/gestion/equipe/${i.id}`} aria-current=${t.id===i.id?"true":void 0}><span class="avatar">${Ln(i.name)}</span><span><strong>${i.name}</strong><small>${s} mariage(s) en référence</small></span></a>`})}</div>
    <${DE} data=${e} s=${t} />`}function Qv({id:n}){var m;let{data:e}=Te(),t=e.events.filter(y=>y.status!=="annule"&&y.date>=re()).sort((y,f)=>y.date.localeCompare(f.date)),[i,s]=me((m=t[0])==null?void 0:m.id),r=e.settings.templates||{},a=[...Vi.messages.map(y=>({...y,kind:"message"})),...Vi.contrats.map(y=>({...y,kind:"contrat"}))],o=a.find(y=>y.id===n)||a[0],l=e.events.find(y=>y.id===i)||e.events[0],c=r[o.id]??(o.kind==="message"?o.texte:o.articles.join(`

`)),[u,d]=me({}),h=u[o.id]??c,p=()=>{Ce(y=>{y.settings.templates={...y.settings.templates,[o.id]:h}}),Ae("Modèle enregistré.",{undoable:!0})};return b`
    <${sn} title="Modèles" sub="Messages et contrats. Les champs entre accolades sont remplis à l’envoi." />
    <div class=${`split${n?" has-id":""}`}>
      <div class="split-list">
        ${["message","contrat"].map(y=>b`<h2 class="h-list">${y==="message"?"Messages":"Contrats"}</h2><ul class="pick">${a.filter(f=>f.kind===y).map(f=>b`<li key=${f.id}><a href=${`#/gestion/modeles/${f.id}`} aria-current=${f.id===o.id?"true":void 0}><span class="guest-main"><strong>${f.nom}</strong><small>${y==="message"?f.sujet:`${f.articles.length} articles`}${r[f.id]?", modifié":""}</small></span></a></li>`)}</ul>`)}
      </div>
      <div class="split-detail card">
        <div class="detail"><a class="back" href="#/gestion/modeles">${Le({n:"back"})} Modèles</a>
          <header class="sheet-head"><div><h2>${o.nom}</h2><p>${o.kind==="message"?`Sujet : ${o.sujet}`:"Repris à la signature d’un nouveau dossier."}</p></div></header>
          <div class="model-cols">
            <div><label class="vh" for="tpl">Texte du modèle</label><textarea id="tpl" class="input" rows="14" value=${h} onInput=${y=>d({...u,[o.id]:y.target.value})}></textarea>
              <div class="actions"><button class="btn primary" disabled=${h===c} onClick=${p}>Enregistrer</button><button class="btn ghost" disabled=${!r[o.id]&&!u[o.id]} onClick=${()=>{d({...u,[o.id]:void 0}),r[o.id]&&Ce(y=>{delete y.settings.templates[o.id]})}}>Revenir au texte d’origine</button></div>
            </div>
            <div class="preview">
              <label>Aperçu pour <select class="input auto" value=${i} onChange=${y=>s(y.target.value)}>${t.map(y=>b`<option value=${y.id}>${Oe(y)}</option>`)}</select></label>
              <article class="paper small"><p class="paper-text">${pl(e,l,h)}</p></article>
            </div>
          </div>
        </div>
      </div>
    </div>`}function e_(){let{data:n}=Te(),e=n.settings,t=Qt({complete:String(e.formules.complete/100),coordination:String(e.formules.coordination/100),decor:String(e.formules.decor/100)},i=>Object.fromEntries(di.map(s=>[s.id,wi(i[s.id])?null:"Un montant positif."])));return b`
    <${sn} title="Réglages" sub="Ils changent le site public et les nouveaux dossiers." />
    <div class="two-col">
      <form class="card" noValidate onSubmit=${t.submit(i=>{Ce(s=>{for(let r of di)s.settings.formules[r.id]=Vn(i[r.id])}),Ae("Honoraires mis à jour : le site public et les prochains dossiers les reprennent.",{undoable:!0})})}>
        <h2>Honoraires par formule</h2>
        <div class="form-stack">${di.map(i=>b`<${fe} label=${`${i.nom}, TTC en euros`} error=${t.errors[i.id]} hint=${i.resume}><input inputmode="decimal" ...${t.bind(i.id)} /><//>`)}</div>
        <button class="btn primary">Enregistrer</button>
      </form>
      <div class="stack-col">
        <section class="card">
          <h2>La maison</h2>
          <dl class="kv"><div><dt>Adresse</dt><dd>14, rue des Tanneurs, 60300 Senlis</dd></div><div><dt>Téléphone</dt><dd>01 99 00 10 00</dd></div><div><dt>Courriel</dt><dd>bonjour@celandre.example</dd></div><div><dt>Échéancier</dt><dd>30 % à la signature, 40 % à J−120, 30 % à J−30. Prestataires : 30 % puis le solde à J−15.</dd></div></dl>
        </section>
        <section class="card">
          <h2>Données de la démonstration</h2>
          <p class="muted">Enregistrées dans ce navigateur seulement. Les paiements, les envois et les rappels sont simulés.</p>
          <p class="actions"><button class="btn ghost" onClick=${()=>dn({title:"Réinitialiser la démonstration",body:"Toutes les données reviennent à leur état de départ.",action:"Réinitialiser",onConfirm:()=>{kl(),Ae("Démonstration réinitialisée.")}})}>Réinitialiser</button></p>
        </section>
      </div>
    </div>`}var t_=et(()=>{Ft();Gt();Yt();Bt();Sn();en();fl();Ii()});function NE(n,e){let t=n_(e).split(/\s+/).filter(Boolean),i=a=>t.every(o=>n_(a).includes(o));if(!t.length)return[];let s=[],r=(a,o)=>{o.length&&s.push({group:a,list:o.slice(0,6)})};return r("Dossiers",n.events.filter(a=>i(`${a.a} ${a.b} ${a.venue} ${a.ville} ${a.email}`)).map(a=>({label:Oe(a),sub:`${Xe(a.date)} ${a.date.slice(0,4)}, ${a.venue}`,href:`#/gestion/mariages/${a.id}`}))),r("Prestataires",n.vendors.filter(a=>i(`${a.name} ${a.contact} ${a.cat}`)).map(a=>({label:a.name,sub:`${a.cat}, ${a.contact}`,href:`#/gestion/prestataires/${a.id}`}))),r("Factures",n.payments.filter(a=>a.num&&i(`${a.num} ${Oe(we(n,a.eventId))}`)).map(a=>({label:a.num,sub:`${Oe(we(n,a.eventId))}, ${ae(a.amount)}`,href:`#/gestion/mariages/${a.eventId}/argent`}))),r("Invités",n.guests.filter(a=>i(a.name)).map(a=>({label:a.name,sub:`Invité de ${Oe(we(n,a.eventId))}`,href:`#/gestion/mariages/${a.eventId}/invites`}))),r("Demandes",n.requests.filter(a=>!a.eventId&&i(`${a.a} ${a.b} ${a.lieu}`)).map(a=>({label:Oe(a),sub:`Demande pour le ${Xe(a.date)}`,href:`#/gestion/demandes/${a.id}`}))),r("Rubriques",[["Pilotage","pilotage"],["Agenda","agenda"],["Argent","argent"],["Équipe","equipe"],["Modèles","modeles"],["Réglages","reglages"],["Régie du jour J","jourj"],["Plan de table","plan"]].filter(([a])=>i(a)).map(([a,o])=>({label:a,sub:"Rubrique",href:`#/gestion/${o}`}))),s}function UE(){let{data:n}=Te(),[e,t]=me(""),i=NE(n,e),s=r=>{Ye(),location.hash=r};return b`
    <${Wt} title="Chercher" onClose=${Ye}>
      <form onSubmit=${r=>{r.preventDefault(),i[0]&&s(i[0].list[0].href)}}>
        <label class="vh" for="gq">Chercher dans la maison</label>
        <input id="gq" class="input" data-autofocus autocomplete="off" placeholder="Un couple, un invité, un prestataire, une facture" value=${e} onInput=${r=>t(r.target.value)} />
      </form>
      <div class="found">
        ${!e.trim()&&b`<p class="muted">Tapez un nom. Entrée ouvre le premier résultat.</p>`}
        ${e.trim()&&!i.length&&b`<p class="muted">Rien ne correspond à « ${e} ».</p>`}
        ${i.map(r=>b`<h3>${r.group}</h3><ul>${r.list.map(a=>b`<li><button onClick=${()=>s(a.href)}><strong>${a.label}</strong><small>${a.sub}</small></button></li>`)}</ul>`)}
      </div>
    <//>`}var n_,jp,i_=et(()=>{Ft();Gt();Yt();Bt();en();n_=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();jp=()=>$t(()=>b`<${UE} />`)});var s_={};_l(s_,{Admin:()=>FE});function FE({view:n="",id:e,sub:t}){let{data:i}=Te(),[s,r]=me(!1);Vt(()=>{r(!1),window.scrollTo(0,0)},[n,e]),Vt(()=>{let h=p=>{(p.metaKey||p.ctrlKey)&&p.key.toLowerCase()==="k"&&(p.preventDefault(),jp())};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[]);let a={demandes:i.requests.filter(h=>h.status==="nouvelle").length,argent:i.payments.filter(h=>En(h)==="retard"&&we(i,h.eventId).status!=="option").length,mariages:i.events.reduce((h,p)=>h+Dr(p,"maison"),0)},o=([h,p,m])=>b`
    <a href=${`#/gestion${h?`/${h}`:""}`} aria-current=${n===h?"page":void 0}>
      ${Le({n:m,size:19})}<span>${p}</span>${a[h]?b`<b>${a[h]}</b>`:""}
    </a>`,l=we(i,e)?e:wv(i),c=Ld.slice(4).reduce((h,[p])=>h+(a[p]||0),0),u;n==="demandes"?u=b`<${$v} id=${e} />`:n==="mariages"?u=e&&e!=="formule"?b`<${Uv} id=${e} sub=${t} />`:b`<${Nv} preset=${t} key=${t||"all"} />`:n==="plan"?u=l&&b`<${Bv} eventId=${l} />`:n==="jourj"?u=l&&b`<${Gv} eventId=${l} key=${l} />`:n==="prestataires"?u=b`<${Xv} id=${e} />`:n==="argent"?u=b`<${Jv} />`:n==="agenda"?u=b`<${Iv} date=${e} key=${e} />`:n==="pilotage"?u=b`<${Cv} />`:n==="equipe"?u=b`<${Kv} id=${e} />`:n==="modeles"?u=b`<${Qv} id=${e} />`:n==="reglages"?u=b`<${e_} />`:u=b`<${Ev} />`;let d=b`<button class="search-open" onClick=${jp}>${Le({n:"search",size:17})}<span>Chercher</span><kbd>⌘K</kbd></button>`;return b`
    <div class="admin">
      <aside class="side">
        <p class="side-brand">Célandre<small>Gestion de la maison</small></p>
        ${d}
        <nav aria-label="Rubriques">${Ld.map(o)}</nav>
      </aside>
      <main class=${`work view-${n||"today"}`}>
        <div class="mobile-search">${d}</div>
        ${u}
        <footer class="app-foot">Projet de démonstration conçu par Venio. Entreprise et données fictives.</footer>
      </main>
      <nav class="tabbar" aria-label="Rubriques principales">
        ${Ld.slice(0,4).map(o)}
        <button aria-expanded=${s} onClick=${()=>r(!s)}>${Le({n:"more",size:19})}<span>Plus</span>${c?b`<b>${c}</b>`:""}</button>
      </nav>
      ${s&&b`<div class="sheet" onClick=${h=>h.target===h.currentTarget&&r(!1)}><nav aria-label="Autres rubriques">${Ld.slice(4).map(o)}</nav></div>`}
    </div>`}var Ld,r_=et(()=>{Ft();Gt();Yt();en();Ii();Tv();Rv();Pv();Fv();kv();Wv();jv();Zv();Wp();t_();i_();Ld=[["","Aujourd’hui","home"],["mariages","Mariages","rings"],["jourj","Jour J","clock"],["plan","Plan de table","table"],["demandes","Demandes","inbox"],["agenda","Agenda","calendar"],["pilotage","Pilotage","chart"],["argent","Argent","euro"],["prestataires","Prestataires","people"],["equipe","Équipe","bloom"],["modeles","Modèles","book"],["reglages","Réglages","gear"]]});var ws=(n,e,t)=>{n[e]||Object.defineProperty(n,e,{value:t,writable:!0,configurable:!0})};ws(globalThis,"structuredClone",n=>n===void 0?n:JSON.parse(JSON.stringify(n)));function p_(n){let e=Math.trunc(n)||0,t=e<0?this.length+e:e;return t<0?void 0:this[t]}var f_=Object.getPrototypeOf(Int8Array);for(let n of[Array,String,f_])ws(n.prototype,"at",p_);ws(Array.prototype,"findLast",function(n,e){for(let t=this.length-1;t>=0;t--)if(n.call(e,this[t],t,this))return this[t]});ws(Array.prototype,"findLastIndex",function(n,e){for(let t=this.length-1;t>=0;t--)if(n.call(e,this[t],t,this))return t;return-1});ws(Object,"hasOwn",(n,e)=>Object.prototype.hasOwnProperty.call(n,e));if(!("showModal"in document.createElement("dialog"))){let n=document.createElement("style");n.textContent="dialog{display:none}dialog[open]{display:block;position:fixed;top:0;right:0;bottom:0;left:0;margin:auto;height:fit-content;height:-moz-fit-content;max-height:100vh;overflow:auto;z-index:9999;color:#111;background:#fff;box-shadow:0 0 0 100vmax rgba(0,0,0,.45)}",document.head.prepend(n);let e=Object.getPrototypeOf(document.createElement("dialog"));Object.defineProperty(e,"open",{configurable:!0,get(){return this.hasAttribute("open")}}),ws(e,"showModal",function(){this.setAttribute("open","")}),ws(e,"close",function(){this.removeAttribute("open")}),addEventListener("keydown",t=>{let i=t.key==="Escape"&&[...document.querySelectorAll("dialog[open]")].pop();if(!i)return;["cancel","Cancel"].map(r=>!i.dispatchEvent(new Event(r,{cancelable:!0}))).includes(!0)||i.close()})}ws(CanvasRenderingContext2D.prototype,"roundRect",function(n,e,t,i,s=0){let r=Math.min(Number(s)||0,Math.abs(t)/2,Math.abs(i)/2);this.moveTo(n+r,e),this.arcTo(n+t,e,n+t,e+i,r),this.arcTo(n+t,e+i,n,e+i,r),this.arcTo(n,e+i,n,e,r),this.arcTo(n,e,n+t,e,r),this.closePath()});var df="venio-demo-",lf="venio-demos-ouvertes",cf=df+"12-mariages",m_=3e6,uf=n=>n.startsWith(df),Ud=n=>n===cf||n.startsWith(`${cf}-`),xl=n=>n.length*(/[^\0-\xff]/.test(n)?2:1);try{let n=()=>Object.keys(localStorage).filter(uf),e=Storage.prototype.setItem,t=()=>{try{return JSON.parse(localStorage.getItem(lf))||{}}catch{return{}}},i=a=>{try{e.call(localStorage,lf,JSON.stringify(a))}catch{}},s=a=>{let o=t();i(Object.fromEntries(n().map(l=>[l,a.includes(l)?Date.now():o[l]??0])))},r=(a,o,l)=>{let c=t(),u=new Map(n().filter(p=>p!==a).map(p=>[p,xl(p)+xl(localStorage.getItem(p)??"")])),d=[...u.values()].reduce((p,m)=>p+m,xl(a)+xl(o)),h=[];for(let p of[...u.keys()].filter(m=>!Ud(m)).sort((m,y)=>(c[m]??0)-(c[y]??0))){if(d<=l)break;d-=u.get(p),h.push(p),delete c[p]}if(h.length){i(c);for(let p of h)localStorage.removeItem(p)}};s(n().filter(Ud)),Storage.prototype.setItem=function(a,o){let l=String(a);if(!uf(l)||this!==localStorage)return e.call(this,a,o);let c=String(o);r(l,c,m_);try{e.call(this,l,c)}catch{r(l,c,0),e.call(this,l,c)}s([l])},addEventListener("storage",a=>{a.key&&Ud(a.key)&&a.newValue===null&&!(a.key in t())&&a.stopImmediatePropagation()},!0)}catch{}Ft();en();Ft();Gt();Yt();Sn();Bt();en();var Zn=null,Q0=!1,ev=0,tv=!1,Lp=!1,Dp=new Set,Mw=matchMedia("(prefers-reduced-motion: reduce)");async function Sw(){var e;if(Zn||Q0)return;Q0=!0;let n=document.getElementById("scene");try{let t=document.createElement("canvas").getContext("webgl2");if(!t)throw new Error("WebGL2 indisponible");(e=t.getExtension("WEBGL_lose_context"))==null||e.loseContext();let{createScene:i}=await Promise.resolve().then(()=>(K0(),Z0));Zn=await i(n,{still:Mw.matches}),Zn.setRevealed(tv),Zn.setProgress(ev),Zn.setActive(Lp),document.documentElement.classList.add("scene-on"),Dp.forEach(s=>s())}catch(t){console.warn("Scène 3D remplacée par le repli :",t.message),document.documentElement.classList.add("no-webgl")}}var br={show(){Lp=!0,document.documentElement.classList.add("on-site"),Zn?Zn.setActive(!0):requestAnimationFrame(()=>setTimeout(Sw,30))},hide(){Lp=!1,document.documentElement.classList.remove("on-site"),Zn==null||Zn.setActive(!1)},setProgress(n){ev=n,Zn==null||Zn.setProgress(n)},setRevealed(n){tv=n,Zn==null||Zn.setRevealed(n)},onReady(n){return Dp.add(n),()=>Dp.delete(n)}};var yr=n=>{var e;return(e=document.getElementById(n))==null?void 0:e.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})};function ww(n){Vt(()=>{let e=0,t=()=>{e=0;let r=window.innerHeight,a=n.map(l=>{var c;return((c=document.getElementById(l))==null?void 0:c.getBoundingClientRect().top)??0}),o=0;for(let l=1;l<a.length;l++){let c=Math.min(1,Math.max(0,(r-a[l])/(r*.9)));o+=c}br.setProgress(o),document.documentElement.classList.toggle("scrolled",window.scrollY>40)},i=()=>{e||(e=requestAnimationFrame(t))};window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i),t();let s=br.onReady(t);return()=>{s(),cancelAnimationFrame(e),window.removeEventListener("scroll",i),window.removeEventListener("resize",i),document.documentElement.classList.remove("scrolled")}},[])}function Ew(){return b`
    <header class="site-nav">
      <button class="wordmark" onClick=${()=>window.scrollTo({top:0,behavior:"smooth"})}>Maison Célandre</button>
      <nav aria-label="Sections du site">
        <button onClick=${()=>yr("maison")}>La maison</button>
        <button onClick=${()=>yr("journee")}>Le jour J</button>
        <button onClick=${()=>yr("formules")}>Formules</button>
      </nav>
      <button class="btn line" onClick=${()=>yr("contact")}>Nous écrire</button>
    </header>`}function Tw(){let[n,e]=me(!1);return b`
    <section id="accueil" class="hero">
      <div class="hero-text">
        <h1>Levez le voile</h1>
        <p>Mariages et réceptions, organisés à la minute près.</p>
        <div class="hero-actions">
          <button class="btn solid" onClick=${()=>yr("contact")}>Raconter votre mariage</button>
          <button class="btn line" aria-pressed=${n} onClick=${()=>{e(!n),br.setRevealed(!n)}}>${n?"Laisser retomber le voile":"Soulever le voile"}</button>
        </div>
      </div>
      <p class="hero-hint"><span class="hint-fine">Passez la main sur la soie</span><span class="hint-touch">Glissez le doigt sur la soie</span></p>
    </section>`}function Aw(){return b`
    <section id="maison" class="chapter left">
      <div class="panel">
        <h2>Une seule main tient la table, du premier croquis au dernier verre.</h2>
        <p>Nous trouvons le lieu, choisissons les artisans, gardons le budget sous les yeux et plaçons chaque invité. Vous suivez tout depuis votre espace, et vous validez chaque prestataire.</p>
        <dl class="facts">
          <div><dt>Un mariage par date</dt><dd>La date réservée est la vôtre, nous n’en menons jamais deux le même jour.</dd></div>
          <div><dt>Un budget lisible</dt><dd>Prévu, engagé, payé, poste par poste, au centime.</dd></div>
          <div><dt>Un plan de table vivant</dt><dd>Régimes, enfants et voisinages délicats suivent chaque invité.</dd></div>
        </dl>
      </div>
    </section>`}var Cw=[[960,"Cérémonie laïque","au jardin"],[1035,"Vin d’honneur","sur la terrasse"],[1140,"Entrée des mariés","en salle"],[1200,"Dîner servi","à la grande table"],[1320,"Pièce montée","aux chandelles"],[1345,"Ouverture du bal","jusqu’à trois heures"]];function Rw(){return b`
    <section id="journee" class="chapter left">
      <div class="panel">
        <h2>Le jour J se lit à la minute.</h2>
        <p>Chaque prestataire reçoit son horaire. Si la cérémonie prend du retard, toute la suite se décale d’un geste.</p>
        <ol class="day-line">
          ${Cw.map(([n,e,t])=>b`<li><time>${Ut(n)}</time><span><strong>${e}</strong> ${t}</span></li>`)}
        </ol>
      </div>
    </section>`}function Iw({choice:n,choose:e}){let{data:t}=Te();return b`
    <section id="formules" class="chapter right">
      <div class="panel">
        <h2>Trois manières de nous confier la fête</h2>
        <ul class="offers">
          ${di.map(i=>b`
            <li key=${i.id} class=${n===i.id?"chosen":""}>
              <div class="offer-head"><h3>${i.nom}</h3><p class="price">dès ${ae(t.settings.formules[i.id])}</p></div>
              <p>${i.resume} ${i.inclus}</p>
              <button class="link" onClick=${()=>{e(i.id),yr("contact")}}>Choisir « ${i.nom} » ${Le({n:"next",size:16})}</button>
            </li>`)}
        </ul>
        <p class="fine">Honoraires TTC, hors prestataires. Devis détaillé après le premier rendez-vous.</p>
      </div>
    </section>`}function $w({data:n,value:e,onPick:t}){let[i,s]=me(0),r=as(ce(re(),60)),a=[],o=Zt(r);for(let l=0;l<3;l++){let c=new Date(o.getFullYear(),o.getMonth()+i*3+l,1,12),u=[],d=as(ui(c));for(;Zt(d).getMonth()===c.getMonth();)d>=r&&u.push(d),d=ce(d,7);a.push({label:Mi(ui(c)),sats:u})}return b`
    <div class="saturdays">
      <div class="sat-head">
        <span>Nos samedis</span>
        <span class="sat-nav">
          <button type="button" class="icon-btn" disabled=${i===0} onClick=${()=>s(i-1)} aria-label="Mois précédents">${Le({n:"back"})}</button>
          <button type="button" class="icon-btn" disabled=${i>=4} onClick=${()=>s(i+1)} aria-label="Mois suivants">${Le({n:"next"})}</button>
        </span>
      </div>
      ${a.map(l=>b`
        <div class="sat-row">
          <span class="sat-month">${l.label}</span>
          <span class="sat-days">
            ${l.sats.map(c=>{let u=hi(n,c).state,d=u==="libre"?"libre":u==="option"?"en option":"pris";return b`<button type="button" key=${c} class=${`sat ${u}`} disabled=${u==="pris"} aria-pressed=${e===c} aria-label=${`${Ot(c)}, ${d}`} onClick=${()=>t(c)}>${Zt(c).getDate()}</button>`})}
          </span>
        </div>`)}
      <p class="sat-key"><span><i class="libre"></i>libre</span><span><i class="option"></i>en option</span><span><i class="pris"></i>pris</span></p>
    </div>`}function Pw({choice:n,choose:e}){let{data:t}=Te(),[i,s]=me(null),r=Qt({a:"",b:"",email:"",tel:"",date:"",guests:"90",lieu:"",budget:"30000",message:""},l=>{let c={};l.a.trim().split(/\s+/).length<2&&(c.a="Prénom et nom."),l.b.trim().split(/\s+/).length<2&&(c.b="Prénom et nom."),/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(l.email.trim())||(c.email="Une adresse complète, par exemple nom@courriel.example."),l.tel.replace(/\D/g,"").length<10&&(c.tel="Dix chiffres."),l.date?l.date<ce(re(),45)?c.date="Il nous faut au moins 45 jours pour préparer.":hi(t,l.date).state==="pris"&&(c.date="Ce jour est déjà réservé. Choisissez un autre samedi."):c.date="Choisissez une date.";let u=Number(l.guests);return(!Number.isInteger(u)||u<2||u>220)&&(c.guests="Entre 2 et 220 invités."),Vn(l.budget)>=5e5||(c.budget="Au moins 5 000 €."),c}),a=r.values.date&&hi(t,r.values.date).state==="option",o=r.submit(l=>{let c={a:l.a.trim(),b:l.b.trim(),email:l.email.trim(),tel:l.tel.trim(),date:l.date,guests:Number(l.guests),lieu:l.lieu.trim()||"Pas encore choisi",formule:n,budget:Vn(l.budget),message:l.message.trim()},u=Ce(d=>Gl(d,c));$r({couple:u}),s({id:u,...c})});return i?b`
      <section id="contact" class="chapter left">
        <div class="panel sent" tabindex="-1">
          <h2>Merci ${i.a.split(" ")[0]} et ${i.b.split(" ")[0]}.</h2>
          <p>Votre demande pour le ${Ot(i.date)} est arrivée à la maison : ${i.guests} invités, formule « ${on(i.formule).nom} ». Nous vous appelons sous deux jours ouvrés.</p>
          <div class="hero-actions">
            <a class="btn solid" href="#/client">Ouvrir votre espace</a>
            <a class="btn line" href=${`#/gestion/demandes/${i.id}`}>La voir côté maison</a>
          </div>
          <button class="link" onClick=${()=>{s(null),r.set({...r.values,a:"",b:"",date:"",message:""})}}>Envoyer une autre demande</button>
          <p class="fine">Démonstration : rien n’est envoyé, la demande reste dans ce navigateur.</p>
        </div>
      </section>`:b`
    <section id="contact" class="chapter left">
      <div class="panel">
        <h2>Racontez-nous votre mariage</h2>
        <form onSubmit=${o} noValidate>
          <${$w} data=${t} value=${r.values.date} onPick=${l=>r.set(c=>({...c,date:l}))} />
          <div class="grid">
            <${fe} label="Date souhaitée" error=${r.errors.date} hint=${a?"Date en option : nous vous dirons vite si elle se libère.":""}><input type="date" min=${ce(re(),45)} ...${r.bind("date")} /><//>
            <${fe} label="Invités" error=${r.errors.guests}><input type="number" min="2" max="220" inputmode="numeric" ...${r.bind("guests")} /><//>
            <${fe} label="L’une ou l’un de vous" error=${r.errors.a}><input autocomplete="off" placeholder="Prénom et nom" ...${r.bind("a")} /><//>
            <${fe} label="L’autre" error=${r.errors.b}><input autocomplete="off" placeholder="Prénom et nom" ...${r.bind("b")} /><//>
            <${fe} label="Courriel" error=${r.errors.email}><input type="email" autocomplete="off" ...${r.bind("email")} /><//>
            <${fe} label="Téléphone" error=${r.errors.tel}><input type="tel" autocomplete="off" placeholder="01 99 00 00 00" ...${r.bind("tel")} /><//>
            <${fe} label="Lieu envisagé"><input autocomplete="off" placeholder="Domaine, jardin, ville" ...${r.bind("lieu")} /><//>
            <${fe} label="Budget total envisagé, en euros" error=${r.errors.budget}><input inputmode="numeric" ...${r.bind("budget")} /><//>
          </div>
          <fieldset class="choice">
            <legend>Formule</legend>
            ${di.map(l=>b`<label key=${l.id}><input type="radio" name="formule" checked=${n===l.id} onChange=${()=>e(l.id)} /><span>${l.nom}</span></label>`)}
          </fieldset>
          <${fe} label="Ce que vous imaginez" wide><textarea rows="3" ...${r.bind("message")}></textarea><//>
          <button class="btn solid" type="submit">Envoyer la demande</button>
        </form>
      </div>
    </section>`}function nv({section:n}){let{data:e}=Te(),[t,i]=me("complete"),s=zl(e).find(r=>r.status==="confirme");return ww(["accueil","maison","journee","formules","contact"]),Vt(()=>{n?setTimeout(()=>yr(n),60):window.scrollTo({top:0,behavior:"instant"})},[n]),b`
    <div class="site">
      <${Ew} />
      <main>
        <${Tw} />
        <${Aw} />
        <${Rw} />
        <${Iw} choice=${t} choose=${i} />
        <${Pw} choice=${t} choose=${i} />
      </main>
      <footer class="site-foot">
        <div>
          <p class="wordmark">Maison Célandre</p>
          <p>Atelier au 14, rue des Tanneurs, Senlis. Sur rendez-vous, au 01 99 00 27 40, bonjour@maison-celandre.example</p>
          ${s&&b`<p>Prochaine réception menée par la maison : ${Xe(s.date)}, ${s.venue}.</p>`}
        </div>
        <p class="legal">Projet de démonstration conçu par Venio. Entreprise et données fictives.</p>
      </footer>
    </div>`}var OE={client:()=>Promise.resolve().then(()=>(Sv(),Mv)).then(n=>n.Client),gestion:()=>Promise.resolve().then(()=>(r_(),s_)).then(n=>n.Admin)},wr={},Yp=()=>location.hash.replace(/^#\/?/,"").split("/").filter(Boolean);function BE(){let[n,e]=me(Yp);Vt(()=>{let a=()=>{Ye(),e(Yp())};return window.addEventListener("hashchange",a),Yp().join("/")!==n.join("/")&&a(),()=>window.removeEventListener("hashchange",a)},[]);let t=n[0]==="client"?"client":n[0]==="gestion"?"gestion":"site",[,i]=me(0),[s,r]=me(!1);return Vt(()=>{t==="site"||wr[t]||(r(!1),OE[t]().then(a=>{wr[t]=a,i(o=>o+1)}).catch(()=>r(!0)))},[t]),Vt(()=>{t==="site"?br.show():br.hide(),document.body.dataset.face=t},[t]),Vt(()=>{t!=="site"&&window.scrollTo(0,0),document.title=t==="site"?"Maison Célandre, mariages et réceptions":t==="client"?"Espace des mariés, Maison Célandre":"Gestion, Maison Célandre"},[n.join("/")]),b`
    <${rm} face=${t} />
    ${t==="site"&&b`<${nv} section=${n[0]} />`}
    ${t==="client"&&wr.client&&b`<${wr.client} tab=${n[1]} />`}
    ${t==="gestion"&&wr.gestion&&b`<${wr.gestion} view=${n[1]} id=${n[2]} sub=${n[3]} />`}
    ${t!=="site"&&!wr[t]&&b`<main class="loading"><h1>${s?"Cette partie n’a pas pu se charger":"Maison Célandre"}</h1>${s&&b`<button class="btn primary" onClick=${()=>location.reload()}>Réessayer</button>`}</main>`}
    <${sm} />`}var a_=document.getElementById("app");a_.textContent="";Ff(b`<${BE} />`,a_);
