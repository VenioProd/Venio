var gi=Object.defineProperty;var ae=(e,t,s)=>()=>{if(s)throw s[0];try{return e&&(t=e(e=0)),t}catch(n){throw s=[n],n}};var ws=(e,t)=>{for(var s in t)gi(e,s,{get:t[s],enumerable:!0})};function it(e,t){for(var s in t)e[s]=t[s];return e}function ar(e){var t=e.parentNode;t&&t.removeChild(e)}function ir(e,t,s){var n,a,r,o={};for(r in t)r=="key"?n=t[r]:r=="ref"?a=t[r]:o[r]=t[r];if(arguments.length>2&&(o.children=arguments.length>3?Ln.call(arguments,2):s),typeof e=="function"&&e.defaultProps!=null)for(r in e.defaultProps)o[r]===void 0&&(o[r]=e.defaultProps[r]);return _n(e,o,n,a,null)}function _n(e,t,s,n,a){var r={type:e,props:t,key:s,ref:n,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:a??++nr};return Q.vnode!=null&&Q.vnode(r),r}function In(e){return e.children}function xn(e,t){this.props=e,this.context=t}function wt(e,t){if(t==null)return e.__?wt(e.__,e.__.__k.indexOf(e)+1):null;for(var s;t<e.__k.length;t++)if((s=e.__k[t])!=null&&s.__e!=null)return s.__e;return typeof e.type=="function"?wt(e):null}function or(e){var t,s;if((e=e.__)!=null&&e.__c!=null){for(e.__e=e.__c.base=null,t=0;t<e.__k.length;t++)if((s=e.__k[t])!=null&&s.__e!=null){e.__e=e.__c.base=s.__e;break}return or(e)}}function Js(e){(!e.__d&&(e.__d=!0)&&nn.push(e)&&!jn.__r++||Us!==Q.debounceRendering)&&((Us=Q.debounceRendering)||sr)(jn)}function jn(){for(var e;jn.__r=nn.length;)e=nn.sort(function(t,s){return t.__v.__b-s.__v.__b}),nn=[],e.some(function(t){var s,n,a,r,o,u;t.__d&&(o=(r=(s=t).__v).__e,(u=s.__P)&&(n=[],(a=it({},r)).__v=r.__v+1,rs(u,r,a,s.__n,u.ownerSVGElement!==void 0,r.__h!=null?[o]:null,n,o??wt(r),r.__h),dr(n,r),r.__e!=o&&or(r)))})}function lr(e,t,s,n,a,r,o,u,c,d){var l,m,p,h,C,f,v,$=n&&n.__k||rr,_=$.length;for(s.__k=[],l=0;l<t.length;l++)if((h=s.__k[l]=(h=t[l])==null||typeof h=="boolean"?null:typeof h=="string"||typeof h=="number"||typeof h=="bigint"?_n(null,h,null,null,h):Array.isArray(h)?_n(In,{children:h},null,null,null):h.__b>0?_n(h.type,h.props,h.key,null,h.__v):h)!=null){if(h.__=s,h.__b=s.__b+1,(p=$[l])===null||p&&h.key==p.key&&h.type===p.type)$[l]=void 0;else for(m=0;m<_;m++){if((p=$[m])&&h.key==p.key&&h.type===p.type){$[m]=void 0;break}p=null}rs(e,h,p=p||Cn,a,r,o,u,c,d),C=h.__e,(m=h.ref)&&p.ref!=m&&(v||(v=[]),p.ref&&v.push(p.ref,null,h),v.push(m,h.__c||C,h)),C!=null?(f==null&&(f=C),typeof h.type=="function"&&h.__k!=null&&h.__k===p.__k?h.__d=c=ur(h,c,e):c=cr(e,h,p,$,C,c),d||s.type!=="option"?typeof s.type=="function"&&(s.__d=c):e.value=""):c&&p.__e==c&&c.parentNode!=e&&(c=wt(p))}for(s.__e=f,l=_;l--;)$[l]!=null&&(typeof s.type=="function"&&$[l].__e!=null&&$[l].__e==s.__d&&(s.__d=wt(n,l+1)),mr($[l],$[l]));if(v)for(l=0;l<v.length;l++)pr(v[l],v[++l],v[++l])}function ur(e,t,s){var n,a;for(n=0;n<e.__k.length;n++)(a=e.__k[n])&&(a.__=e,t=typeof a.type=="function"?ur(a,t,s):cr(s,a,a,e.__k,a.__e,t));return t}function cr(e,t,s,n,a,r){var o,u,c;if(t.__d!==void 0)o=t.__d,t.__d=void 0;else if(s==null||a!=r||a.parentNode==null)e:if(r==null||r.parentNode!==e)e.appendChild(a),o=null;else{for(u=r,c=0;(u=u.nextSibling)&&c<n.length;c+=2)if(u==a)break e;e.insertBefore(a,r),o=r}return o!==void 0?o:a.nextSibling}function Hs(e,t,s){t[0]==="-"?e.setProperty(t,s):e[t]=s==null?"":typeof s!="number"||yi.test(t)?s:s+"px"}function gn(e,t,s,n,a){var r;e:if(t==="style")if(typeof s=="string")e.style.cssText=s;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(t in n)s&&t in s||Hs(e.style,t,"");if(s)for(t in s)n&&s[t]===n[t]||Hs(e.style,t,s[t])}else if(t[0]==="o"&&t[1]==="n")r=t!==(t=t.replace(/Capture$/,"")),t=t.toLowerCase()in e?t.toLowerCase().slice(2):t.slice(2),e.l||(e.l={}),e.l[t+r]=s,s?n||e.addEventListener(t,r?Gs:Bs,r):e.removeEventListener(t,r?Gs:Bs,r);else if(t!=="dangerouslySetInnerHTML"){if(a)t=t.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(t!=="href"&&t!=="list"&&t!=="form"&&t!=="tabIndex"&&t!=="download"&&t in e)try{e[t]=s??"";break e}catch{}typeof s=="function"||(s!=null&&(s!==!1||t[0]==="a"&&t[1]==="r")?e.setAttribute(t,s):e.removeAttribute(t))}}function Bs(e){this.l[e.type+!1](Q.event?Q.event(e):e)}function Gs(e){this.l[e.type+!0](Q.event?Q.event(e):e)}function rs(e,t,s,n,a,r,o,u,c){var d,l,m,p,h,C,f,v,$,_,M,j=t.type;if(t.constructor!==void 0)return null;s.__h!=null&&(c=s.__h,u=t.__e=s.__e,t.__h=null,r=[u]),(d=Q.__b)&&d(t);try{e:if(typeof j=="function"){if(v=t.props,$=(d=j.contextType)&&n[d.__c],_=d?$?$.props.value:d.__:n,s.__c?f=(l=t.__c=s.__c).__=l.__E:("prototype"in j&&j.prototype.render?t.__c=l=new j(v,_):(t.__c=l=new xn(v,_),l.constructor=j,l.render=ji),$&&$.sub(l),l.props=v,l.state||(l.state={}),l.context=_,l.__n=n,m=l.__d=!0,l.__h=[]),l.__s==null&&(l.__s=l.state),j.getDerivedStateFromProps!=null&&(l.__s==l.state&&(l.__s=it({},l.__s)),it(l.__s,j.getDerivedStateFromProps(v,l.__s))),p=l.props,h=l.state,m)j.getDerivedStateFromProps==null&&l.componentWillMount!=null&&l.componentWillMount(),l.componentDidMount!=null&&l.__h.push(l.componentDidMount);else{if(j.getDerivedStateFromProps==null&&v!==p&&l.componentWillReceiveProps!=null&&l.componentWillReceiveProps(v,_),!l.__e&&l.shouldComponentUpdate!=null&&l.shouldComponentUpdate(v,l.__s,_)===!1||t.__v===s.__v){l.props=v,l.state=l.__s,t.__v!==s.__v&&(l.__d=!1),l.__v=t,t.__e=s.__e,t.__k=s.__k,t.__k.forEach(function(E){E&&(E.__=t)}),l.__h.length&&o.push(l);break e}l.componentWillUpdate!=null&&l.componentWillUpdate(v,l.__s,_),l.componentDidUpdate!=null&&l.__h.push(function(){l.componentDidUpdate(p,h,C)})}l.context=_,l.props=v,l.state=l.__s,(d=Q.__r)&&d(t),l.__d=!1,l.__v=t,l.__P=e,d=l.render(l.props,l.state,l.context),l.state=l.__s,l.getChildContext!=null&&(n=it(it({},n),l.getChildContext())),m||l.getSnapshotBeforeUpdate==null||(C=l.getSnapshotBeforeUpdate(p,h)),M=d!=null&&d.type===In&&d.key==null?d.props.children:d,lr(e,Array.isArray(M)?M:[M],t,s,n,a,r,o,u,c),l.base=t.__e,t.__h=null,l.__h.length&&o.push(l),f&&(l.__E=l.__=null),l.__e=!1}else r==null&&t.__v===s.__v?(t.__k=s.__k,t.__e=s.__e):t.__e=Ci(s.__e,t,s,n,a,r,o,c);(d=Q.diffed)&&d(t)}catch(E){t.__v=null,(c||r!=null)&&(t.__e=u,t.__h=!!c,r[r.indexOf(u)]=null),Q.__e(E,t,s)}}function dr(e,t){Q.__c&&Q.__c(t,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(n){n.call(s)})}catch(n){Q.__e(n,s.__v)}})}function Ci(e,t,s,n,a,r,o,u){var c,d,l,m=s.props,p=t.props,h=t.type,C=0;if(h==="svg"&&(a=!0),r!=null){for(;C<r.length;C++)if((c=r[C])&&(c===e||(h?c.localName==h:c.nodeType==3))){e=c,r[C]=null;break}}if(e==null){if(h===null)return document.createTextNode(p);e=a?document.createElementNS("http://www.w3.org/2000/svg",h):document.createElement(h,p.is&&p),r=null,u=!1}if(h===null)m===p||u&&e.data===p||(e.data=p);else{if(r=r&&Ln.call(e.childNodes),d=(m=s.props||Cn).dangerouslySetInnerHTML,l=p.dangerouslySetInnerHTML,!u){if(r!=null)for(m={},C=0;C<e.attributes.length;C++)m[e.attributes[C].name]=e.attributes[C].value;(l||d)&&(l&&(d&&l.__html==d.__html||l.__html===e.innerHTML)||(e.innerHTML=l&&l.__html||""))}if((function(f,v,$,_,M){var j;for(j in $)j==="children"||j==="key"||j in v||gn(f,j,null,$[j],_);for(j in v)M&&typeof v[j]!="function"||j==="children"||j==="key"||j==="value"||j==="checked"||$[j]===v[j]||gn(f,j,v[j],$[j],_)})(e,p,m,a,u),l)t.__k=[];else if(C=t.props.children,lr(e,Array.isArray(C)?C:[C],t,s,n,a&&h!=="foreignObject",r,o,r?r[0]:s.__k&&wt(s,0),u),r!=null)for(C=r.length;C--;)r[C]!=null&&ar(r[C]);u||("value"in p&&(C=p.value)!==void 0&&(C!==e.value||h==="progress"&&!C)&&gn(e,"value",C,m.value,!1),"checked"in p&&(C=p.checked)!==void 0&&C!==e.checked&&gn(e,"checked",C,m.checked,!1))}return e}function pr(e,t,s){try{typeof e=="function"?e(t):e.current=t}catch(n){Q.__e(n,s)}}function mr(e,t,s){var n,a;if(Q.unmount&&Q.unmount(e),(n=e.ref)&&(n.current&&n.current!==e.__e||pr(n,null,t)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(r){Q.__e(r,t)}n.base=n.__P=null}if(n=e.__k)for(a=0;a<n.length;a++)n[a]&&mr(n[a],t,typeof e.type!="function");s||e.__e==null||ar(e.__e),e.__e=e.__d=void 0}function ji(e,t,s){return this.constructor(e,s)}function fr(e,t,s){var n,a,r;Q.__&&Q.__(e,t),a=(n=typeof s=="function")?null:s&&s.__k||t.__k,r=[],rs(t,e=(!n&&s||t).__k=ir(In,null,[e]),a||Cn,Cn,t.ownerSVGElement!==void 0,!n&&s?[s]:a?null:t.firstChild?Ln.call(t.childNodes):null,r,!n&&s?s:a?a.__e:t.firstChild,n),dr(r,e)}function as(e,t){Q.__h&&Q.__h(Ne,e,Sn||t),Sn=0;var s=Ne.__H||(Ne.__H={__:[],__h:[]});return e>=s.__.length&&s.__.push({}),s.__[e]}function b(e){return Sn=1,Si(vr,e)}function Si(e,t,s){var n=as(Mn++,2);return n.t=e,n.__c||(n.__=[s?s(t):vr(void 0,t),function(a){var r=n.t(n.__[0],a);n.__[0]!==r&&(n.__=[r,n.__[1]],n.__c.setState({}))}],n.__c=Ne),n.__}function ee(e,t){var s=as(Mn++,3);!Q.__s&&$r(s.__H,t)&&(s.__=e,s.__H=t,Ne.__H.__h.push(s))}function tt(e){return Sn=5,Li(function(){return{current:e}},[])}function Li(e,t){var s=as(Mn++,7);return $r(s.__H,t)&&(s.__=e(),s.__H=t,s.__h=e),s.__}function Ii(){ns.forEach(function(e){if(e.__P)try{e.__H.__h.forEach(yn),e.__H.__h.forEach(ss),e.__H.__h=[]}catch(t){e.__H.__h=[],Q.__e(t,e.__v)}}),ns=[]}function yn(e){var t=Ne;typeof e.__c=="function"&&e.__c(),Ne=t}function ss(e){var t=Ne;e.__c=e.__(),Ne=t}function $r(e,t){return!e||e.length!==t.length||t.some(function(s,n){return s!==e[n]})}function vr(e,t){return typeof t=="function"?t(e):t}var Ln,Q,nr,nn,sr,Us,xi,Cn,rr,yi,Mn,Ne,Ws,Sn,ns,Ys,Qs,Xs,Zs,Ks,er,hr,tr,i,ue=ae(()=>{Cn={},rr=[],yi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;Ln=rr.slice,Q={__e:function(e,t){for(var s,n,a;t=t.__;)if((s=t.__c)&&!s.__)try{if((n=s.constructor)&&n.getDerivedStateFromError!=null&&(s.setState(n.getDerivedStateFromError(e)),a=s.__d),s.componentDidCatch!=null&&(s.componentDidCatch(e),a=s.__d),a)return s.__E=s}catch(r){e=r}throw e}},nr=0,xn.prototype.setState=function(e,t){var s;s=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=it({},this.state),typeof e=="function"&&(e=e(it({},s),this.props)),e&&it(s,e),e!=null&&this.__v&&(t&&this.__h.push(t),Js(this))},xn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Js(this))},xn.prototype.render=In,nn=[],sr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,jn.__r=0,xi=0;Sn=0,ns=[],Ys=Q.__b,Qs=Q.__r,Xs=Q.diffed,Zs=Q.__c,Ks=Q.unmount;Q.__b=function(e){Ne=null,Ys&&Ys(e)},Q.__r=function(e){Qs&&Qs(e),Mn=0;var t=(Ne=e.__c).__H;t&&(t.__h.forEach(yn),t.__h.forEach(ss),t.__h=[])},Q.diffed=function(e){Xs&&Xs(e);var t=e.__c;t&&t.__H&&t.__H.__h.length&&(ns.push(t)!==1&&Ws===Q.requestAnimationFrame||((Ws=Q.requestAnimationFrame)||function(s){var n,a=function(){clearTimeout(r),er&&cancelAnimationFrame(n),setTimeout(s)},r=setTimeout(a,100);er&&(n=requestAnimationFrame(a))})(Ii)),Ne=void 0},Q.__c=function(e,t){t.some(function(s){try{s.__h.forEach(yn),s.__h=s.__h.filter(function(n){return!n.__||ss(n)})}catch(n){t.some(function(a){a.__h&&(a.__h=[])}),t=[],Q.__e(n,s.__v)}}),Zs&&Zs(e,t)},Q.unmount=function(e){Ks&&Ks(e);var t=e.__c;if(t&&t.__H)try{t.__H.__.forEach(yn)}catch(s){Q.__e(s,t.__v)}};er=typeof requestAnimationFrame=="function";hr=function(e,t,s,n){var a;t[0]=0;for(var r=1;r<t.length;r++){var o=t[r++],u=t[r]?(t[0]|=o?1:2,s[t[r++]]):t[++r];o===3?n[0]=u:o===4?n[1]=Object.assign(n[1]||{},u):o===5?(n[1]=n[1]||{})[t[++r]]=u:o===6?n[1][t[++r]]+=u+"":o?(a=e.apply(u,hr(e,u,s,["",null])),n.push(a),u[0]?t[0]|=2:(t[r-2]=0,t[r]=a)):n.push(u)}return n},tr=new Map,i=function(e){var t=tr.get(this);return t||(t=new Map,tr.set(this,t)),(t=hr(this,t.get(e)||(t.set(e,t=(function(s){for(var n,a,r=1,o="",u="",c=[0],d=function(p){r===1&&(p||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,p,o):r===3&&(p||o)?(c.push(3,p,o),r=2):r===2&&o==="..."&&p?c.push(4,p,0):r===2&&o&&!p?c.push(5,0,!0,o):r>=5&&((o||!p&&r===5)&&(c.push(r,0,o,a),r=6),p&&(c.push(r,p,0,a),r=6)),o=""},l=0;l<s.length;l++){l&&(r===1&&d(),d(l));for(var m=0;m<s[l].length;m++)n=s[l][m],r===1?n==="<"?(d(),c=[c],r=3):o+=n:r===4?o==="--"&&n===">"?(r=1,o=""):o=n+o[0]:u?n===u?u="":o+=n:n==='"'||n==="'"?u=n:n===">"?(d(),r=1):r&&(n==="="?(r=5,a=o,o=""):n==="/"&&(r<5||s[l][m+1]===">")?(d(),r===3&&(c=c[0]),r=c,(c=c[0]).push(2,0,r),r=0):n===" "||n==="	"||n===`
`||n==="\r"?(d(),r=2):o+=n),r===3&&o==="!--"&&(r=4,c=c[0])}return d(),c})(e)),t),arguments,[])).length>1?t:t[0]}.bind(ir)});function us(e,t,{saufRdv:s,saufDemande:n}={}){let a=e.rdv.filter(u=>u.date===t&&Ye(u)&&u.id!==s),r=e.demandes.filter(u=>u.date===t&&u.statut==="nouvelle"&&u.id!==n),o=(e.blocs||[]).filter(u=>u.date===t);return[...a,...r,...o]}function Ce(e,t,s,n,a={}){let r=dt(e,t);if(!r.length)return"Le cabinet est fermé ce jour-là.";if(!r.some(([c,d])=>s>=c&&s+n<=d))return"En dehors des heures d’ouverture.";if(e.reglages.fermetures.includes(t))return"Jour de fermeture du cabinet.";let o=e.reglages.pause,u=us(e,t,a).find(c=>s<Se(c)+o&&s+n+o>c.t);return u?u.titre?`Temps réservé à ${z(u.t)} : ${u.titre.toLowerCase()}.`:s<Se(u)&&s+n>u.t?`Chevauche un rendez-vous à ${z(u.t)}.`:`Moins de ${o} min de pause avec le rendez-vous de ${z(u.t)}.`:null}function an(e,t,s,{pas:n=30,futur:a=!0,...r}={}){let o=[];for(let[u,c]of dt(e,t))for(let d=u;d+s<=c;d+=n)a&&St(t,d)<2||Ce(e,t,d,s,r)||o.push(d);return o}function we(e,t){let s=e.rdv.filter(c=>c.date===t&&Ye(c)).sort((c,d)=>c.t-d.t),n=s.reduce((c,d)=>c+d.dur,0),a=dt(e,t).reduce((c,[d,l])=>c+(l-d),0),r=[],o=s.length?1:0,u=o;for(let c=1;c<s.length;c++){let d=s[c].t-Se(s[c-1]);d<=e.reglages.pause+10?o++:o=1,u=Math.max(u,o),d>=30&&r.push([Se(s[c-1]),s[c].t])}return{liste:s,minutes:n,capacite:a,taux:a?n/a:0,serieMax:u,pauses:r}}function Lt(e,t,s,{depuis:n=A(),jours:a=21,n:r=6,saufRdv:o}={}){let u=[];for(let d=0;d<a;d++){let l=D(n,d),m=we(e,l);for(let p of an(e,l,s,{saufRdv:o})){let h=0,C=[];t.jours?.includes(ot(l))&&(h+=4,C.push("jour souhaité")),t.moment===ls(p)&&(h+=3,C.push("bon moment")),h+=(1-m.taux)*2,m.taux<.35&&C.push("journée légère");let f=m.liste.filter(v=>Math.abs(Se(v)-p)<=20||Math.abs(p+s-v.t)<=20).length;f>=2||f&&m.serieMax>=2?h-=2.5:f||(h+=.5,C.push("garde les pauses")),h-=d*.12,u.push({date:l,t:p,score:h,raisons:C})}}u.sort((d,l)=>l.score-d.score);let c=[];for(let d of u){let l=c.filter(m=>m.date===d.date);if(!(l.length>=2||l.some(m=>Math.abs(m.t-d.t)<60))&&(c.push(d),c.length===r))break}return c}function xr(e){let t=e%19,s=Math.floor(e/100),n=e%100,a=(19*t+s-Math.floor(s/4)-Math.floor((s-Math.floor((s+8)/25)+1)/3)+15)%30,r=(32+2*(s%4)+2*Math.floor(n/4)-a-n%4)%7,o=Math.floor((t+11*a+22*r)/451),u=`${e}-${We(Math.floor((a+r-7*o+114)/31))}-${We((a+r-7*o+114)%31+1)}`;return[...["01-01","05-01","05-08","07-14","08-15","11-01","11-11","12-25"].map(c=>`${e}-${c}`),D(u,1),D(u,39),D(u,50)]}var We,An,ie,A,D,ot,Nt,lt,Ot,Vt,B,Z,he,_e,Ct,V,de,z,ut,jt,fe,Ei,O,ls,ct,ze,ye,Se,rn,St,be,Ye,kn,dt,qn,J,De,Ae,Fe,oe,pt,mt,nt,yr,Pn,je,pe=ae(()=>{We=e=>String(e).padStart(2,"0"),An=e=>`${e.getFullYear()}-${We(e.getMonth()+1)}-${We(e.getDate())}`,ie=e=>{let[t,s,n]=e.split("-").map(Number);return new Date(t,s-1,n,12)},A=()=>An(new Date),D=(e,t)=>{let s=ie(e);return s.setDate(s.getDate()+t),An(s)},ot=e=>ie(e).getDay(),Nt=e=>D(e,-((ot(e)+6)%7)),lt=()=>{let e=new Date;return e.getHours()*60+e.getMinutes()},Ot=e=>new Intl.DateTimeFormat("fr-FR",e),Vt={long:Ot({weekday:"long",day:"numeric",month:"long"}),moyen:Ot({weekday:"short",day:"numeric",month:"short"}),court:Ot({day:"numeric",month:"short"}),complet:Ot({day:"numeric",month:"long",year:"numeric"}),jour:Ot({weekday:"short"}),mois:Ot({month:"long",year:"numeric"})},B=e=>Vt.long.format(ie(e)),Z=e=>Vt.moyen.format(ie(e)),he=e=>Vt.court.format(ie(e)),_e=e=>Vt.complet.format(ie(e)),Ct=e=>Vt.jour.format(ie(e)),V=e=>e.charAt(0).toUpperCase()+e.slice(1),de=e=>{let t=A();return e===t?"aujourd’hui":e===D(t,1)?"demain":e===D(t,-1)?"hier":Z(e)},z=e=>`${Math.floor(e/60)} h${e%60?" "+We(e%60):""}`,ut=e=>`${We(Math.floor(e/60))}:${We(e%60)}`,jt=e=>{let[t,s]=String(e).split(":").map(Number);return t*60+(s||0)},fe=e=>e>=60?`${Math.floor(e/60)} h${e%60?" "+We(e%60):""}`:`${e} min`,Ei=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}),O=e=>Ei.format(e/100),ls=e=>e<720?"matin":e<1020?"apres-midi":"soir",ct={matin:"Matin","apres-midi":"Après-midi",soir:"Fin de journée"},ze={1:"lundi",2:"mardi",3:"mercredi",4:"jeudi",5:"vendredi",6:"samedi"},ye={cabinet:"Au cabinet",distance:"À distance"},Se=e=>e.t+e.dur,rn=(e,t)=>{let s=ie(e);return s.setHours(Math.floor(t/60),t%60,0,0),s},St=(e,t)=>(rn(e,t)-Date.now())/36e5,be=e=>rn(e.date,Se(e))<Date.now(),Ye=e=>e.statut!=="annule"&&e.statut!=="annule_tardif",kn=(e,t)=>t.statut==="prevu"&&St(t.date,t.t)>=e.reglages.delaiAnnulation,dt=(e,t)=>e.reglages.horaires[ot(t)]||[];qn=e=>{let t=o=>o.reduce((u,c)=>u+c.montant,0),s=A().slice(0,7),n=e.filter(o=>o.statut==="a_regler"),a=e.flatMap(o=>o.statut==="reglee"?[...o.paiements||[],{date:o.regleLe,montant:o.montant-t(o.paiements||[])}]:o.statut==="a_regler"?o.paiements||[]:[]),r=n.filter(o=>o.date<D(A(),-15));return{encaisseMois:t(a.filter(o=>o.date?.startsWith(s))),factureMois:t(e.filter(o=>o.statut!=="annulee"&&o.date.startsWith(s))),attente:n.reduce((o,u)=>o+oe(u),0),retard:r.reduce((o,u)=>o+oe(u),0),nbAttente:n.length,nbRetard:r.length}},J=e=>`${e.prenom} ${e.nom}`,De=e=>`${e.prenom[0]}${e.nom[0]}`.toUpperCase(),Ae=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Fe=e=>e.statut==="reglee"?e.montant:(e.paiements||[]).reduce((t,s)=>t+s.montant,0),oe=e=>e.statut==="a_regler"?e.montant-Fe(e):0,pt=e=>e.statut==="a_regler"&&e.date<D(A(),-15),mt=e=>e.flatMap(t=>{let s=(t.paiements||[]).map(n=>({...n,f:t}));return t.statut==="reglee"&&s.push({date:t.regleLe,montant:t.montant-s.reduce((n,a)=>n+a.montant,0),moyen:t.moyen,f:t}),t.statut==="annulee"?[]:s});nt=e=>Vt.mois.format(ie(e+"-01")),yr=e=>new Intl.DateTimeFormat("fr-FR",{month:"short"}).format(ie(e+"-01")),Pn=e=>{let t=A();return+t.slice(0,4)-+e.slice(0,4)-(t.slice(5)<e.slice(5)?1:0)},je=e=>Math.round((ie(A())-ie(e))/864e5)});var cs,ds,Cr,jr,Sr,Lr=ae(()=>{cs=[{age:34,metier:"Cheffe de projet",intensite:2,rue:"14, rue Daviel",medecin:"Dr Paul Aubert",proche:["Lise Roux, sa sœur","01 99 00 71 12"],motif:"Arrivée après une période de nuits hachées et de soirées à ressasser le travail. Souhaite retrouver le sommeil et oser poser des limites dans son équipe.",objectifs:[["Retrouver des nuits continues","Au moins cinq nuits correctes par semaine.","en_cours",[1,2,2,3,3,4]],["Oser dire non au travail","Refuser une demande par semaine sans m’excuser trois fois.","en_cours",[1,1,2,3,3]],["Couper après 20 h","Laisser le téléphone professionnel dans l’entrée.","atteint",[2,3,4,5]]],notes:[["Sommeil et nouveau projet","Réveils à 4 h revenus depuis le lancement. A pu repérer le lien avec la réunion du lundi. Respiration 4-6 reprise ensemble, bien accueillie.","Journal du sommeil sur deux semaines."],["La difficulté à dire non","Scène d’une demande tardive rejouée. Peur de décevoir très présente, formulation courte essayée à voix haute.","Choisir une situation peu risquée pour l’essayer."],["Répartition de la charge","Liste de ce qui lui revient vraiment et de ce qu’elle porte par habitude. Surprise par la longueur de la seconde colonne.","Parler d’un point avec sa responsable."],["Ce qui ressource","Évoque la marche du midi et les soirées avec des amis, abandonnées depuis le printemps.","Réinscrire une marche, mardi et jeudi."]]},{age:41,metier:"Responsable logistique",intensite:1,rue:"3, rue Vergniaud",medecin:"Dre Anne Sorel",proche:["Claire Lemaire, sa compagne","01 99 00 71 25"],motif:"Changement de poste vécu comme un déclassement, perte de confiance en réunion. Le suivi approche de sa fin : séances espacées.",objectifs:[["Reprendre la parole en réunion","Intervenir au moins une fois sans préparer chaque mot.","atteint",[1,2,3,3,4,5]],["Cesser de me comparer à l’ancien poste","Nommer chaque semaine une réussite actuelle.","atteint",[2,2,3,4,4]],["Préparer l’après-suivi","Savoir quoi faire si le doute revient.","en_cours",[3,4]]],notes:[["Préparer la fin du suivi","Se sent « de nouveau chez lui » au travail. Inquiétude modérée à l’idée d’arrêter. Construit sa liste de signaux d’alerte.","Séance de bilan à la prochaine rencontre."],["Une présentation réussie","A tenu la réunion trimestrielle. Reconnaît sa part dans le résultat sans la minimiser.","Espacer à trois semaines."],["Le regard des autres","Travail sur les pensées « ils voient que je ne sais pas ». Recherche de preuves pour et contre.","Noter les retours reçus."]]},{age:22,metier:"Étudiante en pharmacie",intensite:2,rue:"27, avenue de Choisy",medecin:"Dr Louis Garnier",proche:["Marie Delaunay, sa mère","01 99 00 71 38"],motif:"Trous de mémoire et nausées avant les examens. Partiels de janvier en ligne de mire.",objectifs:[["Arriver aux partiels sans veiller","Sept heures de sommeil la veille des épreuves.","en_cours",[2,2,3]],["Reconnaître la montée d’angoisse","La nommer avant qu’elle ne bloque.","en_cours",[1,2,3,3]]],notes:[["Plan de révisions","Découpage en blocs avec vraies pauses. Difficulté à accepter de ne pas tout revoir.","Essayer le plan une semaine."],["Le corps avant l’épreuve","Repère les premiers signes : mâchoire, souffle court. Exercice de la vague présenté.","S’exercer au calme deux fois."],["L’exigence de la famille","Parle de sa sœur aînée, « qui réussit tout ». Émotion, puis recul.","Revenir sur la comparaison."]]},{age:57,metier:"Ébéniste",intensite:3,rue:"8, rue des Peupliers",medecin:"Dre Anne Sorel",proche:["Nils Teissier, son fils","01 99 00 71 41"],motif:"Perte de sa femme l’an dernier. Atelier rouvert à mi-temps, soirées difficiles.",objectifs:[["Traverser la date anniversaire accompagné","Décider avec qui et comment la passer.","en_cours",[1,2,2]],["Retrouver le goût de l’atelier","Reprendre une pièce pour lui, sans commande.","en_cours",[1,1,2,3,3]]],notes:[["L’approche de l’anniversaire","Envisage de réunir ses fils. Hésite à leur dire qu’il redoute le jour. Beaucoup d’émotion, a pu rester avec.","Prévoir un temps dédié et un appel possible."],["La table inachevée","A rouvert l’atelier un dimanche. Parle d’elle au présent puis se reprend.","Laisser venir, sans presser."],["Les soirées","Repas pris debout, télévision tard. Accepte l’invitation d’un voisin.","Demander des nouvelles de cette soirée."]]},{age:38,metier:"Infirmière libérale",intensite:2,rue:"51, rue de Tolbiac",medecin:"Dr Paul Aubert",proche:["Yasmine Benali, sa sœur","01 99 00 71 54"],motif:"Épuisement après deux années sans vraie coupure. Cherche à retrouver de l’élan.",objectifs:[["Deux demi-journées à moi par semaine","Sans tournée ni courses.","en_cours",[1,2,2,3,4]],["Retourner à la piscine","Une séance hebdomadaire.","atteint",[1,3,4]]],notes:[["Reprise des activités choisies","Piscine deux fois. Culpabilité de « prendre du temps » moins forte. Week-ends encore occupés par les autres.","Surveiller le samedi."],["La tournée","Cartographie des patients qui débordent. Idée d’une remplaçante le mercredi.","Se renseigner avant la fin du mois."],["Fatigue","Pleurs en voiture entre deux visites. Orientation vers son médecin discutée et acceptée.","Retour de la consultation médicale."]]},{age:29,metier:"Développeur",intensite:2,rue:"6, rue Baudoin",medecin:"Dre Inès Morin",proche:["Théo Caron, son frère","01 99 00 71 67"],motif:"Pensées qui tournent le soir, endormissement long, beaucoup d’écran.",objectifs:[["Un sas entre travail et soirée","Vingt minutes dehors avant le dîner.","en_cours",[1,2,3]],["Poser les pensées sur papier","Cinq lignes avant de se coucher.","en_cours",[2,3,3]]],notes:[["Le sas du soir","Deux sorties dans la semaine, endormissement plus rapide ces jours-là. Reste le dimanche soir.","Tenter la marche le dimanche."],["Ruminations","Distingue réfléchir et tourner en rond. La question « puis-je agir maintenant ? » l’aide.","Exercice « ce qui dépend de moi »."],["Télétravail","Bureau dans la chambre. Envisage de déplacer l’écran.","Faire le point."]]},{age:45,metier:"Professeure des écoles",intensite:2,rue:"19, rue Bobillot",medecin:"Dr Louis Garnier",proche:["Hervé Marchetti, son mari","01 99 00 71 80"],motif:"Tensions avec sa mère et sa sœur autour de l’aide à apporter à son père.",objectifs:[["Dire ma limite à la famille","Un week-end sur trois, pas plus.","en_cours",[2,2,3,3]],["Parler à ma sœur sans colère","Une conversation à deux, préparée.","en_cours",[1,2]]],notes:[["La place de l’aînée","Se vit comme « celle qui doit ». Retrace l’origine de ce rôle. La fratrie reste un terrain sensible.","Reprendre quand elle le souhaitera."],["Organiser l’aide","Liste des relais possibles : voisine, aide à domicile.","Appeler la mairie."],["Après la réunion de famille","A tenu sa position une fois, puis cédé. Note ce qui l’a fait céder.","Préparer une phrase d’appui."]]},{age:31,metier:"Graphiste",intensite:3,rue:"2, rue Jeanne-d’Arc",medecin:"Dre Inès Morin",proche:["Julie Aubry, sa conjointe","01 99 00 71 93"],motif:"Attaques de panique dans le métro depuis le printemps, trajets évités, vélo par tous les temps.",objectifs:[["Reprendre la ligne 6 seul","Trois stations, puis le trajet complet.","en_cours",[1,1,2,3,4]],["Laisser passer la montée","Rester sans descendre au premier signe.","en_cours",[1,2,3]]],notes:[["Deux stations seul","Exposition tenue à deux reprises. Fierté visible. Un arrêt entre deux gares reste redouté.","Trois stations à heure creuse."],["Carnet des trajets","La crainte prévue est de 8 sur 10, le vécu de 5. L’écart l’a frappé.","Continuer le carnet."],["Comprendre la panique","Schéma du cercle entre sensation et interprétation. Soulagement : « je ne deviens pas fou ».","Première station accompagné."]]},{age:33,metier:"Avocate",intensite:2,rue:"11, rue Croulebarbe",medecin:"Dr Paul Aubert",proche:["Malik Ferrand, son compagnon","01 99 00 72 06"],motif:"Premier enfant né il y a quatre mois. Sentiment de ne plus se reconnaître, reprise du travail en vue.",objectifs:[["Demander de l’aide clairement","Une demande précise par jour à mon entourage.","en_cours",[2,2]],["Préparer la reprise","Savoir ce que je veux garder de ce temps.","propose",[]]],notes:[["Devenir mère","Parle d’une fatigue et d’une joie mêlées, puis d’une honte à le dire. Pas d’idées noires à ce jour, question posée. 3114 et médecin rappelés.","Revoir le sommeil et l’entourage."],["Première rencontre","Cadre présenté. Attente principale : « un endroit où ne pas faire bonne figure ».","Envoyer la fiche sur les premiers mois."]]},{age:64,metier:"Retraité, ancien cadre bancaire",intensite:1,rue:"40, boulevard Saint-Marcel",medecin:"Dre Anne Sorel",proche:["Odile Girardin, son épouse","01 99 00 72 19"],motif:"Retraite depuis le printemps, journées sans forme, irritabilité à la maison.",objectifs:[["Donner un rythme à la semaine","Deux engagements réguliers à l’extérieur.","en_cours",[2,3,4]],["Retrouver une place à deux","Une activité choisie ensemble.","en_cours",[2,2,3]]],notes:[["Un premier engagement","Bénévolat à la bibliothèque du quartier commencé. Raconte avec vivacité.","Voir ce que cela change à la maison."],["Ce que le travail donnait","Identifie : être utile, être attendu. Cherche où retrouver l’un et l’autre.","Liste d’envies anciennes."]]},{age:27,metier:"Libraire",intensite:2,rue:"5, rue des Cinq-Diamants",medecin:"Dr Louis Garnier",proche:["Ana Vasquez, sa mère","01 99 00 72 32"],motif:"Doute permanent sur sa valeur, difficulté à recevoir un compliment.",objectifs:[["Accueillir un compliment","Répondre merci, sans corriger.","atteint",[1,2,4,4]],["Montrer mon travail d’écriture","Faire lire un texte à une personne choisie.","en_cours",[1,1,2]]],notes:[["Le carnet","A apporté une page. N’a pas voulu la lire, a accepté de la décrire.","Ne pas insister."],["La voix critique","Lui donne un ton et un âge. La distance fait rire, puis réfléchir.","Repérer quand elle parle."]]},{age:36,metier:"Chef de rang",intensite:2,rue:"33, rue du Château-des-Rentiers",medecin:"Dre Inès Morin",proche:["Sam Morel, son frère","01 99 00 72 45"],motif:"Conflit répété avec un responsable, emportements regrettés ensuite.",objectifs:[["Sortir avant d’exploser","Repérer le signal et prendre trois minutes.","en_cours",[2,3,3,4]]],notes:[["Un soir de tension","A quitté la salle au bon moment. Honte moindre. Reste la conversation à froid.","Préparer l’entretien."],["Le signal","Chaleur dans la nuque, débit accéléré. Deux sorties possibles choisies.","Essayer au service du samedi."]]},{age:40,metier:"Pharmacienne et architecte",intensite:3,rue:"7, rue Wurtz",medecin:"Dr Paul Aubert",proche:["Nora Perrin, sœur de Chloé","01 99 00 72 58"],motif:"Couple : conversations qui tournent à la dispute depuis les travaux et la naissance du second enfant.",objectifs:[["Parler sans s’interrompre","Deux minutes chacun, une fois par semaine.","en_cours",[1,2,2,3]],["Retrouver un temps à deux","Une soirée par quinzaine.","en_cours",[1,1,2]]],notes:[["La règle des deux minutes","Tenue une fois à la maison. Rémi reformule mieux, Chloé se sent entendue. Argent encore évité.","Conserver la règle."],["La charge à la maison","Chacun liste ce que l’autre ne voit pas. Moment d’émotion partagée.","Répartition à essayer quinze jours."]]},{age:14,metier:"Collégien, en troisième",intensite:3,rue:"18, rue Dunois",medecin:"Dre Anne Sorel",proche:["Leïla Haddad, sa mère","01 99 00 72 61"],motif:"Baisse des résultats et maux de ventre les jours de cours. Venu avec l’accord de ses deux parents.",objectifs:[["Retourner au collège sans mal au ventre","Trois jours sur quatre.","en_cours",[1,2,3]],["Parler à un adulte du collège","Choisir qui, et quand.","atteint",[1,3,5]]],notes:[["L’infirmière du collège","A osé lui parler. Décrit un groupe qui se moque au réfectoire. Accord de Yanis pour en informer les parents.","Entretien avec les parents, vérifier la réponse du collège."],["Se sentir en sécurité","Dessine le plan du collège, zones calmes et zones évitées.","Revoir dans quinze jours."]]},{age:39,metier:"Directrice de crèche",intensite:2,rue:"24, rue de la Butte-aux-Cailles",medecin:"Dr Louis Garnier",proche:["Eric Lenoir, son mari","01 99 00 72 74"],motif:"Tout porter, partout. Migraines de fin de semaine.",objectifs:[["Déléguer une chose par semaine","Et ne pas la reprendre.","en_cours",[1,2,3,3]]],notes:[["Déléguer","Planning confié à son adjointe. A résisté à l’envie de corriger.","Choisir la tâche suivante."],["Les migraines","Lien repéré avec les vendredis surchargés. Suivi médical confirmé.","Alléger le vendredi."]]},{age:48,metier:"Chauffeur de bus",intensite:2,rue:"62, avenue d’Ivry",medecin:"Dre Inès Morin",proche:["Élise Prieur, sa fille","01 99 00 72 87"],motif:"Insomnie liée aux horaires décalés.",objectifs:[["Un rituel stable malgré les services","Le même quart d’heure avant de dormir.","en_cours",[2,2,3]]],notes:[["Horaires du matin","Lever à 4 h trois jours. Sieste courte essayée, utile.","Voir avec le médecin du travail."],["Le rituel","Choisit douche, lecture, lumière basse.","Journal du sommeil."]]},{age:26,metier:"Aide à domicile",intensite:2,rue:"15, rue Gérard",medecin:"Dr Paul Aubert",proche:["Lucie Sauvage, sa sœur","01 99 00 73 00"],motif:"Ne conduit plus depuis un accident sans gravité ; son travail l’exigera bientôt.",objectifs:[["Conduire jusqu’au premier domicile","Accompagnée, puis seule.","en_cours",[1,2,3,3]]],notes:[["Parking puis rue calme","Vingt minutes au volant avec sa sœur. Tremblements au démarrage seulement.","Un rond-point la semaine prochaine."]]},{age:30,metier:"Commercial",intensite:1,rue:"4, rue Richemont",medecin:"Dre Anne Sorel",proche:["Paul Fabre, son père","01 99 00 73 13"],motif:"Appréhension à l’oral. Suivi mis en pause pendant un déplacement professionnel.",objectifs:[["Présenter sans lire mes notes","Dix minutes devant l’équipe.","en_pause",[2,3]]],notes:[["Avant la pause","Bonne progression sur les présentations courtes. Reprise envisagée au retour.","Reprendre contact au printemps."]]},{age:43,metier:"Traductrice",intensite:3,rue:"29, rue de la Glacière",medecin:"Dr Louis Garnier",proche:["Camille Chevalier, sa cousine","01 99 00 73 26"],motif:"Séparation en cours, garde alternée à organiser.",objectifs:[["Tenir des échanges factuels avec l’autre parent","Par écrit, sur les enfants seulement.","en_cours",[1,2,3]],["Ne pas rester seule les semaines sans les enfants","Un rendez-vous amical prévu à l’avance.","en_cours",[2,2]]],notes:[["Première semaine sans eux","Silence de l’appartement très dur. A appelé une amie. Pas d’idées noires, question posée.","Préparer la prochaine semaine."],["Les messages du soir","Règle choisie : ne pas répondre après 21 h.","Faire le point."]]},{age:37,metier:"Ingénieur",intensite:2,rue:"10, rue Barrault",medecin:"Dre Inès Morin",proche:["Leïla Selmi, sa compagne","01 99 00 73 39"],motif:"Concilier un poste à responsabilités et deux jeunes enfants.",objectifs:[["Être présent au dîner trois soirs","Ordinateur fermé.","en_cours",[1,2,3,4]]],notes:[["Les soirs tenus","Trois dîners sur cinq. Réunion du jeudi à renégocier.","En parler à son directeur."]]},{age:52,metier:"Comptable",intensite:3,rue:"21, rue du Dessous-des-Berges",medecin:"Dr Paul Aubert",proche:["Marion Lemoine, sa fille","01 99 00 73 52"],motif:"Perte d’envie depuis plusieurs mois. Suivi mené en lien avec son médecin traitant et une psychiatre.",objectifs:[["Une sortie par jour","Même courte.","en_cours",[1,1,2,2,3]]],notes:[["Un peu plus de prise","Sorties quatre jours sur sept. Suivi psychiatrique en place, rendez-vous honoré. Sécurité abordée, pas d’idées noires cette semaine.","Courrier de liaison avec son accord."],["Activation douce","Choisit trois activités très simples.","Cocher ensemble."]]},{age:35,metier:"Grutier",intensite:2,rue:"9, rue Watt",medecin:"Dre Anne Sorel",proche:["Nadège Rousseau, sa compagne","01 99 00 73 65"],motif:"Colères brèves mais fortes à la maison, qu’il regrette et veut comprendre.",objectifs:[["Prendre du recul avant de répondre","Sortir cinq minutes et le dire.","en_cours",[2,3,3]]],notes:[["Un samedi difficile","A prévenu avant de sortir : progrès. Fatigue repérée comme facteur.","Protéger le sommeil du vendredi."]]},{age:76,metier:"Retraitée, ancienne institutrice",intensite:2,rue:"17, rue de la Santé",medecin:"Dr Louis Garnier",proche:["Anne Dubreuil, sa fille","01 99 00 73 78"],motif:"Solitude depuis le veuvage, peur de sortir en hiver.",objectifs:[["Rejoindre un groupe du quartier","La chorale ou l’atelier mémoire.","atteint",[1,2,4,5]]],notes:[["La chorale","Deux répétitions. Une voisine passe la prendre.","Espacer les séances si cela tient."]]}],ds=[["Sarah","Colin",28,"Kinésithérapeute",-56,-40,1,660,"Anxiété à la prise de poste.","Objectifs atteints. Fin décidée ensemble après une séance de bilan."],["Olivier","Bertin",50,"Artisan boulanger",-54,-34,1,900,"Épuisement et sommeil.","Rythme réaménagé, apprenti recruté. Peut reprendre contact."],["Mélanie","Roussel",33,"Chargée de communication",-50,-28,2,660,"Rupture amoureuse.","Se sent prête à continuer seule."],["David","Nguyen",42,"Consultant",-44,-22,2,900,"Surcharge au travail.","Changement d’entreprise. Déménagement à Lyon, orienté sur place."],["Pauline","Girard",24,"Interne",-40,-18,3,840,"Gardes et angoisse.","Stage terminé, stratégies en place."],["Romain","Sagnier",39,"Cadre de santé",-36,-12,5,750,"Conflit d’équipe.","Médiation aboutie."],["Hélène","Vidal",61,"Gérante de commerce",-30,-10,6,540,"Transmission du commerce.","Décision prise et annoncée à la famille."],["Kevin","Da Silva",19,"Apprenti",-26,-8,6,660,"Examens et confiance.","Diplôme obtenu, arrêt à sa demande."]],Cr={p1:[["Exercices",[[34,600,"cabinet","Bonjour Camille, voici la fiche dont nous avons parlé : quatre temps à l’inspiration, six à l’expiration, cinq minutes le soir.",!0,["ressource","souffle"]],[34,1140,"patient","Merci, je vais essayer dès ce soir.",!0],[20,1265,"patient","J’ai tenu cinq soirs sur sept. Le plus dur est de penser à le faire avant de prendre le téléphone.",!0],[19,545,"cabinet","Cinq soirs, c’est beaucoup. Posez la fiche sur votre oreiller, on verra si cela suffit.",!0]]],["Organisation",[[3,1105,"patient","Bonjour, est-ce que la séance de la semaine prochaine peut se faire à distance ? Je serai chez mes parents.",!1]]],["Facturation",[[12,720,"patient","Ma mutuelle demande une attestation de paiement pour l’année. Puis-je l’obtenir ?",!0],[11,505,"cabinet","Oui, elle est disponible dans « Factures et documents », et se met à jour à chaque règlement.",!0]]],["Entre deux séances",[[8,1310,"patient","J’ai dit non à la réunion de 19 h. J’ai eu le ventre noué toute la soirée, mais je l’ai fait.",!0],[7,530,"cabinet","Bravo pour ce pas. Gardez en tête ce qui s’est passé ensuite, nous en parlerons.",!0,["ressource","non"]]]]],p2:[["Fin du suivi",[[9,700,"cabinet","Bonjour Hugo, voici le brouillon de votre bilan. Lisez-le à votre rythme, nous le complèterons ensemble.",!0,["document","bilan"]],[8,1180,"patient","Merci. Je me reconnais, surtout la partie sur la réunion trimestrielle.",!0]]],["Organisation",[[30,560,"patient","Toutes les trois semaines me convient très bien.",!0]]]],p9:[["Bienvenue",[[20,600,"cabinet","Bonjour Nadia, votre espace est ouvert. Le cadre de nos séances est à lire et signer quand vous le souhaitez.",!0,["document","cadre"]],[18,1290,"patient","Merci. Je lis ça pendant la sieste, si sieste il y a.",!0],[6,540,"cabinet","Voici aussi la lecture dont nous avons parlé. Rien d’obligatoire.",!1,["ressource","parent"]]]],["Organisation",[[4,815,"patient","Serait-il possible de venir avec ma fille si je n’ai pas de garde ?",!0],[3,560,"cabinet","Bien sûr. Sinon nous pouvons aussi faire la séance à distance.",!0]]]],p5:[["Facturation",[[5,720,"patient","Je règle en trois fois comme convenu, le premier virement est parti.",!0],[5,800,"cabinet","Bien reçu, merci Sofia.",!0]]]],p8:[["Entre deux séances",[[1,1210,"patient","J’ai fait deux stations seul ! Je voulais vous le dire.",!1]]]],p13:[["Organisation",[[4,660,"patient","Nous serons un peu justes mardi, pouvons-nous commencer à 18 h 15 ?",!0],[4,720,"cabinet","La séance commence à 18 h comme prévu ; nous ajusterons ensemble si besoin.",!0]]]],p14:[["Avec les parents",[[6,1125,"patient","C’est la maman de Yanis. Le collège nous a reçus hier, la CPE a été à l’écoute.",!0],[5,540,"cabinet","Merci pour ce retour. Nous en reparlerons avec Yanis, qui reste maître de ce qu’il souhaite partager.",!0]]]],p4:[["Organisation",[[15,600,"patient","Pourrions-nous prévoir une séance la semaine de l’anniversaire ?",!0],[14,505,"cabinet","Oui, je la garde pour vous.",!0]]]],p19:[["Entre deux séances",[[2,1345,"patient","Soirée compliquée après un message de mon ex. Pas d’urgence, mais j’aimerais en parler en premier la prochaine fois.",!1]]]],p21:[["Facturation",[[21,540,"patient","Je ne comprends pas la facture du jour où j’étais souffrant, pouvons-nous en discuter ?",!0],[20,800,"cabinet","Nous en parlons à la prochaine séance, la facture est en attente jusque-là.",!0]]]]},jr={p1:[["Nous avons relié les réveils de 4 h à la réunion du lundi. La respiration 4-6 reste votre appui du soir.","Noter l’heure des réveils pendant deux semaines."],["Nous avons rejoué la demande de 19 h et trouvé une phrase courte pour refuser.","L’essayer une fois, dans une situation peu risquée."],["Vous avez distingué ce qui vous revient de ce que vous portez par habitude.","Choisir un sujet à aborder avec votre responsable."],["Vous avez nommé deux ressources mises de côté : la marche et les amis.","Réinscrire une marche dans la semaine."]],p2:[["Vous avez dressé la liste de vos signaux d’alerte et de ce qui vous aide.","La relire avant la séance de bilan."],["La réunion trimestrielle s’est bien passée, et vous avez pu vous en attribuer le mérite.","Noter un retour positif par semaine."],["Nous avons examiné la pensée « ils voient que je ne sais pas ».","Chercher les faits pour et contre."]],p9:[["Vous avez pu dire la fatigue et la joie ensemble, sans avoir à choisir.","Une demande précise à votre entourage cette semaine."],["Nous avons posé le cadre : une séance tous les quinze jours pour commencer.","Lire et signer le cadre dans votre espace."]]},Sr={p1:["Nuit courte, réunion tendue.","Marche le midi, ça aide.","Appel tardif du bureau.","Bonne soirée avec des amis.","Fatiguée mais calme.","J’ai dit non à une réunion.","Appréhension pour la semaine.","Respiration avant de dormir.","Dimanche au parc.","Trop de messages après 20 h."],p2:["Réunion bien passée.","Journée tranquille.","Un retour positif de ma responsable.","Un peu de doute ce matin.","Course au bord de la Seine."],p9:["Deux réveils, mais une belle promenade.","Je me suis sentie seule cet après-midi.","Ma mère est passée, j’ai dormi.","Nuit hachée."]}});var on,qe,ps,ln,It,Qe,Ut,Xe,Ir,Mr,Er,Je=ae(()=>{on=[{id:"respiration",nom:"Respirer en cadence",duree:"3 à 5 min",quand:"Avant une réunion, au coucher",texte:"Suivez la forme : elle se gonfle à l’inspiration et se repose à l’expiration."},{id:"ancrage",nom:"Revenir ici, cinq sens",duree:"4 min",quand:"Quand les pensées s’emballent",texte:"Nommez ce que vous voyez, touchez, entendez, sentez et goûtez. Un sens à la fois."},{id:"soir",nom:"Poser la journée",duree:"8 min",quand:"Au lit, lumière éteinte",texte:"Un passage lent du corps, des pieds au front, pour quitter la journée."},{id:"tri",nom:"Ce qui dépend de moi",duree:"5 min",quand:"Quand tout semble urgent",texte:"Rangez vos préoccupations : ce sur quoi vous pouvez agir, ce que vous pouvez laisser."},{id:"detente",nom:"Serrer puis relâcher",duree:"6 min",quand:"Tension dans les épaules ou la mâchoire",texte:"Contractez un groupe de muscles quelques secondes, puis relâchez et sentez la différence."}],qe=e=>on.find(t=>t.id===e),ps=[{id:"calme",nom:"Apaisante",detail:"Inspirer 4, expirer 6",temps:[["Inspirez",4],["Expirez",6]]},{id:"coherence",nom:"Cohérence",detail:"Inspirer 5, expirer 5",temps:[["Inspirez",5],["Expirez",5]]},{id:"carree",nom:"Carrée",detail:"4 temps égaux avec deux pauses",temps:[["Inspirez",4],["Gardez",4],["Expirez",4],["Attendez",4]]}],ln=["Travail","Famille","Couple","Amis","Activité physique","Dehors","Écrans le soir","Santé","Études"],It=[{id:"souffle",titre:"La respiration 4-6, mode d’emploi",genre:"Fiche pratique",lecture:"3 min",texte:["Allonger l’expiration envoie au corps un signal de repos. Il ne s’agit pas de respirer fort, mais lentement.","Asseyez-vous les deux pieds au sol. Inspirez par le nez en comptant quatre, puis soufflez comme à travers une paille en comptant six.","Cinq minutes suffisent. Si la tête tourne, reprenez votre souffle ordinaire et recommencez plus doucement.","L’exercice marche mieux s’il a déjà été répété au calme : entraînez-vous avant d’en avoir besoin."]},{id:"sommeil",titre:"Préparer le terrain du sommeil",genre:"Fiche pratique",lecture:"4 min",texte:["Le sommeil ne se commande pas, il se laisse venir. On peut en revanche préparer le terrain.","Gardez la même heure de lever, même après une mauvaise nuit : c’est elle qui règle l’horloge.","Une heure avant de dormir, baissez les lumières et posez les messages du travail.","Si vous tournez depuis vingt minutes, levez-vous, faites une chose calme dans une autre pièce, puis revenez."]},{id:"non",titre:"Dire non sans se justifier longtemps",genre:"Lecture",lecture:"5 min",texte:["Refuser une demande n’est pas refuser la personne. Une phrase courte suffit souvent.","Trois temps : reconnaître la demande, donner votre réponse, proposer éventuellement autre chose.","« Je vois que c’est urgent. Je ne pourrai pas ce soir. Je peux regarder demain matin. »","La gêne qui suit est normale. Elle diminue avec la répétition, pas avec de meilleures excuses."]},{id:"vague",titre:"Laisser passer la vague",genre:"Fiche pratique",lecture:"3 min",texte:["Une montée d’angoisse a un début, un sommet et une fin, même quand elle semble interminable.","Plutôt que de lutter, décrivez ce qui se passe : « mon cœur bat vite, mes mains sont chaudes ».","Appuyez les pieds au sol, regardez un point fixe, soufflez longuement. Attendez que le sommet passe.","Ensuite seulement, demandez-vous ce qui l’a déclenchée. Notez-le pour la prochaine séance."]},{id:"deuil",titre:"Les jours qui reviennent",genre:"Lecture",lecture:"4 min",texte:["Anniversaires, fêtes, lieux : certaines dates ravivent la peine, parfois plus qu’on ne l’attendait.","Prévoir ces jours aide : avec qui les passer, ce que vous voulez faire ou ne pas faire.","Un geste choisi, une marche, une photo, un plat, peut donner une place à ce qui manque.","Il n’y a pas de calendrier juste pour aller mieux."]},{id:"couple",titre:"Parler chacun son tour",genre:"Exercice à deux",lecture:"3 min",texte:["Choisissez un moment sans écran, et un seul sujet.","L’un parle deux minutes de ce qu’il vit, sans reproche. L’autre reformule, sans répondre sur le fond.","On échange les rôles. La discussion des solutions vient un autre jour.","Si le ton monte, chacun peut demander une pause de dix minutes, et s’engage à revenir."]},{id:"transports",titre:"Reprendre les transports, par étapes",genre:"Fiche pratique",lecture:"4 min",texte:["On avance par marches assez petites pour être franchies : une station, puis deux, à une heure calme.","Restez jusqu’à sentir l’inquiétude redescendre un peu, sans chercher à la faire disparaître.","Notez ce que vous craigniez et ce qui s’est passé. L’écart se réduit avec le temps.","Un recul n’efface rien : reprenez à la marche précédente."]},{id:"parent",titre:"Les premiers mois, et vous",genre:"Lecture",lecture:"4 min",texte:["On peut aimer son enfant et regretter sa vie d’avant certains jours. Les deux tiennent ensemble.","Demandez une aide précise : « peux-tu prendre le biberon de 6 h samedi ? » plutôt que « aide-moi ».","Gardez un moment à vous, même court, et inscrivez-le comme un rendez-vous.","Si la tristesse s’installe ou si des idées noires apparaissent, parlez-en sans attendre à un médecin, ou appelez le 3114."]}],Qe=e=>It.find(t=>t.id===e),Ut=[{id:"c1",nom:"Dre Hélène Marceau",role:"Psychiatre",adresse:"22, rue des Lices, 75013 Paris",tel:"01 99 00 61 04",pour:"Avis médical, traitement, situations aiguës"},{id:"c2",nom:"Centre médico-psychologique Glacière",role:"CMP de secteur",adresse:"5, rue du Moulin, 75013 Paris",tel:"01 99 00 61 17",pour:"Suivi pluridisciplinaire sans avance de frais"},{id:"c3",nom:"Romain Adler",role:"Neuropsychologue",adresse:"3, allée des Frênes, 75014 Paris",tel:"01 99 00 62 38",pour:"Bilan attentionnel et cognitif"},{id:"c4",nom:"Consultation La Passerelle",role:"Addictologie",adresse:"41, boulevard Arago, 75013 Paris",tel:"01 99 00 63 52",pour:"Consommations, jeu, écrans"},{id:"c5",nom:"Sarah Ouali",role:"Thérapeute familiale",adresse:"9, rue Corvisart, 75013 Paris",tel:"01 99 00 64 20",pour:"Familles recomposées, conflits parents et enfants"},{id:"c6",nom:"Maison des adolescents du 13e",role:"Accueil jeunes et parents",adresse:"14, rue Nationale, 75013 Paris",tel:"01 99 00 65 71",pour:"11 à 21 ans, sans rendez-vous certains après-midi"}],Xe=e=>Ut.find(t=>t.id===e),Ir=[["Ce que je note est-il lu ?","Seulement ce que vous partagez. Le reste du journal reste dans votre espace et n’apparaît pas au cabinet."],["Puis-je arrêter quand je veux ?","Oui. Une dernière séance est conseillée pour faire le point, mais rien ne vous y oblige."],["La séance est-elle remboursée ?","Certaines mutuelles remboursent quelques séances par an. Vos attestations de paiement sont dans « Factures et documents »."],["Que se passe-t-il en cas de retard ?","La séance se termine à l’heure prévue, pour respecter la personne suivante."],["Comment se passe la visio ?","Installez-vous au calme, avec un casque si possible. La salle s’ouvre dix minutes avant."]],Mr=[["15","SAMU","Détresse physique ou psychique immédiate"],["112","Urgences européennes","Depuis n’importe quel téléphone"],["3114","Prévention du suicide","Jour et nuit, gratuit, pour vous ou un proche"],["114","Urgences par SMS","Si vous ne pouvez pas parler ou entendre"],["119","Enfance en danger","Jour et nuit"],["3919","Violences faites aux femmes","Écoute et orientation"]],Er=[{id:"mo1",titre:"Confirmer une séance",texte:"Bonjour {prenom}, je confirme notre prochaine séance. À bientôt."},{id:"mo2",titre:"Proposer un autre créneau",texte:"Bonjour {prenom}, je dois décaler notre séance. Pouvez-vous choisir un autre créneau depuis votre espace ?"},{id:"mo3",titre:"Rappel de facture",texte:"Bonjour {prenom}, une facture reste en attente dans votre espace. Si vous l’avez déjà réglée, ne tenez pas compte de ce message."},{id:"mo4",titre:"Entre deux séances",texte:"Merci pour votre message, {prenom}. Nous en parlerons à notre prochain rendez-vous. Si la situation presse, appelez le 3114 ou le 15."}]});function hs(){let e=A(),t=Nt(e),s=ki(4217),n=Di.map(x=>({...x})),a=x=>n.find(R=>R.id===x),r=(x,R)=>`${+e.slice(0,4)-x-1}-${String(1+R*5%12).padStart(2,"0")}-${String(3+R*7%25).padStart(2,"0")}`,o=$s.map(([x,R,N,H,Y,g],q)=>{let F=cs[q];return{id:`p${q+1}`,prenom:x,nom:R,motif:N,motifLong:F.motif,email:fs(x.split(" ")[0],R),tel:Mt(q+3),naissance:r(F.age,q),profession:F.metier,adresse:`${F.rue}, 75013 Paris`,medecin:F.medecin,proche:{nom:F.proche[0],tel:F.proche[1]},intensite:F.intensite,prefs:{jours:H,moment:Y,mode:g},statut:q===17?"pause":"actif",conf:{partage:!1,rappel:q%3===0?"email":"sms",son:!0}}}),u={v:vs,semeLe:e,reglages:{praticienne:Ri,adresse:"8, passage des Tanneurs, 75013 Paris",tel:"01 99 00 42 17",email:"bonjour@amarelle.example",adeli:"ADELI de démonstration 75 93 0000 0",delaiAnnulation:48,pause:10,horaires:{1:[[540,780],[840,1170]],2:[[540,780],[840,1170]],3:[[540,780],[840,1170]],4:[[540,780],[840,1170]],5:[[540,780],[840,1020]],6:[[540,750]]},fermetures:[]},services:n,patients:o,rdv:[],blocs:[],demandes:[],attente:[],notes:[],syntheses:[],preparations:[],humeurs:[],pratiques:[],assignations:[],partages:[],objectifs:[],factures:[],messages:[],documents:[],taches:[],questions:[],formations:[],modeles:Er.map(x=>({...x})),archive:[],compteurs:{id:1e5,facture:0},session:{patientId:"p1",demandeId:null}},c=+e.slice(0,4),d=[c-2,c-1,c,c+1].flatMap(xr);for(let x of[c-1,c,c+1])for(let R=3;R<=22;R++)d.push(`${x}-08-${String(R).padStart(2,"0")}`);u.reglages.fermetures=[...new Set(d)].filter(x=>x>=D(e,-420)&&x<=D(e,420)).sort();let l=new Set(u.reglages.fermetures),m=0,p=(x,R,N,H,Y,g)=>{l.has(x)||u.blocs.push({id:`b${++m}`,date:x,t:R,dur:N,type:H,titre:Y,lieu:g})};for(let x=Tn;x<=ms;x++){let R=D(t,x*7);Math.abs(x)%4===1&&p(D(R,3),960,90,"supervision","Supervision avec Claude Renaud","12, rue Broca"),Math.abs(x)%4===3&&p(D(R,0),750,90,"intervision","Intervision entre pairs","Au cabinet"),p(D(R,2),780,45,"ecriture","Notes et courriers","Au cabinet"),(x===-30||x===-9||x===6)&&p(D(R,4),900,120,"formation",x===6?"Formation : accompagner le deuil":x===-9?"Formation : thérapies d’acceptation":"Journée d’étude sur l’adolescence","À distance")}let h=new Map,C=x=>h.get(x)||(h.set(x,[]),h.get(x)),f=(x,R,N)=>!Ce({reglages:u.reglages,rdv:C(x),blocs:u.blocs,demandes:[]},x,R,N),v=new Set,$=0,_=(x,R,N,H,Y)=>{let g=a(H);if(!f(R,N,g.duree))return!1;let q={id:`r${++$}`,patientId:x,date:R,t:N,dur:g.duree,serviceId:H,mode:Y,statut:"prevu"};return u.rdv.push(q),C(R).push(q),!0},M=0;for(let x=Tn;x<=ms;x++){for(let[R,N,H,Y,g,q,F=Tn,le=ms]of Ai){if(x<F||x>le)continue;let ce=Math.abs(x)%2===0;if(q==="A"&&!ce||q==="B"&&ce||q===3&&Math.abs(x+1)%3!==0)continue;let T=D(t,x*7+N-1);if(M++,M*7%23===0||x>5&&M*5%9<3)continue;let W=o[R],Le=F>Tn&&!v.has(W.id)&&Y==="suivi"&&f(T,H,60);_(W.id,T,H,Le?"premier":Y,g)&&v.add(W.id)}ds.forEach(([,,,,R,N,H,Y],g)=>{x<R||x>N||(x+g)%2||_(`p${$s.length+g+1}`,D(t,x*7+H-1),Y,"suivi",g%3===1?"distance":"cabinet")})}u.rdv.sort((x,R)=>x.date.localeCompare(R.date)||x.t-R.t),ds.forEach(([x,R,N,H,,,,,Y,g],q)=>{let F=`p${$s.length+q+1}`;o.push({id:F,prenom:x,nom:R,motif:Y,motifLong:Y,email:fs(x,R),tel:Mt(60+q),naissance:r(N,40+q),profession:H,adresse:`${3+q*4}, rue de Patay, 75013 Paris`,medecin:"Dr Paul Aubert",proche:null,intensite:1,prefs:{jours:[2],moment:"apres-midi",mode:"cabinet"},statut:"termine",bilan:g,conf:{partage:!1,rappel:"email",son:!0},finLe:u.rdv.filter(le=>le.patientId===F).at(-1)?.date})});for(let x of o)x.depuis=u.rdv.find(R=>R.patientId===x.id)?.date||e;let j=u.rdv.filter(be);j.forEach((x,R)=>{R>=j.length-2&&x.date>=D(e,-3)||(x.statut=R%37===11?"absent":R%29===5?"annule_tardif":R%31===8?"annule":"honore")});for(let x of j){if(!["honore","absent","annule_tardif"].includes(x.statut))continue;let R=++u.compteurs.facture,N=Math.round((new Date(e)-new Date(x.date))/864e5),Y=!(o.find(g=>g.id===x.patientId).statut==="termine")&&(N<6?R%3!==0:N>18&&N<75&&R%53===7||N<16&&R%9===4);u.factures.push({id:`f${R}`,num:`AM-${x.date.slice(0,4)}-${String(R).padStart(4,"0")}`,patientId:x.patientId,rdvId:x.id,date:x.date,montant:a(x.serviceId).prix,motif:x.statut==="honore"?a(x.serviceId).nom:x.statut==="absent"?`${a(x.serviceId).nom} (absence)`:`${a(x.serviceId).nom} (annulation tardive)`,statut:Y?"a_regler":"reglee",regleLe:Y?null:[D(x.date,R%4),e].sort()[0],moyen:Y?null:["Carte","Virement","Espèces","Carte"][R%4],paiements:[]})}let E=u.factures.filter(x=>x.patientId==="p5").slice(-3);E.length===3&&(E.forEach((x,R)=>Object.assign(x,{statut:R?"a_regler":"reglee",regleLe:R?null:[D(x.date,2),e].sort()[0],moyen:R?null:"Virement",echeancier:!0})),E[1].paiements=[{date:[D(E[1].date,3),e].sort()[0],montant:3e3,moyen:"Virement"}]);let y=u.factures.filter(x=>x.patientId==="p22"&&x.date<D(e,-18)).at(-1);y&&Object.assign(y,{statut:"a_regler",regleLe:null,moyen:null,litige:"La personne dit avoir prévenu la veille, souffrante. À trancher ensemble."});let I=(x,R,N)=>{for(let H=x;H<x+40;H++){let Y=D(e,H);if(f(Y,R,N))return Y}return D(e,x)},w=(x,R,N,H,Y,g,q,F,le,ce={})=>{let T=a(Y).duree,W=F==="nouvelle"?I(5+u.demandes.length%3,q,T):D(e,R+9);u.demandes.push({id:x,creeLe:D(e,R),prenom:N,nom:H,email:fs(N,H),tel:Mt(30+u.demandes.length),serviceId:Y,mode:g,date:W,t:q,dur:T,statut:F,message:le,...ce})},re=x=>({patientId:x.id,date:x.depuis,email:x.email,tel:x.tel});w("q1",-1,"Julie","Castan","premier","distance",930,"nouvelle","Je traverse une période compliquée depuis mon déménagement et j’aimerais en parler."),w("q2",-2,"Maxime","Reynaud","couple","cabinet",1110,"nouvelle","Nous nous disputons beaucoup depuis le printemps. Ma compagne est d’accord pour venir, plutôt en soirée."),w("q3",0,"Sandrine","Picard","premier","cabinet",660,"nouvelle","Mon fils de 9 ans dort mal et je ne sais pas si c’est vous qu’il faut voir."),w("q4",-9,"Arthur","Lebon","premier","cabinet",900,"orientee","Je bois de plus en plus le soir et je voudrais comprendre pourquoi.",{confrereId:"c4",reponduLe:D(e,-8),reponse:"Bonjour Arthur, une consultation spécialisée vous accompagnera mieux dans un premier temps. Je reste disponible ensuite si vous le souhaitez."}),w("q5",-26,"Noémie","Blanc","ado","cabinet",990,"orientee","Ma fille de 13 ans refuse d’aller en cours depuis deux semaines.",{confrereId:"c6",reponduLe:D(e,-25),reponse:"La maison des adolescents peut vous recevoir dès cette semaine, parents compris."}),w("q6",-48,"Gilles","Maury","premier","cabinet",540,"orientee","Je n’arrive plus à me lever, depuis plusieurs mois.",{confrereId:"c1",reponduLe:D(e,-48),reponse:"Au vu de ce que vous décrivez, un avis médical rapide est important. Voici les coordonnées d’une psychiatre ; en cas d’urgence, appelez le 15."}),w("q7",-14,"Lina","Schmitt","premier","distance",1140,"refusee","Je cherche une séance le dimanche soir, uniquement.",{reponduLe:D(e,-13),reponse:"Je ne consulte pas le dimanche. Je vous souhaite de trouver rapidement."}),w("q8",-19,"Clara","Dumont","premier","cabinet",1080,"attente","J’aimerais commencer un suivi, plutôt après 18 h.",{reponduLe:D(e,-18)}),w("q9",-34,"Yohan","Cros","premier","distance",840,"retiree","Finalement, je commence avec quelqu’un près de chez moi.",{reponduLe:D(e,-33)}),w("q10",-35,"Nadia","Ferrand","premier","distance",540,"acceptee","Mon bébé a trois mois. Je me sens perdue et je voudrais en parler à quelqu’un.",{...re(o[8]),reponduLe:D(e,-34)}),w("q11",-95,"Manon","Chevalier","premier","distance",600,"acceptee","Nous nous séparons. J’ai besoin d’un endroit pour réfléchir.",{...re(o[18]),reponduLe:D(e,-93)}),w("q12",-112,"Inès","Delaunay","premier","distance",870,"acceptee","J’ai des partiels en janvier et j’ai peur de tout oublier.",{...re(o[2]),reponduLe:D(e,-111)}),w("q13",-152,"Julien","Caron","premier","distance",1080,"acceptee","Je n’arrive pas à couper le soir.",{...re(o[5]),reponduLe:D(e,-148)}),w("q14",-135,"Yanis","Haddad","ado","cabinet",960,"acceptee","Message de la maman : mon fils a mal au ventre chaque matin d’école.",{...re(o[13]),reponduLe:D(e,-133)}),u.attente=[{id:"w1",prenom:"Clara",nom:"Dumont",email:"clara.dumont@courrier.example",tel:Mt(37),serviceId:"premier",prefs:{jours:[2,4],moment:"soir",mode:"cabinet"},depuis:D(e,-19),note:"Disponible à partir de 18 h."},{id:"w2",prenom:"Victor",nom:"Saunier",email:"victor.saunier@courrier.example",tel:Mt(52),serviceId:"premier",prefs:{jours:[3,5],moment:"matin",mode:"distance"},depuis:D(e,-11),note:"Travaille en horaires décalés."},{id:"w3",prenom:"Aïcha",nom:"Morel-Diop",email:"aicha.morel-diop@courrier.example",tel:Mt(53),serviceId:"couple",prefs:{jours:[6,5],moment:"apres-midi",mode:"cabinet"},depuis:D(e,-6),note:"Pour deux personnes."},{id:"w4",prenom:"Bastien",nom:"Rey",email:"bastien.rey@courrier.example",tel:Mt(54),serviceId:"premier",prefs:{jours:[1],moment:"apres-midi",mode:"cabinet"},depuis:D(e,-2),note:"A connu le cabinet par son médecin."}];let P=x=>u.rdv.filter(R=>R.patientId===x&&R.statut==="honore").reverse(),G=0,S=x=>`${x}${++G}`;cs.forEach((x,R)=>{let N=`p${R+1}`,H=P(N),Y=R%4===3?1:0;x.notes.forEach(([F,le,ce],T)=>{let W=H[T+Y];W&&u.notes.push({id:S("n"),patientId:N,rdvId:W.id,date:W.date,theme:F,observe:le,suite:ce})});let g=o[R].depuis,q=Math.max(1,Math.round((new Date(e)-new Date(g))/864e5));x.objectifs.forEach(([F,le,ce,T],W)=>{let Le=D(g,Math.min(q,7+W*3)),at=Math.max(0,q-7-W*3);u.objectifs.push({id:S("o"),patientId:N,titre:F,detail:le,statut:ce,pose:Le,evals:T.map((Re,yt)=>({date:D(Le,Math.round((at-2)*((yt+1)/T.length))),v:Re})).map(Re=>({...Re,date:Re.date<Le?Le:Re.date}))})})});for(let[x,R]of Object.entries(jr)){let N=P(x);R.forEach(([H,Y],g)=>{N[g]&&u.syntheses.push({id:S("s"),patientId:x,rdvId:N[g].id,date:N[g].date,texte:H,aFaire:Y})})}for(let[x,R]of Object.entries(Cr))for(let[N,H]of R)for(let[Y,g,q,F,le,ce]of H)u.messages.push({id:S("m"),patientId:x,sujet:N,date:D(e,-Y),t:g,de:q,texte:F,lu:le,pj:ce?{type:ce[0],id:ce[1]}:null});u.messages.sort((x,R)=>x.date.localeCompare(R.date)||x.t-R.t);let U=(x,R,N,H,Y)=>{let g=Sr[x]||[""];for(let q=N;q>=1;q-=R){let F=s()<.45,le=s()<.3,ce=s()<.3,T=s()<.25,W=(N-q)/N,Le=Math.max(1,Math.min(5,Math.round(H+W*1.1+(le?.9:0)+(T?.5:0)-(F?.7:0)+(s()-.5)*1.6))),at=Math.round(Math.max(4,Math.min(9,5.6+W+(Le-3)*.5-(ce?.7:0)+(s()-.5)))*2)/2,Re=[F&&"Travail",le&&"Activité physique",ce&&"Écrans le soir",T&&"Dehors",s()<.2&&ln[1+Math.floor(s()*3)]].filter(Boolean),yt=s()<.45?g[Math.floor(s()*g.length)]:"";u.humeurs.push({id:S("h"),patientId:x,date:D(e,-q),valeur:Le,sommeil:at,contextes:Re,texte:yt,partage:Y(q)})}},K={humeur:!1,mot:!1,contexte:!1};U("p1",2,72,2.4,x=>x%6<2?{humeur:!0,mot:x%4<2,contexte:!0}:x%6<4?{humeur:!0,mot:!1,contexte:!1}:K),U("p2",5,110,2.8,()=>({humeur:!0,mot:!0,contexte:!0})),U("p9",3,19,2.4,x=>x>8?K:{humeur:!0,mot:!0,contexte:!1}),U("p5",4,24,2.6,()=>({humeur:!0,mot:!0,contexte:!0})),U("p8",4,14,2.5,()=>({humeur:!0,mot:!0,contexte:!0})),U("p19",3,16,2,()=>({humeur:!0,mot:!1,contexte:!1}));let te=(x,R,N,H,Y,g,q=!0)=>u.pratiques.push({id:S("x"),patientId:x,exo:R,date:D(e,-N),dur:H,avant:Y,apres:g,partage:q});[[33,"respiration",2,3],[31,"respiration",3,3],[29,"soir",2,4],[26,"respiration",2,4],[22,"soir",3,4],[20,"respiration",3,4],[17,"tri",2,3],[14,"respiration",3,4],[11,"soir",2,3],[9,"respiration",3,5],[6,"respiration",2,4],[4,"soir",3,4],[2,"respiration",3,4],[1,"ancrage",2,4]].forEach(([x,R,N,H],Y)=>te("p1",R,x,R==="soir"?8:R==="tri"?5:4,N,H,Y%4!==2)),[[60,"tri",2,3],[45,"detente",3,4],[31,"tri",3,4],[17,"respiration",3,4],[5,"detente",4,5]].forEach(([x,R,N,H])=>te("p2",R,x,5,N,H)),te("p9","ancrage",5,4,2,3);let Ee=(x,R,N,H)=>u.assignations.push({id:S("a"),patientId:x,exo:R,consigne:N,frequence:H});Ee("p1","respiration","Au coucher, avant de prendre le téléphone.","Chaque soir"),Ee("p1","soir","Les soirs où la journée reste dans la tête.","Deux fois par semaine"),Ee("p1","tri","La veille de la réunion du lundi.","Une fois par semaine"),Ee("p2","tri","Quand le doute revient.","Au besoin"),Ee("p2","detente","Avant une réunion importante.","Au besoin"),Ee("p9","ancrage","Pendant une sieste de votre fille, ou juste après.","Quand vous pouvez"),Ee("p9","respiration","Trois minutes suffisent.","Quand vous pouvez"),Ee("p8","ancrage","Dans le métro, dès la première sensation.","À chaque trajet"),Ee("p3","respiration","Avant de commencer à réviser.","Chaque jour");let Te=(x,R,N,H)=>u.partages.push({id:S("g"),patientId:x,ressourceId:R,date:D(e,-N),lu:H});Te("p1","souffle",34,!0),Te("p1","sommeil",27,!1),Te("p1","non",7,!1),Te("p2","non",120,!0),Te("p2","vague",90,!0),Te("p9","parent",6,!1),Te("p9","souffle",6,!0),Te("p8","transports",40,!0),Te("p8","vague",55,!0),Te("p4","deuil",18,!0),Te("p13","couple",25,!0);let ke=x=>u.rdv.find(R=>R.patientId===x&&R.statut==="prevu"&&!be(R)),et=(x,R,N)=>{let H=ke(x);H&&u.preparations.push({id:S("e"),patientId:x,rdvId:H.id,date:e,sujets:R,texte:N,partage:!0})};et("p1",["Le travail","Le sommeil"],"La réunion de lundi approche. J’aimerais reparler de la façon de dire non sans tout expliquer."),et("p8",["Un progrès à raconter"],"Trois stations seul. Je veux préparer le trajet complet."),et("p19",["Un événement récent"],"Le message de samedi, et comment répondre sans me laisser emporter."),et("p7",["La famille"],"Noël chez mes parents. Je redoute la question de l’aide à mon père."),et("p14",["Le collège"],"Depuis que la CPE est au courant.");let Ge=(x,R,N,H={})=>u.documents.push({id:S("d"),type:x,patientId:R,date:D(e,-N),partage:!0,...H});for(let x of o.filter(R=>R.statut!=="termine")){let R=Math.round((new Date(e)-new Date(x.depuis))/864e5);Ge("cadre",x.id,Math.max(0,R),{signeLe:x.id==="p9"?null:x.depuis})}Ge("accord_parental","p14",126,{signeLe:o[13].depuis}),Ge("attestation_suivi","p1",40),Ge("bilan","p2",9,{texte:"Le suivi a porté sur la confiance au travail après un changement de poste. La prise de parole en réunion est redevenue possible et la comparaison avec l’ancien poste pèse beaucoup moins. En cas de retour du doute, relire la liste de signaux établie ensemble et reprendre contact sans attendre."}),Ge("orientation","p21",62,{confrereId:"c1",partage:!1,texte:"Je vous adresse, avec son accord, Mme Lemoine que je reçois depuis un an pour une perte d’élan et d’envie installée. Un avis sur la conduite à tenir et le suivi de son traitement m’aiderait à ajuster l’accompagnement."});for(let x of u.demandes.filter(R=>R.statut==="orientee"))Ge("orientation",null,Math.round((new Date(e)-new Date(x.reponduLe))/864e5),{partage:!1,demandeId:x.id,confrereId:x.confrereId,destinataire:`${x.prenom} ${x.nom}`,texte:`Je vous oriente ${x.prenom} ${x.nom}, qui m’a contactée avec la demande suivante : « ${x.message} » Je reste disponible pour échanger à son sujet, avec son accord.`});u.taches=[{id:"t1",texte:"Envoyer le courrier de liaison à la Dre Marceau",echeance:D(e,-1),patientId:"p21",faite:!1},{id:"t2",texte:"Appeler la maison des adolescents au sujet de l’atelier de janvier",echeance:e,patientId:null,faite:!1},{id:"t3",texte:"Terminer le bilan de fin de suivi",echeance:D(e,6),patientId:"p2",faite:!1},{id:"t4",texte:"Renouveler l’assurance professionnelle",echeance:D(e,20),patientId:null,faite:!1},{id:"t5",texte:"Commander des feuilles pour le carnet de trajets",echeance:D(e,-5),patientId:"p8",faite:!0}],u.questions=[{id:"u1",initiales:"A. L.",date:D(e,-3),texte:"Où placer la limite entre mon accompagnement et le relais psychiatrique, à présent que le traitement est en place ?",traite:!1},{id:"u2",initiales:"M. T.",date:D(e,-12),texte:"L’anniversaire du décès approche : proposer une séance ce jour-là, ou respecter son envie de le vivre sans moi ?",traite:!1},{id:"u3",initiales:"C. et R. P.",date:D(e,-40),texte:"Alliance inégale dans le couple : comment ne pas devenir l’arbitre ?",traite:!0,retour:"Nommer le risque avec eux. Alterner qui ouvre la séance."},{id:"u4",initiales:"Y. H.",date:D(e,-70),texte:"Que partager avec les parents quand le jeune demande le secret sur un fait scolaire ?",traite:!0,retour:"Distinguer secret et sécurité ; prévenir Yanis de ce qui ne peut pas rester entre nous."}],u.formations=[{id:"m1",date:D(t,-206),titre:"Journée d’étude sur l’adolescence",organisme:"Association Passages",heures:7},{id:"m2",date:D(t,-59),titre:"Thérapies d’acceptation et d’engagement",organisme:"Institut Cardinal",heures:14},{id:"m3",date:D(t,46),titre:"Accompagner le deuil",organisme:"Institut Cardinal",heures:7}];let zt=a("suivi").prix;for(let x=11;x>=0;x--){let R=new Date(c,+e.slice(5,7)-1-x,1,12),N=`${R.getFullYear()}-${String(R.getMonth()+1).padStart(2,"0")}`,H=u.rdv.filter(g=>g.date.startsWith(N)&&g.statut==="honore").length,Y=Math.max(12,Math.round(H*(.74+s()*.3)));u.archive.push({mois:`${R.getFullYear()-1}${N.slice(4)}`,seances:Y,absences:Math.round(Y*(.05+s()*.05)),encaisse:Y*zt-Math.round(s()*4)*zt,nouveaux:Math.round(s()*2)+1})}return u}var vs,Ri,Tn,ms,Mt,fs,Di,$s,Ai,ki,Rr=ae(()=>{pe();Lr();Je();vs=7,Ri="Noémie Vasseur",Tn=-56,ms=12,Mt=e=>`01 99 00 ${String(10+e*7%89).padStart(2,"0")} ${String(e*13%100).padStart(2,"0")}`,fs=(e,t)=>`${e}.${t}@courrier.example`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\s']/g,""),Di=[{id:"premier",nom:"Première rencontre",duree:60,prix:7e3,texte:"Faire connaissance, poser ce qui vous amène et voir si le cadre vous convient."},{id:"suivi",nom:"Séance individuelle",duree:50,prix:6500,texte:"Anxiété, épuisement, deuil, confiance, transitions de vie."},{id:"couple",nom:"Séance de couple",duree:75,prix:9500,texte:"Renouer le dialogue, traverser une crise, décider ensemble."},{id:"ado",nom:"Adolescent, 12 à 17 ans",duree:50,prix:6e3,texte:"Avec l’accord des parents. La parole du jeune reste confidentielle."}],$s=[["Camille","Roux","Stress au travail et sommeil difficile.",[2,4],"soir","cabinet"],["Hugo","Lemaire","Reprendre confiance après un changement de poste.",[1],"matin","cabinet"],["Inès","Delaunay","Anxiété avant les examens.",[3],"apres-midi","distance"],["Marc","Teissier","Deuil d’un proche.",[1,5],"matin","cabinet"],["Sofia","Benali","Épuisement, envie de retrouver de l’élan.",[2],"apres-midi","distance"],["Julien","Caron","Ruminations le soir.",[4],"soir","distance"],["Léa","Marchetti","Relations familiales.",[3,4],"matin","cabinet"],["Thomas","Aubry","Panique dans les transports.",[1],"apres-midi","cabinet"],["Nadia","Ferrand","Devenir mère et s’y retrouver.",[5],"matin","distance"],["Paul","Girardin","Retraite, changement de rythme.",[2],"matin","cabinet"],["Élodie","Vasquez","Estime de soi.",[3],"soir","cabinet"],["Antoine","Morel","Conflits au travail.",[4],"matin","distance"],["Chloé et Rémi","Perrin","Communication dans le couple.",[2],"soir","cabinet"],["Yanis","Haddad","Scolarité et relations au collège.",[3],"apres-midi","cabinet"],["Margaux","Lenoir","Trouver un équilibre entre tout.",[1,4],"soir","cabinet"],["Simon","Prieur","Insomnie.",[5],"apres-midi","distance"],["Amélie","Sauvage","Peur de conduire.",[6],"matin","cabinet"],["Lucas","Fabre","Prendre la parole sans appréhension.",[1],"apres-midi","cabinet"],["Manon","Chevalier","Séparation.",[2],"matin","distance"],["Karim","Selmi","Concilier travail et vie de famille.",[3],"matin","cabinet"],["Audrey","Lemoine","Fatigue et perte d’envie.",[4],"apres-midi","cabinet"],["Florian","Rousseau","Colère difficile à contenir.",[4],"matin","cabinet"],["Jeanne","Dubreuil","Solitude depuis le veuvage.",[5],"matin","cabinet"]],Ai=[[0,2,1020,"suivi","cabinet",1,-44],[1,1,540,"suivi","cabinet",1,-48,-13],[1,1,540,"suivi","cabinet",3,-12],[2,3,870,"suivi","distance",1,-14],[3,1,600,"suivi","cabinet",1,-46],[3,5,630,"suivi","cabinet","B",-46],[4,2,840,"suivi","distance",1,-38],[5,4,1080,"suivi","distance",1,-20],[6,3,570,"suivi","cabinet",1],[6,4,600,"suivi","cabinet","B"],[7,1,840,"suivi","cabinet",1,-28],[8,5,540,"suivi","distance",1,-4],[9,2,540,"suivi","cabinet","A",-34],[9,4,660,"suivi","cabinet","B",-34],[10,3,1050,"suivi","cabinet","B",-30],[11,4,540,"suivi","distance",1,-36],[12,2,1080,"couple","cabinet","A",-40],[13,3,960,"ado","cabinet",1,-18],[14,1,1080,"suivi","cabinet","A",-24],[14,4,840,"suivi","cabinet","B",-24],[15,5,840,"suivi","distance","A",-22],[16,6,600,"suivi","cabinet","A",-16],[17,1,960,"suivi","cabinet",1,-32,-7],[18,2,600,"suivi","distance",1,-12],[19,3,660,"suivi","cabinet",1,-26],[20,4,660,"suivi","cabinet","A",-52],[20,4,900,"suivi","cabinet","B",-52],[21,4,600,"suivi","cabinet","A",-15],[21,3,1110,"suivi","cabinet","B",-15],[22,5,690,"suivi","cabinet",1,-42]],ki=e=>()=>(e=e*16807%2147483647)/2147483647});function qi(){try{let e=JSON.parse(localStorage.getItem(gs));if(e&&e.v===vs&&e.semeLe>=D(A(),-3))return e}catch{}return hs()}function Et(){let[,e]=b(0);return ee(()=>{let t=()=>e(s=>s+1);return bs.add(t),t(),()=>bs.delete(t)},[]),st}function ne(e){let t=JSON.stringify(st),s=JSON.parse(t),n=e(s);return st=s,zn(),wn(),{res:n,annuler:()=>{st=JSON.parse(t),zn(),wn()}}}function Fn(){st=hs(),zn(),wn()}function ft(e,t,s,n,a="Organisation",r=null){e.messages.push({id:xe(e,"m"),patientId:t,sujet:a,date:A(),t:lt(),de:s,texte:n,lu:!1,pj:r})}function Ar(e,t){let s=["honore","absent","annule_tardif"].includes(t.statut),n=e.factures.find(a=>a.rdvId===t.id&&a.statut!=="annulee");if(s&&!n){let a=se(e,t.serviceId);Dr(e,t.patientId,{rdvId:t.id,montant:a.prix,motif:t.statut==="honore"?a.nom:t.statut==="absent"?`${a.nom} (absence)`:`${a.nom} (annulation tardive)`})}else!s&&n&&n.statut==="a_regler"&&(n.statut="annulee")}function un({patientId:e,date:t,t:s,serviceId:n,mode:a,dur:r}){return ne(o=>{let u=se(o,n),c=r||u.duree,d=Ce(o,t,s,c);if(d)throw new Error(d);let l=xe(o,"r");return o.rdv.push({id:l,patientId:e,date:t,t:s,dur:c,serviceId:n,mode:a,statut:"prevu"}),l})}function cn(e,t,s,{prevenir:n=!0}={}){return ne(a=>{let r=a.rdv.find(u=>u.id===e),o=Ce(a,t,s,r.dur,{saufRdv:e});if(o)throw new Error(o);r.date=t,r.t=s,n&&rn(t,s)>new Date&&ft(a,r.patientId,"cabinet",`Votre rendez-vous est déplacé au ${B(t)} à ${z(s)}.`)})}function dn(e,t){return ne(s=>{let n=s.rdv.find(a=>a.id===e);Object.assign(n,t),t.statut&&Ar(s,n)})}function kr(e){return ne(t=>{let s=t.rdv.find(n=>n.id===e);return s.statut=St(s.date,s.t)>=t.reglages.delaiAnnulation?"annule":"annule_tardif",Ar(t,s),ft(t,s.patientId,"patient",`J’annule la séance du ${B(s.date)} à ${z(s.t)}.`),s.statut})}function qr(e,t,s){return ne(n=>{let a=n.rdv.find(u=>u.id===e);if(St(a.date,a.t)<n.reglages.delaiAnnulation)throw new Error("Le délai pour déplacer cette séance est dépassé.");let r=Ce(n,t,s,a.dur,{saufRdv:e});if(r)throw new Error(r);let o=`${B(a.date)} à ${z(a.t)}`;a.date=t,a.t=s,ft(n,a.patientId,"patient",`J’ai déplacé ma séance du ${o} au ${B(t)} à ${z(s)}.`)})}function Pr(e,t){return un({...t,patientId:e})}function Tr(e){return ne(t=>{let s=se(t,e.serviceId),n=Ce(t,e.date,e.t,s.duree);if(n)throw new Error(n);let a=xe(t,"q");return t.demandes.push({...e,id:a,dur:s.duree,creeLe:A(),statut:"nouvelle"}),t.session.demandeId=a,t.session.patientId=null,a})}function zr(e,{date:t,t:s,mot:n}={}){return ne(a=>{let r=a.demandes.find(l=>l.id===e),o=t??r.date,u=s??r.t,c=Ce(a,o,u,r.dur,{saufDemande:e});if(c)throw new Error(c);let d=a.patients.find(l=>l.email.toLowerCase()===r.email.toLowerCase());return d||(d={..._s(),id:xe(a,"p"),prenom:r.prenom,nom:r.nom,email:r.email,tel:r.tel,motif:r.message,motifLong:r.message,prefs:{jours:[new Date(o+"T12:00").getDay()],moment:u<720?"matin":u<1020?"apres-midi":"soir",mode:r.mode},statut:"actif",depuis:A()},a.patients.push(d),a.documents.push({id:xe(a,"d"),type:"cadre",patientId:d.id,date:A(),partage:!0,signeLe:null})),r.reponduLe=A(),a.rdv.push({id:xe(a,"r"),patientId:d.id,date:o,t:u,dur:r.dur,serviceId:r.serviceId,mode:r.mode,statut:"prevu"}),r.statut="acceptee",r.patientId=d.id,r.date=o,r.t=u,ft(a,d.id,"cabinet",n||`Bonjour ${r.prenom}, c’est confirmé : ${B(o)} à ${z(u)}, ${r.mode==="distance"?"à distance (le lien de visio apparaîtra ici avant la séance)":`au ${a.reglages.adresse}`}. À bientôt.`),a.session.demandeId===e&&(a.session.patientId=d.id),d.id})}function On(e,t,s,n){return ne(a=>{let r=a.demandes.find(o=>o.id===e);r.statut=t,r.reponse=s,r.reponduLe=A(),r.confrereId=n,t==="attente"&&a.attente.push({id:xe(a,"w"),prenom:r.prenom,nom:r.nom,email:r.email,tel:r.tel,serviceId:r.serviceId,prefs:{jours:[new Date(r.date+"T12:00").getDay()],moment:r.t<720?"matin":r.t<1020?"apres-midi":"soir",mode:r.mode},depuis:A(),note:r.message})})}function Nn(e){return ne(t=>{t.attente.push({...e,id:xe(t,"w"),depuis:A()})})}function wr(e){return ne(t=>{t.attente=t.attente.filter(s=>s.id!==e)})}function Vn(e,t,s){return ne(n=>{let a=n.attente.find(c=>c.id===e),r=se(n,a.serviceId),o=Ce(n,t,s,r.duree);if(o)throw new Error(o);let u=n.patients.find(c=>c.email.toLowerCase()===a.email.toLowerCase());return u||(u={..._s(),id:xe(n,"p"),prenom:a.prenom,nom:a.nom,email:a.email,tel:a.tel,motif:a.note,motifLong:a.note,prefs:a.prefs,statut:"actif",depuis:A()},n.patients.push(u),n.documents.push({id:xe(n,"d"),type:"cadre",patientId:u.id,date:A(),partage:!0,signeLe:null})),n.rdv.push({id:xe(n,"r"),patientId:u.id,date:t,t:s,dur:r.duree,serviceId:a.serviceId,mode:a.prefs.mode,statut:"prevu"}),n.attente=n.attente.filter(c=>c.id!==e),ft(n,u.id,"cabinet",`Bonjour ${a.prenom}, une place s’est libérée : ${B(t)} à ${z(s)}. Elle vous est réservée.`),u.id})}function pn(e,t){return ne(s=>{if(e)return Object.assign(X(s,e),t),e;let n={..._s(),id:xe(s,"p"),statut:"actif",depuis:A(),motif:"",prefs:{jours:[],moment:"matin",mode:"cabinet"},...t};return s.patients.push(n),n.id})}function Fr(e){return ne(t=>{t.patients=t.patients.filter(s=>s.id!==e);for(let s of["rdv","notes","humeurs","factures","messages","syntheses","preparations","pratiques","assignations","partages","objectifs","documents","taches"])t[s]=t[s].filter(n=>n.patientId!==e)})}function Vr(e,t,s,n){return ne(a=>{let r=a.syntheses.find(u=>u.rdvId===t),o=a.rdv.find(u=>u.id===t)?.date||A();r?Object.assign(r,{texte:s,aFaire:n}):s&&a.syntheses.push({id:xe(a,"s"),patientId:e,rdvId:t,date:o,texte:s,aFaire:n}),r&&!s&&(a.syntheses=a.syntheses.filter(u=>u!==r))})}function Un(e,t,s){let n=a=>a.patientId===e&&a.de===t&&!a.lu&&(!s||a.sujet===s);st.messages.some(n)&&ne(a=>a.messages.forEach(r=>{n(r)&&(r.lu=!0)}))}function Hr(e,t,s){return ne(n=>{n.preparations=n.preparations.filter(a=>a.rdvId!==t),n.preparations.push({id:xe(n,"e"),patientId:e,rdvId:t,date:A(),...s})})}function Gr(e,t){return ne(s=>{let n=s.objectifs.find(a=>a.id===e);n.evals=[...n.evals.filter(a=>a.date!==A()),{date:A(),v:t}]})}function Bn(e,t,s,n){return ne(a=>{a.objectifs.push({id:xe(a,"o"),patientId:e,titre:t,detail:s,statut:n?"propose":"en_cours",pose:A(),evals:[]}),n&&ft(a,e,"patient",`Je propose un objectif : « ${t} ».`,"Objectifs")})}function xs(e,t,s,n){return ne(a=>{a.assignations=a.assignations.filter(r=>!(r.patientId===e&&r.exo===t)),s!=null&&a.assignations.push({id:xe(a,"a"),patientId:e,exo:t,consigne:s,frequence:n})})}function Qr(e,t){return ne(s=>{s.partages.some(n=>n.patientId===e&&n.ressourceId===t)||s.partages.push({id:xe(s,"g"),patientId:e,ressourceId:t,date:A(),lu:!1})})}function ys(e){st.partages.find(t=>t.id===e&&!t.lu)&&He("partages",e,{lu:!0})}function Jt(e,t,s){return ne(n=>{let a=n.factures.find(u=>u.id===e),r=oe(a),o=Math.min(r,s||r);o<r?a.paiements=[...a.paiements||[],{date:A(),montant:o,moyen:t}]:Object.assign(a,{statut:"reglee",moyen:t,regleLe:A(),litige:null})})}function na(e){return ne(t=>{for(let s of e){let n=t.factures.find(a=>a.id===s);!n||n.statut!=="a_regler"||n.litige||(n.relanceLe=A(),ft(t,n.patientId,"cabinet",`La facture ${n.num} reste en attente dans votre espace. Si vous l’avez déjà réglée, ne tenez pas compte de ce message.`,"Facturation"))}})}function ca(e){return ne(t=>{let s=Ce(t,e.date,e.t,e.dur);if(s&&s!=="En dehors des heures d’ouverture.")throw new Error(s);t.blocs.push({id:xe(t,"b"),...e})})}function ma(e,t){return ne(s=>{let n=s.rdv.filter(a=>a.patientId===e&&a.statut==="prevu"&&rn(a.date,a.t)>new Date);for(let a of n)a.statut="annule";Object.assign(X(s,e),{statut:"termine",bilan:t,finLe:A()})})}function Ss(e,t){let s=X(e,t);if(!s)return null;let n=r=>e[r].filter(o=>o.patientId===t),a=r=>r.sort((o,u)=>u.date.localeCompare(o.date));return{moi:{id:s.id,prenom:s.prenom,nom:s.nom,email:s.email,tel:s.tel,adresse:s.adresse,proche:s.proche,naissance:s.naissance,prefs:s.prefs,conf:s.conf,statut:s.statut,depuis:s.depuis,finLe:s.finLe,nomComplet:J(s)},seances:n("rdv").sort((r,o)=>r.date.localeCompare(o.date)||r.t-o.t),factures:n("factures").filter(r=>r.statut!=="annulee").map(({litige:r,...o})=>({...o,discutee:!!r})).sort((r,o)=>o.num.localeCompare(r.num)),messages:n("messages"),humeurs:a(n("humeurs")),syntheses:a(n("syntheses")),preparations:n("preparations"),pratiques:a(n("pratiques")),assignations:n("assignations"),partages:a(n("partages")),objectifs:n("objectifs"),documents:a(n("documents").filter(r=>r.partage))}}var gs,st,bs,zn,wn,xe,se,X,Dr,_s,$t,He,rt,Or,Nr,vt,Ur,Jn,Jr,Br,Hn,Wr,Yr,Xr,ht,Gn,Zr,Kr,ea,ta,sa,ra,aa,ia,oa,la,ua,da,Cs,pa,Wn,Rt,js,Ht,Yn,ve=ae(()=>{ue();Rr();pe();gs="venio-demo-15-psychologue";st=qi(),bs=new Set,zn=()=>{try{localStorage.setItem(gs,JSON.stringify(st))}catch{}},wn=()=>bs.forEach(e=>e());zn();window.addEventListener("storage",e=>{if(!(e.key!==gs||!e.newValue))try{st=JSON.parse(e.newValue),wn()}catch{}});xe=(e,t)=>`${t}${++e.compteurs.id}`,se=(e,t)=>e.services.find(s=>s.id===t),X=(e,t)=>e.patients.find(s=>s.id===t);Dr=(e,t,s)=>{e.compteurs.facture++;let n=xe(e,"f");return e.factures.push({id:n,num:`AM-${A().slice(0,4)}-${String(e.compteurs.facture).padStart(4,"0")}`,patientId:t,rdvId:null,date:A(),statut:"a_regler",regleLe:null,moyen:null,paiements:[],...s}),n};_s=()=>({motifLong:"",naissance:null,profession:"",adresse:"",medecin:"",proche:null,intensite:2,conf:{partage:!1,rappel:"sms",son:!0}}),$t=(e,t,s)=>ne(n=>{let a=xe(n,t);return n[e].push({id:a,...s}),a}),He=(e,t,s)=>ne(n=>{Object.assign(n[e].find(a=>a.id===t),s)}),rt=(e,t)=>ne(s=>{s[e]=s[e].filter(n=>n.id!==t)}),Or=(e,t,s,n)=>n?He("notes",n,s):$t("notes","n",{patientId:e,rdvId:t,date:A(),...s}),Nr=e=>rt("notes",e);vt=(e,t,s,n,a)=>ne(r=>ft(r,e,t,s,n,a));Ur=(e,t)=>$t("humeurs","h",{patientId:e,date:A(),...t}),Jn=(e,t)=>He("humeurs",e,{partage:t}),Jr=e=>rt("humeurs",e);Br=(e,t)=>$t("pratiques","x",{patientId:e,date:A(),...t}),Hn=(e,t)=>He("pratiques",e,{partage:t});Wr=(e,t)=>He("objectifs",e,t),Yr=e=>rt("objectifs",e);Xr=e=>rt("partages",e);ht=(e,t,s={})=>$t("documents","d",{type:e,patientId:t,date:A(),partage:!1,...s}),Gn=(e,t)=>He("documents",e,t),Zr=e=>rt("documents",e),Kr=e=>He("documents",e,{signeLe:A()});ea=(e,t)=>He("factures",e,t),ta=({patientId:e,motif:t,montant:s})=>ne(n=>Dr(n,e,{motif:t,montant:s}));sa=(e,t,s)=>$t("taches","t",{texte:e,echeance:t,patientId:s||null,faite:!1}),ra=(e,t)=>He("taches",e,t),aa=e=>rt("taches",e),ia=(e,t)=>$t("questions","u",{initiales:e,texte:t,date:A(),traite:!1}),oa=(e,t)=>He("questions",e,t),la=e=>$t("formations","m",e),ua=e=>rt("formations",e);da=e=>rt("blocs",e),Cs=(e,t)=>e?He("modeles",e,t):$t("modeles","mo",t),pa=e=>rt("modeles",e);Wn=e=>ne(t=>{Object.assign(X(t,e),{statut:"actif",finLe:null})}),Rt=e=>ne(t=>Object.assign(t.reglages,e)),js=(e,t)=>ne(s=>Object.assign(se(s,e),t)),Ht=e=>{ne(t=>{t.session=e})},Yn=e=>e.partage?.humeur?{id:e.id,patientId:e.patientId,date:e.date,valeur:e.valeur,sommeil:e.sommeil,texte:e.partage.mot?e.texte:"",contextes:e.partage.contexte?e.contextes:[]}:null});function L(e,t){fa?.({texte:e,annuler:t,id:Math.random()})}function $a(){let[e,t]=b(null);return fa=t,ee(()=>{let s=a=>(a.split("#")[1]||"").split("/")[1]||"",n=a=>{s(a.oldURL)!==s(a.newURL)&&t(null)};return addEventListener("hashchange",n),()=>removeEventListener("hashchange",n)},[]),ee(()=>{if(!e)return;let s=setTimeout(()=>t(null),e.annuler?8e3:4500);return()=>clearTimeout(s)},[e?.id]),i`<div class="avis-zone" role="status" aria-live="polite">
    ${e&&i`<div class="avis" key=${e.id}>
      <span>${e.texte}</span>
      ${e.annuler&&i`<button type="button" onClick=${()=>{e.annuler(),t({texte:"Modification annulée.",id:Math.random()})}}>Annuler</button>`}
    </div>`}
  </div>`}function me({titre:e,fermer:t,children:s,large:n}){let a=tt(null);return ee(()=>{let r=a.current,o=document.activeElement;return r.open||r.showModal(),()=>{r.open&&r.close(),o?.isConnected&&o.focus()}},[]),i`<dialog ref=${a} class=${n?"fenetre fenetre--large":"fenetre"} aria-label=${e}
    onCancel=${r=>{r.preventDefault(),t()}}
    onClick=${r=>{r.target===a.current&&t()}}>
    <div class="fenetre__corps">
      <header class="fenetre__tete">
        <h2>${e}</h2>
        <button type="button" class="rond" aria-label="Fermer" onClick=${t}>×</button>
      </header>
      ${s}
    </div>
  </dialog>`}function ge({titre:e,texte:t,action:s="Confirmer",danger:n,oui:a,fermer:r}){return i`<${me} titre=${e} fermer=${r}>
    <p>${t}</p>
    <div class="actions">
      <button type="button" class="btn" onClick=${r}>Retour</button>
      <button type="button" class=${n?"btn btn--danger":"btn btn--plein"} onClick=${()=>{a(),r()}}>${s}</button>
    </div>
  <//>`}function k({libelle:e,erreur:t,aide:s,children:n}){return i`<div class=${t?"champ champ--erreur":"champ"}>
    <label><span class="champ__nom">${e}</span>${n}</label>
    ${s&&i`<span class="champ__aide">${s}</span>`}
    ${t&&i`<span class="champ__erreur" role="alert">${t}</span>`}
  </div>`}function bt({valeur:e,changer:t}){let s=e.jours||[];return i`<fieldset class="prefs">
    <legend>Jours qui conviennent</legend>
    <div class="puces">
      ${Object.entries(ze).map(([n,a])=>i`<button type="button" class="puce" aria-pressed=${s.includes(+n)}
        onClick=${()=>t({...e,jours:s.includes(+n)?s.filter(r=>r!==+n):[...s,+n]})}>${a}</button>`)}
    </div>
    <div class="duo">
      <${k} libelle="Moment préféré">
        <select value=${e.moment} onChange=${n=>t({...e,moment:n.target.value})}>
          ${Object.entries(ct).map(([n,a])=>i`<option value=${n}>${a}</option>`)}
        </select>
      <//>
      <${k} libelle="Lieu préféré">
        <select value=${e.mode} onChange=${n=>t({...e,mode:n.target.value})}>
          <option value="cabinet">Au cabinet</option>
          <option value="distance">À distance</option>
        </select>
      <//>
    </div>
  </fieldset>`}function Bt({compact:e}){return i`<aside class=${e?"urgences urgences--compact":"urgences"} aria-label="Numéros d’urgence">
    <p><strong>La messagerie ne sert pas aux urgences.</strong> Les réponses arrivent sous deux jours ouvrés.</p>
    <ul>
      <li><a href="tel:15"><b>15</b> SAMU</a></li>
      <li><a href="tel:112"><b>112</b> Urgences</a></li>
      <li><a href="tel:3114"><b>3114</b> Prévention du suicide, jour et nuit</a></li>
    </ul>
  </aside>`}function gt({face:e,dans:t}){let[s,n]=b(!1);return i`<div class=${t?"faces faces--page":"faces"} role="group" aria-label="Faces de la démonstration">
    ${[["site","#/","Site"],["client","#/client","Espace patient"],["gestion","#/gestion","Gestion"]].map(([a,r,o])=>i`<a href=${r} aria-current=${e===a?"page":null}>${o}</a>`)}
    <button type="button" class="faces__raz" title="Réinitialiser la démonstration" aria-label="Réinitialiser la démonstration" onClick=${()=>n(!0)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    ${s&&i`<${ge} titre="Réinitialiser la démonstration" texte="Les données reviennent au jeu d’exemple. Vos essais seront effacés." action="Réinitialiser" danger oui=${()=>{Fn(),L("Démonstration réinitialisée.")}} fermer=${()=>n(!1)} />`}
  </div>`}var Ie,fa,Dt,$e=ae(()=>{ue();ve();pe();Ie=e=>{location.hash=e},fa=null;Dt=e=>{let t={};return e.prenom?.trim()||(t.prenom="Indiquez un prénom."),e.nom?.trim()||(t.nom="Indiquez un nom."),/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email?.trim()||"")||(t.email="Adresse e-mail attendue, par exemple prenom@courrier.example."),/^[\d\s.+-]{10,}$/.test(e.tel?.trim()||"")||(t.tel="Numéro à 10 chiffres."),t}});function At({valeur:e}){return i`<span class="perles" role="img" aria-label=${`Humeur ${Gt(e).toLowerCase()}, ${e} sur 5`}>${[1,2,3,4,5].map(t=>i`<i class=${t<=e?"pleine":""}></i>`)}</span>`}function fn({etat:e,dur:t,saufRdv:s,choisir:n,valeur:a}){let r=[];for(let d=0;d<60&&r.length<10;d++){let l=D(A(),d),m=an(e,l,t,{saufRdv:s});m.length&&r.push({date:l,libres:m})}let[o,u]=b(a?.date),c=r.find(d=>d.date===o)||r[0];return c?i`<div class="creneaux">
    <${k} libelle="Jour">
      <select value=${c.date} onChange=${d=>{u(d.target.value),n(null)}}>
        ${r.map(d=>i`<option value=${d.date}>${V(B(d.date))}</option>`)}
      </select>
    <//>
    <div class="heures" role="group" aria-label="Horaires libres">
      ${c.libres.map(d=>i`<button type="button" aria-pressed=${a?.date===c.date&&a?.t===d} onClick=${()=>n({date:c.date,t:d})}>${z(d)}</button>`)}
    </div>
  </div>`:i`<p class="vide">Aucun créneau libre pour l’instant.</p>`}function Wt({messages:e,moi:t,ouvrirPj:s}){return e.length?i`<ol class="fil" ref=${n=>n&&(n.scrollTop=n.scrollHeight)}>
    ${e.map(n=>i`<li class=${n.de===t?"de-moi":""}>
      <p>${n.texte}</p>
      ${n.pj&&i`<button type="button" class="piece" onClick=${()=>s?.(n.pj)}><${Fi} /> ${n.pj.type==="ressource"?Qe(n.pj.id)?.titre:Me[n.pj.id]||"Document"}</button>`}
      <small>${de(n.date)}, ${z(n.t)}${n.de===t?n.lu?" · lu":" · envoyé":""}</small>
    </li>`)}
  </ol>`:i`<p class="vide">Aucun message pour l’instant.</p>`}function Ve({etat:e,doc:t,fermer:s,actions:n}){let a=e.patients.find(l=>l.id===t.patientId),r=a?J(a):t.destinataire||"",o=t.confrereId&&Xe(t.confrereId),u=e.factures.filter(l=>l.patientId===t.patientId&&l.statut!=="annulee").flatMap(l=>[...l.paiements||[],...l.statut==="reglee"?[{date:l.regleLe,montant:l.montant-(l.paiements||[]).reduce((m,p)=>m+p.montant,0),moyen:l.moyen}]:[]].map(m=>({...m,num:l.num}))).filter(l=>l.date.startsWith(t.annee||t.date.slice(0,4))).sort((l,m)=>l.date.localeCompare(m.date)),c=e.rdv.filter(l=>l.patientId===t.patientId&&l.statut==="honore"),d=Me[t.type];return i`<${me} titre=${d} fermer=${s} large>
    <article class="doc">
      <${ha} etat=${e} droite=${i`Paris, le ${_e(t.date)}<br />${o?i`<strong>${o.nom}</strong><br />${o.role}<br />${o.adresse}`:r}`} />
      <h3>${d}</h3>
      ${t.type==="cadre"&&i`
        <p>Ce document précise le cadre des séances entre ${r} et ${e.reglages.praticienne}, psychologue.</p>
        <p><strong>Confidentialité.</strong> Ce qui est dit en séance relève du secret professionnel. Il ne peut être levé qu’en cas de danger grave pour la personne ou pour autrui, et dans les cas prévus par la loi.</p>
        <p><strong>Durée et honoraires.</strong> ${e.services.map(l=>`${l.nom} : ${l.duree} min, ${O(l.prix)}`).join(" · ")}.</p>
        <p><strong>Annulation.</strong> Toute séance peut être déplacée ou annulée sans frais jusqu’à ${e.reglages.delaiAnnulation} heures avant. Passé ce délai, elle reste due.</p>
        <p><strong>Vos données.</strong> Les notes de séance sont conservées par la psychologue seule. Le journal de votre espace ne lui est visible que pour ce que vous choisissez de partager. Vous pouvez demander une copie ou l’effacement de vos données.</p>
        <p><strong>Liberté d’arrêt.</strong> Vous pouvez interrompre le suivi à tout moment.</p>
        <p class="doc__signature">${t.signeLe?`Lu et accepté par ${r}, le ${_e(t.signeLe)} (signature simulée).`:"En attente de signature."}</p>`}
      ${t.type==="accord_parental"&&i`
        <p>Nous soussignés, titulaires de l’autorité parentale, autorisons ${a?.prenom} ${a?.nom}, ${a?.naissance?`${Pn(a.naissance)} ans`:"mineur"}, à être reçu par ${e.reglages.praticienne}, psychologue.</p>
        <p>Nous acceptons que le contenu des séances reste confidentiel. La psychologue nous informe si la sécurité de notre enfant est en jeu, après le lui avoir dit.</p>
        <p class="doc__signature">${t.signeLe?`Signé par les deux parents le ${_e(t.signeLe)} (simulé).`:"En attente de signature."}</p>`}
      ${t.type==="attestation_suivi"&&i`
        <p>Je soussignée ${e.reglages.praticienne}, psychologue, atteste recevoir ${r} dans le cadre d’un suivi psychologique depuis le ${_e(a.depuis)}. ${c.length} séances ont eu lieu à ce jour.</p>
        <p>Attestation établie à sa demande, pour faire valoir ce que de droit. Elle ne mentionne aucune information clinique.</p>
        <p class="doc__signature">${e.reglages.praticienne} · ${e.reglages.adeli}</p>`}
      ${t.type==="attestation_paiement"&&i`
        <p>J’atteste avoir reçu de ${r} les règlements suivants au titre de l’année ${t.annee}.</p>
        <table><thead><tr><th>Date</th><th>Facture</th><th>Moyen</th><th>Montant</th></tr></thead>
          <tbody>${u.map(l=>i`<tr><td>${he(l.date)}</td><td>${l.num}</td><td>${l.moyen}</td><td>${O(l.montant)}</td></tr>`)}</tbody>
          <tfoot><tr class="total"><td colspan="3">Total réglé en ${t.annee}</td><td>${O(u.reduce((l,m)=>l+m.montant,0))}</td></tr></tfoot></table>
        <p class="doc__signature">${e.reglages.praticienne} · ${e.reglages.adeli}</p>`}
      ${(t.type==="bilan"||t.type==="orientation")&&i`
        ${t.type==="orientation"&&o&&i`<p>Chère consœur, cher confrère,</p>`}
        ${(t.texte||"").split(`
`).map(l=>i`<p>${l}</p>`)}
        ${t.type==="bilan"&&i`<p>Séances réalisées : ${c.length}, depuis le ${_e(a.depuis)}.</p>`}
        <p class="doc__signature">${e.reglages.praticienne}, psychologue</p>`}
      <p class="doc__mention">Document de démonstration, sans valeur juridique ni médicale.</p>
    </article>
    <div class="actions">${n}<button type="button" class="btn" onClick=${s}>Fermer</button><button type="button" class="btn btn--plein" onClick=${()=>window.print()}>Imprimer ou PDF</button></div>
  <//>`}function Yt({etat:e,f:t,nom:s,fermer:n}){return i`<${me} titre=${`Facture ${t.num}`} fermer=${n} large>
    <article class="doc">
      <${ha} etat=${e} droite=${i`<strong>${t.num}</strong><br />${_e(t.date)}<br />Pour ${s}`} />
      <table><thead><tr><th>Désignation</th><th>Montant</th></tr></thead>
        <tbody><tr><td>${t.motif}, ${he(t.date)}</td><td>${O(t.montant)}</td></tr></tbody>
        <tfoot><tr><td>Total hors taxe</td><td>${O(t.montant)}</td></tr><tr><td>TVA</td><td>${O(0)}</td></tr><tr class="total"><td>Total TTC</td><td>${O(t.montant)}</td></tr>
        ${(t.paiements||[]).map(a=>i`<tr><td>Versement du ${he(a.date)}, ${a.moyen.toLowerCase()}</td><td>${O(a.montant)}</td></tr>`)}
        <tr><td>Déjà réglé</td><td>${O(Fe(t))}</td></tr><tr><td>Reste dû</td><td>${O(oe(t))}</td></tr></tfoot></table>
      <p class="doc__mention">TVA non applicable, article 261-4-1° du code général des impôts. ${t.statut==="reglee"?`Réglée le ${_e(t.regleLe)} (${t.moyen.toLowerCase()}).`:t.statut==="annulee"?"Facture annulée.":"En attente de règlement."}</p>
      <p class="doc__mention">Document de démonstration, sans valeur comptable.</p>
    </article>
    <div class="actions"><button type="button" class="btn" onClick=${n}>Fermer</button><button type="button" class="btn btn--plein" onClick=${()=>window.print()}>Imprimer ou PDF</button></div>
  <//>`}function Qt({id:e,fermer:t}){let s=Qe(e);return i`<${me} titre=${s.titre} fermer=${t} large>
    <p class="note">${s.genre} · ${s.lecture} de lecture</p>
    <div class="lecture">${s.texte.map(n=>i`<p>${n}</p>`)}</div>
    <div class="actions"><button type="button" class="btn" onClick=${t}>Fermer</button></div>
  <//>`}function Xt({entrees:e,jours:t=56,label:s="Humeur et sommeil"}){let[n,a]=b(null),r=D(A(),-t+1),o=e.filter(p=>p.date>=r).slice().sort((p,h)=>p.date.localeCompare(h.date));if(o.length<2)return i`<p class="vide">Encore trop peu d’entrées pour dessiner une tendance.</p>`;let u=640,c=170,d=p=>10+(ie(p)-ie(r))/864e5/(t-1)*(u-20),l=p=>14+(5-p)*28,m=o.map((p,h)=>`${h?"L":"M"}${d(p.date).toFixed(1)} ${l(p.valeur).toFixed(1)}`).join(" ");return i`<figure class="tendance">
    <svg viewBox=${`0 0 ${u} ${c}`} role="img" aria-label=${s}>
      ${[1,3,5].map(p=>i`<line x1="0" x2=${u} y1=${l(p)} y2=${l(p)} class="tendance__grille" />`)}
      ${o.map(p=>p.sommeil?i`<rect x=${d(p.date)-3} width="6" y=${c-(p.sommeil-3)*9} height=${(p.sommeil-3)*9} rx="3" class="tendance__sommeil" />`:null)}
      <path d=${m} class="tendance__ligne" />
      ${o.map(p=>i`<circle cx=${d(p.date)} cy=${l(p.valeur)} r="4.5" class="tendance__point" onPointerEnter=${()=>a(p)} onClick=${()=>a(p)} />`)}
    </svg>
    <figcaption><span><i class="cle cle--ligne"></i> humeur</span><span><i class="cle cle--sommeil"></i> sommeil</span><span class="tendance__lu">${n?`${V(de(n.date))} : ${Gt(n.valeur).toLowerCase()}${n.sommeil?`, ${String(n.sommeil).replace(".",",")} h de sommeil`:""}`:`${he(r)} à aujourd’hui`}</span></figcaption>
  </figure>`}var Ze,Gt,Fi,Me,ha,Pe=ae(()=>{ue();pe();$e();Je();Ze=[["Très basse",1],["Basse",2],["Moyenne",3],["Bonne",4],["Très bonne",5]],Gt=e=>Ze[e-1][0];Fi=()=>i`<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M20 11.5l-7.8 7.8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4l7.5-7.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,Me={cadre:"Cadre des séances",attestation_suivi:"Attestation de suivi",attestation_paiement:"Attestation de paiement",bilan:"Bilan de fin de suivi",orientation:"Courrier d’orientation",accord_parental:"Accord des parents"},ha=({etat:e,droite:t})=>i`<header class="doc__entete">
  <div><strong>Cabinet Amarelle</strong><br />${e.reglages.praticienne}, psychologue<br />${e.reglages.adresse}<br />${e.reglages.email} · ${e.reglages.tel}</div>
  <div>${t}</div>
</header>`});function ba({etat:e,v:t}){let n=t.seances.filter(f=>f.statut==="prevu"&&!be(f))[0],a=t.seances.filter(f=>f.statut==="honore"),r=n&&t.preparations.find(f=>f.rdvId===n.id),o=t.documents.filter(f=>"signeLe"in f&&!f.signeLe),u=t.factures.filter(f=>f.statut==="a_regler"),c=t.partages.filter(f=>!f.lu),d=t.syntheses[0],l=t.messages.filter(f=>f.de==="cabinet").at(-1),m=D(A(),-6),p=t.pratiques.filter(f=>f.date>=m),h=t.objectifs.filter(f=>f.statut==="en_cours"),C=[...o.map(f=>({t:`Signer : ${Me[f.type].toLowerCase()}`,h:"#/client/factures",a:"Lire et signer"})),n&&!r&&{t:"Préparer la prochaine séance, si vous le souhaitez",h:"#/client/seances",a:"Préparer"},u.length&&{t:`${u.length} facture${u.length>1?"s":""} à régler, ${O(u.reduce((f,v)=>f+oe(v),0))}`,h:"#/client/factures",a:"Voir"},c.length&&{t:`À lire : ${Qe(c[0].ressourceId).titre.toLowerCase()}`,h:"#/client/ressources/"+c[0].ressourceId,a:"Ouvrir"}].filter(Boolean);return i`
    <section class="aube" data-pose="0.62,0.17,0.14,0.1,0.0" data-pose-m="0.45,0.25,0.085,0.06,0.08">
      <div class="aube__texte">
        <h1>Bonjour ${t.moi.prenom}</h1>
        <p class="aube__ou">${t.moi.statut==="pause"?"Votre suivi est en pause. La porte reste ouverte.":a.length<4?`Vous commencez : ${a.length} séance${a.length>1?"s":""} ${a.length>1?"ont":"a"} eu lieu.`:`${a.length} séances ensemble depuis ${new Intl.DateTimeFormat("fr-FR",{month:"long",year:"numeric"}).format(new Date(t.moi.depuis+"T12:00"))}.`}</p>
        ${n?i`<div class="aube__seance">
          <p>Prochaine séance <strong>${V(B(n.date))} à ${z(n.t)}</strong><br />${se(e,n.serviceId).nom}, ${fe(n.dur)}, ${ye[n.mode].toLowerCase()}</p>
          <div class="actions actions--gauche"><a class="btn btn--plein" href="#/client/seances">Préparer ou déplacer</a><a class="btn" href="#/client/exercices/respiration">Respirer une minute</a></div>
        </div>`:i`<div class="aube__seance"><p>Aucune séance prévue pour l’instant.</p><div class="actions actions--gauche"><a class="btn btn--plein" href="#/client/seances">Réserver</a></div></div>`}
      </div>
    </section>

    <div class="accueil-suite">
      <section class="feuille">
        <h2>Ce qui vous attend</h2>
        ${C.length?i`<ul class="liste">${C.map(f=>i`<li><span>${f.t}</span><a class="btn btn--petit" href=${f.h}>${f.a}</a></li>`)}</ul>`:i`<p class="vide">Rien pour le moment. Prenez le temps.</p>`}
        <h3>Vos exercices de la semaine</h3>
        ${t.assignations.length?i`<ul class="liste">${t.assignations.map(f=>{let v=p.filter($=>$.exo===f.exo).length;return i`<li><span><b>${qe(f.exo).nom}</b><small>${f.consigne} ${v?`Fait ${v} fois cette semaine.`:""}</small></span><a class="btn btn--petit" href=${"#/client/exercices/"+f.exo}>Commencer</a></li>`})}</ul>`:i`<p class="vide">Aucun exercice proposé pour l’instant. <a href="#/client/exercices">La bibliothèque</a> reste ouverte.</p>`}
      </section>
      <section class="feuille feuille--claire">
        <h2>Ce qu’on a retenu</h2>
        ${d?i`<p class="retenu">${d.texte}</p><p><b>À essayer.</b> ${d.aFaire}</p><p class="note">Séance du ${B(d.date)}. Écrit pour vous par ${e.reglages.praticienne}.</p>`:i`<p class="vide">Après vos premières séances, l’essentiel s’écrira ici.</p>`}
        ${l&&i`<h3>Dernier message</h3><a class="dernier" href="#/client/messages"><b>${e.reglages.praticienne}</b><span>${l.texte}</span><small>${de(l.date)}${l.lu?"":" · nouveau"}</small></a>`}
      </section>
      <section class="feuille feuille--large">
        <header class="feuille__tete"><h2>Ces dernières semaines</h2><a class="lien" href="#/client/journal">Noter aujourd’hui</a></header>
        <${Xt} entrees=${t.humeurs} jours=${42} />
      </section>
      <section class="feuille">
        <h2>Vos objectifs</h2>
        ${h.length?i`<ul class="progressions">${h.map(f=>{let v=f.evals.at(-1)?.v||0;return i`<li><a href="#/client/objectifs"><span>${f.titre}</span><${At} valeur=${Math.max(1,v)} /></a></li>`})}</ul>`:i`<p class="vide">Ils se posent ensemble, au fil des premières séances.</p>`}
        <p class="note">Suivi ouvert il y a ${je(t.moi.depuis)} jours.</p>
      </section>
    </div>`}var ga=ae(()=>{ue();ve();pe();Je();Pe();$e()});function Vi({etat:e,seance:t,fermer:s}){let[n,a]=b(null);return i`<${me} titre="Déplacer la séance" fermer=${s}>
    <p>Actuellement ${B(t.date)} à ${z(t.t)}.</p>
    <${fn} etat=${e} dur=${t.dur} saufRdv=${t.id} valeur=${n} choisir=${a} />
    <div class="actions">
      <button type="button" class="btn" onClick=${s}>Retour</button>
      <button type="button" class="btn btn--plein" disabled=${!n} onClick=${()=>{try{let{annuler:r}=qr(t.id,n.date,n.t);L(`Séance déplacée au ${B(n.date)} à ${z(n.t)}.`,r)}catch(r){L(r.message)}s()}}>Valider ce créneau</button>
    </div>
  <//>`}function Ui({etat:e,moi:t,fermer:s}){let[n,a]=b("suivi"),[r,o]=b(t.prefs.mode),[u,c]=b(null),d=se(e,n);return i`<${me} titre="Réserver une séance" fermer=${s}>
    <div class="duo">
      <${k} libelle="Séance"><select value=${n} onChange=${l=>{a(l.target.value),c(null)}}>${e.services.filter(l=>l.id!=="premier").map(l=>i`<option value=${l.id}>${l.nom}, ${O(l.prix)}</option>`)}</select><//>
      <${k} libelle="Lieu"><select value=${r} onChange=${l=>o(l.target.value)}><option value="cabinet">Au cabinet</option><option value="distance">À distance</option></select><//>
    </div>
    <${fn} etat=${e} dur=${d.duree} valeur=${u} choisir=${c} />
    <div class="actions">
      <button type="button" class="btn" onClick=${s}>Retour</button>
      <button type="button" class="btn btn--plein" disabled=${!u} onClick=${()=>{try{let{annuler:l}=Pr(t.id,{...u,serviceId:n,mode:r});L(`Séance réservée ${B(u.date)} à ${z(u.t)}.`,l)}catch(l){L(l.message)}s()}}>Réserver</button>
    </div>
  <//>`}function Ji({etat:e,v:t,fermer:s}){let[n,a]=b(0);ee(()=>{if(n<1||n>3)return;let o=setTimeout(()=>a(n+1),1100);return()=>clearTimeout(o)},[n]);let r=["Micro","Image","Connexion"];return i`<${me} titre="Salle à distance" fermer=${s} large>
    <p class="simule">Séance simulée : aucune caméra ni aucun micro ne sont activés.</p>
    <div class=${"salle"+(n>=5?" salle--ouverte":"")}>
      <span class="salle__rond">${n>=4?De({prenom:"Noémie",nom:"Vasseur"}):De(t.moi)}</span>
      <p role="status">${n===0?"Installez-vous au calme.":n<4?"Vérification en cours…":n===4?`${e.reglages.praticienne} a été prévenue. Prenez un instant pour souffler.`:"La séance commence."}</p>
      ${n>=4&&i`<span class="salle__moi">${De(t.moi)}</span>`}
    </div>
    <ul class="controles">${r.map((o,u)=>i`<li class=${n>u+1?"ok":""}>${o} : ${n>u+1?"prêt":"à vérifier"}</li>`)}</ul>
    <div class="actions">
      <button type="button" class="btn" onClick=${s}>${n>=5?"Quitter la séance":"Fermer"}</button>
      ${n===0&&i`<button type="button" class="btn btn--plein" onClick=${()=>a(1)}>Tester et entrer</button>`}
      ${n===4&&i`<button type="button" class="btn btn--plein" onClick=${()=>a(5)}>Rejoindre</button>`}
    </div>
  <//>`}function Hi({v:e,seance:t}){let s=e.preparations.find(d=>d.rdvId===t.id),[n,a]=b(s?.sujets||[]),[r,o]=b(s?.texte||""),[u,c]=b(s?s.partage:e.moi.conf.partage);return i`<form class="feuille" onSubmit=${d=>{d.preventDefault();let{annuler:l}=Hr(e.moi.id,t.id,{sujets:n,texte:r.trim(),partage:u});L(u?"Enregistré et partagé avec le cabinet.":"Enregistré pour vous seul.",l)}}>
    <h2>Préparer cette séance</h2>
    <p class="note">Ce dont vous aimeriez parler. Rien n’est obligatoire.</p>
    <div class="puces">${Oi.map(d=>i`<button type="button" class="puce" aria-pressed=${n.includes(d)} onClick=${()=>a(n.includes(d)?n.filter(l=>l!==d):[...n,d])}>${d}</button>`)}</div>
    <${k} libelle="En quelques mots"><textarea rows="4" value=${r} onInput=${d=>o(d.target.value)}></textarea><//>
    <label class="interrupteur"><input type="checkbox" role="switch" checked=${u} onChange=${d=>c(d.target.checked)} /><span>Le montrer à la psychologue avant la séance</span></label>
    <div class="actions"><button class="btn btn--plein" disabled=${!n.length&&!r.trim()}>Enregistrer</button></div>
    ${s&&i`<p class="note">Enregistré ${s.partage?"et partagé":"pour vous seul"}.</p>`}
  </form>`}function _a({etat:e,v:t}){let[s,n]=b(null),[a,r]=b(null),[o,u]=b(!1),[c,d]=b(!1),[l,m]=b(null),[p,h]=b(!1),C=t.seances.filter(M=>M.statut==="prevu"&&!be(M)),f=t.seances.filter(M=>be(M)||M.statut!=="prevu").filter(M=>M.date<=C[0]?.date||!C[0]).reverse(),v=e.reglages.delaiAnnulation,$=C[0],_=M=>t.syntheses.find(j=>j.rdvId===M);return i`
    <header class="titre-vue"><h1>Mes séances</h1><button type="button" class="btn btn--plein" onClick=${()=>u(!0)}>Réserver</button></header>
    <div class="deux">
      <div class="pile">
        ${$?i`<section class="feuille feuille--nuit">
          <h2>Votre prochaine séance</h2>
          <p class="grande-date">${V(B($.date))}<br /><strong>${z($.t)}</strong></p>
          <p>${se(e,$.serviceId).nom}, ${fe($.dur)}, ${ye[$.mode].toLowerCase()}, ${O(se(e,$.serviceId).prix)}.</p>
          <div class="actions actions--gauche">
            ${$.mode==="distance"&&i`<button type="button" class="btn btn--aube" onClick=${()=>d(!0)}>Ouvrir la salle</button>`}
            <button type="button" class=${$.mode==="distance"?"btn btn--clair":"btn btn--aube"} disabled=${!kn(e,$)} onClick=${()=>n($)}>Déplacer</button>
            <button type="button" class="btn btn--clair" onClick=${()=>r($)}>Annuler la séance</button>
          </div>
          ${!kn(e,$)&&i`<p class="note">Moins de ${v} h avant : le déplacement n’est plus possible et une annulation laisse la séance due.</p>`}
        </section>`:i`<section class="feuille"><h2>Aucune séance prévue</h2><p>Choisissez un créneau quand vous le souhaitez.</p></section>`}
        ${$&&i`<section class="feuille">
          <h2>${$.mode==="cabinet"?"Venir au cabinet":"À distance"}</h2>
          ${$.mode==="cabinet"?i`<${Bi} /><p>${e.reglages.adresse}. Métro Glacière, ligne 6. Porte bleue, deuxième étage avec ascenseur.</p>`:i`<p>Un endroit calme, un casque si possible, et de quoi boire. La salle s’ouvre dix minutes avant.</p><button type="button" class="btn" onClick=${()=>d(!0)}>Essayer la salle</button>`}
        </section>`}
        ${C.length>1&&i`<section class="feuille"><h2>Ensuite</h2><ul class="liste">${C.slice(1,6).map(M=>i`<li>
          <span><b>${V(Z(M.date))}</b><small>${z(M.t)}, ${ye[M.mode].toLowerCase()}</small></span>
          <span class="liste__actions"><button type="button" class="lien" disabled=${!kn(e,M)} onClick=${()=>n(M)}>Déplacer</button><button type="button" class="lien lien--doux" onClick=${()=>r(M)}>Annuler</button></span>
        </li>`)}</ul></section>`}
      </div>
      <div class="pile">
        ${$&&i`<${Hi} key=${$.id} v=${t} seance=${$} />`}
        <section class="feuille">
          <h2>Les séances passées</h2>
          ${f.length?i`<ol class="chemin">${f.slice(0,p?200:8).map((M,j)=>{let E=_(M.id);return i`<li class=${M.statut}>
              ${(j===0||f[j-1].date.slice(0,7)!==M.date.slice(0,7))&&i`<h3>${V(nt(M.date.slice(0,7)))}</h3>`}
              <div><b>${V(Z(M.date))}</b><span>${Ni[M.statut]}</span>
              ${E&&i`<button type="button" class="lien" aria-expanded=${l===M.id} onClick=${()=>m(l===M.id?null:M.id)}>${l===M.id?"Refermer":"Ce qu’on a retenu"}</button>`}</div>
              ${E&&l===M.id&&i`<blockquote>${E.texte}<br /><b>À essayer.</b> ${E.aFaire}</blockquote>`}
            </li>`})}</ol>
          ${f.length>8&&i`<button type="button" class="lien" onClick=${()=>h(!p)}>${p?"Réduire":`Tout voir (${f.length})`}</button>`}`:i`<p class="vide">Pas encore de séance passée.</p>`}
        </section>
      </div>
    </div>
    ${c&&i`<${Ji} etat=${e} v=${t} fermer=${()=>d(!1)} />`}
    ${s&&i`<${Vi} etat=${e} seance=${s} fermer=${()=>n(null)} />`}
    ${a&&i`<${ge} titre="Annuler cette séance" action="Annuler la séance" danger
      texte=${St(a.date,a.t)>=v?`Vous êtes à plus de ${v} h : l’annulation est sans frais et le créneau est libéré.`:`Vous êtes à moins de ${v} h : la séance du ${B(a.date)} reste due (${O(se(e,a.serviceId).prix)}).`}
      oui=${()=>{let{res:M,annuler:j}=kr(a.id);L(M==="annule"?"Séance annulée, sans frais.":"Séance annulée. Elle reste due.",j)}}
      fermer=${()=>r(null)} />`}
    ${o&&i`<${Ui} etat=${e} moi=${t.moi} fermer=${()=>u(!1)} />`}`}var Oi,Ni,Bi,xa=ae(()=>{ue();ve();pe();$e();Pe();Oi=["Le travail","Le sommeil","La famille","Le couple","Un événement récent","Un progrès à raconter","Le collège","Une question sur le suivi"],Ni={honore:"Faite",absent:"Absence",annule:"Annulée",annule_tardif:"Annulée tard, due",prevu:"Passée"};Bi=()=>i`<svg class="plan" viewBox="0 0 320 150" role="img" aria-label="Plan d’accès : passage des Tanneurs, entre le métro Glacière et le boulevard">
  <rect width="320" height="150" rx="14" class="plan__fond" />
  <path d="M0 108H320M60 0V150M228 0V150" class="plan__rue" /><path d="M60 58H228" class="plan__passage" />
  <circle cx="60" cy="108" r="9" class="plan__metro" /><text x="74" y="126">Métro Glacière</text>
  <circle cx="160" cy="58" r="10" class="plan__ici" /><text x="120" y="38">8, passage des Tanneurs</text>
  <text x="236" y="126">bd Arago</text>
</svg>`});function Ls(e){let[t,s]=b(0);return ee(()=>{if(!e)return;let n=performance.now(),a=setInterval(()=>{let r=performance.now();s(o=>o+(r-n)/1e3),n=r},100);return()=>clearInterval(a)},[e]),[t,()=>s(0)]}function Wi({fini:e}){let[t,s]=b("calme"),[n,a]=b(3),[r,o]=b(!1),[u,c]=Ls(r),d=ps.find(j=>j.id===t),l=d.temps.reduce((j,[,E])=>j+E,0),m=u%l,p=0;for(;m>=d.temps[p][1];)m-=d.temps[p][1],p++;let[h,C]=d.temps[p],f=m/C,v=.5-.5*Math.cos(Math.PI*f),$=h==="Inspirez"?v:h==="Expirez"?1-v:h==="Gardez"?1:0,_=u>=n*60;ee(()=>{_&&r&&(o(!1),e(n))},[_]);let M=j=>{o(!1),c(),j()};return i`<div class="jeu jeu--souffle">
    <div class="bascule" role="group" aria-label="Rythme">${ps.map(j=>i`<button type="button" aria-pressed=${j.id===t} onClick=${()=>M(()=>s(j.id))}>${j.nom}</button>`)}</div>
    <p class="note">${d.detail}</p>
    <div class="bulle-zone"><div class="bulle" style=${{"--s":r||u?$:.35}}></div>
      <p class="bulle__mot" aria-live="polite">${r?h:u?"En pause":"Prêt"}<small>${r?Math.max(1,Math.ceil(C-m)):""}</small></p></div>
    <p class="jeu__temps">${Gi(Math.max(0,n*60-u))}</p>
    <div class="actions actions--centre">
      <div class="bascule" role="group" aria-label="Durée">${[1,3,5].map(j=>i`<button type="button" aria-pressed=${j===n} onClick=${()=>M(()=>a(j))}>${j} min</button>`)}</div>
      <button type="button" class="btn btn--plein" onClick=${()=>o(!r)}>${r?"Pause":u?"Reprendre":"Commencer"}</button>
      ${u>15&&i`<button type="button" class="btn" onClick=${()=>{o(!1),e(Math.max(1,Math.round(u/60)))}}>Terminer</button>`}
    </div>
  </div>`}function Qi({fini:e}){let[t,s]=b(0),[n,a]=b([]),[r,o]=b(""),[u,c,d]=Yi[t],l=n.length>=u,m=p=>p&&!l&&!n.includes(p)&&a([...n,p]);return i`<div class="jeu">
    <p class="jeu__pas">Étape ${t+1} sur 5</p>
    <h3 class="jeu__question">${u} ${c}</h3>
    <div class="galets" aria-label=${`${n.length} sur ${u}`}>${Array.from({length:u},(p,h)=>i`<span class=${h<n.length?"pris":""}>${n[h]||""}</span>`)}</div>
    <div class="puces puces--centre">${d.map(p=>i`<button type="button" class="puce" aria-pressed=${n.includes(p)} onClick=${()=>n.includes(p)?a(n.filter(h=>h!==p)):m(p)}>${p}</button>`)}</div>
    <form class="ajout" onSubmit=${p=>{p.preventDefault(),m(r.trim()),o("")}}>
      <input aria-label="Autre chose" placeholder="Autre chose" value=${r} onInput=${p=>o(p.target.value)} /><button class="btn" disabled=${!r.trim()||l}>Ajouter</button>
    </form>
    <div class="actions actions--centre"><button type="button" class="btn btn--plein" onClick=${()=>{if(t===4)return e(4);s(t+1),a([])}}>${t===4?"Terminer":l?"Sens suivant":"Passer"}</button></div>
  </div>`}function Xi({fini:e}){let[t,s]=b(!1),[n,a]=Ls(t),[r,o]=b(0),u=60,c=Math.min(_t.length-1,r+Math.floor(n/u));return ee(()=>{r+n/u>=_t.length&&t&&(s(!1),e(_t.length))},[Math.floor(n)]),i`<div class="jeu jeu--soir">
    <ol class="corps" aria-hidden="true">${_t.map(([d],l)=>i`<li class=${l===c?"ici":l<c?"fait":""}>${d}</li>`)}</ol>
    <div>
      <h3 class="jeu__question">${_t[c][0]}</h3>
      <p class="jeu__texte" aria-live="polite">${_t[c][1]}</p>
      <div class="jauge"><i style=${{width:`${n%u/u*100}%`}}></i></div>
      <div class="actions actions--gauche">
        <button type="button" class="btn btn--plein" onClick=${()=>s(!t)}>${t?"Pause":n?"Reprendre":"Commencer"}</button>
        <button type="button" class="btn" onClick=${()=>{if(c===_t.length-1)return s(!1),e(Math.max(1,Math.round(n/60+r)));o(c+1),a()}}>${c===_t.length-1?"Terminer":"Zone suivante"}</button>
      </div>
      <p class="note">Une minute par zone. Vous pouvez avancer à votre rythme.</p>
    </div>
  </div>`}function Zi({fini:e}){let[t,s]=b([{t:"La réunion de la semaine",c:""},{t:"L’humeur des autres",c:""},{t:"Mon heure de coucher",c:""}]),[n,a]=b(""),r=(c,d)=>s(t.map((l,m)=>m===c?{...l,c:d}:l)),o=(c,d)=>i`<section class=${"tri__col tri__col--"+c}><h4>${d}</h4>
    <ul>${t.map((l,m)=>l.c===c&&i`<li><button type="button" onClick=${()=>r(m,"")} aria-label=${`${l.t}, retirer de la colonne`}>${l.t}</button></li>`)}</ul></section>`,u=t.filter(c=>!c.c).length;return i`<div class="jeu">
    <p class="note">Ce qui vous occupe, une chose à la fois. Puis choisissez où la poser.</p>
    <form class="ajout" onSubmit=${c=>{c.preventDefault(),n.trim()&&s([...t,{t:n.trim(),c:""}]),a("")}}>
      <input aria-label="Une préoccupation" placeholder="Une préoccupation" value=${n} onInput=${c=>a(c.target.value)} /><button class="btn" disabled=${!n.trim()}>Ajouter</button>
    </form>
    <ul class="tri__attente">${t.map((c,d)=>!c.c&&i`<li><span>${c.t}</span><button type="button" class="btn btn--petit" onClick=${()=>r(d,"agir")}>J’y peux</button><button type="button" class="btn btn--petit" onClick=${()=>r(d,"laisser")}>Je n’y peux pas</button></li>`)}</ul>
    <div class="tri">${o("agir","Ce sur quoi je peux agir")}${o("laisser","Ce que je peux laisser")}</div>
    <div class="actions actions--centre"><button type="button" class="btn btn--plein" disabled=${u===t.length} onClick=${()=>e(5)}>Terminer</button></div>
  </div>`}function Ki({fini:e}){let[t,s]=b(0),[n,a]=b(!1),[r,o]=Ls(n),u=r<6;return ee(()=>{r>=18&&(o(),t===Zt.length-1?(a(!1),e(6)):s(t+1))},[Math.floor(r)]),i`<div class="jeu">
    <p class="jeu__pas">${t+1} sur ${Zt.length} · ${Zt[t][0]}</p>
    <div class=${"pression"+(n&&u?" pression--serre":"")}><span></span></div>
    <h3 class="jeu__question" aria-live="polite">${!n&&!r||u?Zt[t][1]:"Relâchez, et sentez la différence."}</h3>
    <p class="jeu__temps">${n||r?Math.ceil(u?6-r:18-r):""}</p>
    <div class="actions actions--centre"><button type="button" class="btn btn--plein" onClick=${()=>a(!n)}>${n?"Pause":r?"Reprendre":"Commencer"}</button>
      <button type="button" class="btn" onClick=${()=>{o(),t===Zt.length-1?(a(!1),e(6)):s(t+1)}}>Groupe suivant</button></div>
  </div>`}function to({v:e,exo:t,minutes:s,fermer:n}){let[a,r]=b(0),[o,u]=b(0),[c,d]=b(e.moi.conf.partage),l=(m,p,h)=>i`<fieldset><legend>${h}</legend><div class="puces">${Ze.map(([C,f])=>i`<button type="button" class="puce" aria-pressed=${m===f} onClick=${()=>p(f)}>${C}</button>`)}</div></fieldset>`;return i`<form class="jeu" onSubmit=${m=>{m.preventDefault();let{annuler:p}=Br(e.moi.id,{exo:t,dur:s,avant:a||null,apres:o||null,partage:c});L(c?"Noté et partagé avec le cabinet.":"Noté pour vous seul.",p),n()}}>
    <h3 class="jeu__question">C’est fait.</h3>
    ${l(a,r,"Avant, c’était")}
    ${l(o,u,"Maintenant, c’est")}
    <label class="interrupteur"><input type="checkbox" role="switch" checked=${c} onChange=${m=>d(m.target.checked)} /><span>Partager avec la psychologue</span></label>
    <div class="actions actions--centre"><button type="button" class="btn" onClick=${n}>Ne rien garder</button><button class="btn btn--plein">Garder dans mon suivi</button></div>
  </form>`}function ya({v:e,id:t}){let s=qe(t)?t:e.assignations[0]?.exo||"respiration",[n,a]=b(null),[r,o]=b(0);ee(()=>a(null),[s]);let u=eo[s],c=qe(s),d=Array.from({length:28},(l,m)=>D(A(),m-27));return i`
    <header class="titre-vue"><h1>Exercices</h1></header>
    <div class="exercices">
      <ul class="exercices__liste">${on.map(l=>{let m=e.assignations.find(p=>p.exo===l.id);return i`<li><button type="button" aria-pressed=${l.id===s} onClick=${()=>Ie("#/client/exercices/"+l.id)}><b>${l.nom}</b><small>${l.duree} · ${m?`proposé pour vous, ${m.frequence.toLowerCase()}`:l.quand}</small></button></li>`})}</ul>
      <section class="feuille scene-jeu" aria-label=${c.nom}>
        <h2>${c.nom}</h2>
        <p class="note">${e.assignations.find(l=>l.exo===s)?.consigne||c.texte}</p>
        ${n?i`<${to} v=${e} exo=${s} minutes=${n} fermer=${()=>{a(null),o(r+1)}} />`:i`<${u} key=${s+r} fini=${a} />`}
      </section>
    </div>
    <section class="feuille">
      <h2>Ma pratique</h2>
      <div class="jours-pratique" role="img" aria-label=${`${e.pratiques.filter(l=>l.date>=d[0]).length} exercices sur les quatre dernières semaines`}>
        ${d.map(l=>{let m=e.pratiques.filter(p=>p.date===l).length;return i`<span class=${m?"fait":""} title=${`${Z(l)} : ${m} exercice${m>1?"s":""}`}></span>`})}
      </div>
      <p class="note">Les quatre dernières semaines. Il n’y a pas de série à tenir.</p>
      ${e.pratiques.length?i`<ul class="liste">${e.pratiques.slice(0,7).map(l=>i`<li>
        <span><b>${qe(l.exo).nom}</b><small>${V(de(l.date))}, ${l.dur} min${l.avant&&l.apres?` · ${Ze[l.avant-1][0].toLowerCase()} puis ${Ze[l.apres-1][0].toLowerCase()}`:""}</small></span>
        <label class="interrupteur interrupteur--petit"><input type="checkbox" role="switch" checked=${l.partage} onChange=${m=>{Hn(l.id,m.target.checked),L(m.target.checked?"Partagé avec le cabinet.":"Retiré du cabinet.")}} /><span>${l.partage?"Partagé":"Privé"}</span></label>
      </li>`)}</ul>`:i`<p class="vide">Vos exercices gardés apparaîtront ici.</p>`}
    </section>`}var Gi,Yi,_t,Zt,eo,Ca=ae(()=>{ue();ve();pe();Je();$e();Pe();Gi=e=>`${Math.floor(e/60)}:${We(Math.max(0,Math.round(e%60)))}`;Yi=[[5,"choses que vous voyez",["Une fenêtre","Une tasse","La lumière","Une chaise","Une plante","Mes mains"]],[4,"choses que vous pouvez toucher",["Le tissu","La table","Le sol sous mes pieds","Mes clés","L’air sur la peau"]],[3,"sons que vous entendez",["Des voix","La rue","Un appareil","Mon souffle","Des oiseaux"]],[2,"odeurs",["Le café","Le savon","Dehors","Le linge","Rien de particulier"]],[1,"goût",["Le thé","Le dentifrice","De l’eau","Rien de particulier"]]];_t=[["Les pieds","Sentez le poids des talons. Laissez les orteils se desserrer."],["Les jambes","Mollets, genoux, cuisses. Rien à tenir, le lit s’en charge."],["Le bassin et le dos","Le dos s’élargit à chaque expiration."],["Le ventre","Observez le mouvement, sans le corriger."],["Les épaules et les bras","Les épaules descendent. Les mains restent ouvertes."],["La mâchoire et le front","La langue se pose, le front se lisse."],["La journée","Elle peut rester là où elle est. Vous la reprendrez demain."]];Zt=[["Les mains","Serrez les poings."],["Les bras","Pliez les coudes et contractez."],["Les épaules","Montez-les vers les oreilles."],["La mâchoire","Serrez les dents, sans forcer."],["Le ventre","Rentrez-le et durcissez-le."],["Les jambes","Tendez les jambes, pointes vers vous."]];eo={respiration:Wi,ancrage:Qi,soir:Xi,tri:Zi,detente:Ki}});function ja({valeur:e,changer:t,nom:s}){return i`<div class="choix-partage" role="group" aria-label=${s}>${no.map(([n,a])=>i`<label><input type="checkbox" checked=${e[n]} disabled=${n!=="humeur"&&!e.humeur}
    onChange=${r=>t(n==="humeur"&&!r.target.checked?{humeur:!1,mot:!1,contexte:!1}:{...e,[n]:r.target.checked})} /><span>${a}</span></label>`)}</div>`}function Sa({v:e}){let t=e.moi.conf.partage,[s,n]=b(0),[a,r]=b(7),[o,u]=b([]),[c,d]=b(""),[l,m]=b({humeur:t,mot:!1,contexte:!1}),[p,h]=b(null),[C,f]=b(56),[v,$]=b(10),_=e.humeurs.filter(I=>I.date>=D(A(),-C)),M=I=>I.reduce((w,re)=>w+re.valeur,0)/I.length,j=ln.map(I=>{let w=_.filter(P=>P.contextes?.includes(I)),re=_.filter(P=>!P.contextes?.includes(I));return w.length>=3&&re.length>=3?{c:I,d:M(w)-M(re),n:w.length}:null}).filter(I=>I&&Math.abs(I.d)>=.25).sort((I,w)=>w.d-I.d),E=_.filter(I=>I.sommeil);function y(I){if(I.preventDefault(),!s)return;let{annuler:w}=Ur(e.moi.id,{valeur:s,sommeil:a,contextes:o,texte:c.trim(),partage:l});L(l.humeur?"Noté. Seul ce que vous avez coché est visible au cabinet.":"Noté. Vous seul le voyez.",w),n(0),d(""),u([]),m({humeur:t,mot:!1,contexte:!1})}return i`
    <header class="titre-vue"><h1>Mon journal</h1><p>Privé par défaut. Vous décidez, entrée par entrée.</p></header>
    <div class="deux deux--journal">
      <form class="feuille" onSubmit=${y}>
        <h2>Comment allez-vous aujourd’hui ?</h2>
        <div class="humeur" role="radiogroup" aria-label="Humeur">${Ze.map(([I,w])=>i`<button type="button" role="radio" aria-checked=${s===w} onClick=${()=>n(w)}><i style=${{"--n":w}}></i><span>${I}</span></button>`)}</div>
        <${k} libelle=${`Sommeil la nuit dernière : ${Is(a)} h`}><input type="range" min="3" max="11" step="0.5" value=${a} onInput=${I=>r(+I.target.value)} /><//>
        <fieldset><legend>Ce qui a compté</legend><div class="puces">${ln.map(I=>i`<button type="button" class="puce" aria-pressed=${o.includes(I)} onClick=${()=>u(o.includes(I)?o.filter(w=>w!==I):[...o,I])}>${I}</button>`)}</div></fieldset>
        <${k} libelle="Un mot (facultatif)"><textarea rows="3" value=${c} onInput=${I=>d(I.target.value)}></textarea><//>
        <fieldset><legend>Partager avec la psychologue</legend><${ja} valeur=${l} changer=${m} nom="Ce que je partage" /></fieldset>
        <button class="btn btn--plein btn--large" disabled=${!s}>Enregistrer</button>
      </form>
      <div class="pile">
        <section class="feuille">
          <header class="feuille__tete"><h2>Tendances</h2><div class="bascule" role="group" aria-label="Période">${[[28,"4 sem."],[56,"8 sem."],[112,"16 sem."]].map(([I,w])=>i`<button type="button" aria-pressed=${C===I} onClick=${()=>f(I)}>${w}</button>`)}</div></header>
          <${Xt} entrees=${e.humeurs} jours=${C} />
          ${E.length>3&&i`<p>En moyenne ${Is((E.reduce((I,w)=>I+w.sommeil,0)/E.length).toFixed(1))} h de sommeil et une humeur ${Gt(Math.round(M(_))).toLowerCase()}.</p>`}
          ${j.length>0&&i`<h3>Ce qui accompagne vos journées</h3><ul class="liens">${j.slice(0,4).map(I=>i`<li><span>${I.c}</span><i style=${{"--d":Math.min(1,Math.abs(I.d)/1.5)}} class=${I.d>0?"plus":"moins"}></i><small>${I.d>0?"jours plutôt meilleurs":"jours plus difficiles"} (${I.n})</small></li>`)}</ul>
            <p class="note">Une simple co-occurrence, pas une explication. À regarder ensemble si vous le voulez.</p>`}
        </section>
        <section class="feuille">
          <h2>Mes entrées</h2>
          ${e.humeurs.length?i`<ul class="liste">${e.humeurs.slice(0,v).map(I=>i`<li class="entree">
            <div class="entree__haut"><b>${V(de(I.date))}</b><${At} valeur=${I.valeur} />${I.sommeil&&i`<small>${Is(I.sommeil)} h</small>`}<button type="button" class="lien lien--doux" aria-label=${`Effacer l’entrée du ${Z(I.date)}`} onClick=${()=>h(I)}>Effacer</button></div>
            ${I.texte&&i`<p>${I.texte}</p>`}
            ${I.contextes?.length>0&&i`<small>${I.contextes.join(" · ")}</small>`}
            <${ja} valeur=${I.partage} changer=${w=>{Jn(I.id,w),L(w.humeur?"Partage mis à jour.":"Retiré du cabinet. Vous seul le voyez.")}} nom=${`Partage de l’entrée du ${Z(I.date)}`} />
          </li>`)}</ul>${e.humeurs.length>v&&i`<button type="button" class="lien" onClick=${()=>$(v+20)}>Voir plus (${e.humeurs.length-v})</button>`}`:i`<p class="vide">Rien de noté pour le moment.</p>`}
        </section>
      </div>
    </div>
    ${p&&i`<${ge} titre="Effacer cette entrée" texte="Elle disparaît de votre journal." action="Effacer" danger oui=${()=>{let{annuler:I}=Jr(p.id);L("Effacé.",I)}} fermer=${()=>h(null)} />`}`}var Is,no,La=ae(()=>{ue();ve();pe();$e();Je();Pe();Is=e=>String(e).replace(".",","),no=[["humeur","Humeur et sommeil"],["mot","Mes mots"],["contexte","Le contexte"]]});function so({evals:e,pose:t}){if(!e.length)return null;let s=ie(t),n=ie(A())-s||1,a=[[0,1],...e.map(r=>[(ie(r.date)-s)/n*300,r.v])];return i`<svg class="courbette" viewBox="-6 0 312 64" role="img" aria-label=${`Évolution : de 1 à ${e.at(-1).v} sur 5`}>
    <path d=${a.map(([r,o],u)=>`${u?"L":"M"}${r.toFixed(0)} ${58-(o-1)*13}`).join(" ")} />
    ${a.map(([r,o])=>i`<circle cx=${r} cy=${58-(o-1)*13} r="4" />`)}
  </svg>`}function Ma({etat:e,v:t}){let[s,n]=b(""),[a,r]=b(""),o={en_cours:0,propose:1,en_pause:2,atteint:3},u=t.objectifs.slice().sort((l,m)=>o[l.statut]-o[m.statut]),c=t.seances.filter(l=>l.statut==="honore"),d=[{date:t.moi.depuis,t:"Première rencontre"},...t.objectifs.map(l=>({date:l.pose,t:`Objectif posé : ${l.titre}`})),...t.objectifs.filter(l=>l.statut==="atteint"&&l.evals.length).map(l=>({date:l.evals.at(-1).date,t:`Atteint : ${l.titre}`,fort:!0})),...[10,20,30].filter(l=>c.length>=l).map(l=>({date:c[l-1].date,t:`${l}e séance`})),t.moi.finLe&&{date:t.moi.finLe,t:"Fin du suivi",fort:!0}].filter(Boolean).sort((l,m)=>m.date.localeCompare(l.date));return i`
    <header class="titre-vue"><h1>Mon parcours</h1><p>${c.length} séances depuis le ${_e(t.moi.depuis)}.</p></header>
    <div class="deux deux--parcours">
      <div class="pile">
        ${u.map(l=>i`<section class=${"feuille objectif objectif--"+l.statut}>
          <header class="feuille__tete"><h2>${l.titre}</h2><span class=${"etat "+(l.statut==="atteint"?"etat--ok":l.statut==="propose"?"etat--du":"")}>${{en_cours:"En cours",propose:"À discuter",en_pause:"En pause",atteint:"Atteint"}[l.statut]}</span></header>
          <p>${l.detail}</p>
          <${so} evals=${l.evals} pose=${l.pose} />
          ${l.statut==="en_cours"&&i`<fieldset><legend>Où en êtes-vous aujourd’hui ?</legend><div class="echelle">${Ia.map((m,p)=>i`<button type="button" aria-pressed=${l.evals.at(-1)?.date===A()&&l.evals.at(-1).v===p+1} onClick=${()=>{let{annuler:h}=Gr(l.id,p+1);L("Noté dans votre parcours.",h)}}><i style=${{"--n":p+1}}></i>${m}</button>`)}</div></fieldset>`}
          <p class="note">Posé le ${_e(l.pose)}${l.evals.length?`, dernière mesure ${de(l.evals.at(-1).date)} : ${Ia[l.evals.at(-1).v-1].toLowerCase()}`:""}.</p>
        </section>`)}
        ${!u.length&&i`<section class="feuille"><h2>Rien de posé encore</h2><p>Les objectifs se choisissent ensemble, au fil des premières séances. Vous pouvez en proposer un dès maintenant.</p></section>`}
      </div>
      <div class="pile">
        <form class="feuille" onSubmit=${l=>{if(l.preventDefault(),!s.trim())return;let{annuler:m}=Bn(t.moi.id,s.trim(),a.trim(),!0);n(""),r(""),L("Proposé. Vous en parlerez à la prochaine séance.",m)}}>
          <h2>Proposer un objectif</h2>
          <${k} libelle="Ce que je voudrais"><input value=${s} onInput=${l=>n(l.target.value)} /><//>
          <${k} libelle="Comment je le verrais"><textarea rows="2" value=${a} onInput=${l=>r(l.target.value)}></textarea><//>
          <button class="btn btn--plein" disabled=${!s.trim()}>Proposer à ${e.reglages.praticienne.split(" ")[0]}</button>
        </form>
        <section class="feuille"><h2>Le chemin</h2>
          <ol class="jalons">${d.map(l=>i`<li class=${l.fort?"fort":""}><time>${he(l.date)} ${l.date.slice(0,4)}</time><span>${l.t}</span></li>`)}</ol>
        </section>
      </div>
    </div>`}function Ea({etat:e,v:t,id:s}){let n=t.partages.map(c=>({p:c,r:Qe(c.ressourceId)})),a=It.filter(c=>!t.partages.some(d=>d.ressourceId===c.id)),r=Qe(s)||n[0]?.r||a[0],o=t.partages.find(c=>c.ressourceId===r.id);ee(()=>{o&&!o.lu&&s&&ys(o.id)},[r.id,s]);let u=(c,d)=>i`<li><a href=${"#/client/ressources/"+c.id} aria-current=${r.id===c.id?"true":null}><b>${c.titre}</b><small>${c.genre} · ${c.lecture}${d?` · choisie ${de(d.date)}${d.lu?"":" · à lire"}`:""}</small></a></li>`;return i`
    <header class="titre-vue"><h1>Lectures</h1><p>Choisies pour vous. Rien à apprendre par cœur.</p></header>
    <div class="lectures">
      <nav class="lectures__liste" aria-label="Fiches">
        <h2>Pour vous</h2>${n.length?i`<ul>${n.map(({r:c,p:d})=>u(c,d))}</ul>`:i`<p class="vide">Aucune fiche partagée pour l’instant.</p>`}
        <h2>Aussi au cabinet</h2><ul>${a.map(c=>u(c))}</ul>
      </nav>
      <div class="pile"><article class="feuille lecture-page">
        <p class="note">${r.genre} · ${r.lecture} de lecture${o?` · choisie par ${e.reglages.praticienne}`:""}</p>
        <h2>${r.titre}</h2>
        ${r.texte.map(c=>i`<p>${c}</p>`)}
        <div class="actions actions--gauche">
          ${o&&!o.lu&&i`<button type="button" class="btn btn--plein" onClick=${()=>{ys(o.id),L("Marquée comme lue.")}}>J’ai lu</button>`}
          <button type="button" class="btn" onClick=${()=>Ie("#/client/messages/nouveau")}>En parler avec ${e.reglages.praticienne.split(" ")[0]}</button>
        </div>
      </article>
      <section class="feuille feuille--claire lecture-suite">
        <div><h2>Pour essayer</h2><p><b>${qe(Qn[r.id]).nom}</b>, ${qe(Qn[r.id]).duree}. ${qe(Qn[r.id]).texte}</p></div>
        <a class="btn" href=${"#/client/exercices/"+Qn[r.id]}>Faire l’exercice</a>
      </section></div>
    </div>`}var Qn,Ia,Ra=ae(()=>{ue();ve();pe();$e();Je();Qn={souffle:"respiration",sommeil:"soir",non:"tri",vague:"ancrage",deuil:"soir",couple:"detente",transports:"ancrage",parent:"respiration"},Ia=["Pas encore","Un peu","En partie","Souvent","C’est là"]});function Da({etat:e,v:t,id:s}){let[n,a]=b(""),[r,o]=b("Organisation"),[u,c]=b(null),d=[...new Set(t.messages.slice().reverse().map(v=>v.sujet))],m=s==="nouveau"||!d.length?null:d.find(v=>v===decodeURIComponent(s||""))||d[0],p=t.messages.filter(v=>v.sujet===m);ee(()=>{m&&Un(t.moi.id,"cabinet",m)},[m,t.messages.length]);let h=v=>c(v),C=u?.type==="document"&&t.documents.find(v=>v.type===u.id);function f(v){if(v.preventDefault(),!n.trim())return;let $=m||r;vt(t.moi.id,"patient",n.trim(),$),a(""),L("Message envoyé."),Ie("#/client/messages/"+encodeURIComponent($))}return i`
    <header class="titre-vue"><h1>Messages</h1><a class="btn btn--plein" href="#/client/messages/nouveau">Nouveau sujet</a></header>
    <div class="messagerie-p">
      <ul class="fils">${d.map(v=>{let $=t.messages.filter(j=>j.sujet===v),_=$.at(-1),M=$.filter(j=>j.de==="cabinet"&&!j.lu).length;return i`<li><a href=${"#/client/messages/"+encodeURIComponent(v)} aria-current=${m===v?"true":null}><b>${v}${M?i`<em>${M}</em>`:""}</b><span>${_.texte}</span><small>${V(de(_.date))}</small></a></li>`})}</ul>
      <section class="feuille">
        <h2>${m||"Nouveau sujet"}</h2>
        ${m?i`<${Wt} messages=${p} moi="patient" ouvrirPj=${h} />`:i`<div class="puces" role="group" aria-label="Sujet">${ro.map(v=>i`<button type="button" class="puce" aria-pressed=${v===r} onClick=${()=>o(v)}>${v}</button>`)}</div>`}
        <form class="saisie" onSubmit=${f}>
          <${k} libelle="Votre message"><textarea rows="3" value=${n} onInput=${v=>a(v.target.value)}></textarea><//>
          <button class="btn btn--plein" disabled=${!n.trim()}>Envoyer</button>
        </form>
      </section>
      <div class="pile">
        <${Bt} />
        <section class="feuille feuille--claire"><h2>Bon à savoir</h2><p>Les messages servent à l’organisation et à noter ce dont vous voulez reparler. Le travail, lui, se fait en séance.</p><p class="note">Seuls vous et ${e.reglages.praticienne} y avez accès.</p></section>
      </div>
    </div>
    ${u?.type==="ressource"&&i`<${Qt} id=${u.id} fermer=${()=>c(null)} />`}
    ${C&&i`<${Ve} etat=${e} doc=${C} fermer=${()=>c(null)} />`}`}var ro,Aa=ae(()=>{ue();ve();pe();$e();Pe();ro=["Organisation","Entre deux séances","Exercices","Objectifs","Facturation"]});function ka({etat:e,v:t}){let[s,n]=b(null),[a,r]=b(null),[o,u]=b(null),[c,d]=b(!1),[l,m]=b(4),p=t.factures.filter(j=>j.statut==="a_regler"),h=p.reduce((j,E)=>j+oe(E),0),C=[...new Set(t.factures.map(j=>j.date.slice(0,7)))].sort().reverse(),f=A().slice(0,4),v=mt(t.factures),$=[...new Set(v.map(j=>j.date.slice(0,4)))].sort().reverse(),_=o&&t.documents.find(j=>j.id===o.id)||o,M=j=>u({id:"att"+j,type:"attestation_paiement",patientId:t.moi.id,date:A(),annee:j});return i`
    <header class="titre-vue"><h1>Factures et documents</h1><p>Honoraires exonérés de TVA.</p></header>
    <div class="deux deux--argent">
      <div class="pile">
        <section class=${"feuille "+(h?"feuille--nuit":"")}>
          <h2>${h?"Reste à régler":"Tout est réglé"}</h2>
          <p class="grande-date"><strong>${O(h)}</strong></p>
          <p class="note">${O(v.filter(j=>j.date.startsWith(f)).reduce((j,E)=>j+E.montant,0))} réglés en ${f}.</p>
          ${p.length>0&&i`<ul class="liste">${p.map(j=>i`<li><span><b>${j.num}</b><small>${Z(j.date)}${Fe(j)?`, ${O(Fe(j))} déjà versés`:""}${j.echeancier?", en plusieurs fois":""}${j.discutee?", en discussion avec le cabinet":""}</small></span><button type="button" class="btn btn--petit btn--aube" onClick=${()=>n(j)}>Régler ${O(oe(j))}</button></li>`)}</ul>`}
        </section>
        <section class="feuille"><h2>Mes documents</h2>
          <ul class="liste">${t.documents.map(j=>i`<li><span><b>${Me[j.type]}</b><small>${_e(j.date)}${"signeLe"in j?j.signeLe?", signé":", à signer":""}</small></span><button type="button" class=${"btn btn--petit"+("signeLe"in j&&!j.signeLe?" btn--plein":"")} onClick=${()=>{d(!1),u(j)}}>${"signeLe"in j&&!j.signeLe?"Lire et signer":"Ouvrir"}</button></li>`)}
          ${$.map(j=>i`<li><span><b>Attestation de paiement ${j}</b><small>Pour votre mutuelle, à jour des règlements</small></span><button type="button" class="btn btn--petit" onClick=${()=>M(j)}>Ouvrir</button></li>`)}</ul>
          <button type="button" class="lien" onClick=${()=>{let j=t.documents.find(y=>y.type==="attestation_suivi"&&y.date===A());if(j)return u(j);let{res:E}=ht("attestation_suivi",t.moi.id,{partage:!0});L("Attestation de suivi ajoutée à vos documents."),u({id:E,type:"attestation_suivi",patientId:t.moi.id,date:A()})}}>Demander une attestation de suivi</button>
        </section>
      </div>
      <section class="feuille"><h2>Mes factures</h2>
        ${!t.factures.length&&i`<p class="vide">Aucune facture pour l’instant.</p>`}
        ${C.slice(0,l).map(j=>{let E=t.factures.filter(y=>y.date.startsWith(j));return i`<div class="mois-groupe">
          <header><h3>${V(nt(j))}</h3><span>${E.length} facture${E.length>1?"s":""} · <b>${O(E.reduce((y,I)=>y+I.montant,0))}</b></span></header>
          <table class="lignes"><tbody>${E.map(y=>i`<tr><td><button type="button" class="lien" onClick=${()=>r(y)}>${y.num}</button></td><td>${Z(y.date)}<small>${y.motif}</small></td><td><span class=${"etat "+(y.statut==="reglee"?"etat--ok":"etat--du")}>${y.statut==="reglee"?"Réglée":Fe(y)?"En partie":"À régler"}</span></td><td>${O(y.montant)}</td></tr>`)}</tbody></table>
        </div>`})}
        ${C.length>l&&i`<button type="button" class="lien" onClick=${()=>m(l+6)}>Voir les mois précédents (${C.length-l})</button>`}
      </section>
    </div>
    ${s&&i`<${me} titre="Régler la facture" fermer=${()=>n(null)}>
      <p>Facture ${s.num}, reste <strong>${O(oe(s))}</strong>.</p>
      <p class="simule">Paiement simulé : aucune carte n’est demandée, aucune somme n’est prélevée.</p>
      <div class="actions"><button type="button" class="btn" onClick=${()=>n(null)}>Retour</button>
        <button type="button" class="btn btn--plein" onClick=${()=>{let{annuler:j}=Jt(s.id,"Carte (simulé)");n(null),L("Règlement simulé enregistré.",j)}}>Simuler le paiement</button></div>
    <//>`}
    ${a&&i`<${Yt} etat=${e} f=${a} nom=${t.moi.nomComplet} fermer=${()=>r(null)} />`}
    ${_&&i`<${Ve} etat=${e} doc=${_} fermer=${()=>u(null)}
      actions=${"signeLe"in _&&!_.signeLe&&i`<label class="case case--signer"><input type="checkbox" checked=${c} onChange=${j=>d(j.target.checked)} /><span>J’ai lu et j’accepte</span></label><button type="button" class="btn btn--aube" disabled=${!c} onClick=${()=>{let{annuler:j}=Kr(_.id);L("Signé (signature simulée).",j)}}>Signer</button>`} />`}`}var qa=ae(()=>{ue();ve();pe();$e();Pe()});function Pa({etat:e,v:t}){let s=t.moi,[n,a]=b({email:s.email,tel:s.tel,procheNom:s.proche?.nom||"",procheTel:s.proche?.tel||""}),[r,o]=b(s.prefs),[u,c]=b(!1),d=f=>{let{annuler:v}=pn(s.id,{conf:{...s.conf,...f}});L("Préférence enregistrée.",v)},l=t.humeurs.filter(f=>f.partage?.humeur).length,m=t.pratiques.filter(f=>f.partage).length,p=t.preparations.filter(f=>f.partage).length,h=f=>({value:n[f],onInput:v=>a({...n,[f]:v.target.value})}),C=()=>{let f=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),v=document.createElement("a");v.href=f,v.download="mes-donnees-amarelle.json",v.click(),setTimeout(()=>URL.revokeObjectURL(f),1e3),L("Copie de vos données préparée.")};return i`
    <header class="titre-vue"><h1>Confidentialité</h1><p>Ce qui est à vous, ce qui est partagé.</p></header>
    <div class="deux">
      <div class="pile">
        <section class="feuille"><h2>Qui voit quoi</h2>
          <table class="lignes quiquoi"><thead><tr><th></th><th>Vous</th><th>Psychologue</th></tr></thead><tbody>
            <tr><td>Journal</td><td>${t.humeurs.length} entrées</td><td>${l} partagées</td></tr>
            <tr><td>Exercices faits</td><td>${t.pratiques.length}</td><td>${m} partagés</td></tr>
            <tr><td>Préparations de séance</td><td>${t.preparations.length}</td><td>${p} partagées</td></tr>
            <tr><td>Messages et documents</td><td>oui</td><td>oui</td></tr>
            <tr><td>Notes de travail de la psychologue</td><td>non, sur demande écrite</td><td>oui</td></tr>
          </tbody></table>
          <button type="button" class="btn btn--danger-doux" disabled=${!l&&!m} onClick=${()=>c(!0)}>Retirer tout ce que j’ai partagé</button>
        </section>
        <section class="feuille"><h2>Mes préférences</h2>
          <label class="interrupteur"><input type="checkbox" role="switch" checked=${s.conf.partage} onChange=${f=>d({partage:f.target.checked})} /><span>Proposer le partage déjà coché</span></label>
          <${k} libelle="Rappel avant la séance"><select value=${s.conf.rappel} onChange=${f=>d({rappel:f.target.value})}><option value="sms">Par SMS, la veille</option><option value="email">Par e-mail, la veille</option><option value="aucun">Aucun rappel</option></select><//>
          <p class="note">Aucun message n’est réellement envoyé dans cette démonstration.</p>
        </section>
        <section class="feuille"><h2>Mes données</h2>
          <p>Vous pouvez en emporter une copie ou demander leur effacement. Certaines pièces comptables doivent être conservées.</p>
          <div class="actions actions--gauche"><button type="button" class="btn" onClick=${C}>Télécharger une copie</button>
            <button type="button" class="btn" onClick=${()=>{vt(s.id,"patient","Je souhaite l’effacement des données de mon espace. Pouvez-vous me dire ce qui sera conservé ?","Organisation"),L("Demande envoyée au cabinet.")}}>Demander l’effacement</button></div>
        </section>
      </div>
      <div class="pile">
        <form class="feuille" onSubmit=${f=>{f.preventDefault();let{annuler:v}=pn(s.id,{email:n.email.trim(),tel:n.tel.trim(),proche:n.procheNom.trim()?{nom:n.procheNom.trim(),tel:n.procheTel.trim()}:null,prefs:r});L("Coordonnées enregistrées.",v)}}>
          <h2>Mes coordonnées</h2>
          <div class="duo"><${k} libelle="E-mail"><input type="email" required ...${h("email")} /><//><${k} libelle="Téléphone"><input type="tel" required ...${h("tel")} /><//></div>
          <div class="duo"><${k} libelle="Personne à prévenir"><input ...${h("procheNom")} /><//><${k} libelle="Son téléphone"><input type="tel" ...${h("procheTel")} /><//></div>
          <${bt} valeur=${r} changer=${o} />
          <div class="actions"><button class="btn btn--plein">Enregistrer</button></div>
        </form>
        <section class="feuille"><h2>Questions fréquentes</h2>${Ir.map(([f,v])=>i`<details><summary>${f}</summary><p>${v}</p></details>`)}</section>
      </div>
    </div>
    ${u&&i`<${ge} titre="Retirer mes partages" texte="Votre journal et vos exercices restent chez vous ; la psychologue ne les verra plus." action="Tout retirer" danger
      oui=${()=>{t.humeurs.filter(f=>f.partage?.humeur).forEach(f=>Jn(f.id,{humeur:!1,mot:!1,contexte:!1})),t.pratiques.filter(f=>f.partage).forEach(f=>Hn(f.id,!1)),L("Tout est redevenu privé.")}} fermer=${()=>c(!1)} />`}`}function Ta({etat:e,v:t}){return i`
    <header class="titre-vue"><h1>En cas d’urgence</h1><p>La messagerie du cabinet n’est pas surveillée en continu.</p></header>
    <div class="deux">
      <section class="feuille feuille--nuit numeros"><h2>Appelez maintenant</h2>
        <ul>${Mr.map(([s,n,a])=>i`<li><a href=${"tel:"+s}><b>${s}</b><span><strong>${n}</strong><small>${a}</small></span></a></li>`)}</ul>
      </section>
      <div class="pile">
        <section class="feuille"><h2>En attendant que ça passe</h2>
          <p>Si vous n’êtes pas en danger immédiat mais que la vague monte : posez les pieds au sol, soufflez longuement, et restez près de quelqu’un si vous le pouvez.</p>
          <div class="actions actions--gauche"><a class="btn btn--plein" href="#/client/exercices/respiration">Respirer maintenant</a><a class="btn" href="#/client/exercices/ancrage">Revenir aux cinq sens</a></div>
        </section>
        <section class="feuille"><h2>Vos appuis</h2>
          <ul class="liste">
            ${t.moi.proche&&i`<li><span><b>${t.moi.proche.nom}</b><small>Personne à prévenir</small></span><a class="btn btn--petit" href=${"tel:"+t.moi.proche.tel.replace(/\s/g,"")}>${t.moi.proche.tel}</a></li>`}
            <li><span><b>${e.reglages.praticienne}</b><small>Aux heures du cabinet, pas pour les urgences</small></span><a class="btn btn--petit" href=${"tel:"+e.reglages.tel.replace(/\s/g,"")}>${e.reglages.tel}</a></li>
          </ul>
          <a class="lien" href="#/client/compte">Modifier la personne à prévenir</a>
        </section>
      </div>
    </div>`}var za=ae(()=>{ue();ve();pe();$e();Je()});var wa={};ws(wa,{Client:()=>io});function ao({etat:e,q:t}){let[s,n]=b(!1),a=se(e,t.serviceId);return i`<section class="feuille feuille--nuit attente-reponse">
    <h2>${{nouvelle:"Votre demande est bien arrivée",refusee:"Votre demande n’a pas pu être retenue",orientee:"Une autre adresse vous conviendra mieux",attente:"Vous êtes sur la liste d’attente",retiree:"Demande retirée"}[t.statut]}</h2>
    <p class="grande-date">${V(B(t.date))}<br /><strong>${z(t.t)}</strong></p>
    <p>${a.nom}, ${ye[t.mode].toLowerCase()}. ${t.statut==="nouvelle"?"Le créneau vous est réservé jusqu’à la réponse du cabinet, sous deux jours ouvrés.":""}</p>
    ${t.reponse&&i`<blockquote>${t.reponse}</blockquote>`}
    <div class="actions actions--gauche">
      ${t.statut==="nouvelle"?i`<button type="button" class="btn btn--clair" onClick=${()=>n(!0)}>Retirer ma demande</button>
        <a class="btn btn--aube" href="#/gestion/demandes">Voir côté cabinet</a>`:i`<a class="btn btn--aube" href="#/rdv">Choisir un autre créneau</a>`}
    </div>
    ${s&&i`<${ge} titre="Retirer la demande" texte="Le créneau sera libéré." action="Retirer" danger oui=${()=>{let{annuler:o}=On(t.id,"retiree");L("Demande retirée.",o)}} fermer=${()=>n(!1)} />`}
  </section>`}function io({section:e="",id:t}){let s=Et(),[n,a]=b(!1);ee(()=>a(!1),[e]);let r=s.session,o=s.demandes.find(v=>v.id===r.demandeId),u=o&&r.patientId==null&&o.statut!=="acceptee",c=r.patientId||(o?.statut==="acceptee"?o.patientId:null)||(u?null:"p1"),d=c?Ss(s,c)||Ss(s,s.patients[0]?.id):null,l=d?d.messages.filter(v=>v.de==="cabinet"&&!v.lu).length:0,m=d?d.factures.filter(v=>v.statut==="a_regler").length:0,p=e==="urgence"?"urgence":(Oe.find(([v])=>v===e)||Oe[0])[0],h=p==="urgence"?Ta:Oe.find(([v])=>v===p)[2],C=([v,$])=>i`<a href=${"#/client"+(v?"/"+v:"")} aria-current=${p===v?"page":null}><span>${$}</span>${v==="messages"&&l?i`<em>${l}</em>`:""}${v==="factures"&&m?i`<em>${m}</em>`:""}</a>`,f=i`<label class="voir-comme"><span>Voir comme</span>
    <select value=${u?"demande":d?.moi.id} onChange=${v=>Ht(v.target.value==="demande"?{demandeId:r.demandeId,patientId:null}:{demandeId:r.demandeId,patientId:v.target.value})}>
      ${o&&o.statut!=="acceptee"&&i`<option value="demande">${o.prenom} ${o.nom} (demande)</option>`}
      <optgroup label="Trois moments d’un suivi">${s.patients.filter(v=>Ms[v.id]).map(v=>i`<option value=${v.id}>${J(v)}, ${Ms[v.id]}</option>`)}</optgroup>
      <optgroup label="Autres personnes">${s.patients.filter(v=>!Ms[v.id]&&v.statut!=="termine").map(v=>i`<option value=${v.id}>${J(v)}</option>`)}</optgroup>
    </select>
  </label>`;return i`<div class=${"espace espace--"+(p||"accueil")}>
    <aside class="rail">
      <a class="marque" href="#/">Amarelle</a>
      ${f}
      ${d&&i`<nav class="rail__nav" aria-label="Mon espace">${Oe.map(C)}</nav>`}
      <a class="rail__urgence" href="#/client/urgence" aria-current=${p==="urgence"?"page":null}>En cas d’urgence</a>
      <${gt} face="client" dans />
    </aside>
    <header class="barre-haut">
      <a class="marque" href="#/">Amarelle</a>
      <a class="barre-haut__urgence" href="#/client/urgence">Urgence</a>
      ${f}
    </header>
    <main class="espace__contenu">
      ${d?i`<${h} key=${d.moi.id+p} etat=${s} v=${d} id=${t} />`:i`<h1>Bonjour ${o.prenom}</h1><${ao} etat=${s} q=${o} />`}
      <div class="espace__fin">
        <p class="pied__venio">Projet de démonstration conçu par Venio. Entreprise et données fictives.</p>
        <${gt} face="client" dans />
      </div>
    </main>
    ${d&&i`<nav class="pouce" aria-label="Accès rapide">
      ${[Oe[0],Oe[1],Oe[2],Oe[6]].map(([v,$])=>C([v,$.replace("Mes ","").replace("séances","Séances")]))}
      <button type="button" aria-expanded=${n} onClick=${()=>a(!n)}>Plus${m?i`<em>${m}</em>`:""}</button>
      ${n&&i`<div class="pouce__plus">${[Oe[3],Oe[4],Oe[5],Oe[7],Oe[8]].map(C)}<a href="#/client/urgence">En cas d’urgence</a></div>`}
    </nav>`}
  </div>`}var Oe,Ms,Fa=ae(()=>{ue();ve();pe();$e();ga();xa();Ca();La();Ra();Aa();qa();za();Oe=[["","Accueil",ba],["seances","Mes séances",_a],["exercices","Exercices",ya],["journal","Mon journal",Sa],["objectifs","Mon parcours",Ma],["ressources","Lectures",Ea],["messages","Messages",Da],["factures","Factures et documents",ka],["compte","Confidentialité",Pa]],Ms={p1:"en cours de suivi",p9:"vient de commencer",p2:"fin de suivi"}});function xt(e,t){let{annuler:s}=dn(e.id,{statut:t});L(t==="honore"?"Séance honorée, facture créée.":t==="absent"?"Absence notée, séance facturée.":"Séance mise à jour.",s)}function Kt({etat:e,id:t,fermer:s}){let n=e.rdv.find(f=>f.id===t),[a,r]=b(n?.date),[o,u]=b(n?.t),[c,d]=b(!1);if(!n)return null;let l=X(e,n.patientId),m=se(e,n.serviceId),p=a!==n.date||o!==n.t,h=p?Ce(e,a,o,n.dur,{saufRdv:n.id}):null,C=be(n);return i`<${me} titre=${J(l)} fermer=${s}>
    <p><strong>${V(B(n.date))} à ${z(n.t)}</strong><br />${m.nom}, ${fe(n.dur)}, ${O(m.prix)}. <span class=${"etat etat--"+n.statut}>${Es[n.statut]}</span></p>
    <div class="bascule" role="group" aria-label="Lieu">
      <button type="button" aria-pressed=${n.mode==="cabinet"} onClick=${()=>{dn(n.id,{mode:"cabinet"}),L("Séance au cabinet.")}}>Au cabinet</button>
      <button type="button" aria-pressed=${n.mode==="distance"} onClick=${()=>{dn(n.id,{mode:"distance"}),L("Séance à distance.")}}>À distance</button>
    </div>
    ${n.statut==="prevu"&&i`<fieldset class="bloc">
      <legend>Déplacer</legend>
      <div class="duo">
        <${k} libelle="Jour"><input type="date" value=${a} onInput=${f=>f.target.value&&r(f.target.value)} /><//>
        <${k} libelle="Heure"><input type="time" step="900" value=${ut(o)} onInput=${f=>f.target.value&&u(jt(f.target.value))} /><//>
      </div>
      ${h&&i`<p class="champ__erreur" role="alert">${h}</p>`}
      <button type="button" class="btn btn--plein" disabled=${!p||!!h} onClick=${()=>{let{annuler:f}=cn(n.id,a,o);L(`Déplacée au ${B(a)} à ${z(o)}.`,f),s()}}>Déplacer la séance</button>
    </fieldset>`}
    <div class="actions actions--gauche">
      ${n.statut==="prevu"&&C&&i`<button type="button" class="btn btn--plein" onClick=${()=>{xt(n,"honore"),s()}}>Marquer honorée</button>
        <button type="button" class="btn" onClick=${()=>{xt(n,"absent"),s()}}>Absence</button>`}
      ${n.statut!=="prevu"&&i`<button type="button" class="btn" onClick=${()=>{xt(n,"prevu"),s()}}>Remettre à « prévue »</button>`}
      ${n.statut==="prevu"&&i`<button type="button" class="btn btn--danger-doux" onClick=${()=>d(!0)}>Annuler la séance</button>`}
      <a class="lien" href=${"#/gestion/patients/"+l.id} onClick=${s}>Ouvrir le dossier</a>
    </div>
    ${c&&i`<${ge} titre="Annuler la séance" texte="Elle sera annulée sans frais à l’initiative du cabinet et le créneau libéré." action="Annuler la séance" danger
      oui=${()=>{let{annuler:f}=dn(n.id,{statut:"annule"});L("Séance annulée. Le créneau est libre.",f),s()}} fermer=${()=>d(!1)} />`}
  <//>`}function en({etat:e,depart:t={},fermer:s}){let[n,a]=b({patientId:t.patientId||e.patients[0]?.id,serviceId:t.serviceId||"suivi",date:t.date||A(),t:t.t??540,mode:t.mode||"cabinet"}),r=se(e,n.serviceId),o=Ce(e,n.date,n.t,r.duree),u=c=>({value:n[c],onChange:d=>a({...n,[c]:d.target.value})});return i`<${me} titre="Nouvelle séance" fermer=${s}>
    <form onSubmit=${c=>{if(c.preventDefault(),o)return;let{annuler:d}=un(n);L("Séance ajoutée.",d),s()}}>
      <${k} libelle="Patient"><select ...${u("patientId")}>${[...e.patients].sort((c,d)=>c.nom.localeCompare(d.nom)).map(c=>i`<option value=${c.id}>${J(c)}</option>`)}</select><//>
      <div class="duo">
        <${k} libelle="Séance"><select ...${u("serviceId")}>${e.services.map(c=>i`<option value=${c.id}>${c.nom}, ${fe(c.duree)}</option>`)}</select><//>
        <${k} libelle="Lieu"><select ...${u("mode")}><option value="cabinet">Au cabinet</option><option value="distance">À distance</option></select><//>
        <${k} libelle="Jour"><input type="date" value=${n.date} onInput=${c=>c.target.value&&a({...n,date:c.target.value})} /><//>
        <${k} libelle="Heure"><input type="time" step="900" value=${ut(n.t)} onInput=${c=>c.target.value&&a({...n,t:jt(c.target.value)})} /><//>
      </div>
      ${o&&i`<p class="champ__erreur" role="alert">${o}</p>`}
      <div class="actions"><button type="button" class="btn" onClick=${s}>Retour</button><button class="btn btn--plein" disabled=${!!o}>Ajouter la séance</button></div>
    </form>
  <//>`}var Es,Xn=ae(()=>{ue();ve();pe();$e();Es={prevu:"Prévue",honore:"Honorée",absent:"Absence",annule:"Annulée",annule_tardif:"Annulée tard"}});function tn(e,t){let s=r=>{let o=String(r??"");return/[";\n]/.test(o)||/^[=+\-@]/.test(o)?`"${o.replace(/"/g,'""').replace(/^([=+\-@])/,"’$1")}"`:o},n=URL.createObjectURL(new Blob(["\uFEFF"+t.map(r=>r.map(s).join(";")).join(`
`)],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=n,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3),L(`${t.length-1} lignes exportées.`)}var kt,qt,Zn,Pt=ae(()=>{ue();$e();kt=()=>i`<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,qt=()=>i`<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,Zn=({valeur:e})=>i`<span class=${"intensite intensite--"+e} title=${`Charge émotionnelle ${["légère","soutenue","forte"][e-1]}`} role="img" aria-label=${`Charge ${["légère","soutenue","forte"][e-1]}`}><i></i><i></i><i></i></span>`});function Rs({etat:e,rdv:t,fini:s}){let n=e.notes.find(f=>f.rdvId===t.id),a=e.syntheses.find(f=>f.rdvId===t.id),[r,o]=b({theme:n?.theme||"",observe:n?.observe||"",suite:n?.suite||""}),[u,c]=b({texte:a?.texte||"",aFaire:a?.aFaire||""}),[d,l]=b(!1),m=X(e,t.patientId),p=e.notes.filter(f=>f.patientId===t.patientId&&f.date<t.date).sort((f,v)=>v.date.localeCompare(f.date))[0],h=(f,v,$)=>({value:f[$],onInput:_=>v({...f,[$]:_.target.value})});function C(f){if(f.preventDefault(),!r.theme.trim())return;let{annuler:v}=Or(m.id,t.id,{theme:r.theme.trim(),observe:r.observe.trim(),suite:r.suite.trim()},n?.id);(u.texte.trim()!==(a?.texte||"")||u.aFaire.trim()!==(a?.aFaire||""))&&Vr(m.id,t.id,u.texte.trim(),u.aFaire.trim()),L("Note enregistrée.",v),s?.()}return i`<form class="note-seance" onSubmit=${C}>
    <header><h2>${J(m)}</h2><p>${V(B(t.date))} à ${z(t.t)} · ${se(e,t.serviceId).nom}</p></header>
    ${p&&i`<p class="rappel"><b>La fois précédente, à suivre :</b> ${p.suite}</p>`}
    <fieldset class="bloc-prive">
      <legend><${kt} /> Note privée, pour vous seule</legend>
      <${k} libelle="Thème de la séance"><input ...${h(r,o,"theme")} /><//>
      <${k} libelle="Ce que j’ai observé et travaillé"><textarea rows="4" ...${h(r,o,"observe")}></textarea><//>
      <${k} libelle="À suivre"><input ...${h(r,o,"suite")} /><//>
    </fieldset>
    <fieldset class="bloc-partage">
      <legend><${qt} /> Ce qu’on retient, visible dans son espace (facultatif)</legend>
      <${k} libelle="En une ou deux phrases"><textarea rows="2" ...${h(u,c,"texte")}></textarea><//>
      <${k} libelle="À essayer d’ici la prochaine fois"><input ...${h(u,c,"aFaire")} /><//>
    </fieldset>
    <div class="actions">${n&&i`<button type="button" class="btn btn--danger-doux" onClick=${()=>l(!0)}>Supprimer la note</button>`}<button class="btn btn--plein" disabled=${!r.theme.trim()}>Enregistrer la note</button></div>
    ${d&&i`<${ge} titre="Supprimer la note" texte="La note privée sera effacée du dossier." action="Supprimer" danger oui=${()=>{let{annuler:f}=Nr(n.id);L("Note supprimée.",f),s?.()}} fermer=${()=>l(!1)} />`}
  </form>`}function Oa({etat:e,id:t}){let s=$n(e),n=e.notes.slice().sort((o,u)=>u.date.localeCompare(o.date)).slice(0,12),a=e.rdv.find(o=>o.id===t)||(matchMedia("(min-width: 900px)").matches?s[0]||e.rdv.find(o=>o.id===n[0]?.rdvId):null),r=(o,u)=>{let c=X(e,o.patientId);return i`<li><a href=${"#/gestion/notes/"+o.id} aria-current=${a?.id===o.id?"true":null}><span class="pastille">${De(c)}</span><span><b>${J(c)}</b><small>${u}</small></span></a></li>`};return i`
    <header class="g-tete"><div><h1>Notes de séance</h1><p>${s.length?`${s.length} séance${s.length>1?"s":""} à compléter sur les quatorze derniers jours`:"Tout est à jour"}</p></div></header>
    <div class=${"maitre"+(t?" maitre--ouvert":"")}>
      <div class="maitre__liste panneau-g">
        <h2>À compléter</h2>
        ${s.length?i`<ul>${s.map(o=>r(o,`${V(Z(o.date))}, ${z(o.t)}${je(o.date)?` · il y a ${je(o.date)} j`:" · aujourd’hui"}`))}</ul>`:i`<p class="vide">Rien en attente.</p>`}
        <h2>Écrites récemment</h2>
        <ul>${n.map(o=>{let u=e.rdv.find(c=>c.id===o.rdvId);return u&&r(u,`${V(Z(u.date))} · ${o.theme}`)})}</ul>
      </div>
      <div class="maitre__detail panneau-g">
        ${a?i`<a class="maitre__retour lien" href="#/gestion/notes">‹ Toutes les notes</a><${Rs} key=${a.id} etat=${e} rdv=${a} fini=${()=>Ie("#/gestion/notes")} />`:i`<p class="vide">Choisissez une séance.</p>`}
      </div>
    </div>`}var $n,Kn=ae(()=>{ue();ve();pe();$e();Pt();$n=e=>{let t=new Set(e.notes.map(n=>n.rdvId)),s=D(A(),-14);return e.rdv.filter(n=>n.statut==="honore"&&n.date>=s&&!t.has(n.id)).reverse()}});function oo(e){let t=n=>{let a=X(e,n);return a?J(a):""};return[...e.messages.filter(n=>n.de==="patient").map(n=>({d:n.date,t:`${t(n.patientId)} a écrit`,h:"#/gestion/messages/"+n.patientId})),...mt(e.factures).filter(n=>n.moyen!=="Espèces").map(n=>({d:n.date,t:`${t(n.f.patientId)} a réglé ${O(n.montant)}`,h:"#/gestion/factures"})),...e.demandes.map(n=>({d:n.creeLe,t:`Demande de ${n.prenom} ${n.nom}`,h:"#/gestion/demandes/"+n.id})),...e.documents.filter(n=>n.signeLe&&n.type==="cadre").map(n=>({d:n.signeLe,t:`${t(n.patientId)} a signé le cadre`,h:`#/gestion/patients/${n.patientId}/documents`})),...e.humeurs.filter(n=>Yn(n)).map(n=>({d:n.date,t:`${t(n.patientId)} a partagé son humeur : ${Gt(n.valeur).toLowerCase()}`,h:`#/gestion/patients/${n.patientId}/partage`})),...e.pratiques.filter(n=>n.partage).map(n=>({d:n.date,t:`${t(n.patientId)} a fait un exercice`,h:`#/gestion/patients/${n.patientId}/partage`}))].filter(n=>n.d<=A()).sort((n,a)=>a.d.localeCompare(n.d)).slice(0,8)}function lo({etat:e}){let[t,s]=b(""),n=e.taches.slice().sort((a,r)=>a.faite-r.faite||a.echeance.localeCompare(r.echeance));return i`<section class="carte-g">
    <h2>Mes tâches</h2>
    <ul class="taches">${n.map(a=>i`<li class=${a.faite?"faite":""}>
      <label><input type="checkbox" checked=${a.faite} onChange=${r=>ra(a.id,{faite:r.target.checked})} /><span>${a.texte}<small class=${!a.faite&&a.echeance<A()?"passee":""}>${V(de(a.echeance))}${a.patientId?` · ${X(e,a.patientId)?.prenom}`:""}</small></span></label>
      <button type="button" class="lien lien--doux" aria-label=${`Supprimer la tâche ${a.texte}`} onClick=${()=>{let{annuler:r}=aa(a.id);L("Tâche supprimée.",r)}}>×</button>
    </li>`)}</ul>
    <form class="ajout" onSubmit=${a=>{a.preventDefault(),t.trim()&&(sa(t.trim(),A()),s(""))}}><input aria-label="Nouvelle tâche" placeholder="Ajouter pour aujourd’hui" value=${t} onInput=${a=>s(a.target.value)} /><button class="btn" disabled=${!t.trim()}>Ajouter</button></form>
  </section>`}function Na({etat:e}){let[t,s]=b(null),[n,a]=b(!1),r=A(),o=r;for(let y=0;y<7&&!we(e,o).liste.length;y++)o=D(o,1);let u=we(e,o),c=lt(),d=o===r?u.liste.find(y=>Se(y)>c):u.liste[0],l=D(o,1);for(let y=0;y<7&&!we(e,l).liste.length;y++)l=D(l,1);let m=we(e,l).liste,p=(e.blocs||[]).filter(y=>y.date===o),h=[...u.liste.map(y=>({t:y.t,a:y})),...p.map(y=>({t:y.t,b:y}))].sort((y,I)=>y.t-I.t),C=e.rdv.filter(y=>y.statut==="prevu"&&be(y)).slice(-6),f=e.demandes.filter(y=>y.statut==="nouvelle").sort((y,I)=>y.creeLe.localeCompare(I.creeLe)),v=e.messages.filter(y=>y.de==="patient"&&!y.lu).sort((y,I)=>(I.sujet==="Entre deux séances")-(y.sujet==="Entre deux séances")),$=$n(e),_=qn(e.factures),M=e.factures.filter(pt),j=e.rdv.filter(y=>!Ye(y)&&y.date>r&&y.date<=D(r,21)&&e.attente.length&&!e.rdv.some(I=>I.date===y.date&&Ye(I)&&I.t<Se(y)&&I.t+I.dur>y.t)).slice(0,2),E=({a:y})=>{let I=X(e,y.patientId),w=e.preparations.find(P=>P.rdvId===y.id&&P.partage),re=e.notes.filter(P=>P.patientId===I.id&&P.date<y.date).sort((P,G)=>G.date.localeCompare(P.date))[0];return i`<li class=${"jour__seance "+y.mode+(d?.id===y.id?" prochaine":"")}>
      <time>${z(y.t)}<small>${z(Se(y))}</small></time>
      <button type="button" class="jour__qui" onClick=${()=>s(y.id)}>
        <span class="pastille">${De(I)}</span>
        <span><b>${J(I)} <${Zn} valeur=${I.intensite||2} /></b><small>${se(e,y.serviceId).nom} · ${ye[y.mode].toLowerCase()}</small></span>
      </button>
      ${y.statut==="prevu"&&o===r&&be(y)?i`<span class="liste__actions"><button type="button" class="btn btn--petit btn--plein" onClick=${()=>xt(y,"honore")}>Honorée</button><button type="button" class="btn btn--petit" onClick=${()=>xt(y,"absent")}>Absence</button></span>`:y.statut==="honore"?i`<a class="btn btn--petit" href=${"#/gestion/notes/"+y.id}>${e.notes.some(P=>P.rdvId===y.id)?"Note écrite":"Écrire la note"}</a>`:y.statut!=="prevu"?i`<span class="etat etat--absent">Absence</span>`:d?.id===y.id?i`<span class="etat etat--suite">Prochaine</span>`:i`<span></span>`}
      ${(re?.suite||w)&&i`<div class="jour__memo">
        ${re?.suite&&i`<p><b>À suivre :</b> ${re.suite}</p>`}
        ${w&&i`<p class="jour__prep"><${qt} /> <b>${I.prenom} prépare :</b> ${w.texte}</p>`}
      </div>`}
    </li>`};return i`
    <header class="g-tete">
      <div><h1>${o===r?"Aujourd’hui":"Prochaine journée"}</h1>
        <p>${V(B(o))} · ${u.liste.length} séance${u.liste.length>1?"s":""}, ${u.minutes?fe(u.minutes):"0 min"} de consultation</p></div>
      <button type="button" class="btn btn--plein" onClick=${()=>a(!0)}>Nouvelle séance</button>
    </header>
    <div class="jour">
      <section class="carte-g jour__fil" aria-label="Déroulé de la journée">
        ${!h.length&&i`<p class="vide">Aucune séance prévue.</p>`}
        <ol>${h.map((y,I)=>{let w=I?h[I-1].a?Se(h[I-1].a):h[I-1].b.t+h[I-1].b.dur:null,re=w!=null?y.t-w:0;return i`${re>=30&&i`<li class="jour__pause" style=${{"--h":Math.min(3,re/60)}}>Pause de ${fe(re)}</li>`}
            ${y.a?E(y):i`<li class="jour__bloc"><time>${z(y.b.t)}</time><span><b>${y.b.titre}</b><small>${fe(y.b.dur)} · ${y.b.lieu||"au cabinet"}</small></span></li>`}`})}</ol>
        ${m.length>0&&i`<div class="jour__ensuite">
          <h2>Ensuite, ${de(l)==="demain"?"demain":B(l)}</h2>
          <ul class="liste liste--fine">${m.map(y=>i`<li><span><time>${z(y.t)}</time><button type="button" class="lien" onClick=${()=>s(y.id)}>${J(X(e,y.patientId))}</button></span><span class="note">${ye[y.mode].toLowerCase()}</span></li>`)}</ul>
        </div>`}
      </section>

      <section class="carte-g jour__taches" aria-label="À traiter">
        <h2>À traiter</h2>
        ${v.map(y=>i`<article class=${"tache"+(y.sujet==="Entre deux séances"?" tache--forte":"")}>
          <div><b>${J(X(e,y.patientId))}</b><small>${y.sujet} · ${de(y.date)}</small><small class="coupe">${y.texte}</small></div>
          <a class="btn btn--petit" href=${"#/gestion/messages/"+y.patientId}>Répondre</a></article>`)}
        ${f.map(y=>i`<article class="tache">
          <div><b>Demande de ${y.prenom} ${y.nom}</b><small>${je(y.creeLe)?`il y a ${je(y.creeLe)} j`:"aujourd’hui"} · ${he(y.date)} à ${z(y.t)}</small></div>
          <a class="btn btn--petit btn--plein" href=${"#/gestion/demandes/"+y.id}>Traiter</a></article>`)}
        ${C.length>0&&i`<article class="tache tache--liste"><b>Séances à pointer (${C.length})</b>
          ${C.map(y=>i`<div class="tache__ligne"><span>${J(X(e,y.patientId))}, ${z(y.t)}</span><span class="liste__actions"><button type="button" class="lien" onClick=${()=>xt(y,"honore")}>Honorée</button><button type="button" class="lien lien--doux" onClick=${()=>xt(y,"absent")}>Absence</button></span></div>`)}</article>`}
        ${$.length>0&&i`<article class="tache"><div><b>${$.length} note${$.length>1?"s":""} à compléter</b><small class="coupe">${$.slice(0,3).map(y=>X(e,y.patientId).prenom).join(", ")}</small></div><a class="btn btn--petit" href="#/gestion/notes">Écrire</a></article>`}
        ${j.map(y=>i`<article class="tache"><div><b>Créneau libéré ${de(y.date)} à ${z(y.t)}</b><small>${e.attente.length} personnes en attente</small></div><a class="btn btn--petit" href="#/gestion/attente">Proposer</a></article>`)}
        ${M.length>0&&i`<article class="tache"><div><b>${M.length} facture${M.length>1?"s":""} en retard</b><small>${O(M.reduce((y,I)=>y+oe(I),0))} depuis plus de 15 jours</small></div>
          <button type="button" class="btn btn--petit" onClick=${()=>{sessionStorage.setItem("amarelle-filtre","retard"),Ie("#/gestion/factures")}}>Voir</button></article>`}
      </section>

      <div class="pile jour__cote">
        <a class="carte-g argent-jour" href="#/gestion/pilotage"><span>Encaissé ce mois</span><b>${O(_.encaisseMois)}</b><span>En attente ${O(_.attente)}</span></a>
        <${lo} etat=${e} />
        <section class="carte-g"><h2>Activité récente</h2><ol class="activite">${oo(e).map(y=>i`<li><a href=${y.h}><span>${y.t}</span><time>${de(y.d)}</time></a></li>`)}</ol></section>
      </div>
    </div>
    ${t&&i`<${Kt} key=${t} etat=${e} id=${t} fermer=${()=>s(null)} />`}
    ${n&&i`<${en} etat=${e} depart=${{date:o}} fermer=${()=>a(!1)} />`}`}var Va=ae(()=>{ue();ve();pe();$e();Xn();Kn();Pt();Pe()});function Ua({etat:e,id:t}){let s=()=>{let g=A();return Nt(ot(g)===0?D(g,1):g)},[n,a]=b(s),[r,o]=b(()=>{let g=ot(A());return g===0?0:g-1}),[u,c]=b(null),[d,l]=b(null),[m,p]=b(t||""),[h,C]=b(null),f=tt(null),v=tt(!1),$=[0,1,2,3,4,5].map(g=>D(n,g)),_=$.map(g=>we(e,g)),M=_.reduce((g,q)=>g+q.minutes,0),j=_.reduce((g,q)=>g+q.capacite,0),E=_.reduce((g,q)=>g+q.liste.length,0),y=_.reduce((g,q)=>g+q.liste.filter(F=>F.mode==="distance").length,0),I=g=>we(e,g).liste.reduce((q,F)=>q+(X(e,F.patientId).intensite||2),0),w=g=>(X(e,g.patientId).intensite||2)===3,re=g=>g.filter((q,F)=>F&&w(q)&&w(g[F-1])&&q.t-Se(g[F-1])<=40),[P,G]=b(null),U=$.filter(g=>g>A()&&dt(e,g).length&&!e.reglages.fermetures.includes(g)).slice().sort((g,q)=>I(q)-I(g)),K=null;if(U.length>1&&I(U[0])>=8&&I(U[0])-I(U.at(-1))>=4){let g=U[0],q=we(e,g).liste.filter(F=>F.statut==="prevu").sort((F,le)=>(X(e,le.patientId).intensite||2)-(X(e,F.patientId).intensite||2));for(let F of U.slice(1).reverse()){for(let le of q){let ce=X(e,le.patientId).prefs;if(ot(F)===6&&!ce.jours.includes(6))continue;let T=Lt(e,ce,le.dur,{depuis:F,jours:1,n:3}).sort((W,Le)=>Math.abs(W.t-le.t)-Math.abs(Le.t-le.t))[0];if(T){K={a:le,de:g,...T};break}}if(K)break}}let te=E?$.slice().sort((g,q)=>I(q)-I(g))[0]:null,Ee=_.reduce((g,q)=>g+re(q.liste).length,0),Te=g=>new Intl.DateTimeFormat("fr-FR",{weekday:"long"}).format(ie(g)),ke=m.startsWith("w")?e.attente.find(g=>g.id===m):X(e,m),et=ke&&!m.startsWith("w")?e.rdv.filter(g=>g.patientId===ke.id).at(-1)?.serviceId:null,Ge=ke&&se(e,m.startsWith("w")?ke.serviceId:et&&et!=="premier"?et:"suivi"),zt=ke?Lt(e,ke.prefs,Ge.duree,{depuis:n<A()?A():n,jours:13,n:6}):[];function x(g){try{if(m.startsWith("w")){let{annuler:q}=Vn(m,g.date,g.t);L(`Place réservée à ${ke.prenom} ${B(g.date)} à ${z(g.t)}, message envoyé.`,q)}else{let{annuler:q}=un({patientId:m,date:g.date,t:g.t,serviceId:Ge.id,mode:ke.prefs.mode});L(`Séance posée ${B(g.date)} à ${z(g.t)}.`,q)}p(""),a(Nt(g.date)),o(Math.min(5,ot(g.date)-1))}catch(q){L(q.message)}}function R(g,q){if(v.current=!1,g.pointerType==="touch"||q.statut!=="prevu"||g.button!==0)return;let F=g.currentTarget.getBoundingClientRect(),le=g.clientY-F.top,ce=g.clientX,T=g.clientY,W=null,Le=Re=>{if(!W&&Math.hypot(Re.clientX-ce,Re.clientY-T)<6)return;let yt=[...f.current.querySelectorAll(".col")].find(bi=>{let zs=bi.getBoundingClientRect();return Re.clientX>=zs.left&&Re.clientX<zs.right});if(!yt)return;let hi=yt.getBoundingClientRect(),Ps=Math.min(Ds-q.dur,Math.max(vn,Math.round((vn+(Re.clientY-hi.top-le)/Ke)/15)*15)),Ts=yt.dataset.date;W={id:q.id,date:Ts,t:Ps,dur:q.dur,erreur:Ce(e,Ts,Ps,q.dur,{saufRdv:q.id})},C(W)},at=()=>{if(removeEventListener("pointermove",Le),removeEventListener("pointerup",at),removeEventListener("pointercancel",at),C(null),!W||(v.current=!0,W.date===q.date&&W.t===q.t))return;if(W.erreur)return L(W.erreur);let{annuler:Re}=cn(q.id,W.date,W.t);L(`Déplacée au ${B(W.date)} à ${z(W.t)}. Le patient est prévenu.`,Re)};addEventListener("pointermove",Le),addEventListener("pointerup",at),addEventListener("pointercancel",at)}function N(g,q){if(v.current){v.current=!1;return}if(g.target!==g.currentTarget&&!g.target.classList.contains("col__ouvert"))return;let F=g.currentTarget.getBoundingClientRect(),le=Math.round((vn+(g.clientY-F.top)/Ke-25)/30)*30;l({date:q,t:Math.max(540,le)})}let H=[...e.patients].sort((g,q)=>g.nom.localeCompare(q.nom)),Y=[];for(let g=9;g<=19;g++)Y.push(g*60);return i`
    <header class="g-tete">
      <div>
        <h1>Semaine équilibrée</h1>
        <p>${he($[0])} au ${he($[5])} · ${E} séances, ${fe(M)||"0 min"} · ${j?Math.round(M/j*100):0}\u00a0% de l’ouverture · ${y} à distance</p>
      </div>
      <div class="g-outils">
        <button type="button" class="rond" aria-label="Semaine précédente" onClick=${()=>a(D(n,-7))}>‹</button>
        <button type="button" class="btn" onClick=${()=>{a(s())}}>Cette semaine</button>
        <button type="button" class="rond" aria-label="Semaine suivante" onClick=${()=>a(D(n,7))}>›</button>
        <button type="button" class="btn" onClick=${()=>G({date:$.find(g=>g>=A())||$[0],t:780,dur:60,type:"ecriture",titre:"Temps pour soi",lieu:""})}>Réserver un temps</button>
        <button type="button" class="btn btn--plein" onClick=${()=>l({date:$.find(g=>g>=A())||$[0],t:540})}>Nouvelle séance</button>
      </div>
    </header>

    <div class="proposer">
      <label><span>Trouver un créneau pour</span>
        <select value=${m} onChange=${g=>p(g.target.value)}>
          <option value="">Choisir une personne…</option>
          <optgroup label="Liste d’attente">${e.attente.map(g=>i`<option value=${g.id}>${g.prenom} ${g.nom}</option>`)}</optgroup>
          <optgroup label="Patients">${H.map(g=>i`<option value=${g.id}>${J(g)}</option>`)}</optgroup>
        </select>
      </label>
      ${ke&&i`<p class="proposer__prefs">Préfère ${ke.prefs.jours.map(g=>ze[g]).join(" ou ")||"tous les jours"}, ${ct[ke.prefs.moment].toLowerCase()}, ${ke.prefs.mode==="cabinet"?"au cabinet":"à distance"}.</p>
        <div class="proposer__liste">
          ${zt.map(g=>i`<button type="button" class="proposition" onClick=${()=>x(g)}>
            <b>${V(Ct(g.date))} ${ie(g.date).getDate()} · ${z(g.t)}</b><small>${g.raisons.join(", ")||"libre"}</small>
          </button>`)}
          ${!zt.length&&i`<span class="vide">Aucun créneau libre sur la période.</span>`}
        </div>`}
    </div>

    ${!K&&te&&i`<p class="lecture-semaine"><b>${V(Te(te))}</b> porte le plus : ${we(e,te).liste.length} séances. ${Ee?`${Ee} enchaînement${Ee>1?"s":""} de deux séances lourdes à desserrer.`:"Aucune séance lourde n’en suit une autre."} ${_.filter(g=>g.pauses.some(([q,F])=>F-q>=45)).length} jours gardent une vraie pause.</p>`}
    ${K&&i`<div class="equilibre">
      <p><b>${V(B(K.de))} est votre journée la plus lourde</b> (${we(e,K.de).liste.length} séances). Déplacer ${J(X(e,K.a.patientId))} de ${z(K.a.t)} au ${B(K.date)} à ${z(K.t)} répartirait la semaine.</p>
      <button type="button" class="btn btn--petit" onClick=${()=>{let{annuler:g}=cn(K.a.id,K.date,K.t);L("Séance déplacée, la personne est prévenue. Vérifiez que cela lui convient.",g)}}>Déplacer et prévenir</button>
    </div>`}

    <div class="jours-onglets" role="group" aria-label="Jour affiché">
      ${$.map((g,q)=>i`<button type="button" aria-pressed=${q===r} onClick=${()=>o(q)}><span>${Ct(g)}</span><b>${ie(g).getDate()}</b><i style=${{"--c":Math.min(1,_[q].taux)}}></i></button>`)}
    </div>

    <div class="semaine" ref=${f} style=${{"--haut":`${Be(Ds)}px`}}>
      <div class="heures-col" aria-hidden="true">${Y.map(g=>i`<span style=${{top:`${Be(g)}px`}}>${z(g)}</span>`)}</div>
      ${$.map((g,q)=>{let F=_[q],le=e.rdv.filter(T=>T.date===g&&!Ye(T)),ce=e.demandes.filter(T=>T.date===g&&T.statut==="nouvelle");return i`<div class=${"jourcol"+(q===r?" actif":"")+(g===A()?" auj":"")}>
          <div class="jourcol__tete">
            <span><b>${V(Ct(g))} ${ie(g).getDate()}</b></span>
            <div class=${"charge"+(F.taux>.7?" charge--forte":"")} role="img" aria-label=${`Charge : ${F.liste.length} séances, ${fe(F.minutes)||"aucune"}`}><i style=${{width:`${Math.min(100,F.taux*100)}%`}}></i></div>
            <small>${F.liste.length?`${F.liste.length} · ${fe(F.minutes)}`:e.reglages.fermetures.includes(g)?"fermé":"libre"}${re(F.liste).length?i`<em>2 lourdes à la suite</em>`:F.serieMax>=3?i`<em>${F.serieMax} à la suite</em>`:""}</small>
            <span class="emotion" role="img" aria-label=${`Charge émotionnelle ${I(g)}`} title="Charge émotionnelle du jour">${F.liste.map(T=>i`<i class=${"e"+(X(e,T.patientId).intensite||2)}></i>`)}</span>
          </div>
          <div class="col" data-date=${g} onClick=${T=>N(T,g)}>
            ${(e.reglages.fermetures.includes(g)?[]:dt(e,g)).map(([T,W])=>i`<span class="col__ouvert" style=${{top:`${Be(T)}px`,height:`${(W-T)*Ke}px`}}></span>`)}
            ${Y.map(T=>i`<span class="col__trait" style=${{top:`${Be(T)}px`}}></span>`)}
            ${F.pauses.filter(([T,W])=>W-T>=40).map(([T,W])=>i`<span class="pause" style=${{top:`${Be(T)+3}px`,height:`${(W-T)*Ke-6}px`}}>pause ${fe(W-T)}</span>`)}
            ${g===A()&&lt()>vn&&lt()<Ds&&i`<span class="col__maintenant" style=${{top:`${Be(lt())}px`}}></span>`}
            ${F.liste.map(T=>{let W=X(e,T.patientId);return i`<button type="button" class=${`rdv-bloc ${T.mode} ${T.statut}${h?.id===T.id?" en-main":""}`} style=${{top:`${Be(T.t)}px`,height:`${T.dur*Ke-2}px`}}
                aria-label=${`${J(W)}, ${B(T.date)} à ${z(T.t)}, ${T.mode==="distance"?"à distance":"au cabinet"}`}
                onPointerDown=${Le=>R(Le,T)} onClick=${()=>{v.current?v.current=!1:c(T.id)}}>
                <b><i class=${"pt-int e"+(W.intensite||2)}></i>${W.prenom} ${W.nom[0]}.</b><small>${z(T.t)}${T.mode==="distance"?" · visio":""}${T.serviceId==="couple"?" · couple":T.serviceId==="premier"?" · 1re":""}</small>
              </button>`})}
            ${(e.blocs||[]).filter(T=>T.date===g).map(T=>i`<button type="button" class=${"bloc-temps "+T.type} style=${{top:`${Be(T.t)}px`,height:`${T.dur*Ke-2}px`}} title=${`${T.titre}, ${T.lieu}`} onClick=${W=>{W.stopPropagation(),G(T)}}><b>${T.titre}</b><small>${z(T.t)}</small></button>`)}
            ${ce.map(T=>i`<a class="rdv-bloc demande" href="#/gestion/demandes" style=${{top:`${Be(T.t)}px`,height:`${T.dur*Ke-2}px`}}><b>${T.prenom} ${T.nom[0]}.</b><small>à confirmer</small></a>`)}
            ${h?.date===g&&i`<span class=${"fantome"+(h.erreur?" impossible":"")} style=${{top:`${Be(h.t)}px`,height:`${h.dur*Ke-2}px`}}>${z(h.t)}</span>`}
            ${zt.filter(T=>T.date===g).map(T=>i`<button type="button" class="creneau-propose" style=${{top:`${Be(T.t)}px`,height:`${Ge.duree*Ke-2}px`}} onClick=${()=>x(T)}>Proposé · ${z(T.t)}</button>`)}
          </div>
        </div>`})}
    </div>
    <p class="legende-semaine"><span><i class="cabinet"></i> au cabinet</span><span><i class="distance"></i> à distance</span><span><i class="demande"></i> à confirmer</span><span><i class="temps"></i> temps réservé</span><span><i class="pt-int e3"></i> séance lourde</span><span>Pause minimale : ${e.reglages.pause}\u00a0min.</span><span class="seul-souris">Glissez une séance pour la déplacer.</span></p>

    <section class="horizon" aria-label="Charge sur dix semaines">
      <h2>Dix semaines</h2>
      <div>${Array.from({length:10},(g,q)=>D(Nt(A()),(q-4)*7)).map(g=>{let q=[0,1,2,3,4,5].map(ce=>D(g,ce)),F=q.reduce((ce,T)=>ce+we(e,T).minutes,0)/60,le=q.reduce((ce,T)=>ce+I(T),0);return i`<button type="button" aria-pressed=${g===n} onClick=${()=>a(g)} aria-label=${`Semaine du ${he(g)} : ${F.toFixed(0)} heures`}>
          <span><i class="h" style=${{height:`${F*3}px`}}></i><i class="w" style=${{height:`${le*1.4}px`}}></i></span><b>${F.toFixed(0)} h</b><small>${he(g)}</small></button>`})}</div>
      <p class="note"><i class="cle cle--sommeil"></i> heures de séance <i class="cle cle--aube"></i> charge émotionnelle. Au-delà de la quatrième semaine, l’agenda se remplit encore.</p>
    </section>

    ${P&&i`<${me} titre=${P.id?P.titre:"Réserver un temps"} fermer=${()=>G(null)}>
      ${P.id?i`<p>${V(B(P.date))} à ${z(P.t)}, ${fe(P.dur)}. ${P.lieu}</p>
        <div class="actions"><button type="button" class="btn" onClick=${()=>G(null)}>Fermer</button><button type="button" class="btn btn--danger-doux" onClick=${()=>{let{annuler:g}=da(P.id);G(null),L("Créneau libéré.",g)}}>Libérer ce créneau</button></div>`:i`<form onSubmit=${g=>{g.preventDefault();try{let{annuler:q}=ca(P);G(null),L("Temps réservé : aucune séance ne pourra s’y poser.",q)}catch(q){L(q.message)}}}>
          <${k} libelle="Intitulé"><input required value=${P.titre} onInput=${g=>G({...P,titre:g.target.value})} /><//>
          <div class="duo">
            <${k} libelle="Nature"><select value=${P.type} onChange=${g=>G({...P,type:g.target.value})}><option value="ecriture">Écriture et administratif</option><option value="supervision">Supervision</option><option value="intervision">Intervision</option><option value="formation">Formation</option></select><//>
            <${k} libelle="Durée en minutes"><input type="number" min="15" step="15" value=${P.dur} onInput=${g=>G({...P,dur:+g.target.value||15})} /><//>
            <${k} libelle="Jour"><input type="date" value=${P.date} onInput=${g=>g.target.value&&G({...P,date:g.target.value})} /><//>
            <${k} libelle="Heure"><input type="time" step="900" value=${ut(P.t)} onInput=${g=>g.target.value&&G({...P,t:jt(g.target.value)})} /><//>
          </div>
          <div class="actions"><button type="button" class="btn" onClick=${()=>G(null)}>Retour</button><button class="btn btn--plein">Réserver</button></div>
        </form>`}
    <//>`}
    ${u&&i`<${Kt} key=${u} etat=${e} id=${u} fermer=${()=>c(null)} />`}
    ${d&&i`<${en} etat=${e} depart=${{...d,patientId:m&&!m.startsWith("w")?m:void 0}} fermer=${()=>l(null)} />`}`}var vn,Ds,Ke,Be,Ja=ae(()=>{ue();ve();pe();$e();Xn();vn=510,Ds=1185,Ke=1.02,Be=e=>(e-vn)*Ke});function uo({etat:e,q:t}){let s=dt(e,t.date),n=540,a=1170,r=o=>`${(o-n)/(a-n)*100}%`;return i`<div class="frise" role="img" aria-label=${`Journée du ${B(t.date)}, demande à ${z(t.t)}`}>
    ${s.map(([o,u])=>i`<span class="frise__ouvert" style=${{left:r(o),width:`calc(${r(u)} - ${r(o)})`}}></span>`)}
    ${us(e,t.date,{saufDemande:t.id}).map(o=>i`<i style=${{left:r(o.t),width:`calc(${r(Se(o))} - ${r(o.t)})`}} title=${z(o.t)}></i>`)}
    <i class="demandee" style=${{left:r(t.t),width:`calc(${r(t.t+t.dur)} - ${r(t.t)})`}}></i>
  </div><p class="frise__heures"><span>9 h</span><span>13 h</span><span>19 h 30</span></p>`}function co({etat:e,q:t}){let[s,n]=b(null),[a,r]=b(null),[o,u]=b("c1"),[c,d]=b(""),l=se(e,t.serviceId),m=Ce(e,t.date,t.t,t.dur,{saufDemande:t.id}),p=Lt(e,{jours:[new Date(t.date+"T12:00").getDay()],moment:ls(t.t)},t.dur,{n:4,depuis:D(A(),1)}),h=v=>{try{let{annuler:$}=zr(t.id,{...v,mot:c.trim()||void 0});L(`Séance confirmée, ${t.prenom} est prévenu.`,$)}catch($){L($.message)}},C=(v,$)=>{n(s===v?null:v),d($)},f=(v,$)=>{let{annuler:_}=On(t.id,v,c.trim(),v==="orientee"?o:void 0);v==="orientee"&&ht("orientation",null,{destinataire:`${t.prenom} ${t.nom}`,confrereId:o,partage:!1,demandeId:t.id,texte:`Je vous oriente ${t.prenom} ${t.nom}, qui m’a contactée avec la demande suivante : « ${t.message} » Je reste disponible pour échanger à son sujet, avec son accord.`}),L($,_)};return i`
    <section class="demande__choix">
      <h3>Créneau demandé</h3>
      <p><b>${V(B(t.date))} à ${z(t.t)}</b><br />${l.nom}, ${ye[t.mode].toLowerCase()}.</p>
      <${uo} etat=${e} q=${t} />
      ${m&&i`<p class="champ__erreur" role="alert">${m}</p>`}
      <div class="actions actions--gauche">
        <button type="button" class="btn btn--plein" disabled=${!!m} onClick=${()=>h()}>Accepter</button>
        <button type="button" class="btn" aria-expanded=${s==="autre"} onClick=${()=>C("autre","")}>Autre créneau</button>
        <button type="button" class="btn" aria-expanded=${s==="orienter"} onClick=${()=>C("orienter",`Bonjour ${t.prenom}, au vu de votre demande, je vous conseille une personne plus à même de vous accompagner.`)}>Orienter</button>
        <button type="button" class="btn" onClick=${()=>f("attente",`${t.prenom} rejoint la liste d’attente.`)}>Liste d’attente</button>
        <button type="button" class="btn btn--danger-doux" aria-expanded=${s==="refuser"} onClick=${()=>C("refuser",`Bonjour ${t.prenom}, je ne peux pas donner suite à votre demande sur ce créneau.`)}>Refuser</button>
      </div>
      ${s==="autre"&&i`<div class="bloc">
        <p class="note">Libres et proches de la demande :</p>
        <div class="attente-liste__props">${p.map(v=>i`<button type="button" class="proposition" onClick=${()=>h(v)}><b>${V(Z(v.date))} · ${z(v.t)}</b><small>${v.raisons.join(", ")||"libre"}</small></button>`)}</div>
        <${fn} etat=${e} dur=${t.dur} valeur=${a} choisir=${r} />
        <button type="button" class="btn btn--plein" disabled=${!a} onClick=${()=>h(a)}>Confirmer ce créneau</button>
      </div>`}
      ${s==="orienter"&&i`<div class="bloc">
        <${k} libelle="Vers"><select value=${o} onChange=${v=>u(v.target.value)}>${Ut.map(v=>i`<option value=${v.id}>${v.nom}, ${v.role.toLowerCase()}</option>`)}</select><//>
        <p class="note">${Xe(o).pour}. ${Xe(o).adresse}, ${Xe(o).tel}.</p>
        <${k} libelle="Message à la personne"><textarea rows="3" value=${c} onInput=${v=>d(v.target.value)}></textarea><//>
        <button type="button" class="btn btn--plein" disabled=${!c.trim()} onClick=${()=>f("orientee","Orientation envoyée, courrier ajouté aux documents.")}>Orienter et préparer le courrier</button>
      </div>`}
      ${s==="refuser"&&i`<div class="bloc">
        <${k} libelle="Message à la personne"><textarea rows="3" value=${c} onInput=${v=>d(v.target.value)}></textarea><//>
        <button type="button" class="btn btn--danger" disabled=${!c.trim()} onClick=${()=>f("refusee","Demande refusée, message ajouté.")}>Envoyer le refus</button>
      </div>`}
    </section>`}function Ba({etat:e,id:t}){let[s,n]=b("toutes"),[a,r]=b(null),o=e.demandes.filter(m=>s==="toutes"||m.statut===s).slice().sort((m,p)=>(m.statut==="nouvelle"?0:1)-(p.statut==="nouvelle"?0:1)||p.creeLe.localeCompare(m.creeLe)),u=e.demandes.find(m=>m.id===t)||(matchMedia("(min-width: 900px)").matches?o[0]:null),c=e.demandes.filter(m=>m.reponduLe).map(m=>Math.round((new Date(m.reponduLe)-new Date(m.creeLe))/864e5)),d=e.demandes.filter(m=>m.statut==="nouvelle").length,l=u&&e.documents.find(m=>m.demandeId===u.id);return i`
    <header class="g-tete"><div><h1>Demandes</h1><p>${d} à traiter · réponse en ${c.length?(c.reduce((m,p)=>m+p,0)/c.length).toFixed(1).replace(".",","):"0"} jour en moyenne</p></div>
      <div class="bascule" role="group" aria-label="Filtrer">${[["toutes","Toutes"],["nouvelle","À traiter"],["acceptee","Acceptées"],["orientee","Orientées"]].map(([m,p])=>i`<button type="button" aria-pressed=${s===m} onClick=${()=>n(m)}>${p}</button>`)}</div></header>
    <div class=${"maitre"+(t?" maitre--ouvert":"")}>
      <div class="maitre__liste panneau-g">
        ${!o.length&&i`<p class="vide">Aucune demande.</p>`}
        <ul>${o.map(m=>i`<li><a href=${"#/gestion/demandes/"+m.id} aria-current=${u?.id===m.id?"true":null}>
          <span><b>${m.prenom} ${m.nom}</b><small>${se(e,m.serviceId).nom} · ${de(m.creeLe)}</small></span>
          <span class=${"etat etat--"+m.statut}>${Ha[m.statut]}</span></a></li>`)}</ul>
      </div>
      <div class="maitre__detail panneau-g">
        ${u?i`<a class="maitre__retour lien" href="#/gestion/demandes">‹ Toutes les demandes</a>
          <header class="demande__tete"><h2>${u.prenom} ${u.nom}</h2><span class=${"etat etat--"+u.statut}>${Ha[u.statut]}</span><p>${u.email} · ${u.tel}</p></header>
          <div class="demande__corps">
            <section>
              <h3>Ce que la personne écrit</h3>
              <blockquote>${u.message||"Aucun message."}</blockquote>
              <ol class="jalons">
                <li><time>${Z(u.creeLe)}</time><span>Demande reçue depuis le site</span></li>
                ${u.reponduLe&&i`<li><time>${Z(u.reponduLe)}</time><span>${{acceptee:"Séance confirmée",orientee:`Orientée vers ${Xe(u.confrereId)?.nom}`,attente:"Placée en liste d’attente",refusee:"Refusée",retiree:"Retirée par la personne"}[u.statut]}</span></li>`}
              </ol>
              ${u.reponse&&i`<h3>Réponse envoyée</h3><blockquote>${u.reponse}</blockquote>`}
              <p class="note">${u.statut==="nouvelle"?`En attente depuis ${je(u.creeLe)} jour${je(u.creeLe)>1?"s":""}. Le créneau est retenu jusqu’à votre réponse.`:""}</p>
            </section>
            ${u.statut==="nouvelle"?i`<${co} key=${u.id} etat=${e} q=${u} />`:i`<section>
              <h3>Suite</h3>
              <div class="actions actions--gauche">
                ${u.patientId&&e.patients.some(m=>m.id===u.patientId)&&i`<a class="btn btn--plein" href=${"#/gestion/patients/"+u.patientId}>Ouvrir le dossier</a>`}
                ${l&&i`<button type="button" class="btn" onClick=${()=>r(l)}>Lire le courrier d’orientation</button>`}
                ${u.statut==="attente"&&i`<a class="btn" href="#/gestion/attente">Voir la liste d’attente</a>`}
              </div>
              ${u.statut==="orientee"&&i`<p class="note">${Xe(u.confrereId)?.nom}, ${Xe(u.confrereId)?.role.toLowerCase()}, ${Xe(u.confrereId)?.tel}.</p>`}
            </section>`}
          </div>
          ${e.session.demandeId===u.id&&i`<a class="lien" href="#/client" onClick=${()=>Ht(u.statut==="acceptee"?{demandeId:u.id,patientId:u.patientId}:{demandeId:u.id,patientId:null})}>Voir ce que ${u.prenom} voit dans son espace</a>`}
        `:i`<p class="vide">Choisissez une demande.</p>`}
        <section class="confreres"><h3>Carnet de confrères</h3><ul>${Ut.map(m=>i`<li><b>${m.nom}</b><span>${m.role}</span><small>${m.tel}</small></li>`)}</ul></section>
      </div>
    </div>
    ${a&&i`<${Ve} etat=${e} doc=${a} fermer=${()=>r(null)} />`}`}var Ha,Ga=ae(()=>{ue();ve();pe();$e();Je();Pe();Ha={nouvelle:"À traiter",acceptee:"Acceptée",orientee:"Orientée",attente:"En attente",refusee:"Refusée",retiree:"Retirée"}});function Ya({p:e,fermer:t}){let[s,n]=b({prenom:e?.prenom||"",nom:e?.nom||"",email:e?.email||"",tel:e?.tel||"",motif:e?.motif||"",motifLong:e?.motifLong||"",profession:e?.profession||"",naissance:e?.naissance||"",medecin:e?.medecin||"",adresse:e?.adresse||"",statut:e?.statut||"actif",intensite:String(e?.intensite||2)}),[a,r]=b(e?.prefs||{jours:[],moment:"matin",mode:"cabinet"}),[o,u]=b({}),c=d=>({value:s[d],onInput:l=>n({...s,[d]:l.target.value})});return i`<${me} titre=${e?"Modifier le dossier":"Nouveau patient"} fermer=${t} large>
    <form novalidate onSubmit=${d=>{d.preventDefault();let l=Dt(s);if(u(l),Object.keys(l).length)return;let{res:m,annuler:p}=pn(e?.id,{...s,intensite:+s.intensite,naissance:s.naissance||null,prefs:a});L(e?"Dossier enregistré.":"Dossier créé.",p),t(),e||Ie("#/gestion/patients/"+m)}}>
      <div class="duo">
        <${k} libelle="Prénom" erreur=${o.prenom}><input ...${c("prenom")} /><//>
        <${k} libelle="Nom" erreur=${o.nom}><input ...${c("nom")} /><//>
        <${k} libelle="E-mail" erreur=${o.email}><input type="email" ...${c("email")} /><//>
        <${k} libelle="Téléphone" erreur=${o.tel}><input type="tel" ...${c("tel")} /><//>
        <${k} libelle="Date de naissance"><input type="date" ...${c("naissance")} /><//>
        <${k} libelle="Activité"><input ...${c("profession")} /><//>
        <${k} libelle="Adresse"><input ...${c("adresse")} /><//>
        <${k} libelle="Médecin traitant"><input ...${c("medecin")} /><//>
      </div>
      <${k} libelle="Motif en une phrase"><input ...${c("motif")} /><//>
      <${k} libelle="Ce qui amène la personne"><textarea rows="3" ...${c("motifLong")}></textarea><//>
      <div class="duo">
        <${k} libelle="Suivi"><select ...${c("statut")}>${Object.entries(hn).map(([d,l])=>i`<option value=${d}>${l}</option>`)}</select><//>
        <${k} libelle="Charge émotionnelle des séances" aide="Pour équilibrer votre semaine, jamais montrée."><select ...${c("intensite")}><option value="1">Légère</option><option value="2">Soutenue</option><option value="3">Forte</option></select><//>
      </div>
      <${bt} valeur=${a} changer=${r} />
      <div class="actions"><button type="button" class="btn" onClick=${t}>Retour</button><button class="btn btn--plein">Enregistrer</button></div>
    </form>
  <//>`}function po({etat:e,p:t,ouvrirRdv:s}){let n=e.rdv.filter(l=>l.patientId===t.id),a=n.filter(l=>l.statut==="prevu"&&!be(l)),r=n.filter(l=>be(l)).reverse(),o=e.factures.filter(l=>l.patientId===t.id&&l.statut!=="annulee"),u=e.notes.filter(l=>l.patientId===t.id).sort((l,m)=>m.date.localeCompare(l.date))[0],c=a[0]&&e.preparations.find(l=>l.rdvId===a[0].id&&l.partage),d=e.taches.filter(l=>l.patientId===t.id&&!l.faite);return i`<div class="fiche-cols">
    <div class="pile">
      <section><h3>Ce qui amène</h3><p>${t.motifLong||t.motif||"À renseigner."}</p></section>
      ${u&&i`<section class="bloc-prive-lecture"><h3><${kt} /> Dernière note</h3><p><b>${u.theme}.</b> ${u.observe}</p><p><b>À suivre :</b> ${u.suite}</p></section>`}
      ${c&&i`<section class="bloc-partage-lecture"><h3><${qt} /> Pour la prochaine séance, ${t.prenom} écrit</h3><p>${c.sujets.join(", ")}</p><p>${c.texte}</p></section>`}
      <section><h3>Objectifs en cours</h3>${e.objectifs.filter(l=>l.patientId===t.id&&l.statut==="en_cours").map(l=>i`<p class="ligne-obj"><span>${l.titre}</span>${l.evals.length?i`<${At} valeur=${l.evals.at(-1).v} />`:i`<small>pas encore mesuré</small>`}</p>`)}</section>
      ${d.length>0&&i`<section><h3>À faire pour ce dossier</h3><ul class="liste liste--fine">${d.map(l=>i`<li><span>${l.texte}</span><span class="note">${de(l.echeance)}</span></li>`)}</ul></section>`}
    </div>
    <div class="pile">
      <section><h3>Repères</h3><dl class="reperes">
        ${t.naissance&&i`<div><dt>Âge</dt><dd>${Pn(t.naissance)} ans</dd></div>`}
        ${t.profession&&i`<div><dt>Activité</dt><dd>${t.profession}</dd></div>`}
        <div><dt>Suivi ouvert</dt><dd>${_e(t.depuis)}</dd></div>
        <div><dt>Séances honorées</dt><dd>${n.filter(l=>l.statut==="honore").length}</dd></div>
        <div><dt>Absences, annulations tardives</dt><dd>${n.filter(l=>l.statut==="absent"||l.statut==="annule_tardif").length}</dd></div>
        <div><dt>Reste à régler</dt><dd>${O(o.reduce((l,m)=>l+oe(m),0))}</dd></div>
        <div><dt>Préfère</dt><dd>${t.prefs.jours.map(l=>ze[l]).join(" ou ")||"tous les jours"}, ${ct[t.prefs.moment].toLowerCase()}, ${ye[t.prefs.mode].toLowerCase()}</dd></div>
        <div><dt>Rappel</dt><dd>${{sms:"SMS",email:"e-mail",aucun:"aucun"}[t.conf.rappel]}</dd></div>
        <div><dt>Médecin</dt><dd>${t.medecin||"non renseigné"}</dd></div>
        <div><dt>À prévenir</dt><dd>${t.proche?`${t.proche.nom}, ${t.proche.tel}`:"non renseigné"}</dd></div>
        <div><dt>Adresse</dt><dd>${t.adresse||"non renseignée"}</dd></div>
      </dl></section>
      <section><h3>Séances</h3>
        ${!n.length&&i`<p class="vide">Aucune séance.</p>`}
        <ul class="liste liste--fine">${[...a.slice(0,3).reverse(),...r.slice(0,7)].map(l=>i`<li><button type="button" class="lien" onClick=${()=>s(l.id)}>${V(Z(l.date))}, ${z(l.t)}</button><span class=${"etat etat--"+l.statut}>${Es[l.statut]}</span></li>`)}</ul>
      </section>
    </div>
  </div>`}function mo({etat:e,p:t}){let[s,n]=b(""),[a,r]=b("respiration"),[o,u]=b(""),[c,d]=b(""),[l,m]=b(null),p=e.objectifs.filter($=>$.patientId===t.id),h=e.assignations.filter($=>$.patientId===t.id),C=e.partages.filter($=>$.patientId===t.id),f=[...e.rdv.filter($=>$.patientId===t.id&&$.statut==="honore").map($=>$.date),...p.map($=>$.pose)].sort(),v=[...new Set(e.rdv.filter($=>$.patientId===t.id).map($=>$.date.slice(0,7)))].sort().slice(-12);return i`<div class="fiche-cols">
    <div class="pile">
      <section><h3>Objectifs posés ensemble</h3>
        ${!p.length&&i`<p class="vide">Aucun objectif.</p>`}
        ${p.map($=>i`<div class="objectif-g">
          <div><b>${$.titre}</b><small>${$.detail}</small><small>Posé le ${_e($.pose)}</small></div>
          <div class="objectif-g__droite">${$.evals.length?i`<span class="mini-evals" aria-label="Évolution de l’auto-évaluation">${$.evals.map(_=>i`<i style=${{"--v":_.v}} title=${`${he(_.date)} : ${_.v}/5`}></i>`)}</span>`:""}
          <select aria-label=${`Statut de l’objectif ${$.titre}`} value=${$.statut} onChange=${_=>{let{annuler:M}=Wr($.id,{statut:_.target.value});L("Objectif mis à jour, visible dans son espace.",M)}}><option value="propose">À discuter</option><option value="en_cours">En cours</option><option value="en_pause">En pause</option><option value="atteint">Atteint</option></select>
          <button type="button" class="lien lien--doux" onClick=${()=>{let{annuler:_}=Yr($.id);L("Objectif retiré.",_)}}>Retirer</button></div>
        </div>`)}
        <form class="ajout" onSubmit=${$=>{if($.preventDefault(),!s.trim())return;let{annuler:_}=Bn(t.id,s.trim(),"");n(""),L("Objectif ajouté.",_)}}><input aria-label="Nouvel objectif" placeholder="Nouvel objectif, avec ses mots" value=${s} onInput=${$=>n($.target.value)} /><button class="btn" disabled=${!s.trim()}>Ajouter</button></form>
      </section>
      <section><h3>Séances mois par mois</h3><div class="frise-mois">${v.map($=>{let _=e.rdv.filter(M=>M.patientId===t.id&&M.date.startsWith($)&&M.statut==="honore").length;return i`<div title=${`${_} séances`}><b>${_}</b><i style=${{height:`${_*9+2}px`}}></i><span>${$.slice(5)}/${$.slice(2,4)}</span></div>`})}</div></section>
    </div>
    <div class="pile">
      <section><h3>Exercices proposés</h3>
        <ul class="liste liste--fine">${h.map($=>i`<li><span><b>${qe($.exo).nom}</b><small>${$.consigne} · ${$.frequence}</small></span><button type="button" class="lien lien--doux" onClick=${()=>{let{annuler:_}=xs(t.id,$.exo,null);L("Exercice retiré.",_)}}>Retirer</button></li>`)}</ul>
        <form class="ajout ajout--empile" onSubmit=${$=>{$.preventDefault();let{annuler:_}=xs(t.id,a,o.trim()||qe(a).quand,"Au besoin");u(""),L("Proposé dans son espace.",_)}}>
          <select aria-label="Exercice à proposer" value=${a} onChange=${$=>r($.target.value)}>${on.map($=>i`<option value=${$.id}>${$.nom}</option>`)}</select>
          <input aria-label="Consigne" placeholder="Consigne personnalisée" value=${o} onInput=${$=>u($.target.value)} />
          <button class="btn">Proposer</button>
        </form>
      </section>
      <section><h3>Lectures choisies</h3>
        <ul class="liste liste--fine">${C.map($=>i`<li><button type="button" class="lien" onClick=${()=>m($.ressourceId)}>${Qe($.ressourceId).titre}</button><span class="liste__actions"><small class="note">${$.lu?"lue":"pas encore lue"}</small><button type="button" class="lien lien--doux" onClick=${()=>{let{annuler:_}=Xr($.id);L("Fiche retirée.",_)}}>Retirer</button></span></li>`)}</ul>
        <form class="ajout" onSubmit=${$=>{if($.preventDefault(),!c)return;let{annuler:_}=Qr(t.id,c);d(""),L("Fiche ajoutée à son espace.",_)}}>
          <select aria-label="Fiche à partager" value=${c} onChange=${$=>d($.target.value)}><option value="">Choisir une fiche…</option>${It.filter($=>!C.some(_=>_.ressourceId===$.id)).map($=>i`<option value=${$.id}>${$.titre}</option>`)}</select>
          <button class="btn" disabled=${!c}>Partager</button>
        </form>
      </section>
    </div>
    ${l&&i`<${Qt} id=${l} fermer=${()=>m(null)} />`}
  </div>`}function fo({etat:e,p:t}){let s=e.rdv.filter(c=>c.patientId===t.id&&c.statut==="honore").reverse(),n=e.notes.filter(c=>c.patientId===t.id).sort((c,d)=>d.date.localeCompare(c.date)),[a,r]=b(null),o=s.find(c=>!n.some(d=>d.rdvId===c.id)),u=e.rdv.find(c=>c.id===a);return i`<div class="notes-dossier">
    <p class="prive"><${kt} /> Ces notes ne figurent nulle part dans l’espace patient, ni dans la copie de ses données.</p>
    ${!u&&o&&i`<button type="button" class="btn btn--plein" onClick=${()=>r(o.id)}>Écrire la note du ${B(o.date)}</button>`}
    ${u&&i`<${Rs} key=${u.id} etat=${e} rdv=${u} fini=${()=>r(null)} />`}
    <ol class="journal-notes">${n.map(c=>i`<li>
      <time>${V(Z(c.date))} ${c.date.slice(0,4)}</time>
      <div><h4>${c.theme}</h4><p>${c.observe}</p>${c.suite&&i`<p class="suite"><b>À suivre :</b> ${c.suite}</p>`}
      <button type="button" class="lien" onClick=${()=>{r(c.rdvId),document.querySelector(".notes-dossier")?.scrollIntoView({block:"start"})}}>Modifier</button></div>
    </li>`)}</ol>
    ${!n.length&&i`<p class="vide">Aucune note.</p>`}
  </div>`}function $o({etat:e,p:t}){let s=e.humeurs.filter(o=>o.patientId===t.id).map(Yn).filter(Boolean).sort((o,u)=>u.date.localeCompare(o.date)),n=e.pratiques.filter(o=>o.patientId===t.id&&o.partage).sort((o,u)=>u.date.localeCompare(o.date)),a=e.preparations.filter(o=>o.patientId===t.id&&o.partage).sort((o,u)=>u.date.localeCompare(o.date)),r=e.syntheses.filter(o=>o.patientId===t.id).sort((o,u)=>u.date.localeCompare(o.date));return i`<div class="fiche-cols">
    <div class="pile">
      <section><h3>Humeur partagée</h3><p class="note">Uniquement ce que ${t.prenom} a choisi de partager.</p>
        <${Xt} entrees=${s} jours=${56} label="Humeur partagée" />
        ${s.length?i`<ul class="liste liste--fine">${s.slice(0,8).map(o=>i`<li><span><${At} valeur=${o.valeur} /> ${o.texte}${o.contextes.length?i`<small>${o.contextes.join(", ")}</small>`:""}</span><span class="note">${he(o.date)}</span></li>`)}</ul>`:i`<p class="vide">Rien de partagé.</p>`}
      </section>
    </div>
    <div class="pile">
      <section><h3>Préparations de séance</h3>${a.length?a.map(o=>i`<blockquote><b>${o.sujets.join(", ")}</b><br />${o.texte}</blockquote>`):i`<p class="vide">Aucune.</p>`}</section>
      <section><h3>Exercices pratiqués</h3>${n.length?i`<ul class="liste liste--fine">${n.slice(0,8).map(o=>i`<li><span>${qe(o.exo).nom}${o.apres?i`<small>${Ze[o.avant-1]?.[0].toLowerCase()} puis ${Ze[o.apres-1][0].toLowerCase()}</small>`:""}</span><span class="note">${he(o.date)}</span></li>`)}</ul>`:i`<p class="vide">Rien de partagé.</p>`}</section>
      <section class="bloc-partage-lecture"><h3><${qt} /> Ce qu’il ou elle voit de vos séances</h3>${r.length?r.slice(0,4).map(o=>i`<p><small>${he(o.date)}</small><br />${o.texte}</p>`):i`<p class="vide">Rien d’écrit pour son espace.</p>`}</section>
    </div>
  </div>`}function vo({etat:e,p:t}){let[s,n]=b(""),[a,r]=b(""),o=e.messages.filter(m=>m.patientId===t.id),u=[...new Set(o.map(m=>m.sujet))],[c,d]=b(null),l=c||o.at(-1)?.sujet||"Organisation";return i`<div class="echanges">
    <div class="puces" role="group" aria-label="Sujet">${[...new Set([...u,"Organisation","Entre deux séances"])].map(m=>i`<button type="button" class="puce" aria-pressed=${m===l} onClick=${()=>d(m)}>${m}</button>`)}</div>
    <${Wt} messages=${o.filter(m=>m.sujet===l)} moi="cabinet" />
    <form class="saisie" onSubmit=${m=>{m.preventDefault(),s.trim()&&(vt(t.id,"cabinet",s.trim(),l),n(""),r(""),L("Message ajouté à son espace."))}}>
      <${k} libelle="Partir d’un modèle"><select value=${a} onChange=${m=>{r(m.target.value);let p=e.modeles.find(h=>h.id===m.target.value);p&&n(p.texte.replaceAll("{prenom}",t.prenom))}}><option value="">Aucun</option>${e.modeles.map(m=>i`<option value=${m.id}>${m.titre}</option>`)}</select><//>
      <${k} libelle=${`Répondre à ${t.prenom}`}><textarea rows="3" value=${s} onInput=${m=>n(m.target.value)}></textarea><//>
      <button class="btn btn--plein" disabled=${!s.trim()}>Envoyer</button>
    </form>
  </div>`}function ho({etat:e,p:t}){let[s,n]=b(null),[a,r]=b(14),o=e.factures.filter(d=>d.patientId===t.id&&d.statut!=="annulee").sort((d,l)=>l.num.localeCompare(d.num)),u=o.reduce((d,l)=>d+l.montant,0),c=o.reduce((d,l)=>d+Fe(l),0);return i`<div>
    <dl class="chiffres chiffres--trois"><div><dt>Facturé</dt><dd>${O(u)}</dd></div><div><dt>Réglé</dt><dd>${O(c)}</dd></div><div><dt>Reste dû</dt><dd>${O(u-c)}</dd></div></dl>
    <table class="lignes"><thead><tr><th>Facture</th><th>Séance</th><th>État</th><th>Montant</th><th></th></tr></thead><tbody>
      ${o.slice(0,a).map(d=>i`<tr><td><button type="button" class="lien" onClick=${()=>n(d)}>${d.num}</button></td><td>${Z(d.date)}<small>${d.motif}${d.litige?" · en discussion":""}</small></td><td><span class=${"etat "+(d.statut==="reglee"?"etat--ok":"etat--du")}>${d.statut==="reglee"?"Réglée":Fe(d)?"En partie":"À régler"}</span></td><td>${O(d.montant)}</td><td>${d.statut==="a_regler"&&i`<button type="button" class="btn btn--petit" onClick=${()=>{let{annuler:l}=Jt(d.id,"Virement");L("Règlement enregistré.",l)}}>Encaisser</button>`}</td></tr>`)}
    </tbody></table>
    ${o.length>a&&i`<button type="button" class="lien" onClick=${()=>r(a+30)}>Voir plus (${o.length-a})</button>`}
    ${s&&i`<${Yt} etat=${e} f=${s} nom=${J(t)} fermer=${()=>n(null)} />`}
  </div>`}function bo({etat:e,p:t}){let[s,n]=b(null),a=e.documents.filter(u=>u.patientId===t.id).slice().sort((u,c)=>c.date.localeCompare(u.date)),r=s&&e.documents.find(u=>u.id===s),o=u=>{let c={bilan:`Suivi engagé pour : ${t.motif}
Évolution observée : à compléter.
Recommandations : à compléter.`,orientation:`Je vous adresse, avec son accord, ${J(t)}, que je reçois pour : ${t.motif}`},{res:d}=ht(u,t.id,{texte:c[u],...u==="orientation"?{confrereId:"c1"}:{}});L(`${Me[u]} créé, non partagé.`),n(d)};return i`<div>
    <ul class="liste">${a.map(u=>i`<li><span><b>${Me[u.type]}</b><small>${_e(u.date)}${"signeLe"in u?u.signeLe?" · signé":" · signature attendue":""}</small></span>
      <span class="liste__actions"><label class="interrupteur interrupteur--petit"><input type="checkbox" role="switch" checked=${u.partage} onChange=${c=>{Gn(u.id,{partage:c.target.checked}),L(c.target.checked?"Visible dans son espace.":"Retiré de son espace.")}} /><span>${u.partage?"Dans son espace":"Gardé ici"}</span></label>
      <button type="button" class="btn btn--petit" onClick=${()=>n(u.id)}>Ouvrir</button></span></li>`)}</ul>
    ${!a.length&&i`<p class="vide">Aucun document.</p>`}
    <div class="actions actions--gauche">${["attestation_suivi","bilan","orientation"].map(u=>i`<button type="button" class="btn" onClick=${()=>o(u)}>+ ${Me[u]}</button>`)}</div>
    ${r&&i`<${Ve} etat=${e} doc=${r} fermer=${()=>n(null)} actions=${(r.type==="bilan"||r.type==="orientation")&&i`<${go} doc=${r} />`} />`}
  </div>`}function go({doc:e}){let[t,s]=b(!1),[n,a]=b(e.texte||"");return t?i`<div class="edition-doc"><textarea rows="6" aria-label="Texte du document" value=${n} onInput=${r=>a(r.target.value)}></textarea>
    ${e.type==="orientation"&&i`<select aria-label="Destinataire" value=${e.confrereId} onChange=${r=>Gn(e.id,{confrereId:r.target.value})}>${Ut.map(r=>i`<option value=${r.id}>${r.nom}</option>`)}</select>`}
    <button type="button" class="btn" onClick=${()=>{Gn(e.id,{texte:n}),s(!1),L("Texte enregistré.")}}>Enregistrer le texte</button></div>`:i`<button type="button" class="btn" onClick=${()=>s(!0)}>Modifier le texte</button>`}function _o({etat:e,p:t,onglet:s}){let[n,a]=b(!1),[r,o]=b(!1),[u,c]=b(!1),[d,l]=b(!1),[m,p]=b(""),[h,C]=b(null),f=Wa.some(([_])=>_===s)?s:"synthese",v={synthese:po,parcours:mo,notes:fo,partage:$o,echanges:vo,honoraires:ho,documents:bo}[f],$=As(e,t.id);return i`<article class="dossier" aria-label=${`Dossier de ${J(t)}`}>
    <a class="dossier__retour lien" href="#/gestion/patients">‹ Tous les patients</a>
    <header class="dossier__tete">
      <span class="pastille pastille--grande">${De(t)}</span>
      <div><h2>${J(t)}</h2><p class="note">${t.email} · ${t.tel}</p>
        <p class="dossier__etats"><span class=${"etat etat--"+t.statut}>${hn[t.statut]}</span><${Zn} valeur=${t.intensite||2} /><span class="note">${$?`Prochaine séance ${de($.date)} à ${z($.t)}`:t.statut==="termine"?`Clos le ${_e(t.finLe)}`:"Aucune séance prévue"}</span></p></div>
      <div class="dossier__actions">
        <button type="button" class="btn btn--plein btn--petit" onClick=${()=>o(!0)}>Nouvelle séance</button>
        <button type="button" class="btn btn--petit" onClick=${()=>a(!0)}>Modifier</button>
        <a class="btn btn--petit" href="#/client" onClick=${()=>Ht({demandeId:e.session.demandeId,patientId:t.id})}>Voir son espace</a>
      </div>
    </header>
    <nav class="dossier__onglets" role="tablist" aria-label="Parties du dossier">${Wa.map(([_,M])=>i`<button type="button" role="tab" aria-selected=${_===f} onClick=${()=>Ie(`#/gestion/patients/${t.id}/${_}`)}>${M}</button>`)}</nav>
    ${t.statut==="termine"&&t.bilan&&i`<p class="rappel"><b>Bilan de clôture :</b> ${t.bilan}</p>`}
    <${v} key=${f} etat=${e} p=${t} ouvrirRdv=${C} />
    <footer class="dossier__pied">
      ${t.statut==="termine"?i`<button type="button" class="btn" onClick=${()=>{let{annuler:_}=Wn(t.id);L("Suivi rouvert.",_)}}>Rouvrir le suivi</button>`:i`<button type="button" class="btn" onClick=${()=>l(!0)}>Clore le suivi</button>`}
      <button type="button" class="btn btn--danger-doux" onClick=${()=>c(!0)}>Supprimer le dossier</button>
    </footer>
    ${n&&i`<${Ya} p=${t} fermer=${()=>a(!1)} />`}
    ${r&&i`<${en} etat=${e} depart=${{patientId:t.id}} fermer=${()=>o(!1)} />`}
    ${h&&i`<${Kt} key=${h} etat=${e} id=${h} fermer=${()=>C(null)} />`}
    ${d&&i`<${me} titre="Clore le suivi" fermer=${()=>l(!1)}>
      <p>Les séances à venir seront annulées sans frais. Le dossier reste consultable dans les archives.</p>
      <${k} libelle="Bilan de clôture"><textarea rows="3" value=${m} onInput=${_=>p(_.target.value)}></textarea><//>
      <div class="actions"><button type="button" class="btn" onClick=${()=>l(!1)}>Retour</button><button type="button" class="btn btn--plein" disabled=${!m.trim()} onClick=${()=>{let{annuler:_}=ma(t.id,m.trim());l(!1),L("Suivi clos.",_)}}>Clore</button></div>
    <//>`}
    ${u&&i`<${ge} titre="Supprimer le dossier" texte=${`Le dossier de ${J(t)}, ses séances, notes, messages et factures seront effacés.`} action="Supprimer" danger
      oui=${()=>{let{annuler:_}=Fr(t.id);L("Dossier supprimé.",_),Ie("#/gestion/patients")}} fermer=${()=>c(!1)} />`}
  </article>`}function Qa({etat:e,id:t,onglet:s}){let[n,a]=b(""),[r,o]=b("encours"),[u,c]=b("nom"),[d,l]=b(!1),m=f=>{let v=As(e,f.id);return v?v.date+String(v.t).padStart(4,"0"):"9"},p=e.patients.filter(f=>(r==="tous"||(r==="encours"?f.statut!=="termine":f.statut===r))&&Ae(`${J(f)} ${f.email} ${f.motif}`).includes(Ae(n.trim()))).sort((f,v)=>u==="nom"?f.nom.localeCompare(v.nom):u==="seance"?m(f).localeCompare(m(v)):v.depuis.localeCompare(f.depuis)),h=e.patients.find(f=>f.id===t)||(matchMedia("(min-width: 900px)").matches?p[0]:null),C=()=>tn("patients.csv",[["Nom","Prénom","Suivi","Depuis","E-mail","Téléphone","Séances honorées"],...p.map(f=>[f.nom,f.prenom,hn[f.statut],f.depuis,f.email,f.tel,e.rdv.filter(v=>v.patientId===f.id&&v.statut==="honore").length])]);return i`
    <header class="g-tete"><div><h1>Patients</h1><p>${e.patients.filter(f=>f.statut==="actif").length} suivis en cours, ${e.patients.filter(f=>f.statut==="termine").length} terminés</p></div>
      <div class="g-outils"><button type="button" class="btn" onClick=${C}>Exporter</button><button type="button" class="btn btn--plein" onClick=${()=>l(!0)}>Nouveau patient</button></div></header>
    <div class=${"patients"+(t?" patients--ouvert":"")}>
      <div class="patients__liste">
        <div class="filtres">
          <input type="search" placeholder="Nom ou motif" aria-label="Chercher un patient" value=${n} onInput=${f=>a(f.target.value)} />
          <select aria-label="Filtrer par suivi" value=${r} onChange=${f=>o(f.target.value)}><option value="encours">Suivis ouverts</option><option value="tous">Tous</option>${Object.entries(hn).map(([f,v])=>i`<option value=${f}>${v}</option>`)}</select>
          <select aria-label="Trier" value=${u} onChange=${f=>c(f.target.value)}><option value="nom">Par nom</option><option value="seance">Par prochaine séance</option><option value="recent">Plus récents</option></select>
        </div>
        ${!p.length&&i`<p class="vide">Aucun résultat.</p>`}
        <ul>${p.map(f=>{let v=As(e,f.id);return i`<li><a href=${"#/gestion/patients/"+f.id} aria-current=${h?.id===f.id?"true":null}>
            <span class="pastille">${De(f)}</span>
            <span><b>${J(f)}</b><small>${v?`${V(de(v.date))}, ${z(v.t)}`:hn[f.statut]}</small></span>
          </a></li>`})}</ul>
      </div>
      ${h&&i`<${_o} key=${h.id} etat=${e} p=${h} onglet=${t?s:void 0} />`}
    </div>
    ${d&&i`<${Ya} fermer=${()=>l(!1)} />`}`}var hn,Wa,As,Xa=ae(()=>{ue();ve();pe();$e();Je();Pe();Xn();Kn();Pt();hn={actif:"Suivi en cours",pause:"En pause",termine:"Terminé"},Wa=[["synthese","Synthèse"],["parcours","Parcours"],["notes","Notes privées"],["partage","Partagé"],["echanges","Échanges"],["honoraires","Honoraires"],["documents","Documents"]],As=(e,t)=>e.rdv.find(s=>s.patientId===t&&s.statut==="prevu"&&!be(s))});function xo({etat:e,fermer:t}){let[s,n]=b({prenom:"",nom:"",email:"",tel:"",note:"",serviceId:"premier"}),[a,r]=b({jours:[],moment:"soir",mode:"cabinet"}),[o,u]=b({}),c=d=>({value:s[d],onInput:l=>n({...s,[d]:l.target.value})});return i`<${me} titre="Ajouter à la liste d’attente" fermer=${t}>
    <form novalidate onSubmit=${d=>{d.preventDefault();let l=Dt(s);if(a.jours.length||(l.jours="Choisissez au moins un jour."),u(l),Object.keys(l).length)return;let{annuler:m}=Nn({...s,prefs:a});L("Personne ajoutée.",m),t()}}>
      <div class="duo">
        <${k} libelle="Prénom" erreur=${o.prenom}><input ...${c("prenom")} /><//>
        <${k} libelle="Nom" erreur=${o.nom}><input ...${c("nom")} /><//>
        <${k} libelle="E-mail" erreur=${o.email}><input type="email" ...${c("email")} /><//>
        <${k} libelle="Téléphone" erreur=${o.tel}><input type="tel" ...${c("tel")} /><//>
      </div>
      <${k} libelle="Séance"><select ...${c("serviceId")}>${e.services.map(d=>i`<option value=${d.id}>${d.nom}</option>`)}</select><//>
      <${bt} valeur=${a} changer=${r} />
      ${o.jours&&i`<p class="champ__erreur" role="alert">${o.jours}</p>`}
      <${k} libelle="Remarque"><input ...${c("note")} /><//>
      <div class="actions"><button type="button" class="btn" onClick=${t}>Retour</button><button class="btn btn--plein">Ajouter</button></div>
    </form>
  <//>`}function Za({etat:e}){let[t,s]=b(!1),[n,a]=b(null),r=[...e.attente].sort((c,d)=>c.depuis.localeCompare(d.depuis)),o=D(A(),21),u=e.rdv.filter(c=>!Ye(c)&&c.date>A()&&c.date<=o&&!e.rdv.some(d=>d.date===c.date&&Ye(d)&&d.t<Se(c)&&d.t+d.dur>c.t)).slice(0,6);return i`
    <header class="g-tete"><div><h1>Liste d’attente</h1><p>Les créneaux libres sont classés selon les préférences et l’équilibre de vos journées.</p></div>
      <button type="button" class="btn btn--plein" onClick=${()=>s(!0)}>Ajouter une personne</button></header>
    ${!r.length&&i`<div class="vide vide--page"><p>Personne n’attend de place.</p></div>`}
    <div class="attente-page"><ul class="attente-liste">
      ${r.map(c=>{let d=se(e,c.serviceId),l=Lt(e,c.prefs,d.duree,{n:3}),m=je(c.depuis);return i`<li>
          <div>
            <h2>${c.prenom} ${c.nom}</h2>
            <p>${d.nom}, ${fe(d.duree)} · depuis ${m} jour${m>1?"s":""}</p>
            <p class="note">${c.prefs.jours.map(p=>ze[p]).join(", ")||"tous les jours"} · ${ct[c.prefs.moment].toLowerCase()} · ${ye[c.prefs.mode].toLowerCase()}${c.note?` · « ${c.note} »`:""}</p>
          </div>
          <div class="attente-liste__props">
            ${l.map(p=>i`<button type="button" class="proposition" onClick=${()=>{try{let{annuler:h}=Vn(c.id,p.date,p.t);L(`${c.prenom} a sa place ${Z(p.date)} à ${z(p.t)}. Message envoyé.`,h)}catch(h){L(h.message)}}}><b>${V(Z(p.date))} · ${z(p.t)}</b><small>${p.raisons.join(", ")||"libre"}</small></button>`)}
            ${!l.length&&i`<span class="vide">Aucun créneau libre.</span>`}
          </div>
          <div class="attente-liste__fin"><a class="lien" href="#/gestion/semaine/${c.id}">Voir dans la semaine</a><button type="button" class="lien lien--doux" onClick=${()=>a(c)}>Retirer</button></div>
        </li>`})}
    </ul>
    <aside class="carte-g attente-cote">
      <h2>Places à venir</h2>
      <p class="note">Séances annulées dans les trois semaines et encore libres.</p>
      ${u.length?i`<ul class="liste liste--fine">${u.map(c=>i`<li><span>${V(Z(c.date))}, ${z(c.t)}</span><small class="note">${fe(c.dur)}</small></li>`)}</ul>`:i`<p class="vide">Aucune pour l’instant.</p>`}
      <h2>Délai d’attente</h2>
      <p class="chiffre-seul">${r.length?Math.round(r.reduce((c,d)=>c+je(d.depuis),0)/r.length):0} jours</p>
      <p class="note">en moyenne pour les personnes inscrites.</p>
      <h2>Si la liste s’allonge</h2>
      <p>Les confrères et consœurs du carnet peuvent recevoir plus tôt : <a href="#/gestion/demandes">voir les demandes et orientations</a>.</p>
    </aside></div>
    ${t&&i`<${xo} etat=${e} fermer=${()=>s(!1)} />`}
    ${n&&i`<${ge} titre="Retirer de la liste" texte=${`${n.prenom} ${n.nom} ne recevra plus de propositions.`} action="Retirer" danger oui=${()=>{let{annuler:c}=wr(n.id);L("Retiré de la liste.",c)}} fermer=${()=>a(null)} />`}`}var Ka=ae(()=>{ue();ve();pe();$e()});function yo({factures:e}){let t=ie(A()),s=[-5,-4,-3,-2,-1,0].map(u=>new Date(t.getFullYear(),t.getMonth()+u,1,12)),n=mt(e),a=s.map(u=>n.filter(c=>c.date.startsWith(An(u).slice(0,7))).reduce((c,d)=>c+d.montant,0)),r=Math.max(1,...a),o=new Intl.DateTimeFormat("fr-FR",{month:"short"});return i`<figure class="mois">
    <figcaption>Encaissements par mois</figcaption>
    <div class="mois__barres">${s.map((u,c)=>i`<div><b>${a[c]?Math.round(a[c]/100)+" €":"·"}</b><i style=${{height:`${a[c]/r*76}px`}}></i><span>${o.format(u)}</span></div>`)}</div>
  </figure>`}function Co({f:e,fermer:t}){let[s,n]=b("Carte"),[a,r]=b(String(oe(e)/100));return i`<${me} titre="Enregistrer un règlement" fermer=${t}>
    <p>${e.num}, total ${O(e.montant)}, reste <strong>${O(oe(e))}</strong>.</p>
    <${k} libelle="Montant reçu en euros"><input inputmode="decimal" value=${a} onInput=${o=>r(o.target.value)} /><//>
    <${k} libelle="Moyen de paiement"><select value=${s} onChange=${o=>n(o.target.value)}><option value="Carte">Carte</option><option value="Virement">Virement</option><option value="Espèces">Espèces</option><option value="Chèque">Chèque</option></select><//>
    <p class="simule">Démonstration : aucun mouvement d’argent réel.</p>
    <div class="actions"><button type="button" class="btn" onClick=${t}>Retour</button>
      <button type="button" class="btn btn--plein" onClick=${()=>{let o=Math.round(parseFloat(a.replace(",","."))*100);if(!(o>0)||o>oe(e))return L(`Montant entre 0,01 et ${O(oe(e))}.`);let{annuler:u}=Jt(e.id,s,o);L(o<oe(e)?"Versement partiel enregistré.":"Règlement enregistré.",u),t()}}>Enregistrer</button></div>
  <//>`}function jo({etat:e,fermer:t}){let[s,n]=b({patientId:e.patients[0]?.id,motif:"Attestation ou compte rendu",montant:""}),[a,r]=b(null);return i`<${me} titre="Nouvelle facture" fermer=${t}>
    <form novalidate onSubmit=${o=>{o.preventDefault();let u=Math.round(parseFloat(String(s.montant).replace(",","."))*100);if(!(u>0)||!s.motif.trim())return r("Indiquez une désignation et un montant positif.");let{annuler:c}=ta({patientId:s.patientId,motif:s.motif.trim(),montant:u});L("Facture créée.",c),t()}}>
      <${k} libelle="Patient"><select value=${s.patientId} onChange=${o=>n({...s,patientId:o.target.value})}>${[...e.patients].sort((o,u)=>o.nom.localeCompare(u.nom)).map(o=>i`<option value=${o.id}>${J(o)}</option>`)}</select><//>
      <${k} libelle="Désignation"><input value=${s.motif} onInput=${o=>n({...s,motif:o.target.value})} /><//>
      <${k} libelle="Montant en euros"><input inputmode="decimal" value=${s.montant} onInput=${o=>n({...s,montant:o.target.value})} /><//>
      ${a&&i`<p class="champ__erreur" role="alert">${a}</p>`}
      <div class="actions"><button type="button" class="btn" onClick=${t}>Retour</button><button class="btn btn--plein">Créer</button></div>
    </form>
  <//>`}function ei({etat:e}){let[t,s]=b(()=>{let P=sessionStorage.getItem("amarelle-filtre");return sessionStorage.removeItem("amarelle-filtre"),P||"toutes"}),[n,a]=b(""),[r,o]=b(1),[u,c]=b([]),[d,l]=b([]),[m,p]=b(null),[h,C]=b(null),[f,v]=b(null),[$,_]=b(!1),M=qn(e.factures),j=e.factures.filter(P=>t==="toutes"?P.statut!=="annulee":t==="retard"?pt(P):P.statut===t).filter(P=>Ae(`${P.num} ${J(X(e,P.patientId))}`).includes(Ae(n.trim()))).sort((P,G)=>G.date.localeCompare(P.date)||G.num.localeCompare(P.num)),E=j.reduce((P,G)=>P+G.montant,0),y=[...new Set(j.map(P=>P.date.slice(0,7)))],I=t==="toutes"&&!n?y.slice(0,r):y,w=d.filter(P=>{let G=e.factures.find(S=>S.id===P);return G&&G.statut==="a_regler"&&!G.litige});return i`
    <header class="g-tete"><div><h1>Factures</h1><p>Créées à chaque séance due. Exonérées de TVA.</p></div>
      <div class="g-outils"><button type="button" class="btn" onClick=${()=>tn("factures.csv",[["Numéro","Date","Patient","Désignation","Total TTC","Réglé","Reste dû"],...j.map(P=>[P.num,P.date,J(X(e,P.patientId)),P.motif,(P.montant/100).toFixed(2),(Fe(P)/100).toFixed(2),(oe(P)/100).toFixed(2)])])}>Exporter en CSV</button><button type="button" class="btn btn--plein" onClick=${()=>_(!0)}>Nouvelle facture</button></div></header>
    <div class="argent">
      <dl class="chiffres chiffres--quatre">
        <div><dt>Encaissé ce mois</dt><dd>${O(M.encaisseMois)}</dd></div>
        <div><dt>Facturé ce mois</dt><dd>${O(M.factureMois)}</dd></div>
        <div><dt>En attente</dt><dd>${O(M.attente)}<small>${M.nbAttente} facture${M.nbAttente>1?"s":""}</small></dd></div>
        <div class=${M.nbRetard?"alerte":""}><dt>En retard</dt><dd>${O(M.retard)}<small>${M.nbRetard} facture${M.nbRetard>1?"s":""}</small></dd></div>
      </dl>
      <${yo} factures=${e.factures} />
    </div>
    <div class="filtres">
      <input type="search" placeholder="Numéro ou patient" aria-label="Chercher une facture" value=${n} onInput=${P=>a(P.target.value)} />
      <div class="bascule" role="group" aria-label="Statut">
        ${[["toutes","Toutes"],["a_regler","À régler"],["retard","En retard"],["reglee","Réglées"],["annulee","Annulées"]].map(([P,G])=>i`<button type="button" aria-pressed=${t===P} onClick=${()=>{s(P),o(1),l([])}}>${G}</button>`)}
      </div>
      <p class="filtres__somme">${j.length} facture${j.length>1?"s":""}, ${O(E)}</p>
    </div>
    ${d.length>0&&i`<div class="lot" role="status"><span>${d.length} sélectionnée${d.length>1?"s":""}</span>
      <button type="button" class="btn btn--petit btn--plein" disabled=${!w.length} onClick=${()=>{let{annuler:P}=na(w);L(`${w.length} rappel${w.length>1?"s":""} ajouté${w.length>1?"s":""} aux messages.`,P),l([])}}>Envoyer un rappel</button>
      <button type="button" class="lien" onClick=${()=>l([])}>Désélectionner</button></div>`}
    ${!j.length&&i`<p class="vide vide--page">Aucune facture ici.</p>`}
    ${I.map(P=>{let G=j.filter(S=>S.date.startsWith(P));return i`<section class="mois-g">
      <header><h2>${V(nt(P))}</h2><span>${G.length} facture${G.length>1?"s":""}, ${O(G.reduce((S,U)=>S+U.montant,0))} · reste ${O(G.reduce((S,U)=>S+oe(U),0))}</span></header>
      <ul class="tableau">${G.slice(0,u.includes(P)?999:12).map(S=>i`<li>
        <span class="tableau__choix">${S.statut==="a_regler"&&i`<input type="checkbox" aria-label=${`Sélectionner ${S.num}`} checked=${d.includes(S.id)} onChange=${U=>l(U.target.checked?[...d,S.id]:d.filter(K=>K!==S.id))} />`}</span>
        <span class="tableau__num">${S.num}<small>${Z(S.date)}</small></span>
        <span class="tableau__qui"><a class="lien" href=${`#/gestion/patients/${S.patientId}/honoraires`}>${J(X(e,S.patientId))}</a><small>${S.motif}${S.litige?" · en discussion":""}${S.relanceLe?` · rappel ${he(S.relanceLe)}`:""}</small></span>
        <b class="tableau__montant">${O(S.montant)}${Fe(S)>0&&oe(S)>0?i`<small>reste ${O(oe(S))}</small>`:""}</b>
        <span class=${"etat "+(S.statut==="reglee"?"etat--ok":S.statut==="annulee"?"":pt(S)?"etat--retard":"etat--du")}>${S.statut==="reglee"?`Réglée le ${he(S.regleLe)}`:S.statut==="annulee"?"Annulée":pt(S)?"En retard":"À régler"}</span>
        <span class="tableau__actions">
          ${S.statut==="a_regler"&&i`<button type="button" class="btn btn--petit btn--plein" onClick=${()=>p(S)}>Encaisser</button><button type="button" class="lien lien--doux" onClick=${()=>v(S)}>Annuler</button>`}
          <button type="button" class="lien" onClick=${()=>C(S)}>Voir</button>
        </span>
      </li>`)}</ul>
      ${G.length>12&&!u.includes(P)&&i`<button type="button" class="lien" onClick=${()=>c([...u,P])}>Voir les ${G.length} factures du mois</button>`}
    </section>`})}
    ${I.length<y.length&&i`<button type="button" class="btn" onClick=${()=>o(r+3)}>Mois précédents (${y.length-I.length})</button>`}
    ${m&&i`<${Co} f=${m} fermer=${()=>p(null)} />`}
    ${h&&i`<${Yt} etat=${e} f=${h} nom=${J(X(e,h.patientId))} fermer=${()=>C(null)} />`}
    ${$&&i`<${jo} etat=${e} fermer=${()=>_(!1)} />`}
    ${f&&i`<${ge} titre="Annuler la facture" texte=${`${f.num} restera dans l’historique, marquée annulée.`} action="Annuler la facture" danger oui=${()=>{let{annuler:P}=ea(f.id,{statut:"annulee"});L("Facture annulée.",P)}} fermer=${()=>v(null)} />`}`}var ti=ae(()=>{ue();ve();pe();$e();Pe();Pt()});function ni({etat:e,id:t}){let[s,n]=b(""),[a,r]=b(""),[o,u]=b(null),[c,d]=b(""),[l,m]=b(null),p=new Map;for(let E of e.messages)p.set(E.patientId,E);let h=[...p.values()].sort((E,y)=>y.date.localeCompare(E.date)||y.t-E.t).filter(E=>Ae(J(X(e,E.patientId))).includes(Ae(s.trim()))),C=t||(matchMedia("(min-width: 900px)").matches?h[0]?.patientId:null),f=C&&X(e,C),v=e.messages.filter(E=>E.patientId===C),$=[...new Set(v.slice().reverse().map(E=>E.sujet))],_=$.includes(o)?o:$[0]||"Organisation";ee(()=>{u(null),r("")},[C]),ee(()=>{f&&Un(f.id,"patient",_)},[C,_,v.length]);let M=f&&e.rdv.find(E=>E.patientId===C&&E.statut==="prevu"&&!be(E)),j=l?.type==="document"&&e.documents.find(E=>E.patientId===C&&E.type===l.id);return i`
    <header class="g-tete"><div><h1>Messages</h1><p>${e.messages.filter(E=>E.de==="patient"&&!E.lu).length} non lus · réponses sous deux jours ouvrés</p></div></header>
    <div class=${"messagerie"+(t?" messagerie--ouvert":"")}>
      <div class="patients__liste">
        <input type="search" aria-label="Chercher une conversation" placeholder="Chercher une personne" value=${s} onInput=${E=>n(E.target.value)} />
        <ul>${h.map(E=>{let y=X(e,E.patientId),I=e.messages.filter(w=>w.patientId===y.id&&w.de==="patient"&&!w.lu).length;return i`<li><a href=${"#/gestion/messages/"+y.id} aria-current=${C===y.id?"true":null}><span class="pastille">${De(y)}</span>
            <span><b>${J(y)}</b><small class="coupe">${E.de==="cabinet"?"Vous : ":""}${E.texte}</small></span><small class="quand">${de(E.date)}${I?i`<em>${I}</em>`:""}</small></a></li>`})}</ul>
      </div>
      ${f?i`<section class="conversation">
        <a class="maitre__retour lien" href="#/gestion/messages">‹ Toutes les conversations</a>
        <header><h2>${J(f)}</h2></header>
        <div class="puces" role="group" aria-label="Sujet">${($.length?$:["Organisation"]).map(E=>i`<button type="button" class="puce" aria-pressed=${E===_} onClick=${()=>u(E)}>${E}</button>`)}</div>
        <${Wt} messages=${v.filter(E=>E.sujet===_)} moi="cabinet" ouvrirPj=${m} />
        <div class="modeles" aria-label="Modèles">${e.modeles.map(E=>i`<button type="button" class="puce" onClick=${()=>r(E.texte.replaceAll("{prenom}",f.prenom))}>${E.titre}</button>`)}</div>
        <form class="saisie" onSubmit=${E=>{E.preventDefault(),a.trim()&&(vt(f.id,"cabinet",a.trim(),_,c?{type:"ressource",id:c}:null),r(""),d(""),L("Message ajouté à son espace."))}}>
          <${k} libelle=${`Répondre à ${f.prenom}`}><textarea rows="3" value=${a} onInput=${E=>r(E.target.value)}></textarea><//>
          <div class="saisie__bas"><select aria-label="Joindre une fiche" value=${c} onChange=${E=>d(E.target.value)}><option value="">Sans pièce jointe</option>${It.map(E=>i`<option value=${E.id}>${E.titre}</option>`)}</select><button class="btn btn--plein" disabled=${!a.trim()}>Envoyer</button></div>
        </form>
      </section>
      <aside class="contexte carte-g">
        <h2>Le dossier</h2>
        <p>${f.motif}</p>
        <dl class="reperes">
          <div><dt>Prochaine séance</dt><dd>${M?`${V(Z(M.date))}, ${z(M.t)}`:"aucune"}</dd></div>
          <div><dt>Reste à régler</dt><dd>${O(e.factures.filter(E=>E.patientId===f.id).reduce((E,y)=>E+oe(y),0))}</dd></div>
          <div><dt>À prévenir</dt><dd>${f.proche?`${f.proche.nom}, ${f.proche.tel}`:"non renseigné"}</dd></div>
          <div><dt>Médecin</dt><dd>${f.medecin||"non renseigné"}</dd></div>
        </dl>
        <a class="btn btn--petit" href=${"#/gestion/patients/"+f.id}>Ouvrir le dossier</a>
        <${Bt} compact />
      </aside>`:i`<p class="vide">Choisissez une conversation.</p>`}
    </div>
    ${l?.type==="ressource"&&i`<${Qt} id=${l.id} fermer=${()=>m(null)} />`}
    ${j&&i`<${Ve} etat=${e} doc=${j} fermer=${()=>m(null)} />`}`}var si=ae(()=>{ue();ve();pe();$e();Pe();Je()});function So(){let e=A();return Array.from({length:12},(t,s)=>{let n=new Date(+e.slice(0,4),+e.slice(5,7)-12+s,1,12);return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`})}function ri({etat:e}){let[t,s]=b("seances"),[n,a]=b(null),r=So(),o=mt(e.factures),u=r.map(S=>{let U=e.rdv.filter(te=>te.date.startsWith(S)&&be(te)),K=new Set(e.patients.filter(te=>te.depuis.startsWith(S)).map(te=>te.id));return{m:S,seances:U.filter(te=>te.statut==="honore").length,absences:U.filter(te=>te.statut==="absent"||te.statut==="annule_tardif").length,encaisse:o.filter(te=>te.date.startsWith(S)).reduce((te,Ee)=>te+Ee.montant,0),nouveaux:K.size,avant:e.archive.find(te=>te.mois===Lo(S))}}),c=(S,U=K=>K)=>u.reduce((K,te)=>K+(U(te)?.[S]||0),0),d={seances:["Séances honorées",S=>Tt(S)],encaisse:["Encaissements",O],absences:["Absences et annulations tardives",Tt],nouveaux:["Nouveaux suivis",Tt]},[l,m]=d[t],p=Math.max(1,...u.flatMap(S=>[S[t],S.avant?.[t]||0])),h=c(t),C=c(t,S=>S.avant),f=u.find(S=>S.m===n)||u.at(-1),v=C?Math.round((h/C-1)*100):0,$=D(A(),-365),_=e.rdv.filter(S=>S.statut==="honore"&&S.date>=$),M=S=>Object.entries(_.reduce((U,K)=>{let te=S(K);return U[te]=(U[te]||0)+1,U},{})).sort((U,K)=>K[1]-U[1]),j=e.demandes.filter(S=>S.reponduLe).map(S=>(new Date(S.reponduLe)-new Date(S.creeLe))/864e5),E=e.factures.filter(S=>S.statut==="reglee").map(S=>(new Date(S.regleLe)-new Date(S.date))/864e5),y=S=>S.length?S.reduce((U,K)=>U+K,0)/S.length:0,I=_.length?c("absences")/(_.length+c("absences"))*100:0,w=e.factures.filter(pt),re=e.patients.filter(S=>S.statut==="actif"&&!e.rdv.some(U=>U.patientId===S.id&&U.statut==="prevu"&&!be(U))),P=e.patients.map(S=>({p:S,n:e.rdv.filter(U=>U.patientId===S.id&&U.date>=D(A(),-90)&&(U.statut==="absent"||U.statut==="annule_tardif")).length})).filter(S=>S.n>=2),G=e.attente.filter(S=>je(S.depuis)>14);return i`
    <header class="g-tete"><div><h1>Pilotage</h1><p>Douze derniers mois, comparés à la même période un an plus tôt.</p></div>
      <button type="button" class="btn" onClick=${()=>tn("pilotage.csv",[["Mois","Séances","Absences","Encaissé","Nouveaux"],...u.map(S=>[S.m,S.seances,S.absences,(S.encaisse/100).toFixed(2),S.nouveaux])])}>Exporter</button></header>
    <section class="carte-g graphe">
      <div class="graphe__choix" role="group" aria-label="Mesure">${Object.entries(d).map(([S,[U,K]])=>i`<button type="button" aria-pressed=${S===t} onClick=${()=>s(S)}><span>${U}</span><b>${K(c(S))}</b></button>`)}</div>
      <p class="graphe__lu" role="status"><b>${V(nt(f.m))}</b> : ${m(f[t])}${f.avant?`, contre ${m(f.avant[t])} un an plus tôt`:""}. Sur douze mois : ${v>=0?"+":""}${v} %.</p>
      <div class="graphe__barres" aria-label=${l} role="group">${u.map(S=>i`<button type="button" aria-pressed=${f.m===S.m} onPointerEnter=${()=>a(S.m)} onFocus=${()=>a(S.m)} onClick=${()=>a(S.m)} aria-label=${`${nt(S.m)} : ${m(S[t])}`}>
        <span><i class="avant" style=${{height:`${(S.avant?.[t]||0)/p*100}%`}}></i><i class="ici" style=${{height:`${S[t]/p*100}%`}}></i></span><small>${yr(S.m)}</small></button>`)}</div>
      <p class="note"><i class="cle cle--ligne"></i> cette année <i class="cle cle--avant"></i> année précédente (totaux repris de l’ancien agenda)</p>
    </section>
    <div class="pilotage">
      <section class="carte-g"><h2>Répartition des séances</h2>
        ${[["Par type",M(S=>se(e,S.serviceId).nom)],["Par lieu",M(S=>S.mode==="distance"?"À distance":"Au cabinet")]].map(([S,U])=>i`<h3>${S}</h3><ul class="parts">${U.map(([K,te])=>i`<li><span>${K}</span><i style=${{"--p":te/_.length}}></i><b>${Math.round(te/_.length*100)} %</b></li>`)}</ul>`)}
      </section>
      <section class="carte-g"><h2>Délais</h2><dl class="reperes reperes--grand">
        <div><dt>Réponse à une demande</dt><dd>${Tt(y(j))} j</dd></div>
        <div><dt>Règlement d’une facture</dt><dd>${Tt(y(E))} j</dd></div>
        <div><dt>Attente avant une place</dt><dd>${Tt(y(e.attente.map(S=>je(S.depuis))))} j</dd></div>
        <div><dt>Séances non honorées</dt><dd>${Tt(I)} %</dd></div>
        <div><dt>Personnes reçues sur l’année</dt><dd>${new Set(_.map(S=>S.patientId)).size}</dd></div>
      </dl></section>
      <section class="carte-g"><h2>Ce qui dérape</h2><ul class="derapes">
        ${w.length>0&&i`<li><a href="#/gestion/factures" onClick=${()=>sessionStorage.setItem("amarelle-filtre","retard")}><b>${w.length} factures en retard</b><span>${O(w.reduce((S,U)=>S+oe(U),0))}</span></a></li>`}
        ${re.map(S=>i`<li><a href=${"#/gestion/patients/"+S.id}><b>${J(S)}</b><span>suivi ouvert, aucune séance prévue</span></a></li>`)}
        ${P.map(({p:S,n:U})=>i`<li><a href=${"#/gestion/patients/"+S.id}><b>${J(S)}</b><span>${U} absences en trois mois</span></a></li>`)}
        ${G.map(S=>i`<li><a href="#/gestion/attente"><b>${S.prenom} ${S.nom}</b><span>attend une place depuis ${je(S.depuis)} jours</span></a></li>`)}
      </ul>${!w.length&&!re.length&&!P.length&&!G.length&&i`<p class="vide">Rien à signaler.</p>`}</section>
    </div>`}var Tt,Lo,ai=ae(()=>{ue();ve();pe();Pt();Tt=e=>new Intl.NumberFormat("fr-FR",{maximumFractionDigits:1}).format(e);Lo=e=>`${+e.slice(0,4)-1}${e.slice(4)}`});function ii({etat:e}){let[t,s]=b(""),[n,a]=b(null),[r,o]=b({type:"attestation_suivi",patientId:"p1"}),[u,c]=b(e.modeles[0]?.id),d=e.modeles.find($=>$.id===u),[l,m]=b(null),p=l?.id===u?l:d&&{id:d.id,titre:d.titre,texte:d.texte},h=e.documents.filter($=>!t||$.type===t).slice().sort(($,_)=>_.date.localeCompare($.date)),C=n&&e.documents.find($=>$.id===n),f=$=>$.patientId?J(X(e,$.patientId)):$.destinataire,v=e.documents.filter($=>"signeLe"in $&&!$.signeLe);return i`
    <header class="g-tete"><div><h1>Documents et modèles</h1><p>${e.documents.length} documents établis · ${v.length} signature${v.length>1?"s":""} attendue${v.length>1?"s":""}</p></div></header>
    <div class="docs">
      <section class="carte-g">
        <header class="feuille__tete"><h2>Documents établis</h2><select aria-label="Type de document" value=${t} onChange=${$=>s($.target.value)}><option value="">Tous les types</option>${Object.entries(Me).filter(([$])=>$!=="attestation_paiement").map(([$,_])=>i`<option value=${$}>${_}</option>`)}</select></header>
        <table class="lignes"><thead><tr><th>Document</th><th>Personne</th><th>Date</th><th></th></tr></thead><tbody>
          ${h.slice(0,16).map($=>i`<tr><td><button type="button" class="lien" onClick=${()=>a($.id)}>${Me[$.type]}</button></td><td>${f($)}</td><td>${he($.date)}</td><td><span class=${"etat "+("signeLe"in $&&!$.signeLe?"etat--du":$.partage?"etat--ok":"")}>${"signeLe"in $&&!$.signeLe?"À signer":$.partage?"Partagé":"Interne"}</span></td></tr>`)}
        </tbody></table>
        ${h.length>16&&i`<p class="note">Les 16 plus récents sur ${h.length}. Les autres sont dans chaque dossier.</p>`}
      </section>
      <div class="pile">
        <form class="carte-g" onSubmit=${$=>{$.preventDefault();let{res:_}=ht(r.type,r.patientId,r.type==="bilan"||r.type==="orientation"?{texte:"Texte à compléter.",...r.type==="orientation"?{confrereId:"c1"}:{}}:{});L("Document créé, gardé ici tant qu’il n’est pas partagé."),a(_)}}>
          <h2>Établir un document</h2>
          <${k} libelle="Modèle"><select value=${r.type} onChange=${$=>o({...r,type:$.target.value})}>${["attestation_suivi","bilan","orientation","cadre"].map($=>i`<option value=${$}>${Me[$]}</option>`)}</select><//>
          <p class="note">${Io[r.type]}.</p>
          <${k} libelle="Pour"><select value=${r.patientId} onChange=${$=>o({...r,patientId:$.target.value})}>${e.patients.slice().sort(($,_)=>$.nom.localeCompare(_.nom)).map($=>i`<option value=${$.id}>${J($)}</option>`)}</select><//>
          <button class="btn btn--plein">Établir</button>
        </form>
        <section class="carte-g">
          <h2>Modèles de messages</h2>
          <div class="puces">${e.modeles.map($=>i`<button type="button" class="puce" aria-pressed=${$.id===u} onClick=${()=>{c($.id),m(null)}}>${$.titre}</button>`)}
            <button type="button" class="puce" onClick=${()=>{let{res:$}=Cs(null,{titre:"Nouveau modèle",texte:"Bonjour {prenom}, "});c($),m(null)}}>+ Nouveau</button></div>
          ${p&&i`<form onSubmit=${$=>{if($.preventDefault(),!p.titre.trim()||!p.texte.trim())return;let{annuler:_}=Cs(p.id,{titre:p.titre.trim(),texte:p.texte.trim()});m(null),L("Modèle enregistré.",_)}}>
            <${k} libelle="Intitulé"><input value=${p.titre} onInput=${$=>m({...p,titre:$.target.value})} /><//>
            <${k} libelle="Texte" aide="{prenom} est remplacé par le prénom."><textarea rows="4" value=${p.texte} onInput=${$=>m({...p,texte:$.target.value})}></textarea><//>
            <div class="actions"><button type="button" class="btn btn--danger-doux" onClick=${()=>{let{annuler:$}=pa(p.id);c(e.modeles.find(_=>_.id!==p.id)?.id),L("Modèle supprimé.",$)}}>Supprimer</button><button class="btn btn--plein" disabled=${!l}>Enregistrer</button></div>
          </form>`}
        </section>
      </div>
    </div>
    ${C&&i`<${Ve} etat=${e} doc=${C} fermer=${()=>a(null)} actions=${!C.partage&&!("signeLe"in C)&&i`<button type="button" class="btn btn--danger-doux" onClick=${()=>{let{annuler:$}=Zr(C.id);a(null),L("Document supprimé.",$)}}>Supprimer</button>`} />`}`}function oi({etat:e}){let[t,s]=b({initiales:"",texte:""}),[n,a]=b({titre:"",organisme:"",date:A(),heures:7}),[r,o]=b({}),u=A(),c=u.slice(0,4),d=(e.blocs||[]).filter(p=>p.type!=="ecriture"&&p.date>=u).sort((p,h)=>p.date.localeCompare(h.date)).slice(0,6),l=(e.blocs||[]).filter(p=>(p.type==="supervision"||p.type==="intervision")&&p.date<u&&p.date.startsWith(c)),m=e.formations.filter(p=>p.date<u&&p.date.startsWith(c)).reduce((p,h)=>p+h.heures,0);return i`
    <header class="g-tete"><div><h1>Supervision et formation</h1><p>En ${c} : ${l.length} temps de supervision ou d’intervision (${fe(l.reduce((p,h)=>p+h.dur,0))}), ${m} h de formation.</p></div></header>
    <p class="prive"><${kt} /> Les personnes ne sont désignées que par leurs initiales. Rien ici n’est visible dans un espace patient.</p>
    <div class="superv">
      <section class="carte-g"><h2>Questions à porter en supervision</h2>
        <form class="question-ajout" onSubmit=${p=>{if(p.preventDefault(),!t.texte.trim())return;let{annuler:h}=ia(t.initiales.trim()||"—",t.texte.trim());s({initiales:"",texte:""}),L("Question notée.",h)}}>
          <input aria-label="Initiales" placeholder="Initiales" maxlength="8" value=${t.initiales} onInput=${p=>s({...t,initiales:p.target.value})} />
          <input aria-label="La question" placeholder="Ce qui me questionne" value=${t.texte} onInput=${p=>s({...t,texte:p.target.value})} />
          <button class="btn btn--plein" disabled=${!t.texte.trim()}>Noter</button>
        </form>
        <ul class="questions">${e.questions.slice().sort((p,h)=>p.traite-h.traite||h.date.localeCompare(p.date)).map(p=>i`<li class=${p.traite?"traite":""}>
          <b>${p.initiales}</b><div><p>${p.texte}</p><small>${V(Z(p.date))}</small>
          ${p.traite?i`<p class="retour-s">${p.retour}</p>`:i`<div class="ajout"><input aria-label=${`Retour pour ${p.initiales}`} placeholder="Ce que j’en retiens" value=${r[p.id]||""} onInput=${h=>o({...r,[p.id]:h.target.value})} /><button type="button" class="btn" disabled=${!r[p.id]?.trim()} onClick=${()=>{let{annuler:h}=oa(p.id,{traite:!0,retour:r[p.id].trim()});L("Question classée.",h)}}>Classer</button></div>`}</div>
        </li>`)}</ul>
      </section>
      <div class="pile">
        <section class="carte-g"><h2>Prochains temps réservés</h2><ul class="liste liste--fine">${d.map(p=>i`<li><span><b>${p.titre}</b><small>${V(Z(p.date))}, ${z(p.t)} · ${fe(p.dur)} · ${p.lieu}</small></span></li>`)}</ul><a class="lien" href="#/gestion/semaine">Voir dans la semaine</a></section>
        <section class="carte-g"><h2>Formations</h2><ul class="liste liste--fine">${e.formations.slice().sort((p,h)=>h.date.localeCompare(p.date)).map(p=>i`<li><span><b>${p.titre}</b><small>${_e(p.date)} · ${p.organisme} · ${p.heures} h${p.date>=u?" · à venir":""}</small></span><button type="button" class="lien lien--doux" onClick=${()=>{let{annuler:h}=ua(p.id);L("Retirée.",h)}}>Retirer</button></li>`)}</ul>
          <form class="ajout ajout--empile" onSubmit=${p=>{if(p.preventDefault(),!n.titre.trim())return;let{annuler:h}=la({...n,titre:n.titre.trim()});a({...n,titre:"",organisme:""}),L("Formation ajoutée.",h)}}>
            <input aria-label="Intitulé de la formation" placeholder="Intitulé" value=${n.titre} onInput=${p=>a({...n,titre:p.target.value})} />
            <input aria-label="Organisme" placeholder="Organisme" value=${n.organisme} onInput=${p=>a({...n,organisme:p.target.value})} />
            <input aria-label="Date de la formation" type="date" value=${n.date} onInput=${p=>p.target.value&&a({...n,date:p.target.value})} />
            <input aria-label="Heures" type="number" min="1" value=${n.heures} onInput=${p=>a({...n,heures:+p.target.value||1})} />
            <button class="btn" disabled=${!n.titre.trim()}>Ajouter</button>
          </form>
        </section>
      </div>
    </div>`}function li({etat:e}){let[t,s]=b(""),n=e.patients.filter(a=>a.statut==="termine"&&Ae(`${J(a)} ${a.motif} ${a.bilan}`).includes(Ae(t.trim()))).sort((a,r)=>(r.finLe||"").localeCompare(a.finLe||""));return i`
    <header class="g-tete"><div><h1>Archives</h1><p>${n.length} suivis terminés. Les dossiers sont conservés vingt ans, puis détruits.</p></div>
      <input type="search" class="g-recherche-locale" aria-label="Chercher dans les archives" placeholder="Nom, motif, bilan" value=${t} onInput=${a=>s(a.target.value)} /></header>
    <ul class="archives">${n.map(a=>{let r=e.rdv.filter(o=>o.patientId===a.id&&o.statut==="honore").length;return i`<li class="carte-g">
        <header><span class="pastille">${De(a)}</span><div><h2>${J(a)}</h2><small>${new Intl.DateTimeFormat("fr-FR",{month:"short",year:"numeric"}).format(new Date(a.depuis+"T12:00"))} à ${a.finLe?new Intl.DateTimeFormat("fr-FR",{month:"short",year:"numeric"}).format(new Date(a.finLe+"T12:00")):""} · ${r} séances</small></div></header>
        <p><b>Motif.</b> ${a.motif}</p><p><b>Bilan.</b> ${a.bilan}</p>
        <div class="actions actions--gauche"><a class="btn btn--petit" href=${"#/gestion/patients/"+a.id}>Ouvrir le dossier</a><button type="button" class="btn btn--petit" onClick=${()=>{let{annuler:o}=Wn(a.id);L(`Suivi de ${a.prenom} rouvert.`,o)}}>Rouvrir</button></div>
      </li>`})}</ul>
    ${!n.length&&i`<p class="vide vide--page">Aucune archive ne correspond.</p>`}`}var Io,ui=ae(()=>{ue();ve();pe();$e();Pe();Pt();Io={cadre:"Au début de chaque suivi, à signer",attestation_suivi:"Employeur, école, mutuelle",attestation_paiement:"Remboursement par la mutuelle",bilan:"À la fin d’un suivi",orientation:"Vers un confrère ou une consœur",accord_parental:"Avant de recevoir un mineur"}});function ci({etat:e}){let t=e.reglages,[s,n]=b(""),[a,r]=b(!1),[o,u]=b(!1),c=t.fermetures.filter(p=>p>=A()),d=o?c:c.slice(0,8);function l(p,h,C,f){let v=structuredClone(t.horaires);if(v[p][h][C]=jt(f),v[p][h][0]>=v[p][h][1])return L("L’heure de début doit précéder l’heure de fin.");let{annuler:$}=Rt({horaires:v});L(`Horaires du ${ze[p]} mis à jour.`,$)}function m(p,h){let C=structuredClone(t.horaires);h?C[p]=p===6?[[540,750]]:[[540,780],[840,1080]]:delete C[p];let{annuler:f}=Rt({horaires:C});L(h?`Le ${ze[p]} est ouvert.`:`Le ${ze[p]} est fermé à la réservation.`,f)}return i`
    <header class="g-tete"><div><h1>Réglages</h1><p>Ces règles s’appliquent au site, à l’espace patient et à votre semaine.</p></div></header>
    <div class="reglages">
      <section>
        <h2>Disponibilités</h2>
        ${Object.entries(ze).map(([p,h])=>{let C=+p;return i`<div class="reglages__jour">
            <label class="interrupteur"><input type="checkbox" role="switch" checked=${!!t.horaires[C]} onChange=${f=>m(C,f.target.checked)} /><span>${h}</span></label>
            <div class="plages">
              ${t.horaires[C]?t.horaires[C].map((f,v)=>i`<span><input type="time" aria-label=${`${h}, début`} value=${ut(f[0])} onChange=${$=>$.target.value&&l(C,v,0,$.target.value)} /> à <input type="time" aria-label=${`${h}, fin`} value=${ut(f[1])} onChange=${$=>$.target.value&&l(C,v,1,$.target.value)} /></span>`):i`<span class="note">Fermé</span>`}
            </div>
          </div>`})}
      </section>
      <section>
        <h2>Règles de réservation</h2>
        <${k} libelle="Délai d’annulation sans frais" aide="En heures avant la séance. Affiché sur le site et dans l’espace patient.">
          <select value=${t.delaiAnnulation} onChange=${p=>{let{annuler:h}=Rt({delaiAnnulation:+p.target.value});L("Délai enregistré.",h)}}>${[24,48,72].map(p=>i`<option value=${p}>${p} heures</option>`)}</select>
        <//>
        <${k} libelle="Pause minimale entre deux séances">
          <select value=${t.pause} onChange=${p=>{let{annuler:h}=Rt({pause:+p.target.value});L("Pause enregistrée.",h)}}>${[0,10,15,20,30].map(p=>i`<option value=${p}>${p} minutes</option>`)}</select>
        <//>
        <h2>Fermetures</h2>
        <form class="filtres" onSubmit=${p=>{if(p.preventDefault(),!s||t.fermetures.includes(s))return;let{annuler:h}=Rt({fermetures:[...t.fermetures,s].sort()});n(""),L("Jour fermé à la réservation.",h)}}>
          <input type="date" aria-label="Jour de fermeture" min=${A()} value=${s} onInput=${p=>n(p.target.value)} />
          <button class="btn" disabled=${!s}>Fermer ce jour</button>
        </form>
        ${d.length?i`<ul class="liste liste--fine fermetures">${d.map(p=>i`<li><span>${B(p)}</span><button type="button" class="lien lien--doux" onClick=${()=>{let{annuler:h}=Rt({fermetures:t.fermetures.filter(C=>C!==p)});L("Jour rouvert.",h)}}>Rouvrir</button></li>`)}</ul>`:i`<p class="vide">Aucune fermeture prévue.</p>`}
        ${c.length>8&&i`<button type="button" class="lien" onClick=${()=>u(!o)}>${o?"Réduire":`Voir les ${c.length} fermetures à venir`}</button>`}
      </section>
      <section class="reglages__tarifs">
        <h2>Séances et honoraires</h2>
        ${e.services.map(p=>i`<div class="tarif">
          <b>${p.nom}</b>
          <label><span>Durée (min)</span><input type="number" min="20" max="120" step="5" value=${p.duree} onChange=${h=>{let C=+h.target.value;if(C>=20&&C<=120){let{annuler:f}=js(p.id,{duree:C});L("Durée enregistrée.",f)}else L("Durée entre 20 et 120 minutes.")}} /></label>
          <label><span>Honoraires (€)</span><input type="number" min="0" step="1" value=${p.prix/100} onChange=${h=>{let C=Math.round(+h.target.value*100);if(C>0){let{annuler:f}=js(p.id,{prix:C});L(`Nouveau tarif : ${O(C)}. Les factures existantes ne changent pas.`,f)}else L("Indiquez un montant positif.")}} /></label>
        </div>`)}
      </section>
      <section>
        <h2>Démonstration</h2>
        <p class="note">Les données sont enregistrées dans ce navigateur seulement.</p>
        <button type="button" class="btn btn--danger-doux" onClick=${()=>r(!0)}>Réinitialiser la démonstration</button>
      </section>
    </div>
    ${a&&i`<${ge} titre="Réinitialiser la démonstration" texte="Les données reviennent au jeu d’exemple." action="Réinitialiser" danger oui=${()=>{Fn(),L("Démonstration réinitialisée.")}} fermer=${()=>r(!1)} />`}`}var di=ae(()=>{ue();ve();pe();$e()});var mi={};ws(mi,{Gestion:()=>Eo});function Mo({etat:e,fermer:t}){let[s,n]=b(""),[a,r]=b(0),o=Ae(s.trim()),u=m=>{let p=e.patients.find(h=>h.id===m);return p?J(p):""},c=[...ks.map(([m,p])=>({g:"Vue",t:p,h:"#/gestion"+(m?"/"+m:"")})),...e.patients.map(m=>({g:"Patient",t:J(m),d:m.motif,h:"#/gestion/patients/"+m.id})),...e.demandes.map(m=>({g:"Demande",t:`${m.prenom} ${m.nom}`,d:m.message,h:"#/gestion/demandes/"+m.id})),...e.factures.map(m=>({g:"Facture",t:m.num,d:`${u(m.patientId)}, ${Z(m.date)}`,h:`#/gestion/patients/${m.patientId}/honoraires`})),...e.documents.filter(m=>m.patientId).map(m=>({g:"Document",t:`${Me[m.type]}, ${u(m.patientId)}`,h:`#/gestion/patients/${m.patientId}/documents`})),...e.notes.map(m=>({g:"Note privée",t:m.theme,d:`${u(m.patientId)}, ${Z(m.date)}`,h:"#/gestion/notes/"+m.rdvId}))],d=(o?c.filter(m=>Ae(`${m.t} ${m.d||""}`).includes(o)):c.filter(m=>m.g==="Vue")).slice(0,12),l=m=>{m&&(t(),Ie(m.h))};return i`<${me} titre="Rechercher" fermer=${t} large>
    <input type="search" autofocus aria-label="Rechercher dans le cabinet" placeholder="Une personne, une facture, un thème de note…" value=${s} onInput=${m=>{n(m.target.value),r(0)}}
      onKeyDown=${m=>{m.key==="ArrowDown"?(m.preventDefault(),r(Math.min(d.length-1,a+1))):m.key==="ArrowUp"?(m.preventDefault(),r(Math.max(0,a-1))):m.key==="Enter"&&(m.preventDefault(),l(d[a]))}} />
    <ul class="resultats">${d.map((m,p)=>i`<li><button type="button" aria-current=${p===a?"true":null} onClick=${()=>l(m)}><small>${m.g}</small><span><b>${m.t}</b>${m.d&&i`<small>${m.d}</small>`}</span></button></li>`)}</ul>
    ${!d.length&&i`<p class="vide">Rien ne correspond.</p>`}
    <p class="note">Flèches pour parcourir, Entrée pour ouvrir.</p>
  <//>`}function Eo({vue:e="",id:t,onglet:s}){let n=Et(),[a,r]=b(!1),[o,,u]=ks.find(([d])=>d===e)||ks[0],c={demandes:n.demandes.filter(d=>d.statut==="nouvelle").length,messages:n.messages.filter(d=>d.de==="patient"&&!d.lu).length,notes:$n(n).length,attente:n.attente.length};return ee(()=>{let d=document.querySelector(".g-nav"),l=d?.querySelector("a[aria-current]");l&&d.scrollWidth>d.clientWidth&&(d.scrollLeft=l.offsetLeft-d.clientWidth/2+l.offsetWidth/2)},[o]),ee(()=>r(!1),[e,t]),ee(()=>{let d=l=>{((l.metaKey||l.ctrlKey)&&l.key.toLowerCase()==="k"||l.key==="/"&&!l.target.closest("input, textarea, select"))&&(l.preventDefault(),r(!0))};return addEventListener("keydown",d),()=>removeEventListener("keydown",d)},[]),i`<div class="gestion">
    <aside class="g-cote">
      <a class="marque" href="#/gestion">Amarelle<small>Cabinet de ${n.reglages.praticienne}</small></a>
      <button type="button" class="g-chercher" onClick=${()=>r(!0)}>Rechercher<kbd>/</kbd></button>
      <nav class="g-nav" aria-label="Gestion">
        ${pi.map(d=>i`<div class="g-groupe">${d.map(([l,m])=>i`<a href=${"#/gestion"+(l?"/"+l:"")} aria-current=${o===l?"page":null}><span>${m}</span>${c[l]?i`<em class=${l==="attente"||l==="notes"?"doux":""}>${c[l]}</em>`:""}</a>`)}</div>`)}
      </nav>
      <${gt} face="gestion" dans />
      <p class="g-pied">Projet de démonstration conçu par Venio. Entreprise et données fictives.</p>
    </aside>
    <main class=${"g-vue g-vue--"+(o||"jour")}>
      <${u} key=${o} etat=${n} id=${t} onglet=${s} />
      <div class="g-fin"><${gt} face="gestion" dans /><p class="pied__venio">Projet de démonstration conçu par Venio. Entreprise et données fictives.</p></div>
    </main>
    ${a&&i`<${Mo} etat=${n} fermer=${()=>r(!1)} />`}
  </div>`}var pi,ks,fi=ae(()=>{ue();ve();pe();$e();Pe();Va();Ja();Kn();Ga();Xa();Ka();ti();si();ai();ui();di();pi=[[["","Aujourd’hui",Na],["semaine","Semaine",Ua],["notes","Notes de séance",Oa]],[["demandes","Demandes",Ba],["patients","Patients",Qa],["attente","Liste d’attente",Za],["messages","Messages",ni]],[["factures","Factures",ei],["pilotage","Pilotage",ri]],[["documents","Documents",ii],["supervision","Supervision",oi],["archives","Archives",li],["reglages","Réglages",ci]]],ks=pi.flat()});var Vs="venio-demo-",Fs="venio-demos-ouvertes",Os=Vs+"15-psychologue",_i=3e6,Ns=e=>e.startsWith(Vs),ts=e=>e===Os||e.startsWith(`${Os}-`),bn=e=>e.length*(/[^\0-\xff]/.test(e)?2:1);try{let e=()=>Object.keys(localStorage).filter(Ns),t=Storage.prototype.setItem,s=()=>{try{return JSON.parse(localStorage.getItem(Fs))||{}}catch{return{}}},n=o=>{try{t.call(localStorage,Fs,JSON.stringify(o))}catch{}},a=o=>{let u=s();n(Object.fromEntries(e().map(c=>[c,o.includes(c)?Date.now():u[c]??0])))},r=(o,u,c)=>{let d=s(),l=new Map(e().filter(h=>h!==o).map(h=>[h,bn(h)+bn(localStorage.getItem(h)??"")])),m=[...l.values()].reduce((h,C)=>h+C,bn(o)+bn(u)),p=[];for(let h of[...l.keys()].filter(C=>!ts(C)).sort((C,f)=>(d[C]??0)-(d[f]??0))){if(m<=c)break;m-=l.get(h),p.push(h),delete d[h]}if(p.length){n(d);for(let h of p)localStorage.removeItem(h)}};a(e().filter(ts)),Storage.prototype.setItem=function(o,u){let c=String(o);if(!Ns(c)||this!==localStorage)return t.call(this,o,u);let d=String(u);r(c,d,_i);try{t.call(this,c,d)}catch{r(c,d,0),t.call(this,c,d)}a([c])},addEventListener("storage",o=>{o.key&&ts(o.key)&&o.newValue===null&&!(o.key in s())&&o.stopImmediatePropagation()},!0)}catch{}ue();var br="attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }",gr=`
precision highp float;
uniform vec2 uRes;
uniform float uTemps, uSouffle, uCalme, uHorizon, uSoleilX, uSoleilY;
uniform vec3 uGalet;           // position écran (x, y) et rayon, en hauteurs d’écran
uniform vec2 uRegard;
uniform vec3 uZenith, uMilieu, uBas, uSoleil;
uniform vec4 uOnde[5];         // x, z, âge, force

const float FOC = 0.8;
const float PZ = 5.0;
const float HCAM = 0.34;
vec3 C; float R; vec3 S;

float alea(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float bruit(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(alea(i), alea(i+vec2(1,0)), f.x), mix(alea(i+vec2(0,1)), alea(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float v = 0.0, a = 0.55; for(int i=0;i<4;i++){ v += a*bruit(p); p = p*2.03 + 7.1; a *= 0.48; } return v; }

vec3 ciel(vec3 d, float flou){
  float h = max(d.y, 0.0);
  vec3 c = mix(uBas, uMilieu, smoothstep(0.0, 0.14 + flou*0.25, h));
  c = mix(c, uZenith, smoothstep(0.08, 0.44 + flou*0.2, h));
  float a = max(dot(d, S), 0.0);
  c += uSoleil * (pow(a, mix(900.0, 14.0, flou)) * mix(0.55, 0.26, flou) + pow(a, 22.0) * 0.26);
  c += vec3(1.0, 0.9, 0.75) * pow(a, 4000.0) * 0.45 * (1.0 - flou);
  // Nuages et collines ne sont calculés que là où ils se voient.
  if(flou < 0.8 && h > 0.012 && h < 0.55){
    vec2 q = vec2(d.x / (h + 0.11), 1.0 / (h + 0.11));
    float n = fbm(q * vec2(0.5, 1.35) + vec2(uTemps*0.018, 0.0));
    float nu = smoothstep(0.5, 0.86, n) * smoothstep(0.012, 0.07, h) * (1.0 - smoothstep(0.24, 0.55, h));
    vec3 teinte = mix(uBas * 1.07, uSoleil * 1.12, pow(a, 5.0));
    c = mix(c, teinte, nu * 0.62 * (1.0 - flou));
  }
  // Deux lignes de collines lointaines.
  if(flou < 0.42 && h < 0.05){
    float x = d.x / max(d.z, 0.2);
    float loin = 0.008 + 0.034 * fbm(vec2(x*2.2 + 3.0, 1.0)) * smoothstep(0.05, 0.6, abs(x));
    float pres = 0.004 + 0.036 * fbm(vec2(x*3.6 + 11.0, 4.0)) * smoothstep(0.22, 0.85, abs(x));
    float doux = 0.0015 + flou*0.02;
    float net = 1.0 - smoothstep(0.1, 0.42, flou);
    c = mix(c, mix(uBas, uZenith, 0.34), (1.0 - smoothstep(loin - doux, loin + doux, h)) * 0.8 * net);
    c = mix(c, mix(uBas, uZenith, 0.62), (1.0 - smoothstep(pres - doux, pres + doux, h)) * 0.85 * net);
  }
  return c;
}
vec3 milieu_(vec3 d, float flou){
  vec3 haut = ciel(vec3(d.x, abs(d.y), d.z), flou);
  vec3 eau = mix(haut, uZenith*0.55, 0.42);
  return mix(eau, haut, smoothstep(-0.06 - flou*0.12, 0.06 + flou*0.12, d.y));
}

vec3 local(vec3 p){
  vec3 q = p - C;
  float a = 0.35 + sin(uTemps*0.11)*0.25;
  q.xy = mat2(cos(0.16), -sin(0.16), sin(0.16), cos(0.16)) * q.xy;
  q.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * q.xz;
  return q;
}
float carte(vec3 p){
  vec3 q = local(p);
  float d = (length(q / vec3(1.19, 0.91, 0.86)) - R) * 0.86;
  vec3 k = q / R;
  float v = sin(k.x*1.9 + uTemps*0.5) * sin(k.y*2.2 - uTemps*0.37) * sin(k.z*1.7 + uTemps*0.29)
          + 0.45 * sin(k.x*3.1 - uTemps*0.31 + k.y*1.4);
  return (d - v * R * mix(0.095, 0.05, uCalme)) * 0.8;
}
vec3 normale(vec3 p){
  vec2 e = vec2(0.006, -0.006);
  return normalize(e.xyy*carte(p+e.xyy) + e.yyx*carte(p+e.yyx) + e.yxy*carte(p+e.yxy) + e.xxx*carte(p+e.xxx));
}
// Renvoie la distance du point le plus proche et la couverture (bord lissé).
vec2 marche(vec3 ro, vec3 rd, float px, int pas){
  vec3 oc = ro - C;
  float b = dot(oc, rd), cc = dot(oc, oc) - R*R*1.75, disc = b*b - cc;
  if(disc < 0.0) return vec2(0.0);
  float t = max(-b - sqrt(disc), 0.0), tFin = -b + sqrt(disc);
  float mini = 1e3, tMini = t;
  for(int i=0;i<40;i++){
    if(i >= pas) break;
    float d = carte(ro + rd*t);
    if(d < mini){ mini = d; tMini = t; }
    if(d < 0.0015 || t > tFin) break;
    t += d;
  }
  float couv = 1.0 - smoothstep(0.0015, 0.0015 + px*tMini*1.6, mini);
  return vec2(tMini, couv);
}

vec3 verre(vec3 p, vec3 rd){
  vec3 n = normale(p);
  vec3 q = local(p);
  vec3 k = q / R * 3.2;
  vec3 givre = vec3(bruit(k.yz*9.0) + bruit(k.xy*21.0), bruit(k.zx*9.0 + 5.0) + bruit(k.yz*21.0), bruit(k.xy*9.0 + 9.0) + bruit(k.zx*21.0)) - 1.0;
  float grain = alea(floor(gl_FragCoord.xy)) - 0.5;
  vec3 ng = normalize(n + givre * 0.036 + grain * 0.03);
  float nv = max(dot(n, -rd), 0.0);
  float fres = 0.04 + 0.96 * pow(1.0 - nv, 4.0);
  vec3 r = refract(rd, ng, 0.72);
  vec3 sortie = normalize(r + (r - rd) * 1.25);
  vec3 travers = milieu_(sortie, 0.85);
  vec3 lait = mix(uBas, vec3(1.0, 0.98, 0.96), 0.55);
  vec3 c = mix(travers, lait, 0.2 + 0.2*(1.0 - nv) + 0.16*smoothstep(0.2, -0.8, n.y));
  c = mix(c, mix(uZenith, uMilieu, 0.35), smoothstep(0.35, 1.0, nv) * 0.3);
  c = mix(c, uZenith*1.1, smoothstep(0.1, 1.0, n.y) * 0.34);
  c += uSoleil * smoothstep(0.1, -0.95, n.y) * (0.17 + 0.16*uSouffle);
  c += uSoleil * pow(max(dot(rd, S), 0.0), 14.0) * (0.06 + 0.2*uSouffle);
  vec3 refl = reflect(rd, n);
  c = mix(c, milieu_(refl, 0.35), fres * 0.74);
  c += vec3(1.0, 0.93, 0.86) * pow(1.0 - nv, 3.0) * 0.34;
  c += vec3(1.0, 0.95, 0.9) * pow(max(dot(refl, normalize(vec3(-0.55, 0.65, -0.55))), 0.0), 9.0) * 0.26;
  c += mix(uZenith, uMilieu, 0.5) * 0.05 * grain;
  c += grain * 0.045;
  return c;
}

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5*uRes) / uRes.y;
  float px = FOC / uRes.y;
  S = normalize(vec3(uSoleilX, uSoleilY, 1.0));
  vec3 ro = vec3(uRegard.x * 0.16, HCAM + uRegard.y * 0.04, 0.0);
  C = vec3(uGalet.x * FOC * PZ, HCAM + (uGalet.y - uHorizon) * FOC * PZ, PZ);
  R = uGalet.z * FOC * PZ;
  vec3 rd = normalize(vec3(uv.x * FOC, (uv.y - uHorizon) * FOC, 1.0));
  vec3 col;
  if(rd.y >= 0.0){
    col = ciel(rd, 0.0);
  } else {
    float t = -ro.y / rd.y;
    vec3 P = ro + rd * t;
    float agite = mix(1.0, 0.09, uCalme);
    vec2 pente = vec2(0.0);
    float att = 1.0 / (1.0 + t*t*0.02);
    vec2 w = P.xz*2.4 + vec2(bruit(P.xz*1.7 + uTemps*0.1), bruit(P.xz*1.7 - uTemps*0.08)) * 1.3;
    pente += vec2(0.25, 0.97) * cos(dot(w, vec2(0.25, 0.97))*2.3 - uTemps*1.1) * 0.02;
    pente += vec2(-0.7, 0.71) * cos(dot(w, vec2(-0.7, 0.71))*3.7 - uTemps*1.5) * 0.015;
    pente += vec2(0.83, 0.56) * cos(dot(w, vec2(0.83, 0.56))*6.1 - uTemps*2.1) * 0.012;
    pente += vec2(-0.2, 0.98) * cos(dot(w, vec2(-0.2, 0.98))*10.5 - uTemps*2.6) * 0.008;
    pente *= agite * att;
    // Le souffle fait naître des ronds sous le galet.
    vec2 v = P.xz - C.xz;
    float dist = length(v);
    pente += (v / max(dist, 0.001)) * sin(dist*5.0 - uTemps*2.2) * exp(-dist*0.75) * (0.004 + 0.011*uSouffle);
    for(int i=0;i<5;i++){
      vec4 o = uOnde[i];
      if(o.w <= 0.0) continue;
      vec2 e = P.xz - o.xy; float l = length(e); float f = l - o.z*1.4;
      pente += (e / max(l, 0.001)) * sin(f*14.0) * exp(-f*f*7.0) * exp(-o.z*0.7) * o.w * 0.09;
    }
    vec3 n = normalize(vec3(-pente.x, 1.0, -pente.y));
    vec3 rr = reflect(rd, n);
    rr.y = max(rr.y, 0.003);
    vec3 refl = ciel(rr, 0.08 * agite);
    vec2 m = marche(P, rr, px * 3.0, 18);
    if(m.y > 0.0) refl = mix(refl, verre(P + rr*m.x, rr), m.y * 0.66);
    float fr = mix(0.66, 1.0, pow(1.0 - max(dot(-rd, n), 0.0), 5.0));
    vec3 fond = uZenith * 0.4 + uMilieu * 0.06;
    col = mix(fond, refl, fr);
    col = mix(col, fond, smoothstep(-0.16, -0.46, rd.y) * 0.42);
    col += uSoleil * pow(max(dot(rr, S), 0.0), 260.0) * 0.42 * (0.35 + agite);
    col = mix(col, uBas, smoothstep(6.0, 60.0, t) * 0.6);
  }
  vec2 m = marche(ro, rd, px, 40);
  if(m.y > 0.0) col = mix(col, verre(ro + rd*m.x, rd), m.y);
  vec2 q = gl_FragCoord.xy / uRes;
  col *= 0.9 + 0.1 * pow(16.0*q.x*q.y*(1.0-q.x)*(1.0-q.y), 0.22);
  col += (alea(gl_FragCoord.xy + fract(uTemps)) - 0.5) / 120.0;
  gl_FragColor = vec4(col, 1.0);
}
`;var is=-.1,Ft=4,sn=6,En=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),Rn=[{h:0,zenith:"#1d4964",milieu:"#86a9b0",bas:"#ffc6a0",soleil:"#ff9150",sy:.045},{h:.34,zenith:"#39798f",milieu:"#a8cbc8",bas:"#f9e2bd",soleil:"#ffc276",sy:.14},{h:.68,zenith:"#2b5a6e",milieu:"#b7b4a2",bas:"#ffc37d",soleil:"#ffa040",sy:.075},{h:1,zenith:"#0b2434",milieu:"#27505f",bas:"#cf8c6a",soleil:"#ff824a",sy:.012}].map(e=>({...e,zenith:En(e.zenith),milieu:En(e.milieu),bas:En(e.bas),soleil:En(e.soleil)})),Ue=(e,t,s)=>e+(t-e)*s,Dn=(e,t,s)=>e.map((n,a)=>Ue(n,t[a],s)),os=e=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,e)));function Mi(e){let t=0;for(;t<Rn.length-2&&e>Rn[t+1].h;)t++;let s=Rn[t],n=Rn[t+1],a=Math.min(1,Math.max(0,(e-s.h)/(n.h-s.h)));return{zenith:Dn(s.zenith,n.zenith,a),milieu:Dn(s.milieu,n.milieu,a),bas:Dn(s.bas,n.bas,a),soleil:Dn(s.soleil,n.soleil,a),sy:Ue(s.sy,n.sy,a)}}function _r(e){let t=e.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"high-performance"}),s=matchMedia("(prefers-reduced-motion: reduce)"),n=new Set,a=null;if(t){let f=($,_)=>{let M=t.createShader($);return t.shaderSource(M,_),t.compileShader(M),t.getShaderParameter(M,t.COMPILE_STATUS)||console.warn(t.getShaderInfoLog(M)),M},v=t.createProgram();if(t.attachShader(v,f(t.VERTEX_SHADER,br)),t.attachShader(v,f(t.FRAGMENT_SHADER,gr)),t.linkProgram(v),t.getProgramParameter(v,t.LINK_STATUS)){t.useProgram(v),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let $=t.getAttribLocation(v,"p");t.enableVertexAttribArray($),t.vertexAttribPointer($,2,t.FLOAT,!1,0,0),a=Object.fromEntries(["uRes","uTemps","uSouffle","uCalme","uHorizon","uSoleilX","uSoleilY","uGalet","uRegard","uZenith","uMilieu","uBas","uSoleil","uOnde"].map(_=>[_,t.getUniformLocation(v,_)]))}}document.documentElement.classList.toggle("sans-webgl",!a);let r={active:!1,image:0,temps:8,calme:.3,phase:0,souffle:0,tenu:!1,lacheDepuis:99,cycles:0,inspire:!0,echelle:matchMedia("(max-width: 700px)").matches?.75:.85,moyenne:16,dernier:0,regard:[0,0],cible:[0,0],ondes:[],derniereOnde:0,pose:null};function o(){let f=innerWidth<760,v=[...document.querySelectorAll("[data-pose]")],$=innerWidth/innerHeight,_=P=>{let[G,S,U,K,te=is]=(f&&P.dataset.poseM?P.dataset.poseM:P.dataset.pose).split(",").map(Number);return{x:G*.5*$,y:S,r:Math.min(U,.43*$),h:K,hz:te}};if(!v.length)return{x:0,y:.11,r:Math.min(.25,.43*$),h:0,hz:is};let M=innerHeight/2,j=v.map(P=>{let G=P.getBoundingClientRect(),S=Math.max(0,(G.height-innerHeight)/2),U=G.top+G.height/2-M;return{el:P,d:Math.sign(U)*Math.max(0,Math.abs(U)-S)}}),E=null,y=null;for(let P of j)P.d<=0?E=P:y||(y=P);if(!E)return _(y.el);if(!y)return _(E.el);let I=os(-E.d/(y.d-E.d)),w=_(E.el),re=_(y.el);return{x:Ue(w.x,re.x,I),y:Ue(w.y,re.y,I),r:Ue(w.r,re.r,I),h:Ue(w.h,re.h,I),hz:Ue(w.hz,re.hz,I)}}function u(){let f=Math.min(devicePixelRatio||1,1.5)*r.echelle,v=Math.max(2,Math.round(e.clientWidth*Math.min(f,1.25))),$=Math.max(2,Math.round(e.clientHeight*Math.min(f,1.25)));(e.width!==v||e.height!==$)&&(e.width=v,e.height=$,t.viewport(0,0,v,$))}function c(f){let v=s.matches,$=o();if(!r.pose||v)r.pose=$;else{let E=1-Math.exp(-f*6);for(let y of["x","y","r","h","hz"])r.pose[y]=Ue(r.pose[y],$[y],E)}if(document.documentElement.style.setProperty("--heure",r.pose.h.toFixed(2)),!a)return;u();let _=Mi(r.pose.h),M=v?.55:r.souffle;t.uniform2f(a.uRes,e.width,e.height),t.uniform1f(a.uTemps,r.temps),t.uniform1f(a.uSouffle,M),t.uniform1f(a.uCalme,v?.82:r.calme),t.uniform1f(a.uHorizon,r.pose.hz),t.uniform1f(a.uSoleilX,.2+r.regard[0]*.08-r.pose.x*.5),t.uniform1f(a.uSoleilY,_.sy),t.uniform3f(a.uGalet,r.pose.x,r.pose.y+M*.012,r.pose.r*(.9+.12*M)),t.uniform2f(a.uRegard,r.regard[0],r.regard[1]),t.uniform3fv(a.uZenith,_.zenith),t.uniform3fv(a.uMilieu,_.milieu),t.uniform3fv(a.uBas,_.bas),t.uniform3fv(a.uSoleil,_.soleil);let j=new Float32Array(20);r.ondes.forEach((E,y)=>j.set([E.x,E.z,E.age,E.force],y*4)),t.uniform4fv(a.uOnde,j),t.drawArrays(t.TRIANGLES,0,3)}function d(f){let v=r.inspire;if(r.tenu)r.lacheDepuis=0,r.inspire=!0,r.souffle=Math.min(1,r.souffle+f/Ft),r.calme=Math.min(1,r.calme+f/22);else if(r.lacheDepuis+=f,r.lacheDepuis<sn)r.inspire=!1,r.souffle=Math.max(0,r.souffle-f/sn),r.calme=Math.min(1,r.calme+f/26),r.phase=Ft+sn*(1-r.souffle);else{r.phase=(r.phase+f)%(Ft+sn),r.inspire=r.phase<Ft;let $=r.inspire?os(r.phase/Ft):1-os((r.phase-Ft)/sn);r.souffle=Ue(r.souffle,$,Math.min(1,f*5))}!v&&r.inspire&&r.cycles++,r.calme=Math.min(1,r.calme+f/60),r.temps+=f*Ue(1,.38,r.calme);for(let $ of[0,1])r.regard[$]=Ue(r.regard[$],r.cible[$],1-Math.exp(-f*2));r.ondes.forEach($=>$.age+=f),r.ondes=r.ondes.filter($=>$.age<6)}function l(f){if(!r.active)return;let v=r.dernier?f-r.dernier:16;r.dernier=f;let $=Math.min(.05,v/1e3);r.moyenne=r.moyenne*.95+Math.min(v,80)*.05,r.image++,r.image%24===0&&r.image>48&&(r.moyenne>24?r.echelle=Math.max(.55,r.echelle-.1):r.moyenne>19?r.echelle=Math.max(.55,r.echelle-.05):r.moyenne<17.5&&(r.echelle=Math.min(1,r.echelle+.04))),d($),c($),a||document.documentElement.style.setProperty("--souffle",r.souffle.toFixed(3)),n.forEach(_=>_(r)),requestAnimationFrame(l)}let m=0,p=()=>{!r.active||!s.matches||m||(m=requestAnimationFrame(()=>{m=0,c(0)}))};function h(){let f=r.voulu&&!document.hidden;if(e.hidden=!r.voulu,!f){r.active=!1;return}if(s.matches){r.active=!0,r.dernier=0,c(0),n.forEach(v=>v(r));return}r.active||(r.active=!0,r.dernier=0,requestAnimationFrame(l))}function C(f,v,$){let _=(f-innerWidth/2)/innerHeight,j=((innerHeight/2-v)/innerHeight-is)*.8;if(j>-.02)return;let E=.34/-j;r.ondes.push({x:_*.8*E,z:E,age:0,force:$}),r.ondes.length>5&&r.ondes.shift()}return addEventListener("pointermove",f=>{r.cible=[f.clientX/innerWidth*2-1,1-f.clientY/innerHeight*2],r.active&&performance.now()-r.derniereOnde>420&&(r.derniereOnde=performance.now(),C(f.clientX,f.clientY,.45))},{passive:!0}),addEventListener("pointerdown",f=>{r.active&&!f.target.closest("button, a, input, select, textarea, label, dialog, .panneau")&&C(f.clientX,f.clientY,1)},{passive:!0}),addEventListener("scroll",p,{passive:!0}),addEventListener("resize",()=>{p(),s.matches&&h()}),document.addEventListener("visibilitychange",()=>{document.hidden?r.active=!1:h()}),s.addEventListener("change",()=>{r.active=!1,h()}),e.addEventListener("webglcontextlost",f=>{f.preventDefault(),r.active=!1,document.documentElement.classList.add("sans-webgl")}),{montrer(f){r.voulu=f,f||(r.active=!1),h()},rafraichir(){r.voulu&&s.matches&&requestAnimationFrame(()=>c(0))},tenir(f){r.tenu!==f&&(r.tenu=f,f&&(r.lacheDepuis=0))},ecouter(f){return n.add(f),f(r),()=>n.delete(f)},reduit:()=>s.matches}}ue();ve();pe();$e();function Pi({scene:e}){let t=tt(null),s=tt(null),n=tt(null);ee(()=>e.ecouter(o=>{if(!t.current)return;let u=e.reduit()?"Respirez":o.inspire?"Inspirez":"Expirez";t.current.textContent!==u&&(t.current.textContent=u),s.current.style.transform=`scaleX(${(e.reduit()?.5:o.souffle).toFixed(3)})`;let c=o.calme<.55?"L’eau bouge encore.":o.calme<.9?"Elle se pose.":"Elle est calme.";n.current.textContent!==c&&(n.current.textContent=c)}),[]);let a=o=>u=>{o&&u.pointerId!=null&&u.currentTarget.setPointerCapture(u.pointerId),e.tenir(o)},r=o=>u=>{(u.key===" "||u.key==="Enter")&&(u.preventDefault(),e.tenir(o))};return i`<div class="souffle">
    <p class="souffle__mot" ref=${t} aria-hidden="true"></p>
    <button type="button" class="souffle__tenir" onPointerDown=${a(!0)} onPointerUp=${a(!1)} onPointerCancel=${a(!1)}
      onKeyDown=${r(!0)} onKeyUp=${r(!1)} onBlur=${()=>e.tenir(!1)} onContextMenu=${o=>o.preventDefault()}>
      <span class="souffle__jauge"><i ref=${s}></i></span>
      Maintenez pour inspirer
    </button>
    <p class="souffle__etat" ref=${n}></p>
  </div>`}var Ti=(e,t,s)=>{let n=[];for(let a=0;a<40&&n.length<12;a++){let r=D(t,a),o=an(e,r,s);o.length&&n.push({date:r,libres:o})}return n};function zi({choix:e,setChoix:t}){let s=Et(),n=se(s,e.serviceId),a=Ti(s,D(A(),1),n.duree),r=a.find(_=>_.date===e.date)||a[0],o=r?.libres.includes(e.t)?e.t:null,[u,c]=b({prenom:"",nom:"",email:"",tel:"",message:"",accord:!1}),[d,l]=b({}),[m,p]=b(null),[h,C]=b(!1),f=_=>({value:u[_],onInput:M=>c({...u,[_]:M.target.value})}),v=_=>{t({...e,..._}),p(null)};function $(_){_.preventDefault();let M=Dt(u);if(o==null&&(M.creneau="Choisissez un horaire."),u.accord||(M.accord="Cochez la case pour envoyer votre demande."),l(M),Object.keys(M).length){requestAnimationFrame(()=>document.querySelector('.rdv [aria-invalid="true"], .rdv .champ__erreur')?.scrollIntoView({block:"center"}));return}try{Tr({prenom:u.prenom.trim(),nom:u.nom.trim(),email:u.email.trim(),tel:u.tel.trim(),message:u.message.trim(),serviceId:n.id,mode:e.mode,date:r.date,t:o}),p({prenom:u.prenom.trim(),date:r.date,t:o})}catch(j){l({creneau:j.message})}}return m?i`<div class="panneau rdv rdv--envoye" role="status">
      <h2>C’est noté, ${m.prenom}.</h2>
      <p>Votre demande pour ${B(m.date)} à ${z(m.t)} est réservée le temps de la réponse. ${s.reglages.praticienne} confirme sous deux jours ouvrés.</p>
      <div class="actions">
        <a class="btn btn--plein" href="#/client">Suivre ma demande</a>
        <a class="btn" href="#/gestion/demandes">La voir arriver au cabinet</a>
      </div>
    </div>`:i`<form class="panneau rdv" onSubmit=${$} novalidate>
    <h2>Prendre rendez-vous</h2>
    <div class="rdv__ligne">
      <${k} libelle="Séance">
        <select value=${n.id} onChange=${_=>v({serviceId:_.target.value,t:null})}>
          ${s.services.map(_=>i`<option value=${_.id}>${_.nom}, ${fe(_.duree)}, ${O(_.prix)}</option>`)}
        </select>
      <//>
      <div class="bascule" role="group" aria-label="Lieu de la séance">
        ${Object.entries(ye).map(([_,M])=>i`<button type="button" aria-pressed=${e.mode===_} onClick=${()=>v({mode:_})}>${M}</button>`)}
      </div>
    </div>
    ${r?i`
      <div class="jours" role="group" aria-label="Jour">
        ${a.map(_=>i`<button type="button" aria-pressed=${_.date===r.date} aria-label=${B(_.date)} onClick=${()=>v({date:_.date,t:null})}>
          <span>${Ct(_.date)}</span><b>${ie(_.date).getDate()}</b><small>${new Intl.DateTimeFormat("fr-FR",{month:"short"}).format(ie(_.date))}</small>
        </button>`)}
      </div>
      <p class="rdv__date">${V(B(r.date))}</p>
      <div class="heures" role="group" aria-label="Horaire">
        ${r.libres.map(_=>i`<button type="button" aria-pressed=${o===_} onClick=${()=>{v({date:r.date,t:_}),l({...d,creneau:null})}}>${z(_)}</button>`)}
      </div>`:i`<p>Aucun créneau libre dans les prochaines semaines.</p>`}
    ${d.creneau&&i`<p class="champ__erreur" role="alert">${d.creneau}</p>`}
    <p class="rdv__attente">Rien ne convient ? <button type="button" class="lien" onClick=${()=>C(!0)}>Rejoindre la liste d’attente</button></p>
    <div class="duo">
      <${k} libelle="Prénom" erreur=${d.prenom}><input autocomplete="given-name" aria-invalid=${!!d.prenom} ...${f("prenom")} /><//>
      <${k} libelle="Nom" erreur=${d.nom}><input autocomplete="family-name" aria-invalid=${!!d.nom} ...${f("nom")} /><//>
      <${k} libelle="E-mail" erreur=${d.email}><input type="email" autocomplete="email" aria-invalid=${!!d.email} ...${f("email")} /><//>
      <${k} libelle="Téléphone" erreur=${d.tel}><input type="tel" autocomplete="tel" placeholder="01 99 00 00 00" aria-invalid=${!!d.tel} ...${f("tel")} /><//>
    </div>
    <${k} libelle="Ce qui vous amène (facultatif)" aide="Quelques mots suffisent. Vous pourrez en parler de vive voix.">
      <textarea rows="3" ...${f("message")}></textarea>
    <//>
    <label class="case"><input type="checkbox" checked=${u.accord} aria-invalid=${!!d.accord} onChange=${_=>c({...u,accord:_.target.checked})} />
      <span>J’accepte que ces informations servent à préparer le rendez-vous.</span></label>
    ${d.accord&&i`<p class="champ__erreur" role="alert">${d.accord}</p>`}
    <button class="btn btn--plein btn--large">${o==null?"Envoyer la demande":`Demander ${Ct(r.date)} ${ie(r.date).getDate()} à ${z(o)}`}</button>
    <p class="note">Aucun paiement à la réservation. Annulation ou déplacement sans frais jusqu’à ${s.reglages.delaiAnnulation}\u00a0h avant.</p>
    ${h&&i`<${wi} serviceId=${n.id} depart=${u} fermer=${()=>C(!1)} />`}
  </form>`}function wi({serviceId:e,depart:t,fermer:s}){let[n,a]=b({prenom:t.prenom,nom:t.nom,email:t.email,tel:t.tel,note:""}),[r,o]=b({jours:[],moment:"soir",mode:"cabinet"}),[u,c]=b({}),d=m=>({value:n[m],onInput:p=>a({...n,[m]:p.target.value})});function l(m){m.preventDefault();let p=Dt(n);r.jours.length||(p.jours="Choisissez au moins un jour."),c(p),!Object.keys(p).length&&(Nn({...n,serviceId:e,prefs:r}),L("Vous êtes sur la liste d’attente. Le cabinet vous écrit dès qu’une place se libère."),s())}return i`<${me} titre="Liste d’attente" fermer=${s}>
    <form onSubmit=${l} novalidate>
      <div class="duo">
        <${k} libelle="Prénom" erreur=${u.prenom}><input ...${d("prenom")} /><//>
        <${k} libelle="Nom" erreur=${u.nom}><input ...${d("nom")} /><//>
        <${k} libelle="E-mail" erreur=${u.email}><input type="email" ...${d("email")} /><//>
        <${k} libelle="Téléphone" erreur=${u.tel}><input type="tel" ...${d("tel")} /><//>
      </div>
      <${bt} valeur=${r} changer=${o} />
      ${u.jours&&i`<p class="champ__erreur" role="alert">${u.jours}</p>`}
      <div class="actions"><button type="button" class="btn" onClick=${s}>Annuler</button><button class="btn btn--plein">M’inscrire</button></div>
    </form>
  <//>`}var mn=e=>t=>{t.preventDefault();let s=document.getElementById(e);s.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),s.querySelector("h2")?.focus({preventScroll:!0})};function va({scene:e,ancre:t}){let s=Et(),[n,a]=b({serviceId:"premier",mode:"cabinet",date:null,t:null}),[r,o]=b("premier");return ee(()=>{e.rafraichir()}),ee(()=>{t==="rdv"&&document.getElementById("rendez-vous").scrollIntoView()},[t]),i`<div class="site">
    <header class="entete">
      <a class="marque" href="#/" onClick=${u=>{u.preventDefault(),scrollTo({top:0,behavior:"smooth"})}}>Amarelle</a>
      <nav aria-label="Sections">
        <a href="#/" onClick=${mn("cabinet")}>Le cabinet</a>
        <a href="#/" onClick=${mn("seances")}>Les séances</a>
        <a class="entete__rdv" href="#/rdv" onClick=${mn("rendez-vous")}>Rendez-vous</a>
      </nav>
    </header>

    <main>
      <section class="accueil" data-pose="0,0.12,0.25,0" data-pose-m="0,0.11,0.4,0">
        <${Pi} scene=${e} />
        <div class="accueil__bas">
          <h1>Cabinet Amarelle</h1>
          <p>${s.reglages.praticienne}, psychologue clinicienne.<br />Au cabinet à Paris et à distance.</p>
          <a class="btn btn--aube" href="#/rdv" onClick=${mn("rendez-vous")}>Prendre un premier rendez-vous</a>
        </div>
      </section>

      <section id="cabinet" class="s-cabinet" data-pose="0.46,0.13,0.2,0.28" data-pose-m="0.2,0.24,0.2,0.28">
        <div class="s-cabinet__texte">
          <h2 tabindex="-1">On commence par ralentir.</h2>
          <p>Vous n’avez rien à préparer. La première rencontre sert à dire, à votre rythme, ce qui pèse en ce moment.</p>
          <p>Ensuite nous décidons ensemble : la fréquence, le lieu, et le moment où vous n’en aurez plus besoin.</p>
          <dl>
            <div><dt>Secret professionnel</dt><dd>Les notes de séance restent au cabinet. Ce que vous écrivez dans votre espace reste privé tant que vous ne le partagez pas.</dd></div>
            <div><dt>Au cabinet ou à distance</dt><dd>${s.reglages.adresse}, ou en visio depuis chez vous. Vous pouvez alterner.</dd></div>
            <div><dt>Annulation</dt><dd>Sans frais jusqu’à ${s.reglages.delaiAnnulation}\u00a0heures avant. Passé ce délai, la séance reste due.</dd></div>
          </dl>
        </div>
      </section>

      <section id="seances" class="seances" data-pose="-0.6,0.13,0.15,0.66" data-pose-m="-0.35,0.3,0.13,0.62">
        <div class="panneau">
          <h2 tabindex="-1">Les séances</h2>
          <ul>
            ${s.services.map(u=>i`<li class=${r===u.id?"ouvert":""}>
              <button type="button" aria-expanded=${r===u.id} onClick=${()=>o(r===u.id?null:u.id)}>
                <span>${u.nom}</span><small>${fe(u.duree)}</small><b>${O(u.prix)}</b>
              </button>
              ${r===u.id&&i`<div class="seances__detail">
                <p>${u.texte}</p>
                <a class="lien" href="#/rdv" onClick=${c=>{a({...n,serviceId:u.id,t:null}),mn("rendez-vous")(c)}}>Choisir un horaire</a>
              </div>`}
            </li>`)}
          </ul>
          <p class="note">Honoraires réglés après chaque séance. Exonérés de TVA.</p>
        </div>
      </section>

      <section id="rendez-vous" class="prise" data-pose="-0.56,0.09,0.17,1" data-pose-m="0.2,0.33,0.12,0.92">
        <${zi} choix=${n} setChoix=${a} />
      </section>
    </main>

    <footer class="pied" data-pose="0,0.23,0.15,1" data-pose-m="0,0.3,0.2,1">
      <p class="pied__marque">Amarelle</p>
      <address>${s.reglages.adresse}<br /><a href=${"tel:"+s.reglages.tel.replace(/\s/g,"")}>${s.reglages.tel}</a><br />${s.reglages.email}</address>
      <${Bt} compact />
      <p class="pied__venio">Projet de démonstration conçu par Venio. Entreprise et données fictives.</p>
    </footer>
  </div>`}$e();var es=_r(document.getElementById("scene")),$i=()=>location.hash.replace(/^#\/?/,"").split("/").filter(Boolean),Ro={client:()=>Promise.resolve().then(()=>(Fa(),wa)).then(e=>e.Client),gestion:()=>Promise.resolve().then(()=>(fi(),mi)).then(e=>e.Gestion)},qs={};function Do(){let[e,t]=b($i()),[,s]=b(0);ee(()=>{let o=()=>t($i());return addEventListener("hashchange",o),()=>removeEventListener("hashchange",o)},[]);let n=e[0]==="client"?"client":e[0]==="gestion"?"gestion":"site",a=n==="site"||n==="client"&&!e[1];ee(()=>{document.body.dataset.face=n,document.body.dataset.decor=a?"1":"",es.montrer(a),n!=="site"&&es.tenir(!1),document.title=n==="site"?"Cabinet Amarelle, psychologue à Paris et à distance":n==="client"?"Mon espace, Cabinet Amarelle":"Gestion, Cabinet Amarelle",n!=="site"&&!qs[n]&&Ro[n]().then(o=>{qs[n]=o,s(u=>u+1)})},[n,a]),ee(()=>{e[0]!=="rdv"&&scrollTo(0,0)},[n,e[1],e[2]]),ee(()=>{es.rafraichir()});let r=qs[n];return i`
    ${n==="site"&&i`<${va} scene=${es} ancre=${e[0]} /><${gt} face="site" />`}
    ${n==="client"&&(r?i`<${r} section=${e[1]} id=${e[2]} />`:i`<p class="chargement">Ouverture de votre espace…</p>`)}
    ${n==="gestion"&&(r?i`<${r} vue=${e[1]} id=${e[2]} onglet=${e[3]} />`:i`<p class="chargement">Ouverture du cabinet…</p>`)}
    <${$a} />`}var vi=document.getElementById("app");vi.textContent="";fr(i`<${Do} />`,vi);
