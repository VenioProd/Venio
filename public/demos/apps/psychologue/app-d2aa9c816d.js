var xi=Object.defineProperty;var ae=(e,t,s)=>()=>{if(s)throw s[0];try{return e&&(t=e(e=0)),t}catch(n){throw s=[n],n}};var Ns=(e,t)=>{for(var s in t)xi(e,s,{get:t[s],enumerable:!0})};function ot(e,t){for(var s in t)e[s]=t[s];return e}function lr(e){var t=e.parentNode;t&&t.removeChild(e)}function ur(e,t,s){var n,a,r,o={};for(r in t)r=="key"?n=t[r]:r=="ref"?a=t[r]:o[r]=t[r];if(arguments.length>2&&(o.children=arguments.length>3?Mn.call(arguments,2):s),typeof e=="function"&&e.defaultProps!=null)for(r in e.defaultProps)o[r]===void 0&&(o[r]=e.defaultProps[r]);return yn(e,o,n,a,null)}function yn(e,t,s,n,a){var r={type:e,props:t,key:s,ref:n,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:a??++ar};return X.vnode!=null&&X.vnode(r),r}function En(e){return e.children}function Cn(e,t){this.props=e,this.context=t}function Ft(e,t){if(t==null)return e.__?Ft(e.__,e.__.__k.indexOf(e)+1):null;for(var s;t<e.__k.length;t++)if((s=e.__k[t])!=null&&s.__e!=null)return s.__e;return typeof e.type=="function"?Ft(e):null}function cr(e){var t,s;if((e=e.__)!=null&&e.__c!=null){for(e.__e=e.__c.base=null,t=0;t<e.__k.length;t++)if((s=e.__k[t])!=null&&s.__e!=null){e.__e=e.__c.base=s.__e;break}return cr(e)}}function Gs(e){(!e.__d&&(e.__d=!0)&&rn.push(e)&&!Ln.__r++||Bs!==X.debounceRendering)&&((Bs=X.debounceRendering)||ir)(Ln)}function Ln(){for(var e;Ln.__r=rn.length;)e=rn.sort(function(t,s){return t.__v.__b-s.__v.__b}),rn=[],e.some(function(t){var s,n,a,r,o,l;t.__d&&(o=(r=(s=t).__v).__e,(l=s.__P)&&(n=[],(a=ot({},r)).__v=r.__v+1,os(l,r,a,s.__n,l.ownerSVGElement!==void 0,r.__h!=null?[o]:null,n,o??Ft(r),r.__h),fr(n,r),r.__e!=o&&cr(r)))})}function dr(e,t,s,n,a,r,o,l,d,c){var u,$,p,v,y,m,b,f=n&&n.__k||or,h=f.length;for(s.__k=[],u=0;u<t.length;u++)if((v=s.__k[u]=(v=t[u])==null||typeof v=="boolean"?null:typeof v=="string"||typeof v=="number"||typeof v=="bigint"?yn(null,v,null,null,v):Array.isArray(v)?yn(En,{children:v},null,null,null):v.__b>0?yn(v.type,v.props,v.key,null,v.__v):v)!=null){if(v.__=s,v.__b=s.__b+1,(p=f[u])===null||p&&v.key==p.key&&v.type===p.type)f[u]=void 0;else for($=0;$<h;$++){if((p=f[$])&&v.key==p.key&&v.type===p.type){f[$]=void 0;break}p=null}os(e,v,p=p||Sn,a,r,o,l,d,c),y=v.__e,($=v.ref)&&p.ref!=$&&(b||(b=[]),p.ref&&b.push(p.ref,null,v),b.push($,v.__c||y,v)),y!=null?(m==null&&(m=y),typeof v.type=="function"&&v.__k!=null&&v.__k===p.__k?v.__d=d=pr(v,d,e):d=mr(e,v,p,f,y,d),c||s.type!=="option"?typeof s.type=="function"&&(s.__d=d):e.value=""):d&&p.__e==d&&d.parentNode!=e&&(d=Ft(p))}for(s.__e=m,u=h;u--;)f[u]!=null&&(typeof s.type=="function"&&f[u].__e!=null&&f[u].__e==s.__d&&(s.__d=Ft(n,u+1)),vr(f[u],f[u]));if(b)for(u=0;u<b.length;u++)$r(b[u],b[++u],b[++u])}function pr(e,t,s){var n,a;for(n=0;n<e.__k.length;n++)(a=e.__k[n])&&(a.__=e,t=typeof a.type=="function"?pr(a,t,s):mr(s,a,a,e.__k,a.__e,t));return t}function mr(e,t,s,n,a,r){var o,l,d;if(t.__d!==void 0)o=t.__d,t.__d=void 0;else if(s==null||a!=r||a.parentNode==null)e:if(r==null||r.parentNode!==e)e.appendChild(a),o=null;else{for(l=r,d=0;(l=l.nextSibling)&&d<n.length;d+=2)if(l==a)break e;e.insertBefore(a,r),o=r}return o!==void 0?o:a.nextSibling}function Ws(e,t,s){t[0]==="-"?e.setProperty(t,s):e[t]=s==null?"":typeof s!="number"||Li.test(t)?s:s+"px"}function xn(e,t,s,n,a){var r;e:if(t==="style")if(typeof s=="string")e.style.cssText=s;else{if(typeof n=="string"&&(e.style.cssText=n=""),n)for(t in n)s&&t in s||Ws(e.style,t,"");if(s)for(t in s)n&&s[t]===n[t]||Ws(e.style,t,s[t])}else if(t[0]==="o"&&t[1]==="n")r=t!==(t=t.replace(/Capture$/,"")),t=t.toLowerCase()in e?t.toLowerCase().slice(2):t.slice(2),e.l||(e.l={}),e.l[t+r]=s,s?n||e.addEventListener(t,r?Qs:Ys,r):e.removeEventListener(t,r?Qs:Ys,r);else if(t!=="dangerouslySetInnerHTML"){if(a)t=t.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(t!=="href"&&t!=="list"&&t!=="form"&&t!=="tabIndex"&&t!=="download"&&t in e)try{e[t]=s??"";break e}catch{}typeof s=="function"||(s!=null&&(s!==!1||t[0]==="a"&&t[1]==="r")?e.setAttribute(t,s):e.removeAttribute(t))}}function Ys(e){this.l[e.type+!1](X.event?X.event(e):e)}function Qs(e){this.l[e.type+!0](X.event?X.event(e):e)}function os(e,t,s,n,a,r,o,l,d){var c,u,$,p,v,y,m,b,f,h,L,j=t.type;if(t.constructor!==void 0)return null;s.__h!=null&&(d=s.__h,l=t.__e=s.__e,t.__h=null,r=[l]),(c=X.__b)&&c(t);try{e:if(typeof j=="function"){if(b=t.props,f=(c=j.contextType)&&n[c.__c],h=c?f?f.props.value:c.__:n,s.__c?m=(u=t.__c=s.__c).__=u.__E:("prototype"in j&&j.prototype.render?t.__c=u=new j(b,h):(t.__c=u=new Cn(b,h),u.constructor=j,u.render=Mi),f&&f.sub(u),u.props=b,u.state||(u.state={}),u.context=h,u.__n=n,$=u.__d=!0,u.__h=[]),u.__s==null&&(u.__s=u.state),j.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=ot({},u.__s)),ot(u.__s,j.getDerivedStateFromProps(b,u.__s))),p=u.props,v=u.state,$)j.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(j.getDerivedStateFromProps==null&&b!==p&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(b,h),!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(b,u.__s,h)===!1||t.__v===s.__v){u.props=b,u.state=u.__s,t.__v!==s.__v&&(u.__d=!1),u.__v=t,t.__e=s.__e,t.__k=s.__k,t.__k.forEach(function(O){O&&(O.__=t)}),u.__h.length&&o.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(b,u.__s,h),u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(p,v,y)})}u.context=h,u.props=b,u.state=u.__s,(c=X.__r)&&c(t),u.__d=!1,u.__v=t,u.__P=e,c=u.render(u.props,u.state,u.context),u.state=u.__s,u.getChildContext!=null&&(n=ot(ot({},n),u.getChildContext())),$||u.getSnapshotBeforeUpdate==null||(y=u.getSnapshotBeforeUpdate(p,v)),L=c!=null&&c.type===En&&c.key==null?c.props.children:c,dr(e,Array.isArray(L)?L:[L],t,s,n,a,r,o,l,d),u.base=t.__e,t.__h=null,u.__h.length&&o.push(u),m&&(u.__E=u.__=null),u.__e=!1}else r==null&&t.__v===s.__v?(t.__k=s.__k,t.__e=s.__e):t.__e=Ii(s.__e,t,s,n,a,r,o,d);(c=X.diffed)&&c(t)}catch(O){t.__v=null,(d||r!=null)&&(t.__e=l,t.__h=!!d,r[r.indexOf(l)]=null),X.__e(O,t,s)}}function fr(e,t){X.__c&&X.__c(t,e),e.some(function(s){try{e=s.__h,s.__h=[],e.some(function(n){n.call(s)})}catch(n){X.__e(n,s.__v)}})}function Ii(e,t,s,n,a,r,o,l){var d,c,u,$=s.props,p=t.props,v=t.type,y=0;if(v==="svg"&&(a=!0),r!=null){for(;y<r.length;y++)if((d=r[y])&&(d===e||(v?d.localName==v:d.nodeType==3))){e=d,r[y]=null;break}}if(e==null){if(v===null)return document.createTextNode(p);e=a?document.createElementNS("http://www.w3.org/2000/svg",v):document.createElement(v,p.is&&p),r=null,l=!1}if(v===null)$===p||l&&e.data===p||(e.data=p);else{if(r=r&&Mn.call(e.childNodes),c=($=s.props||Sn).dangerouslySetInnerHTML,u=p.dangerouslySetInnerHTML,!l){if(r!=null)for($={},y=0;y<e.attributes.length;y++)$[e.attributes[y].name]=e.attributes[y].value;(u||c)&&(u&&(c&&u.__html==c.__html||u.__html===e.innerHTML)||(e.innerHTML=u&&u.__html||""))}if((function(m,b,f,h,L){var j;for(j in f)j==="children"||j==="key"||j in b||xn(m,j,null,f[j],h);for(j in b)L&&typeof b[j]!="function"||j==="children"||j==="key"||j==="value"||j==="checked"||f[j]===b[j]||xn(m,j,b[j],f[j],h)})(e,p,$,a,l),u)t.__k=[];else if(y=t.props.children,dr(e,Array.isArray(y)?y:[y],t,s,n,a&&v!=="foreignObject",r,o,r?r[0]:s.__k&&Ft(s,0),l),r!=null)for(y=r.length;y--;)r[y]!=null&&lr(r[y]);l||("value"in p&&(y=p.value)!==void 0&&(y!==e.value||v==="progress"&&!y)&&xn(e,"value",y,$.value,!1),"checked"in p&&(y=p.checked)!==void 0&&y!==e.checked&&xn(e,"checked",y,$.checked,!1))}return e}function $r(e,t,s){try{typeof e=="function"?e(t):e.current=t}catch(n){X.__e(n,s)}}function vr(e,t,s){var n,a;if(X.unmount&&X.unmount(e),(n=e.ref)&&(n.current&&n.current!==e.__e||$r(n,null,t)),(n=e.__c)!=null){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(r){X.__e(r,t)}n.base=n.__P=null}if(n=e.__k)for(a=0;a<n.length;a++)n[a]&&vr(n[a],t,typeof e.type!="function");s||e.__e==null||lr(e.__e),e.__e=e.__d=void 0}function Mi(e,t,s){return this.constructor(e,s)}function hr(e,t,s){var n,a,r;X.__&&X.__(e,t),a=(n=typeof s=="function")?null:s&&s.__k||t.__k,r=[],os(t,e=(!n&&s||t).__k=ur(En,null,[e]),a||Sn,Sn,t.ownerSVGElement!==void 0,!n&&s?[s]:a?null:t.firstChild?Mn.call(t.childNodes):null,r,!n&&s?s:a?a.__e:t.firstChild,n),fr(r,e)}function ls(e,t){X.__h&&X.__h(Ne,e,In||t),In=0;var s=Ne.__H||(Ne.__H={__:[],__h:[]});return e>=s.__.length&&s.__.push({}),s.__[e]}function _(e){return In=1,Ei(gr,e)}function Ei(e,t,s){var n=ls(An++,2);return n.t=e,n.__c||(n.__=[s?s(t):gr(void 0,t),function(a){var r=n.t(n.__[0],a);n.__[0]!==r&&(n.__=[r,n.__[1]],n.__c.setState({}))}],n.__c=Ne),n.__}function te(e,t){var s=ls(An++,3);!X.__s&&br(s.__H,t)&&(s.__=e,s.__H=t,Ne.__H.__h.push(s))}function tt(e){return In=5,Ai(function(){return{current:e}},[])}function Ai(e,t){var s=ls(An++,7);return br(s.__H,t)&&(s.__=e(),s.__H=t,s.__h=e),s.__}function Ri(){as.forEach(function(e){if(e.__P)try{e.__H.__h.forEach(jn),e.__H.__h.forEach(is),e.__H.__h=[]}catch(t){e.__H.__h=[],X.__e(t,e.__v)}}),as=[]}function jn(e){var t=Ne;typeof e.__c=="function"&&e.__c(),Ne=t}function is(e){var t=Ne;e.__c=e.__(),Ne=t}function br(e,t){return!e||e.length!==t.length||t.some(function(s,n){return s!==e[n]})}function gr(e,t){return typeof t=="function"?t(e):t}var Mn,X,ar,rn,ir,Bs,Si,Sn,or,Li,An,Ne,Xs,In,as,Zs,Ks,er,tr,nr,sr,_r,rr,i,ce=ae(()=>{Sn={},or=[],Li=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;Mn=or.slice,X={__e:function(e,t){for(var s,n,a;t=t.__;)if((s=t.__c)&&!s.__)try{if((n=s.constructor)&&n.getDerivedStateFromError!=null&&(s.setState(n.getDerivedStateFromError(e)),a=s.__d),s.componentDidCatch!=null&&(s.componentDidCatch(e),a=s.__d),a)return s.__E=s}catch(r){e=r}throw e}},ar=0,Cn.prototype.setState=function(e,t){var s;s=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=ot({},this.state),typeof e=="function"&&(e=e(ot({},s),this.props)),e&&ot(s,e),e!=null&&this.__v&&(t&&this.__h.push(t),Gs(this))},Cn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Gs(this))},Cn.prototype.render=En,rn=[],ir=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ln.__r=0,Si=0;In=0,as=[],Zs=X.__b,Ks=X.__r,er=X.diffed,tr=X.__c,nr=X.unmount;X.__b=function(e){Ne=null,Zs&&Zs(e)},X.__r=function(e){Ks&&Ks(e),An=0;var t=(Ne=e.__c).__H;t&&(t.__h.forEach(jn),t.__h.forEach(is),t.__h=[])},X.diffed=function(e){er&&er(e);var t=e.__c;t&&t.__H&&t.__H.__h.length&&(as.push(t)!==1&&Xs===X.requestAnimationFrame||((Xs=X.requestAnimationFrame)||function(s){var n,a=function(){clearTimeout(r),sr&&cancelAnimationFrame(n),setTimeout(s)},r=setTimeout(a,100);sr&&(n=requestAnimationFrame(a))})(Ri)),Ne=void 0},X.__c=function(e,t){t.some(function(s){try{s.__h.forEach(jn),s.__h=s.__h.filter(function(n){return!n.__||is(n)})}catch(n){t.some(function(a){a.__h&&(a.__h=[])}),t=[],X.__e(n,s.__v)}}),tr&&tr(e,t)},X.unmount=function(e){nr&&nr(e);var t=e.__c;if(t&&t.__H)try{t.__H.__.forEach(jn)}catch(s){X.__e(s,t.__v)}};sr=typeof requestAnimationFrame=="function";_r=function(e,t,s,n){var a;t[0]=0;for(var r=1;r<t.length;r++){var o=t[r++],l=t[r]?(t[0]|=o?1:2,s[t[r++]]):t[++r];o===3?n[0]=l:o===4?n[1]=Object.assign(n[1]||{},l):o===5?(n[1]=n[1]||{})[t[++r]]=l:o===6?n[1][t[++r]]+=l+"":o?(a=e.apply(l,_r(e,l,s,["",null])),n.push(a),l[0]?t[0]|=2:(t[r-2]=0,t[r]=a)):n.push(l)}return n},rr=new Map,i=(function(e){var t=rr.get(this);return t||(t=new Map,rr.set(this,t)),(t=_r(this,t.get(e)||(t.set(e,t=(function(s){for(var n,a,r=1,o="",l="",d=[0],c=function(p){r===1&&(p||(o=o.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?d.push(0,p,o):r===3&&(p||o)?(d.push(3,p,o),r=2):r===2&&o==="..."&&p?d.push(4,p,0):r===2&&o&&!p?d.push(5,0,!0,o):r>=5&&((o||!p&&r===5)&&(d.push(r,0,o,a),r=6),p&&(d.push(r,p,0,a),r=6)),o=""},u=0;u<s.length;u++){u&&(r===1&&c(),c(u));for(var $=0;$<s[u].length;$++)n=s[u][$],r===1?n==="<"?(c(),d=[d],r=3):o+=n:r===4?o==="--"&&n===">"?(r=1,o=""):o=n+o[0]:l?n===l?l="":o+=n:n==='"'||n==="'"?l=n:n===">"?(c(),r=1):r&&(n==="="?(r=5,a=o,o=""):n==="/"&&(r<5||s[u][$+1]===">")?(c(),r===3&&(d=d[0]),r=d,(d=d[0]).push(2,0,r),r=0):n===" "||n==="	"||n===`
`||n==="\r"?(c(),r=2):o+=n),r===3&&o==="!--"&&(r=4,d=d[0])}return c(),d})(e)),t),arguments,[])).length>1?t:t[0]}).bind(ur)});function ps(e,t,{saufRdv:s,saufDemande:n}={}){let a=e.rdv.filter(l=>l.date===t&&Ye(l)&&l.id!==s),r=e.demandes.filter(l=>l.date===t&&l.statut==="nouvelle"&&l.id!==n),o=(e.blocs||[]).filter(l=>l.date===t);return[...a,...r,...o]}function je(e,t,s,n,a={}){let r=pt(e,t);if(!r.length)return"Le cabinet est fermé ce jour-là.";if(!r.some(([d,c])=>s>=d&&s+n<=c))return"En dehors des heures d’ouverture.";if(e.reglages.fermetures.includes(t))return"Jour de fermeture du cabinet.";let o=e.reglages.pause,l=ps(e,t,a).find(d=>s<Le(d)+o&&s+n+o>d.t);return l?l.titre?`Temps réservé à ${T(l.t)} : ${l.titre.toLowerCase()}.`:s<Le(l)&&s+n>l.t?`Chevauche un rendez-vous à ${T(l.t)}.`:`Moins de ${o} min de pause avec le rendez-vous de ${T(l.t)}.`:null}function ln(e,t,s,{pas:n=30,futur:a=!0,...r}={}){let o=[];for(let[l,d]of pt(e,t))for(let c=l;c+s<=d;c+=n)a&&Lt(t,c)<2||je(e,t,c,s,r)||o.push(c);return o}function we(e,t){let s=e.rdv.filter(d=>d.date===t&&Ye(d)).sort((d,c)=>d.t-c.t),n=s.reduce((d,c)=>d+c.dur,0),a=pt(e,t).reduce((d,[c,u])=>d+(u-c),0),r=[],o=s.length?1:0,l=o;for(let d=1;d<s.length;d++){let c=s[d].t-Le(s[d-1]);c<=e.reglages.pause+10?o++:o=1,l=Math.max(l,o),c>=30&&r.push([Le(s[d-1]),s[d].t])}return{liste:s,minutes:n,capacite:a,taux:a?n/a:0,serieMax:l,pauses:r}}function It(e,t,s,{depuis:n=R(),jours:a=21,n:r=6,saufRdv:o}={}){var c;let l=[];for(let u=0;u<a;u++){let $=A(n,u),p=we(e,$);for(let v of ln(e,$,s,{saufRdv:o})){let y=0,m=[];(c=t.jours)!=null&&c.includes(lt($))&&(y+=4,m.push("jour souhaité")),t.moment===ds(v)&&(y+=3,m.push("bon moment")),y+=(1-p.taux)*2,p.taux<.35&&m.push("journée légère");let b=p.liste.filter(f=>Math.abs(Le(f)-v)<=20||Math.abs(v+s-f.t)<=20).length;b>=2||b&&p.serieMax>=2?y-=2.5:b||(y+=.5,m.push("garde les pauses")),y-=u*.12,l.push({date:$,t:v,score:y,raisons:m})}}l.sort((u,$)=>$.score-u.score);let d=[];for(let u of l){let $=d.filter(p=>p.date===u.date);if(!($.length>=2||$.some(p=>Math.abs(p.t-u.t)<60))&&(d.push(u),d.length===r))break}return d}function jr(e){let t=e%19,s=Math.floor(e/100),n=e%100,a=(19*t+s-Math.floor(s/4)-Math.floor((s-Math.floor((s+8)/25)+1)/3)+15)%30,r=(32+2*(s%4)+2*Math.floor(n/4)-a-n%4)%7,o=Math.floor((t+11*a+22*r)/451),l=`${e}-${We(Math.floor((a+r-7*o+114)/31))}-${We((a+r-7*o+114)%31+1)}`;return[...["01-01","05-01","05-08","07-14","08-15","11-01","11-11","12-25"].map(d=>`${e}-${d}`),A(l,1),A(l,39),A(l,50)]}var We,qn,le,R,A,lt,Vt,ut,Nt,Ut,G,K,he,_e,jt,U,de,T,ct,St,fe,ki,F,ds,dt,ze,Ce,Le,on,Lt,be,Ye,Pn,pt,Tn,J,Re,De,Fe,ue,mt,ft,nt,Sr,zn,Se,pe=ae(()=>{We=e=>String(e).padStart(2,"0"),qn=e=>`${e.getFullYear()}-${We(e.getMonth()+1)}-${We(e.getDate())}`,le=e=>{let[t,s,n]=e.split("-").map(Number);return new Date(t,s-1,n,12)},R=()=>qn(new Date),A=(e,t)=>{let s=le(e);return s.setDate(s.getDate()+t),qn(s)},lt=e=>le(e).getDay(),Vt=e=>A(e,-((lt(e)+6)%7)),ut=()=>{let e=new Date;return e.getHours()*60+e.getMinutes()},Nt=e=>new Intl.DateTimeFormat("fr-FR",e),Ut={long:Nt({weekday:"long",day:"numeric",month:"long"}),moyen:Nt({weekday:"short",day:"numeric",month:"short"}),court:Nt({day:"numeric",month:"short"}),complet:Nt({day:"numeric",month:"long",year:"numeric"}),jour:Nt({weekday:"short"}),mois:Nt({month:"long",year:"numeric"})},G=e=>Ut.long.format(le(e)),K=e=>Ut.moyen.format(le(e)),he=e=>Ut.court.format(le(e)),_e=e=>Ut.complet.format(le(e)),jt=e=>Ut.jour.format(le(e)),U=e=>e.charAt(0).toUpperCase()+e.slice(1),de=e=>{let t=R();return e===t?"aujourd’hui":e===A(t,1)?"demain":e===A(t,-1)?"hier":K(e)},T=e=>`${Math.floor(e/60)} h${e%60?" "+We(e%60):""}`,ct=e=>`${We(Math.floor(e/60))}:${We(e%60)}`,St=e=>{let[t,s]=String(e).split(":").map(Number);return t*60+(s||0)},fe=e=>e>=60?`${Math.floor(e/60)} h${e%60?" "+We(e%60):""}`:`${e} min`,ki=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}),F=e=>ki.format(e/100),ds=e=>e<720?"matin":e<1020?"apres-midi":"soir",dt={matin:"Matin","apres-midi":"Après-midi",soir:"Fin de journée"},ze={1:"lundi",2:"mardi",3:"mercredi",4:"jeudi",5:"vendredi",6:"samedi"},Ce={cabinet:"Au cabinet",distance:"À distance"},Le=e=>e.t+e.dur,on=(e,t)=>{let s=le(e);return s.setHours(Math.floor(t/60),t%60,0,0),s},Lt=(e,t)=>(on(e,t)-Date.now())/36e5,be=e=>on(e.date,Le(e))<Date.now(),Ye=e=>e.statut!=="annule"&&e.statut!=="annule_tardif",Pn=(e,t)=>t.statut==="prevu"&&Lt(t.date,t.t)>=e.reglages.delaiAnnulation,pt=(e,t)=>e.reglages.horaires[lt(t)]||[];Tn=e=>{let t=o=>o.reduce((l,d)=>l+d.montant,0),s=R().slice(0,7),n=e.filter(o=>o.statut==="a_regler"),a=e.flatMap(o=>o.statut==="reglee"?[...o.paiements||[],{date:o.regleLe,montant:o.montant-t(o.paiements||[])}]:o.statut==="a_regler"?o.paiements||[]:[]),r=n.filter(o=>o.date<A(R(),-15));return{encaisseMois:t(a.filter(o=>{var l;return(l=o.date)==null?void 0:l.startsWith(s)})),factureMois:t(e.filter(o=>o.statut!=="annulee"&&o.date.startsWith(s))),attente:n.reduce((o,l)=>o+ue(l),0),retard:r.reduce((o,l)=>o+ue(l),0),nbAttente:n.length,nbRetard:r.length}},J=e=>`${e.prenom} ${e.nom}`,Re=e=>`${e.prenom[0]}${e.nom[0]}`.toUpperCase(),De=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Fe=e=>e.statut==="reglee"?e.montant:(e.paiements||[]).reduce((t,s)=>t+s.montant,0),ue=e=>e.statut==="a_regler"?e.montant-Fe(e):0,mt=e=>e.statut==="a_regler"&&e.date<A(R(),-15),ft=e=>e.flatMap(t=>{let s=(t.paiements||[]).map(n=>({...n,f:t}));return t.statut==="reglee"&&s.push({date:t.regleLe,montant:t.montant-s.reduce((n,a)=>n+a.montant,0),moyen:t.moyen,f:t}),t.statut==="annulee"?[]:s});nt=e=>Ut.mois.format(le(e+"-01")),Sr=e=>new Intl.DateTimeFormat("fr-FR",{month:"short"}).format(le(e+"-01")),zn=e=>{let t=R();return+t.slice(0,4)-+e.slice(0,4)-(t.slice(5)<e.slice(5)?1:0)},Se=e=>Math.round((le(R())-le(e))/864e5)});var ms,fs,Lr,Ir,Mr,Er=ae(()=>{ms=[{age:34,metier:"Cheffe de projet",intensite:2,rue:"14, rue Daviel",medecin:"Dr Paul Aubert",proche:["Lise Roux, sa sœur","01 99 00 71 12"],motif:"Arrivée après une période de nuits hachées et de soirées à ressasser le travail. Souhaite retrouver le sommeil et oser poser des limites dans son équipe.",objectifs:[["Retrouver des nuits continues","Au moins cinq nuits correctes par semaine.","en_cours",[1,2,2,3,3,4]],["Oser dire non au travail","Refuser une demande par semaine sans m’excuser trois fois.","en_cours",[1,1,2,3,3]],["Couper après 20 h","Laisser le téléphone professionnel dans l’entrée.","atteint",[2,3,4,5]]],notes:[["Sommeil et nouveau projet","Réveils à 4 h revenus depuis le lancement. A pu repérer le lien avec la réunion du lundi. Respiration 4-6 reprise ensemble, bien accueillie.","Journal du sommeil sur deux semaines."],["La difficulté à dire non","Scène d’une demande tardive rejouée. Peur de décevoir très présente, formulation courte essayée à voix haute.","Choisir une situation peu risquée pour l’essayer."],["Répartition de la charge","Liste de ce qui lui revient vraiment et de ce qu’elle porte par habitude. Surprise par la longueur de la seconde colonne.","Parler d’un point avec sa responsable."],["Ce qui ressource","Évoque la marche du midi et les soirées avec des amis, abandonnées depuis le printemps.","Réinscrire une marche, mardi et jeudi."]]},{age:41,metier:"Responsable logistique",intensite:1,rue:"3, rue Vergniaud",medecin:"Dre Anne Sorel",proche:["Claire Lemaire, sa compagne","01 99 00 71 25"],motif:"Changement de poste vécu comme un déclassement, perte de confiance en réunion. Le suivi approche de sa fin : séances espacées.",objectifs:[["Reprendre la parole en réunion","Intervenir au moins une fois sans préparer chaque mot.","atteint",[1,2,3,3,4,5]],["Cesser de me comparer à l’ancien poste","Nommer chaque semaine une réussite actuelle.","atteint",[2,2,3,4,4]],["Préparer l’après-suivi","Savoir quoi faire si le doute revient.","en_cours",[3,4]]],notes:[["Préparer la fin du suivi","Se sent « de nouveau chez lui » au travail. Inquiétude modérée à l’idée d’arrêter. Construit sa liste de signaux d’alerte.","Séance de bilan à la prochaine rencontre."],["Une présentation réussie","A tenu la réunion trimestrielle. Reconnaît sa part dans le résultat sans la minimiser.","Espacer à trois semaines."],["Le regard des autres","Travail sur les pensées « ils voient que je ne sais pas ». Recherche de preuves pour et contre.","Noter les retours reçus."]]},{age:22,metier:"Étudiante en pharmacie",intensite:2,rue:"27, avenue de Choisy",medecin:"Dr Louis Garnier",proche:["Marie Delaunay, sa mère","01 99 00 71 38"],motif:"Trous de mémoire et nausées avant les examens. Partiels de janvier en ligne de mire.",objectifs:[["Arriver aux partiels sans veiller","Sept heures de sommeil la veille des épreuves.","en_cours",[2,2,3]],["Reconnaître la montée d’angoisse","La nommer avant qu’elle ne bloque.","en_cours",[1,2,3,3]]],notes:[["Plan de révisions","Découpage en blocs avec vraies pauses. Difficulté à accepter de ne pas tout revoir.","Essayer le plan une semaine."],["Le corps avant l’épreuve","Repère les premiers signes : mâchoire, souffle court. Exercice de la vague présenté.","S’exercer au calme deux fois."],["L’exigence de la famille","Parle de sa sœur aînée, « qui réussit tout ». Émotion, puis recul.","Revenir sur la comparaison."]]},{age:57,metier:"Ébéniste",intensite:3,rue:"8, rue des Peupliers",medecin:"Dre Anne Sorel",proche:["Nils Teissier, son fils","01 99 00 71 41"],motif:"Perte de sa femme l’an dernier. Atelier rouvert à mi-temps, soirées difficiles.",objectifs:[["Traverser la date anniversaire accompagné","Décider avec qui et comment la passer.","en_cours",[1,2,2]],["Retrouver le goût de l’atelier","Reprendre une pièce pour lui, sans commande.","en_cours",[1,1,2,3,3]]],notes:[["L’approche de l’anniversaire","Envisage de réunir ses fils. Hésite à leur dire qu’il redoute le jour. Beaucoup d’émotion, a pu rester avec.","Prévoir un temps dédié et un appel possible."],["La table inachevée","A rouvert l’atelier un dimanche. Parle d’elle au présent puis se reprend.","Laisser venir, sans presser."],["Les soirées","Repas pris debout, télévision tard. Accepte l’invitation d’un voisin.","Demander des nouvelles de cette soirée."]]},{age:38,metier:"Infirmière libérale",intensite:2,rue:"51, rue de Tolbiac",medecin:"Dr Paul Aubert",proche:["Yasmine Benali, sa sœur","01 99 00 71 54"],motif:"Épuisement après deux années sans vraie coupure. Cherche à retrouver de l’élan.",objectifs:[["Deux demi-journées à moi par semaine","Sans tournée ni courses.","en_cours",[1,2,2,3,4]],["Retourner à la piscine","Une séance hebdomadaire.","atteint",[1,3,4]]],notes:[["Reprise des activités choisies","Piscine deux fois. Culpabilité de « prendre du temps » moins forte. Week-ends encore occupés par les autres.","Surveiller le samedi."],["La tournée","Cartographie des patients qui débordent. Idée d’une remplaçante le mercredi.","Se renseigner avant la fin du mois."],["Fatigue","Pleurs en voiture entre deux visites. Orientation vers son médecin discutée et acceptée.","Retour de la consultation médicale."]]},{age:29,metier:"Développeur",intensite:2,rue:"6, rue Baudoin",medecin:"Dre Inès Morin",proche:["Théo Caron, son frère","01 99 00 71 67"],motif:"Pensées qui tournent le soir, endormissement long, beaucoup d’écran.",objectifs:[["Un sas entre travail et soirée","Vingt minutes dehors avant le dîner.","en_cours",[1,2,3]],["Poser les pensées sur papier","Cinq lignes avant de se coucher.","en_cours",[2,3,3]]],notes:[["Le sas du soir","Deux sorties dans la semaine, endormissement plus rapide ces jours-là. Reste le dimanche soir.","Tenter la marche le dimanche."],["Ruminations","Distingue réfléchir et tourner en rond. La question « puis-je agir maintenant ? » l’aide.","Exercice « ce qui dépend de moi »."],["Télétravail","Bureau dans la chambre. Envisage de déplacer l’écran.","Faire le point."]]},{age:45,metier:"Professeure des écoles",intensite:2,rue:"19, rue Bobillot",medecin:"Dr Louis Garnier",proche:["Hervé Marchetti, son mari","01 99 00 71 80"],motif:"Tensions avec sa mère et sa sœur autour de l’aide à apporter à son père.",objectifs:[["Dire ma limite à la famille","Un week-end sur trois, pas plus.","en_cours",[2,2,3,3]],["Parler à ma sœur sans colère","Une conversation à deux, préparée.","en_cours",[1,2]]],notes:[["La place de l’aînée","Se vit comme « celle qui doit ». Retrace l’origine de ce rôle. La fratrie reste un terrain sensible.","Reprendre quand elle le souhaitera."],["Organiser l’aide","Liste des relais possibles : voisine, aide à domicile.","Appeler la mairie."],["Après la réunion de famille","A tenu sa position une fois, puis cédé. Note ce qui l’a fait céder.","Préparer une phrase d’appui."]]},{age:31,metier:"Graphiste",intensite:3,rue:"2, rue Jeanne-d’Arc",medecin:"Dre Inès Morin",proche:["Julie Aubry, sa conjointe","01 99 00 71 93"],motif:"Attaques de panique dans le métro depuis le printemps, trajets évités, vélo par tous les temps.",objectifs:[["Reprendre la ligne 6 seul","Trois stations, puis le trajet complet.","en_cours",[1,1,2,3,4]],["Laisser passer la montée","Rester sans descendre au premier signe.","en_cours",[1,2,3]]],notes:[["Deux stations seul","Exposition tenue à deux reprises. Fierté visible. Un arrêt entre deux gares reste redouté.","Trois stations à heure creuse."],["Carnet des trajets","La crainte prévue est de 8 sur 10, le vécu de 5. L’écart l’a frappé.","Continuer le carnet."],["Comprendre la panique","Schéma du cercle entre sensation et interprétation. Soulagement : « je ne deviens pas fou ».","Première station accompagné."]]},{age:33,metier:"Avocate",intensite:2,rue:"11, rue Croulebarbe",medecin:"Dr Paul Aubert",proche:["Malik Ferrand, son compagnon","01 99 00 72 06"],motif:"Premier enfant né il y a quatre mois. Sentiment de ne plus se reconnaître, reprise du travail en vue.",objectifs:[["Demander de l’aide clairement","Une demande précise par jour à mon entourage.","en_cours",[2,2]],["Préparer la reprise","Savoir ce que je veux garder de ce temps.","propose",[]]],notes:[["Devenir mère","Parle d’une fatigue et d’une joie mêlées, puis d’une honte à le dire. Pas d’idées noires à ce jour, question posée. 3114 et médecin rappelés.","Revoir le sommeil et l’entourage."],["Première rencontre","Cadre présenté. Attente principale : « un endroit où ne pas faire bonne figure ».","Envoyer la fiche sur les premiers mois."]]},{age:64,metier:"Retraité, ancien cadre bancaire",intensite:1,rue:"40, boulevard Saint-Marcel",medecin:"Dre Anne Sorel",proche:["Odile Girardin, son épouse","01 99 00 72 19"],motif:"Retraite depuis le printemps, journées sans forme, irritabilité à la maison.",objectifs:[["Donner un rythme à la semaine","Deux engagements réguliers à l’extérieur.","en_cours",[2,3,4]],["Retrouver une place à deux","Une activité choisie ensemble.","en_cours",[2,2,3]]],notes:[["Un premier engagement","Bénévolat à la bibliothèque du quartier commencé. Raconte avec vivacité.","Voir ce que cela change à la maison."],["Ce que le travail donnait","Identifie : être utile, être attendu. Cherche où retrouver l’un et l’autre.","Liste d’envies anciennes."]]},{age:27,metier:"Libraire",intensite:2,rue:"5, rue des Cinq-Diamants",medecin:"Dr Louis Garnier",proche:["Ana Vasquez, sa mère","01 99 00 72 32"],motif:"Doute permanent sur sa valeur, difficulté à recevoir un compliment.",objectifs:[["Accueillir un compliment","Répondre merci, sans corriger.","atteint",[1,2,4,4]],["Montrer mon travail d’écriture","Faire lire un texte à une personne choisie.","en_cours",[1,1,2]]],notes:[["Le carnet","A apporté une page. N’a pas voulu la lire, a accepté de la décrire.","Ne pas insister."],["La voix critique","Lui donne un ton et un âge. La distance fait rire, puis réfléchir.","Repérer quand elle parle."]]},{age:36,metier:"Chef de rang",intensite:2,rue:"33, rue du Château-des-Rentiers",medecin:"Dre Inès Morin",proche:["Sam Morel, son frère","01 99 00 72 45"],motif:"Conflit répété avec un responsable, emportements regrettés ensuite.",objectifs:[["Sortir avant d’exploser","Repérer le signal et prendre trois minutes.","en_cours",[2,3,3,4]]],notes:[["Un soir de tension","A quitté la salle au bon moment. Honte moindre. Reste la conversation à froid.","Préparer l’entretien."],["Le signal","Chaleur dans la nuque, débit accéléré. Deux sorties possibles choisies.","Essayer au service du samedi."]]},{age:40,metier:"Pharmacienne et architecte",intensite:3,rue:"7, rue Wurtz",medecin:"Dr Paul Aubert",proche:["Nora Perrin, sœur de Chloé","01 99 00 72 58"],motif:"Couple : conversations qui tournent à la dispute depuis les travaux et la naissance du second enfant.",objectifs:[["Parler sans s’interrompre","Deux minutes chacun, une fois par semaine.","en_cours",[1,2,2,3]],["Retrouver un temps à deux","Une soirée par quinzaine.","en_cours",[1,1,2]]],notes:[["La règle des deux minutes","Tenue une fois à la maison. Rémi reformule mieux, Chloé se sent entendue. Argent encore évité.","Conserver la règle."],["La charge à la maison","Chacun liste ce que l’autre ne voit pas. Moment d’émotion partagée.","Répartition à essayer quinze jours."]]},{age:14,metier:"Collégien, en troisième",intensite:3,rue:"18, rue Dunois",medecin:"Dre Anne Sorel",proche:["Leïla Haddad, sa mère","01 99 00 72 61"],motif:"Baisse des résultats et maux de ventre les jours de cours. Venu avec l’accord de ses deux parents.",objectifs:[["Retourner au collège sans mal au ventre","Trois jours sur quatre.","en_cours",[1,2,3]],["Parler à un adulte du collège","Choisir qui, et quand.","atteint",[1,3,5]]],notes:[["L’infirmière du collège","A osé lui parler. Décrit un groupe qui se moque au réfectoire. Accord de Yanis pour en informer les parents.","Entretien avec les parents, vérifier la réponse du collège."],["Se sentir en sécurité","Dessine le plan du collège, zones calmes et zones évitées.","Revoir dans quinze jours."]]},{age:39,metier:"Directrice de crèche",intensite:2,rue:"24, rue de la Butte-aux-Cailles",medecin:"Dr Louis Garnier",proche:["Eric Lenoir, son mari","01 99 00 72 74"],motif:"Tout porter, partout. Migraines de fin de semaine.",objectifs:[["Déléguer une chose par semaine","Et ne pas la reprendre.","en_cours",[1,2,3,3]]],notes:[["Déléguer","Planning confié à son adjointe. A résisté à l’envie de corriger.","Choisir la tâche suivante."],["Les migraines","Lien repéré avec les vendredis surchargés. Suivi médical confirmé.","Alléger le vendredi."]]},{age:48,metier:"Chauffeur de bus",intensite:2,rue:"62, avenue d’Ivry",medecin:"Dre Inès Morin",proche:["Élise Prieur, sa fille","01 99 00 72 87"],motif:"Insomnie liée aux horaires décalés.",objectifs:[["Un rituel stable malgré les services","Le même quart d’heure avant de dormir.","en_cours",[2,2,3]]],notes:[["Horaires du matin","Lever à 4 h trois jours. Sieste courte essayée, utile.","Voir avec le médecin du travail."],["Le rituel","Choisit douche, lecture, lumière basse.","Journal du sommeil."]]},{age:26,metier:"Aide à domicile",intensite:2,rue:"15, rue Gérard",medecin:"Dr Paul Aubert",proche:["Lucie Sauvage, sa sœur","01 99 00 73 00"],motif:"Ne conduit plus depuis un accident sans gravité ; son travail l’exigera bientôt.",objectifs:[["Conduire jusqu’au premier domicile","Accompagnée, puis seule.","en_cours",[1,2,3,3]]],notes:[["Parking puis rue calme","Vingt minutes au volant avec sa sœur. Tremblements au démarrage seulement.","Un rond-point la semaine prochaine."]]},{age:30,metier:"Commercial",intensite:1,rue:"4, rue Richemont",medecin:"Dre Anne Sorel",proche:["Paul Fabre, son père","01 99 00 73 13"],motif:"Appréhension à l’oral. Suivi mis en pause pendant un déplacement professionnel.",objectifs:[["Présenter sans lire mes notes","Dix minutes devant l’équipe.","en_pause",[2,3]]],notes:[["Avant la pause","Bonne progression sur les présentations courtes. Reprise envisagée au retour.","Reprendre contact au printemps."]]},{age:43,metier:"Traductrice",intensite:3,rue:"29, rue de la Glacière",medecin:"Dr Louis Garnier",proche:["Camille Chevalier, sa cousine","01 99 00 73 26"],motif:"Séparation en cours, garde alternée à organiser.",objectifs:[["Tenir des échanges factuels avec l’autre parent","Par écrit, sur les enfants seulement.","en_cours",[1,2,3]],["Ne pas rester seule les semaines sans les enfants","Un rendez-vous amical prévu à l’avance.","en_cours",[2,2]]],notes:[["Première semaine sans eux","Silence de l’appartement très dur. A appelé une amie. Pas d’idées noires, question posée.","Préparer la prochaine semaine."],["Les messages du soir","Règle choisie : ne pas répondre après 21 h.","Faire le point."]]},{age:37,metier:"Ingénieur",intensite:2,rue:"10, rue Barrault",medecin:"Dre Inès Morin",proche:["Leïla Selmi, sa compagne","01 99 00 73 39"],motif:"Concilier un poste à responsabilités et deux jeunes enfants.",objectifs:[["Être présent au dîner trois soirs","Ordinateur fermé.","en_cours",[1,2,3,4]]],notes:[["Les soirs tenus","Trois dîners sur cinq. Réunion du jeudi à renégocier.","En parler à son directeur."]]},{age:52,metier:"Comptable",intensite:3,rue:"21, rue du Dessous-des-Berges",medecin:"Dr Paul Aubert",proche:["Marion Lemoine, sa fille","01 99 00 73 52"],motif:"Perte d’envie depuis plusieurs mois. Suivi mené en lien avec son médecin traitant et une psychiatre.",objectifs:[["Une sortie par jour","Même courte.","en_cours",[1,1,2,2,3]]],notes:[["Un peu plus de prise","Sorties quatre jours sur sept. Suivi psychiatrique en place, rendez-vous honoré. Sécurité abordée, pas d’idées noires cette semaine.","Courrier de liaison avec son accord."],["Activation douce","Choisit trois activités très simples.","Cocher ensemble."]]},{age:35,metier:"Grutier",intensite:2,rue:"9, rue Watt",medecin:"Dre Anne Sorel",proche:["Nadège Rousseau, sa compagne","01 99 00 73 65"],motif:"Colères brèves mais fortes à la maison, qu’il regrette et veut comprendre.",objectifs:[["Prendre du recul avant de répondre","Sortir cinq minutes et le dire.","en_cours",[2,3,3]]],notes:[["Un samedi difficile","A prévenu avant de sortir : progrès. Fatigue repérée comme facteur.","Protéger le sommeil du vendredi."]]},{age:76,metier:"Retraitée, ancienne institutrice",intensite:2,rue:"17, rue de la Santé",medecin:"Dr Louis Garnier",proche:["Anne Dubreuil, sa fille","01 99 00 73 78"],motif:"Solitude depuis le veuvage, peur de sortir en hiver.",objectifs:[["Rejoindre un groupe du quartier","La chorale ou l’atelier mémoire.","atteint",[1,2,4,5]]],notes:[["La chorale","Deux répétitions. Une voisine passe la prendre.","Espacer les séances si cela tient."]]}],fs=[["Sarah","Colin",28,"Kinésithérapeute",-56,-40,1,660,"Anxiété à la prise de poste.","Objectifs atteints. Fin décidée ensemble après une séance de bilan."],["Olivier","Bertin",50,"Artisan boulanger",-54,-34,1,900,"Épuisement et sommeil.","Rythme réaménagé, apprenti recruté. Peut reprendre contact."],["Mélanie","Roussel",33,"Chargée de communication",-50,-28,2,660,"Rupture amoureuse.","Se sent prête à continuer seule."],["David","Nguyen",42,"Consultant",-44,-22,2,900,"Surcharge au travail.","Changement d’entreprise. Déménagement à Lyon, orienté sur place."],["Pauline","Girard",24,"Interne",-40,-18,3,840,"Gardes et angoisse.","Stage terminé, stratégies en place."],["Romain","Sagnier",39,"Cadre de santé",-36,-12,5,750,"Conflit d’équipe.","Médiation aboutie."],["Hélène","Vidal",61,"Gérante de commerce",-30,-10,6,540,"Transmission du commerce.","Décision prise et annoncée à la famille."],["Kevin","Da Silva",19,"Apprenti",-26,-8,6,660,"Examens et confiance.","Diplôme obtenu, arrêt à sa demande."]],Lr={p1:[["Exercices",[[34,600,"cabinet","Bonjour Camille, voici la fiche dont nous avons parlé : quatre temps à l’inspiration, six à l’expiration, cinq minutes le soir.",!0,["ressource","souffle"]],[34,1140,"patient","Merci, je vais essayer dès ce soir.",!0],[20,1265,"patient","J’ai tenu cinq soirs sur sept. Le plus dur est de penser à le faire avant de prendre le téléphone.",!0],[19,545,"cabinet","Cinq soirs, c’est beaucoup. Posez la fiche sur votre oreiller, on verra si cela suffit.",!0]]],["Organisation",[[3,1105,"patient","Bonjour, est-ce que la séance de la semaine prochaine peut se faire à distance ? Je serai chez mes parents.",!1]]],["Facturation",[[12,720,"patient","Ma mutuelle demande une attestation de paiement pour l’année. Puis-je l’obtenir ?",!0],[11,505,"cabinet","Oui, elle est disponible dans « Factures et documents », et se met à jour à chaque règlement.",!0]]],["Entre deux séances",[[8,1310,"patient","J’ai dit non à la réunion de 19 h. J’ai eu le ventre noué toute la soirée, mais je l’ai fait.",!0],[7,530,"cabinet","Bravo pour ce pas. Gardez en tête ce qui s’est passé ensuite, nous en parlerons.",!0,["ressource","non"]]]]],p2:[["Fin du suivi",[[9,700,"cabinet","Bonjour Hugo, voici le brouillon de votre bilan. Lisez-le à votre rythme, nous le complèterons ensemble.",!0,["document","bilan"]],[8,1180,"patient","Merci. Je me reconnais, surtout la partie sur la réunion trimestrielle.",!0]]],["Organisation",[[30,560,"patient","Toutes les trois semaines me convient très bien.",!0]]]],p9:[["Bienvenue",[[20,600,"cabinet","Bonjour Nadia, votre espace est ouvert. Le cadre de nos séances est à lire et signer quand vous le souhaitez.",!0,["document","cadre"]],[18,1290,"patient","Merci. Je lis ça pendant la sieste, si sieste il y a.",!0],[6,540,"cabinet","Voici aussi la lecture dont nous avons parlé. Rien d’obligatoire.",!1,["ressource","parent"]]]],["Organisation",[[4,815,"patient","Serait-il possible de venir avec ma fille si je n’ai pas de garde ?",!0],[3,560,"cabinet","Bien sûr. Sinon nous pouvons aussi faire la séance à distance.",!0]]]],p5:[["Facturation",[[5,720,"patient","Je règle en trois fois comme convenu, le premier virement est parti.",!0],[5,800,"cabinet","Bien reçu, merci Sofia.",!0]]]],p8:[["Entre deux séances",[[1,1210,"patient","J’ai fait deux stations seul ! Je voulais vous le dire.",!1]]]],p13:[["Organisation",[[4,660,"patient","Nous serons un peu justes mardi, pouvons-nous commencer à 18 h 15 ?",!0],[4,720,"cabinet","La séance commence à 18 h comme prévu ; nous ajusterons ensemble si besoin.",!0]]]],p14:[["Avec les parents",[[6,1125,"patient","C’est la maman de Yanis. Le collège nous a reçus hier, la CPE a été à l’écoute.",!0],[5,540,"cabinet","Merci pour ce retour. Nous en reparlerons avec Yanis, qui reste maître de ce qu’il souhaite partager.",!0]]]],p4:[["Organisation",[[15,600,"patient","Pourrions-nous prévoir une séance la semaine de l’anniversaire ?",!0],[14,505,"cabinet","Oui, je la garde pour vous.",!0]]]],p19:[["Entre deux séances",[[2,1345,"patient","Soirée compliquée après un message de mon ex. Pas d’urgence, mais j’aimerais en parler en premier la prochaine fois.",!1]]]],p21:[["Facturation",[[21,540,"patient","Je ne comprends pas la facture du jour où j’étais souffrant, pouvons-nous en discuter ?",!0],[20,800,"cabinet","Nous en parlons à la prochaine séance, la facture est en attente jusque-là.",!0]]]]},Ir={p1:[["Nous avons relié les réveils de 4 h à la réunion du lundi. La respiration 4-6 reste votre appui du soir.","Noter l’heure des réveils pendant deux semaines."],["Nous avons rejoué la demande de 19 h et trouvé une phrase courte pour refuser.","L’essayer une fois, dans une situation peu risquée."],["Vous avez distingué ce qui vous revient de ce que vous portez par habitude.","Choisir un sujet à aborder avec votre responsable."],["Vous avez nommé deux ressources mises de côté : la marche et les amis.","Réinscrire une marche dans la semaine."]],p2:[["Vous avez dressé la liste de vos signaux d’alerte et de ce qui vous aide.","La relire avant la séance de bilan."],["La réunion trimestrielle s’est bien passée, et vous avez pu vous en attribuer le mérite.","Noter un retour positif par semaine."],["Nous avons examiné la pensée « ils voient que je ne sais pas ».","Chercher les faits pour et contre."]],p9:[["Vous avez pu dire la fatigue et la joie ensemble, sans avoir à choisir.","Une demande précise à votre entourage cette semaine."],["Nous avons posé le cadre : une séance tous les quinze jours pour commencer.","Lire et signer le cadre dans votre espace."]]},Mr={p1:["Nuit courte, réunion tendue.","Marche le midi, ça aide.","Appel tardif du bureau.","Bonne soirée avec des amis.","Fatiguée mais calme.","J’ai dit non à une réunion.","Appréhension pour la semaine.","Respiration avant de dormir.","Dimanche au parc.","Trop de messages après 20 h."],p2:["Réunion bien passée.","Journée tranquille.","Un retour positif de ma responsable.","Un peu de doute ce matin.","Course au bord de la Seine."],p9:["Deux réveils, mais une belle promenade.","Je me suis sentie seule cet après-midi.","Ma mère est passée, j’ai dormi.","Nuit hachée."]}});var un,qe,$s,cn,Mt,Qe,Jt,Xe,Ar,Rr,Dr,Je=ae(()=>{un=[{id:"respiration",nom:"Respirer en cadence",duree:"3 à 5 min",quand:"Avant une réunion, au coucher",texte:"Suivez la forme : elle se gonfle à l’inspiration et se repose à l’expiration."},{id:"ancrage",nom:"Revenir ici, cinq sens",duree:"4 min",quand:"Quand les pensées s’emballent",texte:"Nommez ce que vous voyez, touchez, entendez, sentez et goûtez. Un sens à la fois."},{id:"soir",nom:"Poser la journée",duree:"8 min",quand:"Au lit, lumière éteinte",texte:"Un passage lent du corps, des pieds au front, pour quitter la journée."},{id:"tri",nom:"Ce qui dépend de moi",duree:"5 min",quand:"Quand tout semble urgent",texte:"Rangez vos préoccupations : ce sur quoi vous pouvez agir, ce que vous pouvez laisser."},{id:"detente",nom:"Serrer puis relâcher",duree:"6 min",quand:"Tension dans les épaules ou la mâchoire",texte:"Contractez un groupe de muscles quelques secondes, puis relâchez et sentez la différence."}],qe=e=>un.find(t=>t.id===e),$s=[{id:"calme",nom:"Apaisante",detail:"Inspirer 4, expirer 6",temps:[["Inspirez",4],["Expirez",6]]},{id:"coherence",nom:"Cohérence",detail:"Inspirer 5, expirer 5",temps:[["Inspirez",5],["Expirez",5]]},{id:"carree",nom:"Carrée",detail:"4 temps égaux avec deux pauses",temps:[["Inspirez",4],["Gardez",4],["Expirez",4],["Attendez",4]]}],cn=["Travail","Famille","Couple","Amis","Activité physique","Dehors","Écrans le soir","Santé","Études"],Mt=[{id:"souffle",titre:"La respiration 4-6, mode d’emploi",genre:"Fiche pratique",lecture:"3 min",texte:["Allonger l’expiration envoie au corps un signal de repos. Il ne s’agit pas de respirer fort, mais lentement.","Asseyez-vous les deux pieds au sol. Inspirez par le nez en comptant quatre, puis soufflez comme à travers une paille en comptant six.","Cinq minutes suffisent. Si la tête tourne, reprenez votre souffle ordinaire et recommencez plus doucement.","L’exercice marche mieux s’il a déjà été répété au calme : entraînez-vous avant d’en avoir besoin."]},{id:"sommeil",titre:"Préparer le terrain du sommeil",genre:"Fiche pratique",lecture:"4 min",texte:["Le sommeil ne se commande pas, il se laisse venir. On peut en revanche préparer le terrain.","Gardez la même heure de lever, même après une mauvaise nuit : c’est elle qui règle l’horloge.","Une heure avant de dormir, baissez les lumières et posez les messages du travail.","Si vous tournez depuis vingt minutes, levez-vous, faites une chose calme dans une autre pièce, puis revenez."]},{id:"non",titre:"Dire non sans se justifier longtemps",genre:"Lecture",lecture:"5 min",texte:["Refuser une demande n’est pas refuser la personne. Une phrase courte suffit souvent.","Trois temps : reconnaître la demande, donner votre réponse, proposer éventuellement autre chose.","« Je vois que c’est urgent. Je ne pourrai pas ce soir. Je peux regarder demain matin. »","La gêne qui suit est normale. Elle diminue avec la répétition, pas avec de meilleures excuses."]},{id:"vague",titre:"Laisser passer la vague",genre:"Fiche pratique",lecture:"3 min",texte:["Une montée d’angoisse a un début, un sommet et une fin, même quand elle semble interminable.","Plutôt que de lutter, décrivez ce qui se passe : « mon cœur bat vite, mes mains sont chaudes ».","Appuyez les pieds au sol, regardez un point fixe, soufflez longuement. Attendez que le sommet passe.","Ensuite seulement, demandez-vous ce qui l’a déclenchée. Notez-le pour la prochaine séance."]},{id:"deuil",titre:"Les jours qui reviennent",genre:"Lecture",lecture:"4 min",texte:["Anniversaires, fêtes, lieux : certaines dates ravivent la peine, parfois plus qu’on ne l’attendait.","Prévoir ces jours aide : avec qui les passer, ce que vous voulez faire ou ne pas faire.","Un geste choisi, une marche, une photo, un plat, peut donner une place à ce qui manque.","Il n’y a pas de calendrier juste pour aller mieux."]},{id:"couple",titre:"Parler chacun son tour",genre:"Exercice à deux",lecture:"3 min",texte:["Choisissez un moment sans écran, et un seul sujet.","L’un parle deux minutes de ce qu’il vit, sans reproche. L’autre reformule, sans répondre sur le fond.","On échange les rôles. La discussion des solutions vient un autre jour.","Si le ton monte, chacun peut demander une pause de dix minutes, et s’engage à revenir."]},{id:"transports",titre:"Reprendre les transports, par étapes",genre:"Fiche pratique",lecture:"4 min",texte:["On avance par marches assez petites pour être franchies : une station, puis deux, à une heure calme.","Restez jusqu’à sentir l’inquiétude redescendre un peu, sans chercher à la faire disparaître.","Notez ce que vous craigniez et ce qui s’est passé. L’écart se réduit avec le temps.","Un recul n’efface rien : reprenez à la marche précédente."]},{id:"parent",titre:"Les premiers mois, et vous",genre:"Lecture",lecture:"4 min",texte:["On peut aimer son enfant et regretter sa vie d’avant certains jours. Les deux tiennent ensemble.","Demandez une aide précise : « peux-tu prendre le biberon de 6 h samedi ? » plutôt que « aide-moi ».","Gardez un moment à vous, même court, et inscrivez-le comme un rendez-vous.","Si la tristesse s’installe ou si des idées noires apparaissent, parlez-en sans attendre à un médecin, ou appelez le 3114."]}],Qe=e=>Mt.find(t=>t.id===e),Jt=[{id:"c1",nom:"Dre Hélène Marceau",role:"Psychiatre",adresse:"22, rue des Lices, 75013 Paris",tel:"01 99 00 61 04",pour:"Avis médical, traitement, situations aiguës"},{id:"c2",nom:"Centre médico-psychologique Glacière",role:"CMP de secteur",adresse:"5, rue du Moulin, 75013 Paris",tel:"01 99 00 61 17",pour:"Suivi pluridisciplinaire sans avance de frais"},{id:"c3",nom:"Romain Adler",role:"Neuropsychologue",adresse:"3, allée des Frênes, 75014 Paris",tel:"01 99 00 62 38",pour:"Bilan attentionnel et cognitif"},{id:"c4",nom:"Consultation La Passerelle",role:"Addictologie",adresse:"41, boulevard Arago, 75013 Paris",tel:"01 99 00 63 52",pour:"Consommations, jeu, écrans"},{id:"c5",nom:"Sarah Ouali",role:"Thérapeute familiale",adresse:"9, rue Corvisart, 75013 Paris",tel:"01 99 00 64 20",pour:"Familles recomposées, conflits parents et enfants"},{id:"c6",nom:"Maison des adolescents du 13e",role:"Accueil jeunes et parents",adresse:"14, rue Nationale, 75013 Paris",tel:"01 99 00 65 71",pour:"11 à 21 ans, sans rendez-vous certains après-midi"}],Xe=e=>Jt.find(t=>t.id===e),Ar=[["Ce que je note est-il lu ?","Seulement ce que vous partagez. Le reste du journal reste dans votre espace et n’apparaît pas au cabinet."],["Puis-je arrêter quand je veux ?","Oui. Une dernière séance est conseillée pour faire le point, mais rien ne vous y oblige."],["La séance est-elle remboursée ?","Certaines mutuelles remboursent quelques séances par an. Vos attestations de paiement sont dans « Factures et documents »."],["Que se passe-t-il en cas de retard ?","La séance se termine à l’heure prévue, pour respecter la personne suivante."],["Comment se passe la visio ?","Installez-vous au calme, avec un casque si possible. La salle s’ouvre dix minutes avant."]],Rr=[["15","SAMU","Détresse physique ou psychique immédiate"],["112","Urgences européennes","Depuis n’importe quel téléphone"],["3114","Prévention du suicide","Jour et nuit, gratuit, pour vous ou un proche"],["114","Urgences par SMS","Si vous ne pouvez pas parler ou entendre"],["119","Enfance en danger","Jour et nuit"],["3919","Violences faites aux femmes","Écoute et orientation"]],Dr=[{id:"mo1",titre:"Confirmer une séance",texte:"Bonjour {prenom}, je confirme notre prochaine séance. À bientôt."},{id:"mo2",titre:"Proposer un autre créneau",texte:"Bonjour {prenom}, je dois décaler notre séance. Pouvez-vous choisir un autre créneau depuis votre espace ?"},{id:"mo3",titre:"Rappel de facture",texte:"Bonjour {prenom}, une facture reste en attente dans votre espace. Si vous l’avez déjà réglée, ne tenez pas compte de ce message."},{id:"mo4",titre:"Entre deux séances",texte:"Merci pour votre message, {prenom}. Nous en parlerons à notre prochain rendez-vous. Si la situation presse, appelez le 3114 ou le 15."}]});function _s(){var sn;let e=R(),t=Vt(e),s=zi(4217),n=Pi.map(C=>({...C})),a=C=>n.find(E=>E.id===C),r=(C,E)=>`${+e.slice(0,4)-C-1}-${String(1+E*5%12).padStart(2,"0")}-${String(3+E*7%25).padStart(2,"0")}`,o=bs.map(([C,E,V,B,Q,x],k)=>{let w=ms[k];return{id:`p${k+1}`,prenom:C,nom:E,motif:V,motifLong:w.motif,email:hs(C.split(" ")[0],E),tel:Et(k+3),naissance:r(w.age,k),profession:w.metier,adresse:`${w.rue}, 75013 Paris`,medecin:w.medecin,proche:{nom:w.proche[0],tel:w.proche[1]},intensite:w.intensite,prefs:{jours:B,moment:Q,mode:x},statut:k===17?"pause":"actif",conf:{partage:!1,rappel:k%3===0?"email":"sms",son:!0}}}),l={v:gs,semeLe:e,reglages:{praticienne:qi,adresse:"8, passage des Tanneurs, 75013 Paris",tel:"01 99 00 42 17",email:"bonjour@amarelle.example",adeli:"ADELI de démonstration 75 93 0000 0",delaiAnnulation:48,pause:10,horaires:{1:[[540,780],[840,1170]],2:[[540,780],[840,1170]],3:[[540,780],[840,1170]],4:[[540,780],[840,1170]],5:[[540,780],[840,1020]],6:[[540,750]]},fermetures:[]},services:n,patients:o,rdv:[],blocs:[],demandes:[],attente:[],notes:[],syntheses:[],preparations:[],humeurs:[],pratiques:[],assignations:[],partages:[],objectifs:[],factures:[],messages:[],documents:[],taches:[],questions:[],formations:[],modeles:Dr.map(C=>({...C})),archive:[],compteurs:{id:1e5,facture:0},session:{patientId:"p1",demandeId:null}},d=+e.slice(0,4),c=[d-2,d-1,d,d+1].flatMap(jr);for(let C of[d-1,d,d+1])for(let E=3;E<=22;E++)c.push(`${C}-08-${String(E).padStart(2,"0")}`);l.reglages.fermetures=[...new Set(c)].filter(C=>C>=A(e,-420)&&C<=A(e,420)).sort();let u=new Set(l.reglages.fermetures),$=0,p=(C,E,V,B,Q,x)=>{u.has(C)||l.blocs.push({id:`b${++$}`,date:C,t:E,dur:V,type:B,titre:Q,lieu:x})};for(let C=wn;C<=vs;C++){let E=A(t,C*7);Math.abs(C)%4===1&&p(A(E,3),960,90,"supervision","Supervision avec Claude Renaud","12, rue Broca"),Math.abs(C)%4===3&&p(A(E,0),750,90,"intervision","Intervision entre pairs","Au cabinet"),p(A(E,2),780,45,"ecriture","Notes et courriers","Au cabinet"),(C===-30||C===-9||C===6)&&p(A(E,4),900,120,"formation",C===6?"Formation : accompagner le deuil":C===-9?"Formation : thérapies d’acceptation":"Journée d’étude sur l’adolescence","À distance")}let v=new Map,y=C=>v.get(C)||(v.set(C,[]),v.get(C)),m=(C,E,V)=>!je({reglages:l.reglages,rdv:y(C),blocs:l.blocs,demandes:[]},C,E,V),b=new Set,f=0,h=(C,E,V,B,Q)=>{let x=a(B);if(!m(E,V,x.duree))return!1;let k={id:`r${++f}`,patientId:C,date:E,t:V,dur:x.duree,serviceId:B,mode:Q,statut:"prevu"};return l.rdv.push(k),y(E).push(k),!0},L=0;for(let C=wn;C<=vs;C++){for(let[E,V,B,Q,x,k,w=wn,ie=vs]of Ti){if(C<w||C>ie)continue;let oe=Math.abs(C)%2===0;if(k==="A"&&!oe||k==="B"&&oe||k===3&&Math.abs(C+1)%3!==0)continue;let P=A(t,C*7+V-1);if(L++,L*7%23===0||C>5&&L*5%9<3)continue;let W=o[E],Ie=w>wn&&!b.has(W.id)&&Q==="suivi"&&m(P,B,60);h(W.id,P,B,Ie?"premier":Q,x)&&b.add(W.id)}fs.forEach(([,,,,E,V,B,Q],x)=>{C<E||C>V||(C+x)%2||h(`p${bs.length+x+1}`,A(t,C*7+B-1),Q,"suivi",x%3===1?"distance":"cabinet")})}l.rdv.sort((C,E)=>C.date.localeCompare(E.date)||C.t-E.t),fs.forEach(([C,E,V,B,,,,,Q,x],k)=>{var ie;let w=`p${bs.length+k+1}`;o.push({id:w,prenom:C,nom:E,motif:Q,motifLong:Q,email:hs(C,E),tel:Et(60+k),naissance:r(V,40+k),profession:B,adresse:`${3+k*4}, rue de Patay, 75013 Paris`,medecin:"Dr Paul Aubert",proche:null,intensite:1,prefs:{jours:[2],moment:"apres-midi",mode:"cabinet"},statut:"termine",bilan:x,conf:{partage:!1,rappel:"email",son:!0},finLe:(ie=l.rdv.filter(oe=>oe.patientId===w).at(-1))==null?void 0:ie.date})});for(let C of o)C.depuis=((sn=l.rdv.find(E=>E.patientId===C.id))==null?void 0:sn.date)||e;let j=l.rdv.filter(be);j.forEach((C,E)=>{E>=j.length-2&&C.date>=A(e,-3)||(C.statut=E%37===11?"absent":E%29===5?"annule_tardif":E%31===8?"annule":"honore")});for(let C of j){if(!["honore","absent","annule_tardif"].includes(C.statut))continue;let E=++l.compteurs.facture,V=Math.round((new Date(e)-new Date(C.date))/864e5),Q=!(o.find(x=>x.id===C.patientId).statut==="termine")&&(V<6?E%3!==0:V>18&&V<75&&E%53===7||V<16&&E%9===4);l.factures.push({id:`f${E}`,num:`AM-${C.date.slice(0,4)}-${String(E).padStart(4,"0")}`,patientId:C.patientId,rdvId:C.id,date:C.date,montant:a(C.serviceId).prix,motif:C.statut==="honore"?a(C.serviceId).nom:C.statut==="absent"?`${a(C.serviceId).nom} (absence)`:`${a(C.serviceId).nom} (annulation tardive)`,statut:Q?"a_regler":"reglee",regleLe:Q?null:[A(C.date,E%4),e].sort()[0],moyen:Q?null:["Carte","Virement","Espèces","Carte"][E%4],paiements:[]})}let O=l.factures.filter(C=>C.patientId==="p5").slice(-3);O.length===3&&(O.forEach((C,E)=>Object.assign(C,{statut:E?"a_regler":"reglee",regleLe:E?null:[A(C.date,2),e].sort()[0],moyen:E?null:"Virement",echeancier:!0})),O[1].paiements=[{date:[A(O[1].date,3),e].sort()[0],montant:3e3,moyen:"Virement"}]);let g=l.factures.filter(C=>C.patientId==="p22"&&C.date<A(e,-18)).at(-1);g&&Object.assign(g,{statut:"a_regler",regleLe:null,moyen:null,litige:"La personne dit avoir prévenu la veille, souffrante. À trancher ensemble."});let I=(C,E,V)=>{for(let B=C;B<C+40;B++){let Q=A(e,B);if(m(Q,E,V))return Q}return A(e,C)},z=(C,E,V,B,Q,x,k,w,ie,oe={})=>{let P=a(Q).duree,W=w==="nouvelle"?I(5+l.demandes.length%3,k,P):A(e,E+9);l.demandes.push({id:C,creeLe:A(e,E),prenom:V,nom:B,email:hs(V,B),tel:Et(30+l.demandes.length),serviceId:Q,mode:x,date:W,t:k,dur:P,statut:w,message:ie,...oe})},Y=C=>({patientId:C.id,date:C.depuis,email:C.email,tel:C.tel});z("q1",-1,"Julie","Castan","premier","distance",930,"nouvelle","Je traverse une période compliquée depuis mon déménagement et j’aimerais en parler."),z("q2",-2,"Maxime","Reynaud","couple","cabinet",1110,"nouvelle","Nous nous disputons beaucoup depuis le printemps. Ma compagne est d’accord pour venir, plutôt en soirée."),z("q3",0,"Sandrine","Picard","premier","cabinet",660,"nouvelle","Mon fils de 9 ans dort mal et je ne sais pas si c’est vous qu’il faut voir."),z("q4",-9,"Arthur","Lebon","premier","cabinet",900,"orientee","Je bois de plus en plus le soir et je voudrais comprendre pourquoi.",{confrereId:"c4",reponduLe:A(e,-8),reponse:"Bonjour Arthur, une consultation spécialisée vous accompagnera mieux dans un premier temps. Je reste disponible ensuite si vous le souhaitez."}),z("q5",-26,"Noémie","Blanc","ado","cabinet",990,"orientee","Ma fille de 13 ans refuse d’aller en cours depuis deux semaines.",{confrereId:"c6",reponduLe:A(e,-25),reponse:"La maison des adolescents peut vous recevoir dès cette semaine, parents compris."}),z("q6",-48,"Gilles","Maury","premier","cabinet",540,"orientee","Je n’arrive plus à me lever, depuis plusieurs mois.",{confrereId:"c1",reponduLe:A(e,-48),reponse:"Au vu de ce que vous décrivez, un avis médical rapide est important. Voici les coordonnées d’une psychiatre ; en cas d’urgence, appelez le 15."}),z("q7",-14,"Lina","Schmitt","premier","distance",1140,"refusee","Je cherche une séance le dimanche soir, uniquement.",{reponduLe:A(e,-13),reponse:"Je ne consulte pas le dimanche. Je vous souhaite de trouver rapidement."}),z("q8",-19,"Clara","Dumont","premier","cabinet",1080,"attente","J’aimerais commencer un suivi, plutôt après 18 h.",{reponduLe:A(e,-18)}),z("q9",-34,"Yohan","Cros","premier","distance",840,"retiree","Finalement, je commence avec quelqu’un près de chez moi.",{reponduLe:A(e,-33)}),z("q10",-35,"Nadia","Ferrand","premier","distance",540,"acceptee","Mon bébé a trois mois. Je me sens perdue et je voudrais en parler à quelqu’un.",{...Y(o[8]),reponduLe:A(e,-34)}),z("q11",-95,"Manon","Chevalier","premier","distance",600,"acceptee","Nous nous séparons. J’ai besoin d’un endroit pour réfléchir.",{...Y(o[18]),reponduLe:A(e,-93)}),z("q12",-112,"Inès","Delaunay","premier","distance",870,"acceptee","J’ai des partiels en janvier et j’ai peur de tout oublier.",{...Y(o[2]),reponduLe:A(e,-111)}),z("q13",-152,"Julien","Caron","premier","distance",1080,"acceptee","Je n’arrive pas à couper le soir.",{...Y(o[5]),reponduLe:A(e,-148)}),z("q14",-135,"Yanis","Haddad","ado","cabinet",960,"acceptee","Message de la maman : mon fils a mal au ventre chaque matin d’école.",{...Y(o[13]),reponduLe:A(e,-133)}),l.attente=[{id:"w1",prenom:"Clara",nom:"Dumont",email:"clara.dumont@courrier.example",tel:Et(37),serviceId:"premier",prefs:{jours:[2,4],moment:"soir",mode:"cabinet"},depuis:A(e,-19),note:"Disponible à partir de 18 h."},{id:"w2",prenom:"Victor",nom:"Saunier",email:"victor.saunier@courrier.example",tel:Et(52),serviceId:"premier",prefs:{jours:[3,5],moment:"matin",mode:"distance"},depuis:A(e,-11),note:"Travaille en horaires décalés."},{id:"w3",prenom:"Aïcha",nom:"Morel-Diop",email:"aicha.morel-diop@courrier.example",tel:Et(53),serviceId:"couple",prefs:{jours:[6,5],moment:"apres-midi",mode:"cabinet"},depuis:A(e,-6),note:"Pour deux personnes."},{id:"w4",prenom:"Bastien",nom:"Rey",email:"bastien.rey@courrier.example",tel:Et(54),serviceId:"premier",prefs:{jours:[1],moment:"apres-midi",mode:"cabinet"},depuis:A(e,-2),note:"A connu le cabinet par son médecin."}];let q=C=>l.rdv.filter(E=>E.patientId===C&&E.statut==="honore").reverse(),H=0,S=C=>`${C}${++H}`;ms.forEach((C,E)=>{let V=`p${E+1}`,B=q(V),Q=E%4===3?1:0;C.notes.forEach(([w,ie,oe],P)=>{let W=B[P+Q];W&&l.notes.push({id:S("n"),patientId:V,rdvId:W.id,date:W.date,theme:w,observe:ie,suite:oe})});let x=o[E].depuis,k=Math.max(1,Math.round((new Date(e)-new Date(x))/864e5));C.objectifs.forEach(([w,ie,oe,P],W)=>{let Ie=A(x,Math.min(k,7+W*3)),at=Math.max(0,k-7-W*3);l.objectifs.push({id:S("o"),patientId:V,titre:w,detail:ie,statut:oe,pose:Ie,evals:P.map((Ae,Ct)=>({date:A(Ie,Math.round((at-2)*((Ct+1)/P.length))),v:Ae})).map(Ae=>({...Ae,date:Ae.date<Ie?Ie:Ae.date}))})})});for(let[C,E]of Object.entries(Ir)){let V=q(C);E.forEach(([B,Q],x)=>{V[x]&&l.syntheses.push({id:S("s"),patientId:C,rdvId:V[x].id,date:V[x].date,texte:B,aFaire:Q})})}for(let[C,E]of Object.entries(Lr))for(let[V,B]of E)for(let[Q,x,k,w,ie,oe]of B)l.messages.push({id:S("m"),patientId:C,sujet:V,date:A(e,-Q),t:x,de:k,texte:w,lu:ie,pj:oe?{type:oe[0],id:oe[1]}:null});l.messages.sort((C,E)=>C.date.localeCompare(E.date)||C.t-E.t);let N=(C,E,V,B,Q)=>{let x=Mr[C]||[""];for(let k=V;k>=1;k-=E){let w=s()<.45,ie=s()<.3,oe=s()<.3,P=s()<.25,W=(V-k)/V,Ie=Math.max(1,Math.min(5,Math.round(B+W*1.1+(ie?.9:0)+(P?.5:0)-(w?.7:0)+(s()-.5)*1.6))),at=Math.round(Math.max(4,Math.min(9,5.6+W+(Ie-3)*.5-(oe?.7:0)+(s()-.5)))*2)/2,Ae=[w&&"Travail",ie&&"Activité physique",oe&&"Écrans le soir",P&&"Dehors",s()<.2&&cn[1+Math.floor(s()*3)]].filter(Boolean),Ct=s()<.45?x[Math.floor(s()*x.length)]:"";l.humeurs.push({id:S("h"),patientId:C,date:A(e,-k),valeur:Ie,sommeil:at,contextes:Ae,texte:Ct,partage:Q(k)})}},ee={humeur:!1,mot:!1,contexte:!1};N("p1",2,72,2.4,C=>C%6<2?{humeur:!0,mot:C%4<2,contexte:!0}:C%6<4?{humeur:!0,mot:!1,contexte:!1}:ee),N("p2",5,110,2.8,()=>({humeur:!0,mot:!0,contexte:!0})),N("p9",3,19,2.4,C=>C>8?ee:{humeur:!0,mot:!0,contexte:!1}),N("p5",4,24,2.6,()=>({humeur:!0,mot:!0,contexte:!0})),N("p8",4,14,2.5,()=>({humeur:!0,mot:!0,contexte:!0})),N("p19",3,16,2,()=>({humeur:!0,mot:!1,contexte:!1}));let ne=(C,E,V,B,Q,x,k=!0)=>l.pratiques.push({id:S("x"),patientId:C,exo:E,date:A(e,-V),dur:B,avant:Q,apres:x,partage:k});[[33,"respiration",2,3],[31,"respiration",3,3],[29,"soir",2,4],[26,"respiration",2,4],[22,"soir",3,4],[20,"respiration",3,4],[17,"tri",2,3],[14,"respiration",3,4],[11,"soir",2,3],[9,"respiration",3,5],[6,"respiration",2,4],[4,"soir",3,4],[2,"respiration",3,4],[1,"ancrage",2,4]].forEach(([C,E,V,B],Q)=>ne("p1",E,C,E==="soir"?8:E==="tri"?5:4,V,B,Q%4!==2)),[[60,"tri",2,3],[45,"detente",3,4],[31,"tri",3,4],[17,"respiration",3,4],[5,"detente",4,5]].forEach(([C,E,V,B])=>ne("p2",E,C,5,V,B)),ne("p9","ancrage",5,4,2,3);let ye=(C,E,V,B)=>l.assignations.push({id:S("a"),patientId:C,exo:E,consigne:V,frequence:B});ye("p1","respiration","Au coucher, avant de prendre le téléphone.","Chaque soir"),ye("p1","soir","Les soirs où la journée reste dans la tête.","Deux fois par semaine"),ye("p1","tri","La veille de la réunion du lundi.","Une fois par semaine"),ye("p2","tri","Quand le doute revient.","Au besoin"),ye("p2","detente","Avant une réunion importante.","Au besoin"),ye("p9","ancrage","Pendant une sieste de votre fille, ou juste après.","Quand vous pouvez"),ye("p9","respiration","Trois minutes suffisent.","Quand vous pouvez"),ye("p8","ancrage","Dans le métro, dès la première sensation.","À chaque trajet"),ye("p3","respiration","Avant de commencer à réviser.","Chaque jour");let Te=(C,E,V,B)=>l.partages.push({id:S("g"),patientId:C,ressourceId:E,date:A(e,-V),lu:B});Te("p1","souffle",34,!0),Te("p1","sommeil",27,!1),Te("p1","non",7,!1),Te("p2","non",120,!0),Te("p2","vague",90,!0),Te("p9","parent",6,!1),Te("p9","souffle",6,!0),Te("p8","transports",40,!0),Te("p8","vague",55,!0),Te("p4","deuil",18,!0),Te("p13","couple",25,!0);let ke=C=>l.rdv.find(E=>E.patientId===C&&E.statut==="prevu"&&!be(E)),et=(C,E,V)=>{let B=ke(C);B&&l.preparations.push({id:S("e"),patientId:C,rdvId:B.id,date:e,sujets:E,texte:V,partage:!0})};et("p1",["Le travail","Le sommeil"],"La réunion de lundi approche. J’aimerais reparler de la façon de dire non sans tout expliquer."),et("p8",["Un progrès à raconter"],"Trois stations seul. Je veux préparer le trajet complet."),et("p19",["Un événement récent"],"Le message de samedi, et comment répondre sans me laisser emporter."),et("p7",["La famille"],"Noël chez mes parents. Je redoute la question de l’aide à mon père."),et("p14",["Le collège"],"Depuis que la CPE est au courant.");let Ge=(C,E,V,B={})=>l.documents.push({id:S("d"),type:C,patientId:E,date:A(e,-V),partage:!0,...B});for(let C of o.filter(E=>E.statut!=="termine")){let E=Math.round((new Date(e)-new Date(C.depuis))/864e5);Ge("cadre",C.id,Math.max(0,E),{signeLe:C.id==="p9"?null:C.depuis})}Ge("accord_parental","p14",126,{signeLe:o[13].depuis}),Ge("attestation_suivi","p1",40),Ge("bilan","p2",9,{texte:"Le suivi a porté sur la confiance au travail après un changement de poste. La prise de parole en réunion est redevenue possible et la comparaison avec l’ancien poste pèse beaucoup moins. En cas de retour du doute, relire la liste de signaux établie ensemble et reprendre contact sans attendre."}),Ge("orientation","p21",62,{confrereId:"c1",partage:!1,texte:"Je vous adresse, avec son accord, Mme Lemoine que je reçois depuis un an pour une perte d’élan et d’envie installée. Un avis sur la conduite à tenir et le suivi de son traitement m’aiderait à ajuster l’accompagnement."});for(let C of l.demandes.filter(E=>E.statut==="orientee"))Ge("orientation",null,Math.round((new Date(e)-new Date(C.reponduLe))/864e5),{partage:!1,demandeId:C.id,confrereId:C.confrereId,destinataire:`${C.prenom} ${C.nom}`,texte:`Je vous oriente ${C.prenom} ${C.nom}, qui m’a contactée avec la demande suivante : « ${C.message} » Je reste disponible pour échanger à son sujet, avec son accord.`});l.taches=[{id:"t1",texte:"Envoyer le courrier de liaison à la Dre Marceau",echeance:A(e,-1),patientId:"p21",faite:!1},{id:"t2",texte:"Appeler la maison des adolescents au sujet de l’atelier de janvier",echeance:e,patientId:null,faite:!1},{id:"t3",texte:"Terminer le bilan de fin de suivi",echeance:A(e,6),patientId:"p2",faite:!1},{id:"t4",texte:"Renouveler l’assurance professionnelle",echeance:A(e,20),patientId:null,faite:!1},{id:"t5",texte:"Commander des feuilles pour le carnet de trajets",echeance:A(e,-5),patientId:"p8",faite:!0}],l.questions=[{id:"u1",initiales:"A. L.",date:A(e,-3),texte:"Où placer la limite entre mon accompagnement et le relais psychiatrique, à présent que le traitement est en place ?",traite:!1},{id:"u2",initiales:"M. T.",date:A(e,-12),texte:"L’anniversaire du décès approche : proposer une séance ce jour-là, ou respecter son envie de le vivre sans moi ?",traite:!1},{id:"u3",initiales:"C. et R. P.",date:A(e,-40),texte:"Alliance inégale dans le couple : comment ne pas devenir l’arbitre ?",traite:!0,retour:"Nommer le risque avec eux. Alterner qui ouvre la séance."},{id:"u4",initiales:"Y. H.",date:A(e,-70),texte:"Que partager avec les parents quand le jeune demande le secret sur un fait scolaire ?",traite:!0,retour:"Distinguer secret et sécurité ; prévenir Yanis de ce qui ne peut pas rester entre nous."}],l.formations=[{id:"m1",date:A(t,-206),titre:"Journée d’étude sur l’adolescence",organisme:"Association Passages",heures:7},{id:"m2",date:A(t,-59),titre:"Thérapies d’acceptation et d’engagement",organisme:"Institut Cardinal",heures:14},{id:"m3",date:A(t,46),titre:"Accompagner le deuil",organisme:"Institut Cardinal",heures:7}];let wt=a("suivi").prix;for(let C=11;C>=0;C--){let E=new Date(d,+e.slice(5,7)-1-C,1,12),V=`${E.getFullYear()}-${String(E.getMonth()+1).padStart(2,"0")}`,B=l.rdv.filter(x=>x.date.startsWith(V)&&x.statut==="honore").length,Q=Math.max(12,Math.round(B*(.74+s()*.3)));l.archive.push({mois:`${E.getFullYear()-1}${V.slice(4)}`,seances:Q,absences:Math.round(Q*(.05+s()*.05)),encaisse:Q*wt-Math.round(s()*4)*wt,nouveaux:Math.round(s()*2)+1})}return l}var gs,qi,wn,vs,Et,hs,Pi,bs,Ti,zi,kr=ae(()=>{pe();Er();Je();gs=7,qi="Noémie Vasseur",wn=-56,vs=12,Et=e=>`01 99 00 ${String(10+e*7%89).padStart(2,"0")} ${String(e*13%100).padStart(2,"0")}`,hs=(e,t)=>`${e}.${t}@courrier.example`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\s']/g,""),Pi=[{id:"premier",nom:"Première rencontre",duree:60,prix:7e3,texte:"Faire connaissance, poser ce qui vous amène et voir si le cadre vous convient."},{id:"suivi",nom:"Séance individuelle",duree:50,prix:6500,texte:"Anxiété, épuisement, deuil, confiance, transitions de vie."},{id:"couple",nom:"Séance de couple",duree:75,prix:9500,texte:"Renouer le dialogue, traverser une crise, décider ensemble."},{id:"ado",nom:"Adolescent, 12 à 17 ans",duree:50,prix:6e3,texte:"Avec l’accord des parents. La parole du jeune reste confidentielle."}],bs=[["Camille","Roux","Stress au travail et sommeil difficile.",[2,4],"soir","cabinet"],["Hugo","Lemaire","Reprendre confiance après un changement de poste.",[1],"matin","cabinet"],["Inès","Delaunay","Anxiété avant les examens.",[3],"apres-midi","distance"],["Marc","Teissier","Deuil d’un proche.",[1,5],"matin","cabinet"],["Sofia","Benali","Épuisement, envie de retrouver de l’élan.",[2],"apres-midi","distance"],["Julien","Caron","Ruminations le soir.",[4],"soir","distance"],["Léa","Marchetti","Relations familiales.",[3,4],"matin","cabinet"],["Thomas","Aubry","Panique dans les transports.",[1],"apres-midi","cabinet"],["Nadia","Ferrand","Devenir mère et s’y retrouver.",[5],"matin","distance"],["Paul","Girardin","Retraite, changement de rythme.",[2],"matin","cabinet"],["Élodie","Vasquez","Estime de soi.",[3],"soir","cabinet"],["Antoine","Morel","Conflits au travail.",[4],"matin","distance"],["Chloé et Rémi","Perrin","Communication dans le couple.",[2],"soir","cabinet"],["Yanis","Haddad","Scolarité et relations au collège.",[3],"apres-midi","cabinet"],["Margaux","Lenoir","Trouver un équilibre entre tout.",[1,4],"soir","cabinet"],["Simon","Prieur","Insomnie.",[5],"apres-midi","distance"],["Amélie","Sauvage","Peur de conduire.",[6],"matin","cabinet"],["Lucas","Fabre","Prendre la parole sans appréhension.",[1],"apres-midi","cabinet"],["Manon","Chevalier","Séparation.",[2],"matin","distance"],["Karim","Selmi","Concilier travail et vie de famille.",[3],"matin","cabinet"],["Audrey","Lemoine","Fatigue et perte d’envie.",[4],"apres-midi","cabinet"],["Florian","Rousseau","Colère difficile à contenir.",[4],"matin","cabinet"],["Jeanne","Dubreuil","Solitude depuis le veuvage.",[5],"matin","cabinet"]],Ti=[[0,2,1020,"suivi","cabinet",1,-44],[1,1,540,"suivi","cabinet",1,-48,-13],[1,1,540,"suivi","cabinet",3,-12],[2,3,870,"suivi","distance",1,-14],[3,1,600,"suivi","cabinet",1,-46],[3,5,630,"suivi","cabinet","B",-46],[4,2,840,"suivi","distance",1,-38],[5,4,1080,"suivi","distance",1,-20],[6,3,570,"suivi","cabinet",1],[6,4,600,"suivi","cabinet","B"],[7,1,840,"suivi","cabinet",1,-28],[8,5,540,"suivi","distance",1,-4],[9,2,540,"suivi","cabinet","A",-34],[9,4,660,"suivi","cabinet","B",-34],[10,3,1050,"suivi","cabinet","B",-30],[11,4,540,"suivi","distance",1,-36],[12,2,1080,"couple","cabinet","A",-40],[13,3,960,"ado","cabinet",1,-18],[14,1,1080,"suivi","cabinet","A",-24],[14,4,840,"suivi","cabinet","B",-24],[15,5,840,"suivi","distance","A",-22],[16,6,600,"suivi","cabinet","A",-16],[17,1,960,"suivi","cabinet",1,-32,-7],[18,2,600,"suivi","distance",1,-12],[19,3,660,"suivi","cabinet",1,-26],[20,4,660,"suivi","cabinet","A",-52],[20,4,900,"suivi","cabinet","B",-52],[21,4,600,"suivi","cabinet","A",-15],[21,3,1110,"suivi","cabinet","B",-15],[22,5,690,"suivi","cabinet",1,-42]],zi=e=>()=>(e=e*16807%2147483647)/2147483647});function wi(){try{let e=JSON.parse(localStorage.getItem(ys));if(e&&e.v===gs&&e.semeLe>=A(R(),-3))return e}catch{}return _s()}function At(){let[,e]=_(0);return te(()=>{let t=()=>e(s=>s+1);return xs.add(t),t(),()=>xs.delete(t)},[]),st}function se(e){let t=JSON.stringify(st),s=JSON.parse(t),n=e(s);return st=s,Fn(),On(),{res:n,annuler:()=>{st=JSON.parse(t),Fn(),On()}}}function Nn(){st=_s(),Fn(),On()}function $t(e,t,s,n,a="Organisation",r=null){e.messages.push({id:xe(e,"m"),patientId:t,sujet:a,date:R(),t:ut(),de:s,texte:n,lu:!1,pj:r})}function Pr(e,t){let s=["honore","absent","annule_tardif"].includes(t.statut),n=e.factures.find(a=>a.rdvId===t.id&&a.statut!=="annulee");if(s&&!n){let a=re(e,t.serviceId);qr(e,t.patientId,{rdvId:t.id,montant:a.prix,motif:t.statut==="honore"?a.nom:t.statut==="absent"?`${a.nom} (absence)`:`${a.nom} (annulation tardive)`})}else!s&&n&&n.statut==="a_regler"&&(n.statut="annulee")}function dn({patientId:e,date:t,t:s,serviceId:n,mode:a,dur:r}){return se(o=>{let l=re(o,n),d=r||l.duree,c=je(o,t,s,d);if(c)throw new Error(c);let u=xe(o,"r");return o.rdv.push({id:u,patientId:e,date:t,t:s,dur:d,serviceId:n,mode:a,statut:"prevu"}),u})}function pn(e,t,s,{prevenir:n=!0}={}){return se(a=>{let r=a.rdv.find(l=>l.id===e),o=je(a,t,s,r.dur,{saufRdv:e});if(o)throw new Error(o);r.date=t,r.t=s,n&&on(t,s)>new Date&&$t(a,r.patientId,"cabinet",`Votre rendez-vous est déplacé au ${G(t)} à ${T(s)}.`)})}function mn(e,t){return se(s=>{let n=s.rdv.find(a=>a.id===e);Object.assign(n,t),t.statut&&Pr(s,n)})}function Tr(e){return se(t=>{let s=t.rdv.find(n=>n.id===e);return s.statut=Lt(s.date,s.t)>=t.reglages.delaiAnnulation?"annule":"annule_tardif",Pr(t,s),$t(t,s.patientId,"patient",`J’annule la séance du ${G(s.date)} à ${T(s.t)}.`),s.statut})}function zr(e,t,s){return se(n=>{let a=n.rdv.find(l=>l.id===e);if(Lt(a.date,a.t)<n.reglages.delaiAnnulation)throw new Error("Le délai pour déplacer cette séance est dépassé.");let r=je(n,t,s,a.dur,{saufRdv:e});if(r)throw new Error(r);let o=`${G(a.date)} à ${T(a.t)}`;a.date=t,a.t=s,$t(n,a.patientId,"patient",`J’ai déplacé ma séance du ${o} au ${G(t)} à ${T(s)}.`)})}function wr(e,t){return dn({...t,patientId:e})}function Fr(e){return se(t=>{let s=re(t,e.serviceId),n=je(t,e.date,e.t,s.duree);if(n)throw new Error(n);let a=xe(t,"q");return t.demandes.push({...e,id:a,dur:s.duree,creeLe:R(),statut:"nouvelle"}),t.session.demandeId=a,t.session.patientId=null,a})}function Or(e,{date:t,t:s,mot:n}={}){return se(a=>{let r=a.demandes.find(u=>u.id===e),o=t??r.date,l=s??r.t,d=je(a,o,l,r.dur,{saufDemande:e});if(d)throw new Error(d);let c=a.patients.find(u=>u.email.toLowerCase()===r.email.toLowerCase());return c||(c={...Cs(),id:xe(a,"p"),prenom:r.prenom,nom:r.nom,email:r.email,tel:r.tel,motif:r.message,motifLong:r.message,prefs:{jours:[new Date(o+"T12:00").getDay()],moment:l<720?"matin":l<1020?"apres-midi":"soir",mode:r.mode},statut:"actif",depuis:R()},a.patients.push(c),a.documents.push({id:xe(a,"d"),type:"cadre",patientId:c.id,date:R(),partage:!0,signeLe:null})),r.reponduLe=R(),a.rdv.push({id:xe(a,"r"),patientId:c.id,date:o,t:l,dur:r.dur,serviceId:r.serviceId,mode:r.mode,statut:"prevu"}),r.statut="acceptee",r.patientId=c.id,r.date=o,r.t=l,$t(a,c.id,"cabinet",n||`Bonjour ${r.prenom}, c’est confirmé : ${G(o)} à ${T(l)}, ${r.mode==="distance"?"à distance (le lien de visio apparaîtra ici avant la séance)":`au ${a.reglages.adresse}`}. À bientôt.`),a.session.demandeId===e&&(a.session.patientId=c.id),c.id})}function Vn(e,t,s,n){return se(a=>{let r=a.demandes.find(o=>o.id===e);r.statut=t,r.reponse=s,r.reponduLe=R(),r.confrereId=n,t==="attente"&&a.attente.push({id:xe(a,"w"),prenom:r.prenom,nom:r.nom,email:r.email,tel:r.tel,serviceId:r.serviceId,prefs:{jours:[new Date(r.date+"T12:00").getDay()],moment:r.t<720?"matin":r.t<1020?"apres-midi":"soir",mode:r.mode},depuis:R(),note:r.message})})}function Un(e){return se(t=>{t.attente.push({...e,id:xe(t,"w"),depuis:R()})})}function Nr(e){return se(t=>{t.attente=t.attente.filter(s=>s.id!==e)})}function Jn(e,t,s){return se(n=>{let a=n.attente.find(d=>d.id===e),r=re(n,a.serviceId),o=je(n,t,s,r.duree);if(o)throw new Error(o);let l=n.patients.find(d=>d.email.toLowerCase()===a.email.toLowerCase());return l||(l={...Cs(),id:xe(n,"p"),prenom:a.prenom,nom:a.nom,email:a.email,tel:a.tel,motif:a.note,motifLong:a.note,prefs:a.prefs,statut:"actif",depuis:R()},n.patients.push(l),n.documents.push({id:xe(n,"d"),type:"cadre",patientId:l.id,date:R(),partage:!0,signeLe:null})),n.rdv.push({id:xe(n,"r"),patientId:l.id,date:t,t:s,dur:r.duree,serviceId:a.serviceId,mode:a.prefs.mode,statut:"prevu"}),n.attente=n.attente.filter(d=>d.id!==e),$t(n,l.id,"cabinet",`Bonjour ${a.prenom}, une place s’est libérée : ${G(t)} à ${T(s)}. Elle vous est réservée.`),l.id})}function fn(e,t){return se(s=>{if(e)return Object.assign(Z(s,e),t),e;let n={...Cs(),id:xe(s,"p"),statut:"actif",depuis:R(),motif:"",prefs:{jours:[],moment:"matin",mode:"cabinet"},...t};return s.patients.push(n),n.id})}function Vr(e){return se(t=>{t.patients=t.patients.filter(s=>s.id!==e);for(let s of["rdv","notes","humeurs","factures","messages","syntheses","preparations","pratiques","assignations","partages","objectifs","documents","taches"])t[s]=t[s].filter(n=>n.patientId!==e)})}function Hr(e,t,s,n){return se(a=>{var l;let r=a.syntheses.find(d=>d.rdvId===t),o=((l=a.rdv.find(d=>d.id===t))==null?void 0:l.date)||R();r?Object.assign(r,{texte:s,aFaire:n}):s&&a.syntheses.push({id:xe(a,"s"),patientId:e,rdvId:t,date:o,texte:s,aFaire:n}),r&&!s&&(a.syntheses=a.syntheses.filter(d=>d!==r))})}function Hn(e,t,s){let n=a=>a.patientId===e&&a.de===t&&!a.lu&&(!s||a.sujet===s);st.messages.some(n)&&se(a=>a.messages.forEach(r=>{n(r)&&(r.lu=!0)}))}function Wr(e,t,s){return se(n=>{n.preparations=n.preparations.filter(a=>a.rdvId!==t),n.preparations.push({id:xe(n,"e"),patientId:e,rdvId:t,date:R(),...s})})}function Qr(e,t){return se(s=>{let n=s.objectifs.find(a=>a.id===e);n.evals=[...n.evals.filter(a=>a.date!==R()),{date:R(),v:t}]})}function Wn(e,t,s,n){return se(a=>{a.objectifs.push({id:xe(a,"o"),patientId:e,titre:t,detail:s,statut:n?"propose":"en_cours",pose:R(),evals:[]}),n&&$t(a,e,"patient",`Je propose un objectif : « ${t} ».`,"Objectifs")})}function js(e,t,s,n){return se(a=>{a.assignations=a.assignations.filter(r=>!(r.patientId===e&&r.exo===t)),s!=null&&a.assignations.push({id:xe(a,"a"),patientId:e,exo:t,consigne:s,frequence:n})})}function Kr(e,t){return se(s=>{s.partages.some(n=>n.patientId===e&&n.ressourceId===t)||s.partages.push({id:xe(s,"g"),patientId:e,ressourceId:t,date:R(),lu:!1})})}function Ss(e){st.partages.find(t=>t.id===e&&!t.lu)&&He("partages",e,{lu:!0})}function Ht(e,t,s){return se(n=>{let a=n.factures.find(l=>l.id===e),r=ue(a),o=Math.min(r,s||r);o<r?a.paiements=[...a.paiements||[],{date:R(),montant:o,moyen:t}]:Object.assign(a,{statut:"reglee",moyen:t,regleLe:R(),litige:null})})}function aa(e){return se(t=>{for(let s of e){let n=t.factures.find(a=>a.id===s);!n||n.statut!=="a_regler"||n.litige||(n.relanceLe=R(),$t(t,n.patientId,"cabinet",`La facture ${n.num} reste en attente dans votre espace. Si vous l’avez déjà réglée, ne tenez pas compte de ce message.`,"Facturation"))}})}function ma(e){return se(t=>{let s=je(t,e.date,e.t,e.dur);if(s&&s!=="En dehors des heures d’ouverture.")throw new Error(s);t.blocs.push({id:xe(t,"b"),...e})})}function va(e,t){return se(s=>{let n=s.rdv.filter(a=>a.patientId===e&&a.statut==="prevu"&&on(a.date,a.t)>new Date);for(let a of n)a.statut="annule";Object.assign(Z(s,e),{statut:"termine",bilan:t,finLe:R()})})}function Ms(e,t){let s=Z(e,t);if(!s)return null;let n=r=>e[r].filter(o=>o.patientId===t),a=r=>r.sort((o,l)=>l.date.localeCompare(o.date));return{moi:{id:s.id,prenom:s.prenom,nom:s.nom,email:s.email,tel:s.tel,adresse:s.adresse,proche:s.proche,naissance:s.naissance,prefs:s.prefs,conf:s.conf,statut:s.statut,depuis:s.depuis,finLe:s.finLe,nomComplet:J(s)},seances:n("rdv").sort((r,o)=>r.date.localeCompare(o.date)||r.t-o.t),factures:n("factures").filter(r=>r.statut!=="annulee").map(({litige:r,...o})=>({...o,discutee:!!r})).sort((r,o)=>o.num.localeCompare(r.num)),messages:n("messages"),humeurs:a(n("humeurs")),syntheses:a(n("syntheses")),preparations:n("preparations"),pratiques:a(n("pratiques")),assignations:n("assignations"),partages:a(n("partages")),objectifs:n("objectifs"),documents:a(n("documents").filter(r=>r.partage))}}var ys,st,xs,Fn,On,xe,re,Z,qr,Cs,vt,He,rt,Ur,Jr,ht,Br,Bn,Gr,Yr,Gn,Xr,Zr,ea,bt,Yn,ta,na,sa,ra,ia,oa,la,ua,ca,da,pa,fa,Ls,$a,Qn,Rt,Is,Bt,Xn,ve=ae(()=>{ce();kr();pe();ys="venio-demo-15-psychologue";st=wi(),xs=new Set,Fn=()=>{try{localStorage.setItem(ys,JSON.stringify(st))}catch{}},On=()=>xs.forEach(e=>e());Fn();window.addEventListener("storage",e=>{if(!(e.key!==ys||!e.newValue))try{st=JSON.parse(e.newValue),On()}catch{}});xe=(e,t)=>`${t}${++e.compteurs.id}`,re=(e,t)=>e.services.find(s=>s.id===t),Z=(e,t)=>e.patients.find(s=>s.id===t);qr=(e,t,s)=>{e.compteurs.facture++;let n=xe(e,"f");return e.factures.push({id:n,num:`AM-${R().slice(0,4)}-${String(e.compteurs.facture).padStart(4,"0")}`,patientId:t,rdvId:null,date:R(),statut:"a_regler",regleLe:null,moyen:null,paiements:[],...s}),n};Cs=()=>({motifLong:"",naissance:null,profession:"",adresse:"",medecin:"",proche:null,intensite:2,conf:{partage:!1,rappel:"sms",son:!0}}),vt=(e,t,s)=>se(n=>{let a=xe(n,t);return n[e].push({id:a,...s}),a}),He=(e,t,s)=>se(n=>{Object.assign(n[e].find(a=>a.id===t),s)}),rt=(e,t)=>se(s=>{s[e]=s[e].filter(n=>n.id!==t)}),Ur=(e,t,s,n)=>n?He("notes",n,s):vt("notes","n",{patientId:e,rdvId:t,date:R(),...s}),Jr=e=>rt("notes",e);ht=(e,t,s,n,a)=>se(r=>$t(r,e,t,s,n,a));Br=(e,t)=>vt("humeurs","h",{patientId:e,date:R(),...t}),Bn=(e,t)=>He("humeurs",e,{partage:t}),Gr=e=>rt("humeurs",e);Yr=(e,t)=>vt("pratiques","x",{patientId:e,date:R(),...t}),Gn=(e,t)=>He("pratiques",e,{partage:t});Xr=(e,t)=>He("objectifs",e,t),Zr=e=>rt("objectifs",e);ea=e=>rt("partages",e);bt=(e,t,s={})=>vt("documents","d",{type:e,patientId:t,date:R(),partage:!1,...s}),Yn=(e,t)=>He("documents",e,t),ta=e=>rt("documents",e),na=e=>He("documents",e,{signeLe:R()});sa=(e,t)=>He("factures",e,t),ra=({patientId:e,motif:t,montant:s})=>se(n=>qr(n,e,{motif:t,montant:s}));ia=(e,t,s)=>vt("taches","t",{texte:e,echeance:t,patientId:s||null,faite:!1}),oa=(e,t)=>He("taches",e,t),la=e=>rt("taches",e),ua=(e,t)=>vt("questions","u",{initiales:e,texte:t,date:R(),traite:!1}),ca=(e,t)=>He("questions",e,t),da=e=>vt("formations","m",e),pa=e=>rt("formations",e);fa=e=>rt("blocs",e),Ls=(e,t)=>e?He("modeles",e,t):vt("modeles","mo",t),$a=e=>rt("modeles",e);Qn=e=>se(t=>{Object.assign(Z(t,e),{statut:"actif",finLe:null})}),Rt=e=>se(t=>Object.assign(t.reglages,e)),Is=(e,t)=>se(s=>Object.assign(re(s,e),t)),Bt=e=>{se(t=>{t.session=e})},Xn=e=>{var t;return(t=e.partage)!=null&&t.humeur?{id:e.id,patientId:e.patientId,date:e.date,valeur:e.valeur,sommeil:e.sommeil,texte:e.partage.mot?e.texte:"",contextes:e.partage.contexte?e.contextes:[]}:null}});function M(e,t){Zn==null||Zn({texte:e,annuler:t,id:Math.random()})}function ha(){let[e,t]=_(null);return Zn=t,te(()=>{let s=a=>(a.split("#")[1]||"").split("/")[1]||"",n=a=>{s(a.oldURL)!==s(a.newURL)&&t(null)};return addEventListener("hashchange",n),()=>removeEventListener("hashchange",n)},[]),te(()=>{if(!e)return;let s=setTimeout(()=>t(null),e.annuler?8e3:4500);return()=>clearTimeout(s)},[e==null?void 0:e.id]),i`<div class="avis-zone" role="status" aria-live="polite">
    ${e&&i`<div class="avis" key=${e.id}>
      <span>${e.texte}</span>
      ${e.annuler&&i`<button type="button" onClick=${()=>{e.annuler(),t({texte:"Modification annulée.",id:Math.random()})}}>Annuler</button>`}
    </div>`}
  </div>`}function me({titre:e,fermer:t,children:s,large:n}){let a=tt(null);return te(()=>{let r=a.current,o=document.activeElement;return r.open||r.showModal(),()=>{r.open&&r.close(),o!=null&&o.isConnected&&o.focus()}},[]),i`<dialog ref=${a} class=${n?"fenetre fenetre--large":"fenetre"} aria-label=${e}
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
  <//>`}function D({libelle:e,erreur:t,aide:s,children:n}){return i`<div class=${t?"champ champ--erreur":"champ"}>
    <label><span class="champ__nom">${e}</span>${n}</label>
    ${s&&i`<span class="champ__aide">${s}</span>`}
    ${t&&i`<span class="champ__erreur" role="alert">${t}</span>`}
  </div>`}function gt({valeur:e,changer:t}){let s=e.jours||[];return i`<fieldset class="prefs">
    <legend>Jours qui conviennent</legend>
    <div class="puces">
      ${Object.entries(ze).map(([n,a])=>i`<button type="button" class="puce" aria-pressed=${s.includes(+n)}
        onClick=${()=>t({...e,jours:s.includes(+n)?s.filter(r=>r!==+n):[...s,+n]})}>${a}</button>`)}
    </div>
    <div class="duo">
      <${D} libelle="Moment préféré">
        <select value=${e.moment} onChange=${n=>t({...e,moment:n.target.value})}>
          ${Object.entries(dt).map(([n,a])=>i`<option value=${n}>${a}</option>`)}
        </select>
      <//>
      <${D} libelle="Lieu préféré">
        <select value=${e.mode} onChange=${n=>t({...e,mode:n.target.value})}>
          <option value="cabinet">Au cabinet</option>
          <option value="distance">À distance</option>
        </select>
      <//>
    </div>
  </fieldset>`}function Gt({compact:e}){return i`<aside class=${e?"urgences urgences--compact":"urgences"} aria-label="Numéros d’urgence">
    <p><strong>La messagerie ne sert pas aux urgences.</strong> Les réponses arrivent sous deux jours ouvrés.</p>
    <ul>
      <li><a href="tel:15"><b>15</b> SAMU</a></li>
      <li><a href="tel:112"><b>112</b> Urgences</a></li>
      <li><a href="tel:3114"><b>3114</b> Prévention du suicide, jour et nuit</a></li>
    </ul>
  </aside>`}function _t({face:e,dans:t}){let[s,n]=_(!1);return i`<div class=${t?"faces faces--page":"faces"} role="group" aria-label="Faces de la démonstration">
    ${[["site","#/","Site"],["client","#/client","Espace patient"],["gestion","#/gestion","Gestion"]].map(([a,r,o])=>i`<a href=${r} aria-current=${e===a?"page":null}>${o}</a>`)}
    <button type="button" class="faces__raz" title="Réinitialiser la démonstration" aria-label="Réinitialiser la démonstration" onClick=${()=>n(!0)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    ${s&&i`<${ge} titre="Réinitialiser la démonstration" texte="Les données reviennent au jeu d’exemple. Vos essais seront effacés." action="Réinitialiser" danger oui=${()=>{Nn(),M("Démonstration réinitialisée.")}} fermer=${()=>n(!1)} />`}
  </div>`}var Me,Zn,Dt,$e=ae(()=>{ce();ve();pe();Me=e=>{location.hash=e},Zn=null;Dt=e=>{var s,n,a,r;let t={};return(s=e.prenom)!=null&&s.trim()||(t.prenom="Indiquez un prénom."),(n=e.nom)!=null&&n.trim()||(t.nom="Indiquez un nom."),/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(((a=e.email)==null?void 0:a.trim())||"")||(t.email="Adresse e-mail attendue, par exemple prenom@courrier.example."),/^[\d\s.+-]{10,}$/.test(((r=e.tel)==null?void 0:r.trim())||"")||(t.tel="Numéro à 10 chiffres."),t}});function kt({valeur:e}){return i`<span class="perles" role="img" aria-label=${`Humeur ${Wt(e).toLowerCase()}, ${e} sur 5`}>${[1,2,3,4,5].map(t=>i`<i class=${t<=e?"pleine":""}></i>`)}</span>`}function vn({etat:e,dur:t,saufRdv:s,choisir:n,valeur:a}){let r=[];for(let c=0;c<60&&r.length<10;c++){let u=A(R(),c),$=ln(e,u,t,{saufRdv:s});$.length&&r.push({date:u,libres:$})}let[o,l]=_(a==null?void 0:a.date),d=r.find(c=>c.date===o)||r[0];return d?i`<div class="creneaux">
    <${D} libelle="Jour">
      <select value=${d.date} onChange=${c=>{l(c.target.value),n(null)}}>
        ${r.map(c=>i`<option value=${c.date}>${U(G(c.date))}</option>`)}
      </select>
    <//>
    <div class="heures" role="group" aria-label="Horaires libres">
      ${d.libres.map(c=>i`<button type="button" aria-pressed=${(a==null?void 0:a.date)===d.date&&(a==null?void 0:a.t)===c} onClick=${()=>n({date:d.date,t:c})}>${T(c)}</button>`)}
    </div>
  </div>`:i`<p class="vide">Aucun créneau libre pour l’instant.</p>`}function Yt({messages:e,moi:t,ouvrirPj:s}){return e.length?i`<ol class="fil" ref=${n=>n&&(n.scrollTop=n.scrollHeight)}>
    ${e.map(n=>{var a;return i`<li class=${n.de===t?"de-moi":""}>
      <p>${n.texte}</p>
      ${n.pj&&i`<button type="button" class="piece" onClick=${()=>s==null?void 0:s(n.pj)}><${Ui} /> ${n.pj.type==="ressource"?(a=Qe(n.pj.id))==null?void 0:a.titre:Ee[n.pj.id]||"Document"}</button>`}
      <small>${de(n.date)}, ${T(n.t)}${n.de===t?n.lu?" · lu":" · envoyé":""}</small>
    </li>`})}
  </ol>`:i`<p class="vide">Aucun message pour l’instant.</p>`}function Ve({etat:e,doc:t,fermer:s,actions:n}){let a=e.patients.find(u=>u.id===t.patientId),r=a?J(a):t.destinataire||"",o=t.confrereId&&Xe(t.confrereId),l=e.factures.filter(u=>u.patientId===t.patientId&&u.statut!=="annulee").flatMap(u=>[...u.paiements||[],...u.statut==="reglee"?[{date:u.regleLe,montant:u.montant-(u.paiements||[]).reduce(($,p)=>$+p.montant,0),moyen:u.moyen}]:[]].map($=>({...$,num:u.num}))).filter(u=>u.date.startsWith(t.annee||t.date.slice(0,4))).sort((u,$)=>u.date.localeCompare($.date)),d=e.rdv.filter(u=>u.patientId===t.patientId&&u.statut==="honore"),c=Ee[t.type];return i`<${me} titre=${c} fermer=${s} large>
    <article class="doc">
      <${ga} etat=${e} droite=${i`Paris, le ${_e(t.date)}<br />${o?i`<strong>${o.nom}</strong><br />${o.role}<br />${o.adresse}`:r}`} />
      <h3>${c}</h3>
      ${t.type==="cadre"&&i`
        <p>Ce document précise le cadre des séances entre ${r} et ${e.reglages.praticienne}, psychologue.</p>
        <p><strong>Confidentialité.</strong> Ce qui est dit en séance relève du secret professionnel. Il ne peut être levé qu’en cas de danger grave pour la personne ou pour autrui, et dans les cas prévus par la loi.</p>
        <p><strong>Durée et honoraires.</strong> ${e.services.map(u=>`${u.nom} : ${u.duree} min, ${F(u.prix)}`).join(" · ")}.</p>
        <p><strong>Annulation.</strong> Toute séance peut être déplacée ou annulée sans frais jusqu’à ${e.reglages.delaiAnnulation} heures avant. Passé ce délai, elle reste due.</p>
        <p><strong>Vos données.</strong> Les notes de séance sont conservées par la psychologue seule. Le journal de votre espace ne lui est visible que pour ce que vous choisissez de partager. Vous pouvez demander une copie ou l’effacement de vos données.</p>
        <p><strong>Liberté d’arrêt.</strong> Vous pouvez interrompre le suivi à tout moment.</p>
        <p class="doc__signature">${t.signeLe?`Lu et accepté par ${r}, le ${_e(t.signeLe)} (signature simulée).`:"En attente de signature."}</p>`}
      ${t.type==="accord_parental"&&i`
        <p>Nous soussignés, titulaires de l’autorité parentale, autorisons ${a==null?void 0:a.prenom} ${a==null?void 0:a.nom}, ${a!=null&&a.naissance?`${zn(a.naissance)} ans`:"mineur"}, à être reçu par ${e.reglages.praticienne}, psychologue.</p>
        <p>Nous acceptons que le contenu des séances reste confidentiel. La psychologue nous informe si la sécurité de notre enfant est en jeu, après le lui avoir dit.</p>
        <p class="doc__signature">${t.signeLe?`Signé par les deux parents le ${_e(t.signeLe)} (simulé).`:"En attente de signature."}</p>`}
      ${t.type==="attestation_suivi"&&i`
        <p>Je soussignée ${e.reglages.praticienne}, psychologue, atteste recevoir ${r} dans le cadre d’un suivi psychologique depuis le ${_e(a.depuis)}. ${d.length} séances ont eu lieu à ce jour.</p>
        <p>Attestation établie à sa demande, pour faire valoir ce que de droit. Elle ne mentionne aucune information clinique.</p>
        <p class="doc__signature">${e.reglages.praticienne} · ${e.reglages.adeli}</p>`}
      ${t.type==="attestation_paiement"&&i`
        <p>J’atteste avoir reçu de ${r} les règlements suivants au titre de l’année ${t.annee}.</p>
        <table><thead><tr><th>Date</th><th>Facture</th><th>Moyen</th><th>Montant</th></tr></thead>
          <tbody>${l.map(u=>i`<tr><td>${he(u.date)}</td><td>${u.num}</td><td>${u.moyen}</td><td>${F(u.montant)}</td></tr>`)}</tbody>
          <tfoot><tr class="total"><td colspan="3">Total réglé en ${t.annee}</td><td>${F(l.reduce((u,$)=>u+$.montant,0))}</td></tr></tfoot></table>
        <p class="doc__signature">${e.reglages.praticienne} · ${e.reglages.adeli}</p>`}
      ${(t.type==="bilan"||t.type==="orientation")&&i`
        ${t.type==="orientation"&&o&&i`<p>Chère consœur, cher confrère,</p>`}
        ${(t.texte||"").split(`
`).map(u=>i`<p>${u}</p>`)}
        ${t.type==="bilan"&&i`<p>Séances réalisées : ${d.length}, depuis le ${_e(a.depuis)}.</p>`}
        <p class="doc__signature">${e.reglages.praticienne}, psychologue</p>`}
      <p class="doc__mention">Document de démonstration, sans valeur juridique ni médicale.</p>
    </article>
    <div class="actions">${n}<button type="button" class="btn" onClick=${s}>Fermer</button><button type="button" class="btn btn--plein" onClick=${()=>window.print()}>Imprimer ou PDF</button></div>
  <//>`}function Qt({etat:e,f:t,nom:s,fermer:n}){return i`<${me} titre=${`Facture ${t.num}`} fermer=${n} large>
    <article class="doc">
      <${ga} etat=${e} droite=${i`<strong>${t.num}</strong><br />${_e(t.date)}<br />Pour ${s}`} />
      <table><thead><tr><th>Désignation</th><th>Montant</th></tr></thead>
        <tbody><tr><td>${t.motif}, ${he(t.date)}</td><td>${F(t.montant)}</td></tr></tbody>
        <tfoot><tr><td>Total hors taxe</td><td>${F(t.montant)}</td></tr><tr><td>TVA</td><td>${F(0)}</td></tr><tr class="total"><td>Total TTC</td><td>${F(t.montant)}</td></tr>
        ${(t.paiements||[]).map(a=>i`<tr><td>Versement du ${he(a.date)}, ${a.moyen.toLowerCase()}</td><td>${F(a.montant)}</td></tr>`)}
        <tr><td>Déjà réglé</td><td>${F(Fe(t))}</td></tr><tr><td>Reste dû</td><td>${F(ue(t))}</td></tr></tfoot></table>
      <p class="doc__mention">TVA non applicable, article 261-4-1° du code général des impôts. ${t.statut==="reglee"?`Réglée le ${_e(t.regleLe)} (${t.moyen.toLowerCase()}).`:t.statut==="annulee"?"Facture annulée.":"En attente de règlement."}</p>
      <p class="doc__mention">Document de démonstration, sans valeur comptable.</p>
    </article>
    <div class="actions"><button type="button" class="btn" onClick=${n}>Fermer</button><button type="button" class="btn btn--plein" onClick=${()=>window.print()}>Imprimer ou PDF</button></div>
  <//>`}function Xt({id:e,fermer:t}){let s=Qe(e);return i`<${me} titre=${s.titre} fermer=${t} large>
    <p class="note">${s.genre} · ${s.lecture} de lecture</p>
    <div class="lecture">${s.texte.map(n=>i`<p>${n}</p>`)}</div>
    <div class="actions"><button type="button" class="btn" onClick=${t}>Fermer</button></div>
  <//>`}function Zt({entrees:e,jours:t=56,label:s="Humeur et sommeil"}){let[n,a]=_(null),r=A(R(),-t+1),o=e.filter(p=>p.date>=r).slice().sort((p,v)=>p.date.localeCompare(v.date));if(o.length<2)return i`<p class="vide">Encore trop peu d’entrées pour dessiner une tendance.</p>`;let l=640,d=170,c=p=>10+(le(p)-le(r))/864e5/(t-1)*(l-20),u=p=>14+(5-p)*28,$=o.map((p,v)=>`${v?"L":"M"}${c(p.date).toFixed(1)} ${u(p.valeur).toFixed(1)}`).join(" ");return i`<figure class="tendance">
    <svg viewBox=${`0 0 ${l} ${d}`} role="img" aria-label=${s}>
      ${[1,3,5].map(p=>i`<line x1="0" x2=${l} y1=${u(p)} y2=${u(p)} class="tendance__grille" />`)}
      ${o.map(p=>p.sommeil?i`<rect x=${c(p.date)-3} width="6" y=${d-(p.sommeil-3)*9} height=${(p.sommeil-3)*9} rx="3" class="tendance__sommeil" />`:null)}
      <path d=${$} class="tendance__ligne" />
      ${o.map(p=>i`<circle cx=${c(p.date)} cy=${u(p.valeur)} r="4.5" class="tendance__point" onPointerEnter=${()=>a(p)} onClick=${()=>a(p)} />`)}
    </svg>
    <figcaption><span><i class="cle cle--ligne"></i> humeur</span><span><i class="cle cle--sommeil"></i> sommeil</span><span class="tendance__lu">${n?`${U(de(n.date))} : ${Wt(n.valeur).toLowerCase()}${n.sommeil?`, ${String(n.sommeil).replace(".",",")} h de sommeil`:""}`:`${he(r)} à aujourd’hui`}</span></figcaption>
  </figure>`}var Ze,Wt,Ui,Ee,ga,Pe=ae(()=>{ce();pe();$e();Je();Ze=[["Très basse",1],["Basse",2],["Moyenne",3],["Bonne",4],["Très bonne",5]],Wt=e=>Ze[e-1][0];Ui=()=>i`<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M20 11.5l-7.8 7.8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.4 8.4a1.7 1.7 0 0 1-2.4-2.4l7.5-7.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,Ee={cadre:"Cadre des séances",attestation_suivi:"Attestation de suivi",attestation_paiement:"Attestation de paiement",bilan:"Bilan de fin de suivi",orientation:"Courrier d’orientation",accord_parental:"Accord des parents"},ga=({etat:e,droite:t})=>i`<header class="doc__entete">
  <div><strong>Cabinet Amarelle</strong><br />${e.reglages.praticienne}, psychologue<br />${e.reglages.adresse}<br />${e.reglages.email} · ${e.reglages.tel}</div>
  <div>${t}</div>
</header>`});function _a({etat:e,v:t}){let n=t.seances.filter(m=>m.statut==="prevu"&&!be(m))[0],a=t.seances.filter(m=>m.statut==="honore"),r=n&&t.preparations.find(m=>m.rdvId===n.id),o=t.documents.filter(m=>"signeLe"in m&&!m.signeLe),l=t.factures.filter(m=>m.statut==="a_regler"),d=t.partages.filter(m=>!m.lu),c=t.syntheses[0],u=t.messages.filter(m=>m.de==="cabinet").at(-1),$=A(R(),-6),p=t.pratiques.filter(m=>m.date>=$),v=t.objectifs.filter(m=>m.statut==="en_cours"),y=[...o.map(m=>({t:`Signer : ${Ee[m.type].toLowerCase()}`,h:"#/client/factures",a:"Lire et signer"})),n&&!r&&{t:"Préparer la prochaine séance, si vous le souhaitez",h:"#/client/seances",a:"Préparer"},l.length&&{t:`${l.length} facture${l.length>1?"s":""} à régler, ${F(l.reduce((m,b)=>m+ue(b),0))}`,h:"#/client/factures",a:"Voir"},d.length&&{t:`À lire : ${Qe(d[0].ressourceId).titre.toLowerCase()}`,h:"#/client/ressources/"+d[0].ressourceId,a:"Ouvrir"}].filter(Boolean);return i`
    <section class="aube" data-pose="0.62,0.17,0.14,0.1,0.0" data-pose-m="0.45,0.25,0.085,0.06,0.08">
      <div class="aube__texte">
        <h1>Bonjour ${t.moi.prenom}</h1>
        <p class="aube__ou">${t.moi.statut==="pause"?"Votre suivi est en pause. La porte reste ouverte.":a.length<4?`Vous commencez : ${a.length} séance${a.length>1?"s":""} ${a.length>1?"ont":"a"} eu lieu.`:`${a.length} séances ensemble depuis ${new Intl.DateTimeFormat("fr-FR",{month:"long",year:"numeric"}).format(new Date(t.moi.depuis+"T12:00"))}.`}</p>
        ${n?i`<div class="aube__seance">
          <p>Prochaine séance <strong>${U(G(n.date))} à ${T(n.t)}</strong><br />${re(e,n.serviceId).nom}, ${fe(n.dur)}, ${Ce[n.mode].toLowerCase()}</p>
          <div class="actions actions--gauche"><a class="btn btn--plein" href="#/client/seances">Préparer ou déplacer</a><a class="btn" href="#/client/exercices/respiration">Respirer une minute</a></div>
        </div>`:i`<div class="aube__seance"><p>Aucune séance prévue pour l’instant.</p><div class="actions actions--gauche"><a class="btn btn--plein" href="#/client/seances">Réserver</a></div></div>`}
      </div>
    </section>

    <div class="accueil-suite">
      <section class="feuille">
        <h2>Ce qui vous attend</h2>
        ${y.length?i`<ul class="liste">${y.map(m=>i`<li><span>${m.t}</span><a class="btn btn--petit" href=${m.h}>${m.a}</a></li>`)}</ul>`:i`<p class="vide">Rien pour le moment. Prenez le temps.</p>`}
        <h3>Vos exercices de la semaine</h3>
        ${t.assignations.length?i`<ul class="liste">${t.assignations.map(m=>{let b=p.filter(f=>f.exo===m.exo).length;return i`<li><span><b>${qe(m.exo).nom}</b><small>${m.consigne} ${b?`Fait ${b} fois cette semaine.`:""}</small></span><a class="btn btn--petit" href=${"#/client/exercices/"+m.exo}>Commencer</a></li>`})}</ul>`:i`<p class="vide">Aucun exercice proposé pour l’instant. <a href="#/client/exercices">La bibliothèque</a> reste ouverte.</p>`}
      </section>
      <section class="feuille feuille--claire">
        <h2>Ce qu’on a retenu</h2>
        ${c?i`<p class="retenu">${c.texte}</p><p><b>À essayer.</b> ${c.aFaire}</p><p class="note">Séance du ${G(c.date)}. Écrit pour vous par ${e.reglages.praticienne}.</p>`:i`<p class="vide">Après vos premières séances, l’essentiel s’écrira ici.</p>`}
        ${u&&i`<h3>Dernier message</h3><a class="dernier" href="#/client/messages"><b>${e.reglages.praticienne}</b><span>${u.texte}</span><small>${de(u.date)}${u.lu?"":" · nouveau"}</small></a>`}
      </section>
      <section class="feuille feuille--large">
        <header class="feuille__tete"><h2>Ces dernières semaines</h2><a class="lien" href="#/client/journal">Noter aujourd’hui</a></header>
        <${Zt} entrees=${t.humeurs} jours=${42} />
      </section>
      <section class="feuille">
        <h2>Vos objectifs</h2>
        ${v.length?i`<ul class="progressions">${v.map(m=>{var f;let b=((f=m.evals.at(-1))==null?void 0:f.v)||0;return i`<li><a href="#/client/objectifs"><span>${m.titre}</span><${kt} valeur=${Math.max(1,b)} /></a></li>`})}</ul>`:i`<p class="vide">Ils se posent ensemble, au fil des premières séances.</p>`}
        <p class="note">Suivi ouvert il y a ${Se(t.moi.depuis)} jours.</p>
      </section>
    </div>`}var xa=ae(()=>{ce();ve();pe();Je();Pe();$e()});function Bi({etat:e,seance:t,fermer:s}){let[n,a]=_(null);return i`<${me} titre="Déplacer la séance" fermer=${s}>
    <p>Actuellement ${G(t.date)} à ${T(t.t)}.</p>
    <${vn} etat=${e} dur=${t.dur} saufRdv=${t.id} valeur=${n} choisir=${a} />
    <div class="actions">
      <button type="button" class="btn" onClick=${s}>Retour</button>
      <button type="button" class="btn btn--plein" disabled=${!n} onClick=${()=>{try{let{annuler:r}=zr(t.id,n.date,n.t);M(`Séance déplacée au ${G(n.date)} à ${T(n.t)}.`,r)}catch(r){M(r.message)}s()}}>Valider ce créneau</button>
    </div>
  <//>`}function Gi({etat:e,moi:t,fermer:s}){let[n,a]=_("suivi"),[r,o]=_(t.prefs.mode),[l,d]=_(null),c=re(e,n);return i`<${me} titre="Réserver une séance" fermer=${s}>
    <div class="duo">
      <${D} libelle="Séance"><select value=${n} onChange=${u=>{a(u.target.value),d(null)}}>${e.services.filter(u=>u.id!=="premier").map(u=>i`<option value=${u.id}>${u.nom}, ${F(u.prix)}</option>`)}</select><//>
      <${D} libelle="Lieu"><select value=${r} onChange=${u=>o(u.target.value)}><option value="cabinet">Au cabinet</option><option value="distance">À distance</option></select><//>
    </div>
    <${vn} etat=${e} dur=${c.duree} valeur=${l} choisir=${d} />
    <div class="actions">
      <button type="button" class="btn" onClick=${s}>Retour</button>
      <button type="button" class="btn btn--plein" disabled=${!l} onClick=${()=>{try{let{annuler:u}=wr(t.id,{...l,serviceId:n,mode:r});M(`Séance réservée ${G(l.date)} à ${T(l.t)}.`,u)}catch(u){M(u.message)}s()}}>Réserver</button>
    </div>
  <//>`}function Wi({etat:e,v:t,fermer:s}){let[n,a]=_(0);te(()=>{if(n<1||n>3)return;let o=setTimeout(()=>a(n+1),1100);return()=>clearTimeout(o)},[n]);let r=["Micro","Image","Connexion"];return i`<${me} titre="Salle à distance" fermer=${s} large>
    <p class="simule">Séance simulée : aucune caméra ni aucun micro ne sont activés.</p>
    <div class=${"salle"+(n>=5?" salle--ouverte":"")}>
      <span class="salle__rond">${n>=4?Re({prenom:"Noémie",nom:"Vasseur"}):Re(t.moi)}</span>
      <p role="status">${n===0?"Installez-vous au calme.":n<4?"Vérification en cours…":n===4?`${e.reglages.praticienne} a été prévenue. Prenez un instant pour souffler.`:"La séance commence."}</p>
      ${n>=4&&i`<span class="salle__moi">${Re(t.moi)}</span>`}
    </div>
    <ul class="controles">${r.map((o,l)=>i`<li class=${n>l+1?"ok":""}>${o} : ${n>l+1?"prêt":"à vérifier"}</li>`)}</ul>
    <div class="actions">
      <button type="button" class="btn" onClick=${s}>${n>=5?"Quitter la séance":"Fermer"}</button>
      ${n===0&&i`<button type="button" class="btn btn--plein" onClick=${()=>a(1)}>Tester et entrer</button>`}
      ${n===4&&i`<button type="button" class="btn btn--plein" onClick=${()=>a(5)}>Rejoindre</button>`}
    </div>
  <//>`}function Yi({v:e,seance:t}){let s=e.preparations.find(c=>c.rdvId===t.id),[n,a]=_((s==null?void 0:s.sujets)||[]),[r,o]=_((s==null?void 0:s.texte)||""),[l,d]=_(s?s.partage:e.moi.conf.partage);return i`<form class="feuille" onSubmit=${c=>{c.preventDefault();let{annuler:u}=Wr(e.moi.id,t.id,{sujets:n,texte:r.trim(),partage:l});M(l?"Enregistré et partagé avec le cabinet.":"Enregistré pour vous seul.",u)}}>
    <h2>Préparer cette séance</h2>
    <p class="note">Ce dont vous aimeriez parler. Rien n’est obligatoire.</p>
    <div class="puces">${Ji.map(c=>i`<button type="button" class="puce" aria-pressed=${n.includes(c)} onClick=${()=>a(n.includes(c)?n.filter(u=>u!==c):[...n,c])}>${c}</button>`)}</div>
    <${D} libelle="En quelques mots"><textarea rows="4" value=${r} onInput=${c=>o(c.target.value)}></textarea><//>
    <label class="interrupteur"><input type="checkbox" role="switch" checked=${l} onChange=${c=>d(c.target.checked)} /><span>Le montrer à la psychologue avant la séance</span></label>
    <div class="actions"><button class="btn btn--plein" disabled=${!n.length&&!r.trim()}>Enregistrer</button></div>
    ${s&&i`<p class="note">Enregistré ${s.partage?"et partagé":"pour vous seul"}.</p>`}
  </form>`}function ya({etat:e,v:t}){let[s,n]=_(null),[a,r]=_(null),[o,l]=_(!1),[d,c]=_(!1),[u,$]=_(null),[p,v]=_(!1),y=t.seances.filter(L=>L.statut==="prevu"&&!be(L)),m=t.seances.filter(L=>be(L)||L.statut!=="prevu").filter(L=>{var j;return L.date<=((j=y[0])==null?void 0:j.date)||!y[0]}).reverse(),b=e.reglages.delaiAnnulation,f=y[0],h=L=>t.syntheses.find(j=>j.rdvId===L);return i`
    <header class="titre-vue"><h1>Mes séances</h1><button type="button" class="btn btn--plein" onClick=${()=>l(!0)}>Réserver</button></header>
    <div class="deux">
      <div class="pile">
        ${f?i`<section class="feuille feuille--nuit">
          <h2>Votre prochaine séance</h2>
          <p class="grande-date">${U(G(f.date))}<br /><strong>${T(f.t)}</strong></p>
          <p>${re(e,f.serviceId).nom}, ${fe(f.dur)}, ${Ce[f.mode].toLowerCase()}, ${F(re(e,f.serviceId).prix)}.</p>
          <div class="actions actions--gauche">
            ${f.mode==="distance"&&i`<button type="button" class="btn btn--aube" onClick=${()=>c(!0)}>Ouvrir la salle</button>`}
            <button type="button" class=${f.mode==="distance"?"btn btn--clair":"btn btn--aube"} disabled=${!Pn(e,f)} onClick=${()=>n(f)}>Déplacer</button>
            <button type="button" class="btn btn--clair" onClick=${()=>r(f)}>Annuler la séance</button>
          </div>
          ${!Pn(e,f)&&i`<p class="note">Moins de ${b} h avant : le déplacement n’est plus possible et une annulation laisse la séance due.</p>`}
        </section>`:i`<section class="feuille"><h2>Aucune séance prévue</h2><p>Choisissez un créneau quand vous le souhaitez.</p></section>`}
        ${f&&i`<section class="feuille">
          <h2>${f.mode==="cabinet"?"Venir au cabinet":"À distance"}</h2>
          ${f.mode==="cabinet"?i`<${Qi} /><p>${e.reglages.adresse}. Métro Glacière, ligne 6. Porte bleue, deuxième étage avec ascenseur.</p>`:i`<p>Un endroit calme, un casque si possible, et de quoi boire. La salle s’ouvre dix minutes avant.</p><button type="button" class="btn" onClick=${()=>c(!0)}>Essayer la salle</button>`}
        </section>`}
        ${y.length>1&&i`<section class="feuille"><h2>Ensuite</h2><ul class="liste">${y.slice(1,6).map(L=>i`<li>
          <span><b>${U(K(L.date))}</b><small>${T(L.t)}, ${Ce[L.mode].toLowerCase()}</small></span>
          <span class="liste__actions"><button type="button" class="lien" disabled=${!Pn(e,L)} onClick=${()=>n(L)}>Déplacer</button><button type="button" class="lien lien--doux" onClick=${()=>r(L)}>Annuler</button></span>
        </li>`)}</ul></section>`}
      </div>
      <div class="pile">
        ${f&&i`<${Yi} key=${f.id} v=${t} seance=${f} />`}
        <section class="feuille">
          <h2>Les séances passées</h2>
          ${m.length?i`<ol class="chemin">${m.slice(0,p?200:8).map((L,j)=>{let O=h(L.id);return i`<li class=${L.statut}>
              ${(j===0||m[j-1].date.slice(0,7)!==L.date.slice(0,7))&&i`<h3>${U(nt(L.date.slice(0,7)))}</h3>`}
              <div><b>${U(K(L.date))}</b><span>${Hi[L.statut]}</span>
              ${O&&i`<button type="button" class="lien" aria-expanded=${u===L.id} onClick=${()=>$(u===L.id?null:L.id)}>${u===L.id?"Refermer":"Ce qu’on a retenu"}</button>`}</div>
              ${O&&u===L.id&&i`<blockquote>${O.texte}<br /><b>À essayer.</b> ${O.aFaire}</blockquote>`}
            </li>`})}</ol>
          ${m.length>8&&i`<button type="button" class="lien" onClick=${()=>v(!p)}>${p?"Réduire":`Tout voir (${m.length})`}</button>`}`:i`<p class="vide">Pas encore de séance passée.</p>`}
        </section>
      </div>
    </div>
    ${d&&i`<${Wi} etat=${e} v=${t} fermer=${()=>c(!1)} />`}
    ${s&&i`<${Bi} etat=${e} seance=${s} fermer=${()=>n(null)} />`}
    ${a&&i`<${ge} titre="Annuler cette séance" action="Annuler la séance" danger
      texte=${Lt(a.date,a.t)>=b?`Vous êtes à plus de ${b} h : l’annulation est sans frais et le créneau est libéré.`:`Vous êtes à moins de ${b} h : la séance du ${G(a.date)} reste due (${F(re(e,a.serviceId).prix)}).`}
      oui=${()=>{let{res:L,annuler:j}=Tr(a.id);M(L==="annule"?"Séance annulée, sans frais.":"Séance annulée. Elle reste due.",j)}}
      fermer=${()=>r(null)} />`}
    ${o&&i`<${Gi} etat=${e} moi=${t.moi} fermer=${()=>l(!1)} />`}`}var Ji,Hi,Qi,Ca=ae(()=>{ce();ve();pe();$e();Pe();Ji=["Le travail","Le sommeil","La famille","Le couple","Un événement récent","Un progrès à raconter","Le collège","Une question sur le suivi"],Hi={honore:"Faite",absent:"Absence",annule:"Annulée",annule_tardif:"Annulée tard, due",prevu:"Passée"};Qi=()=>i`<svg class="plan" viewBox="0 0 320 150" role="img" aria-label="Plan d’accès : passage des Tanneurs, entre le métro Glacière et le boulevard">
  <rect width="320" height="150" rx="14" class="plan__fond" />
  <path d="M0 108H320M60 0V150M228 0V150" class="plan__rue" /><path d="M60 58H228" class="plan__passage" />
  <circle cx="60" cy="108" r="9" class="plan__metro" /><text x="74" y="126">Métro Glacière</text>
  <circle cx="160" cy="58" r="10" class="plan__ici" /><text x="120" y="38">8, passage des Tanneurs</text>
  <text x="236" y="126">bd Arago</text>
</svg>`});function Es(e){let[t,s]=_(0);return te(()=>{if(!e)return;let n=performance.now(),a=setInterval(()=>{let r=performance.now();s(o=>o+(r-n)/1e3),n=r},100);return()=>clearInterval(a)},[e]),[t,()=>s(0)]}function Zi({fini:e}){let[t,s]=_("calme"),[n,a]=_(3),[r,o]=_(!1),[l,d]=Es(r),c=$s.find(j=>j.id===t),u=c.temps.reduce((j,[,O])=>j+O,0),$=l%u,p=0;for(;$>=c.temps[p][1];)$-=c.temps[p][1],p++;let[v,y]=c.temps[p],m=$/y,b=.5-.5*Math.cos(Math.PI*m),f=v==="Inspirez"?b:v==="Expirez"?1-b:v==="Gardez"?1:0,h=l>=n*60;te(()=>{h&&r&&(o(!1),e(n))},[h]);let L=j=>{o(!1),d(),j()};return i`<div class="jeu jeu--souffle">
    <div class="bascule" role="group" aria-label="Rythme">${$s.map(j=>i`<button type="button" aria-pressed=${j.id===t} onClick=${()=>L(()=>s(j.id))}>${j.nom}</button>`)}</div>
    <p class="note">${c.detail}</p>
    <div class="bulle-zone"><div class="bulle" style=${{"--s":r||l?f:.35}}></div>
      <p class="bulle__mot" aria-live="polite">${r?v:l?"En pause":"Prêt"}<small>${r?Math.max(1,Math.ceil(y-$)):""}</small></p></div>
    <p class="jeu__temps">${Xi(Math.max(0,n*60-l))}</p>
    <div class="actions actions--centre">
      <div class="bascule" role="group" aria-label="Durée">${[1,3,5].map(j=>i`<button type="button" aria-pressed=${j===n} onClick=${()=>L(()=>a(j))}>${j} min</button>`)}</div>
      <button type="button" class="btn btn--plein" onClick=${()=>o(!r)}>${r?"Pause":l?"Reprendre":"Commencer"}</button>
      ${l>15&&i`<button type="button" class="btn" onClick=${()=>{o(!1),e(Math.max(1,Math.round(l/60)))}}>Terminer</button>`}
    </div>
  </div>`}function eo({fini:e}){let[t,s]=_(0),[n,a]=_([]),[r,o]=_(""),[l,d,c]=Ki[t],u=n.length>=l,$=p=>p&&!u&&!n.includes(p)&&a([...n,p]);return i`<div class="jeu">
    <p class="jeu__pas">Étape ${t+1} sur 5</p>
    <h3 class="jeu__question">${l} ${d}</h3>
    <div class="galets" aria-label=${`${n.length} sur ${l}`}>${Array.from({length:l},(p,v)=>i`<span class=${v<n.length?"pris":""}>${n[v]||""}</span>`)}</div>
    <div class="puces puces--centre">${c.map(p=>i`<button type="button" class="puce" aria-pressed=${n.includes(p)} onClick=${()=>n.includes(p)?a(n.filter(v=>v!==p)):$(p)}>${p}</button>`)}</div>
    <form class="ajout" onSubmit=${p=>{p.preventDefault(),$(r.trim()),o("")}}>
      <input aria-label="Autre chose" placeholder="Autre chose" value=${r} onInput=${p=>o(p.target.value)} /><button class="btn" disabled=${!r.trim()||u}>Ajouter</button>
    </form>
    <div class="actions actions--centre"><button type="button" class="btn btn--plein" onClick=${()=>{if(t===4)return e(4);s(t+1),a([])}}>${t===4?"Terminer":u?"Sens suivant":"Passer"}</button></div>
  </div>`}function to({fini:e}){let[t,s]=_(!1),[n,a]=Es(t),[r,o]=_(0),l=60,d=Math.min(xt.length-1,r+Math.floor(n/l));return te(()=>{r+n/l>=xt.length&&t&&(s(!1),e(xt.length))},[Math.floor(n)]),i`<div class="jeu jeu--soir">
    <ol class="corps" aria-hidden="true">${xt.map(([c],u)=>i`<li class=${u===d?"ici":u<d?"fait":""}>${c}</li>`)}</ol>
    <div>
      <h3 class="jeu__question">${xt[d][0]}</h3>
      <p class="jeu__texte" aria-live="polite">${xt[d][1]}</p>
      <div class="jauge"><i style=${{width:`${n%l/l*100}%`}}></i></div>
      <div class="actions actions--gauche">
        <button type="button" class="btn btn--plein" onClick=${()=>s(!t)}>${t?"Pause":n?"Reprendre":"Commencer"}</button>
        <button type="button" class="btn" onClick=${()=>{if(d===xt.length-1)return s(!1),e(Math.max(1,Math.round(n/60+r)));o(d+1),a()}}>${d===xt.length-1?"Terminer":"Zone suivante"}</button>
      </div>
      <p class="note">Une minute par zone. Vous pouvez avancer à votre rythme.</p>
    </div>
  </div>`}function no({fini:e}){let[t,s]=_([{t:"La réunion de la semaine",c:""},{t:"L’humeur des autres",c:""},{t:"Mon heure de coucher",c:""}]),[n,a]=_(""),r=(d,c)=>s(t.map((u,$)=>$===d?{...u,c}:u)),o=(d,c)=>i`<section class=${"tri__col tri__col--"+d}><h4>${c}</h4>
    <ul>${t.map((u,$)=>u.c===d&&i`<li><button type="button" onClick=${()=>r($,"")} aria-label=${`${u.t}, retirer de la colonne`}>${u.t}</button></li>`)}</ul></section>`,l=t.filter(d=>!d.c).length;return i`<div class="jeu">
    <p class="note">Ce qui vous occupe, une chose à la fois. Puis choisissez où la poser.</p>
    <form class="ajout" onSubmit=${d=>{d.preventDefault(),n.trim()&&s([...t,{t:n.trim(),c:""}]),a("")}}>
      <input aria-label="Une préoccupation" placeholder="Une préoccupation" value=${n} onInput=${d=>a(d.target.value)} /><button class="btn" disabled=${!n.trim()}>Ajouter</button>
    </form>
    <ul class="tri__attente">${t.map((d,c)=>!d.c&&i`<li><span>${d.t}</span><button type="button" class="btn btn--petit" onClick=${()=>r(c,"agir")}>J’y peux</button><button type="button" class="btn btn--petit" onClick=${()=>r(c,"laisser")}>Je n’y peux pas</button></li>`)}</ul>
    <div class="tri">${o("agir","Ce sur quoi je peux agir")}${o("laisser","Ce que je peux laisser")}</div>
    <div class="actions actions--centre"><button type="button" class="btn btn--plein" disabled=${l===t.length} onClick=${()=>e(5)}>Terminer</button></div>
  </div>`}function so({fini:e}){let[t,s]=_(0),[n,a]=_(!1),[r,o]=Es(n),l=r<6;return te(()=>{r>=18&&(o(),t===Kt.length-1?(a(!1),e(6)):s(t+1))},[Math.floor(r)]),i`<div class="jeu">
    <p class="jeu__pas">${t+1} sur ${Kt.length} · ${Kt[t][0]}</p>
    <div class=${"pression"+(n&&l?" pression--serre":"")}><span></span></div>
    <h3 class="jeu__question" aria-live="polite">${!n&&!r||l?Kt[t][1]:"Relâchez, et sentez la différence."}</h3>
    <p class="jeu__temps">${n||r?Math.ceil(l?6-r:18-r):""}</p>
    <div class="actions actions--centre"><button type="button" class="btn btn--plein" onClick=${()=>a(!n)}>${n?"Pause":r?"Reprendre":"Commencer"}</button>
      <button type="button" class="btn" onClick=${()=>{o(),t===Kt.length-1?(a(!1),e(6)):s(t+1)}}>Groupe suivant</button></div>
  </div>`}function ao({v:e,exo:t,minutes:s,fermer:n}){let[a,r]=_(0),[o,l]=_(0),[d,c]=_(e.moi.conf.partage),u=($,p,v)=>i`<fieldset><legend>${v}</legend><div class="puces">${Ze.map(([y,m])=>i`<button type="button" class="puce" aria-pressed=${$===m} onClick=${()=>p(m)}>${y}</button>`)}</div></fieldset>`;return i`<form class="jeu" onSubmit=${$=>{$.preventDefault();let{annuler:p}=Yr(e.moi.id,{exo:t,dur:s,avant:a||null,apres:o||null,partage:d});M(d?"Noté et partagé avec le cabinet.":"Noté pour vous seul.",p),n()}}>
    <h3 class="jeu__question">C’est fait.</h3>
    ${u(a,r,"Avant, c’était")}
    ${u(o,l,"Maintenant, c’est")}
    <label class="interrupteur"><input type="checkbox" role="switch" checked=${d} onChange=${$=>c($.target.checked)} /><span>Partager avec la psychologue</span></label>
    <div class="actions actions--centre"><button type="button" class="btn" onClick=${n}>Ne rien garder</button><button class="btn btn--plein">Garder dans mon suivi</button></div>
  </form>`}function ja({v:e,id:t}){var u,$;let s=qe(t)?t:((u=e.assignations[0])==null?void 0:u.exo)||"respiration",[n,a]=_(null),[r,o]=_(0);te(()=>a(null),[s]);let l=ro[s],d=qe(s),c=Array.from({length:28},(p,v)=>A(R(),v-27));return i`
    <header class="titre-vue"><h1>Exercices</h1></header>
    <div class="exercices">
      <ul class="exercices__liste">${un.map(p=>{let v=e.assignations.find(y=>y.exo===p.id);return i`<li><button type="button" aria-pressed=${p.id===s} onClick=${()=>Me("#/client/exercices/"+p.id)}><b>${p.nom}</b><small>${p.duree} · ${v?`proposé pour vous, ${v.frequence.toLowerCase()}`:p.quand}</small></button></li>`})}</ul>
      <section class="feuille scene-jeu" aria-label=${d.nom}>
        <h2>${d.nom}</h2>
        <p class="note">${(($=e.assignations.find(p=>p.exo===s))==null?void 0:$.consigne)||d.texte}</p>
        ${n?i`<${ao} v=${e} exo=${s} minutes=${n} fermer=${()=>{a(null),o(r+1)}} />`:i`<${l} key=${s+r} fini=${a} />`}
      </section>
    </div>
    <section class="feuille">
      <h2>Ma pratique</h2>
      <div class="jours-pratique" role="img" aria-label=${`${e.pratiques.filter(p=>p.date>=c[0]).length} exercices sur les quatre dernières semaines`}>
        ${c.map(p=>{let v=e.pratiques.filter(y=>y.date===p).length;return i`<span class=${v?"fait":""} title=${`${K(p)} : ${v} exercice${v>1?"s":""}`}></span>`})}
      </div>
      <p class="note">Les quatre dernières semaines. Il n’y a pas de série à tenir.</p>
      ${e.pratiques.length?i`<ul class="liste">${e.pratiques.slice(0,7).map(p=>i`<li>
        <span><b>${qe(p.exo).nom}</b><small>${U(de(p.date))}, ${p.dur} min${p.avant&&p.apres?` · ${Ze[p.avant-1][0].toLowerCase()} puis ${Ze[p.apres-1][0].toLowerCase()}`:""}</small></span>
        <label class="interrupteur interrupteur--petit"><input type="checkbox" role="switch" checked=${p.partage} onChange=${v=>{Gn(p.id,v.target.checked),M(v.target.checked?"Partagé avec le cabinet.":"Retiré du cabinet.")}} /><span>${p.partage?"Partagé":"Privé"}</span></label>
      </li>`)}</ul>`:i`<p class="vide">Vos exercices gardés apparaîtront ici.</p>`}
    </section>`}var Xi,Ki,xt,Kt,ro,Sa=ae(()=>{ce();ve();pe();Je();$e();Pe();Xi=e=>`${Math.floor(e/60)}:${We(Math.max(0,Math.round(e%60)))}`;Ki=[[5,"choses que vous voyez",["Une fenêtre","Une tasse","La lumière","Une chaise","Une plante","Mes mains"]],[4,"choses que vous pouvez toucher",["Le tissu","La table","Le sol sous mes pieds","Mes clés","L’air sur la peau"]],[3,"sons que vous entendez",["Des voix","La rue","Un appareil","Mon souffle","Des oiseaux"]],[2,"odeurs",["Le café","Le savon","Dehors","Le linge","Rien de particulier"]],[1,"goût",["Le thé","Le dentifrice","De l’eau","Rien de particulier"]]];xt=[["Les pieds","Sentez le poids des talons. Laissez les orteils se desserrer."],["Les jambes","Mollets, genoux, cuisses. Rien à tenir, le lit s’en charge."],["Le bassin et le dos","Le dos s’élargit à chaque expiration."],["Le ventre","Observez le mouvement, sans le corriger."],["Les épaules et les bras","Les épaules descendent. Les mains restent ouvertes."],["La mâchoire et le front","La langue se pose, le front se lisse."],["La journée","Elle peut rester là où elle est. Vous la reprendrez demain."]];Kt=[["Les mains","Serrez les poings."],["Les bras","Pliez les coudes et contractez."],["Les épaules","Montez-les vers les oreilles."],["La mâchoire","Serrez les dents, sans forcer."],["Le ventre","Rentrez-le et durcissez-le."],["Les jambes","Tendez les jambes, pointes vers vous."]];ro={respiration:Zi,ancrage:eo,soir:to,tri:no,detente:so}});function La({valeur:e,changer:t,nom:s}){return i`<div class="choix-partage" role="group" aria-label=${s}>${io.map(([n,a])=>i`<label><input type="checkbox" checked=${e[n]} disabled=${n!=="humeur"&&!e.humeur}
    onChange=${r=>t(n==="humeur"&&!r.target.checked?{humeur:!1,mot:!1,contexte:!1}:{...e,[n]:r.target.checked})} /><span>${a}</span></label>`)}</div>`}function Ia({v:e}){let t=e.moi.conf.partage,[s,n]=_(0),[a,r]=_(7),[o,l]=_([]),[d,c]=_(""),[u,$]=_({humeur:t,mot:!1,contexte:!1}),[p,v]=_(null),[y,m]=_(56),[b,f]=_(10),h=e.humeurs.filter(I=>I.date>=A(R(),-y)),L=I=>I.reduce((z,Y)=>z+Y.valeur,0)/I.length,j=cn.map(I=>{let z=h.filter(q=>{var H;return(H=q.contextes)==null?void 0:H.includes(I)}),Y=h.filter(q=>{var H;return!((H=q.contextes)!=null&&H.includes(I))});return z.length>=3&&Y.length>=3?{c:I,d:L(z)-L(Y),n:z.length}:null}).filter(I=>I&&Math.abs(I.d)>=.25).sort((I,z)=>z.d-I.d),O=h.filter(I=>I.sommeil);function g(I){if(I.preventDefault(),!s)return;let{annuler:z}=Br(e.moi.id,{valeur:s,sommeil:a,contextes:o,texte:d.trim(),partage:u});M(u.humeur?"Noté. Seul ce que vous avez coché est visible au cabinet.":"Noté. Vous seul le voyez.",z),n(0),c(""),l([]),$({humeur:t,mot:!1,contexte:!1})}return i`
    <header class="titre-vue"><h1>Mon journal</h1><p>Privé par défaut. Vous décidez, entrée par entrée.</p></header>
    <div class="deux deux--journal">
      <form class="feuille" onSubmit=${g}>
        <h2>Comment allez-vous aujourd’hui ?</h2>
        <div class="humeur" role="radiogroup" aria-label="Humeur">${Ze.map(([I,z])=>i`<button type="button" role="radio" aria-checked=${s===z} onClick=${()=>n(z)}><i style=${{"--n":z}}></i><span>${I}</span></button>`)}</div>
        <${D} libelle=${`Sommeil la nuit dernière : ${As(a)} h`}><input type="range" min="3" max="11" step="0.5" value=${a} onInput=${I=>r(+I.target.value)} /><//>
        <fieldset><legend>Ce qui a compté</legend><div class="puces">${cn.map(I=>i`<button type="button" class="puce" aria-pressed=${o.includes(I)} onClick=${()=>l(o.includes(I)?o.filter(z=>z!==I):[...o,I])}>${I}</button>`)}</div></fieldset>
        <${D} libelle="Un mot (facultatif)"><textarea rows="3" value=${d} onInput=${I=>c(I.target.value)}></textarea><//>
        <fieldset><legend>Partager avec la psychologue</legend><${La} valeur=${u} changer=${$} nom="Ce que je partage" /></fieldset>
        <button class="btn btn--plein btn--large" disabled=${!s}>Enregistrer</button>
      </form>
      <div class="pile">
        <section class="feuille">
          <header class="feuille__tete"><h2>Tendances</h2><div class="bascule" role="group" aria-label="Période">${[[28,"4 sem."],[56,"8 sem."],[112,"16 sem."]].map(([I,z])=>i`<button type="button" aria-pressed=${y===I} onClick=${()=>m(I)}>${z}</button>`)}</div></header>
          <${Zt} entrees=${e.humeurs} jours=${y} />
          ${O.length>3&&i`<p>En moyenne ${As((O.reduce((I,z)=>I+z.sommeil,0)/O.length).toFixed(1))} h de sommeil et une humeur ${Wt(Math.round(L(h))).toLowerCase()}.</p>`}
          ${j.length>0&&i`<h3>Ce qui accompagne vos journées</h3><ul class="liens">${j.slice(0,4).map(I=>i`<li><span>${I.c}</span><i style=${{"--d":Math.min(1,Math.abs(I.d)/1.5)}} class=${I.d>0?"plus":"moins"}></i><small>${I.d>0?"jours plutôt meilleurs":"jours plus difficiles"} (${I.n})</small></li>`)}</ul>
            <p class="note">Une simple co-occurrence, pas une explication. À regarder ensemble si vous le voulez.</p>`}
        </section>
        <section class="feuille">
          <h2>Mes entrées</h2>
          ${e.humeurs.length?i`<ul class="liste">${e.humeurs.slice(0,b).map(I=>{var z;return i`<li class="entree">
            <div class="entree__haut"><b>${U(de(I.date))}</b><${kt} valeur=${I.valeur} />${I.sommeil&&i`<small>${As(I.sommeil)} h</small>`}<button type="button" class="lien lien--doux" aria-label=${`Effacer l’entrée du ${K(I.date)}`} onClick=${()=>v(I)}>Effacer</button></div>
            ${I.texte&&i`<p>${I.texte}</p>`}
            ${((z=I.contextes)==null?void 0:z.length)>0&&i`<small>${I.contextes.join(" · ")}</small>`}
            <${La} valeur=${I.partage} changer=${Y=>{Bn(I.id,Y),M(Y.humeur?"Partage mis à jour.":"Retiré du cabinet. Vous seul le voyez.")}} nom=${`Partage de l’entrée du ${K(I.date)}`} />
          </li>`})}</ul>${e.humeurs.length>b&&i`<button type="button" class="lien" onClick=${()=>f(b+20)}>Voir plus (${e.humeurs.length-b})</button>`}`:i`<p class="vide">Rien de noté pour le moment.</p>`}
        </section>
      </div>
    </div>
    ${p&&i`<${ge} titre="Effacer cette entrée" texte="Elle disparaît de votre journal." action="Effacer" danger oui=${()=>{let{annuler:I}=Gr(p.id);M("Effacé.",I)}} fermer=${()=>v(null)} />`}`}var As,io,Ma=ae(()=>{ce();ve();pe();$e();Je();Pe();As=e=>String(e).replace(".",","),io=[["humeur","Humeur et sommeil"],["mot","Mes mots"],["contexte","Le contexte"]]});function oo({evals:e,pose:t}){if(!e.length)return null;let s=le(t),n=le(R())-s||1,a=[[0,1],...e.map(r=>[(le(r.date)-s)/n*300,r.v])];return i`<svg class="courbette" viewBox="-6 0 312 64" role="img" aria-label=${`Évolution : de 1 à ${e.at(-1).v} sur 5`}>
    <path d=${a.map(([r,o],l)=>`${l?"L":"M"}${r.toFixed(0)} ${58-(o-1)*13}`).join(" ")} />
    ${a.map(([r,o])=>i`<circle cx=${r} cy=${58-(o-1)*13} r="4" />`)}
  </svg>`}function Aa({etat:e,v:t}){let[s,n]=_(""),[a,r]=_(""),o={en_cours:0,propose:1,en_pause:2,atteint:3},l=t.objectifs.slice().sort((u,$)=>o[u.statut]-o[$.statut]),d=t.seances.filter(u=>u.statut==="honore"),c=[{date:t.moi.depuis,t:"Première rencontre"},...t.objectifs.map(u=>({date:u.pose,t:`Objectif posé : ${u.titre}`})),...t.objectifs.filter(u=>u.statut==="atteint"&&u.evals.length).map(u=>({date:u.evals.at(-1).date,t:`Atteint : ${u.titre}`,fort:!0})),...[10,20,30].filter(u=>d.length>=u).map(u=>({date:d[u-1].date,t:`${u}e séance`})),t.moi.finLe&&{date:t.moi.finLe,t:"Fin du suivi",fort:!0}].filter(Boolean).sort((u,$)=>$.date.localeCompare(u.date));return i`
    <header class="titre-vue"><h1>Mon parcours</h1><p>${d.length} séances depuis le ${_e(t.moi.depuis)}.</p></header>
    <div class="deux deux--parcours">
      <div class="pile">
        ${l.map(u=>i`<section class=${"feuille objectif objectif--"+u.statut}>
          <header class="feuille__tete"><h2>${u.titre}</h2><span class=${"etat "+(u.statut==="atteint"?"etat--ok":u.statut==="propose"?"etat--du":"")}>${{en_cours:"En cours",propose:"À discuter",en_pause:"En pause",atteint:"Atteint"}[u.statut]}</span></header>
          <p>${u.detail}</p>
          <${oo} evals=${u.evals} pose=${u.pose} />
          ${u.statut==="en_cours"&&i`<fieldset><legend>Où en êtes-vous aujourd’hui ?</legend><div class="echelle">${Ea.map(($,p)=>{var v;return i`<button type="button" aria-pressed=${((v=u.evals.at(-1))==null?void 0:v.date)===R()&&u.evals.at(-1).v===p+1} onClick=${()=>{let{annuler:y}=Qr(u.id,p+1);M("Noté dans votre parcours.",y)}}><i style=${{"--n":p+1}}></i>${$}</button>`})}</div></fieldset>`}
          <p class="note">Posé le ${_e(u.pose)}${u.evals.length?`, dernière mesure ${de(u.evals.at(-1).date)} : ${Ea[u.evals.at(-1).v-1].toLowerCase()}`:""}.</p>
        </section>`)}
        ${!l.length&&i`<section class="feuille"><h2>Rien de posé encore</h2><p>Les objectifs se choisissent ensemble, au fil des premières séances. Vous pouvez en proposer un dès maintenant.</p></section>`}
      </div>
      <div class="pile">
        <form class="feuille" onSubmit=${u=>{if(u.preventDefault(),!s.trim())return;let{annuler:$}=Wn(t.moi.id,s.trim(),a.trim(),!0);n(""),r(""),M("Proposé. Vous en parlerez à la prochaine séance.",$)}}>
          <h2>Proposer un objectif</h2>
          <${D} libelle="Ce que je voudrais"><input value=${s} onInput=${u=>n(u.target.value)} /><//>
          <${D} libelle="Comment je le verrais"><textarea rows="2" value=${a} onInput=${u=>r(u.target.value)}></textarea><//>
          <button class="btn btn--plein" disabled=${!s.trim()}>Proposer à ${e.reglages.praticienne.split(" ")[0]}</button>
        </form>
        <section class="feuille"><h2>Le chemin</h2>
          <ol class="jalons">${c.map(u=>i`<li class=${u.fort?"fort":""}><time>${he(u.date)} ${u.date.slice(0,4)}</time><span>${u.t}</span></li>`)}</ol>
        </section>
      </div>
    </div>`}function Ra({etat:e,v:t,id:s}){var d;let n=t.partages.map(c=>({p:c,r:Qe(c.ressourceId)})),a=Mt.filter(c=>!t.partages.some(u=>u.ressourceId===c.id)),r=Qe(s)||((d=n[0])==null?void 0:d.r)||a[0],o=t.partages.find(c=>c.ressourceId===r.id);te(()=>{o&&!o.lu&&s&&Ss(o.id)},[r.id,s]);let l=(c,u)=>i`<li><a href=${"#/client/ressources/"+c.id} aria-current=${r.id===c.id?"true":null}><b>${c.titre}</b><small>${c.genre} · ${c.lecture}${u?` · choisie ${de(u.date)}${u.lu?"":" · à lire"}`:""}</small></a></li>`;return i`
    <header class="titre-vue"><h1>Lectures</h1><p>Choisies pour vous. Rien à apprendre par cœur.</p></header>
    <div class="lectures">
      <nav class="lectures__liste" aria-label="Fiches">
        <h2>Pour vous</h2>${n.length?i`<ul>${n.map(({r:c,p:u})=>l(c,u))}</ul>`:i`<p class="vide">Aucune fiche partagée pour l’instant.</p>`}
        <h2>Aussi au cabinet</h2><ul>${a.map(c=>l(c))}</ul>
      </nav>
      <div class="pile"><article class="feuille lecture-page">
        <p class="note">${r.genre} · ${r.lecture} de lecture${o?` · choisie par ${e.reglages.praticienne}`:""}</p>
        <h2>${r.titre}</h2>
        ${r.texte.map(c=>i`<p>${c}</p>`)}
        <div class="actions actions--gauche">
          ${o&&!o.lu&&i`<button type="button" class="btn btn--plein" onClick=${()=>{Ss(o.id),M("Marquée comme lue.")}}>J’ai lu</button>`}
          <button type="button" class="btn" onClick=${()=>Me("#/client/messages/nouveau")}>En parler avec ${e.reglages.praticienne.split(" ")[0]}</button>
        </div>
      </article>
      <section class="feuille feuille--claire lecture-suite">
        <div><h2>Pour essayer</h2><p><b>${qe(Kn[r.id]).nom}</b>, ${qe(Kn[r.id]).duree}. ${qe(Kn[r.id]).texte}</p></div>
        <a class="btn" href=${"#/client/exercices/"+Kn[r.id]}>Faire l’exercice</a>
      </section></div>
    </div>`}var Kn,Ea,Da=ae(()=>{ce();ve();pe();$e();Je();Kn={souffle:"respiration",sommeil:"soir",non:"tri",vague:"ancrage",deuil:"soir",couple:"detente",transports:"ancrage",parent:"respiration"},Ea=["Pas encore","Un peu","En partie","Souvent","C’est là"]});function ka({etat:e,v:t,id:s}){let[n,a]=_(""),[r,o]=_("Organisation"),[l,d]=_(null),c=[...new Set(t.messages.slice().reverse().map(b=>b.sujet))],$=s==="nouveau"||!c.length?null:c.find(b=>b===decodeURIComponent(s||""))||c[0],p=t.messages.filter(b=>b.sujet===$);te(()=>{$&&Hn(t.moi.id,"cabinet",$)},[$,t.messages.length]);let v=b=>d(b),y=(l==null?void 0:l.type)==="document"&&t.documents.find(b=>b.type===l.id);function m(b){if(b.preventDefault(),!n.trim())return;let f=$||r;ht(t.moi.id,"patient",n.trim(),f),a(""),M("Message envoyé."),Me("#/client/messages/"+encodeURIComponent(f))}return i`
    <header class="titre-vue"><h1>Messages</h1><a class="btn btn--plein" href="#/client/messages/nouveau">Nouveau sujet</a></header>
    <div class="messagerie-p">
      <ul class="fils">${c.map(b=>{let f=t.messages.filter(j=>j.sujet===b),h=f.at(-1),L=f.filter(j=>j.de==="cabinet"&&!j.lu).length;return i`<li><a href=${"#/client/messages/"+encodeURIComponent(b)} aria-current=${$===b?"true":null}><b>${b}${L?i`<em>${L}</em>`:""}</b><span>${h.texte}</span><small>${U(de(h.date))}</small></a></li>`})}</ul>
      <section class="feuille">
        <h2>${$||"Nouveau sujet"}</h2>
        ${$?i`<${Yt} messages=${p} moi="patient" ouvrirPj=${v} />`:i`<div class="puces" role="group" aria-label="Sujet">${lo.map(b=>i`<button type="button" class="puce" aria-pressed=${b===r} onClick=${()=>o(b)}>${b}</button>`)}</div>`}
        <form class="saisie" onSubmit=${m}>
          <${D} libelle="Votre message"><textarea rows="3" value=${n} onInput=${b=>a(b.target.value)}></textarea><//>
          <button class="btn btn--plein" disabled=${!n.trim()}>Envoyer</button>
        </form>
      </section>
      <div class="pile">
        <${Gt} />
        <section class="feuille feuille--claire"><h2>Bon à savoir</h2><p>Les messages servent à l’organisation et à noter ce dont vous voulez reparler. Le travail, lui, se fait en séance.</p><p class="note">Seuls vous et ${e.reglages.praticienne} y avez accès.</p></section>
      </div>
    </div>
    ${(l==null?void 0:l.type)==="ressource"&&i`<${Xt} id=${l.id} fermer=${()=>d(null)} />`}
    ${y&&i`<${Ve} etat=${e} doc=${y} fermer=${()=>d(null)} />`}`}var lo,qa=ae(()=>{ce();ve();pe();$e();Pe();lo=["Organisation","Entre deux séances","Exercices","Objectifs","Facturation"]});function Pa({etat:e,v:t}){let[s,n]=_(null),[a,r]=_(null),[o,l]=_(null),[d,c]=_(!1),[u,$]=_(4),p=t.factures.filter(j=>j.statut==="a_regler"),v=p.reduce((j,O)=>j+ue(O),0),y=[...new Set(t.factures.map(j=>j.date.slice(0,7)))].sort().reverse(),m=R().slice(0,4),b=ft(t.factures),f=[...new Set(b.map(j=>j.date.slice(0,4)))].sort().reverse(),h=o&&t.documents.find(j=>j.id===o.id)||o,L=j=>l({id:"att"+j,type:"attestation_paiement",patientId:t.moi.id,date:R(),annee:j});return i`
    <header class="titre-vue"><h1>Factures et documents</h1><p>Honoraires exonérés de TVA.</p></header>
    <div class="deux deux--argent">
      <div class="pile">
        <section class=${"feuille "+(v?"feuille--nuit":"")}>
          <h2>${v?"Reste à régler":"Tout est réglé"}</h2>
          <p class="grande-date"><strong>${F(v)}</strong></p>
          <p class="note">${F(b.filter(j=>j.date.startsWith(m)).reduce((j,O)=>j+O.montant,0))} réglés en ${m}.</p>
          ${p.length>0&&i`<ul class="liste">${p.map(j=>i`<li><span><b>${j.num}</b><small>${K(j.date)}${Fe(j)?`, ${F(Fe(j))} déjà versés`:""}${j.echeancier?", en plusieurs fois":""}${j.discutee?", en discussion avec le cabinet":""}</small></span><button type="button" class="btn btn--petit btn--aube" onClick=${()=>n(j)}>Régler ${F(ue(j))}</button></li>`)}</ul>`}
        </section>
        <section class="feuille"><h2>Mes documents</h2>
          <ul class="liste">${t.documents.map(j=>i`<li><span><b>${Ee[j.type]}</b><small>${_e(j.date)}${"signeLe"in j?j.signeLe?", signé":", à signer":""}</small></span><button type="button" class=${"btn btn--petit"+("signeLe"in j&&!j.signeLe?" btn--plein":"")} onClick=${()=>{c(!1),l(j)}}>${"signeLe"in j&&!j.signeLe?"Lire et signer":"Ouvrir"}</button></li>`)}
          ${f.map(j=>i`<li><span><b>Attestation de paiement ${j}</b><small>Pour votre mutuelle, à jour des règlements</small></span><button type="button" class="btn btn--petit" onClick=${()=>L(j)}>Ouvrir</button></li>`)}</ul>
          <button type="button" class="lien" onClick=${()=>{let j=t.documents.find(g=>g.type==="attestation_suivi"&&g.date===R());if(j)return l(j);let{res:O}=bt("attestation_suivi",t.moi.id,{partage:!0});M("Attestation de suivi ajoutée à vos documents."),l({id:O,type:"attestation_suivi",patientId:t.moi.id,date:R()})}}>Demander une attestation de suivi</button>
        </section>
      </div>
      <section class="feuille"><h2>Mes factures</h2>
        ${!t.factures.length&&i`<p class="vide">Aucune facture pour l’instant.</p>`}
        ${y.slice(0,u).map(j=>{let O=t.factures.filter(g=>g.date.startsWith(j));return i`<div class="mois-groupe">
          <header><h3>${U(nt(j))}</h3><span>${O.length} facture${O.length>1?"s":""} · <b>${F(O.reduce((g,I)=>g+I.montant,0))}</b></span></header>
          <table class="lignes"><tbody>${O.map(g=>i`<tr><td><button type="button" class="lien" onClick=${()=>r(g)}>${g.num}</button></td><td>${K(g.date)}<small>${g.motif}</small></td><td><span class=${"etat "+(g.statut==="reglee"?"etat--ok":"etat--du")}>${g.statut==="reglee"?"Réglée":Fe(g)?"En partie":"À régler"}</span></td><td>${F(g.montant)}</td></tr>`)}</tbody></table>
        </div>`})}
        ${y.length>u&&i`<button type="button" class="lien" onClick=${()=>$(u+6)}>Voir les mois précédents (${y.length-u})</button>`}
      </section>
    </div>
    ${s&&i`<${me} titre="Régler la facture" fermer=${()=>n(null)}>
      <p>Facture ${s.num}, reste <strong>${F(ue(s))}</strong>.</p>
      <p class="simule">Paiement simulé : aucune carte n’est demandée, aucune somme n’est prélevée.</p>
      <div class="actions"><button type="button" class="btn" onClick=${()=>n(null)}>Retour</button>
        <button type="button" class="btn btn--plein" onClick=${()=>{let{annuler:j}=Ht(s.id,"Carte (simulé)");n(null),M("Règlement simulé enregistré.",j)}}>Simuler le paiement</button></div>
    <//>`}
    ${a&&i`<${Qt} etat=${e} f=${a} nom=${t.moi.nomComplet} fermer=${()=>r(null)} />`}
    ${h&&i`<${Ve} etat=${e} doc=${h} fermer=${()=>l(null)}
      actions=${"signeLe"in h&&!h.signeLe&&i`<label class="case case--signer"><input type="checkbox" checked=${d} onChange=${j=>c(j.target.checked)} /><span>J’ai lu et j’accepte</span></label><button type="button" class="btn btn--aube" disabled=${!d} onClick=${()=>{let{annuler:j}=na(h.id);M("Signé (signature simulée).",j)}}>Signer</button>`} />`}`}var Ta=ae(()=>{ce();ve();pe();$e();Pe()});function za({etat:e,v:t}){var m,b;let s=t.moi,[n,a]=_({email:s.email,tel:s.tel,procheNom:((m=s.proche)==null?void 0:m.nom)||"",procheTel:((b=s.proche)==null?void 0:b.tel)||""}),[r,o]=_(s.prefs),[l,d]=_(!1),c=f=>{let{annuler:h}=fn(s.id,{conf:{...s.conf,...f}});M("Préférence enregistrée.",h)},u=t.humeurs.filter(f=>{var h;return(h=f.partage)==null?void 0:h.humeur}).length,$=t.pratiques.filter(f=>f.partage).length,p=t.preparations.filter(f=>f.partage).length,v=f=>({value:n[f],onInput:h=>a({...n,[f]:h.target.value})}),y=()=>{let f=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),h=document.createElement("a");h.href=f,h.download="mes-donnees-amarelle.json",h.click(),setTimeout(()=>URL.revokeObjectURL(f),1e3),M("Copie de vos données préparée.")};return i`
    <header class="titre-vue"><h1>Confidentialité</h1><p>Ce qui est à vous, ce qui est partagé.</p></header>
    <div class="deux">
      <div class="pile">
        <section class="feuille"><h2>Qui voit quoi</h2>
          <table class="lignes quiquoi"><thead><tr><th></th><th>Vous</th><th>Psychologue</th></tr></thead><tbody>
            <tr><td>Journal</td><td>${t.humeurs.length} entrées</td><td>${u} partagées</td></tr>
            <tr><td>Exercices faits</td><td>${t.pratiques.length}</td><td>${$} partagés</td></tr>
            <tr><td>Préparations de séance</td><td>${t.preparations.length}</td><td>${p} partagées</td></tr>
            <tr><td>Messages et documents</td><td>oui</td><td>oui</td></tr>
            <tr><td>Notes de travail de la psychologue</td><td>non, sur demande écrite</td><td>oui</td></tr>
          </tbody></table>
          <button type="button" class="btn btn--danger-doux" disabled=${!u&&!$} onClick=${()=>d(!0)}>Retirer tout ce que j’ai partagé</button>
        </section>
        <section class="feuille"><h2>Mes préférences</h2>
          <label class="interrupteur"><input type="checkbox" role="switch" checked=${s.conf.partage} onChange=${f=>c({partage:f.target.checked})} /><span>Proposer le partage déjà coché</span></label>
          <${D} libelle="Rappel avant la séance"><select value=${s.conf.rappel} onChange=${f=>c({rappel:f.target.value})}><option value="sms">Par SMS, la veille</option><option value="email">Par e-mail, la veille</option><option value="aucun">Aucun rappel</option></select><//>
          <p class="note">Aucun message n’est réellement envoyé dans cette démonstration.</p>
        </section>
        <section class="feuille"><h2>Mes données</h2>
          <p>Vous pouvez en emporter une copie ou demander leur effacement. Certaines pièces comptables doivent être conservées.</p>
          <div class="actions actions--gauche"><button type="button" class="btn" onClick=${y}>Télécharger une copie</button>
            <button type="button" class="btn" onClick=${()=>{ht(s.id,"patient","Je souhaite l’effacement des données de mon espace. Pouvez-vous me dire ce qui sera conservé ?","Organisation"),M("Demande envoyée au cabinet.")}}>Demander l’effacement</button></div>
        </section>
      </div>
      <div class="pile">
        <form class="feuille" onSubmit=${f=>{f.preventDefault();let{annuler:h}=fn(s.id,{email:n.email.trim(),tel:n.tel.trim(),proche:n.procheNom.trim()?{nom:n.procheNom.trim(),tel:n.procheTel.trim()}:null,prefs:r});M("Coordonnées enregistrées.",h)}}>
          <h2>Mes coordonnées</h2>
          <div class="duo"><${D} libelle="E-mail"><input type="email" required ...${v("email")} /><//><${D} libelle="Téléphone"><input type="tel" required ...${v("tel")} /><//></div>
          <div class="duo"><${D} libelle="Personne à prévenir"><input ...${v("procheNom")} /><//><${D} libelle="Son téléphone"><input type="tel" ...${v("procheTel")} /><//></div>
          <${gt} valeur=${r} changer=${o} />
          <div class="actions"><button class="btn btn--plein">Enregistrer</button></div>
        </form>
        <section class="feuille"><h2>Questions fréquentes</h2>${Ar.map(([f,h])=>i`<details><summary>${f}</summary><p>${h}</p></details>`)}</section>
      </div>
    </div>
    ${l&&i`<${ge} titre="Retirer mes partages" texte="Votre journal et vos exercices restent chez vous ; la psychologue ne les verra plus." action="Tout retirer" danger
      oui=${()=>{t.humeurs.filter(f=>{var h;return(h=f.partage)==null?void 0:h.humeur}).forEach(f=>Bn(f.id,{humeur:!1,mot:!1,contexte:!1})),t.pratiques.filter(f=>f.partage).forEach(f=>Gn(f.id,!1)),M("Tout est redevenu privé.")}} fermer=${()=>d(!1)} />`}`}function wa({etat:e,v:t}){return i`
    <header class="titre-vue"><h1>En cas d’urgence</h1><p>La messagerie du cabinet n’est pas surveillée en continu.</p></header>
    <div class="deux">
      <section class="feuille feuille--nuit numeros"><h2>Appelez maintenant</h2>
        <ul>${Rr.map(([s,n,a])=>i`<li><a href=${"tel:"+s}><b>${s}</b><span><strong>${n}</strong><small>${a}</small></span></a></li>`)}</ul>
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
    </div>`}var Fa=ae(()=>{ce();ve();pe();$e();Je()});var Oa={};Ns(Oa,{Client:()=>co});function uo({etat:e,q:t}){let[s,n]=_(!1),a=re(e,t.serviceId);return i`<section class="feuille feuille--nuit attente-reponse">
    <h2>${{nouvelle:"Votre demande est bien arrivée",refusee:"Votre demande n’a pas pu être retenue",orientee:"Une autre adresse vous conviendra mieux",attente:"Vous êtes sur la liste d’attente",retiree:"Demande retirée"}[t.statut]}</h2>
    <p class="grande-date">${U(G(t.date))}<br /><strong>${T(t.t)}</strong></p>
    <p>${a.nom}, ${Ce[t.mode].toLowerCase()}. ${t.statut==="nouvelle"?"Le créneau vous est réservé jusqu’à la réponse du cabinet, sous deux jours ouvrés.":""}</p>
    ${t.reponse&&i`<blockquote>${t.reponse}</blockquote>`}
    <div class="actions actions--gauche">
      ${t.statut==="nouvelle"?i`<button type="button" class="btn btn--clair" onClick=${()=>n(!0)}>Retirer ma demande</button>
        <a class="btn btn--aube" href="#/gestion/demandes">Voir côté cabinet</a>`:i`<a class="btn btn--aube" href="#/rdv">Choisir un autre créneau</a>`}
    </div>
    ${s&&i`<${ge} titre="Retirer la demande" texte="Le créneau sera libéré." action="Retirer" danger oui=${()=>{let{annuler:o}=Vn(t.id,"retiree");M("Demande retirée.",o)}} fermer=${()=>n(!1)} />`}
  </section>`}function co({section:e="",id:t}){var b;let s=At(),[n,a]=_(!1);te(()=>a(!1),[e]);let r=s.session,o=s.demandes.find(f=>f.id===r.demandeId),l=o&&r.patientId==null&&o.statut!=="acceptee",d=r.patientId||((o==null?void 0:o.statut)==="acceptee"?o.patientId:null)||(l?null:"p1"),c=d?Ms(s,d)||Ms(s,(b=s.patients[0])==null?void 0:b.id):null,u=c?c.messages.filter(f=>f.de==="cabinet"&&!f.lu).length:0,$=c?c.factures.filter(f=>f.statut==="a_regler").length:0,p=e==="urgence"?"urgence":(Oe.find(([f])=>f===e)||Oe[0])[0],v=p==="urgence"?wa:Oe.find(([f])=>f===p)[2],y=([f,h])=>i`<a href=${"#/client"+(f?"/"+f:"")} aria-current=${p===f?"page":null}><span>${h}</span>${f==="messages"&&u?i`<em>${u}</em>`:""}${f==="factures"&&$?i`<em>${$}</em>`:""}</a>`,m=i`<label class="voir-comme"><span>Voir comme</span>
    <select value=${l?"demande":c==null?void 0:c.moi.id} onChange=${f=>Bt(f.target.value==="demande"?{demandeId:r.demandeId,patientId:null}:{demandeId:r.demandeId,patientId:f.target.value})}>
      ${o&&o.statut!=="acceptee"&&i`<option value="demande">${o.prenom} ${o.nom} (demande)</option>`}
      <optgroup label="Trois moments d’un suivi">${s.patients.filter(f=>Rs[f.id]).map(f=>i`<option value=${f.id}>${J(f)}, ${Rs[f.id]}</option>`)}</optgroup>
      <optgroup label="Autres personnes">${s.patients.filter(f=>!Rs[f.id]&&f.statut!=="termine").map(f=>i`<option value=${f.id}>${J(f)}</option>`)}</optgroup>
    </select>
  </label>`;return i`<div class=${"espace espace--"+(p||"accueil")}>
    <aside class="rail">
      <a class="marque" href="#/">Amarelle</a>
      ${m}
      ${c&&i`<nav class="rail__nav" aria-label="Mon espace">${Oe.map(y)}</nav>`}
      <a class="rail__urgence" href="#/client/urgence" aria-current=${p==="urgence"?"page":null}>En cas d’urgence</a>
      <${_t} face="client" dans />
    </aside>
    <header class="barre-haut">
      <a class="marque" href="#/">Amarelle</a>
      <a class="barre-haut__urgence" href="#/client/urgence">Urgence</a>
      ${m}
    </header>
    <main class="espace__contenu">
      ${c?i`<${v} key=${c.moi.id+p} etat=${s} v=${c} id=${t} />`:i`<h1>Bonjour ${o.prenom}</h1><${uo} etat=${s} q=${o} />`}
      <div class="espace__fin">
        <p class="pied__venio">Projet de démonstration conçu par Venio. Entreprise et données fictives.</p>
        <${_t} face="client" dans />
      </div>
    </main>
    ${c&&i`<nav class="pouce" aria-label="Accès rapide">
      ${[Oe[0],Oe[1],Oe[2],Oe[6]].map(([f,h])=>y([f,h.replace("Mes ","").replace("séances","Séances")]))}
      <button type="button" aria-expanded=${n} onClick=${()=>a(!n)}>Plus${$?i`<em>${$}</em>`:""}</button>
      ${n&&i`<div class="pouce__plus">${[Oe[3],Oe[4],Oe[5],Oe[7],Oe[8]].map(y)}<a href="#/client/urgence">En cas d’urgence</a></div>`}
    </nav>`}
  </div>`}var Oe,Rs,Na=ae(()=>{ce();ve();pe();$e();xa();Ca();Sa();Ma();Da();qa();Ta();Fa();Oe=[["","Accueil",_a],["seances","Mes séances",ya],["exercices","Exercices",ja],["journal","Mon journal",Ia],["objectifs","Mon parcours",Aa],["ressources","Lectures",Ra],["messages","Messages",ka],["factures","Factures et documents",Pa],["compte","Confidentialité",za]],Rs={p1:"en cours de suivi",p9:"vient de commencer",p2:"fin de suivi"}});function yt(e,t){let{annuler:s}=mn(e.id,{statut:t});M(t==="honore"?"Séance honorée, facture créée.":t==="absent"?"Absence notée, séance facturée.":"Séance mise à jour.",s)}function en({etat:e,id:t,fermer:s}){let n=e.rdv.find(m=>m.id===t),[a,r]=_(n==null?void 0:n.date),[o,l]=_(n==null?void 0:n.t),[d,c]=_(!1);if(!n)return null;let u=Z(e,n.patientId),$=re(e,n.serviceId),p=a!==n.date||o!==n.t,v=p?je(e,a,o,n.dur,{saufRdv:n.id}):null,y=be(n);return i`<${me} titre=${J(u)} fermer=${s}>
    <p><strong>${U(G(n.date))} à ${T(n.t)}</strong><br />${$.nom}, ${fe(n.dur)}, ${F($.prix)}. <span class=${"etat etat--"+n.statut}>${Ds[n.statut]}</span></p>
    <div class="bascule" role="group" aria-label="Lieu">
      <button type="button" aria-pressed=${n.mode==="cabinet"} onClick=${()=>{mn(n.id,{mode:"cabinet"}),M("Séance au cabinet.")}}>Au cabinet</button>
      <button type="button" aria-pressed=${n.mode==="distance"} onClick=${()=>{mn(n.id,{mode:"distance"}),M("Séance à distance.")}}>À distance</button>
    </div>
    ${n.statut==="prevu"&&i`<fieldset class="bloc">
      <legend>Déplacer</legend>
      <div class="duo">
        <${D} libelle="Jour"><input type="date" value=${a} onInput=${m=>m.target.value&&r(m.target.value)} /><//>
        <${D} libelle="Heure"><input type="time" step="900" value=${ct(o)} onInput=${m=>m.target.value&&l(St(m.target.value))} /><//>
      </div>
      ${v&&i`<p class="champ__erreur" role="alert">${v}</p>`}
      <button type="button" class="btn btn--plein" disabled=${!p||!!v} onClick=${()=>{let{annuler:m}=pn(n.id,a,o);M(`Déplacée au ${G(a)} à ${T(o)}.`,m),s()}}>Déplacer la séance</button>
    </fieldset>`}
    <div class="actions actions--gauche">
      ${n.statut==="prevu"&&y&&i`<button type="button" class="btn btn--plein" onClick=${()=>{yt(n,"honore"),s()}}>Marquer honorée</button>
        <button type="button" class="btn" onClick=${()=>{yt(n,"absent"),s()}}>Absence</button>`}
      ${n.statut!=="prevu"&&i`<button type="button" class="btn" onClick=${()=>{yt(n,"prevu"),s()}}>Remettre à « prévue »</button>`}
      ${n.statut==="prevu"&&i`<button type="button" class="btn btn--danger-doux" onClick=${()=>c(!0)}>Annuler la séance</button>`}
      <a class="lien" href=${"#/gestion/patients/"+u.id} onClick=${s}>Ouvrir le dossier</a>
    </div>
    ${d&&i`<${ge} titre="Annuler la séance" texte="Elle sera annulée sans frais à l’initiative du cabinet et le créneau libéré." action="Annuler la séance" danger
      oui=${()=>{let{annuler:m}=mn(n.id,{statut:"annule"});M("Séance annulée. Le créneau est libre.",m),s()}} fermer=${()=>c(!1)} />`}
  <//>`}function tn({etat:e,depart:t={},fermer:s}){var d;let[n,a]=_({patientId:t.patientId||((d=e.patients[0])==null?void 0:d.id),serviceId:t.serviceId||"suivi",date:t.date||R(),t:t.t??540,mode:t.mode||"cabinet"}),r=re(e,n.serviceId),o=je(e,n.date,n.t,r.duree),l=c=>({value:n[c],onChange:u=>a({...n,[c]:u.target.value})});return i`<${me} titre="Nouvelle séance" fermer=${s}>
    <form onSubmit=${c=>{if(c.preventDefault(),o)return;let{annuler:u}=dn(n);M("Séance ajoutée.",u),s()}}>
      <${D} libelle="Patient"><select ...${l("patientId")}>${[...e.patients].sort((c,u)=>c.nom.localeCompare(u.nom)).map(c=>i`<option value=${c.id}>${J(c)}</option>`)}</select><//>
      <div class="duo">
        <${D} libelle="Séance"><select ...${l("serviceId")}>${e.services.map(c=>i`<option value=${c.id}>${c.nom}, ${fe(c.duree)}</option>`)}</select><//>
        <${D} libelle="Lieu"><select ...${l("mode")}><option value="cabinet">Au cabinet</option><option value="distance">À distance</option></select><//>
        <${D} libelle="Jour"><input type="date" value=${n.date} onInput=${c=>c.target.value&&a({...n,date:c.target.value})} /><//>
        <${D} libelle="Heure"><input type="time" step="900" value=${ct(n.t)} onInput=${c=>c.target.value&&a({...n,t:St(c.target.value)})} /><//>
      </div>
      ${o&&i`<p class="champ__erreur" role="alert">${o}</p>`}
      <div class="actions"><button type="button" class="btn" onClick=${s}>Retour</button><button class="btn btn--plein" disabled=${!!o}>Ajouter la séance</button></div>
    </form>
  <//>`}var Ds,es=ae(()=>{ce();ve();pe();$e();Ds={prevu:"Prévue",honore:"Honorée",absent:"Absence",annule:"Annulée",annule_tardif:"Annulée tard"}});function nn(e,t){let s=r=>{let o=String(r??"");return/[";\n]/.test(o)||/^[=+\-@]/.test(o)?`"${o.replace(/"/g,'""').replace(/^([=+\-@])/,"’$1")}"`:o},n=URL.createObjectURL(new Blob(["\uFEFF"+t.map(r=>r.map(s).join(";")).join(`
`)],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=n,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3),M(`${t.length-1} lignes exportées.`)}var qt,Pt,ts,Tt=ae(()=>{ce();$e();qt=()=>i`<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,Pt=()=>i`<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,ts=({valeur:e})=>i`<span class=${"intensite intensite--"+e} title=${`Charge émotionnelle ${["légère","soutenue","forte"][e-1]}`} role="img" aria-label=${`Charge ${["légère","soutenue","forte"][e-1]}`}><i></i><i></i><i></i></span>`});function ks({etat:e,rdv:t,fini:s}){let n=e.notes.find(m=>m.rdvId===t.id),a=e.syntheses.find(m=>m.rdvId===t.id),[r,o]=_({theme:(n==null?void 0:n.theme)||"",observe:(n==null?void 0:n.observe)||"",suite:(n==null?void 0:n.suite)||""}),[l,d]=_({texte:(a==null?void 0:a.texte)||"",aFaire:(a==null?void 0:a.aFaire)||""}),[c,u]=_(!1),$=Z(e,t.patientId),p=e.notes.filter(m=>m.patientId===t.patientId&&m.date<t.date).sort((m,b)=>b.date.localeCompare(m.date))[0],v=(m,b,f)=>({value:m[f],onInput:h=>b({...m,[f]:h.target.value})});function y(m){if(m.preventDefault(),!r.theme.trim())return;let{annuler:b}=Ur($.id,t.id,{theme:r.theme.trim(),observe:r.observe.trim(),suite:r.suite.trim()},n==null?void 0:n.id);(l.texte.trim()!==((a==null?void 0:a.texte)||"")||l.aFaire.trim()!==((a==null?void 0:a.aFaire)||""))&&Hr($.id,t.id,l.texte.trim(),l.aFaire.trim()),M("Note enregistrée.",b),s==null||s()}return i`<form class="note-seance" onSubmit=${y}>
    <header><h2>${J($)}</h2><p>${U(G(t.date))} à ${T(t.t)} · ${re(e,t.serviceId).nom}</p></header>
    ${p&&i`<p class="rappel"><b>La fois précédente, à suivre :</b> ${p.suite}</p>`}
    <fieldset class="bloc-prive">
      <legend><${qt} /> Note privée, pour vous seule</legend>
      <${D} libelle="Thème de la séance"><input ...${v(r,o,"theme")} /><//>
      <${D} libelle="Ce que j’ai observé et travaillé"><textarea rows="4" ...${v(r,o,"observe")}></textarea><//>
      <${D} libelle="À suivre"><input ...${v(r,o,"suite")} /><//>
    </fieldset>
    <fieldset class="bloc-partage">
      <legend><${Pt} /> Ce qu’on retient, visible dans son espace (facultatif)</legend>
      <${D} libelle="En une ou deux phrases"><textarea rows="2" ...${v(l,d,"texte")}></textarea><//>
      <${D} libelle="À essayer d’ici la prochaine fois"><input ...${v(l,d,"aFaire")} /><//>
    </fieldset>
    <div class="actions">${n&&i`<button type="button" class="btn btn--danger-doux" onClick=${()=>u(!0)}>Supprimer la note</button>`}<button class="btn btn--plein" disabled=${!r.theme.trim()}>Enregistrer la note</button></div>
    ${c&&i`<${ge} titre="Supprimer la note" texte="La note privée sera effacée du dossier." action="Supprimer" danger oui=${()=>{let{annuler:m}=Jr(n.id);M("Note supprimée.",m),s==null||s()}} fermer=${()=>u(!1)} />`}
  </form>`}function Va({etat:e,id:t}){let s=hn(e),n=e.notes.slice().sort((o,l)=>l.date.localeCompare(o.date)).slice(0,12),a=e.rdv.find(o=>o.id===t)||(matchMedia("(min-width: 900px)").matches?s[0]||e.rdv.find(o=>{var l;return o.id===((l=n[0])==null?void 0:l.rdvId)}):null),r=(o,l)=>{let d=Z(e,o.patientId);return i`<li><a href=${"#/gestion/notes/"+o.id} aria-current=${(a==null?void 0:a.id)===o.id?"true":null}><span class="pastille">${Re(d)}</span><span><b>${J(d)}</b><small>${l}</small></span></a></li>`};return i`
    <header class="g-tete"><div><h1>Notes de séance</h1><p>${s.length?`${s.length} séance${s.length>1?"s":""} à compléter sur les quatorze derniers jours`:"Tout est à jour"}</p></div></header>
    <div class=${"maitre"+(t?" maitre--ouvert":"")}>
      <div class="maitre__liste panneau-g">
        <h2>À compléter</h2>
        ${s.length?i`<ul>${s.map(o=>r(o,`${U(K(o.date))}, ${T(o.t)}${Se(o.date)?` · il y a ${Se(o.date)} j`:" · aujourd’hui"}`))}</ul>`:i`<p class="vide">Rien en attente.</p>`}
        <h2>Écrites récemment</h2>
        <ul>${n.map(o=>{let l=e.rdv.find(d=>d.id===o.rdvId);return l&&r(l,`${U(K(l.date))} · ${o.theme}`)})}</ul>
      </div>
      <div class="maitre__detail panneau-g">
        ${a?i`<a class="maitre__retour lien" href="#/gestion/notes">‹ Toutes les notes</a><${ks} key=${a.id} etat=${e} rdv=${a} fini=${()=>Me("#/gestion/notes")} />`:i`<p class="vide">Choisissez une séance.</p>`}
      </div>
    </div>`}var hn,ns=ae(()=>{ce();ve();pe();$e();Tt();hn=e=>{let t=new Set(e.notes.map(n=>n.rdvId)),s=A(R(),-14);return e.rdv.filter(n=>n.statut==="honore"&&n.date>=s&&!t.has(n.id)).reverse()}});function po(e){let t=n=>{let a=Z(e,n);return a?J(a):""};return[...e.messages.filter(n=>n.de==="patient").map(n=>({d:n.date,t:`${t(n.patientId)} a écrit`,h:"#/gestion/messages/"+n.patientId})),...ft(e.factures).filter(n=>n.moyen!=="Espèces").map(n=>({d:n.date,t:`${t(n.f.patientId)} a réglé ${F(n.montant)}`,h:"#/gestion/factures"})),...e.demandes.map(n=>({d:n.creeLe,t:`Demande de ${n.prenom} ${n.nom}`,h:"#/gestion/demandes/"+n.id})),...e.documents.filter(n=>n.signeLe&&n.type==="cadre").map(n=>({d:n.signeLe,t:`${t(n.patientId)} a signé le cadre`,h:`#/gestion/patients/${n.patientId}/documents`})),...e.humeurs.filter(n=>Xn(n)).map(n=>({d:n.date,t:`${t(n.patientId)} a partagé son humeur : ${Wt(n.valeur).toLowerCase()}`,h:`#/gestion/patients/${n.patientId}/partage`})),...e.pratiques.filter(n=>n.partage).map(n=>({d:n.date,t:`${t(n.patientId)} a fait un exercice`,h:`#/gestion/patients/${n.patientId}/partage`}))].filter(n=>n.d<=R()).sort((n,a)=>a.d.localeCompare(n.d)).slice(0,8)}function mo({etat:e}){let[t,s]=_(""),n=e.taches.slice().sort((a,r)=>a.faite-r.faite||a.echeance.localeCompare(r.echeance));return i`<section class="carte-g">
    <h2>Mes tâches</h2>
    <ul class="taches">${n.map(a=>{var r;return i`<li class=${a.faite?"faite":""}>
      <label><input type="checkbox" checked=${a.faite} onChange=${o=>oa(a.id,{faite:o.target.checked})} /><span>${a.texte}<small class=${!a.faite&&a.echeance<R()?"passee":""}>${U(de(a.echeance))}${a.patientId?` · ${(r=Z(e,a.patientId))==null?void 0:r.prenom}`:""}</small></span></label>
      <button type="button" class="lien lien--doux" aria-label=${`Supprimer la tâche ${a.texte}`} onClick=${()=>{let{annuler:o}=la(a.id);M("Tâche supprimée.",o)}}>×</button>
    </li>`})}</ul>
    <form class="ajout" onSubmit=${a=>{a.preventDefault(),t.trim()&&(ia(t.trim(),R()),s(""))}}><input aria-label="Nouvelle tâche" placeholder="Ajouter pour aujourd’hui" value=${t} onInput=${a=>s(a.target.value)} /><button class="btn" disabled=${!t.trim()}>Ajouter</button></form>
  </section>`}function Ua({etat:e}){let[t,s]=_(null),[n,a]=_(!1),r=R(),o=r;for(let g=0;g<7&&!we(e,o).liste.length;g++)o=A(o,1);let l=we(e,o),d=ut(),c=o===r?l.liste.find(g=>Le(g)>d):l.liste[0],u=A(o,1);for(let g=0;g<7&&!we(e,u).liste.length;g++)u=A(u,1);let $=we(e,u).liste,p=(e.blocs||[]).filter(g=>g.date===o),v=[...l.liste.map(g=>({t:g.t,a:g})),...p.map(g=>({t:g.t,b:g}))].sort((g,I)=>g.t-I.t),y=e.rdv.filter(g=>g.statut==="prevu"&&be(g)).slice(-6),m=e.demandes.filter(g=>g.statut==="nouvelle").sort((g,I)=>g.creeLe.localeCompare(I.creeLe)),b=e.messages.filter(g=>g.de==="patient"&&!g.lu).sort((g,I)=>(I.sujet==="Entre deux séances")-(g.sujet==="Entre deux séances")),f=hn(e),h=Tn(e.factures),L=e.factures.filter(mt),j=e.rdv.filter(g=>!Ye(g)&&g.date>r&&g.date<=A(r,21)&&e.attente.length&&!e.rdv.some(I=>I.date===g.date&&Ye(I)&&I.t<Le(g)&&I.t+I.dur>g.t)).slice(0,2),O=({a:g})=>{let I=Z(e,g.patientId),z=e.preparations.find(q=>q.rdvId===g.id&&q.partage),Y=e.notes.filter(q=>q.patientId===I.id&&q.date<g.date).sort((q,H)=>H.date.localeCompare(q.date))[0];return i`<li class=${"jour__seance "+g.mode+((c==null?void 0:c.id)===g.id?" prochaine":"")}>
      <time>${T(g.t)}<small>${T(Le(g))}</small></time>
      <button type="button" class="jour__qui" onClick=${()=>s(g.id)}>
        <span class="pastille">${Re(I)}</span>
        <span><b>${J(I)} <${ts} valeur=${I.intensite||2} /></b><small>${re(e,g.serviceId).nom} · ${Ce[g.mode].toLowerCase()}</small></span>
      </button>
      ${g.statut==="prevu"&&o===r&&be(g)?i`<span class="liste__actions"><button type="button" class="btn btn--petit btn--plein" onClick=${()=>yt(g,"honore")}>Honorée</button><button type="button" class="btn btn--petit" onClick=${()=>yt(g,"absent")}>Absence</button></span>`:g.statut==="honore"?i`<a class="btn btn--petit" href=${"#/gestion/notes/"+g.id}>${e.notes.some(q=>q.rdvId===g.id)?"Note écrite":"Écrire la note"}</a>`:g.statut!=="prevu"?i`<span class="etat etat--absent">Absence</span>`:(c==null?void 0:c.id)===g.id?i`<span class="etat etat--suite">Prochaine</span>`:i`<span></span>`}
      ${((Y==null?void 0:Y.suite)||z)&&i`<div class="jour__memo">
        ${(Y==null?void 0:Y.suite)&&i`<p><b>À suivre :</b> ${Y.suite}</p>`}
        ${z&&i`<p class="jour__prep"><${Pt} /> <b>${I.prenom} prépare :</b> ${z.texte}</p>`}
      </div>`}
    </li>`};return i`
    <header class="g-tete">
      <div><h1>${o===r?"Aujourd’hui":"Prochaine journée"}</h1>
        <p>${U(G(o))} · ${l.liste.length} séance${l.liste.length>1?"s":""}, ${l.minutes?fe(l.minutes):"0 min"} de consultation</p></div>
      <button type="button" class="btn btn--plein" onClick=${()=>a(!0)}>Nouvelle séance</button>
    </header>
    <div class="jour">
      <section class="carte-g jour__fil" aria-label="Déroulé de la journée">
        ${!v.length&&i`<p class="vide">Aucune séance prévue.</p>`}
        <ol>${v.map((g,I)=>{let z=I?v[I-1].a?Le(v[I-1].a):v[I-1].b.t+v[I-1].b.dur:null,Y=z!=null?g.t-z:0;return i`${Y>=30&&i`<li class="jour__pause" style=${{"--h":Math.min(3,Y/60)}}>Pause de ${fe(Y)}</li>`}
            ${g.a?O(g):i`<li class="jour__bloc"><time>${T(g.b.t)}</time><span><b>${g.b.titre}</b><small>${fe(g.b.dur)} · ${g.b.lieu||"au cabinet"}</small></span></li>`}`})}</ol>
        ${$.length>0&&i`<div class="jour__ensuite">
          <h2>Ensuite, ${de(u)==="demain"?"demain":G(u)}</h2>
          <ul class="liste liste--fine">${$.map(g=>i`<li><span><time>${T(g.t)}</time><button type="button" class="lien" onClick=${()=>s(g.id)}>${J(Z(e,g.patientId))}</button></span><span class="note">${Ce[g.mode].toLowerCase()}</span></li>`)}</ul>
        </div>`}
      </section>

      <section class="carte-g jour__taches" aria-label="À traiter">
        <h2>À traiter</h2>
        ${b.map(g=>i`<article class=${"tache"+(g.sujet==="Entre deux séances"?" tache--forte":"")}>
          <div><b>${J(Z(e,g.patientId))}</b><small>${g.sujet} · ${de(g.date)}</small><small class="coupe">${g.texte}</small></div>
          <a class="btn btn--petit" href=${"#/gestion/messages/"+g.patientId}>Répondre</a></article>`)}
        ${m.map(g=>i`<article class="tache">
          <div><b>Demande de ${g.prenom} ${g.nom}</b><small>${Se(g.creeLe)?`il y a ${Se(g.creeLe)} j`:"aujourd’hui"} · ${he(g.date)} à ${T(g.t)}</small></div>
          <a class="btn btn--petit btn--plein" href=${"#/gestion/demandes/"+g.id}>Traiter</a></article>`)}
        ${y.length>0&&i`<article class="tache tache--liste"><b>Séances à pointer (${y.length})</b>
          ${y.map(g=>i`<div class="tache__ligne"><span>${J(Z(e,g.patientId))}, ${T(g.t)}</span><span class="liste__actions"><button type="button" class="lien" onClick=${()=>yt(g,"honore")}>Honorée</button><button type="button" class="lien lien--doux" onClick=${()=>yt(g,"absent")}>Absence</button></span></div>`)}</article>`}
        ${f.length>0&&i`<article class="tache"><div><b>${f.length} note${f.length>1?"s":""} à compléter</b><small class="coupe">${f.slice(0,3).map(g=>Z(e,g.patientId).prenom).join(", ")}</small></div><a class="btn btn--petit" href="#/gestion/notes">Écrire</a></article>`}
        ${j.map(g=>i`<article class="tache"><div><b>Créneau libéré ${de(g.date)} à ${T(g.t)}</b><small>${e.attente.length} personnes en attente</small></div><a class="btn btn--petit" href="#/gestion/attente">Proposer</a></article>`)}
        ${L.length>0&&i`<article class="tache"><div><b>${L.length} facture${L.length>1?"s":""} en retard</b><small>${F(L.reduce((g,I)=>g+ue(I),0))} depuis plus de 15 jours</small></div>
          <button type="button" class="btn btn--petit" onClick=${()=>{sessionStorage.setItem("amarelle-filtre","retard"),Me("#/gestion/factures")}}>Voir</button></article>`}
      </section>

      <div class="pile jour__cote">
        <a class="carte-g argent-jour" href="#/gestion/pilotage"><span>Encaissé ce mois</span><b>${F(h.encaisseMois)}</b><span>En attente ${F(h.attente)}</span></a>
        <${mo} etat=${e} />
        <section class="carte-g"><h2>Activité récente</h2><ol class="activite">${po(e).map(g=>i`<li><a href=${g.h}><span>${g.t}</span><time>${de(g.d)}</time></a></li>`)}</ol></section>
      </div>
    </div>
    ${t&&i`<${en} key=${t} etat=${e} id=${t} fermer=${()=>s(null)} />`}
    ${n&&i`<${tn} etat=${e} depart=${{date:o}} fermer=${()=>a(!1)} />`}`}var Ja=ae(()=>{ce();ve();pe();$e();es();ns();Tt();Pe()});function Ha({etat:e,id:t}){var Q;let s=()=>{let x=R();return Vt(lt(x)===0?A(x,1):x)},[n,a]=_(s),[r,o]=_(()=>{let x=lt(R());return x===0?0:x-1}),[l,d]=_(null),[c,u]=_(null),[$,p]=_(t||""),[v,y]=_(null),m=tt(null),b=tt(!1),f=[0,1,2,3,4,5].map(x=>A(n,x)),h=f.map(x=>we(e,x)),L=h.reduce((x,k)=>x+k.minutes,0),j=h.reduce((x,k)=>x+k.capacite,0),O=h.reduce((x,k)=>x+k.liste.length,0),g=h.reduce((x,k)=>x+k.liste.filter(w=>w.mode==="distance").length,0),I=x=>we(e,x).liste.reduce((k,w)=>k+(Z(e,w.patientId).intensite||2),0),z=x=>(Z(e,x.patientId).intensite||2)===3,Y=x=>x.filter((k,w)=>w&&z(k)&&z(x[w-1])&&k.t-Le(x[w-1])<=40),[q,H]=_(null),N=f.filter(x=>x>R()&&pt(e,x).length&&!e.reglages.fermetures.includes(x)).slice().sort((x,k)=>I(k)-I(x)),ee=null;if(N.length>1&&I(N[0])>=8&&I(N[0])-I(N.at(-1))>=4){let x=N[0],k=we(e,x).liste.filter(w=>w.statut==="prevu").sort((w,ie)=>(Z(e,ie.patientId).intensite||2)-(Z(e,w.patientId).intensite||2));for(let w of N.slice(1).reverse()){for(let ie of k){let oe=Z(e,ie.patientId).prefs;if(lt(w)===6&&!oe.jours.includes(6))continue;let P=It(e,oe,ie.dur,{depuis:w,jours:1,n:3}).sort((W,Ie)=>Math.abs(W.t-ie.t)-Math.abs(Ie.t-ie.t))[0];if(P){ee={a:ie,de:x,...P};break}}if(ee)break}}let ne=O?f.slice().sort((x,k)=>I(k)-I(x))[0]:null,ye=h.reduce((x,k)=>x+Y(k.liste).length,0),Te=x=>new Intl.DateTimeFormat("fr-FR",{weekday:"long"}).format(le(x)),ke=$.startsWith("w")?e.attente.find(x=>x.id===$):Z(e,$),et=ke&&!$.startsWith("w")?(Q=e.rdv.filter(x=>x.patientId===ke.id).at(-1))==null?void 0:Q.serviceId:null,Ge=ke&&re(e,$.startsWith("w")?ke.serviceId:et&&et!=="premier"?et:"suivi"),wt=ke?It(e,ke.prefs,Ge.duree,{depuis:n<R()?R():n,jours:13,n:6}):[];function sn(x){try{if($.startsWith("w")){let{annuler:k}=Jn($,x.date,x.t);M(`Place réservée à ${ke.prenom} ${G(x.date)} à ${T(x.t)}, message envoyé.`,k)}else{let{annuler:k}=dn({patientId:$,date:x.date,t:x.t,serviceId:Ge.id,mode:ke.prefs.mode});M(`Séance posée ${G(x.date)} à ${T(x.t)}.`,k)}p(""),a(Vt(x.date)),o(Math.min(5,lt(x.date)-1))}catch(k){M(k.message)}}function C(x,k){if(b.current=!1,x.pointerType==="touch"||k.statut!=="prevu"||x.button!==0)return;let w=x.currentTarget.getBoundingClientRect(),ie=x.clientY-w.top,oe=x.clientX,P=x.clientY,W=null,Ie=Ae=>{if(!W&&Math.hypot(Ae.clientX-oe,Ae.clientY-P)<6)return;let Ct=[...m.current.querySelectorAll(".col")].find(_i=>{let Os=_i.getBoundingClientRect();return Ae.clientX>=Os.left&&Ae.clientX<Os.right});if(!Ct)return;let gi=Ct.getBoundingClientRect(),ws=Math.min(qs-k.dur,Math.max(bn,Math.round((bn+(Ae.clientY-gi.top-ie)/Ke)/15)*15)),Fs=Ct.dataset.date;W={id:k.id,date:Fs,t:ws,dur:k.dur,erreur:je(e,Fs,ws,k.dur,{saufRdv:k.id})},y(W)},at=()=>{if(removeEventListener("pointermove",Ie),removeEventListener("pointerup",at),removeEventListener("pointercancel",at),y(null),!W||(b.current=!0,W.date===k.date&&W.t===k.t))return;if(W.erreur)return M(W.erreur);let{annuler:Ae}=pn(k.id,W.date,W.t);M(`Déplacée au ${G(W.date)} à ${T(W.t)}. Le patient est prévenu.`,Ae)};addEventListener("pointermove",Ie),addEventListener("pointerup",at),addEventListener("pointercancel",at)}function E(x,k){if(b.current){b.current=!1;return}if(x.target!==x.currentTarget&&!x.target.classList.contains("col__ouvert"))return;let w=x.currentTarget.getBoundingClientRect(),ie=Math.round((bn+(x.clientY-w.top)/Ke-25)/30)*30;u({date:k,t:Math.max(540,ie)})}let V=[...e.patients].sort((x,k)=>x.nom.localeCompare(k.nom)),B=[];for(let x=9;x<=19;x++)B.push(x*60);return i`
    <header class="g-tete">
      <div>
        <h1>Semaine équilibrée</h1>
        <p>${he(f[0])} au ${he(f[5])} · ${O} séances, ${fe(L)||"0 min"} · ${j?Math.round(L/j*100):0}\u00a0% de l’ouverture · ${g} à distance</p>
      </div>
      <div class="g-outils">
        <button type="button" class="rond" aria-label="Semaine précédente" onClick=${()=>a(A(n,-7))}>‹</button>
        <button type="button" class="btn" onClick=${()=>{a(s())}}>Cette semaine</button>
        <button type="button" class="rond" aria-label="Semaine suivante" onClick=${()=>a(A(n,7))}>›</button>
        <button type="button" class="btn" onClick=${()=>H({date:f.find(x=>x>=R())||f[0],t:780,dur:60,type:"ecriture",titre:"Temps pour soi",lieu:""})}>Réserver un temps</button>
        <button type="button" class="btn btn--plein" onClick=${()=>u({date:f.find(x=>x>=R())||f[0],t:540})}>Nouvelle séance</button>
      </div>
    </header>

    <div class="proposer">
      <label><span>Trouver un créneau pour</span>
        <select value=${$} onChange=${x=>p(x.target.value)}>
          <option value="">Choisir une personne…</option>
          <optgroup label="Liste d’attente">${e.attente.map(x=>i`<option value=${x.id}>${x.prenom} ${x.nom}</option>`)}</optgroup>
          <optgroup label="Patients">${V.map(x=>i`<option value=${x.id}>${J(x)}</option>`)}</optgroup>
        </select>
      </label>
      ${ke&&i`<p class="proposer__prefs">Préfère ${ke.prefs.jours.map(x=>ze[x]).join(" ou ")||"tous les jours"}, ${dt[ke.prefs.moment].toLowerCase()}, ${ke.prefs.mode==="cabinet"?"au cabinet":"à distance"}.</p>
        <div class="proposer__liste">
          ${wt.map(x=>i`<button type="button" class="proposition" onClick=${()=>sn(x)}>
            <b>${U(jt(x.date))} ${le(x.date).getDate()} · ${T(x.t)}</b><small>${x.raisons.join(", ")||"libre"}</small>
          </button>`)}
          ${!wt.length&&i`<span class="vide">Aucun créneau libre sur la période.</span>`}
        </div>`}
    </div>

    ${!ee&&ne&&i`<p class="lecture-semaine"><b>${U(Te(ne))}</b> porte le plus : ${we(e,ne).liste.length} séances. ${ye?`${ye} enchaînement${ye>1?"s":""} de deux séances lourdes à desserrer.`:"Aucune séance lourde n’en suit une autre."} ${h.filter(x=>x.pauses.some(([k,w])=>w-k>=45)).length} jours gardent une vraie pause.</p>`}
    ${ee&&i`<div class="equilibre">
      <p><b>${U(G(ee.de))} est votre journée la plus lourde</b> (${we(e,ee.de).liste.length} séances). Déplacer ${J(Z(e,ee.a.patientId))} de ${T(ee.a.t)} au ${G(ee.date)} à ${T(ee.t)} répartirait la semaine.</p>
      <button type="button" class="btn btn--petit" onClick=${()=>{let{annuler:x}=pn(ee.a.id,ee.date,ee.t);M("Séance déplacée, la personne est prévenue. Vérifiez que cela lui convient.",x)}}>Déplacer et prévenir</button>
    </div>`}

    <div class="jours-onglets" role="group" aria-label="Jour affiché">
      ${f.map((x,k)=>i`<button type="button" aria-pressed=${k===r} onClick=${()=>o(k)}><span>${jt(x)}</span><b>${le(x).getDate()}</b><i style=${{"--c":Math.min(1,h[k].taux)}}></i></button>`)}
    </div>

    <div class="semaine" ref=${m} style=${{"--haut":`${Be(qs)}px`}}>
      <div class="heures-col" aria-hidden="true">${B.map(x=>i`<span style=${{top:`${Be(x)}px`}}>${T(x)}</span>`)}</div>
      ${f.map((x,k)=>{let w=h[k],ie=e.rdv.filter(P=>P.date===x&&!Ye(P)),oe=e.demandes.filter(P=>P.date===x&&P.statut==="nouvelle");return i`<div class=${"jourcol"+(k===r?" actif":"")+(x===R()?" auj":"")}>
          <div class="jourcol__tete">
            <span><b>${U(jt(x))} ${le(x).getDate()}</b></span>
            <div class=${"charge"+(w.taux>.7?" charge--forte":"")} role="img" aria-label=${`Charge : ${w.liste.length} séances, ${fe(w.minutes)||"aucune"}`}><i style=${{width:`${Math.min(100,w.taux*100)}%`}}></i></div>
            <small>${w.liste.length?`${w.liste.length} · ${fe(w.minutes)}`:e.reglages.fermetures.includes(x)?"fermé":"libre"}${Y(w.liste).length?i`<em>2 lourdes à la suite</em>`:w.serieMax>=3?i`<em>${w.serieMax} à la suite</em>`:""}</small>
            <span class="emotion" role="img" aria-label=${`Charge émotionnelle ${I(x)}`} title="Charge émotionnelle du jour">${w.liste.map(P=>i`<i class=${"e"+(Z(e,P.patientId).intensite||2)}></i>`)}</span>
          </div>
          <div class="col" data-date=${x} onClick=${P=>E(P,x)}>
            ${(e.reglages.fermetures.includes(x)?[]:pt(e,x)).map(([P,W])=>i`<span class="col__ouvert" style=${{top:`${Be(P)}px`,height:`${(W-P)*Ke}px`}}></span>`)}
            ${B.map(P=>i`<span class="col__trait" style=${{top:`${Be(P)}px`}}></span>`)}
            ${w.pauses.filter(([P,W])=>W-P>=40).map(([P,W])=>i`<span class="pause" style=${{top:`${Be(P)+3}px`,height:`${(W-P)*Ke-6}px`}}>pause ${fe(W-P)}</span>`)}
            ${x===R()&&ut()>bn&&ut()<qs&&i`<span class="col__maintenant" style=${{top:`${Be(ut())}px`}}></span>`}
            ${w.liste.map(P=>{let W=Z(e,P.patientId);return i`<button type="button" class=${`rdv-bloc ${P.mode} ${P.statut}${(v==null?void 0:v.id)===P.id?" en-main":""}`} style=${{top:`${Be(P.t)}px`,height:`${P.dur*Ke-2}px`}}
                aria-label=${`${J(W)}, ${G(P.date)} à ${T(P.t)}, ${P.mode==="distance"?"à distance":"au cabinet"}`}
                onPointerDown=${Ie=>C(Ie,P)} onClick=${()=>{b.current?b.current=!1:d(P.id)}}>
                <b><i class=${"pt-int e"+(W.intensite||2)}></i>${W.prenom} ${W.nom[0]}.</b><small>${T(P.t)}${P.mode==="distance"?" · visio":""}${P.serviceId==="couple"?" · couple":P.serviceId==="premier"?" · 1re":""}</small>
              </button>`})}
            ${(e.blocs||[]).filter(P=>P.date===x).map(P=>i`<button type="button" class=${"bloc-temps "+P.type} style=${{top:`${Be(P.t)}px`,height:`${P.dur*Ke-2}px`}} title=${`${P.titre}, ${P.lieu}`} onClick=${W=>{W.stopPropagation(),H(P)}}><b>${P.titre}</b><small>${T(P.t)}</small></button>`)}
            ${oe.map(P=>i`<a class="rdv-bloc demande" href="#/gestion/demandes" style=${{top:`${Be(P.t)}px`,height:`${P.dur*Ke-2}px`}}><b>${P.prenom} ${P.nom[0]}.</b><small>à confirmer</small></a>`)}
            ${(v==null?void 0:v.date)===x&&i`<span class=${"fantome"+(v.erreur?" impossible":"")} style=${{top:`${Be(v.t)}px`,height:`${v.dur*Ke-2}px`}}>${T(v.t)}</span>`}
            ${wt.filter(P=>P.date===x).map(P=>i`<button type="button" class="creneau-propose" style=${{top:`${Be(P.t)}px`,height:`${Ge.duree*Ke-2}px`}} onClick=${()=>sn(P)}>Proposé · ${T(P.t)}</button>`)}
          </div>
        </div>`})}
    </div>
    <p class="legende-semaine"><span><i class="cabinet"></i> au cabinet</span><span><i class="distance"></i> à distance</span><span><i class="demande"></i> à confirmer</span><span><i class="temps"></i> temps réservé</span><span><i class="pt-int e3"></i> séance lourde</span><span>Pause minimale : ${e.reglages.pause}\u00a0min.</span><span class="seul-souris">Glissez une séance pour la déplacer.</span></p>

    <section class="horizon" aria-label="Charge sur dix semaines">
      <h2>Dix semaines</h2>
      <div>${Array.from({length:10},(x,k)=>A(Vt(R()),(k-4)*7)).map(x=>{let k=[0,1,2,3,4,5].map(oe=>A(x,oe)),w=k.reduce((oe,P)=>oe+we(e,P).minutes,0)/60,ie=k.reduce((oe,P)=>oe+I(P),0);return i`<button type="button" aria-pressed=${x===n} onClick=${()=>a(x)} aria-label=${`Semaine du ${he(x)} : ${w.toFixed(0)} heures`}>
          <span><i class="h" style=${{height:`${w*3}px`}}></i><i class="w" style=${{height:`${ie*1.4}px`}}></i></span><b>${w.toFixed(0)} h</b><small>${he(x)}</small></button>`})}</div>
      <p class="note"><i class="cle cle--sommeil"></i> heures de séance <i class="cle cle--aube"></i> charge émotionnelle. Au-delà de la quatrième semaine, l’agenda se remplit encore.</p>
    </section>

    ${q&&i`<${me} titre=${q.id?q.titre:"Réserver un temps"} fermer=${()=>H(null)}>
      ${q.id?i`<p>${U(G(q.date))} à ${T(q.t)}, ${fe(q.dur)}. ${q.lieu}</p>
        <div class="actions"><button type="button" class="btn" onClick=${()=>H(null)}>Fermer</button><button type="button" class="btn btn--danger-doux" onClick=${()=>{let{annuler:x}=fa(q.id);H(null),M("Créneau libéré.",x)}}>Libérer ce créneau</button></div>`:i`<form onSubmit=${x=>{x.preventDefault();try{let{annuler:k}=ma(q);H(null),M("Temps réservé : aucune séance ne pourra s’y poser.",k)}catch(k){M(k.message)}}}>
          <${D} libelle="Intitulé"><input required value=${q.titre} onInput=${x=>H({...q,titre:x.target.value})} /><//>
          <div class="duo">
            <${D} libelle="Nature"><select value=${q.type} onChange=${x=>H({...q,type:x.target.value})}><option value="ecriture">Écriture et administratif</option><option value="supervision">Supervision</option><option value="intervision">Intervision</option><option value="formation">Formation</option></select><//>
            <${D} libelle="Durée en minutes"><input type="number" min="15" step="15" value=${q.dur} onInput=${x=>H({...q,dur:+x.target.value||15})} /><//>
            <${D} libelle="Jour"><input type="date" value=${q.date} onInput=${x=>x.target.value&&H({...q,date:x.target.value})} /><//>
            <${D} libelle="Heure"><input type="time" step="900" value=${ct(q.t)} onInput=${x=>x.target.value&&H({...q,t:St(x.target.value)})} /><//>
          </div>
          <div class="actions"><button type="button" class="btn" onClick=${()=>H(null)}>Retour</button><button class="btn btn--plein">Réserver</button></div>
        </form>`}
    <//>`}
    ${l&&i`<${en} key=${l} etat=${e} id=${l} fermer=${()=>d(null)} />`}
    ${c&&i`<${tn} etat=${e} depart=${{...c,patientId:$&&!$.startsWith("w")?$:void 0}} fermer=${()=>u(null)} />`}`}var bn,qs,Ke,Be,Ba=ae(()=>{ce();ve();pe();$e();es();bn=510,qs=1185,Ke=1.02,Be=e=>(e-bn)*Ke});function fo({etat:e,q:t}){let s=pt(e,t.date),n=540,a=1170,r=o=>`${(o-n)/(a-n)*100}%`;return i`<div class="frise" role="img" aria-label=${`Journée du ${G(t.date)}, demande à ${T(t.t)}`}>
    ${s.map(([o,l])=>i`<span class="frise__ouvert" style=${{left:r(o),width:`calc(${r(l)} - ${r(o)})`}}></span>`)}
    ${ps(e,t.date,{saufDemande:t.id}).map(o=>i`<i style=${{left:r(o.t),width:`calc(${r(Le(o))} - ${r(o.t)})`}} title=${T(o.t)}></i>`)}
    <i class="demandee" style=${{left:r(t.t),width:`calc(${r(t.t+t.dur)} - ${r(t.t)})`}}></i>
  </div><p class="frise__heures"><span>9 h</span><span>13 h</span><span>19 h 30</span></p>`}function $o({etat:e,q:t}){let[s,n]=_(null),[a,r]=_(null),[o,l]=_("c1"),[d,c]=_(""),u=re(e,t.serviceId),$=je(e,t.date,t.t,t.dur,{saufDemande:t.id}),p=It(e,{jours:[new Date(t.date+"T12:00").getDay()],moment:ds(t.t)},t.dur,{n:4,depuis:A(R(),1)}),v=b=>{try{let{annuler:f}=Or(t.id,{...b,mot:d.trim()||void 0});M(`Séance confirmée, ${t.prenom} est prévenu.`,f)}catch(f){M(f.message)}},y=(b,f)=>{n(s===b?null:b),c(f)},m=(b,f)=>{let{annuler:h}=Vn(t.id,b,d.trim(),b==="orientee"?o:void 0);b==="orientee"&&bt("orientation",null,{destinataire:`${t.prenom} ${t.nom}`,confrereId:o,partage:!1,demandeId:t.id,texte:`Je vous oriente ${t.prenom} ${t.nom}, qui m’a contactée avec la demande suivante : « ${t.message} » Je reste disponible pour échanger à son sujet, avec son accord.`}),M(f,h)};return i`
    <section class="demande__choix">
      <h3>Créneau demandé</h3>
      <p><b>${U(G(t.date))} à ${T(t.t)}</b><br />${u.nom}, ${Ce[t.mode].toLowerCase()}.</p>
      <${fo} etat=${e} q=${t} />
      ${$&&i`<p class="champ__erreur" role="alert">${$}</p>`}
      <div class="actions actions--gauche">
        <button type="button" class="btn btn--plein" disabled=${!!$} onClick=${()=>v()}>Accepter</button>
        <button type="button" class="btn" aria-expanded=${s==="autre"} onClick=${()=>y("autre","")}>Autre créneau</button>
        <button type="button" class="btn" aria-expanded=${s==="orienter"} onClick=${()=>y("orienter",`Bonjour ${t.prenom}, au vu de votre demande, je vous conseille une personne plus à même de vous accompagner.`)}>Orienter</button>
        <button type="button" class="btn" onClick=${()=>m("attente",`${t.prenom} rejoint la liste d’attente.`)}>Liste d’attente</button>
        <button type="button" class="btn btn--danger-doux" aria-expanded=${s==="refuser"} onClick=${()=>y("refuser",`Bonjour ${t.prenom}, je ne peux pas donner suite à votre demande sur ce créneau.`)}>Refuser</button>
      </div>
      ${s==="autre"&&i`<div class="bloc">
        <p class="note">Libres et proches de la demande :</p>
        <div class="attente-liste__props">${p.map(b=>i`<button type="button" class="proposition" onClick=${()=>v(b)}><b>${U(K(b.date))} · ${T(b.t)}</b><small>${b.raisons.join(", ")||"libre"}</small></button>`)}</div>
        <${vn} etat=${e} dur=${t.dur} valeur=${a} choisir=${r} />
        <button type="button" class="btn btn--plein" disabled=${!a} onClick=${()=>v(a)}>Confirmer ce créneau</button>
      </div>`}
      ${s==="orienter"&&i`<div class="bloc">
        <${D} libelle="Vers"><select value=${o} onChange=${b=>l(b.target.value)}>${Jt.map(b=>i`<option value=${b.id}>${b.nom}, ${b.role.toLowerCase()}</option>`)}</select><//>
        <p class="note">${Xe(o).pour}. ${Xe(o).adresse}, ${Xe(o).tel}.</p>
        <${D} libelle="Message à la personne"><textarea rows="3" value=${d} onInput=${b=>c(b.target.value)}></textarea><//>
        <button type="button" class="btn btn--plein" disabled=${!d.trim()} onClick=${()=>m("orientee","Orientation envoyée, courrier ajouté aux documents.")}>Orienter et préparer le courrier</button>
      </div>`}
      ${s==="refuser"&&i`<div class="bloc">
        <${D} libelle="Message à la personne"><textarea rows="3" value=${d} onInput=${b=>c(b.target.value)}></textarea><//>
        <button type="button" class="btn btn--danger" disabled=${!d.trim()} onClick=${()=>m("refusee","Demande refusée, message ajouté.")}>Envoyer le refus</button>
      </div>`}
    </section>`}function Wa({etat:e,id:t}){var $,p,v,y;let[s,n]=_("toutes"),[a,r]=_(null),o=e.demandes.filter(m=>s==="toutes"||m.statut===s).slice().sort((m,b)=>(m.statut==="nouvelle"?0:1)-(b.statut==="nouvelle"?0:1)||b.creeLe.localeCompare(m.creeLe)),l=e.demandes.find(m=>m.id===t)||(matchMedia("(min-width: 900px)").matches?o[0]:null),d=e.demandes.filter(m=>m.reponduLe).map(m=>Math.round((new Date(m.reponduLe)-new Date(m.creeLe))/864e5)),c=e.demandes.filter(m=>m.statut==="nouvelle").length,u=l&&e.documents.find(m=>m.demandeId===l.id);return i`
    <header class="g-tete"><div><h1>Demandes</h1><p>${c} à traiter · réponse en ${d.length?(d.reduce((m,b)=>m+b,0)/d.length).toFixed(1).replace(".",","):"0"} jour en moyenne</p></div>
      <div class="bascule" role="group" aria-label="Filtrer">${[["toutes","Toutes"],["nouvelle","À traiter"],["acceptee","Acceptées"],["orientee","Orientées"]].map(([m,b])=>i`<button type="button" aria-pressed=${s===m} onClick=${()=>n(m)}>${b}</button>`)}</div></header>
    <div class=${"maitre"+(t?" maitre--ouvert":"")}>
      <div class="maitre__liste panneau-g">
        ${!o.length&&i`<p class="vide">Aucune demande.</p>`}
        <ul>${o.map(m=>i`<li><a href=${"#/gestion/demandes/"+m.id} aria-current=${(l==null?void 0:l.id)===m.id?"true":null}>
          <span><b>${m.prenom} ${m.nom}</b><small>${re(e,m.serviceId).nom} · ${de(m.creeLe)}</small></span>
          <span class=${"etat etat--"+m.statut}>${Ga[m.statut]}</span></a></li>`)}</ul>
      </div>
      <div class="maitre__detail panneau-g">
        ${l?i`<a class="maitre__retour lien" href="#/gestion/demandes">‹ Toutes les demandes</a>
          <header class="demande__tete"><h2>${l.prenom} ${l.nom}</h2><span class=${"etat etat--"+l.statut}>${Ga[l.statut]}</span><p>${l.email} · ${l.tel}</p></header>
          <div class="demande__corps">
            <section>
              <h3>Ce que la personne écrit</h3>
              <blockquote>${l.message||"Aucun message."}</blockquote>
              <ol class="jalons">
                <li><time>${K(l.creeLe)}</time><span>Demande reçue depuis le site</span></li>
                ${l.reponduLe&&i`<li><time>${K(l.reponduLe)}</time><span>${{acceptee:"Séance confirmée",orientee:`Orientée vers ${($=Xe(l.confrereId))==null?void 0:$.nom}`,attente:"Placée en liste d’attente",refusee:"Refusée",retiree:"Retirée par la personne"}[l.statut]}</span></li>`}
              </ol>
              ${l.reponse&&i`<h3>Réponse envoyée</h3><blockquote>${l.reponse}</blockquote>`}
              <p class="note">${l.statut==="nouvelle"?`En attente depuis ${Se(l.creeLe)} jour${Se(l.creeLe)>1?"s":""}. Le créneau est retenu jusqu’à votre réponse.`:""}</p>
            </section>
            ${l.statut==="nouvelle"?i`<${$o} key=${l.id} etat=${e} q=${l} />`:i`<section>
              <h3>Suite</h3>
              <div class="actions actions--gauche">
                ${l.patientId&&e.patients.some(m=>m.id===l.patientId)&&i`<a class="btn btn--plein" href=${"#/gestion/patients/"+l.patientId}>Ouvrir le dossier</a>`}
                ${u&&i`<button type="button" class="btn" onClick=${()=>r(u)}>Lire le courrier d’orientation</button>`}
                ${l.statut==="attente"&&i`<a class="btn" href="#/gestion/attente">Voir la liste d’attente</a>`}
              </div>
              ${l.statut==="orientee"&&i`<p class="note">${(p=Xe(l.confrereId))==null?void 0:p.nom}, ${(v=Xe(l.confrereId))==null?void 0:v.role.toLowerCase()}, ${(y=Xe(l.confrereId))==null?void 0:y.tel}.</p>`}
            </section>`}
          </div>
          ${e.session.demandeId===l.id&&i`<a class="lien" href="#/client" onClick=${()=>Bt(l.statut==="acceptee"?{demandeId:l.id,patientId:l.patientId}:{demandeId:l.id,patientId:null})}>Voir ce que ${l.prenom} voit dans son espace</a>`}
        `:i`<p class="vide">Choisissez une demande.</p>`}
        <section class="confreres"><h3>Carnet de confrères</h3><ul>${Jt.map(m=>i`<li><b>${m.nom}</b><span>${m.role}</span><small>${m.tel}</small></li>`)}</ul></section>
      </div>
    </div>
    ${a&&i`<${Ve} etat=${e} doc=${a} fermer=${()=>r(null)} />`}`}var Ga,Ya=ae(()=>{ce();ve();pe();$e();Je();Pe();Ga={nouvelle:"À traiter",acceptee:"Acceptée",orientee:"Orientée",attente:"En attente",refusee:"Refusée",retiree:"Retirée"}});function Xa({p:e,fermer:t}){let[s,n]=_({prenom:(e==null?void 0:e.prenom)||"",nom:(e==null?void 0:e.nom)||"",email:(e==null?void 0:e.email)||"",tel:(e==null?void 0:e.tel)||"",motif:(e==null?void 0:e.motif)||"",motifLong:(e==null?void 0:e.motifLong)||"",profession:(e==null?void 0:e.profession)||"",naissance:(e==null?void 0:e.naissance)||"",medecin:(e==null?void 0:e.medecin)||"",adresse:(e==null?void 0:e.adresse)||"",statut:(e==null?void 0:e.statut)||"actif",intensite:String((e==null?void 0:e.intensite)||2)}),[a,r]=_((e==null?void 0:e.prefs)||{jours:[],moment:"matin",mode:"cabinet"}),[o,l]=_({}),d=c=>({value:s[c],onInput:u=>n({...s,[c]:u.target.value})});return i`<${me} titre=${e?"Modifier le dossier":"Nouveau patient"} fermer=${t} large>
    <form novalidate onSubmit=${c=>{c.preventDefault();let u=Dt(s);if(l(u),Object.keys(u).length)return;let{res:$,annuler:p}=fn(e==null?void 0:e.id,{...s,intensite:+s.intensite,naissance:s.naissance||null,prefs:a});M(e?"Dossier enregistré.":"Dossier créé.",p),t(),e||Me("#/gestion/patients/"+$)}}>
      <div class="duo">
        <${D} libelle="Prénom" erreur=${o.prenom}><input ...${d("prenom")} /><//>
        <${D} libelle="Nom" erreur=${o.nom}><input ...${d("nom")} /><//>
        <${D} libelle="E-mail" erreur=${o.email}><input type="email" ...${d("email")} /><//>
        <${D} libelle="Téléphone" erreur=${o.tel}><input type="tel" ...${d("tel")} /><//>
        <${D} libelle="Date de naissance"><input type="date" ...${d("naissance")} /><//>
        <${D} libelle="Activité"><input ...${d("profession")} /><//>
        <${D} libelle="Adresse"><input ...${d("adresse")} /><//>
        <${D} libelle="Médecin traitant"><input ...${d("medecin")} /><//>
      </div>
      <${D} libelle="Motif en une phrase"><input ...${d("motif")} /><//>
      <${D} libelle="Ce qui amène la personne"><textarea rows="3" ...${d("motifLong")}></textarea><//>
      <div class="duo">
        <${D} libelle="Suivi"><select ...${d("statut")}>${Object.entries(gn).map(([c,u])=>i`<option value=${c}>${u}</option>`)}</select><//>
        <${D} libelle="Charge émotionnelle des séances" aide="Pour équilibrer votre semaine, jamais montrée."><select ...${d("intensite")}><option value="1">Légère</option><option value="2">Soutenue</option><option value="3">Forte</option></select><//>
      </div>
      <${gt} valeur=${a} changer=${r} />
      <div class="actions"><button type="button" class="btn" onClick=${t}>Retour</button><button class="btn btn--plein">Enregistrer</button></div>
    </form>
  <//>`}function vo({etat:e,p:t,ouvrirRdv:s}){let n=e.rdv.filter(u=>u.patientId===t.id),a=n.filter(u=>u.statut==="prevu"&&!be(u)),r=n.filter(u=>be(u)).reverse(),o=e.factures.filter(u=>u.patientId===t.id&&u.statut!=="annulee"),l=e.notes.filter(u=>u.patientId===t.id).sort((u,$)=>$.date.localeCompare(u.date))[0],d=a[0]&&e.preparations.find(u=>u.rdvId===a[0].id&&u.partage),c=e.taches.filter(u=>u.patientId===t.id&&!u.faite);return i`<div class="fiche-cols">
    <div class="pile">
      <section><h3>Ce qui amène</h3><p>${t.motifLong||t.motif||"À renseigner."}</p></section>
      ${l&&i`<section class="bloc-prive-lecture"><h3><${qt} /> Dernière note</h3><p><b>${l.theme}.</b> ${l.observe}</p><p><b>À suivre :</b> ${l.suite}</p></section>`}
      ${d&&i`<section class="bloc-partage-lecture"><h3><${Pt} /> Pour la prochaine séance, ${t.prenom} écrit</h3><p>${d.sujets.join(", ")}</p><p>${d.texte}</p></section>`}
      <section><h3>Objectifs en cours</h3>${e.objectifs.filter(u=>u.patientId===t.id&&u.statut==="en_cours").map(u=>i`<p class="ligne-obj"><span>${u.titre}</span>${u.evals.length?i`<${kt} valeur=${u.evals.at(-1).v} />`:i`<small>pas encore mesuré</small>`}</p>`)}</section>
      ${c.length>0&&i`<section><h3>À faire pour ce dossier</h3><ul class="liste liste--fine">${c.map(u=>i`<li><span>${u.texte}</span><span class="note">${de(u.echeance)}</span></li>`)}</ul></section>`}
    </div>
    <div class="pile">
      <section><h3>Repères</h3><dl class="reperes">
        ${t.naissance&&i`<div><dt>Âge</dt><dd>${zn(t.naissance)} ans</dd></div>`}
        ${t.profession&&i`<div><dt>Activité</dt><dd>${t.profession}</dd></div>`}
        <div><dt>Suivi ouvert</dt><dd>${_e(t.depuis)}</dd></div>
        <div><dt>Séances honorées</dt><dd>${n.filter(u=>u.statut==="honore").length}</dd></div>
        <div><dt>Absences, annulations tardives</dt><dd>${n.filter(u=>u.statut==="absent"||u.statut==="annule_tardif").length}</dd></div>
        <div><dt>Reste à régler</dt><dd>${F(o.reduce((u,$)=>u+ue($),0))}</dd></div>
        <div><dt>Préfère</dt><dd>${t.prefs.jours.map(u=>ze[u]).join(" ou ")||"tous les jours"}, ${dt[t.prefs.moment].toLowerCase()}, ${Ce[t.prefs.mode].toLowerCase()}</dd></div>
        <div><dt>Rappel</dt><dd>${{sms:"SMS",email:"e-mail",aucun:"aucun"}[t.conf.rappel]}</dd></div>
        <div><dt>Médecin</dt><dd>${t.medecin||"non renseigné"}</dd></div>
        <div><dt>À prévenir</dt><dd>${t.proche?`${t.proche.nom}, ${t.proche.tel}`:"non renseigné"}</dd></div>
        <div><dt>Adresse</dt><dd>${t.adresse||"non renseignée"}</dd></div>
      </dl></section>
      <section><h3>Séances</h3>
        ${!n.length&&i`<p class="vide">Aucune séance.</p>`}
        <ul class="liste liste--fine">${[...a.slice(0,3).reverse(),...r.slice(0,7)].map(u=>i`<li><button type="button" class="lien" onClick=${()=>s(u.id)}>${U(K(u.date))}, ${T(u.t)}</button><span class=${"etat etat--"+u.statut}>${Ds[u.statut]}</span></li>`)}</ul>
      </section>
    </div>
  </div>`}function ho({etat:e,p:t}){let[s,n]=_(""),[a,r]=_("respiration"),[o,l]=_(""),[d,c]=_(""),[u,$]=_(null),p=e.objectifs.filter(f=>f.patientId===t.id),v=e.assignations.filter(f=>f.patientId===t.id),y=e.partages.filter(f=>f.patientId===t.id),m=[...e.rdv.filter(f=>f.patientId===t.id&&f.statut==="honore").map(f=>f.date),...p.map(f=>f.pose)].sort(),b=[...new Set(e.rdv.filter(f=>f.patientId===t.id).map(f=>f.date.slice(0,7)))].sort().slice(-12);return i`<div class="fiche-cols">
    <div class="pile">
      <section><h3>Objectifs posés ensemble</h3>
        ${!p.length&&i`<p class="vide">Aucun objectif.</p>`}
        ${p.map(f=>i`<div class="objectif-g">
          <div><b>${f.titre}</b><small>${f.detail}</small><small>Posé le ${_e(f.pose)}</small></div>
          <div class="objectif-g__droite">${f.evals.length?i`<span class="mini-evals" aria-label="Évolution de l’auto-évaluation">${f.evals.map(h=>i`<i style=${{"--v":h.v}} title=${`${he(h.date)} : ${h.v}/5`}></i>`)}</span>`:""}
          <select aria-label=${`Statut de l’objectif ${f.titre}`} value=${f.statut} onChange=${h=>{let{annuler:L}=Xr(f.id,{statut:h.target.value});M("Objectif mis à jour, visible dans son espace.",L)}}><option value="propose">À discuter</option><option value="en_cours">En cours</option><option value="en_pause">En pause</option><option value="atteint">Atteint</option></select>
          <button type="button" class="lien lien--doux" onClick=${()=>{let{annuler:h}=Zr(f.id);M("Objectif retiré.",h)}}>Retirer</button></div>
        </div>`)}
        <form class="ajout" onSubmit=${f=>{if(f.preventDefault(),!s.trim())return;let{annuler:h}=Wn(t.id,s.trim(),"");n(""),M("Objectif ajouté.",h)}}><input aria-label="Nouvel objectif" placeholder="Nouvel objectif, avec ses mots" value=${s} onInput=${f=>n(f.target.value)} /><button class="btn" disabled=${!s.trim()}>Ajouter</button></form>
      </section>
      <section><h3>Séances mois par mois</h3><div class="frise-mois">${b.map(f=>{let h=e.rdv.filter(L=>L.patientId===t.id&&L.date.startsWith(f)&&L.statut==="honore").length;return i`<div title=${`${h} séances`}><b>${h}</b><i style=${{height:`${h*9+2}px`}}></i><span>${f.slice(5)}/${f.slice(2,4)}</span></div>`})}</div></section>
    </div>
    <div class="pile">
      <section><h3>Exercices proposés</h3>
        <ul class="liste liste--fine">${v.map(f=>i`<li><span><b>${qe(f.exo).nom}</b><small>${f.consigne} · ${f.frequence}</small></span><button type="button" class="lien lien--doux" onClick=${()=>{let{annuler:h}=js(t.id,f.exo,null);M("Exercice retiré.",h)}}>Retirer</button></li>`)}</ul>
        <form class="ajout ajout--empile" onSubmit=${f=>{f.preventDefault();let{annuler:h}=js(t.id,a,o.trim()||qe(a).quand,"Au besoin");l(""),M("Proposé dans son espace.",h)}}>
          <select aria-label="Exercice à proposer" value=${a} onChange=${f=>r(f.target.value)}>${un.map(f=>i`<option value=${f.id}>${f.nom}</option>`)}</select>
          <input aria-label="Consigne" placeholder="Consigne personnalisée" value=${o} onInput=${f=>l(f.target.value)} />
          <button class="btn">Proposer</button>
        </form>
      </section>
      <section><h3>Lectures choisies</h3>
        <ul class="liste liste--fine">${y.map(f=>i`<li><button type="button" class="lien" onClick=${()=>$(f.ressourceId)}>${Qe(f.ressourceId).titre}</button><span class="liste__actions"><small class="note">${f.lu?"lue":"pas encore lue"}</small><button type="button" class="lien lien--doux" onClick=${()=>{let{annuler:h}=ea(f.id);M("Fiche retirée.",h)}}>Retirer</button></span></li>`)}</ul>
        <form class="ajout" onSubmit=${f=>{if(f.preventDefault(),!d)return;let{annuler:h}=Kr(t.id,d);c(""),M("Fiche ajoutée à son espace.",h)}}>
          <select aria-label="Fiche à partager" value=${d} onChange=${f=>c(f.target.value)}><option value="">Choisir une fiche…</option>${Mt.filter(f=>!y.some(h=>h.ressourceId===f.id)).map(f=>i`<option value=${f.id}>${f.titre}</option>`)}</select>
          <button class="btn" disabled=${!d}>Partager</button>
        </form>
      </section>
    </div>
    ${u&&i`<${Xt} id=${u} fermer=${()=>$(null)} />`}
  </div>`}function bo({etat:e,p:t}){let s=e.rdv.filter(d=>d.patientId===t.id&&d.statut==="honore").reverse(),n=e.notes.filter(d=>d.patientId===t.id).sort((d,c)=>c.date.localeCompare(d.date)),[a,r]=_(null),o=s.find(d=>!n.some(c=>c.rdvId===d.id)),l=e.rdv.find(d=>d.id===a);return i`<div class="notes-dossier">
    <p class="prive"><${qt} /> Ces notes ne figurent nulle part dans l’espace patient, ni dans la copie de ses données.</p>
    ${!l&&o&&i`<button type="button" class="btn btn--plein" onClick=${()=>r(o.id)}>Écrire la note du ${G(o.date)}</button>`}
    ${l&&i`<${ks} key=${l.id} etat=${e} rdv=${l} fini=${()=>r(null)} />`}
    <ol class="journal-notes">${n.map(d=>i`<li>
      <time>${U(K(d.date))} ${d.date.slice(0,4)}</time>
      <div><h4>${d.theme}</h4><p>${d.observe}</p>${d.suite&&i`<p class="suite"><b>À suivre :</b> ${d.suite}</p>`}
      <button type="button" class="lien" onClick=${()=>{var c;r(d.rdvId),(c=document.querySelector(".notes-dossier"))==null||c.scrollIntoView({block:"start"})}}>Modifier</button></div>
    </li>`)}</ol>
    ${!n.length&&i`<p class="vide">Aucune note.</p>`}
  </div>`}function go({etat:e,p:t}){let s=e.humeurs.filter(o=>o.patientId===t.id).map(Xn).filter(Boolean).sort((o,l)=>l.date.localeCompare(o.date)),n=e.pratiques.filter(o=>o.patientId===t.id&&o.partage).sort((o,l)=>l.date.localeCompare(o.date)),a=e.preparations.filter(o=>o.patientId===t.id&&o.partage).sort((o,l)=>l.date.localeCompare(o.date)),r=e.syntheses.filter(o=>o.patientId===t.id).sort((o,l)=>l.date.localeCompare(o.date));return i`<div class="fiche-cols">
    <div class="pile">
      <section><h3>Humeur partagée</h3><p class="note">Uniquement ce que ${t.prenom} a choisi de partager.</p>
        <${Zt} entrees=${s} jours=${56} label="Humeur partagée" />
        ${s.length?i`<ul class="liste liste--fine">${s.slice(0,8).map(o=>i`<li><span><${kt} valeur=${o.valeur} /> ${o.texte}${o.contextes.length?i`<small>${o.contextes.join(", ")}</small>`:""}</span><span class="note">${he(o.date)}</span></li>`)}</ul>`:i`<p class="vide">Rien de partagé.</p>`}
      </section>
    </div>
    <div class="pile">
      <section><h3>Préparations de séance</h3>${a.length?a.map(o=>i`<blockquote><b>${o.sujets.join(", ")}</b><br />${o.texte}</blockquote>`):i`<p class="vide">Aucune.</p>`}</section>
      <section><h3>Exercices pratiqués</h3>${n.length?i`<ul class="liste liste--fine">${n.slice(0,8).map(o=>{var l;return i`<li><span>${qe(o.exo).nom}${o.apres?i`<small>${(l=Ze[o.avant-1])==null?void 0:l[0].toLowerCase()} puis ${Ze[o.apres-1][0].toLowerCase()}</small>`:""}</span><span class="note">${he(o.date)}</span></li>`})}</ul>`:i`<p class="vide">Rien de partagé.</p>`}</section>
      <section class="bloc-partage-lecture"><h3><${Pt} /> Ce qu’il ou elle voit de vos séances</h3>${r.length?r.slice(0,4).map(o=>i`<p><small>${he(o.date)}</small><br />${o.texte}</p>`):i`<p class="vide">Rien d’écrit pour son espace.</p>`}</section>
    </div>
  </div>`}function _o({etat:e,p:t}){var $;let[s,n]=_(""),[a,r]=_(""),o=e.messages.filter(p=>p.patientId===t.id),l=[...new Set(o.map(p=>p.sujet))],[d,c]=_(null),u=d||(($=o.at(-1))==null?void 0:$.sujet)||"Organisation";return i`<div class="echanges">
    <div class="puces" role="group" aria-label="Sujet">${[...new Set([...l,"Organisation","Entre deux séances"])].map(p=>i`<button type="button" class="puce" aria-pressed=${p===u} onClick=${()=>c(p)}>${p}</button>`)}</div>
    <${Yt} messages=${o.filter(p=>p.sujet===u)} moi="cabinet" />
    <form class="saisie" onSubmit=${p=>{p.preventDefault(),s.trim()&&(ht(t.id,"cabinet",s.trim(),u),n(""),r(""),M("Message ajouté à son espace."))}}>
      <${D} libelle="Partir d’un modèle"><select value=${a} onChange=${p=>{r(p.target.value);let v=e.modeles.find(y=>y.id===p.target.value);v&&n(v.texte.replaceAll("{prenom}",t.prenom))}}><option value="">Aucun</option>${e.modeles.map(p=>i`<option value=${p.id}>${p.titre}</option>`)}</select><//>
      <${D} libelle=${`Répondre à ${t.prenom}`}><textarea rows="3" value=${s} onInput=${p=>n(p.target.value)}></textarea><//>
      <button class="btn btn--plein" disabled=${!s.trim()}>Envoyer</button>
    </form>
  </div>`}function xo({etat:e,p:t}){let[s,n]=_(null),[a,r]=_(14),o=e.factures.filter(c=>c.patientId===t.id&&c.statut!=="annulee").sort((c,u)=>u.num.localeCompare(c.num)),l=o.reduce((c,u)=>c+u.montant,0),d=o.reduce((c,u)=>c+Fe(u),0);return i`<div>
    <dl class="chiffres chiffres--trois"><div><dt>Facturé</dt><dd>${F(l)}</dd></div><div><dt>Réglé</dt><dd>${F(d)}</dd></div><div><dt>Reste dû</dt><dd>${F(l-d)}</dd></div></dl>
    <table class="lignes"><thead><tr><th>Facture</th><th>Séance</th><th>État</th><th>Montant</th><th></th></tr></thead><tbody>
      ${o.slice(0,a).map(c=>i`<tr><td><button type="button" class="lien" onClick=${()=>n(c)}>${c.num}</button></td><td>${K(c.date)}<small>${c.motif}${c.litige?" · en discussion":""}</small></td><td><span class=${"etat "+(c.statut==="reglee"?"etat--ok":"etat--du")}>${c.statut==="reglee"?"Réglée":Fe(c)?"En partie":"À régler"}</span></td><td>${F(c.montant)}</td><td>${c.statut==="a_regler"&&i`<button type="button" class="btn btn--petit" onClick=${()=>{let{annuler:u}=Ht(c.id,"Virement");M("Règlement enregistré.",u)}}>Encaisser</button>`}</td></tr>`)}
    </tbody></table>
    ${o.length>a&&i`<button type="button" class="lien" onClick=${()=>r(a+30)}>Voir plus (${o.length-a})</button>`}
    ${s&&i`<${Qt} etat=${e} f=${s} nom=${J(t)} fermer=${()=>n(null)} />`}
  </div>`}function yo({etat:e,p:t}){let[s,n]=_(null),a=e.documents.filter(l=>l.patientId===t.id).slice().sort((l,d)=>d.date.localeCompare(l.date)),r=s&&e.documents.find(l=>l.id===s),o=l=>{let d={bilan:`Suivi engagé pour : ${t.motif}
Évolution observée : à compléter.
Recommandations : à compléter.`,orientation:`Je vous adresse, avec son accord, ${J(t)}, que je reçois pour : ${t.motif}`},{res:c}=bt(l,t.id,{texte:d[l],...l==="orientation"?{confrereId:"c1"}:{}});M(`${Ee[l]} créé, non partagé.`),n(c)};return i`<div>
    <ul class="liste">${a.map(l=>i`<li><span><b>${Ee[l.type]}</b><small>${_e(l.date)}${"signeLe"in l?l.signeLe?" · signé":" · signature attendue":""}</small></span>
      <span class="liste__actions"><label class="interrupteur interrupteur--petit"><input type="checkbox" role="switch" checked=${l.partage} onChange=${d=>{Yn(l.id,{partage:d.target.checked}),M(d.target.checked?"Visible dans son espace.":"Retiré de son espace.")}} /><span>${l.partage?"Dans son espace":"Gardé ici"}</span></label>
      <button type="button" class="btn btn--petit" onClick=${()=>n(l.id)}>Ouvrir</button></span></li>`)}</ul>
    ${!a.length&&i`<p class="vide">Aucun document.</p>`}
    <div class="actions actions--gauche">${["attestation_suivi","bilan","orientation"].map(l=>i`<button type="button" class="btn" onClick=${()=>o(l)}>+ ${Ee[l]}</button>`)}</div>
    ${r&&i`<${Ve} etat=${e} doc=${r} fermer=${()=>n(null)} actions=${(r.type==="bilan"||r.type==="orientation")&&i`<${Co} doc=${r} />`} />`}
  </div>`}function Co({doc:e}){let[t,s]=_(!1),[n,a]=_(e.texte||"");return t?i`<div class="edition-doc"><textarea rows="6" aria-label="Texte du document" value=${n} onInput=${r=>a(r.target.value)}></textarea>
    ${e.type==="orientation"&&i`<select aria-label="Destinataire" value=${e.confrereId} onChange=${r=>Yn(e.id,{confrereId:r.target.value})}>${Jt.map(r=>i`<option value=${r.id}>${r.nom}</option>`)}</select>`}
    <button type="button" class="btn" onClick=${()=>{Yn(e.id,{texte:n}),s(!1),M("Texte enregistré.")}}>Enregistrer le texte</button></div>`:i`<button type="button" class="btn" onClick=${()=>s(!0)}>Modifier le texte</button>`}function jo({etat:e,p:t,onglet:s}){let[n,a]=_(!1),[r,o]=_(!1),[l,d]=_(!1),[c,u]=_(!1),[$,p]=_(""),[v,y]=_(null),m=Qa.some(([h])=>h===s)?s:"synthese",b={synthese:vo,parcours:ho,notes:bo,partage:go,echanges:_o,honoraires:xo,documents:yo}[m],f=Ps(e,t.id);return i`<article class="dossier" aria-label=${`Dossier de ${J(t)}`}>
    <a class="dossier__retour lien" href="#/gestion/patients">‹ Tous les patients</a>
    <header class="dossier__tete">
      <span class="pastille pastille--grande">${Re(t)}</span>
      <div><h2>${J(t)}</h2><p class="note">${t.email} · ${t.tel}</p>
        <p class="dossier__etats"><span class=${"etat etat--"+t.statut}>${gn[t.statut]}</span><${ts} valeur=${t.intensite||2} /><span class="note">${f?`Prochaine séance ${de(f.date)} à ${T(f.t)}`:t.statut==="termine"?`Clos le ${_e(t.finLe)}`:"Aucune séance prévue"}</span></p></div>
      <div class="dossier__actions">
        <button type="button" class="btn btn--plein btn--petit" onClick=${()=>o(!0)}>Nouvelle séance</button>
        <button type="button" class="btn btn--petit" onClick=${()=>a(!0)}>Modifier</button>
        <a class="btn btn--petit" href="#/client" onClick=${()=>Bt({demandeId:e.session.demandeId,patientId:t.id})}>Voir son espace</a>
      </div>
    </header>
    <nav class="dossier__onglets" role="tablist" aria-label="Parties du dossier">${Qa.map(([h,L])=>i`<button type="button" role="tab" aria-selected=${h===m} onClick=${()=>Me(`#/gestion/patients/${t.id}/${h}`)}>${L}</button>`)}</nav>
    ${t.statut==="termine"&&t.bilan&&i`<p class="rappel"><b>Bilan de clôture :</b> ${t.bilan}</p>`}
    <${b} key=${m} etat=${e} p=${t} ouvrirRdv=${y} />
    <footer class="dossier__pied">
      ${t.statut==="termine"?i`<button type="button" class="btn" onClick=${()=>{let{annuler:h}=Qn(t.id);M("Suivi rouvert.",h)}}>Rouvrir le suivi</button>`:i`<button type="button" class="btn" onClick=${()=>u(!0)}>Clore le suivi</button>`}
      <button type="button" class="btn btn--danger-doux" onClick=${()=>d(!0)}>Supprimer le dossier</button>
    </footer>
    ${n&&i`<${Xa} p=${t} fermer=${()=>a(!1)} />`}
    ${r&&i`<${tn} etat=${e} depart=${{patientId:t.id}} fermer=${()=>o(!1)} />`}
    ${v&&i`<${en} key=${v} etat=${e} id=${v} fermer=${()=>y(null)} />`}
    ${c&&i`<${me} titre="Clore le suivi" fermer=${()=>u(!1)}>
      <p>Les séances à venir seront annulées sans frais. Le dossier reste consultable dans les archives.</p>
      <${D} libelle="Bilan de clôture"><textarea rows="3" value=${$} onInput=${h=>p(h.target.value)}></textarea><//>
      <div class="actions"><button type="button" class="btn" onClick=${()=>u(!1)}>Retour</button><button type="button" class="btn btn--plein" disabled=${!$.trim()} onClick=${()=>{let{annuler:h}=va(t.id,$.trim());u(!1),M("Suivi clos.",h)}}>Clore</button></div>
    <//>`}
    ${l&&i`<${ge} titre="Supprimer le dossier" texte=${`Le dossier de ${J(t)}, ses séances, notes, messages et factures seront effacés.`} action="Supprimer" danger
      oui=${()=>{let{annuler:h}=Vr(t.id);M("Dossier supprimé.",h),Me("#/gestion/patients")}} fermer=${()=>d(!1)} />`}
  </article>`}function Za({etat:e,id:t,onglet:s}){let[n,a]=_(""),[r,o]=_("encours"),[l,d]=_("nom"),[c,u]=_(!1),$=m=>{let b=Ps(e,m.id);return b?b.date+String(b.t).padStart(4,"0"):"9"},p=e.patients.filter(m=>(r==="tous"||(r==="encours"?m.statut!=="termine":m.statut===r))&&De(`${J(m)} ${m.email} ${m.motif}`).includes(De(n.trim()))).sort((m,b)=>l==="nom"?m.nom.localeCompare(b.nom):l==="seance"?$(m).localeCompare($(b)):b.depuis.localeCompare(m.depuis)),v=e.patients.find(m=>m.id===t)||(matchMedia("(min-width: 900px)").matches?p[0]:null),y=()=>nn("patients.csv",[["Nom","Prénom","Suivi","Depuis","E-mail","Téléphone","Séances honorées"],...p.map(m=>[m.nom,m.prenom,gn[m.statut],m.depuis,m.email,m.tel,e.rdv.filter(b=>b.patientId===m.id&&b.statut==="honore").length])]);return i`
    <header class="g-tete"><div><h1>Patients</h1><p>${e.patients.filter(m=>m.statut==="actif").length} suivis en cours, ${e.patients.filter(m=>m.statut==="termine").length} terminés</p></div>
      <div class="g-outils"><button type="button" class="btn" onClick=${y}>Exporter</button><button type="button" class="btn btn--plein" onClick=${()=>u(!0)}>Nouveau patient</button></div></header>
    <div class=${"patients"+(t?" patients--ouvert":"")}>
      <div class="patients__liste">
        <div class="filtres">
          <input type="search" placeholder="Nom ou motif" aria-label="Chercher un patient" value=${n} onInput=${m=>a(m.target.value)} />
          <select aria-label="Filtrer par suivi" value=${r} onChange=${m=>o(m.target.value)}><option value="encours">Suivis ouverts</option><option value="tous">Tous</option>${Object.entries(gn).map(([m,b])=>i`<option value=${m}>${b}</option>`)}</select>
          <select aria-label="Trier" value=${l} onChange=${m=>d(m.target.value)}><option value="nom">Par nom</option><option value="seance">Par prochaine séance</option><option value="recent">Plus récents</option></select>
        </div>
        ${!p.length&&i`<p class="vide">Aucun résultat.</p>`}
        <ul>${p.map(m=>{let b=Ps(e,m.id);return i`<li><a href=${"#/gestion/patients/"+m.id} aria-current=${(v==null?void 0:v.id)===m.id?"true":null}>
            <span class="pastille">${Re(m)}</span>
            <span><b>${J(m)}</b><small>${b?`${U(de(b.date))}, ${T(b.t)}`:gn[m.statut]}</small></span>
          </a></li>`})}</ul>
      </div>
      ${v&&i`<${jo} key=${v.id} etat=${e} p=${v} onglet=${t?s:void 0} />`}
    </div>
    ${c&&i`<${Xa} fermer=${()=>u(!1)} />`}`}var gn,Qa,Ps,Ka=ae(()=>{ce();ve();pe();$e();Je();Pe();es();ns();Tt();gn={actif:"Suivi en cours",pause:"En pause",termine:"Terminé"},Qa=[["synthese","Synthèse"],["parcours","Parcours"],["notes","Notes privées"],["partage","Partagé"],["echanges","Échanges"],["honoraires","Honoraires"],["documents","Documents"]],Ps=(e,t)=>e.rdv.find(s=>s.patientId===t&&s.statut==="prevu"&&!be(s))});function So({etat:e,fermer:t}){let[s,n]=_({prenom:"",nom:"",email:"",tel:"",note:"",serviceId:"premier"}),[a,r]=_({jours:[],moment:"soir",mode:"cabinet"}),[o,l]=_({}),d=c=>({value:s[c],onInput:u=>n({...s,[c]:u.target.value})});return i`<${me} titre="Ajouter à la liste d’attente" fermer=${t}>
    <form novalidate onSubmit=${c=>{c.preventDefault();let u=Dt(s);if(a.jours.length||(u.jours="Choisissez au moins un jour."),l(u),Object.keys(u).length)return;let{annuler:$}=Un({...s,prefs:a});M("Personne ajoutée.",$),t()}}>
      <div class="duo">
        <${D} libelle="Prénom" erreur=${o.prenom}><input ...${d("prenom")} /><//>
        <${D} libelle="Nom" erreur=${o.nom}><input ...${d("nom")} /><//>
        <${D} libelle="E-mail" erreur=${o.email}><input type="email" ...${d("email")} /><//>
        <${D} libelle="Téléphone" erreur=${o.tel}><input type="tel" ...${d("tel")} /><//>
      </div>
      <${D} libelle="Séance"><select ...${d("serviceId")}>${e.services.map(c=>i`<option value=${c.id}>${c.nom}</option>`)}</select><//>
      <${gt} valeur=${a} changer=${r} />
      ${o.jours&&i`<p class="champ__erreur" role="alert">${o.jours}</p>`}
      <${D} libelle="Remarque"><input ...${d("note")} /><//>
      <div class="actions"><button type="button" class="btn" onClick=${t}>Retour</button><button class="btn btn--plein">Ajouter</button></div>
    </form>
  <//>`}function ei({etat:e}){let[t,s]=_(!1),[n,a]=_(null),r=[...e.attente].sort((d,c)=>d.depuis.localeCompare(c.depuis)),o=A(R(),21),l=e.rdv.filter(d=>!Ye(d)&&d.date>R()&&d.date<=o&&!e.rdv.some(c=>c.date===d.date&&Ye(c)&&c.t<Le(d)&&c.t+c.dur>d.t)).slice(0,6);return i`
    <header class="g-tete"><div><h1>Liste d’attente</h1><p>Les créneaux libres sont classés selon les préférences et l’équilibre de vos journées.</p></div>
      <button type="button" class="btn btn--plein" onClick=${()=>s(!0)}>Ajouter une personne</button></header>
    ${!r.length&&i`<div class="vide vide--page"><p>Personne n’attend de place.</p></div>`}
    <div class="attente-page"><ul class="attente-liste">
      ${r.map(d=>{let c=re(e,d.serviceId),u=It(e,d.prefs,c.duree,{n:3}),$=Se(d.depuis);return i`<li>
          <div>
            <h2>${d.prenom} ${d.nom}</h2>
            <p>${c.nom}, ${fe(c.duree)} · depuis ${$} jour${$>1?"s":""}</p>
            <p class="note">${d.prefs.jours.map(p=>ze[p]).join(", ")||"tous les jours"} · ${dt[d.prefs.moment].toLowerCase()} · ${Ce[d.prefs.mode].toLowerCase()}${d.note?` · « ${d.note} »`:""}</p>
          </div>
          <div class="attente-liste__props">
            ${u.map(p=>i`<button type="button" class="proposition" onClick=${()=>{try{let{annuler:v}=Jn(d.id,p.date,p.t);M(`${d.prenom} a sa place ${K(p.date)} à ${T(p.t)}. Message envoyé.`,v)}catch(v){M(v.message)}}}><b>${U(K(p.date))} · ${T(p.t)}</b><small>${p.raisons.join(", ")||"libre"}</small></button>`)}
            ${!u.length&&i`<span class="vide">Aucun créneau libre.</span>`}
          </div>
          <div class="attente-liste__fin"><a class="lien" href="#/gestion/semaine/${d.id}">Voir dans la semaine</a><button type="button" class="lien lien--doux" onClick=${()=>a(d)}>Retirer</button></div>
        </li>`})}
    </ul>
    <aside class="carte-g attente-cote">
      <h2>Places à venir</h2>
      <p class="note">Séances annulées dans les trois semaines et encore libres.</p>
      ${l.length?i`<ul class="liste liste--fine">${l.map(d=>i`<li><span>${U(K(d.date))}, ${T(d.t)}</span><small class="note">${fe(d.dur)}</small></li>`)}</ul>`:i`<p class="vide">Aucune pour l’instant.</p>`}
      <h2>Délai d’attente</h2>
      <p class="chiffre-seul">${r.length?Math.round(r.reduce((d,c)=>d+Se(c.depuis),0)/r.length):0} jours</p>
      <p class="note">en moyenne pour les personnes inscrites.</p>
      <h2>Si la liste s’allonge</h2>
      <p>Les confrères et consœurs du carnet peuvent recevoir plus tôt : <a href="#/gestion/demandes">voir les demandes et orientations</a>.</p>
    </aside></div>
    ${t&&i`<${So} etat=${e} fermer=${()=>s(!1)} />`}
    ${n&&i`<${ge} titre="Retirer de la liste" texte=${`${n.prenom} ${n.nom} ne recevra plus de propositions.`} action="Retirer" danger oui=${()=>{let{annuler:d}=Nr(n.id);M("Retiré de la liste.",d)}} fermer=${()=>a(null)} />`}`}var ti=ae(()=>{ce();ve();pe();$e()});function Lo({factures:e}){let t=le(R()),s=[-5,-4,-3,-2,-1,0].map(l=>new Date(t.getFullYear(),t.getMonth()+l,1,12)),n=ft(e),a=s.map(l=>n.filter(d=>d.date.startsWith(qn(l).slice(0,7))).reduce((d,c)=>d+c.montant,0)),r=Math.max(1,...a),o=new Intl.DateTimeFormat("fr-FR",{month:"short"});return i`<figure class="mois">
    <figcaption>Encaissements par mois</figcaption>
    <div class="mois__barres">${s.map((l,d)=>i`<div><b>${a[d]?Math.round(a[d]/100)+" €":"·"}</b><i style=${{height:`${a[d]/r*76}px`}}></i><span>${o.format(l)}</span></div>`)}</div>
  </figure>`}function Io({f:e,fermer:t}){let[s,n]=_("Carte"),[a,r]=_(String(ue(e)/100));return i`<${me} titre="Enregistrer un règlement" fermer=${t}>
    <p>${e.num}, total ${F(e.montant)}, reste <strong>${F(ue(e))}</strong>.</p>
    <${D} libelle="Montant reçu en euros"><input inputmode="decimal" value=${a} onInput=${o=>r(o.target.value)} /><//>
    <${D} libelle="Moyen de paiement"><select value=${s} onChange=${o=>n(o.target.value)}><option value="Carte">Carte</option><option value="Virement">Virement</option><option value="Espèces">Espèces</option><option value="Chèque">Chèque</option></select><//>
    <p class="simule">Démonstration : aucun mouvement d’argent réel.</p>
    <div class="actions"><button type="button" class="btn" onClick=${t}>Retour</button>
      <button type="button" class="btn btn--plein" onClick=${()=>{let o=Math.round(parseFloat(a.replace(",","."))*100);if(!(o>0)||o>ue(e))return M(`Montant entre 0,01 et ${F(ue(e))}.`);let{annuler:l}=Ht(e.id,s,o);M(o<ue(e)?"Versement partiel enregistré.":"Règlement enregistré.",l),t()}}>Enregistrer</button></div>
  <//>`}function Mo({etat:e,fermer:t}){var o;let[s,n]=_({patientId:(o=e.patients[0])==null?void 0:o.id,motif:"Attestation ou compte rendu",montant:""}),[a,r]=_(null);return i`<${me} titre="Nouvelle facture" fermer=${t}>
    <form novalidate onSubmit=${l=>{l.preventDefault();let d=Math.round(parseFloat(String(s.montant).replace(",","."))*100);if(!(d>0)||!s.motif.trim())return r("Indiquez une désignation et un montant positif.");let{annuler:c}=ra({patientId:s.patientId,motif:s.motif.trim(),montant:d});M("Facture créée.",c),t()}}>
      <${D} libelle="Patient"><select value=${s.patientId} onChange=${l=>n({...s,patientId:l.target.value})}>${[...e.patients].sort((l,d)=>l.nom.localeCompare(d.nom)).map(l=>i`<option value=${l.id}>${J(l)}</option>`)}</select><//>
      <${D} libelle="Désignation"><input value=${s.motif} onInput=${l=>n({...s,motif:l.target.value})} /><//>
      <${D} libelle="Montant en euros"><input inputmode="decimal" value=${s.montant} onInput=${l=>n({...s,montant:l.target.value})} /><//>
      ${a&&i`<p class="champ__erreur" role="alert">${a}</p>`}
      <div class="actions"><button type="button" class="btn" onClick=${t}>Retour</button><button class="btn btn--plein">Créer</button></div>
    </form>
  <//>`}function ni({etat:e}){let[t,s]=_(()=>{let q=sessionStorage.getItem("amarelle-filtre");return sessionStorage.removeItem("amarelle-filtre"),q||"toutes"}),[n,a]=_(""),[r,o]=_(1),[l,d]=_([]),[c,u]=_([]),[$,p]=_(null),[v,y]=_(null),[m,b]=_(null),[f,h]=_(!1),L=Tn(e.factures),j=e.factures.filter(q=>t==="toutes"?q.statut!=="annulee":t==="retard"?mt(q):q.statut===t).filter(q=>De(`${q.num} ${J(Z(e,q.patientId))}`).includes(De(n.trim()))).sort((q,H)=>H.date.localeCompare(q.date)||H.num.localeCompare(q.num)),O=j.reduce((q,H)=>q+H.montant,0),g=[...new Set(j.map(q=>q.date.slice(0,7)))],I=t==="toutes"&&!n?g.slice(0,r):g,z=c.filter(q=>{let H=e.factures.find(S=>S.id===q);return H&&H.statut==="a_regler"&&!H.litige});return i`
    <header class="g-tete"><div><h1>Factures</h1><p>Créées à chaque séance due. Exonérées de TVA.</p></div>
      <div class="g-outils"><button type="button" class="btn" onClick=${()=>nn("factures.csv",[["Numéro","Date","Patient","Désignation","Total TTC","Réglé","Reste dû"],...j.map(q=>[q.num,q.date,J(Z(e,q.patientId)),q.motif,(q.montant/100).toFixed(2),(Fe(q)/100).toFixed(2),(ue(q)/100).toFixed(2)])])}>Exporter en CSV</button><button type="button" class="btn btn--plein" onClick=${()=>h(!0)}>Nouvelle facture</button></div></header>
    <div class="argent">
      <dl class="chiffres chiffres--quatre">
        <div><dt>Encaissé ce mois</dt><dd>${F(L.encaisseMois)}</dd></div>
        <div><dt>Facturé ce mois</dt><dd>${F(L.factureMois)}</dd></div>
        <div><dt>En attente</dt><dd>${F(L.attente)}<small>${L.nbAttente} facture${L.nbAttente>1?"s":""}</small></dd></div>
        <div class=${L.nbRetard?"alerte":""}><dt>En retard</dt><dd>${F(L.retard)}<small>${L.nbRetard} facture${L.nbRetard>1?"s":""}</small></dd></div>
      </dl>
      <${Lo} factures=${e.factures} />
    </div>
    <div class="filtres">
      <input type="search" placeholder="Numéro ou patient" aria-label="Chercher une facture" value=${n} onInput=${q=>a(q.target.value)} />
      <div class="bascule" role="group" aria-label="Statut">
        ${[["toutes","Toutes"],["a_regler","À régler"],["retard","En retard"],["reglee","Réglées"],["annulee","Annulées"]].map(([q,H])=>i`<button type="button" aria-pressed=${t===q} onClick=${()=>{s(q),o(1),u([])}}>${H}</button>`)}
      </div>
      <p class="filtres__somme">${j.length} facture${j.length>1?"s":""}, ${F(O)}</p>
    </div>
    ${c.length>0&&i`<div class="lot" role="status"><span>${c.length} sélectionnée${c.length>1?"s":""}</span>
      <button type="button" class="btn btn--petit btn--plein" disabled=${!z.length} onClick=${()=>{let{annuler:q}=aa(z);M(`${z.length} rappel${z.length>1?"s":""} ajouté${z.length>1?"s":""} aux messages.`,q),u([])}}>Envoyer un rappel</button>
      <button type="button" class="lien" onClick=${()=>u([])}>Désélectionner</button></div>`}
    ${!j.length&&i`<p class="vide vide--page">Aucune facture ici.</p>`}
    ${I.map(q=>{let H=j.filter(S=>S.date.startsWith(q));return i`<section class="mois-g">
      <header><h2>${U(nt(q))}</h2><span>${H.length} facture${H.length>1?"s":""}, ${F(H.reduce((S,N)=>S+N.montant,0))} · reste ${F(H.reduce((S,N)=>S+ue(N),0))}</span></header>
      <ul class="tableau">${H.slice(0,l.includes(q)?999:12).map(S=>i`<li>
        <span class="tableau__choix">${S.statut==="a_regler"&&i`<input type="checkbox" aria-label=${`Sélectionner ${S.num}`} checked=${c.includes(S.id)} onChange=${N=>u(N.target.checked?[...c,S.id]:c.filter(ee=>ee!==S.id))} />`}</span>
        <span class="tableau__num">${S.num}<small>${K(S.date)}</small></span>
        <span class="tableau__qui"><a class="lien" href=${`#/gestion/patients/${S.patientId}/honoraires`}>${J(Z(e,S.patientId))}</a><small>${S.motif}${S.litige?" · en discussion":""}${S.relanceLe?` · rappel ${he(S.relanceLe)}`:""}</small></span>
        <b class="tableau__montant">${F(S.montant)}${Fe(S)>0&&ue(S)>0?i`<small>reste ${F(ue(S))}</small>`:""}</b>
        <span class=${"etat "+(S.statut==="reglee"?"etat--ok":S.statut==="annulee"?"":mt(S)?"etat--retard":"etat--du")}>${S.statut==="reglee"?`Réglée le ${he(S.regleLe)}`:S.statut==="annulee"?"Annulée":mt(S)?"En retard":"À régler"}</span>
        <span class="tableau__actions">
          ${S.statut==="a_regler"&&i`<button type="button" class="btn btn--petit btn--plein" onClick=${()=>p(S)}>Encaisser</button><button type="button" class="lien lien--doux" onClick=${()=>b(S)}>Annuler</button>`}
          <button type="button" class="lien" onClick=${()=>y(S)}>Voir</button>
        </span>
      </li>`)}</ul>
      ${H.length>12&&!l.includes(q)&&i`<button type="button" class="lien" onClick=${()=>d([...l,q])}>Voir les ${H.length} factures du mois</button>`}
    </section>`})}
    ${I.length<g.length&&i`<button type="button" class="btn" onClick=${()=>o(r+3)}>Mois précédents (${g.length-I.length})</button>`}
    ${$&&i`<${Io} f=${$} fermer=${()=>p(null)} />`}
    ${v&&i`<${Qt} etat=${e} f=${v} nom=${J(Z(e,v.patientId))} fermer=${()=>y(null)} />`}
    ${f&&i`<${Mo} etat=${e} fermer=${()=>h(!1)} />`}
    ${m&&i`<${ge} titre="Annuler la facture" texte=${`${m.num} restera dans l’historique, marquée annulée.`} action="Annuler la facture" danger oui=${()=>{let{annuler:q}=sa(m.id,{statut:"annulee"});M("Facture annulée.",q)}} fermer=${()=>b(null)} />`}`}var si=ae(()=>{ce();ve();pe();$e();Pe();Tt()});function ri({etat:e,id:t}){var O;let[s,n]=_(""),[a,r]=_(""),[o,l]=_(null),[d,c]=_(""),[u,$]=_(null),p=new Map;for(let g of e.messages)p.set(g.patientId,g);let v=[...p.values()].sort((g,I)=>I.date.localeCompare(g.date)||I.t-g.t).filter(g=>De(J(Z(e,g.patientId))).includes(De(s.trim()))),y=t||(matchMedia("(min-width: 900px)").matches?(O=v[0])==null?void 0:O.patientId:null),m=y&&Z(e,y),b=e.messages.filter(g=>g.patientId===y),f=[...new Set(b.slice().reverse().map(g=>g.sujet))],h=f.includes(o)?o:f[0]||"Organisation";te(()=>{l(null),r("")},[y]),te(()=>{m&&Hn(m.id,"patient",h)},[y,h,b.length]);let L=m&&e.rdv.find(g=>g.patientId===y&&g.statut==="prevu"&&!be(g)),j=(u==null?void 0:u.type)==="document"&&e.documents.find(g=>g.patientId===y&&g.type===u.id);return i`
    <header class="g-tete"><div><h1>Messages</h1><p>${e.messages.filter(g=>g.de==="patient"&&!g.lu).length} non lus · réponses sous deux jours ouvrés</p></div></header>
    <div class=${"messagerie"+(t?" messagerie--ouvert":"")}>
      <div class="patients__liste">
        <input type="search" aria-label="Chercher une conversation" placeholder="Chercher une personne" value=${s} onInput=${g=>n(g.target.value)} />
        <ul>${v.map(g=>{let I=Z(e,g.patientId),z=e.messages.filter(Y=>Y.patientId===I.id&&Y.de==="patient"&&!Y.lu).length;return i`<li><a href=${"#/gestion/messages/"+I.id} aria-current=${y===I.id?"true":null}><span class="pastille">${Re(I)}</span>
            <span><b>${J(I)}</b><small class="coupe">${g.de==="cabinet"?"Vous : ":""}${g.texte}</small></span><small class="quand">${de(g.date)}${z?i`<em>${z}</em>`:""}</small></a></li>`})}</ul>
      </div>
      ${m?i`<section class="conversation">
        <a class="maitre__retour lien" href="#/gestion/messages">‹ Toutes les conversations</a>
        <header><h2>${J(m)}</h2></header>
        <div class="puces" role="group" aria-label="Sujet">${(f.length?f:["Organisation"]).map(g=>i`<button type="button" class="puce" aria-pressed=${g===h} onClick=${()=>l(g)}>${g}</button>`)}</div>
        <${Yt} messages=${b.filter(g=>g.sujet===h)} moi="cabinet" ouvrirPj=${$} />
        <div class="modeles" aria-label="Modèles">${e.modeles.map(g=>i`<button type="button" class="puce" onClick=${()=>r(g.texte.replaceAll("{prenom}",m.prenom))}>${g.titre}</button>`)}</div>
        <form class="saisie" onSubmit=${g=>{g.preventDefault(),a.trim()&&(ht(m.id,"cabinet",a.trim(),h,d?{type:"ressource",id:d}:null),r(""),c(""),M("Message ajouté à son espace."))}}>
          <${D} libelle=${`Répondre à ${m.prenom}`}><textarea rows="3" value=${a} onInput=${g=>r(g.target.value)}></textarea><//>
          <div class="saisie__bas"><select aria-label="Joindre une fiche" value=${d} onChange=${g=>c(g.target.value)}><option value="">Sans pièce jointe</option>${Mt.map(g=>i`<option value=${g.id}>${g.titre}</option>`)}</select><button class="btn btn--plein" disabled=${!a.trim()}>Envoyer</button></div>
        </form>
      </section>
      <aside class="contexte carte-g">
        <h2>Le dossier</h2>
        <p>${m.motif}</p>
        <dl class="reperes">
          <div><dt>Prochaine séance</dt><dd>${L?`${U(K(L.date))}, ${T(L.t)}`:"aucune"}</dd></div>
          <div><dt>Reste à régler</dt><dd>${F(e.factures.filter(g=>g.patientId===m.id).reduce((g,I)=>g+ue(I),0))}</dd></div>
          <div><dt>À prévenir</dt><dd>${m.proche?`${m.proche.nom}, ${m.proche.tel}`:"non renseigné"}</dd></div>
          <div><dt>Médecin</dt><dd>${m.medecin||"non renseigné"}</dd></div>
        </dl>
        <a class="btn btn--petit" href=${"#/gestion/patients/"+m.id}>Ouvrir le dossier</a>
        <${Gt} compact />
      </aside>`:i`<p class="vide">Choisissez une conversation.</p>`}
    </div>
    ${(u==null?void 0:u.type)==="ressource"&&i`<${Xt} id=${u.id} fermer=${()=>$(null)} />`}
    ${j&&i`<${Ve} etat=${e} doc=${j} fermer=${()=>$(null)} />`}`}var ai=ae(()=>{ce();ve();pe();$e();Pe();Je()});function Eo(){let e=R();return Array.from({length:12},(t,s)=>{let n=new Date(+e.slice(0,4),+e.slice(5,7)-12+s,1,12);return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`})}function ii({etat:e}){let[t,s]=_("seances"),[n,a]=_(null),r=Eo(),o=ft(e.factures),l=r.map(S=>{let N=e.rdv.filter(ne=>ne.date.startsWith(S)&&be(ne)),ee=new Set(e.patients.filter(ne=>ne.depuis.startsWith(S)).map(ne=>ne.id));return{m:S,seances:N.filter(ne=>ne.statut==="honore").length,absences:N.filter(ne=>ne.statut==="absent"||ne.statut==="annule_tardif").length,encaisse:o.filter(ne=>ne.date.startsWith(S)).reduce((ne,ye)=>ne+ye.montant,0),nouveaux:ee.size,avant:e.archive.find(ne=>ne.mois===Ao(S))}}),d=(S,N=ee=>ee)=>l.reduce((ee,ne)=>{var ye;return ee+(((ye=N(ne))==null?void 0:ye[S])||0)},0),c={seances:["Séances honorées",S=>zt(S)],encaisse:["Encaissements",F],absences:["Absences et annulations tardives",zt],nouveaux:["Nouveaux suivis",zt]},[u,$]=c[t],p=Math.max(1,...l.flatMap(S=>{var N;return[S[t],((N=S.avant)==null?void 0:N[t])||0]})),v=d(t),y=d(t,S=>S.avant),m=l.find(S=>S.m===n)||l.at(-1),b=y?Math.round((v/y-1)*100):0,f=A(R(),-365),h=e.rdv.filter(S=>S.statut==="honore"&&S.date>=f),L=S=>Object.entries(h.reduce((N,ee)=>{let ne=S(ee);return N[ne]=(N[ne]||0)+1,N},{})).sort((N,ee)=>ee[1]-N[1]),j=e.demandes.filter(S=>S.reponduLe).map(S=>(new Date(S.reponduLe)-new Date(S.creeLe))/864e5),O=e.factures.filter(S=>S.statut==="reglee").map(S=>(new Date(S.regleLe)-new Date(S.date))/864e5),g=S=>S.length?S.reduce((N,ee)=>N+ee,0)/S.length:0,I=h.length?d("absences")/(h.length+d("absences"))*100:0,z=e.factures.filter(mt),Y=e.patients.filter(S=>S.statut==="actif"&&!e.rdv.some(N=>N.patientId===S.id&&N.statut==="prevu"&&!be(N))),q=e.patients.map(S=>({p:S,n:e.rdv.filter(N=>N.patientId===S.id&&N.date>=A(R(),-90)&&(N.statut==="absent"||N.statut==="annule_tardif")).length})).filter(S=>S.n>=2),H=e.attente.filter(S=>Se(S.depuis)>14);return i`
    <header class="g-tete"><div><h1>Pilotage</h1><p>Douze derniers mois, comparés à la même période un an plus tôt.</p></div>
      <button type="button" class="btn" onClick=${()=>nn("pilotage.csv",[["Mois","Séances","Absences","Encaissé","Nouveaux"],...l.map(S=>[S.m,S.seances,S.absences,(S.encaisse/100).toFixed(2),S.nouveaux])])}>Exporter</button></header>
    <section class="carte-g graphe">
      <div class="graphe__choix" role="group" aria-label="Mesure">${Object.entries(c).map(([S,[N,ee]])=>i`<button type="button" aria-pressed=${S===t} onClick=${()=>s(S)}><span>${N}</span><b>${ee(d(S))}</b></button>`)}</div>
      <p class="graphe__lu" role="status"><b>${U(nt(m.m))}</b> : ${$(m[t])}${m.avant?`, contre ${$(m.avant[t])} un an plus tôt`:""}. Sur douze mois : ${b>=0?"+":""}${b} %.</p>
      <div class="graphe__barres" aria-label=${u} role="group">${l.map(S=>{var N;return i`<button type="button" aria-pressed=${m.m===S.m} onPointerEnter=${()=>a(S.m)} onFocus=${()=>a(S.m)} onClick=${()=>a(S.m)} aria-label=${`${nt(S.m)} : ${$(S[t])}`}>
        <span><i class="avant" style=${{height:`${(((N=S.avant)==null?void 0:N[t])||0)/p*100}%`}}></i><i class="ici" style=${{height:`${S[t]/p*100}%`}}></i></span><small>${Sr(S.m)}</small></button>`})}</div>
      <p class="note"><i class="cle cle--ligne"></i> cette année <i class="cle cle--avant"></i> année précédente (totaux repris de l’ancien agenda)</p>
    </section>
    <div class="pilotage">
      <section class="carte-g"><h2>Répartition des séances</h2>
        ${[["Par type",L(S=>re(e,S.serviceId).nom)],["Par lieu",L(S=>S.mode==="distance"?"À distance":"Au cabinet")]].map(([S,N])=>i`<h3>${S}</h3><ul class="parts">${N.map(([ee,ne])=>i`<li><span>${ee}</span><i style=${{"--p":ne/h.length}}></i><b>${Math.round(ne/h.length*100)} %</b></li>`)}</ul>`)}
      </section>
      <section class="carte-g"><h2>Délais</h2><dl class="reperes reperes--grand">
        <div><dt>Réponse à une demande</dt><dd>${zt(g(j))} j</dd></div>
        <div><dt>Règlement d’une facture</dt><dd>${zt(g(O))} j</dd></div>
        <div><dt>Attente avant une place</dt><dd>${zt(g(e.attente.map(S=>Se(S.depuis))))} j</dd></div>
        <div><dt>Séances non honorées</dt><dd>${zt(I)} %</dd></div>
        <div><dt>Personnes reçues sur l’année</dt><dd>${new Set(h.map(S=>S.patientId)).size}</dd></div>
      </dl></section>
      <section class="carte-g"><h2>Ce qui dérape</h2><ul class="derapes">
        ${z.length>0&&i`<li><a href="#/gestion/factures" onClick=${()=>sessionStorage.setItem("amarelle-filtre","retard")}><b>${z.length} factures en retard</b><span>${F(z.reduce((S,N)=>S+ue(N),0))}</span></a></li>`}
        ${Y.map(S=>i`<li><a href=${"#/gestion/patients/"+S.id}><b>${J(S)}</b><span>suivi ouvert, aucune séance prévue</span></a></li>`)}
        ${q.map(({p:S,n:N})=>i`<li><a href=${"#/gestion/patients/"+S.id}><b>${J(S)}</b><span>${N} absences en trois mois</span></a></li>`)}
        ${H.map(S=>i`<li><a href="#/gestion/attente"><b>${S.prenom} ${S.nom}</b><span>attend une place depuis ${Se(S.depuis)} jours</span></a></li>`)}
      </ul>${!z.length&&!Y.length&&!q.length&&!H.length&&i`<p class="vide">Rien à signaler.</p>`}</section>
    </div>`}var zt,Ao,oi=ae(()=>{ce();ve();pe();Tt();zt=e=>new Intl.NumberFormat("fr-FR",{maximumFractionDigits:1}).format(e);Ao=e=>`${+e.slice(0,4)-1}${e.slice(4)}`});function li({etat:e}){var f;let[t,s]=_(""),[n,a]=_(null),[r,o]=_({type:"attestation_suivi",patientId:"p1"}),[l,d]=_((f=e.modeles[0])==null?void 0:f.id),c=e.modeles.find(h=>h.id===l),[u,$]=_(null),p=(u==null?void 0:u.id)===l?u:c&&{id:c.id,titre:c.titre,texte:c.texte},v=e.documents.filter(h=>!t||h.type===t).slice().sort((h,L)=>L.date.localeCompare(h.date)),y=n&&e.documents.find(h=>h.id===n),m=h=>h.patientId?J(Z(e,h.patientId)):h.destinataire,b=e.documents.filter(h=>"signeLe"in h&&!h.signeLe);return i`
    <header class="g-tete"><div><h1>Documents et modèles</h1><p>${e.documents.length} documents établis · ${b.length} signature${b.length>1?"s":""} attendue${b.length>1?"s":""}</p></div></header>
    <div class="docs">
      <section class="carte-g">
        <header class="feuille__tete"><h2>Documents établis</h2><select aria-label="Type de document" value=${t} onChange=${h=>s(h.target.value)}><option value="">Tous les types</option>${Object.entries(Ee).filter(([h])=>h!=="attestation_paiement").map(([h,L])=>i`<option value=${h}>${L}</option>`)}</select></header>
        <table class="lignes"><thead><tr><th>Document</th><th>Personne</th><th>Date</th><th></th></tr></thead><tbody>
          ${v.slice(0,16).map(h=>i`<tr><td><button type="button" class="lien" onClick=${()=>a(h.id)}>${Ee[h.type]}</button></td><td>${m(h)}</td><td>${he(h.date)}</td><td><span class=${"etat "+("signeLe"in h&&!h.signeLe?"etat--du":h.partage?"etat--ok":"")}>${"signeLe"in h&&!h.signeLe?"À signer":h.partage?"Partagé":"Interne"}</span></td></tr>`)}
        </tbody></table>
        ${v.length>16&&i`<p class="note">Les 16 plus récents sur ${v.length}. Les autres sont dans chaque dossier.</p>`}
      </section>
      <div class="pile">
        <form class="carte-g" onSubmit=${h=>{h.preventDefault();let{res:L}=bt(r.type,r.patientId,r.type==="bilan"||r.type==="orientation"?{texte:"Texte à compléter.",...r.type==="orientation"?{confrereId:"c1"}:{}}:{});M("Document créé, gardé ici tant qu’il n’est pas partagé."),a(L)}}>
          <h2>Établir un document</h2>
          <${D} libelle="Modèle"><select value=${r.type} onChange=${h=>o({...r,type:h.target.value})}>${["attestation_suivi","bilan","orientation","cadre"].map(h=>i`<option value=${h}>${Ee[h]}</option>`)}</select><//>
          <p class="note">${Ro[r.type]}.</p>
          <${D} libelle="Pour"><select value=${r.patientId} onChange=${h=>o({...r,patientId:h.target.value})}>${e.patients.slice().sort((h,L)=>h.nom.localeCompare(L.nom)).map(h=>i`<option value=${h.id}>${J(h)}</option>`)}</select><//>
          <button class="btn btn--plein">Établir</button>
        </form>
        <section class="carte-g">
          <h2>Modèles de messages</h2>
          <div class="puces">${e.modeles.map(h=>i`<button type="button" class="puce" aria-pressed=${h.id===l} onClick=${()=>{d(h.id),$(null)}}>${h.titre}</button>`)}
            <button type="button" class="puce" onClick=${()=>{let{res:h}=Ls(null,{titre:"Nouveau modèle",texte:"Bonjour {prenom}, "});d(h),$(null)}}>+ Nouveau</button></div>
          ${p&&i`<form onSubmit=${h=>{if(h.preventDefault(),!p.titre.trim()||!p.texte.trim())return;let{annuler:L}=Ls(p.id,{titre:p.titre.trim(),texte:p.texte.trim()});$(null),M("Modèle enregistré.",L)}}>
            <${D} libelle="Intitulé"><input value=${p.titre} onInput=${h=>$({...p,titre:h.target.value})} /><//>
            <${D} libelle="Texte" aide="{prenom} est remplacé par le prénom."><textarea rows="4" value=${p.texte} onInput=${h=>$({...p,texte:h.target.value})}></textarea><//>
            <div class="actions"><button type="button" class="btn btn--danger-doux" onClick=${()=>{var L;let{annuler:h}=$a(p.id);d((L=e.modeles.find(j=>j.id!==p.id))==null?void 0:L.id),M("Modèle supprimé.",h)}}>Supprimer</button><button class="btn btn--plein" disabled=${!u}>Enregistrer</button></div>
          </form>`}
        </section>
      </div>
    </div>
    ${y&&i`<${Ve} etat=${e} doc=${y} fermer=${()=>a(null)} actions=${!y.partage&&!("signeLe"in y)&&i`<button type="button" class="btn btn--danger-doux" onClick=${()=>{let{annuler:h}=ta(y.id);a(null),M("Document supprimé.",h)}}>Supprimer</button>`} />`}`}function ui({etat:e}){let[t,s]=_({initiales:"",texte:""}),[n,a]=_({titre:"",organisme:"",date:R(),heures:7}),[r,o]=_({}),l=R(),d=l.slice(0,4),c=(e.blocs||[]).filter(p=>p.type!=="ecriture"&&p.date>=l).sort((p,v)=>p.date.localeCompare(v.date)).slice(0,6),u=(e.blocs||[]).filter(p=>(p.type==="supervision"||p.type==="intervision")&&p.date<l&&p.date.startsWith(d)),$=e.formations.filter(p=>p.date<l&&p.date.startsWith(d)).reduce((p,v)=>p+v.heures,0);return i`
    <header class="g-tete"><div><h1>Supervision et formation</h1><p>En ${d} : ${u.length} temps de supervision ou d’intervision (${fe(u.reduce((p,v)=>p+v.dur,0))}), ${$} h de formation.</p></div></header>
    <p class="prive"><${qt} /> Les personnes ne sont désignées que par leurs initiales. Rien ici n’est visible dans un espace patient.</p>
    <div class="superv">
      <section class="carte-g"><h2>Questions à porter en supervision</h2>
        <form class="question-ajout" onSubmit=${p=>{if(p.preventDefault(),!t.texte.trim())return;let{annuler:v}=ua(t.initiales.trim()||"—",t.texte.trim());s({initiales:"",texte:""}),M("Question notée.",v)}}>
          <input aria-label="Initiales" placeholder="Initiales" maxlength="8" value=${t.initiales} onInput=${p=>s({...t,initiales:p.target.value})} />
          <input aria-label="La question" placeholder="Ce qui me questionne" value=${t.texte} onInput=${p=>s({...t,texte:p.target.value})} />
          <button class="btn btn--plein" disabled=${!t.texte.trim()}>Noter</button>
        </form>
        <ul class="questions">${e.questions.slice().sort((p,v)=>p.traite-v.traite||v.date.localeCompare(p.date)).map(p=>{var v;return i`<li class=${p.traite?"traite":""}>
          <b>${p.initiales}</b><div><p>${p.texte}</p><small>${U(K(p.date))}</small>
          ${p.traite?i`<p class="retour-s">${p.retour}</p>`:i`<div class="ajout"><input aria-label=${`Retour pour ${p.initiales}`} placeholder="Ce que j’en retiens" value=${r[p.id]||""} onInput=${y=>o({...r,[p.id]:y.target.value})} /><button type="button" class="btn" disabled=${!((v=r[p.id])!=null&&v.trim())} onClick=${()=>{let{annuler:y}=ca(p.id,{traite:!0,retour:r[p.id].trim()});M("Question classée.",y)}}>Classer</button></div>`}</div>
        </li>`})}</ul>
      </section>
      <div class="pile">
        <section class="carte-g"><h2>Prochains temps réservés</h2><ul class="liste liste--fine">${c.map(p=>i`<li><span><b>${p.titre}</b><small>${U(K(p.date))}, ${T(p.t)} · ${fe(p.dur)} · ${p.lieu}</small></span></li>`)}</ul><a class="lien" href="#/gestion/semaine">Voir dans la semaine</a></section>
        <section class="carte-g"><h2>Formations</h2><ul class="liste liste--fine">${e.formations.slice().sort((p,v)=>v.date.localeCompare(p.date)).map(p=>i`<li><span><b>${p.titre}</b><small>${_e(p.date)} · ${p.organisme} · ${p.heures} h${p.date>=l?" · à venir":""}</small></span><button type="button" class="lien lien--doux" onClick=${()=>{let{annuler:v}=pa(p.id);M("Retirée.",v)}}>Retirer</button></li>`)}</ul>
          <form class="ajout ajout--empile" onSubmit=${p=>{if(p.preventDefault(),!n.titre.trim())return;let{annuler:v}=da({...n,titre:n.titre.trim()});a({...n,titre:"",organisme:""}),M("Formation ajoutée.",v)}}>
            <input aria-label="Intitulé de la formation" placeholder="Intitulé" value=${n.titre} onInput=${p=>a({...n,titre:p.target.value})} />
            <input aria-label="Organisme" placeholder="Organisme" value=${n.organisme} onInput=${p=>a({...n,organisme:p.target.value})} />
            <input aria-label="Date de la formation" type="date" value=${n.date} onInput=${p=>p.target.value&&a({...n,date:p.target.value})} />
            <input aria-label="Heures" type="number" min="1" value=${n.heures} onInput=${p=>a({...n,heures:+p.target.value||1})} />
            <button class="btn" disabled=${!n.titre.trim()}>Ajouter</button>
          </form>
        </section>
      </div>
    </div>`}function ci({etat:e}){let[t,s]=_(""),n=e.patients.filter(a=>a.statut==="termine"&&De(`${J(a)} ${a.motif} ${a.bilan}`).includes(De(t.trim()))).sort((a,r)=>(r.finLe||"").localeCompare(a.finLe||""));return i`
    <header class="g-tete"><div><h1>Archives</h1><p>${n.length} suivis terminés. Les dossiers sont conservés vingt ans, puis détruits.</p></div>
      <input type="search" class="g-recherche-locale" aria-label="Chercher dans les archives" placeholder="Nom, motif, bilan" value=${t} onInput=${a=>s(a.target.value)} /></header>
    <ul class="archives">${n.map(a=>{let r=e.rdv.filter(o=>o.patientId===a.id&&o.statut==="honore").length;return i`<li class="carte-g">
        <header><span class="pastille">${Re(a)}</span><div><h2>${J(a)}</h2><small>${new Intl.DateTimeFormat("fr-FR",{month:"short",year:"numeric"}).format(new Date(a.depuis+"T12:00"))} à ${a.finLe?new Intl.DateTimeFormat("fr-FR",{month:"short",year:"numeric"}).format(new Date(a.finLe+"T12:00")):""} · ${r} séances</small></div></header>
        <p><b>Motif.</b> ${a.motif}</p><p><b>Bilan.</b> ${a.bilan}</p>
        <div class="actions actions--gauche"><a class="btn btn--petit" href=${"#/gestion/patients/"+a.id}>Ouvrir le dossier</a><button type="button" class="btn btn--petit" onClick=${()=>{let{annuler:o}=Qn(a.id);M(`Suivi de ${a.prenom} rouvert.`,o)}}>Rouvrir</button></div>
      </li>`})}</ul>
    ${!n.length&&i`<p class="vide vide--page">Aucune archive ne correspond.</p>`}`}var Ro,di=ae(()=>{ce();ve();pe();$e();Pe();Tt();Ro={cadre:"Au début de chaque suivi, à signer",attestation_suivi:"Employeur, école, mutuelle",attestation_paiement:"Remboursement par la mutuelle",bilan:"À la fin d’un suivi",orientation:"Vers un confrère ou une consœur",accord_parental:"Avant de recevoir un mineur"}});function pi({etat:e}){let t=e.reglages,[s,n]=_(""),[a,r]=_(!1),[o,l]=_(!1),d=t.fermetures.filter(p=>p>=R()),c=o?d:d.slice(0,8);function u(p,v,y,m){let b=structuredClone(t.horaires);if(b[p][v][y]=St(m),b[p][v][0]>=b[p][v][1])return M("L’heure de début doit précéder l’heure de fin.");let{annuler:f}=Rt({horaires:b});M(`Horaires du ${ze[p]} mis à jour.`,f)}function $(p,v){let y=structuredClone(t.horaires);v?y[p]=p===6?[[540,750]]:[[540,780],[840,1080]]:delete y[p];let{annuler:m}=Rt({horaires:y});M(v?`Le ${ze[p]} est ouvert.`:`Le ${ze[p]} est fermé à la réservation.`,m)}return i`
    <header class="g-tete"><div><h1>Réglages</h1><p>Ces règles s’appliquent au site, à l’espace patient et à votre semaine.</p></div></header>
    <div class="reglages">
      <section>
        <h2>Disponibilités</h2>
        ${Object.entries(ze).map(([p,v])=>{let y=+p;return i`<div class="reglages__jour">
            <label class="interrupteur"><input type="checkbox" role="switch" checked=${!!t.horaires[y]} onChange=${m=>$(y,m.target.checked)} /><span>${v}</span></label>
            <div class="plages">
              ${t.horaires[y]?t.horaires[y].map((m,b)=>i`<span><input type="time" aria-label=${`${v}, début`} value=${ct(m[0])} onChange=${f=>f.target.value&&u(y,b,0,f.target.value)} /> à <input type="time" aria-label=${`${v}, fin`} value=${ct(m[1])} onChange=${f=>f.target.value&&u(y,b,1,f.target.value)} /></span>`):i`<span class="note">Fermé</span>`}
            </div>
          </div>`})}
      </section>
      <section>
        <h2>Règles de réservation</h2>
        <${D} libelle="Délai d’annulation sans frais" aide="En heures avant la séance. Affiché sur le site et dans l’espace patient.">
          <select value=${t.delaiAnnulation} onChange=${p=>{let{annuler:v}=Rt({delaiAnnulation:+p.target.value});M("Délai enregistré.",v)}}>${[24,48,72].map(p=>i`<option value=${p}>${p} heures</option>`)}</select>
        <//>
        <${D} libelle="Pause minimale entre deux séances">
          <select value=${t.pause} onChange=${p=>{let{annuler:v}=Rt({pause:+p.target.value});M("Pause enregistrée.",v)}}>${[0,10,15,20,30].map(p=>i`<option value=${p}>${p} minutes</option>`)}</select>
        <//>
        <h2>Fermetures</h2>
        <form class="filtres" onSubmit=${p=>{if(p.preventDefault(),!s||t.fermetures.includes(s))return;let{annuler:v}=Rt({fermetures:[...t.fermetures,s].sort()});n(""),M("Jour fermé à la réservation.",v)}}>
          <input type="date" aria-label="Jour de fermeture" min=${R()} value=${s} onInput=${p=>n(p.target.value)} />
          <button class="btn" disabled=${!s}>Fermer ce jour</button>
        </form>
        ${c.length?i`<ul class="liste liste--fine fermetures">${c.map(p=>i`<li><span>${G(p)}</span><button type="button" class="lien lien--doux" onClick=${()=>{let{annuler:v}=Rt({fermetures:t.fermetures.filter(y=>y!==p)});M("Jour rouvert.",v)}}>Rouvrir</button></li>`)}</ul>`:i`<p class="vide">Aucune fermeture prévue.</p>`}
        ${d.length>8&&i`<button type="button" class="lien" onClick=${()=>l(!o)}>${o?"Réduire":`Voir les ${d.length} fermetures à venir`}</button>`}
      </section>
      <section class="reglages__tarifs">
        <h2>Séances et honoraires</h2>
        ${e.services.map(p=>i`<div class="tarif">
          <b>${p.nom}</b>
          <label><span>Durée (min)</span><input type="number" min="20" max="120" step="5" value=${p.duree} onChange=${v=>{let y=+v.target.value;if(y>=20&&y<=120){let{annuler:m}=Is(p.id,{duree:y});M("Durée enregistrée.",m)}else M("Durée entre 20 et 120 minutes.")}} /></label>
          <label><span>Honoraires (€)</span><input type="number" min="0" step="1" value=${p.prix/100} onChange=${v=>{let y=Math.round(+v.target.value*100);if(y>0){let{annuler:m}=Is(p.id,{prix:y});M(`Nouveau tarif : ${F(y)}. Les factures existantes ne changent pas.`,m)}else M("Indiquez un montant positif.")}} /></label>
        </div>`)}
      </section>
      <section>
        <h2>Démonstration</h2>
        <p class="note">Les données sont enregistrées dans ce navigateur seulement.</p>
        <button type="button" class="btn btn--danger-doux" onClick=${()=>r(!0)}>Réinitialiser la démonstration</button>
      </section>
    </div>
    ${a&&i`<${ge} titre="Réinitialiser la démonstration" texte="Les données reviennent au jeu d’exemple." action="Réinitialiser" danger oui=${()=>{Nn(),M("Démonstration réinitialisée.")}} fermer=${()=>r(!1)} />`}`}var mi=ae(()=>{ce();ve();pe();$e()});var $i={};Ns($i,{Gestion:()=>ko});function Do({etat:e,fermer:t}){let[s,n]=_(""),[a,r]=_(0),o=De(s.trim()),l=$=>{let p=e.patients.find(v=>v.id===$);return p?J(p):""},d=[...Ts.map(([$,p])=>({g:"Vue",t:p,h:"#/gestion"+($?"/"+$:"")})),...e.patients.map($=>({g:"Patient",t:J($),d:$.motif,h:"#/gestion/patients/"+$.id})),...e.demandes.map($=>({g:"Demande",t:`${$.prenom} ${$.nom}`,d:$.message,h:"#/gestion/demandes/"+$.id})),...e.factures.map($=>({g:"Facture",t:$.num,d:`${l($.patientId)}, ${K($.date)}`,h:`#/gestion/patients/${$.patientId}/honoraires`})),...e.documents.filter($=>$.patientId).map($=>({g:"Document",t:`${Ee[$.type]}, ${l($.patientId)}`,h:`#/gestion/patients/${$.patientId}/documents`})),...e.notes.map($=>({g:"Note privée",t:$.theme,d:`${l($.patientId)}, ${K($.date)}`,h:"#/gestion/notes/"+$.rdvId}))],c=(o?d.filter($=>De(`${$.t} ${$.d||""}`).includes(o)):d.filter($=>$.g==="Vue")).slice(0,12),u=$=>{$&&(t(),Me($.h))};return i`<${me} titre="Rechercher" fermer=${t} large>
    <input type="search" autofocus aria-label="Rechercher dans le cabinet" placeholder="Une personne, une facture, un thème de note…" value=${s} onInput=${$=>{n($.target.value),r(0)}}
      onKeyDown=${$=>{$.key==="ArrowDown"?($.preventDefault(),r(Math.min(c.length-1,a+1))):$.key==="ArrowUp"?($.preventDefault(),r(Math.max(0,a-1))):$.key==="Enter"&&($.preventDefault(),u(c[a]))}} />
    <ul class="resultats">${c.map(($,p)=>i`<li><button type="button" aria-current=${p===a?"true":null} onClick=${()=>u($)}><small>${$.g}</small><span><b>${$.t}</b>${$.d&&i`<small>${$.d}</small>`}</span></button></li>`)}</ul>
    ${!c.length&&i`<p class="vide">Rien ne correspond.</p>`}
    <p class="note">Flèches pour parcourir, Entrée pour ouvrir.</p>
  <//>`}function ko({vue:e="",id:t,onglet:s}){let n=At(),[a,r]=_(!1),[o,,l]=Ts.find(([c])=>c===e)||Ts[0],d={demandes:n.demandes.filter(c=>c.statut==="nouvelle").length,messages:n.messages.filter(c=>c.de==="patient"&&!c.lu).length,notes:hn(n).length,attente:n.attente.length};return te(()=>{let c=document.querySelector(".g-nav"),u=c==null?void 0:c.querySelector("a[aria-current]");u&&c.scrollWidth>c.clientWidth&&(c.scrollLeft=u.offsetLeft-c.clientWidth/2+u.offsetWidth/2)},[o]),te(()=>r(!1),[e,t]),te(()=>{let c=u=>{((u.metaKey||u.ctrlKey)&&u.key.toLowerCase()==="k"||u.key==="/"&&!u.target.closest("input, textarea, select"))&&(u.preventDefault(),r(!0))};return addEventListener("keydown",c),()=>removeEventListener("keydown",c)},[]),i`<div class="gestion">
    <aside class="g-cote">
      <a class="marque" href="#/gestion">Amarelle<small>Cabinet de ${n.reglages.praticienne}</small></a>
      <button type="button" class="g-chercher" onClick=${()=>r(!0)}>Rechercher<kbd>/</kbd></button>
      <nav class="g-nav" aria-label="Gestion">
        ${fi.map(c=>i`<div class="g-groupe">${c.map(([u,$])=>i`<a href=${"#/gestion"+(u?"/"+u:"")} aria-current=${o===u?"page":null}><span>${$}</span>${d[u]?i`<em class=${u==="attente"||u==="notes"?"doux":""}>${d[u]}</em>`:""}</a>`)}</div>`)}
      </nav>
      <${_t} face="gestion" dans />
      <p class="g-pied">Projet de démonstration conçu par Venio. Entreprise et données fictives.</p>
    </aside>
    <main class=${"g-vue g-vue--"+(o||"jour")}>
      <${l} key=${o} etat=${n} id=${t} onglet=${s} />
      <div class="g-fin"><${_t} face="gestion" dans /><p class="pied__venio">Projet de démonstration conçu par Venio. Entreprise et données fictives.</p></div>
    </main>
    ${a&&i`<${Do} etat=${n} fermer=${()=>r(!1)} />`}
  </div>`}var fi,Ts,vi=ae(()=>{ce();ve();pe();$e();Pe();Ja();Ba();ns();Ya();Ka();ti();si();ai();oi();di();mi();fi=[[["","Aujourd’hui",Ua],["semaine","Semaine",Ha],["notes","Notes de séance",Va]],[["demandes","Demandes",Wa],["patients","Patients",Za],["attente","Liste d’attente",ei],["messages","Messages",ri]],[["factures","Factures",ni],["pilotage","Pilotage",ii]],[["documents","Documents",li],["supervision","Supervision",ui],["archives","Archives",ci],["reglages","Réglages",pi]]],Ts=fi.flat()});var it=(e,t,s)=>{e[t]||Object.defineProperty(e,t,{value:s,writable:!0,configurable:!0})};it(globalThis,"structuredClone",e=>e===void 0?e:JSON.parse(JSON.stringify(e)));function yi(e){let t=Math.trunc(e)||0,s=t<0?this.length+t:t;return s<0?void 0:this[s]}var Ci=Object.getPrototypeOf(Int8Array);for(let e of[Array,String,Ci])it(e.prototype,"at",yi);it(Array.prototype,"findLast",function(e,t){for(let s=this.length-1;s>=0;s--)if(e.call(t,this[s],s,this))return this[s]});it(Array.prototype,"findLastIndex",function(e,t){for(let s=this.length-1;s>=0;s--)if(e.call(t,this[s],s,this))return s;return-1});it(Object,"hasOwn",(e,t)=>Object.prototype.hasOwnProperty.call(e,t));if(!("showModal"in document.createElement("dialog"))){let e=document.createElement("style");e.textContent="dialog{display:none}dialog[open]{display:block;position:fixed;top:0;right:0;bottom:0;left:0;margin:auto;height:fit-content;height:-moz-fit-content;max-height:100vh;overflow:auto;z-index:9999;color:#111;background:#fff;box-shadow:0 0 0 100vmax rgba(0,0,0,.45)}",document.head.prepend(e);let t=Object.getPrototypeOf(document.createElement("dialog"));Object.defineProperty(t,"open",{configurable:!0,get(){return this.hasAttribute("open")}}),it(t,"showModal",function(){this.setAttribute("open","")}),it(t,"close",function(){this.removeAttribute("open")}),addEventListener("keydown",s=>{let n=s.key==="Escape"&&[...document.querySelectorAll("dialog[open]")].pop();if(!n)return;["cancel","Cancel"].map(r=>!n.dispatchEvent(new Event(r,{cancelable:!0}))).includes(!0)||n.close()})}it(CanvasRenderingContext2D.prototype,"roundRect",function(e,t,s,n,a=0){let r=Math.min(Number(a)||0,Math.abs(s)/2,Math.abs(n)/2);this.moveTo(e+r,t),this.arcTo(e+s,t,e+s,t+n,r),this.arcTo(e+s,t+n,e,t+n,r),this.arcTo(e,t+n,e,t,r),this.arcTo(e,t,e+s,t,r),this.closePath()});var Hs="venio-demo-",Vs="venio-demos-ouvertes",Us=Hs+"15-psychologue",ji=3e6,Js=e=>e.startsWith(Hs),rs=e=>e===Us||e.startsWith(`${Us}-`),_n=e=>e.length*(/[^\0-\xff]/.test(e)?2:1);try{let e=()=>Object.keys(localStorage).filter(Js),t=Storage.prototype.setItem,s=()=>{try{return JSON.parse(localStorage.getItem(Vs))||{}}catch{return{}}},n=o=>{try{t.call(localStorage,Vs,JSON.stringify(o))}catch{}},a=o=>{let l=s();n(Object.fromEntries(e().map(d=>[d,o.includes(d)?Date.now():l[d]??0])))},r=(o,l,d)=>{let c=s(),u=new Map(e().filter(v=>v!==o).map(v=>[v,_n(v)+_n(localStorage.getItem(v)??"")])),$=[...u.values()].reduce((v,y)=>v+y,_n(o)+_n(l)),p=[];for(let v of[...u.keys()].filter(y=>!rs(y)).sort((y,m)=>(c[y]??0)-(c[m]??0))){if($<=d)break;$-=u.get(v),p.push(v),delete c[v]}if(p.length){n(c);for(let v of p)localStorage.removeItem(v)}};a(e().filter(rs)),Storage.prototype.setItem=function(o,l){let d=String(o);if(!Js(d)||this!==localStorage)return t.call(this,o,l);let c=String(l);r(d,c,ji);try{t.call(this,d,c)}catch{r(d,c,0),t.call(this,d,c)}a([d])},addEventListener("storage",o=>{o.key&&rs(o.key)&&o.newValue===null&&!(o.key in s())&&o.stopImmediatePropagation()},!0)}catch{}ce();var xr="attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }",yr=`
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
`;var us=-.1,Ot=4,an=6,Rn=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),Dn=[{h:0,zenith:"#1d4964",milieu:"#86a9b0",bas:"#ffc6a0",soleil:"#ff9150",sy:.045},{h:.34,zenith:"#39798f",milieu:"#a8cbc8",bas:"#f9e2bd",soleil:"#ffc276",sy:.14},{h:.68,zenith:"#2b5a6e",milieu:"#b7b4a2",bas:"#ffc37d",soleil:"#ffa040",sy:.075},{h:1,zenith:"#0b2434",milieu:"#27505f",bas:"#cf8c6a",soleil:"#ff824a",sy:.012}].map(e=>({...e,zenith:Rn(e.zenith),milieu:Rn(e.milieu),bas:Rn(e.bas),soleil:Rn(e.soleil)})),Ue=(e,t,s)=>e+(t-e)*s,kn=(e,t,s)=>e.map((n,a)=>Ue(n,t[a],s)),cs=e=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,e)));function Di(e){let t=0;for(;t<Dn.length-2&&e>Dn[t+1].h;)t++;let s=Dn[t],n=Dn[t+1],a=Math.min(1,Math.max(0,(e-s.h)/(n.h-s.h)));return{zenith:kn(s.zenith,n.zenith,a),milieu:kn(s.milieu,n.milieu,a),bas:kn(s.bas,n.bas,a),soleil:kn(s.soleil,n.soleil,a),sy:Ue(s.sy,n.sy,a)}}function Cr(e){let t=e.getContext("webgl",{antialias:!1,alpha:!1,powerPreference:"high-performance"}),s=matchMedia("(prefers-reduced-motion: reduce)"),n=new Set,a=null;if(t){let m=(f,h)=>{let L=t.createShader(f);return t.shaderSource(L,h),t.compileShader(L),t.getShaderParameter(L,t.COMPILE_STATUS)||console.warn(t.getShaderInfoLog(L)),L},b=t.createProgram();if(t.attachShader(b,m(t.VERTEX_SHADER,xr)),t.attachShader(b,m(t.FRAGMENT_SHADER,yr)),t.linkProgram(b),t.getProgramParameter(b,t.LINK_STATUS)){t.useProgram(b),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let f=t.getAttribLocation(b,"p");t.enableVertexAttribArray(f),t.vertexAttribPointer(f,2,t.FLOAT,!1,0,0),a=Object.fromEntries(["uRes","uTemps","uSouffle","uCalme","uHorizon","uSoleilX","uSoleilY","uGalet","uRegard","uZenith","uMilieu","uBas","uSoleil","uOnde"].map(h=>[h,t.getUniformLocation(b,h)]))}}document.documentElement.classList.toggle("sans-webgl",!a);let r={active:!1,image:0,temps:8,calme:.3,phase:0,souffle:0,tenu:!1,lacheDepuis:99,cycles:0,inspire:!0,echelle:matchMedia("(max-width: 700px)").matches?.75:.85,moyenne:16,dernier:0,regard:[0,0],cible:[0,0],ondes:[],derniereOnde:0,pose:null};function o(){let m=innerWidth<760,b=[...document.querySelectorAll("[data-pose]")],f=innerWidth/innerHeight,h=q=>{let[H,S,N,ee,ne=us]=(m&&q.dataset.poseM?q.dataset.poseM:q.dataset.pose).split(",").map(Number);return{x:H*.5*f,y:S,r:Math.min(N,.43*f),h:ee,hz:ne}};if(!b.length)return{x:0,y:.11,r:Math.min(.25,.43*f),h:0,hz:us};let L=innerHeight/2,j=b.map(q=>{let H=q.getBoundingClientRect(),S=Math.max(0,(H.height-innerHeight)/2),N=H.top+H.height/2-L;return{el:q,d:Math.sign(N)*Math.max(0,Math.abs(N)-S)}}),O=null,g=null;for(let q of j)q.d<=0?O=q:g||(g=q);if(!O)return h(g.el);if(!g)return h(O.el);let I=cs(-O.d/(g.d-O.d)),z=h(O.el),Y=h(g.el);return{x:Ue(z.x,Y.x,I),y:Ue(z.y,Y.y,I),r:Ue(z.r,Y.r,I),h:Ue(z.h,Y.h,I),hz:Ue(z.hz,Y.hz,I)}}function l(){let m=Math.min(devicePixelRatio||1,1.5)*r.echelle,b=Math.max(2,Math.round(e.clientWidth*Math.min(m,1.25))),f=Math.max(2,Math.round(e.clientHeight*Math.min(m,1.25)));(e.width!==b||e.height!==f)&&(e.width=b,e.height=f,t.viewport(0,0,b,f))}function d(m){let b=s.matches,f=o();if(!r.pose||b)r.pose=f;else{let O=1-Math.exp(-m*6);for(let g of["x","y","r","h","hz"])r.pose[g]=Ue(r.pose[g],f[g],O)}if(document.documentElement.style.setProperty("--heure",r.pose.h.toFixed(2)),!a)return;l();let h=Di(r.pose.h),L=b?.55:r.souffle;t.uniform2f(a.uRes,e.width,e.height),t.uniform1f(a.uTemps,r.temps),t.uniform1f(a.uSouffle,L),t.uniform1f(a.uCalme,b?.82:r.calme),t.uniform1f(a.uHorizon,r.pose.hz),t.uniform1f(a.uSoleilX,.2+r.regard[0]*.08-r.pose.x*.5),t.uniform1f(a.uSoleilY,h.sy),t.uniform3f(a.uGalet,r.pose.x,r.pose.y+L*.012,r.pose.r*(.9+.12*L)),t.uniform2f(a.uRegard,r.regard[0],r.regard[1]),t.uniform3fv(a.uZenith,h.zenith),t.uniform3fv(a.uMilieu,h.milieu),t.uniform3fv(a.uBas,h.bas),t.uniform3fv(a.uSoleil,h.soleil);let j=new Float32Array(20);r.ondes.forEach((O,g)=>j.set([O.x,O.z,O.age,O.force],g*4)),t.uniform4fv(a.uOnde,j),t.drawArrays(t.TRIANGLES,0,3)}function c(m){let b=r.inspire;if(r.tenu)r.lacheDepuis=0,r.inspire=!0,r.souffle=Math.min(1,r.souffle+m/Ot),r.calme=Math.min(1,r.calme+m/22);else if(r.lacheDepuis+=m,r.lacheDepuis<an)r.inspire=!1,r.souffle=Math.max(0,r.souffle-m/an),r.calme=Math.min(1,r.calme+m/26),r.phase=Ot+an*(1-r.souffle);else{r.phase=(r.phase+m)%(Ot+an),r.inspire=r.phase<Ot;let f=r.inspire?cs(r.phase/Ot):1-cs((r.phase-Ot)/an);r.souffle=Ue(r.souffle,f,Math.min(1,m*5))}!b&&r.inspire&&r.cycles++,r.calme=Math.min(1,r.calme+m/60),r.temps+=m*Ue(1,.38,r.calme);for(let f of[0,1])r.regard[f]=Ue(r.regard[f],r.cible[f],1-Math.exp(-m*2));r.ondes.forEach(f=>f.age+=m),r.ondes=r.ondes.filter(f=>f.age<6)}function u(m){if(!r.active)return;let b=r.dernier?m-r.dernier:16;r.dernier=m;let f=Math.min(.05,b/1e3);r.moyenne=r.moyenne*.95+Math.min(b,80)*.05,r.image++,r.image%24===0&&r.image>48&&(r.moyenne>24?r.echelle=Math.max(.55,r.echelle-.1):r.moyenne>19?r.echelle=Math.max(.55,r.echelle-.05):r.moyenne<17.5&&(r.echelle=Math.min(1,r.echelle+.04))),c(f),d(f),a||document.documentElement.style.setProperty("--souffle",r.souffle.toFixed(3)),n.forEach(h=>h(r)),requestAnimationFrame(u)}let $=0,p=()=>{!r.active||!s.matches||$||($=requestAnimationFrame(()=>{$=0,d(0)}))};function v(){let m=r.voulu&&!document.hidden;if(e.hidden=!r.voulu,!m){r.active=!1;return}if(s.matches){r.active=!0,r.dernier=0,d(0),n.forEach(b=>b(r));return}r.active||(r.active=!0,r.dernier=0,requestAnimationFrame(u))}function y(m,b,f){let h=(m-innerWidth/2)/innerHeight,j=((innerHeight/2-b)/innerHeight-us)*.8;if(j>-.02)return;let O=.34/-j;r.ondes.push({x:h*.8*O,z:O,age:0,force:f}),r.ondes.length>5&&r.ondes.shift()}return addEventListener("pointermove",m=>{r.cible=[m.clientX/innerWidth*2-1,1-m.clientY/innerHeight*2],r.active&&performance.now()-r.derniereOnde>420&&(r.derniereOnde=performance.now(),y(m.clientX,m.clientY,.45))},{passive:!0}),addEventListener("pointerdown",m=>{r.active&&!m.target.closest("button, a, input, select, textarea, label, dialog, .panneau")&&y(m.clientX,m.clientY,1)},{passive:!0}),addEventListener("scroll",p,{passive:!0}),addEventListener("resize",()=>{p(),s.matches&&v()}),document.addEventListener("visibilitychange",()=>{document.hidden?r.active=!1:v()}),s.addEventListener("change",()=>{r.active=!1,v()}),e.addEventListener("webglcontextlost",m=>{m.preventDefault(),r.active=!1,document.documentElement.classList.add("sans-webgl")}),{montrer(m){r.voulu=m,m||(r.active=!1),v()},rafraichir(){r.voulu&&s.matches&&requestAnimationFrame(()=>d(0))},tenir(m){r.tenu!==m&&(r.tenu=m,m&&(r.lacheDepuis=0))},ecouter(m){return n.add(m),m(r),()=>n.delete(m)},reduit:()=>s.matches}}ce();ve();pe();$e();function Fi({scene:e}){let t=tt(null),s=tt(null),n=tt(null);te(()=>e.ecouter(o=>{if(!t.current)return;let l=e.reduit()?"Respirez":o.inspire?"Inspirez":"Expirez";t.current.textContent!==l&&(t.current.textContent=l),s.current.style.transform=`scaleX(${(e.reduit()?.5:o.souffle).toFixed(3)})`;let d=o.calme<.55?"L’eau bouge encore.":o.calme<.9?"Elle se pose.":"Elle est calme.";n.current.textContent!==d&&(n.current.textContent=d)}),[]);let a=o=>l=>{o&&l.pointerId!=null&&l.currentTarget.setPointerCapture(l.pointerId),e.tenir(o)},r=o=>l=>{(l.key===" "||l.key==="Enter")&&(l.preventDefault(),e.tenir(o))};return i`<div class="souffle">
    <p class="souffle__mot" ref=${t} aria-hidden="true"></p>
    <button type="button" class="souffle__tenir" onPointerDown=${a(!0)} onPointerUp=${a(!1)} onPointerCancel=${a(!1)}
      onKeyDown=${r(!0)} onKeyUp=${r(!1)} onBlur=${()=>e.tenir(!1)} onContextMenu=${o=>o.preventDefault()}>
      <span class="souffle__jauge"><i ref=${s}></i></span>
      Maintenez pour inspirer
    </button>
    <p class="souffle__etat" ref=${n}></p>
  </div>`}var Oi=(e,t,s)=>{let n=[];for(let a=0;a<40&&n.length<12;a++){let r=A(t,a),o=ln(e,r,s);o.length&&n.push({date:r,libres:o})}return n};function Ni({choix:e,setChoix:t}){let s=At(),n=re(s,e.serviceId),a=Oi(s,A(R(),1),n.duree),r=a.find(h=>h.date===e.date)||a[0],o=r!=null&&r.libres.includes(e.t)?e.t:null,[l,d]=_({prenom:"",nom:"",email:"",tel:"",message:"",accord:!1}),[c,u]=_({}),[$,p]=_(null),[v,y]=_(!1),m=h=>({value:l[h],onInput:L=>d({...l,[h]:L.target.value})}),b=h=>{t({...e,...h}),p(null)};function f(h){h.preventDefault();let L=Dt(l);if(o==null&&(L.creneau="Choisissez un horaire."),l.accord||(L.accord="Cochez la case pour envoyer votre demande."),u(L),Object.keys(L).length){requestAnimationFrame(()=>{var j;return(j=document.querySelector('.rdv [aria-invalid="true"], .rdv .champ__erreur'))==null?void 0:j.scrollIntoView({block:"center"})});return}try{Fr({prenom:l.prenom.trim(),nom:l.nom.trim(),email:l.email.trim(),tel:l.tel.trim(),message:l.message.trim(),serviceId:n.id,mode:e.mode,date:r.date,t:o}),p({prenom:l.prenom.trim(),date:r.date,t:o})}catch(j){u({creneau:j.message})}}return $?i`<div class="panneau rdv rdv--envoye" role="status">
      <h2>C’est noté, ${$.prenom}.</h2>
      <p>Votre demande pour ${G($.date)} à ${T($.t)} est réservée le temps de la réponse. ${s.reglages.praticienne} confirme sous deux jours ouvrés.</p>
      <div class="actions">
        <a class="btn btn--plein" href="#/client">Suivre ma demande</a>
        <a class="btn" href="#/gestion/demandes">La voir arriver au cabinet</a>
      </div>
    </div>`:i`<form class="panneau rdv" onSubmit=${f} novalidate>
    <h2>Prendre rendez-vous</h2>
    <div class="rdv__ligne">
      <${D} libelle="Séance">
        <select value=${n.id} onChange=${h=>b({serviceId:h.target.value,t:null})}>
          ${s.services.map(h=>i`<option value=${h.id}>${h.nom}, ${fe(h.duree)}, ${F(h.prix)}</option>`)}
        </select>
      <//>
      <div class="bascule" role="group" aria-label="Lieu de la séance">
        ${Object.entries(Ce).map(([h,L])=>i`<button type="button" aria-pressed=${e.mode===h} onClick=${()=>b({mode:h})}>${L}</button>`)}
      </div>
    </div>
    ${r?i`
      <div class="jours" role="group" aria-label="Jour">
        ${a.map(h=>i`<button type="button" aria-pressed=${h.date===r.date} aria-label=${G(h.date)} onClick=${()=>b({date:h.date,t:null})}>
          <span>${jt(h.date)}</span><b>${le(h.date).getDate()}</b><small>${new Intl.DateTimeFormat("fr-FR",{month:"short"}).format(le(h.date))}</small>
        </button>`)}
      </div>
      <p class="rdv__date">${U(G(r.date))}</p>
      <div class="heures" role="group" aria-label="Horaire">
        ${r.libres.map(h=>i`<button type="button" aria-pressed=${o===h} onClick=${()=>{b({date:r.date,t:h}),u({...c,creneau:null})}}>${T(h)}</button>`)}
      </div>`:i`<p>Aucun créneau libre dans les prochaines semaines.</p>`}
    ${c.creneau&&i`<p class="champ__erreur" role="alert">${c.creneau}</p>`}
    <p class="rdv__attente">Rien ne convient ? <button type="button" class="lien" onClick=${()=>y(!0)}>Rejoindre la liste d’attente</button></p>
    <div class="duo">
      <${D} libelle="Prénom" erreur=${c.prenom}><input autocomplete="given-name" aria-invalid=${!!c.prenom} ...${m("prenom")} /><//>
      <${D} libelle="Nom" erreur=${c.nom}><input autocomplete="family-name" aria-invalid=${!!c.nom} ...${m("nom")} /><//>
      <${D} libelle="E-mail" erreur=${c.email}><input type="email" autocomplete="email" aria-invalid=${!!c.email} ...${m("email")} /><//>
      <${D} libelle="Téléphone" erreur=${c.tel}><input type="tel" autocomplete="tel" placeholder="01 99 00 00 00" aria-invalid=${!!c.tel} ...${m("tel")} /><//>
    </div>
    <${D} libelle="Ce qui vous amène (facultatif)" aide="Quelques mots suffisent. Vous pourrez en parler de vive voix.">
      <textarea rows="3" ...${m("message")}></textarea>
    <//>
    <label class="case"><input type="checkbox" checked=${l.accord} aria-invalid=${!!c.accord} onChange=${h=>d({...l,accord:h.target.checked})} />
      <span>J’accepte que ces informations servent à préparer le rendez-vous.</span></label>
    ${c.accord&&i`<p class="champ__erreur" role="alert">${c.accord}</p>`}
    <button class="btn btn--plein btn--large">${o==null?"Envoyer la demande":`Demander ${jt(r.date)} ${le(r.date).getDate()} à ${T(o)}`}</button>
    <p class="note">Aucun paiement à la réservation. Annulation ou déplacement sans frais jusqu’à ${s.reglages.delaiAnnulation}\u00a0h avant.</p>
    ${v&&i`<${Vi} serviceId=${n.id} depart=${l} fermer=${()=>y(!1)} />`}
  </form>`}function Vi({serviceId:e,depart:t,fermer:s}){let[n,a]=_({prenom:t.prenom,nom:t.nom,email:t.email,tel:t.tel,note:""}),[r,o]=_({jours:[],moment:"soir",mode:"cabinet"}),[l,d]=_({}),c=$=>({value:n[$],onInput:p=>a({...n,[$]:p.target.value})});function u($){$.preventDefault();let p=Dt(n);r.jours.length||(p.jours="Choisissez au moins un jour."),d(p),!Object.keys(p).length&&(Un({...n,serviceId:e,prefs:r}),M("Vous êtes sur la liste d’attente. Le cabinet vous écrit dès qu’une place se libère."),s())}return i`<${me} titre="Liste d’attente" fermer=${s}>
    <form onSubmit=${u} novalidate>
      <div class="duo">
        <${D} libelle="Prénom" erreur=${l.prenom}><input ...${c("prenom")} /><//>
        <${D} libelle="Nom" erreur=${l.nom}><input ...${c("nom")} /><//>
        <${D} libelle="E-mail" erreur=${l.email}><input type="email" ...${c("email")} /><//>
        <${D} libelle="Téléphone" erreur=${l.tel}><input type="tel" ...${c("tel")} /><//>
      </div>
      <${gt} valeur=${r} changer=${o} />
      ${l.jours&&i`<p class="champ__erreur" role="alert">${l.jours}</p>`}
      <div class="actions"><button type="button" class="btn" onClick=${s}>Annuler</button><button class="btn btn--plein">M’inscrire</button></div>
    </form>
  <//>`}var $n=e=>t=>{var n;t.preventDefault();let s=document.getElementById(e);s.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),(n=s.querySelector("h2"))==null||n.focus({preventScroll:!0})};function ba({scene:e,ancre:t}){let s=At(),[n,a]=_({serviceId:"premier",mode:"cabinet",date:null,t:null}),[r,o]=_("premier");return te(()=>{e.rafraichir()}),te(()=>{t==="rdv"&&document.getElementById("rendez-vous").scrollIntoView()},[t]),i`<div class="site">
    <header class="entete">
      <a class="marque" href="#/" onClick=${l=>{l.preventDefault(),scrollTo({top:0,behavior:"smooth"})}}>Amarelle</a>
      <nav aria-label="Sections">
        <a href="#/" onClick=${$n("cabinet")}>Le cabinet</a>
        <a href="#/" onClick=${$n("seances")}>Les séances</a>
        <a class="entete__rdv" href="#/rdv" onClick=${$n("rendez-vous")}>Rendez-vous</a>
      </nav>
    </header>

    <main>
      <section class="accueil" data-pose="0,0.12,0.25,0" data-pose-m="0,0.11,0.4,0">
        <${Fi} scene=${e} />
        <div class="accueil__bas">
          <h1>Cabinet Amarelle</h1>
          <p>${s.reglages.praticienne}, psychologue clinicienne.<br />Au cabinet à Paris et à distance.</p>
          <a class="btn btn--aube" href="#/rdv" onClick=${$n("rendez-vous")}>Prendre un premier rendez-vous</a>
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
            ${s.services.map(l=>i`<li class=${r===l.id?"ouvert":""}>
              <button type="button" aria-expanded=${r===l.id} onClick=${()=>o(r===l.id?null:l.id)}>
                <span>${l.nom}</span><small>${fe(l.duree)}</small><b>${F(l.prix)}</b>
              </button>
              ${r===l.id&&i`<div class="seances__detail">
                <p>${l.texte}</p>
                <a class="lien" href="#/rdv" onClick=${d=>{a({...n,serviceId:l.id,t:null}),$n("rendez-vous")(d)}}>Choisir un horaire</a>
              </div>`}
            </li>`)}
          </ul>
          <p class="note">Honoraires réglés après chaque séance. Exonérés de TVA.</p>
        </div>
      </section>

      <section id="rendez-vous" class="prise" data-pose="-0.56,0.09,0.17,1" data-pose-m="0.2,0.33,0.12,0.92">
        <${Ni} choix=${n} setChoix=${a} />
      </section>
    </main>

    <footer class="pied" data-pose="0,0.23,0.15,1" data-pose-m="0,0.3,0.2,1">
      <p class="pied__marque">Amarelle</p>
      <address>${s.reglages.adresse}<br /><a href=${"tel:"+s.reglages.tel.replace(/\s/g,"")}>${s.reglages.tel}</a><br />${s.reglages.email}</address>
      <${Gt} compact />
      <p class="pied__venio">Projet de démonstration conçu par Venio. Entreprise et données fictives.</p>
    </footer>
  </div>`}$e();var ss=Cr(document.getElementById("scene")),hi=()=>location.hash.replace(/^#\/?/,"").split("/").filter(Boolean),qo={client:()=>Promise.resolve().then(()=>(Na(),Oa)).then(e=>e.Client),gestion:()=>Promise.resolve().then(()=>(vi(),$i)).then(e=>e.Gestion)},zs={};function Po(){let[e,t]=_(hi()),[,s]=_(0);te(()=>{let o=()=>t(hi());return addEventListener("hashchange",o),()=>removeEventListener("hashchange",o)},[]);let n=e[0]==="client"?"client":e[0]==="gestion"?"gestion":"site",a=n==="site"||n==="client"&&!e[1];te(()=>{document.body.dataset.face=n,document.body.dataset.decor=a?"1":"",ss.montrer(a),n!=="site"&&ss.tenir(!1),document.title=n==="site"?"Cabinet Amarelle, psychologue à Paris et à distance":n==="client"?"Mon espace, Cabinet Amarelle":"Gestion, Cabinet Amarelle",n!=="site"&&!zs[n]&&qo[n]().then(o=>{zs[n]=o,s(l=>l+1)})},[n,a]),te(()=>{e[0]!=="rdv"&&scrollTo(0,0)},[n,e[1],e[2]]),te(()=>{ss.rafraichir()});let r=zs[n];return i`
    ${n==="site"&&i`<${ba} scene=${ss} ancre=${e[0]} /><${_t} face="site" />`}
    ${n==="client"&&(r?i`<${r} section=${e[1]} id=${e[2]} />`:i`<p class="chargement">Ouverture de votre espace…</p>`)}
    ${n==="gestion"&&(r?i`<${r} vue=${e[1]} id=${e[2]} onglet=${e[3]} />`:i`<p class="chargement">Ouverture du cabinet…</p>`)}
    <${ha} />`}var bi=document.getElementById("app");bi.textContent="";hr(i`<${Po} />`,bi);
