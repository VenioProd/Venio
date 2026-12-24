var Ev=Object.defineProperty;var Ue=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var zo=(n,e)=>{for(var t in e)Ev(n,t,{get:e[t],enumerable:!0})};function bs(n,e){for(var t in e)n[t]=e[t];return n}function Hp(n){var e=n.parentNode;e&&e.removeChild(n)}function Wp(n,e,t){var i,s,r,a={};for(r in e)r=="key"?i=e[r]:r=="ref"?s=e[r]:a[r]=e[r];if(arguments.length>2&&(a.children=arguments.length>3?Zo.call(arguments,2):t),typeof n=="function"&&n.defaultProps!=null)for(r in n.defaultProps)a[r]===void 0&&(a[r]=n.defaultProps[r]);return Ho(n,a,i,s,null)}function Ho(n,e,t,i,s){var r={type:n,props:e,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:s??++zp};return ht.vnode!=null&&ht.vnode(r),r}function Jo(n){return n.children}function Wo(n,e){this.props=n,this.context=e}function Sr(n,e){if(e==null)return n.__?Sr(n.__,n.__.__k.indexOf(n)+1):null;for(var t;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null)return t.__e;return typeof n.type=="function"?Sr(n):null}function qp(n){var e,t;if((n=n.__)!=null&&n.__c!=null){for(n.__e=n.__c.base=null,e=0;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null){n.__e=n.__c.base=t.__e;break}return qp(n)}}function $p(n){(!n.__d&&(n.__d=!0)&&wa.push(n)&&!Yo.__r++||Cp!==ht.debounceRendering)&&((Cp=ht.debounceRendering)||Vp)(Yo)}function Yo(){for(var n;Yo.__r=wa.length;)n=wa.sort(function(e,t){return e.__v.__b-t.__v.__b}),wa=[],n.some(function(e){var t,i,s,r,a,o;e.__d&&(a=(r=(t=e).__v).__e,(o=t.__P)&&(i=[],(s=bs({},r)).__v=r.__v+1,ju(o,r,s,t.__n,o.ownerSVGElement!==void 0,r.__h!=null?[a]:null,i,a??Sr(r),r.__h),Zp(i,r),r.__e!=a&&qp(r)))})}function Xp(n,e,t,i,s,r,a,o,l,c){var u,d,h,m,p,x,f,v=i&&i.__k||Gp,y=v.length;for(t.__k=[],u=0;u<e.length;u++)if((m=t.__k[u]=(m=e[u])==null||typeof m=="boolean"?null:typeof m=="string"||typeof m=="number"||typeof m=="bigint"?Ho(null,m,null,null,m):Array.isArray(m)?Ho(Jo,{children:m},null,null,null):m.__b>0?Ho(m.type,m.props,m.key,null,m.__v):m)!=null){if(m.__=t,m.__b=t.__b+1,(h=v[u])===null||h&&m.key==h.key&&m.type===h.type)v[u]=void 0;else for(d=0;d<y;d++){if((h=v[d])&&m.key==h.key&&m.type===h.type){v[d]=void 0;break}h=null}ju(n,m,h=h||Xo,s,r,a,o,l,c),p=m.__e,(d=m.ref)&&h.ref!=d&&(f||(f=[]),h.ref&&f.push(h.ref,null,m),f.push(d,m.__c||p,m)),p!=null?(x==null&&(x=p),typeof m.type=="function"&&m.__k!=null&&m.__k===h.__k?m.__d=l=Yp(m,l,n):l=jp(n,m,h,v,p,l),c||t.type!=="option"?typeof t.type=="function"&&(t.__d=l):n.value=""):l&&h.__e==l&&l.parentNode!=n&&(l=Sr(h))}for(t.__e=x,u=y;u--;)v[u]!=null&&(typeof t.type=="function"&&v[u].__e!=null&&v[u].__e==t.__d&&(t.__d=Sr(i,u+1)),Kp(v[u],v[u]));if(f)for(u=0;u<f.length;u++)Jp(f[u],f[++u],f[++u])}function Yp(n,e,t){var i,s;for(i=0;i<n.__k.length;i++)(s=n.__k[i])&&(s.__=n,e=typeof s.type=="function"?Yp(s,e,t):jp(t,s,s,n.__k,s.__e,e));return e}function jp(n,e,t,i,s,r){var a,o,l;if(e.__d!==void 0)a=e.__d,e.__d=void 0;else if(t==null||s!=r||s.parentNode==null)e:if(r==null||r.parentNode!==n)n.appendChild(s),a=null;else{for(o=r,l=0;(o=o.nextSibling)&&l<i.length;l+=2)if(o==s)break e;n.insertBefore(s,r),a=r}return a!==void 0?a:s.nextSibling}function Rp(n,e,t){e[0]==="-"?n.setProperty(e,t):n[e]=t==null?"":typeof t!="number"||Rv.test(e)?t:t+"px"}function Go(n,e,t,i,s){var r;e:if(e==="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof i=="string"&&(n.style.cssText=i=""),i)for(e in i)t&&e in t||Rp(n.style,e,"");if(t)for(e in t)i&&t[e]===i[e]||Rp(n.style,e,t[e])}else if(e[0]==="o"&&e[1]==="n")r=e!==(e=e.replace(/Capture$/,"")),e=e.toLowerCase()in n?e.toLowerCase().slice(2):e.slice(2),n.l||(n.l={}),n.l[e+r]=t,t?i||n.addEventListener(e,r?Pp:Ip,r):n.removeEventListener(e,r?Pp:Ip,r);else if(e!=="dangerouslySetInnerHTML"){if(s)e=e.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(e!=="href"&&e!=="list"&&e!=="form"&&e!=="tabIndex"&&e!=="download"&&e in n)try{n[e]=t??"";break e}catch{}typeof t=="function"||(t!=null&&(t!==!1||e[0]==="a"&&e[1]==="r")?n.setAttribute(e,t):n.removeAttribute(e))}}function Ip(n){this.l[n.type+!1](ht.event?ht.event(n):n)}function Pp(n){this.l[n.type+!0](ht.event?ht.event(n):n)}function ju(n,e,t,i,s,r,a,o,l){var c,u,d,h,m,p,x,f,v,y,A,S=e.type;if(e.constructor!==void 0)return null;t.__h!=null&&(l=t.__h,o=e.__e=t.__e,e.__h=null,r=[o]),(c=ht.__b)&&c(e);try{e:if(typeof S=="function"){if(f=e.props,v=(c=S.contextType)&&i[c.__c],y=c?v?v.props.value:c.__:i,t.__c?x=(u=e.__c=t.__c).__=u.__E:("prototype"in S&&S.prototype.render?e.__c=u=new S(f,y):(e.__c=u=new Wo(f,y),u.constructor=S,u.render=Pv),v&&v.sub(u),u.props=f,u.state||(u.state={}),u.context=y,u.__n=i,d=u.__d=!0,u.__h=[]),u.__s==null&&(u.__s=u.state),S.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=bs({},u.__s)),bs(u.__s,S.getDerivedStateFromProps(f,u.__s))),h=u.props,m=u.state,d)S.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(S.getDerivedStateFromProps==null&&f!==h&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(f,y),!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(f,u.__s,y)===!1||e.__v===t.__v){u.props=f,u.state=u.__s,e.__v!==t.__v&&(u.__d=!1),u.__v=e,e.__e=t.__e,e.__k=t.__k,e.__k.forEach(function(w){w&&(w.__=e)}),u.__h.length&&a.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(f,u.__s,y),u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(h,m,p)})}u.context=y,u.props=f,u.state=u.__s,(c=ht.__r)&&c(e),u.__d=!1,u.__v=e,u.__P=n,c=u.render(u.props,u.state,u.context),u.state=u.__s,u.getChildContext!=null&&(i=bs(bs({},i),u.getChildContext())),d||u.getSnapshotBeforeUpdate==null||(p=u.getSnapshotBeforeUpdate(h,m)),A=c!=null&&c.type===Jo&&c.key==null?c.props.children:c,Xp(n,Array.isArray(A)?A:[A],e,t,i,s,r,a,o,l),u.base=e.__e,e.__h=null,u.__h.length&&a.push(u),x&&(u.__E=u.__=null),u.__e=!1}else r==null&&e.__v===t.__v?(e.__k=t.__k,e.__e=t.__e):e.__e=Iv(t.__e,e,t,i,s,r,a,l);(c=ht.diffed)&&c(e)}catch(w){e.__v=null,(l||r!=null)&&(e.__e=o,e.__h=!!l,r[r.indexOf(o)]=null),ht.__e(w,e,t)}}function Zp(n,e){ht.__c&&ht.__c(e,n),n.some(function(t){try{n=t.__h,t.__h=[],n.some(function(i){i.call(t)})}catch(i){ht.__e(i,t.__v)}})}function Iv(n,e,t,i,s,r,a,o){var l,c,u,d=t.props,h=e.props,m=e.type,p=0;if(m==="svg"&&(s=!0),r!=null){for(;p<r.length;p++)if((l=r[p])&&(l===n||(m?l.localName==m:l.nodeType==3))){n=l,r[p]=null;break}}if(n==null){if(m===null)return document.createTextNode(h);n=s?document.createElementNS("http://www.w3.org/2000/svg",m):document.createElement(m,h.is&&h),r=null,o=!1}if(m===null)d===h||o&&n.data===h||(n.data=h);else{if(r=r&&Zo.call(n.childNodes),c=(d=t.props||Xo).dangerouslySetInnerHTML,u=h.dangerouslySetInnerHTML,!o){if(r!=null)for(d={},p=0;p<n.attributes.length;p++)d[n.attributes[p].name]=n.attributes[p].value;(u||c)&&(u&&(c&&u.__html==c.__html||u.__html===n.innerHTML)||(n.innerHTML=u&&u.__html||""))}if((function(x,f,v,y,A){var S;for(S in v)S==="children"||S==="key"||S in f||Go(x,S,null,v[S],y);for(S in f)A&&typeof f[S]!="function"||S==="children"||S==="key"||S==="value"||S==="checked"||v[S]===f[S]||Go(x,S,f[S],v[S],y)})(n,h,d,s,o),u)e.__k=[];else if(p=e.props.children,Xp(n,Array.isArray(p)?p:[p],e,t,i,s&&m!=="foreignObject",r,a,r?r[0]:t.__k&&Sr(t,0),o),r!=null)for(p=r.length;p--;)r[p]!=null&&Hp(r[p]);o||("value"in h&&(p=h.value)!==void 0&&(p!==n.value||m==="progress"&&!p)&&Go(n,"value",p,d.value,!1),"checked"in h&&(p=h.checked)!==void 0&&p!==n.checked&&Go(n,"checked",p,d.checked,!1))}return n}function Jp(n,e,t){try{typeof n=="function"?n(e):n.current=e}catch(i){ht.__e(i,t)}}function Kp(n,e,t){var i,s;if(ht.unmount&&ht.unmount(n),(i=n.ref)&&(i.current&&i.current!==n.__e||Jp(i,null,e)),(i=n.__c)!=null){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(r){ht.__e(r,e)}i.base=i.__P=null}if(i=n.__k)for(s=0;s<i.length;s++)i[s]&&Kp(i[s],e,typeof n.type!="function");t||n.__e==null||Hp(n.__e),n.__e=n.__d=void 0}function Pv(n,e,t){return this.constructor(n,t)}function Qp(n,e,t){var i,s,r;ht.__&&ht.__(n,e),s=(i=typeof t=="function")?null:t&&t.__k||e.__k,r=[],ju(e,n=(!i&&t||e).__k=Wp(Jo,null,[n]),s||Xo,Xo,e.ownerSVGElement!==void 0,!i&&t?[t]:s?null:e.firstChild?Zo.call(e.childNodes):null,r,!i&&t?t:s?s.__e:e.firstChild,i),Zp(r,n)}function Zu(n,e){ht.__h&&ht.__h(di,n,jo||e),jo=0;var t=di.__H||(di.__H={__:[],__h:[]});return n>=t.__.length&&t.__.push({}),t.__[n]}function z(n){return jo=1,Lv(tf,n)}function Lv(n,e,t){var i=Zu(Ko++,2);return i.t=n,i.__c||(i.__=[t?t(e):tf(void 0,e),function(s){var r=i.t(i.__[0],s);i.__[0]!==r&&(i.__=[r,i.__[1]],i.__c.setState({}))}],i.__c=di),i.__}function ft(n,e){var t=Zu(Ko++,3);!ht.__s&&ef(t.__H,e)&&(t.__=n,t.__H=e,di.__H.__h.push(t))}function jt(n){return jo=5,Dv(function(){return{current:n}},[])}function Dv(n,e){var t=Zu(Ko++,7);return ef(t.__H,e)&&(t.__=n(),t.__H=e,t.__h=n),t.__}function Nv(){Xu.forEach(function(n){if(n.__P)try{n.__H.__h.forEach(qo),n.__H.__h.forEach(Yu),n.__H.__h=[]}catch(e){n.__H.__h=[],ht.__e(e,n.__v)}}),Xu=[]}function qo(n){var e=di;typeof n.__c=="function"&&n.__c(),di=e}function Yu(n){var e=di;n.__c=n.__(),di=e}function ef(n,e){return!n||n.length!==e.length||e.some(function(t,i){return t!==n[i]})}function tf(n,e){return typeof e=="function"?e(n):e}var Zo,ht,zp,wa,Vp,Cp,$v,Xo,Gp,Rv,Ko,di,Lp,jo,Xu,Dp,Np,Fp,Up,kp,Op,nf,Bp,b,mt=Ue(()=>{Xo={},Gp=[],Rv=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;Zo=Gp.slice,ht={__e:function(n,e){for(var t,i,s;e=e.__;)if((t=e.__c)&&!t.__)try{if((i=t.constructor)&&i.getDerivedStateFromError!=null&&(t.setState(i.getDerivedStateFromError(n)),s=t.__d),t.componentDidCatch!=null&&(t.componentDidCatch(n),s=t.__d),s)return t.__E=t}catch(r){n=r}throw n}},zp=0,Wo.prototype.setState=function(n,e){var t;t=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=bs({},this.state),typeof n=="function"&&(n=n(bs({},t),this.props)),n&&bs(t,n),n!=null&&this.__v&&(e&&this.__h.push(e),$p(this))},Wo.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),$p(this))},Wo.prototype.render=Jo,wa=[],Vp=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Yo.__r=0,$v=0;jo=0,Xu=[],Dp=ht.__b,Np=ht.__r,Fp=ht.diffed,Up=ht.__c,kp=ht.unmount;ht.__b=function(n){di=null,Dp&&Dp(n)},ht.__r=function(n){Np&&Np(n),Ko=0;var e=(di=n.__c).__H;e&&(e.__h.forEach(qo),e.__h.forEach(Yu),e.__h=[])},ht.diffed=function(n){Fp&&Fp(n);var e=n.__c;e&&e.__H&&e.__H.__h.length&&(Xu.push(e)!==1&&Lp===ht.requestAnimationFrame||((Lp=ht.requestAnimationFrame)||function(t){var i,s=function(){clearTimeout(r),Op&&cancelAnimationFrame(i),setTimeout(t)},r=setTimeout(s,100);Op&&(i=requestAnimationFrame(s))})(Nv)),di=void 0},ht.__c=function(n,e){e.some(function(t){try{t.__h.forEach(qo),t.__h=t.__h.filter(function(i){return!i.__||Yu(i)})}catch(i){e.some(function(s){s.__h&&(s.__h=[])}),e=[],ht.__e(i,t.__v)}}),Up&&Up(n,e)},ht.unmount=function(n){kp&&kp(n);var e=n.__c;if(e&&e.__H)try{e.__H.__.forEach(qo)}catch(t){ht.__e(t,e.__v)}};Op=typeof requestAnimationFrame=="function";nf=function(n,e,t,i){var s;e[0]=0;for(var r=1;r<e.length;r++){var a=e[r++],o=e[r]?(e[0]|=a?1:2,t[e[r++]]):e[++r];a===3?i[0]=o:a===4?i[1]=Object.assign(i[1]||{},o):a===5?(i[1]=i[1]||{})[e[++r]]=o:a===6?i[1][e[++r]]+=o+"":a?(s=n.apply(o,nf(n,o,t,["",null])),i.push(s),o[0]?e[0]|=2:(e[r-2]=0,e[r]=s)):i.push(o)}return i},Bp=new Map,b=function(n){var e=Bp.get(this);return e||(e=new Map,Bp.set(this,e)),(e=nf(this,e.get(n)||(e.set(n,e=(function(t){for(var i,s,r=1,a="",o="",l=[0],c=function(h){r===1&&(h||(a=a.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?l.push(0,h,a):r===3&&(h||a)?(l.push(3,h,a),r=2):r===2&&a==="..."&&h?l.push(4,h,0):r===2&&a&&!h?l.push(5,0,!0,a):r>=5&&((a||!h&&r===5)&&(l.push(r,0,a,s),r=6),h&&(l.push(r,h,0,s),r=6)),a=""},u=0;u<t.length;u++){u&&(r===1&&c(),c(u));for(var d=0;d<t[u].length;d++)i=t[u][d],r===1?i==="<"?(c(),l=[l],r=3):a+=i:r===4?a==="--"&&i===">"?(r=1,a=""):a=i+a[0]:o?i===o?o="":a+=i:i==='"'||i==="'"?o=i:i===">"?(c(),r=1):r&&(i==="="?(r=5,s=a,a=""):i==="/"&&(r<5||t[u][d+1]===">")?(c(),r===3&&(l=l[0]),r=l,(l=l[0]).push(2,0,r),r=0):i===" "||i==="	"||i===`
`||i==="\r"?(c(),r=2):a+=i),r===3&&a==="!--"&&(r=4,l=l[0])}return c(),l})(n)),e),arguments,[])).length>1?e:e[0]}.bind(Wp)});var Qo,fn,Ta,te,re,$t,Aa,vt,zt,Rt,Ea,ze,Gs,Hs,It,Wn,Ze,qe,hi,Kn,wr,sn,Ke,Fv,Uv,Ne,Xe,qn,at=Ue(()=>{Qo=n=>String(n).padStart(2,"0"),fn=(n,e="12:00")=>new Date(`${n}T${e}:00`),Ta=n=>`${n.getFullYear()}-${Qo(n.getMonth()+1)}-${Qo(n.getDate())}`,te=()=>Ta(new Date),re=(n,e)=>{let t=fn(n);return t.setDate(t.getDate()+e),Ta(t)},$t=(n,e)=>{let t=fn(n),i=t.getDate();return t.setDate(1),t.setMonth(t.getMonth()+e),t.setDate(Math.min(i,new Date(t.getFullYear(),t.getMonth()+1,0).getDate())),Ta(t)},Aa=n=>(fn(n).getDay()+6)%7+1,vt=n=>re(n,1-Aa(n)),zt=(n,e)=>Math.round((fn(e)-fn(n))/864e5),Rt=n=>Number(n.slice(0,2))*60+Number(n.slice(3,5)),Ea=n=>`${Qo(Math.floor(n/60))}:${Qo(n%60)}`,ze=n=>`${Number(n.slice(0,2))} h${n.slice(3,5)==="00"?"":" "+n.slice(3,5)}`,Gs=n=>new Intl.DateTimeFormat("fr-FR",n),Hs={long:Gs({weekday:"long",day:"numeric",month:"long"}),short:Gs({weekday:"short",day:"numeric",month:"short"}),day:Gs({day:"numeric",month:"short"}),num:Gs({day:"2-digit",month:"2-digit",year:"numeric"}),wd:Gs({weekday:"short"}),month:Gs({month:"long",year:"numeric"}),mon:Gs({month:"short"})},It=n=>Hs.long.format(fn(n)),Wn=n=>Hs.short.format(fn(n)),Ze=n=>Hs.day.format(fn(n)),qe=n=>Hs.num.format(fn(n)),hi=n=>Hs.wd.format(fn(n)).replace(".",""),Kn=n=>Hs.month.format(fn(n)),wr=n=>Hs.mon.format(fn(n)),sn=n=>{let e=zt(te(),n);return e===0?"aujourd’hui":e===1?"demain":e===-1?"hier":It(n)},Ke=n=>n.charAt(0).toUpperCase()+n.slice(1),Fv=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}),Uv=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0}),Ne=n=>(n%100===0?Uv:Fv).format(n/100),Xe=(n,e=0)=>new Intl.NumberFormat("fr-FR",{maximumFractionDigits:e}).format(n),qn=(n,e,t=e+"s")=>`${Xe(n)} ${Math.abs(n)>1?t:e}`});var Qn,kv,ei,Mt,Ov,ti=Ue(()=>{Qn={quads:"Quadriceps",ischios:"Ischios",fessiers:"Fessiers",mollets:"Mollets",dos:"Dos",lombaires:"Lombaires",pecs:"Pectoraux",epaules:"Épaules",biceps:"Biceps",triceps:"Triceps",abdos:"Abdos"},kv=[["squat","Squat barre","Jambes",["quads","fessiers"],["ischios","lombaires","abdos"],4,6,50,150],["front","Squat avant","Jambes",["quads"],["fessiers","abdos"],3,6,35,120],["deadlift","Soulevé de terre","Jambes",["ischios","fessiers","lombaires"],["dos","quads"],4,5,60,180],["rdl","Soulevé roumain","Jambes",["ischios","fessiers"],["lombaires"],3,8,40,120],["thrust","Hip thrust","Jambes",["fessiers"],["ischios"],4,8,60,90],["lunge","Fentes marchées","Jambes",["quads","fessiers"],["ischios","abdos"],3,10,14,90],["bulgare","Fente bulgare","Jambes",["quads","fessiers"],["ischios"],3,8,12,90],["calf","Mollets debout","Jambes",["mollets"],[],3,15,30,60],["nordic","Nordic hamstring","Jambes",["ischios"],["mollets"],3,6,0,90],["bench","Développé couché","Poussée",["pecs","triceps"],["epaules"],4,8,30,120],["ohp","Développé militaire","Poussée",["epaules"],["triceps","abdos"],3,8,22.5,120],["pushup","Pompes","Poussée",["pecs"],["triceps","epaules","abdos"],3,12,0,60],["dips","Dips","Poussée",["triceps","pecs"],["epaules"],3,8,0,90],["pullup","Tractions","Tirage",["dos","biceps"],["abdos"],4,5,0,120],["row","Rowing barre","Tirage",["dos"],["biceps","lombaires"],4,8,32.5,90],["pulldown","Tirage vertical","Tirage",["dos"],["biceps"],3,10,35,75],["facepull","Face pull","Tirage",["epaules"],["dos"],3,15,15,60],["curl","Curl haltères","Tirage",["biceps"],[],3,10,9,60],["plank","Gainage planche (s)","Tronc",["abdos"],["epaules"],3,45,0,45],["pallof","Pallof press","Tronc",["abdos"],[],3,12,10,45],["boxjump","Saut sur box","Puissance",["quads","fessiers"],["mollets"],4,5,0,90],["kbswing","Kettlebell swing","Puissance",["fessiers","ischios"],["lombaires","epaules"],4,15,16,60],["sled","Poussée de traîneau (m)","Puissance",["quads","mollets"],["fessiers","abdos"],5,20,60,90],["sprint","Sprints en côte (s)","Course",["fessiers","mollets"],["quads","ischios"],8,12,0,75],["tempo","Course au tempo (min)","Course",["mollets","quads"],["ischios"],3,8,0,90]],ei=kv.map(([n,e,t,i,s,r,a,o,l])=>({id:n,name:e,family:t,primary:i,secondary:s,sets:r,reps:a,load:o,rest:l})),Mt=n=>ei.find(e=>e.id===n),Ov={squat:["squat",["Pieds à la largeur des épaules, pointes légèrement ouvertes.","Descendez hanches et genoux ensemble, trois secondes.","Remontez en poussant le milieu du pied."],"Les genoux qui rentrent à la remontée.","Inspirez debout, bloquez, soufflez en haut."],front:["squat",["Barre sur l’avant des épaules, coudes hauts.","Buste le plus vertical possible.","Descendez entre les talons."],"Les coudes qui tombent : la barre part en avant.","Inspirez avant de descendre."],deadlift:["lift",["Barre contre les tibias, milieu du pied dessous.","Dos gainé, épaules juste devant la barre.","Poussez le sol, la barre longe les jambes."],"Le bas du dos qui s’arrondit au décollage.","Grande inspiration, gainage, soufflez verrouillé."],rdl:["lift",["Genoux à peine fléchis, ils ne bougent plus.","Reculez les hanches jusqu’à sentir l’arrière des cuisses.","La barre frôle les jambes."],"Transformer le mouvement en squat.","Inspirez en descendant."],thrust:["thrust",["Bas des omoplates sur le bord du banc.","Tibias verticaux en haut.","Serrez les fessiers deux secondes."],"Cambrer pour monter plus haut.","Soufflez en montant."],lunge:["lunge",["Grand pas, buste droit.","Le genou arrière descend vers le sol.","Poussez dans le talon avant."],"Un pas trop court qui écrase le genou.","Inspirez en descendant."],bulgare:["lunge",["Pied arrière posé sur le banc.","Descendez à la verticale.","Poids sur la jambe avant."],"Partir trop près du banc.","Soufflez en remontant."],calf:["calf",["Avant du pied sur une cale.","Étirez en bas, sans rebond.","Montez le plus haut possible."],"Des demi-répétitions rapides.","Respiration régulière."],nordic:["plank",["Chevilles tenues, genoux sur un coussin.","Corps droit des genoux à la tête.","Freinez la chute aussi longtemps que possible."],"Casser aux hanches.","Soufflez en freinant."],bench:["bench",["Omoplates serrées, pieds au sol.","La barre touche le bas de la poitrine.","Poussez en gardant les poignets droits."],"Décoller les fesses du banc.","Inspirez à la descente, soufflez à la poussée."],ohp:["press",["Poignées juste hors des épaules.","Fessiers serrés avant de pousser.","La tête passe sous la barre."],"Cambrer pour finir.","Soufflez au passage du front."],pushup:["pushup",["Mains sous les épaules.","Un seul bloc des talons à la tête.","Coudes à quarante-cinq degrés."],"Le bassin qui tombe.","Inspirez en bas, soufflez en poussant."],dips:["press",["Épaules basses, loin des oreilles.","Descendez jusqu’à l’angle droit.","Poussez sans verrouiller brutalement."],"Descendre trop bas sur une épaule sensible.","Soufflez en montant."],pullup:["pull",["Suspension complète au départ.","Coudes vers les côtes.","Menton au-dessus de la barre."],"Balancer les jambes pour s’aider.","Soufflez en tirant."],row:["row",["Buste penché, dos plat.","Tirez vers le nombril.","Reposez bras tendus."],"Redresser le buste à chaque tirage.","Soufflez en tirant."],pulldown:["pull",["Cuisses calées, buste à peine incliné.","Amenez la barre sur le haut de la poitrine.","Retenez la montée."],"Tirer derrière la nuque.","Soufflez en tirant."],facepull:["row",["Corde à hauteur du front.","Coudes hauts et ouverts.","Terminez les pouces vers l’arrière."],"Charger trop lourd et tirer avec le dos.","Respiration calme."],curl:["curl",["Coudes collés au buste.","Montez sans élan.","Freinez deux secondes."],"Basculer le buste pour lancer.","Soufflez en montant."],plank:["plank",["Coudes sous les épaules.","Ventre et fessiers serrés.","Regard au sol."],"Retenir sa respiration.","Expirations longues."],pallof:["press",["De profil au câble, poignée au sternum.","Tendez les bras sans tourner.","Tenez une seconde."],"Laisser le buste suivre le câble.","Soufflez bras tendus."],boxjump:["jump",["Box à hauteur confortable.","Armez les bras, hanches en arrière.","Atterrissez en silence puis descendez en marchant."],"Redescendre en sautant.","Soufflez à la réception."],kbswing:["swing",["Kettlebell un pas devant.","Les hanches lancent, les bras suivent.","Arrêt net à hauteur de poitrine."],"En faire un squat avec les bras.","Souffle sec à chaque extension."],sled:["run",["Bras tendus sur les montants.","Buste penché, petits pas puissants.","Poussez jusqu’au bout de la piste."],"Se redresser et perdre l’appui.","Soufflez à chaque pas."],sprint:["run",["Buste légèrement vers l’avant.","Appuis brefs sous le bassin.","Redescente en marchant."],"Partir à fond sur la première.","Récupérez complètement."],tempo:["run",["Allure où l’on dit trois mots.","Cadence régulière.","Épaules relâchées."],"Accélérer en fin de bloc.","Deux temps d’inspiration, deux d’expiration."]};for(let n of ei)[n.move,n.cues,n.error,n.breath]=Ov[n.id]});function Ni(n,e,t=te()){let i=U(n.plans,e.planId);if(i.kind==="abo"){if(!i.perWeek)return{plan:i,ms:e,unlimited:!0,left:1/0,label:"Illimité"};let r=Math.max(0,i.perWeek-Qu(n,e,t));return{plan:i,ms:e,left:r,total:i.perWeek,weekly:!0,label:`${r} sur ${i.perWeek} cette semaine`}}let s=Math.max(0,i.credits-zv(n,e));return{plan:i,ms:e,left:s,total:i.credits,label:`${s} séance${s>1?"s":""} sur ${i.credits}`}}function ni(n,e,t=te()){let i=n.memberships.filter(r=>r.memberId===e),s=i.filter(r=>U(n.plans,r.planId).kind==="abo").sort((r,a)=>a.start.localeCompare(r.start))[0];return i.filter(r=>r.start<=t&&(r.end>=t||r===s&&zt(r.end,t)<=31))}function Ws(n,e,t){let i=ni(n,e,t).map(s=>Ni(n,s,t)).filter(s=>s.left>0);return i.sort((s,r)=>(r.plan.kind==="abo")-(s.plan.kind==="abo")||s.ms.end.localeCompare(r.ms.end)),i[0]||null}function pi(n,e,t=te()){let i=ni(n,e,t).map(s=>Ni(n,s,t));return i.sort((s,r)=>(r.plan.kind==="abo")-(s.plan.kind==="abo")||(r.left>0)-(s.left>0)||s.ms.end.localeCompare(r.ms.end)),i[0]||null}function Ra(n,e,t){let i=kn(t),s=Ca(t);return n.bookings.find(r=>{if(r.memberId!==e||!el.has(r.status)||r.sessionId===t.id)return!1;let a=U(n.sessions,r.sessionId);return a&&kn(a)<s&&Ca(a)>i})}function qs(n,e,t,i=new Date){if(Ot(t,i))return{ok:!1,reason:"La séance a déjà commencé."};if($a(n,t.id).some(r=>r.memberId===e))return{ok:!1,reason:"Déjà inscrit à cette séance."};if(Ra(n,e,t))return{ok:!1,reason:"Une autre séance est déjà réservée à cette heure."};let s=Ws(n,e,t.date);return s?{ok:!0,wait:an(n,t)===0,pay:s}:{ok:!1,reason:ni(n,e,t.date).length?"Plus de séance disponible sur la formule à cette date.":"Aucune formule active à cette date."}}function yi(n,e,t,i=new Date){let s=U(n.sessions,t),r=qs(n,e,s,i);if(!r.ok)return r;let a={id:Ee(n,"b"),sessionId:t,memberId:e,at:te(),order:n.seq,status:r.wait?"wait":"booked",membershipId:r.wait?null:r.pay.ms.id};return n.bookings.push(a),{ok:!0,wait:r.wait,booking:a}}function td(n,e,t=new Date){let i=U(n.sessions,e),s=[];if(!i||Ot(i,t))return s;for(let r of mn(n,e)){if(an(n,i)===0)break;let a=Ws(n,r.memberId,i.date);!a||Ra(n,r.memberId,i)||(r.status="booked",r.membershipId=a.ms.id,s.push(r),n.messages.push({id:Ee(n,"x"),memberId:r.memberId,from:"studio",topic:"Planning",at:en(),read:!1,text:`Une place s’est libérée : votre séance du ${i.date.split("-").reverse().join("/")} à ${i.time.replace(":"," h ")} est confirmée.`}))}return s}function tl(n,e,{force:t=!1,now:i=new Date}={}){let s=U(n.bookings,e),r=U(n.sessions,s.sessionId),a=!t&&s.status==="booked"&&ed(n,r,i);s.status=a?"late":"cancelled",a||(s.membershipId=null);let o=td(n,r.id,i);return{late:a,promoted:o}}function nl(n,e){if(!e.date||!e.time)return"Indiquez la date et l’heure.";if(!Number.isInteger(e.capacity)||e.capacity<1||e.capacity>12)return"La capacité doit être comprise entre 1 et 12 personnes.";if(!(e.dur>=30&&e.dur<=120))return"La durée doit être comprise entre 30 et 120 minutes.";if(Rt(e.time)<Rt(Ju)||Rt(e.time)+e.dur>Rt(Ku))return"Le studio est ouvert de 7 h à 21 h.";let t=n.sessions.filter(a=>a.id!==e.id&&Vv(a,e)),i=t.find(a=>a.coachId===e.coachId);if(i)return`${U(n.coaches,e.coachId).first} anime déjà une séance à ${i.time.replace(":"," h ")}.`;let s=t.find(a=>a.roomId===e.roomId);if(s)return`${U(n.rooms,e.roomId).name} est occupé à ${s.time.replace(":"," h ")}.`;let r=e.id?rn(n,e.id).length:0;if(r>e.capacity)return`${r} personnes sont déjà inscrites : la capacité ne peut pas descendre en dessous.`;if(e.id){let a=rn(n,e.id).find(o=>Ra(n,o.memberId,e));if(a)return`${Re(U(n.members,a.memberId))} a déjà une autre séance à cette heure.`}return null}function Ia(n,{memberId:e,label:t,amount:i,issued:s=te(),due:r=re(s,7)}){let a=s.slice(0,4),o=n.invoiceSeq[a]=(n.invoiceSeq[a]||0)+1,l={id:Ee(n,"f"),number:`F-${a}-${String(o).padStart(4,"0")}`,memberId:e,label:t,amount:i,issued:s,due:r,paidAt:null,method:null,reminders:[]};return n.invoices.push(l),l}function il(n,e){return n.kind==="abo"?re($t(e,1),-1):re(e,n.validity)}function Pa(n,e,t,i=te()){let s=U(n.plans,t),r={id:Ee(n,"ms"),memberId:e,planId:t,start:i,end:il(s,i),usedBefore:0};n.memberships.push(r);let a=s.price>0?Ia(n,{memberId:e,label:s.name,amount:s.price}):null;return a&&(r.invoiceId=a.id),{ms:r,inv:a}}function Er(n,e,t,i=te()){let s=U(n.invoices,e);return!s||s.paidAt?null:(s.paidAt=i,s.method=t,s)}function Gv(n,e){if(n.deload&&e===4)return .85;let t=n.deload&&e>4?e-2:e-1;return 1+n.progression/100*t}function af(n,e=1){let t=Object.fromEntries(Object.keys(Qn).map(i=>[i,0]));for(let i of n.days)for(let s of i.items){let r=Mt(s.exId),a=ii(n,s,e);r.primary.forEach(o=>t[o]+=a),r.secondary.forEach(o=>t[o]+=a*.5)}return t}function On(n,e){let t={},i=n.logs.filter(s=>s.memberId===e).sort((s,r)=>s.date.localeCompare(r.date));for(let s of i)for(let r of s.items){if(!r.load)continue;let a=t[r.exId]||={exId:r.exId,best:0,bestReps:0,bestDate:"",points:[]},o=Xn(r.load,r.reps);a.points.push({date:s.date,load:r.load,reps:r.reps,est:o}),(o>Xn(a.best,a.bestReps)||!a.best)&&(a.best=r.load,a.bestReps=r.reps,a.bestDate=s.date)}return Object.values(t).sort((s,r)=>Xn(r.best,r.bestReps)-Xn(s.best,s.bestReps))}function Cr(n,e,t,i={}){let s=U(n.members,e),{topic:r,text:a}=id(n,t,{prenom:s?.first,...i});n.messages.push({id:Ee(n,"x"),memberId:e,from:"studio",topic:r,text:a,at:en(),read:!1})}var Bv,Tr,Ju,Ku,sf,el,Ee,U,Re,rf,kn,Ca,es,Ot,$a,rn,mn,an,Bt,zv,Qu,Xs,ed,Vv,en,xs,Wt,Ar,ct,sl,rl,Mi,ii,nd,of,_s,Si,Xn,al,id,si,lf,bt=Ue(()=>{at();ti();Bv=12,Tr=20,Ju="07:00",Ku="21:00",sf=new Set(["booked","present","absent","late"]),el=new Set(["booked","present","absent"]),Ee=(n,e)=>`${e}${n.seq=(n.seq||0)+1}`,U=(n,e)=>n.find(t=>t.id===e),Re=n=>n?`${n.first} ${n.last}`:"Membre supprimé",rf=n=>n?`${n.first[0]}${n.last[0]}`:"?",kn=n=>fn(n.date,n.time),Ca=n=>new Date(kn(n).getTime()+n.dur*6e4),es=(n,e=new Date)=>Ca(n)<=e,Ot=(n,e=new Date)=>kn(n)<=e,$a=(n,e)=>n.bookings.filter(t=>t.sessionId===e&&t.status!=="cancelled"&&t.status!=="late"),rn=(n,e)=>n.bookings.filter(t=>t.sessionId===e&&el.has(t.status)),mn=(n,e)=>n.bookings.filter(t=>t.sessionId===e&&t.status==="wait").sort((t,i)=>t.order-i.order),an=(n,e)=>Math.max(0,e.capacity-rn(n,e.id).length),Bt=n=>[...n].sort((e,t)=>(e.date+e.time).localeCompare(t.date+t.time)||e.id.localeCompare(t.id)),zv=(n,e)=>e.usedBefore+n.bookings.filter(t=>t.membershipId===e.id&&sf.has(t.status)).length,Qu=(n,e,t)=>{let i=vt(t);return n.bookings.filter(s=>{if(s.membershipId!==e.id||!sf.has(s.status))return!1;let r=U(n.sessions,s.sessionId);return r&&vt(r.date)===i}).length};Xs=n=>n.settings?.cancelHours??Bv,ed=(n,e,t=new Date)=>kn(e)-t<Xs(n)*36e5;Vv=(n,e)=>n.date===e.date&&Rt(n.time)<Rt(e.time)+e.dur&&Rt(e.time)<Rt(n.time)+n.dur;en=()=>{let n=new Date;return`${te()} ${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`},xs=n=>{let e=Math.round(n*100/(100+Tr));return{ht:e,tva:n-e,ttc:n}},Wt=(n,e=te())=>n.paidAt?"paid":n.due<e?"late":"open",Ar={paid:"Réglée",late:"En retard",open:"À régler"},ct=(n,e)=>n.reduce((t,i)=>t+e(i),0);sl=n=>Math.max(0,zt(n.due,te()));rl=n=>Math.round(n*2)/2,Mi=(n,e,t)=>rl(e.load*Gv(n,t)),ii=(n,e,t)=>n.deload&&t===4?Math.max(1,e.sets-1):e.sets;nd=(n,e)=>ct(n.days,t=>ct(t.items,i=>ii(n,i,e)*i.reps*Mi(n,i,e))),of=(n,e)=>ct(n.days,t=>ct(t.items,i=>ii(n,i,e))),_s=n=>Math.round(ct(n.items,e=>e.sets*(40+e.rest))/60),Si=(n,e=te())=>Math.min(n.weeks,Math.max(1,Math.floor(zt(vt(n.start),e)/7)+1)),Xn=(n,e)=>rl(n*(1+e/30));al=(n,e,t)=>n.messages.filter(i=>!i.read&&(e==="member"?i.from!=="member"&&i.memberId===t:i.from==="member")).length,id=(n,e,t)=>{let i=U(n.templates,e);return{topic:i.topic,text:i.body.replace(/\{(\w+)\}/g,(s,r)=>t[r]??s)}};si=(n,e,t,i)=>n.journal.push({at:en(),kind:e,text:t,memberId:i}),lf=(n,e=te())=>Math.floor((fn(e)-fn(n))/315576e5)});var cf,rd,La,uf,ol,ll,df,hf,pf,cl=Ue(()=>{cf=[{id:"c1",first:"Inès",last:"Marchal",field:"Force et haltérophilie",move:"lift",phone:"01 99 00 21 01",email:"ines@kadran.example",since:"2023-09-04",rate:3800,base:9e4,diploma:"BPJEPS haltérophilie et musculation",bio:"Vous apprend à soulever lourd sans abîmer le dos : technique d’abord, charge ensuite.",avail:[[1,"07:00","21:00"],[2,"07:00","13:00"],[3,"11:00","21:00"],[5,"07:00","13:00"],[6,"09:00","13:00"],[7,"10:00","13:00"]],leaves:[[40,47,"Congés"]]},{id:"c2",first:"Yanis",last:"Belkacem",field:"Explosivité et pliométrie",move:"jump",phone:"01 99 00 21 02",email:"yanis@kadran.example",since:"2023-11-13",rate:3600,base:8e4,diploma:"Licence STAPS, préparation physique",bio:"Sauts, lancers, réceptions. Pour les sports collectifs comme pour retrouver du ressort.",avail:[[1,"11:00","14:00"],[2,"17:00","21:00"],[3,"07:00","10:00"],[4,"11:00","21:00"],[5,"17:00","20:00"],[6,"10:00","13:00"]],leaves:[[12,13,"Formation premiers secours"]]},{id:"c3",first:"Marion",last:"Tessier",field:"Course et endurance",move:"run",phone:"01 99 00 21 03",email:"marion@kadran.example",since:"2024-02-05",rate:3600,base:7e4,diploma:"BPJEPS activités de la forme, entraîneur running",bio:"Du premier footing au semi-marathon : foulée, allures et renforcement du coureur.",avail:[[1,"07:00","10:00"],[2,"18:00","21:00"],[3,"17:00","20:00"],[4,"07:00","10:00"],[5,"11:00","14:00"],[6,"09:00","11:00"]],leaves:[[58,62,"Semaine de stage trail"]]},{id:"c4",first:"Hugo",last:"Lanvin",field:"Mobilité et reprise",move:"squat",phone:"01 99 00 21 04",email:"hugo@kadran.example",since:"2024-04-02",rate:3600,base:7e4,diploma:"Master activité physique adaptée",bio:"Reprise après une longue pause ou une blessure, en lien avec votre kinésithérapeute.",avail:[[1,"17:00","21:00"],[2,"11:00","14:00"],[3,"19:00","21:00"],[4,"17:00","21:00"],[5,"17:00","21:00"],[7,"10:00","12:00"]],leaves:[]}],rd=[{id:"r1",name:"Le plateau"},{id:"r2",name:"La salle noire"},{id:"r3",name:"La piste"}],La=[{id:"force",name:"Force",level:"Tous niveaux",dur:60,capacity:6,move:"lift",roomId:"r1",bring:"Chaussures plates, une bouteille d’eau.",text:"Soulevé de terre, squat, développés. Six personnes au plus, chaque barre est corrigée."},{id:"puissance",name:"Puissance",level:"Intermédiaire",dur:45,capacity:8,move:"jump",roomId:"r2",bring:"Chaussures stables, échauffement compris dans la séance.",text:"Sauts, lancers et sprints courts. On travaille la vitesse autant que la force."},{id:"course",name:"Course",level:"Tous niveaux",dur:50,capacity:8,move:"run",roomId:"r3",bring:"Chaussures de course, une couche en plus quand il fait froid.",text:"Fractionné, côtes et technique de foulée, à votre allure dans le groupe."},{id:"mobilite",name:"Mobilité",level:"Débutant bienvenu",dur:45,capacity:8,move:"squat",roomId:"r2",bring:"Tenue souple. Les tapis sont sur place.",text:"Hanches, épaules, chevilles. La séance qui rend les trois autres possibles."}],uf=[{id:"essai",name:"Séance d’essai",kind:"carnet",credits:1,price:0,validity:45,note:"Offerte, une fois par personne."},{id:"c10",name:"Carnet 10 séances",kind:"carnet",credits:10,price:22e3,validity:180,note:"Valable six mois, sur tous les cours."},{id:"c20",name:"Carnet 20 séances",kind:"carnet",credits:20,price:39e3,validity:365,note:"Valable un an, sur tous les cours."},{id:"a2",name:"Abonnement 2 par semaine",kind:"abo",perWeek:2,price:13900,note:"Programme personnel inclus. Sans engagement."},{id:"ax",name:"Abonnement illimité",kind:"abo",perWeek:0,price:18900,note:"Tous les cours et le programme personnel. Sans engagement."}],ol=[[1,"07:00","course","c3"],[1,"12:15","puissance","c2"],[1,"18:00","force","c1"],[1,"18:30","mobilite","c4"],[1,"19:15","force","c1"],[2,"07:00","force","c1"],[2,"12:15","mobilite","c4"],[2,"18:30","puissance","c2"],[2,"19:30","course","c3"],[3,"07:00","puissance","c2"],[3,"12:15","force","c1"],[3,"18:00","course","c3"],[3,"18:30","force","c1"],[3,"19:45","mobilite","c4"],[4,"07:00","course","c3"],[4,"12:15","puissance","c2"],[4,"18:30","force","c4"],[4,"19:30","puissance","c2"],[5,"07:00","force","c1"],[5,"12:15","course","c3"],[5,"17:30","puissance","c2"],[5,"18:45","mobilite","c4"],[6,"09:00","course","c3"],[6,"10:00","force","c1"],[6,"11:15","puissance","c2"],[7,"10:00","mobilite","c4"],[7,"11:00","force","c1"]],ll=["12-25","01-01","05-01"],df=[["Barres olympiques 20 kg","Le plateau",6,"ok",34,146,"Manchons graissés."],["Barres techniques 10 kg","Le plateau",3,"ok",34,146,""],["Disques caoutchouc (paires)","Le plateau",24,"ok",60,120,"Une paire de 5 kg à remplacer au printemps."],["Cages à squat","Le plateau",3,"watch",92,-2,"Cage 2 : goupille de sécurité dure à enclencher."],["Bancs réglables","Le plateau",4,"ok",50,130,""],["Kettlebells 8 à 32 kg","La salle noire",22,"ok",75,105,""],["Box de saut 40, 50, 60 cm","La salle noire",6,"ok",20,160,"Arêtes protégées."],["Traîneau et harnais","La salle noire",2,"watch",110,10,"Patins usés sur le traîneau 1."],["Ballons lestés","La salle noire",10,"ok",45,135,""],["Rameurs","La piste",3,"out",8,6,"Rameur 3 : sangle rompue, pièce commandée."],["Vélos à air","La piste",4,"ok",28,62,""],["Tapis de course sans moteur","La piste",2,"ok",41,49,""],["Barres de traction","Le plateau",4,"ok",62,118,"Visserie resserrée."],["Anneaux et sangles","Le plateau",5,"ok",62,118,""],["Tapis de mobilité","La salle noire",16,"watch",14,40,"Quatre tapis décollés à remplacer."],["Élastiques","La salle noire",30,"ok",14,76,""],["Défibrillateur","Accueil",1,"ok",120,62,"Électrodes valables jusqu’à l’été."],["Trousse de secours","Accueil",2,"ok",25,65,""]],hf=[{id:"welcome",name:"Essai confirmé",topic:"Séance d’essai",body:"Bonjour {prenom}, votre séance d’essai est confirmée : {seance}. {coach} vous retrouve dix minutes avant."},{id:"plan",name:"Formule ouverte",topic:"Abonnement",body:"Votre formule « {formule} » est ouverte. La facture {facture} ({montant}) vous attend dans votre espace."},{id:"remind",name:"Relance de facture",topic:"Facturation",body:"Petit rappel : la facture {facture} ({montant}) est en attente. Vous pouvez la régler depuis votre espace, ou nous en parler au studio."},{id:"absent",name:"Membre qu’on ne voit plus",topic:"On prend des nouvelles",body:"Bonjour {prenom}, on ne vous a pas vu depuis un moment. Tout va bien ? Dites-moi ce qui coince, on adapte."},{id:"low",name:"Carnet bientôt fini",topic:"Abonnement",body:"Bonjour {prenom}, il vous reste {reste} sur votre carnet. Je vous en prépare un nouveau quand vous voulez."},{id:"cancel",name:"Cours annulé",topic:"Planning",body:"Le cours {seance} est annulé. Votre séance vous est rendue."}],pf={cancelHours:12,inactiveDays:21,lowCredits:3,graceDays:0,monthlyGoal:12e5,phone:"01 99 00 21 00",email:"bonjour@kadran.example",address:"12, rue des Fondeurs, 75010 Paris"}});var ul,ff,ad,mf=Ue(()=>{ul=[["Léa","Fontaine","a2","Soulever 80 kg avant l’été","c1",14,1993,"Architecte","Aime comprendre le pourquoi. Filmer une série de côté l’aide plus qu’une longue explication.",["Lombaires","Raideur en bas du dos après le soulevé","Échauffement de hanches obligatoire, pas de maximum les jours de raideur."],"La barre monte plus droite et le dos reste plat jusqu’à 67,5 kg. Le mois prochain, on travaille le départ avec une pause sous le genou."],["Karim","Aubert","ax","Courir 10 km en moins de 45 minutes","c3",29,1986,"Ingénieur réseau","Pilier du mardi soir. A tendance à partir trop vite sur les fractionnés.",["Mollet droit","Ancienne élongation (printemps dernier)","Montée progressive sur les côtes, mollets excentriques deux fois par semaine."],"Les 400 m sont réguliers à la seconde près. Il reste à tenir l’allure sur les deux dernières répétitions."],["Sophie","Renard","c10","Se remettre au sport après deux ans","c4",9,1979,"Comptable","Revient après un long arrêt. Encourager la régularité plutôt que la charge.",["Genou gauche","Gêne en descente d’escalier","Squat à amplitude confortable, fentes arrière plutôt qu’avant."],"Huit séances en cinq semaines, c’est le meilleur rythme depuis son arrivée. On peut ajouter un peu de gainage."],["Mathieu","Guérin","ax","Gagner en détente pour le volley","c2",19,1997,"Kinésithérapeute","Très à l’écoute, connaît son corps. Saison de volley le samedi : alléger le vendredi.",null,"Détente à 52 cm, trois de plus qu’en septembre. Les réceptions sont enfin silencieuses."],["Camille","Perrin","a2","Un dos plus solide au bureau","c4",.6,1991,"Juriste","Première inscription en salle. Montrer avant d’expliquer, peu de consignes à la fois.",["Nuque","Tensions en fin de journée devant écran","Pas de charge au-dessus de la tête le premier mois."],"Trois premières séances très appliquées. Le rowing est compris, le gainage tient déjà trente secondes."],["Thomas","Delorme","c20","Prendre du muscle proprement","c1",22,1989,"Chef de cuisine","Horaires décalés, vient surtout à 7 h. Dort peu : surveiller la récupération.",null,"Développé couché à 72,5 kg sur six répétitions. Le sommeil reste le frein principal."],["Nadia","Cherif","a2","Courir 10 km sans s’arrêter","c3",7,1984,"Professeure des écoles","Parle beaucoup en courant : bon signe d’allure facile, l’encourager.",null,"7,5 km sans marcher dimanche dernier. La respiration s’est nettement calmée."],["Julien","Mercier","c10","Perdre 6 kg et garder la force","c1",11,1982,"Commercial","Déplacements fréquents. Lui laisser une séance d’hôtel sans matériel.",["Épaule droite","Conflit sous-acromial ancien","Développé haltères en prise neutre, pas de dips."],"Moins quatre kilos depuis septembre et la force tient. Deux séances sautées pour un salon."],["Élise","Caron","ax","Trail de 25 km au printemps","c3",16,1990,"Vétérinaire","Descentes à travailler. Très dure avec elle-même : rappeler les progrès chiffrés.",["Cheville gauche","Entorses répétées","Proprioception en début de séance, chaussure montante sur terrain gras."],"Deux sorties longues de 18 km sans douleur à la cheville. On ajoute des côtes en janvier."],["Antoine","Vasseur","c10","Reprise après une entorse","c4",5,1995,"Développeur","En lien avec sa kinésithérapeute. Envoyer le programme avant chaque nouveau cycle.",["Cheville droite","Entorse grave à l’automne","Pas de saut ni de course en côte avant accord de la kinésithérapeute."],"La mobilité de cheville est presque symétrique. Les petits sauts pourront reprendre après avis du cabinet."],["Manon","Lefèvre","a2","Première traction stricte","c1",13,1998,"Étudiante en pharmacie","Examens en janvier : accepter une séance plus courte.",null,"Descente de traction tenue huit secondes. La première complète n’est plus loin."],["Romain","Garnier","c20","Vitesse sur 100 m","c2",17,2e3,"Alternant en logistique","Sprinteur en club. Ne pas empiler avec ses séances de piste du jeudi.",["Ischios gauches","Claquage il y a un an","Nordic chaque semaine, échauffement de vingt minutes avant tout sprint."],"Temps de contact au sol en baisse sur les bondissements. Aucun signe aux ischios."],["Chloé","Marin","c10","Tonicité et posture","c4",8,1987,"Sage-femme","Gardes de douze heures : proposer la mobilité les lendemains.",null,"La planche passe à une minute. Le tirage vertical est propre à 30 kg."],["Nicolas","Brunet","a2","Squat à une fois et demie son poids","c1",24,1985,"Menuisier","Poignets sensibles après ses journées d’atelier.",["Poignets","Douleur en extension chargée","Barre en position basse au squat, sangles au tirage."],"Squat à 110 kg pour trois répétitions, à 7,5 kg de l’objectif. Profondeur constante."],["Sarah","Benoît","c10","Se sentir en forme","c2",4,1996,"Graphiste","Vient pour l’ambiance autant que pour le sport. La mettre en binôme.",null,"Elle revient le samedi et s’est fait deux partenaires. L’endurance suit."],["Paul","Rivière","ax","Tenir toute la saison de rugby","c2",21,1992,"Conducteur de travaux","Match le dimanche. Rien de lourd le samedi.",["Épaule gauche","Luxation il y a deux ans","Rotateurs en échauffement, développé militaire modéré."],"Aucun arrêt depuis septembre. La puissance au traîneau progresse."],["Bastien","Colin","ax","Préparer un triathlon","c3",12,1988,"Cadre hospitalier","Très chargé : trois sports à caser. Tenir à jour son calendrier de compétitions.",null,"Volume tenu malgré les gardes. La course après vélo reste lourde les dix premières minutes."],["Océane","Faure","a2","Des jambes plus fortes pour le ski","c1",6,1999,"Hôtesse de l’air","Planning irrégulier : réservation au dernier moment, garder une place à 7 h.",null,"Fentes et squat réguliers avant les vacances. Bonnes pistes."],["Hakim","Belaïd","c20","Reprendre le football sans blessure","c2",10,1983,"Chauffeur-livreur","Se crispe quand il fatigue. Répéter la consigne des épaules.",["Adducteurs","Pubalgie résolue","Gainage latéral à chaque séance, pas de changements d’appui brusques à froid."],"Deux matchs complets sans gêne. Le Copenhagen passe à vingt secondes par côté."],["Justine","Arnaud","c10","Trente minutes de course sans pause","c3",3,2001,"Étudiante en droit","Commence à peine à courir. Alterner marche et course sans le présenter comme un échec.",null,"Vingt-deux minutes d’affilée. L’objectif tombera probablement avant février."],["Olivier","Sauvage","a2","Ne plus avoir mal au dos en télétravail","c4",15,1975,"Consultant","Préfère 12 h 15. A besoin de routines courtes à faire chez lui.",["Lombaires","Lombalgie chronique","Charnière de hanche sans charge lourde, stop si douleur irradiante."],"Plus d’arrêt de travail depuis six mois. La routine du matin est tenue quatre jours sur sept."],["Mélanie","Perrot","ax","Force et confiance","c1",18,1994,"Infirmière","Sous-estime toujours ce qu’elle peut soulever. Charger avec elle.",null,"Hip thrust à 100 kg. Elle l’a proposé elle-même."],["Quentin","Lacroix","c10","Toucher le cercle au basket","c2",2,2002,"Apprenti électricien","Impatient sur les charges, freiner.",["Genoux","Douleur sous la rotule à l’effort","Volume de sauts limité à quarante par séance."],"Technique de réception en progrès. La douleur au genou a disparu depuis qu’on a baissé le volume."],["Aurélie","Vidal","a2","Rester mobile après 40 ans","c4",26,1980,"Libraire","Ancienne danseuse, grande amplitude : renforcer plutôt qu’étirer.",["Hanche droite","Hypermobilité","Pas d’amplitude maximale sous charge."],"Force de fin de course nettement meilleure. Elle garde sa souplesse sans la douleur."],["Samir","Kaci","ax","Soulevé de terre à 150 kg","c1",23,1990,"Agent de sécurité","Travaille de nuit. Pas de maximum après une nuit complète.",null,"142,5 kg en simple, propre. Encore un bloc de six semaines avant de tenter 150."],["Pauline","Meyer","c20","Semi-marathon sous 2 heures","c3",13,1992,"Responsable des achats","Court avec une montre, l’aider à courir aux sensations une fois par semaine.",null,"10 km en 54 minutes. L’allure du semi est à portée si les sorties longues tiennent."],["Gaël","Le Goff","a2","Retrouver du souffle","c2",5,1977,"Professeur de musique","Ancien fumeur, arrêté en août. Saluer chaque palier.",["Cardio","Essoufflement, avis médical favorable","Fréquence cardiaque surveillée sur les intervalles."],"Récupère deux fois plus vite entre les séries. Cinq mois sans tabac."],["Anaïs","Rolland","c10","Se tenir plus droite","c4",7,1997,"Orthophoniste","Très douce, ose peu demander. Venir la voir entre les ateliers.",null,"Tirage et face pull réguliers, les épaules s’ouvrent. Photo de posture à refaire en février."],["Cédric","Boyer","c20","Reprise après une opération du genou","c4",8,1981,"Gérant de boulangerie","Opéré en mars. Compte rendu chirurgical au dossier.",["Genou droit","Ligament croisé reconstruit","Pas de saut unipodal avant neuf mois, ischios avant quadriceps."],"Flexion complète retrouvée. Force de la jambe opérée à 85 % de l’autre."],["Lucie","Barbier","ax","Crossfit et technique","c2",16,1995,"Chargée de communication","Vient d’une box où la technique passait après le chrono.",null,"Épaulé beaucoup plus propre. Elle accepte de baisser la charge sans discuter."],["Inaya","Morel","a2","Renforcement pour l’escalade","c1",11,1998,"Doctorante","Grimpe deux fois par semaine. Peu de tirage les veilles de falaise.",["Doigts","Poulie de l’annulaire fragile","Pas de prise en pince ni de suspension lestée."],"Rotateurs et poussée renforcés, plus de douleur à l’épaule en bloc."],["David","Lemoine","c10","Retrouver la mobilité d’épaule","c4",4,1973,"Agent immobilier","Ne lève pas le bras à la verticale. Avancer au centimètre.",["Épaule droite","Capsulite en fin d’évolution","Travail sous l’horizontale, aucune douleur acceptée."],"Vingt degrés gagnés en flexion. Il attrape de nouveau l’étagère du haut."],["Claire","Dumont","c20","Marathon à l’automne","c3",20,1987,"Orthodontiste","Déjà deux marathons. Veut un plan écrit à la semaine.",["Tendon d’Achille","Sensibilité gauche","Mollets excentriques, pas deux séances de côtes à la suite."],"Saison bouclée sans blessure. Reprise du plan spécifique en mars."],["Mehdi","Haddad","a2","Boxe : puissance et cardio","c2",9,1996,"Barman","Vient à 12 h 15 après la fermeture de la veille.",null,"Les enchaînements de traîneau tiennent cinq tours. Le souffle suit enfin les frappes."],["Laura","Picard","c10","Retour après une grossesse","c4",6,1989,"Attachée de presse","Accouchement en avril, rééducation périnéale terminée. Vient parfois avec très peu de sommeil.",["Sangle abdominale","Diastasis en résorption","Pas de relevé de buste, gainage progressif, expiration à l’effort."],"Le diastasis est passé sous deux doigts. On introduit la charnière chargée."],["Florian","Roche","a2","Développé couché à 100 kg","c1",28,1984,"Pompier","Gardes de 24 heures, réserve en début de semaine.",null,"92,5 kg pour deux répétitions. On garde le cap sans forcer les épaules."]],ff=[["Marine","Josse","a2",27,2,"Déménagement à Lyon","c3"],["Vincent","Aubry","ax",25,4,"Blessure au travail, en arrêt","c1"],["Elsa","Nguyen","c10",18,1.4,"Horaires incompatibles depuis son nouveau poste","c4"],["Yann","Cordier","a2",29,9,"Budget","c2"],["Fanny","Leblanc","ax",22,7,"Congé maternité, pense revenir","c4"],["Arthur","Besson","c20",24,3,"Rejoint un club d’athlétisme","c3"],["Solène","Huet","a2",15,5,"Ne s’est plus manifestée","c2"],["Kevin","Masson","c10",20,11,"Déménagement","c1"],["Amélie","Roy","a2",28,13,"Objectif atteint, court désormais seule","c3"],["Loïc","Ferrand","ax",26,15,"Budget","c2"],["Myriam","Saïdi","c10",17,6,"Ne s’est plus manifestée","c4"],["Benjamin","Tanguy","a2",23,16,"Mutation à Nantes","c1"]],ad=[["Adrien","Lopez","ax","c1",20,"Avocat","Gagner en force","Vient à 7 h avant l’audience, aime les séances courtes et lourdes."],["Bérénice","Joly","a2","c4",15,"Kinésiologue","Stabilité de hanche","Pose beaucoup de questions anatomiques."],["Cyril","Maillard","a2","c2",11,"Cuisinier","Perdre du ventre","Préfère les ateliers en binôme."],["Delphine","Aubry","c10","c3",8,"Traductrice","Courir un 5 km","Court avec de la musique, baisser le volume pour les consignes."],["Émile","Bertin","c20","c1",13,"Lycéen en terminale","Apprendre les bases","Autorisation parentale au dossier."],["Flora","Devaux","ax","c2",17,"Danseuse","Puissance de saut","Très bonne coordination, charger progressivement."],["Grégoire","Pasquier","a2","c4",9,"Banquier","Posture et épaules","Arrive souvent cinq minutes en retard : commencer par la mobilité."],["Héloïse","Carlier","a2","c1",22,"Éditrice","Première traction","Note tout dans un carnet papier."],["Ismaël","Diallo","ax","c3",14,"Infirmier","Marathon sous 3 h 30","Horaires en trois-huit, plan flexible."],["Jade","Morin","c10","c4",4,"Stagiaire en communication","Reprendre confiance","Mal à l’aise devant le miroir : la placer côté piste."],["Kylian","Brun","c10","c2",7,"Étudiant en BTS","Vitesse au football","Saute les échauffements si on ne regarde pas."],["Lina","Charpentier","a2","c3",19,"Pharmacienne","Souffle en montagne","Randonne en août, préparer dès juin."],["Maxime","Dubois","c20","c1",12,"Serrurier","Force générale","Excellent soulevé de terre, à montrer aux débutants."],["Noémie","Guillot","ax","c4",25,"Psychomotricienne","Entretenir la mobilité","Membre depuis l’ouverture ou presque."],["Oscar","Lemaire","a2","c2",6,"Monteur vidéo","Cardio","Sédentaire, beaucoup de progrès en peu de temps."],["Priscillia","Hamel","c10","c1",10,"Esthéticienne","Dos et jambes","Préfère le samedi matin."],["Raphaëlle","Imbert","a2","c3",16,"Urbaniste","Trail de 15 km","Fait ses sorties longues en forêt, partage ses parcours."],["Sébastien","Klein","ax","c1",21,"Pompiste","Squat à 140 kg","Sérieux, un peu pressé sur la technique."],["Tiphaine","Laurent","c20","c4",9,"Fleuriste","Soulager les trapèzes","Porte des seaux toute la journée."],["Ulysse","Marchand","c10","c2",5,"Guide conférencier","Détente","Basketteur du dimanche."],["Valentine","Noël","a2","c1",18,"Contrôleuse de gestion","Développé couché à son poids","Demande ses chiffres chaque mois."],["Wassim","Ouali","ax","c2",13,"Chauffeur VTC","Perdre 10 kg","Moins six kilos depuis le printemps."],["Yasmine","Pons","a2","c4",7,"Architecte d’intérieur","Gainage","Voyage souvent, prévenir de la suspension d’août."],["Zoé","Quéré","c10","c3",3,"Étudiante en arts","Courir sans point de côté","Travailler la respiration avant l’allure."],["Alban","Rey","a2","c1",10,"Boulanger","Santé du dos","Ne vient que l’après-midi."],["Bertille","Simon","ax","c3",23,"Data analyst","Semi sous 1 h 50","Aime les séances sur piste par tous les temps."],["Corentin","Thibault","c20","c2",15,"Couvreur","Explosivité","Vertige : pas de box haute."],["Daphné","Vasquez","a2","c4",12,"Orthoptiste","Retrouver de l’amplitude","Raideur de cheville côté gauche."],["Elias","Weber","c10","c1",6,"Ingénieur du son","Prendre du poids","Mange trop peu les jours d’entraînement."],["Faustine","Arnoux","ax","c2",11,"Journaliste","Forme générale","Bouclages le jeudi."],["Gaspard","Bonnet","a2","c3",8,"Professeur d’histoire","Reprendre le vélo et la course","Disponible surtout pendant les vacances scolaires."],["Honorine","Clerc","c10","c4",14,"Retraitée","Équilibre","Doyenne du studio, ponctuelle."],["Ivan","Denis","ax","c1",19,"Vigile","Force et poids de corps","Tractions lestées."],["Juliette","Étienne","a2","c2",9,"Créatrice de bijoux","Cardio et bras","Vient avec sa sœur le mardi."],["Léonard","Fabre","c20","c3",17,"Libraire","10 km","Court tôt, avant l’ouverture de la boutique."],["Maëlys","Giraud","a2","c1",5,"Interne en médecine","Décompresser et se renforcer","Gardes imprévisibles, annulations fréquentes dans les délais."],["Nathan","Henry","ax","c2",8,"Développeur","Condition physique","A découvert le traîneau et ne veut plus rien d’autre."],["Ombeline","Jacob","c10","c4",10,"Professeure de yoga","Renforcer ce que le yoga laisse de côté","Très souple, peu de force de tirage."]]});function vf(n,e){let t=te(),i=g=>n.members.find(_=>`${_.first} ${_.last}`===g),s=()=>n.members.filter(g=>!g.former),r=(g,_)=>`${re(t,-g)} ${_}`,a="m1",o="m2",l="m5",c=(g,_,I,M,P)=>({id:Ee(n,"i"),exId:g,sets:_,reps:I,load:M,rest:P}),u=(g,_,I,M,P,C=2.5)=>{let T=n.members.find(N=>N.id===g).coachId,O={id:Ee(n,"p"),memberId:g,coachId:T,name:_,start:re(vt(t),-I),weeks:M,progression:C,deload:M>4,days:P.map(([N,q,W])=>({id:Ee(n,"d"),name:N,dow:q,items:W.map(K=>c(...K))}))};return n.programs.push(O),O},d=u(a,"Force générale, bloc d’hiver",14,6,[["Séance A",1,[["squat",4,6,52.5,150],["bench",4,8,30,120],["row",4,8,32.5,90],["plank",3,45,0,45]]],["Séance B",3,[["deadlift",4,5,67.5,180],["ohp",3,8,22.5,120],["pulldown",3,10,35,75],["lunge",3,10,12,90]]],["Séance C",5,[["thrust",4,8,70,90],["front",3,6,37.5,120],["pushup",3,12,0,60],["kbswing",4,15,16,60]]]]),h=u(o,"Préparation 10 km en 45 minutes",21,8,[["Fractionné",2,[["sprint",10,12,0,75],["nordic",3,6,0,90],["calf",4,15,40,60]]],["Force du coureur",4,[["squat",4,5,85,150],["rdl",3,8,72.5,120],["bulgare",3,8,18,90],["plank",3,75,0,45]]],["Allure",6,[["tempo",3,10,0,90],["pallof",3,12,12.5,45]]]],2),m=u(l,"Premiers pas",14,4,[["Séance A",2,[["squat",3,8,20,90],["row",3,10,20,90],["plank",3,30,0,45]]],["Séance B",4,[["rdl",3,8,25,90],["pushup",3,8,0,60],["pallof",3,10,7.5,45],["facepull",3,15,10,60]]]],3),p=[["m4","Détente et réceptions",[["Détente",2,[["boxjump",5,5,0,90],["squat",4,5,80,150],["calf",4,12,40,60]]],["Chaîne arrière",4,[["kbswing",4,15,20,60],["rdl",3,8,60,120],["pallof",3,12,12.5,45]]]]],["m6","Hypertrophie, haut et bas",[["Haut",1,[["bench",4,8,70,120],["row",4,8,65,90],["curl",3,10,14,60]]],["Bas",4,[["squat",4,8,90,150],["thrust",4,10,100,90]]]]],["m9","Trail 25 km",[["Côtes",2,[["sprint",10,12,0,75],["bulgare",3,8,12,90],["nordic",3,6,0,90]]],["Endurance",4,[["tempo",3,10,0,90],["calf",4,15,30,60],["plank",3,60,0,45]]]]],["m11","Vers la première traction",[["Tirage",1,[["pullup",5,3,0,120],["pulldown",4,8,32.5,90],["curl",3,10,7.5,60]]],["Gainage",3,[["plank",4,45,0,45],["row",3,10,27.5,90]]]]],["m14","Squat à 1,5 fois le poids de corps",[["Lourd",2,[["squat",5,3,107.5,180],["rdl",3,6,90,120]]],["Volume",5,[["front",4,6,75,120],["lunge",3,10,22,90]]]]],["m22","Force et confiance",[["Séance A",1,[["thrust",4,8,100,120],["bench",4,6,40,120]]],["Séance B",4,[["deadlift",4,5,80,180],["ohp",3,8,27.5,90]]]]],["m25","Vers 150 kg",[["Lourd",1,[["deadlift",5,3,130,210],["row",4,8,75,90]]],["Technique",4,[["deadlift",6,2,105,90],["front",3,5,80,120]]]]],["m29","Genou, mois neuf",[["Séance A",2,[["squat",3,10,45,90],["nordic",3,5,0,90],["calf",4,15,30,60]]],["Séance B",5,[["thrust",4,10,60,90],["pallof",3,12,10,45]]]]],["m36","Développé couché à 100 kg",[["Couché lourd",1,[["bench",5,3,87.5,180],["dips",3,8,0,90]]],["Couché volume",4,[["bench",4,8,72.5,120],["facepull",3,15,20,60],["pullup",4,6,0,120]]]]]].map(([g,_,I])=>u(g,_,7*(1+Math.floor(e()*3)),6,I,3)),x=(g,_,I,M,P)=>n.cycles.push({id:Ee(n,"y"),memberId:g,name:_,start:re(vt(t),-7*I),weeks:M,focus:P});x(a,"Reprise et technique",60,10,"Apprendre les cinq mouvements de base"),x(a,"Base de force",48,12,"Volume modéré, amplitude complète"),x(a,"Hypertrophie",34,10,"Séries de huit à douze"),x(a,"Force, premier bloc",20,10,"Charges en hausse, dos plat"),x(a,"Force générale, bloc d’hiver",2,6,"Soulevé et squat lourds"),x(a,"Pic de printemps",-5,8,"Vers les 80 kg au soulevé"),x(o,"Base foncière",52,12,"Volume facile"),x(o,"Semi-marathon",38,14,"Allure spécifique"),x(o,"Récupération",22,4,"Vélo et mobilité"),x(o,"Force du coureur",17,12,"Jambes et gainage"),x(o,"Préparation 10 km",3,8,"Fractionné court et allure 4 min 30"),x(o,"Affûtage",-6,2,"Moins de volume, même vitesse"),x(l,"Premiers pas",2,4,"Gestes simples, sans charge lourde"),x(l,"Dos solide",-2,8,"Tirages et gainage");for(let g of p)n.cycles.push({id:Ee(n,"y"),memberId:g.memberId,name:g.name,start:g.start,weeks:g.weeks,focus:"Cycle en cours"});let f=(g,_,I,M)=>{let P=vt(t),C=0;for(let T=_;T>=0;T--){let O=M>=g.days.length?g.days.length:e()<M%1?Math.ceil(M):Math.floor(M);for(let N=0;N<O;N++){let q=g.days[C++%g.days.length],W=re(P,-7*T+(T?q.dow-1:N));if(W>=t)continue;let K=I+(1-I)*(1-T/Math.max(1,_))-(T%9===4?.05:0)+(e()-.5)*(T>2?.025:0);n.logs.push({id:Ee(n,"l"),memberId:g.memberId,programId:g.id,dayId:q.id,date:W,week:0,items:q.items.map(B=>({exId:B.exId,sets:B.sets,reps:B.reps,load:B.load?rl(B.load*K):0}))})}}};f(d,56,.6,1.7),f(h,80,.7,1.6),f(m,2,.85,2),p.forEach(g=>f(g,10,.88,1.6));for(let g of s()){let _=zt(g.since,t)/30,[I,M,P,C]=Hv[g.coachId],T=Math.max(1,Math.min(9,Math.floor(_/2)+1)),O=56+Math.floor(e()*32),N=Math.round(O*1.08),q=Math.round((e()-.5)*4);g.test={label:I,unit:M},g.measures=Array.from({length:T},(B,D)=>(O+=Math.round((e()-.62)*12)/10,N+=Math.round((e()-.66)*14)/10,{date:re(t,-(T-1-D)*61-6-Number(g.id.slice(1))%9),weight:Math.round(O*10)/10,waist:Math.round(N*10)/10,test:P+q*C/2+C*D+Math.round(e()*C/2)})).filter(B=>B.date>=re(g.since,-7)),g.measures.length||(g.measures=[{date:g.since,weight:O,waist:N,test:P+q}]);let W=g.measures[0].test,K=g.measures.at(-1).test;g.goals=[{id:Ee(n,"g"),label:g.goal,unit:M,start:W,current:K,target:K+C*3,due:$t(t,4),measured:I},{id:Ee(n,"g"),label:"Venir régulièrement",kind:"attendance",target:g.planId==="ax"?10:6,due:$t(t,1)}]}let v=[{label:"Soulevé de terre à 80 kg",exId:"deadlift",unit:"kg",start:45,target:80,due:$t(t,6)},{label:"Squat à 70 kg",exId:"squat",unit:"kg",start:35,target:70,due:$t(t,4)},{label:"Deux séances par semaine",kind:"attendance",target:8,due:$t(t,1)}];i("Léa Fontaine").goals=v.map(g=>({id:Ee(n,"g"),...g})),i("Karim Aubert").goals=[{id:Ee(n,"g"),label:"10 km en moins de 45 minutes",unit:"m",start:2250,current:2780,target:2900,due:$t(t,3),measured:"Test de 12 minutes"},{id:Ee(n,"g"),label:"Squat à 100 kg",exId:"squat",unit:"kg",start:60,target:100,due:$t(t,5)},{id:Ee(n,"g"),label:"Semi-marathon en 1 h 45",done:$t(t,-4),unit:"",start:0,current:1,target:1,due:$t(t,-4)},{id:Ee(n,"g"),label:"Trois séances par semaine",kind:"attendance",target:10,due:$t(t,1)}],i("Camille Perrin").goals=[{id:Ee(n,"g"),label:"Huit séances le premier mois",kind:"attendance",target:8,due:re(t,12)},{id:Ee(n,"g"),label:"Gainage d’une minute",unit:"s",start:18,current:32,target:60,due:$t(t,2),measured:"Gainage en planche"},{id:Ee(n,"g"),label:"Squat à 35 kg",exId:"squat",unit:"kg",start:20,target:35,due:$t(t,3)}];let y=(g,_,I)=>{let M=$t(t.slice(0,8)+"01",-_);n.reviews.push({id:Ee(n,"v"),memberId:g.id,coachId:g.coachId,month:M,date:re(M,2)>t?t:re(M,2),title:`Bilan de ${Kn(M)}`,text:I,next:Wv[g.coachId]})};for(let g of s())gf[g.id]?gf[g.id].forEach((_,I)=>y(g,I+1,_)):g.id===l?n.reviews.push({id:Ee(n,"v"),memberId:g.id,coachId:g.coachId,month:t.slice(0,8)+"01",date:re(t,-16),title:"Bilan d’arrivée",text:"Pas d’antécédent sportif récent, tensions dans la nuque en fin de journée. On commence par trois mouvements simples, deux fois par semaine, et on fera le point à un mois.",next:["Venir deux fois par semaine pendant quatre semaines.","Écran à hauteur des yeux au bureau, une pause toutes les heures."]}):zt(g.since,t)>45&&Number(g.id.slice(1))<=36&&y(g,1,g.review);n.checkins=[[1,3,2,4,"Jambes encore lourdes du hip thrust."],[4,4,1,4,""],[8,2,3,2,"Semaine de rendu, peu dormi."],[11,4,2,3,""],[15,3,2,4,"Bas du dos un peu raide au réveil."],[22,5,1,5,"Très en forme."]].map(([g,_,I,M,P])=>({id:Ee(n,"k"),memberId:a,date:re(t,-g),sleep:_,sore:I,energy:M,note:P})),n.checkins.push({id:Ee(n,"k"),memberId:o,date:re(t,-2),sleep:4,sore:2,energy:4,note:"Mollet droit normal ce matin."},{id:Ee(n,"k"),memberId:l,date:re(t,-3),sleep:3,sore:4,energy:3,note:"Courbatures dans le dos après la première séance de rowing."});let A=(g,_,I)=>{let M=n.members.find(P=>P.id===g).coachId;for(let[P,C,T,O,N]of I)n.messages.push({id:Ee(n,"x"),memberId:g,topic:_,from:P,coachId:M,at:r(C,T),text:O,read:!0,...N||{}})},S={read:!1};A(a,"Soulevé de terre",[["coach",9,"09:12","Belle séance lundi. On garde la charge au squat et on soigne la descente, trois secondes."],["member",2,"20:41","Noté. Le bas du dos tire un peu au soulevé, je fais quoi ?"],["coach",1,"08:05","Baissez à 65 kg et filmez une série de côté, on regarde ensemble à la prochaine séance.",S]]),A(a,"Bilan du mois",[["coach",20,"17:30","Votre bilan est prêt. Lisez surtout la partie sur le départ de barre.",{file:{kind:"bilan",label:"Bilan du mois"}}],["member",20,"21:02","Lu. La pause sous le genou, à quelle charge ?"],["coach",19,"07:55","Soixante-dix pour cent, pas plus. L’objectif est de sentir la position, pas de forcer."]]),A(a,"Planning des fêtes",[["studio",6,"10:00","Le studio est fermé le 25 décembre et le 1er janvier. Tous les autres créneaux sont maintenus."],["member",5,"12:18","Est-ce que la séance du 31 a bien lieu ?"],["studio",5,"14:40","Oui, les cours du 31 sont maintenus, le dernier commence à 19 h 30."]]),A(o,"Objectif 10 km",[["coach",12,"18:10","Voici les allures pour les trois prochaines semaines.",{file:{kind:"programme",label:"Allures 10 km"}}],["member",11,"07:35","Merci. Les 400 en 1 min 36, ça me paraît rapide."],["coach",11,"09:02","Vous les avez tenus deux fois en 1 min 37. On essaie, et si la dernière dépasse 1 min 40 on ralentit."],["member",3,"20:15","Fait ce soir : 1 min 36 de moyenne, la dernière en 1 min 38."],["coach",3,"21:00","Parfait. Footing très facile jeudi."]]),A(o,"Mollet droit",[["member",26,"22:10","Petite pointe au mollet en descendant de la piste."],["coach",25,"08:20","Pas de côtes cette semaine. Excentriques tous les deux jours et dites-moi vendredi."],["member",21,"19:44","Plus rien, je confirme."]]),A(o,"Abonnement",[["studio",40,"09:00","Cela fait deux ans que vous êtes avec nous. Un t-shirt vous attend à l’accueil."]]),A(l,"Bienvenue",[["coach",17,"11:20","Bienvenue Camille. Voici votre programme de départ : trois gestes, pas plus.",{file:{kind:"programme",label:"Premiers pas"}}],["member",17,"12:45","Merci ! Faut-il des chaussures particulières ?"],["coach",17,"14:05","Des baskets à semelle plate suffisent. Arrivez dix minutes avant la première fois."],["member",3,"08:50","J’ai des courbatures dans tout le dos, c’est normal ?"],["coach",3,"09:30","Normal après un premier rowing, tant que ce n’est pas une douleur précise. Ça passe en deux jours."]]),A(l,"Questionnaire de santé",[["studio",2,"10:00","Il manque votre questionnaire de santé signé. Vous pouvez le remplir depuis votre espace, rubrique Profil.",S]]),[["Sophie Renard","Abonnement",[["member",0,"07:48","Bonjour, je n’ai plus beaucoup de séances sur mon carnet, je peux en reprendre un ?",S]]],["Mathieu Guérin","Volley du samedi",[["member",1,"22:30","Match gagné, mais jambes lourdes. On allège vendredi prochain ?",S]]],["Antoine Vasseur","Cheville",[["coach",14,"16:00","Pouvez-vous demander à votre kinésithérapeute son avis sur les sauts ?"],["member",8,"19:12","Rendez-vous le 8 janvier, je vous envoie le compte rendu après."]]],["Cédric Boyer","Genou, mois neuf",[["member",4,"06:40","Plus aucune gêne dans les escaliers. Je peux reprendre le vélo dehors ?"],["coach",4,"12:00","Oui, à plat pour commencer, trente minutes."]]],["Nadia Cherif","Sortie de dimanche",[["member",3,"11:58","7,5 km sans marcher !"],["coach",3,"13:10","Bravo. Gardez exactement cette allure dimanche prochain, sans rallonger."]]],["Paul Rivière","Épaule",[["coach",7,"18:00","On garde les rotateurs avant chaque match jusqu’à la trêve."]]],["Julien Mercier","Déplacement à Lyon",[["member",10,"08:15","Trois jours à Lyon, je n’ai qu’une chambre d’hôtel."],["coach",10,"09:40","Je vous envoie une séance sans matériel : vingt-cinq minutes, rien d’autre.",{file:{kind:"programme",label:"Séance d’hôtel"}}]]],["Claire Dumont","Marathon",[["member",15,"21:30","J’ai un dossard pour octobre. On commence quand ?"],["coach",14,"08:00","Plan spécifique en mars. D’ici là, de la force et deux sorties faciles."]]],["Laura Picard","Facturation",[["studio",16,"09:00","Petit rappel : votre dernière facture de carnet est en attente."],["member",15,"10:20","Désolée, je règle après les fêtes."]]],["Pauline Meyer","Montre et allures",[["member",6,"20:00","Ma montre affiche 6 min au kilomètre, c’est trop lent ?"],["coach",6,"20:45","Pour une sortie facile, c’est exactement ce qu’il faut."]]],["Gaël Le Goff","On prend des nouvelles",[["coach",9,"17:00","Bonjour Gaël, on ne vous a pas vu depuis un moment. Tout va bien ?"]]],["Inaya Morel","Doigts",[["member",12,"09:25","La poulie tire un peu après la falaise de dimanche."],["coach",12,"10:02","Aucun tirage cette semaine, on fait jambes et poussée."]]]].forEach(([g,_,I])=>A(i(g).id,_,I));let E=(g,_,I,M,P)=>n.tasks.push({id:Ee(n,"o"),title:g,coachId:_,memberId:M?i(M).id:null,due:re(t,I),done:P?re(t,Math.min(0,I)):null});E("Regarder la vidéo de soulevé de Léa et ajuster la charge","c1",1,"Léa Fontaine"),E("Faire signer le questionnaire de santé","c4",0,"Camille Perrin"),E("Préparer le bloc « Dos solide »","c4",9,"Camille Perrin"),E("Appeler au sujet de la facture de septembre","c4",-2,"Sophie Renard"),E("Écrire le plan marathon semaine par semaine","c3",45,"Claire Dumont"),E("Demander l’avis de la kinésithérapeute sur les sauts","c4",16,"Antoine Vasseur"),E("Commander la sangle du rameur 3","c2",-5,null,!0),E("Vérifier la goupille de la cage 2","c1",-1,null),E("Afficher le planning des fêtes à l’accueil","c2",-4,null,!0),E("Remplacer quatre tapis de mobilité","c4",12,null),E("Mesures de janvier : réserver un créneau par membre","c1",8,null),E("Proposer un horaire fixe à Gaël","c2",2,"Gaël Le Goff"),E("Bilans de décembre à rédiger","c3",10,null),df.forEach(([g,_,I,M,P,C,T],O)=>n.equipment.push({id:`e${O+1}`,name:g,zone:_,qty:I,status:M,checked:re(t,-P),next:re(t,C),note:T,history:[{date:re(t,-P),text:T||"Contrôle de routine, rien à signaler."}]}));for(let g of n.members)g.id!==l&&(g.questionnaire=g.since);qv(n,e),n.invoices.sort((g,_)=>g.issued.localeCompare(_.issued)||g.id.localeCompare(_.id)),n.invoiceSeq={};for(let g of n.invoices){let _=g.issued.slice(0,4),I=n.invoiceSeq[_]=(n.invoiceSeq[_]||0)+1;g.number=`F-${_}-${String(I).padStart(4,"0")}`}}function qv(n){let e=te(),t=Bt(n.sessions),i=l=>l.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),s=(l,c)=>t.find(u=>u.typeId===l&&u.date>c&&an(n,u)>0),r=(l,c,u,d,h,m,p,x={})=>{let f=x.session||s(d,re(e,p)),v={id:Ee(n,"q"),at:`${re(e,-m)} ${["08:14","19:52","12:30"][p%3]}`,first:l,last:c,email:`${i(l)}.${i(c)}@courriel.example`,phone:`01 99 00 7${p%10} ${20+p}`,goal:u,message:h,sessionId:f?.id||null,status:"new",memberId:null};return Object.assign(v,x),delete v.session,n.requests.push(v),v};for(let[l,c,u,d]of[[2,"Camille Perrin","Me remettre au sport","Je travaille assise toute la journée."],[3,"Justine Arnaud","Courir plus loin","Je m’essouffle au bout de cinq minutes."],[4,"Quentin Lacroix","Sauter plus haut","Je joue au basket le dimanche."]]){let h=n.members.find(m=>`${m.first} ${m.last}`===c);r(h.first,h.last,u,"force",d,Math.round(zt(h.since,e))+6,l,{status:"converted",memberId:h.id,email:h.email,sessionId:null,session:null})}n.members.filter(l=>!l.former&&zt(l.since,e)<340&&!["m5","m20","m23"].includes(l.id)).slice(0,16).forEach((l,c)=>r(l.first,l.last,l.goal,"force",c%3?"Vu le planning sur le site.":"Un ami m’a parlé du studio.",Math.round(zt(l.since,e))+5,c%8,{status:"converted",memberId:l.id,email:l.email,sessionId:null,session:null}));for(let[l,c,u,d,h,m]of[["Margaux","Tellier","Courir plus loin","Je cherche un créneau après 20 h.",48,"Nos derniers cours commencent à 19 h 45."],["Damien","Fournier","Gagner en force","Je voudrais du coaching individuel uniquement.",96,"Nous travaillons en petits groupes, pas en individuel."],["Sonia","Benali","Reprendre après une blessure","Opérée du dos il y a six semaines.",130,"Revenez vers nous avec l’accord de votre chirurgien."]])r(l,c,u,"force",d,h,2,{status:"declined",reply:m,sessionId:null,session:null});r("Rémi","Castel","Perdre du poids","course","Je ne suis libre que le dimanche soir.",12,5,{status:"declined",reply:"Nous n’avons pas de cours le dimanche soir. Le samedi à 9 h pourrait vous aller : écrivez-nous quand vous voulez.",sessionId:null});let o=[...t].reverse().find(l=>l.date<e&&l.typeId==="force"&&an(n,l)>0);if(o){let l={id:Ee(n,"m"),first:"Noé",last:"Garcia",email:"noe.garcia@courriel.example",phone:"01 99 00 74 16",since:o.date,born:"1999-03-18",job:"Cuisinier",goal:"Gagner en force",coachId:o.coachId,note:"Très bon premier essai, demande les horaires du samedi.",planId:"essai",health:[],measures:[],goals:[]};n.members.push(l),Pa(n,l.id,"essai",re(o.date,-2));let c=yi(n,l.id,o.id,new Date(kn(o).getTime()-36e5*30));c.ok&&(c.booking.status="present"),r("Noé","Garcia","Gagner en force","force","Je voudrais apprendre à soulever correctement.",zt(o.date,e)+3,6,{status:"confirmed",memberId:l.id,sessionId:o.id,session:o})}r("Hélène","Carpentier","Me remettre au sport","mobilite","J’ai mal au genou droit depuis l’automne, est-ce un problème ?",0,0),r("Victor","Sanchez","Gagner en force","force","Je n’ai jamais touché une barre.",1,1)}var Hv,Wv,gf,bf=Ue(()=>{at();bt();cl();Hv={c1:["Gainage en planche","s",40,9],c2:["Détente verticale","cm",34,2],c3:["Test de 12 minutes","m",1850,70],c4:["Flexion avant, au-delà des pieds","cm",-8,2]},Wv={c1:["Garder la descente en trois secondes sur les mouvements lourds.","Dormir sept heures la veille des séances de charge."],c2:["Deux séances de sauts au plus par semaine, à frais.","Filmer les réceptions une fois par mois."],c3:["Une sortie facile où l’on peut parler, chaque semaine.","Mollets excentriques deux fois par semaine."],c4:["Cinq minutes de mobilité les jours sans séance.","Noter toute douleur, même légère, avant de commencer."]},gf={m1:["La barre monte plus droite et le dos reste plat jusqu’à 67,5 kg. Le mois prochain, on travaille le départ avec une pause sous le genou.","Très bon mois de squat : la profondeur est là à chaque répétition. Le développé militaire stagne, on ajoute une série à charge moyenne.","Reprise après les vacances sans perte de force. La raideur lombaire revient quand l’échauffement est écourté : on le garde complet.","Vous avez tenu deux séances par semaine tout le mois, sauf une. La fente bulgare n’est plus un combat.","Fin du bloc de base. Le hip thrust a pris 12 kg et le gainage tient une minute.","Premier soulevé de terre à 50 kg, technique propre. On peut commencer à parler d’objectif."],m2:["Les 400 m sont réguliers à la seconde près. Il reste à tenir l’allure sur les deux dernières répétitions.","10 km en 46 min 20 à l’entraînement. L’objectif des 45 minutes se joue maintenant sur la régularité des sorties longues.","Semaine de stage trail bien digérée. Aucune alerte au mollet, on reprend les côtes.","Semi-marathon bouclé en 1 h 41 : objectif de l’an dernier largement tenu. Deux semaines légères avant de repartir.","La préparation du semi se passe bien, 45 km par semaine sans douleur.","Le travail de force paie en côte : cadence stable, buste moins penché."]}});function ld(n,e,t,i,s,r){let a=te(),o=n.plans.find(u=>u.id===t),l=r||a,c=[];if(o.kind==="abo"){let u=r?re(r,-29):re(a,-(3+i*5%24));for(let d=0;d<44;d++){let h=$t(u,-d);if(d&&h<e.since)break;c.unshift({start:h,end:il(o,h),used:0})}}else{let u=o.credits===10?80:119,d=re(l,-Math.round(u*(.25+s()*.45))),h=il(o,d),m=Math.floor(zt(d,l)/u*o.credits*.5);do c.unshift({start:d,end:h,used:m}),h=re(d,-1),d=re(d,-u),m=o.credits;while(d>=e.since)}return e.since=c[0].start,c.forEach((u,d)=>{let h={id:Ee(n,"ms"),memberId:e.id,planId:t,start:u.start,end:u.end,usedBefore:u.used};n.memberships.push(h);let m=Ia(n,{memberId:e.id,label:o.name,amount:o.price,issued:u.start});h.invoiceId=m.id;let p=o.kind==="abo"?"Prélèvement":["Carte","Carte","Virement"][Math.floor(s()*3)],x=s()<.08?9+Math.floor(s()*12):Math.floor(s()*3),f=re(u.start,x);Er(n,m.id,p,f>a?a:f)}),c}function Yv(n,e){let t=te(),i=(s,{issued:r,reminded:a})=>{let o=e(s),l=n.invoices.filter(c=>c.memberId===o.id).sort((c,u)=>u.issued.localeCompare(c.issued))[0];l&&(r!==void 0&&(l.issued=re(t,-r),l.due=re(l.issued,7)),l.paidAt=null,l.method=null,a!==void 0&&l.reminders.push(re(t,-a)))};i("Laura Picard",{issued:24}),i("Sophie Renard",{issued:41,reminded:16}),i("Antoine Vasseur",{issued:18,reminded:6}),i("Sarah Benoît",{issued:3}),i("Hakim Belaïd",{issued:2})}function ud(n=new Date){let e=Xv(4242),t=te(),i={version:cd,seededOn:t,seq:100,invoiceSeq:{},settings:structuredClone(pf),coaches:structuredClone(cf),rooms:rd,types:La,plans:structuredClone(uf),templates:structuredClone(hf),members:[],memberships:[],sessions:[],bookings:[],invoices:[],requests:[],programs:[],logs:[],messages:[],cycles:[],reviews:[],checkins:[],tasks:[],equipment:[],journal:[]};ul.forEach(([f,v,y,A,S,w,E,g,_,I,M],P)=>{let C={id:`m${P+1}`,first:f,last:v,email:`${$r(f)}.${$r(v)}@courriel.example`,phone:od(P),since:re(t,-Math.round(xf(`m${P+1}`,w)*30.4)),born:`${E}-${String(1+P*7%12).padStart(2,"0")}-${String(1+P*11%28).padStart(2,"0")}`,job:g,goal:A,coachId:S,note:_,review:M,planId:y,health:I?[{id:`h${P+1}`,zone:I[0],title:I[1],precaution:I[2],since:re(t,-Math.round(Math.min(w*30,60+P*37%200))),active:!0}]:[]};i.members.push(C),ld(i,C,y,P,e)}),ad.forEach(([f,v,y,A,S,w,E,g],_)=>{let I=ul.length+_,M={id:`m${I+1}`,first:f,last:v,email:`${$r(f)}.${$r(v)}@courriel.example`,phone:od(I),since:re(t,-Math.round(xf(`m${I+1}`,S)*30.4)),born:`${w.startsWith("Lycéen")?2009:w==="Retraitée"?1958:1972+_*13%31}-${String(1+_*5%12).padStart(2,"0")}-${String(1+_*17%28).padStart(2,"0")}`,job:w,goal:E,coachId:A,note:g,planId:y,health:[],review:`${E} : la régularité est là, on continue le cycle en cours en ajustant les charges à la sensation.`};i.members.push(M),ld(i,M,y,I,e)}),ff.forEach(([f,v,y,A,S,w,E],g)=>{let _={id:`m${ul.length+ad.length+g+1}`,first:f,last:v,email:`${$r(f)}.${$r(v)}@courriel.example`,phone:od(40+g),since:re(t,-Math.round(A*30.4)),born:`${1975+g*5%28}-${String(1+g%12).padStart(2,"0")}-14`,job:"",goal:"Ancien membre",coachId:E,note:w,planId:y,health:[],measures:[],goals:[],former:{on:re(t,-Math.round(S*30.4)),reason:w}};i.members.push(_),ld(i,_,y,g,e,_.former.on)});let s=vt(re(t,-21));for(let f=0;f<112;f++){let v=re(s,f);if(!ll.includes(v.slice(5)))for(let[y,A,S,w]of ol){if(y!==Aa(v))continue;let E=La.find(I=>I.id===S),g=I=>!i.sessions.some(M=>M.date===v&&M.roomId===I&&Ca(M)>fn(v,A)&&kn(M)<new Date(fn(v,A).getTime()+E.dur*6e4)),_=g(E.roomId)?E.roomId:rd.find(I=>g(I.id)).id;i.sessions.push({id:Ee(i,"s"),typeId:S,coachId:w,roomId:_,date:v,time:A,dur:E.dur,capacity:E.capacity})}}let r=re(t,-70),a=i.memberships.filter(f=>f.end<r);i.memberships=i.memberships.filter(f=>f.end>=r);let o=i.members.filter(f=>!f.former),l=Bt(i.sessions),c=l.find(f=>f.typeId==="force"&&f.date>t&&f.date<=re(t,3)),u=Object.fromEntries(o.map((f,v)=>[f.id,[2,7,9].includes(v)?v===9?3:1:4+Math.floor(e()*4)])),d=new Set(["Gaël Le Goff","Anaïs Rolland","Océane Faure","David Lemoine"]),h=(f,v)=>{if(f.since>v||d.has(`${f.first} ${f.last}`)&&v>re(t,-26))return!1;let y=Ws(i,f.id,v);return y?f.id==="m1"?y.plan.kind!=="abo"||Qu(i,y.ms,v)<(vt(v)===vt(t)?1:2):y.plan.kind==="abo"||y.left>u[f.id]:!1},m=f=>new Date(kn(f).getTime()-36e5*30),p=l.find(f=>f.date>t&&f.typeId==="force");p&&yi(i,"m1",p.id,m(p));for(let f of l){if(f.date>re(t,12))continue;let v=Math.max(0,zt(t,f.date)),y=Math.round(f.capacity*(.45+e()*.5)*Math.max(.3,1-v/15));c&&f.id===c.id&&(y=f.capacity+2);let A=o.map(w=>[e()*(w.coachId===f.coachId?.6:1),w]).sort((w,E)=>w[0]-E[0]).map(w=>w[1]),S=0;for(let w of A){if(S>=y)break;!h(w,f.date)&&!(c&&f.id===c.id)||yi(i,w.id,f.id,m(f)).ok&&S++}}let x=o.filter(f=>["ax","a2"].includes(f.planId)&&!d.has(`${f.first} ${f.last}`));for(let f of l)if(!(f.date<=re(t,12)||f.date>re(t,45)))for(let v of x)v.coachId===f.coachId&&e()<(f.date>re(t,24)?.04:.09)&&yi(i,v.id,f.id,n);for(let f of i.bookings){let v=i.sessions.find(y=>y.id===f.sessionId);f.status==="booked"&&es(v,n)&&(f.status=e()<.92?"present":"absent")}return i.messages=[],i.memberships=[...a,...i.memberships],Yv(i,f=>i.members.find(v=>`${v.first} ${v.last}`===f)),vf(i,e),i}var cd,Xv,$r,od,xf,_f=Ue(()=>{at();bt();cl();mf();bf();cd=2,Xv=n=>()=>((n=n*16807%2147483647)-1)/2147483646,$r=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]+/g,"-"),od=n=>`01 99 00 ${String(30+n%60).padStart(2,"0")} ${String(10+n*7%89).padStart(2,"0")}`,xf=(n,e)=>["m1","m2","m5"].includes(n)||e<5?e:Math.min(36,e*1.7)});function jv(n){let e={...n};for(let t of yf){let i=[...new Set(n[t].flatMap(s=>Object.keys(s)))];e[t]={cols:i,rows:n[t].map(s=>i.map(r=>s[r]===void 0?null:s[r]))}}return JSON.stringify(e)}function Mf(n){let e=JSON.parse(n);for(let t of yf){let i=e[t];i?.cols&&(e[t]=i.rows.map(s=>Object.fromEntries(i.cols.map((r,a)=>[r,s[a]]))))}return e}function Zv(){try{let e=window.localStorage.getItem(hd);if(e){let t=Mf(e);if(t.version===cd&&zt(t.seededOn,te())<8)return t}}catch{}let n=ud();return dl(n),n}function dl(n){try{window.localStorage.setItem(hd,jv(n))}catch{}}function ve(n){let e=structuredClone(wi),t=n(e);return wi=e,dl(wi),hl(),t}function Tf(n){wi=n,dl(wi),hl()}function Af(){wi=ud(),dl(wi),hl()}var hd,dd,yf,wi,hl,pd,Sf,wf,qt=Ue(()=>{_f();at();hd="venio-demo-09-coach-sportif",dd=new Set,yf=["memberships","invoices","bookings","sessions","logs"],wi=Zv();hl=()=>dd.forEach(n=>n(wi)),pd=()=>wi,Sf=n=>(dd.add(n),()=>dd.delete(n));wf=()=>wi;window.addEventListener("storage",n=>{if(!(n.key!==hd||!n.newValue))try{wi=Mf(n.newValue),hl()}catch{}})});function Rr(){let[n,e]=z(pd);return ft(()=>(e(pd()),Sf(e)),[]),n}function Fi({tabs:n,value:e,onChange:t,label:i}){let s=(r,a)=>{let o=r.key==="ArrowRight"?1:r.key==="ArrowLeft"?-1:0;if(!o)return;r.preventDefault();let l=n[(a+o+n.length)%n.length];t(l[0]),r.currentTarget.parentElement.children[(a+o+n.length)%n.length].focus()};return b`<div class="seg" role="tablist" aria-label=${i}>
    ${n.map(([r,a,o],l)=>b`<button role="tab" aria-selected=${e===r} tabindex=${e===r?0:-1} onClick=${()=>t(r)} onKeyDown=${c=>s(c,l)}>${a}${o?b`<i class="count">${o}</i>`:null}</button>`)}
  </div>`}function Ui(n,e,t){let i=a=>{let o=String(a??"");return/^[=+\-@]/.test(o)&&(o="’"+o),/[";\n]/.test(o)?`"${o.replace(/"/g,'""')}"`:o},s=new Blob(["\uFEFF"+[e,...t].map(a=>a.map(i).join(";")).join(`\r
`)],{type:"text/csv;charset=utf-8"}),r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=n,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1e3),xe(`${t.length} lignes exportées dans ${n}.`)}function Yn({title:n,onClose:e,children:t,actions:i}){return b`<${wt} title=${n} onClose=${e} wide>
    <div class="paper">${t}</div>
    <div class="actions no-print">${i}<button class="btn ghost" onClick=${()=>window.print()}>Imprimer</button><button class="btn" onClick=${e}>Fermer</button></div>
  <//>`}function me({label:n,error:e,hint:t,children:i}){return b`<label class=${"field"+(e?" bad":"")}>
    <span>${n}</span>${i}
    ${e?b`<em role="alert">${e}</em>`:t&&b`<small>${t}</small>`}
  </label>`}function wt({title:n,onClose:e,children:t,wide:i,side:s}){let r=jt(null),a=jt(e);return a.current=e,ft(()=>{let o=document.activeElement,l=r.current,c=()=>[...l.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(h=>!h.disabled&&h.offsetParent!==null);(l.querySelector("[autofocus]")||l).focus();let d=h=>{if([...document.querySelectorAll(".modal")].at(-1)!==l||(h.key==="Escape"&&(h.preventDefault(),a.current()),h.key!=="Tab"))return;let p=c();if(!p.length)return;let x=p[0],f=p.at(-1);h.shiftKey&&(document.activeElement===x||document.activeElement===l)?(h.preventDefault(),f.focus()):!h.shiftKey&&document.activeElement===f&&(h.preventDefault(),x.focus())};return document.addEventListener("keydown",d),document.documentElement.classList.add("locked"),()=>{document.removeEventListener("keydown",d),document.querySelectorAll(".modal").length<=1&&document.documentElement.classList.remove("locked"),o?.isConnected&&o.focus()}},[]),b`<div class=${"veil"+(s?" side":"")} onPointerDown=${o=>o.target===o.currentTarget&&e()}>
    <div class=${"modal"+(i?" wide":"")} ref=${r} role="dialog" aria-modal="true" aria-label=${n} tabindex="-1">
      <header><h2>${n}</h2><button class="icon-btn" onClick=${e} aria-label="Fermer"><${pe} name="close" /></button></header>
      <div class="modal-body">${t}</div>
    </div>
  </div>`}function Vt(n,e){let t=wf(),i=e();return xe(n,{undo:()=>Tf(t)}),i}function $f(){let[n,e]=z([]),[t,i]=z(null);ft(()=>{let r=0;Ef=a=>{let o=++r;e(l=>[...l.slice(-2),{...a,id:o}]),setTimeout(()=>e(l=>l.filter(c=>c.id!==o)),a.undo?7e3:4200)},Cf=a=>new Promise(o=>i({...a,resolve:o}))},[]);let s=r=>{t.resolve(r),i(null)};return b`
    ${t&&b`<${wt} title=${t.title} onClose=${()=>s(!1)}>
      <p>${t.text}</p>
      <div class="actions">
        <button class="btn ghost" onClick=${()=>s(!1)}>Annuler</button>
        <button class="btn danger" autofocus onClick=${()=>s(!0)}>${t.ok||"Supprimer"}</button>
      </div>
    <//>`}
    <div class="toasts" role="status" aria-live="polite">
      ${n.map(r=>b`<div class=${"toast"+(r.error?" error":"")} key=${r.id}>
        <span>${r.text}</span>
        ${r.undo&&b`<button onClick=${()=>{r.undo(),e(a=>a.filter(o=>o.id!==r.id)),xe("Action annulée.")}}>Annuler</button>`}
      </div>`)}
    </div>`}var we,Jv,pe,ys,Pt,xt,_t,Ef,Cf,xe,gn,Lt=Ue(()=>{mt();qt();bt();we=n=>{window.location.hash=n};Jv={today:"M12 8v4l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",calendar:"M5 5h14v15H5zM5 10h14M9 3v4M15 3v4",inbox:"M4 13l2-8h12l2 8v6H4zM4 13h4l1.5 3h5L16 13h4",people:"M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.7-4 3.3-5.500 6.500-5.500s5.800 1.500 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.100 2.500 3.500 5.500",program:"M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12",money:"M4 7h16v11H4zM4 10.500h16M7 15h4",coach:"M12 3l2.6 5.6 6 .7-4.500 4.100 1.200 6L12 16.400 6.700 19.400l1.200-6L3.400 9.300l6-.7z",plans:"M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3",plus:"M12 5v14M5 12h14",close:"M6 6l12 12M18 6L6 18",check:"M5 12.500l4.500 4.500L19 7",search:"M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM16 16l4.500 4.500",trash:"M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10 11v5M14 11v5",edit:"M4 20l1-4L16 5l3 3L8 19zM14 7l3 3",left:"M14.500 5l-7 7 7 7",right:"M9.500 5l7 7-7 7",up:"M5 14.500l7-7 7 7",down:"M5 9.500l7 7 7-7",grip:"M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01",send:"M4 12l16-8-6 16-3-6.500z",more:"M5 12h.01M12 12h.01M19 12h.01",alert:"M12 4l9 16H3zM12 10v4M12 17h.01",clock:"M12 7v5l3.500 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",copy:"M9 9h11v11H9zM5 15H4V4h11v1",reset:"M4 12a8 8 0 1 1 2.500 5.800M4 12V6M4 12h6",message:"M4 5h16v11H9l-5 4z",chart:"M4 20V4M4 20h16M7 15l4-5 3 3 5-7",home:"M4 11l8-7 8 7v9h-5v-6H9v6H4z",play:"M7 5l12 7-12 7z",pause:"M8 5v14M16 5v14",moves:"M13 4.500a1.800 1.800 0 1 0 .1 0M6 21l3-6 3 2v4M9 15l1.500-6L7 10.500 6 13M10.500 9l3 1.500 3.500.500M12 12l4 3 1 6",live:"M12 12h.01M8.500 8.500a5 5 0 0 0 0 7M15.500 8.500a5 5 0 0 1 0 7M5.500 5.500a9.200 9.200 0 0 0 0 13M18.500 5.500a9.200 9.200 0 0 1 0 13",team:"M12 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM5 20c.800-4 3.500-5.500 7-5.500s6.200 1.500 7 5.500",gear:"M4 8h16M4 16h16M8 5v6M16 13v6",settings:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M5.600 18.400l2.200-2.200M16.200 7.800l2.200-2.200",heart:"M12 20s-8-4.800-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6.200-8 11-8 11Z",card:"M3 6h18v12H3zM3 10h18M7 14h4",download:"M12 4v11M7 11l5 5 5-5M5 20h14",file:"M6 3h9l4 4v14H6zM14 3v5h5",user:"M12 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM4 20c1-4.500 4-6 8-6s7 1.500 8 6",arrow:"M4 12h15M13 6l6 6-6 6"},pe=({name:n,size:e=20})=>b`<svg class="ico" width=${e} height=${e} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=${n==="grip"||n==="more"?2.6:1.7} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${Jv[n]} /></svg>`,ys=()=>b`<span class="logo">
  <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
    <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 3.1" />
    <path d="M16 3a13 13 0 0 1 12.400 9" fill="none" stroke="var(--accent)" stroke-width="3" />
    <path d="M16 16l7.500-6.500" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" />
    <circle cx="16" cy="16" r="2.400" fill="currentColor" />
  </svg>
  <span>Studio <b>Kadran</b></span>
</span>`,Pt=({who:n,size:e})=>b`<span class=${"avatar"+(e?" "+e:"")} aria-hidden="true">${rf(n)}</span>`,xt=({tone:n="mute",children:e})=>b`<span class=${"badge "+n}>${e}</span>`,_t=({title:n,children:e})=>b`<div class="empty"><strong>${n}</strong><p>${e}</p></div>`;Ef=()=>{},Cf=()=>Promise.resolve(!1),xe=(n,e={})=>Ef({text:n,...e}),gn=n=>Cf(n)});function Ir(){let n=Qv();return b`<nav class="faces" aria-label="Changer de vue">
    ${Kv.map(([e,t])=>b`<a href=${"#/"+e} aria-current=${n===e?"page":null}>${t}</a>`)}
  </nav>`}async function fd(){await gn({title:"Réinitialiser la démonstration",text:"Vos demandes, réservations et modifications seront effacées. Les données d’exemple reviennent.",ok:"Réinitialiser"})&&(Af(),xe("Démonstration réinitialisée."))}var Kv,Qv,Pr,Da=Ue(()=>{mt();Lt();qt();Kv=[["","Site"],["client","Espace client"],["gestion","Gestion"]],Qv=()=>window.location.hash.replace(/^#\//,"").split("/")[0];Pr=()=>b`<button class="btn link reset" onClick=${fd}><${pe} name="reset" size="16" /> Réinitialiser la démonstration</button>`});var Na,Rf=Ue(()=>{Na={squat:{label:"Squat",seconds:3.4,frame:[.9,1.04],rest:.5,keys:[[0,0,.955,.06],[.1,0,.955,.06],[.45,-.2,.52,.72],[.56,-.2,.52,.72],[.9,0,.955,.06]],feet:[.02,.02],footZ:.17,back:!0,elbow:[-.5,-1,.5],prop:"bar",phases:[[0,"Gainage","Inspirez, serrez le ventre avant de descendre"],[.1,"Descente","Trois secondes, genoux dans l’axe des pieds"],[.45,"Point bas","Talons au sol, buste fier"],[.56,"Remontée","Poussez le sol, hanches et épaules ensemble"]]},press:{label:"Développé militaire",seconds:3,frame:[1.12,1.2],rest:.5,keys:[[0,0,.955,.02],[.45,0,.955,-.05],[.6,0,.955,-.05]],hands:[[0,.17,1.45],[.12,.17,1.45],[.45,.02,2.02],[.6,.02,2.02],[.92,.17,1.45]],feet:[0,0],footZ:.13,handZ:.25,elbow:[.5,-1,.7],prop:"bar",phases:[[0,"Départ","Barre sur les clavicules, fessiers serrés"],[.12,"Poussée","La barre monte droit, la tête recule puis passe dessous"],[.45,"Verrouillage","Bras tendus, côtes rentrées"],[.6,"Retour","Freinez jusqu’aux clavicules"]]},row:{label:"Rowing barre",seconds:2.8,frame:[.72,1],rest:.45,keys:[[0,-.24,.8,1.15]],hands:[[0,.2,.44],[.1,.2,.44],[.42,.01,.86],[.55,.01,.86],[.92,.2,.44]],feet:[0,0],footZ:.14,handZ:.27,elbow:[-1,.7,.45],prop:"bar",phases:[[0,"Position","Dos plat, regard un mètre devant"],[.1,"Tirage","Les coudes filent vers les hanches"],[.42,"Contraction","Omoplates serrées une seconde"],[.55,"Retour","Bras longs sans arrondir le dos"]]},pushup:{label:"Pompes",seconds:2.6,frame:[.42,.98],rest:.1,keys:[[0,-.01,.47,1.19],[.45,.05,.215,1.49],[.55,.05,.215,1.49]],hands:[[0,.43,.09]],feet:[-.86,-.86],footY:.13,footPitch:-1.3,footZ:.1,handZ:.3,elbow:[-1,.35,.8],knee:[0,-1,0],prop:"none",phases:[[0,"Planche","Mains sous les épaules, corps d’un seul bloc"],[.12,"Descente","Coudes à quarante-cinq degrés"],[.45,"Point bas","Poitrine à un poing du sol"],[.55,"Poussée","Repoussez le sol, bassin immobile"]]},plank:{label:"Gainage",seconds:6,frame:[.38,.96],rest:.3,keys:[[0,.04,.265,1.43],[.5,.04,.28,1.41]],hands:[[0,.72,.06]],feet:[-.86,-.86],footY:.13,footPitch:-1.3,footZ:.1,handZ:.2,elbow:[-.2,-1,.2],knee:[0,-1,0],prop:"none",phases:[[0,"Tenir","Coudes sous les épaules, ventre rentré"],[.5,"Respirer","Soufflez long sans lâcher le bassin"]]},bench:{label:"Développé couché",seconds:3,frame:[.62,.98],rest:.5,keys:[[0,.15,.52,-1.5708]],hands:[[0,-.27,1.04],[.1,-.27,1.04],[.48,-.19,.68],[.58,-.19,.68],[.92,-.27,1.04]],feet:[.6,.6],footZ:.22,handZ:.33,elbow:[.35,-1,1],knee:[0,1,0],prop:"bar",bench:[[-.6,.4],[.24,.4]],phases:[[0,"Départ","Omoplates serrées dans le banc, pieds ancrés"],[.1,"Descente","La barre vient au bas de la poitrine"],[.48,"Contact","Sans rebond"],[.58,"Poussée","Poussez vers le haut et un peu vers le visage"]]},lunge:{label:"Fentes",seconds:2.8,frame:[.86,1.04],rest:.5,keys:[[0,-.03,.9,.05],[.12,-.03,.9,.05],[.48,-.06,.56,.12],[.58,-.06,.56,.12],[.92,-.03,.9,.05]],feet:[.34,-.5],footZ:.11,split:!0,hang:!0,prop:"none",phases:[[0,"Position","Grand pas, bassin de face"],[.12,"Descente","Le genou arrière vise le sol"],[.48,"Point bas","Genou avant au-dessus du pied"],[.58,"Remontée","Poussez dans le talon avant"]]},pull:{label:"Traction",seconds:3.2,frame:[1.22,1.3],rest:.45,keys:[[0,0,1.06,.02],[.1,0,1.06,.02],[.45,-.06,1.42,-.16],[.56,-.06,1.42,-.16],[.92,0,1.06,.02]],hands:[[0,.04,2.06]],hangFeet:!0,footZ:.09,handZ:.33,elbow:[.25,-1,.9],prop:"highbar",phases:[[0,"Suspension","Bras tendus, épaules loin des oreilles"],[.1,"Tirage","Coudes vers les côtes"],[.45,"Menton","Poitrine vers la barre, sans balancer"],[.56,"Descente","Contrôlée jusqu’aux bras tendus"]]},swing:{label:"Kettlebell swing",seconds:1.9,frame:[.95,1.1],rest:.55,keys:[[0,-.24,.8,1.02],[.45,0,.955,-.03],[.6,0,.955,-.03]],hands:[[0,-.08,.58],[.22,.3,.8],[.45,.54,1.43],[.6,.54,1.43],[.82,.3,.82]],feet:[0,0],footZ:.2,handZ:.05,elbow:[0,-1,.3],prop:"bell",phases:[[0,"Armement","Hanches en arrière, avant-bras contre les cuisses"],[.15,"Extension","C’est le bassin qui lance la charge"],[.45,"Planche","Debout, abdos verrouillés"],[.6,"Retour","Laissez redescendre puis pliez les hanches"]]},thrust:{label:"Hip thrust",seconds:2.6,frame:[.52,.98],rest:.45,keys:[[0,-.045,.21,-.95],[.1,-.045,.21,-.95],[.42,.05,.5,-1.5708],[.62,.05,.5,-1.5708],[.92,-.045,.21,-.95]],feet:[.52,.52],footZ:.18,handZ:.34,elbow:[0,-1,1],knee:[0,1,0],prop:"hipbar",bench:[[-.66,.36],[-.42,.36]],phases:[[0,"Départ","Haut du dos sur le banc, menton rentré"],[.1,"Montée","Poussez dans les talons"],[.42,"Blocage","Fessiers serrés deux secondes, sans cambrer"],[.62,"Descente","Lente, sans s’asseoir"]]},curl:{label:"Curl",seconds:2.6,frame:[.95,1],rest:.45,keys:[[0,0,.955,.02]],curl:[[0,.2],[.1,.2],[.45,2.35],[.58,2.35],[.92,.2]],feet:[0,0],footZ:.12,prop:"bar",phases:[[0,"Départ","Coudes collés au buste"],[.1,"Flexion","Montez sans lancer les épaules"],[.45,"Sommet","Serrez une seconde"],[.58,"Retour","Freinez la descente"]]},calf:{label:"Mollets",seconds:2,frame:[.96,1.02],rest:.4,keys:[[0,0,.955,.02],[.35,.03,1.035,.02],[.55,.03,1.035,.02]],lift:[[0,.08,0],[.35,.155,-.75],[.55,.155,-.75]],feet:[0,0],footZ:.1,hang:!0,prop:"none",phases:[[0,"Talons bas","Étirez complètement"],[.15,"Montée","Sur l’avant du pied, sans rouler vers l’extérieur"],[.35,"Sommet","Tenez une seconde"],[.6,"Descente","Deux secondes"]]}}});function Fa(n,e){let t=If[n][0];for(let i of If[n])e>=i[0]&&(t=i);return{name:t[1],cue:t[2]}}function Ys(n,e){let t=n.length,i=h=>n[pl(h,t)][0]+Math.floor(h/t),s=t-1;for(let h=0;h<t;h++)e>=n[h][0]&&(s=h);e<n[0][0]&&(s=-1);let r=i(s),a=i(s+1),o=a-r,l=(e-r)/o,c=l*l,u=c*l,d=[];for(let h=1;h<n[0].length;h++){let m=x=>n[pl(x,t)][h],p=x=>{let f=m(x)-m(x-1),v=m(x+1)-m(x);return f*v<=0?0:(m(x+1)-m(x-1))/(i(x+1)-i(x-1))};d.push((2*u-3*c+1)*m(s)+(u-2*c+l)*o*p(s)+(-2*u+3*c)*m(s+1)+(u-c)*o*p(s+1))}return d}function Pf(n,e,t,i,s){let r=js(e,n),a=Math.min(t+i-.002,Math.max(Math.abs(t-i)+.002,Nf(r))),o=ki(r),l=(t*t+a*a-i*i)/(2*t*a),c=Math.sqrt(Math.max(0,1-l*l)),u=ki(js(s,At(o,Df(s,o))));return{mid:Tt(Tt(n,At(o,t*l)),At(u,t*c)),end:Tt(n,At(o,a))}}function Oi(n,e){e=pl(e,1);let t=Na[n],i,s,r=0,a,o,l=.12,c=null,u=null;if(n==="run")l=.09,s=.19,i=[0,.915+.045*Math.cos(4*Math.PI*(e-.425)),0],r=.22*Math.cos(2*Math.PI*e),o=[0,.5].map(oe=>{let[H,ne,he]=Ys(eb,pl(e+oe,1));return{x:H,y:ne,p:he}}),a=[0,.5].map(oe=>{let H=Math.cos(2*Math.PI*(e+oe));return{a:-.12-.88*H,b:1.55-.32*H}});else if(n==="jump"){let[oe,H,ne,he,De,fe,Ge,Dt]=Ys(tb,e);i=[oe,H,0],s=ne,o=[0,1].map(()=>({x:fe,y:Math.max(.075,Ge),p:Dt})),a=[0,1].map(()=>({a:he,b:De}))}else if(n==="lift"){let[oe,H,ne,he]=Ys(nb,e);i=[oe,H,0],s=ne,l=.14,o=[0,1].map(()=>({x:0,y:.08,p:0})),c={x:he}}else{let[oe,H,ne]=t.keys.length>1?Ys(t.keys,e):t.keys[0].slice(1);i=[oe,H,0],s=ne,l=t.footZ;let[he,De]=t.lift?Ys(t.lift,e):[t.footY||.08,t.footPitch||0];o=[0,1].map(fe=>t.hangFeet?{x:oe-.27,y:H-.74,p:-.8}:t.split?fe===0?{x:t.feet[0],y:.08,p:0}:{x:t.feet[1],y:.15,p:-.95}:{x:t.feet[fe],y:he,p:De}),t.curl?(u=Ys(t.curl,e)[0],a=[0,1].map(()=>({a:.02+u*.04,b:u}))):t.hang&&(a=[0,1].map(()=>({a:0,b:.08})))}let d=[Math.sin(s),Math.cos(s),0],h=[Math.cos(s),-Math.sin(s),0],m=Tt(i,At(d,.5)),p=[Math.sin(s*.45),Math.cos(s*.45),0],x=Math.abs(s)>1.3?ki([d[0],d[1]+(s>0?.25:0),0]):p,f=[Math.sin(r),0,Math.cos(r)],v=[-Math.sin(r*.5),0,Math.cos(r*.5)],y=[1,-1],A=y.map(oe=>Tt(Tt(m,At(d,-.045)),At(f,oe*.188))),S=y.map(oe=>Tt(Tt(i,At(d,-.035)),At(v,oe*.092))),w=t?.back?Tt(Tt(m,At(h,-.1)),At(d,-.05)):t?.prop==="hipbar"?Tt(i,At(h,.19)):null,E=t&&!a?w?[w[0],w[1]]:t.hands.length>1?Ys(t.hands,e):t.hands[0].slice(1):null,g=y.map((oe,H)=>{let ne=A[H];if(n==="lift"){let Fe=[c.x,ne[1]-.63,oe*.25],Je=ki(js(Fe,ne));return{sh:ne,el:Tt(ne,At(Je,.3)),wr:Tt(ne,At(Je,.56)),ha:Tt(ne,At(Je,.635))}}if(E){let Fe=oe*(t.back?.42:t.handZ),Je=Pf(ne,[E[0],E[1],Fe],.29,.255,[t.elbow[0],t.elbow[1],t.elbow[2]*oe]),ot=ki(js(Je.end,Je.mid));return{sh:ne,el:Je.mid,wr:Je.end,ha:Tt(Je.end,At(ot,.07))}}let{a:he,b:De}=a[H],fe=Tt(Tt(ne,At([Math.sin(he),-Math.cos(he),0],.29)),[0,0,oe*.045]),Ge=Tt(fe,At([Math.sin(he+De),-Math.cos(he+De),0],.255)),Dt=Tt(Ge,At([Math.sin(he+De+.12),-Math.cos(he+De+.12),0],.085));return{sh:ne,el:fe,wr:Ge,ha:Dt}}),_=y.map((oe,H)=>{let ne=o[H],he=t?.knee||[1,0,oe*.08],De=Pf(S[H],[ne.x,ne.y,oe*l],.45,.43,he),fe=De.end,Ge=[Math.cos(ne.p),Math.sin(ne.p),0],Dt=Tt(fe,[-.045,-.03,0]),Fe=Tt(Tt(fe,At(Ge,.17)),[0,-.048,0]);return{hip:S[H],knee:De.mid,ankle:fe,heel:Dt,toe:Fe}}),I=[0,1,0],M=[1,0,0],P=(oe,H,ne=h,he=1)=>[oe,H,ne,he],C=[P(Tt(i,At(d,-.1)),Tt(i,At(d,.075))),P(Tt(i,At(d,.03)),Tt(i,At(d,.28))),P(Tt(i,At(d,.22)),Tt(i,At(d,.52))),P(Tt(m,At(d,-.03)),Tt(m,At(x,.11))),P(Tt(m,At(x,.065)),Tt(m,At(x,.31))),P(g[0].sh,g[0].el),P(g[1].sh,g[1].el),P(g[0].el,g[0].wr),P(g[1].el,g[1].wr),P(g[0].wr,g[0].ha),P(g[1].wr,g[1].ha),P(_[0].hip,_[0].knee),P(_[1].hip,_[1].knee),P(_[0].knee,_[0].ankle),P(_[1].knee,_[1].ankle),P(_[0].heel,_[0].toe,I),P(_[1].heel,_[1].toe,I),P(g[1].sh,g[0].sh)],T=n==="lift"?"bar":t?.prop,O=[(g[0].ha[0]+g[1].ha[0])/2,(g[0].ha[1]+g[1].ha[1])/2],[N,q]=w?[w[0],w[1]]:T&&T!=="none"?O:[.09,.23],W=T==="bar"||T==="hipbar",K=T==="bell",B=T==="highbar"?.6:K?.04:.82,D=(oe,H,ne)=>[[N,q-(K?.12:0),oe],[N,q-(K?.12:0),H],M,ne],Z=t?.bench;C.push([[N,q,-B],[N,q,B],M,T&&T!=="none"?1:0],D(.6,.655,W?1:0),D(-.6,-.655,W?1:0),K?D(.02,.07,1):D(.675,.715,W?1:0),K?D(-.02,-.07,1):D(-.675,-.715,W?1:0),Z?[[Z[0][0],Z[0][1],0],[Z[1][0],Z[1][1],0],I,1]:[[0,.1,0],[.1,.1,0],I,0]);let F=(oe,H,ne)=>Math.round(Math.acos(Math.max(-1,Math.min(1,Df(ki(js(oe,H)),ki(js(ne,H))))))*180/Math.PI);return{bones:C,joints:{hip:_[0].hip,knee:_[0].knee,ankle:_[0].ankle,pelvis:i,shoulder:A[0],bar:n==="lift"?[N,q,.66]:null},kneeAngle:F(_[0].hip,_[0].knee,_[0].ankle),hipAngle:F(A[0],_[0].hip,_[0].knee)}}function Ff(){let n=Zs.length*3,e=Lr.length*ts,t=new Float32Array(n*e*4);return Lr.forEach((i,s)=>{for(let r=0;r<ts;r++){let{bones:a}=Oi(i,r/ts);a.forEach(([o,l,c,u],d)=>{let h=((s*ts+r)*n+d*3)*4;t.set([o[0],o[1],o[2],u],h),h+=4,t.set([l[0],l[1],l[2],0],h),h+=4,t.set([c[0],c[1],c[2],0],h)})}}),{data:t,width:n,height:e}}function Js(n,e=7){let t=e,i=()=>((t=t*16807%2147483647)-1)/2147483646,s=Zs.reduce((a,o)=>a+o.w,0),r=[];Zs.forEach((a,o)=>{let l=Math.round(n*a.w/s);for(let c=0;c<l;c++){let u=i(),d=i()*Math.PI*2,h=1;a.disc?h=i()<.45?1:i()<.35?.28:Math.sqrt(i()):!a.cap&&!a.prop&&i()<.55?d=Math.round(d/(Math.PI*2)*18)/18*Math.PI*2+u*.7:a.cap&&i()<.5&&(u=(Math.round(u*11)+.5)/12),r.push({bone:o,u,theta:d,frac:h,r:a.r,depth:a.depth,cap:a.cap||0,seed:i()})}});for(let a=r.length-1;a>0;a--){let o=Math.floor(i()*(a+1));[r[a],r[o]]=[r[o],r[a]]}return r}function Dr(n,e){let[t,i,s,r]=e[n.bone],a=js(i,t),o=ki(a),l=ki([o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]]),c=[l[1]*o[2]-l[2]*o[1],l[2]*o[0]-l[0]*o[2],l[0]*o[1]-l[1]*o[0]],u=n.u,d=(1-u)*(1-u)*n.r[0]+2*u*(1-u)*n.r[1]+u*u*n.r[2];n.cap&&(d=n.r[1]*Math.sqrt(Math.max(0,1-(2*u-1)**2)));let h=Math.cos(n.theta)*d*n.frac,m=Math.sin(n.theta)*d*n.frac*n.depth,p=Tt(Tt(t,At(a,u)),Tt(At(l,h),At(c,m))),x=ki(Tt(At(l,Math.cos(n.theta)*n.depth),At(c,Math.sin(n.theta))));return{pos:p,n:x,vis:r}}var Lr,Lf,ts,cn,If,Zs,Tt,js,At,Df,Nf,ki,pl,eb,tb,nb,Bi=Ue(()=>{Rf();Lr=["run","jump","lift",...Object.keys(Na)],Lf=["run","jump","lift"],ts=96,cn={run:{label:"Course",seconds:.78,frame:[.9,1],rest:.93,trail:.085},jump:{label:"Saut",seconds:2.4,frame:[1.2,1.34],rest:.5,trail:.026},lift:{label:"Soulevé",seconds:4.2,frame:[.9,1],rest:.3,trail:.04},...Object.fromEntries(Object.entries(Na).map(([n,e])=>[n,{label:e.label,seconds:e.seconds,frame:e.frame,rest:e.rest,trail:.04}]))},If={...Object.fromEntries(Object.entries(Na).map(([n,e])=>[n,e.phases])),run:[[0,"Appui droit","Le pied se pose sous le bassin"],[.35,"Suspension","Talon droit sous la fesse"],[.5,"Appui gauche","Le genou droit revient devant"],[.85,"Suspension","Bras en opposition, épaules basses"]],jump:[[0,"Position","Pieds à la largeur du bassin"],[.07,"Descente","Hanches en arrière, bras loin derrière"],[.27,"Impulsion","Extension des chevilles aux épaules"],[.42,"Vol","Gainage jusqu’au point haut"],[.68,"Réception","Genoux souples, talons posés"],[.82,"Retour","On se replace avant de repartir"]],lift:[[0,"Mise en tension","Dos gainé, barre contre les tibias"],[.12,"Tirage","On pousse le sol, la barre suit la jambe"],[.44,"Verrouillage","Hanches ouvertes, sans cambrer"],[.61,"Descente","Contrôlée, hanches d’abord en arrière"],[.96,"Mise en tension","Dos gainé, barre contre les tibias"]]};Zs=[{id:"pelvis",r:[.125,.155,.118],depth:.76,w:.9},{id:"abdo",r:[.12,.096,.13],depth:.74,w:.95},{id:"ribs",r:[.128,.19,.07],depth:.68,w:1.9},{id:"neck",r:[.056,.047,.05],depth:1,w:.22},{id:"head",r:[.1,.104,.1],depth:1.08,w:1.15,cap:1},{id:"armR",r:[.062,.062,.038],depth:1,w:.78},{id:"armL",r:[.062,.062,.038],depth:1,w:.78},{id:"foreR",r:[.042,.048,.024],depth:.9,w:.55},{id:"foreL",r:[.042,.048,.024],depth:.9,w:.55},{id:"handR",r:[.026,.044,.01],depth:.55,w:.2},{id:"handL",r:[.026,.044,.01],depth:.55,w:.2},{id:"thighR",r:[.098,.096,.052],depth:1,w:1.75},{id:"thighL",r:[.098,.096,.052],depth:1,w:1.75},{id:"shinR",r:[.052,.07,.03],depth:1,w:1.2},{id:"shinL",r:[.052,.07,.03],depth:1,w:1.2},{id:"footR",r:[.046,.048,.022],depth:.7,w:.45},{id:"footL",r:[.046,.048,.022],depth:.7,w:.45},{id:"shoulders",r:[.064,.058,.064],depth:1,w:.7},{id:"bar",r:[.016,.016,.016],depth:1,w:.5,prop:1},{id:"plateR1",r:[.222,.222,.222],depth:1,w:.62,prop:1,disc:1},{id:"plateL1",r:[.222,.222,.222],depth:1,w:.62,prop:1,disc:1},{id:"plateR2",r:[.165,.165,.165],depth:1,w:.3,prop:1,disc:1},{id:"plateL2",r:[.165,.165,.165],depth:1,w:.3,prop:1,disc:1},{id:"bench",r:[.15,.15,.15],depth:.3,w:.4,prop:1}],Tt=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],js=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],At=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],Df=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Nf=n=>Math.hypot(n[0],n[1],n[2]),ki=n=>At(n,1/(Nf(n)||1)),pl=(n,e)=>(n%e+e)%e;eb=[[0,.27,.085,.15],[.17,-.05,.08,0],[.35,-.4,.12,-.7],[.48,-.57,.41,-1.3],[.64,-.17,.57,-.9],[.8,.32,.41,-.1],[.92,.43,.2,.25]],tb=[[0,0,.96,.06,.05,.25,0,.08,0],[.06,0,.955,.07,0,.25,0,.08,0],[.22,-.1,.68,.72,-1.15,.22,0,.08,0],[.28,-.09,.66,.75,-1.2,.22,0,.08,0],[.36,.02,1,.14,1.5,.5,0,.13,-.5],[.42,.03,1.15,.04,2.55,.35,-.01,.23,-.85],[.52,.03,1.44,.1,2.95,.25,-.1,.6,-.55],[.62,.02,1.17,.12,2.15,.4,.02,.23,-.5],[.7,0,.92,.32,1.35,.35,.02,.085,0],[.78,-.08,.7,.68,1,.3,0,.08,0],[.92,-.01,.92,.18,.28,.26,0,.08,0]],nb=[[0,-.34,.66,1.12,.09],[.11,-.34,.66,1.12,.09],[.28,-.2,.83,.72,.085],[.45,-.01,.962,-.02,.095],[.6,-.008,.968,-.045,.095],[.78,-.22,.83,.75,.085],[.95,-.34,.66,1.12,.09]]});function ib(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function rb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vm(){let n=Ha("canvas");return n.style.display="block",n}function bh(...n){let e="THREE."+n.shift();Zr?Zr("log",e,...n):console.log(e,...n)}function Gm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=Gm(n);let e="THREE."+n.shift();if(Zr)Zr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=Gm(n);let e="THREE."+n.shift();if(Zr)Zr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Hi(...n){let e=n.join(" ");e in Uf||(Uf[e]=!0,it(...n))}function Hm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function mo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function ab(n,e){return(n%e+e)%e}function gd(n,e,t){return(1-t)*n+t*e}function nu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function xh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ob(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function lb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function cb(){let n={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Gt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sr]:{primaries:e,whitePoint:i,transfer:Va,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:i,transfer:Gt,toXYZ:Of,fromXYZ:Bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),n}function os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function xd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}function wd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Pd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){er.fromArray(n,r);let o=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=e.dot(er),c=t.dot(er),u=i.dot(er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Ab(n,e,t,i,s,r,a,o){let l;if(e.side===Gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ps,o),l===null)return null;Pl.copy(o),Pl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Pl);return c<t.near||c>t.far?null:{distance:c,point:Pl.clone(),object:n}}function Ll(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Tl),n.getVertexAttribute("position",l,Al),n.getVertexAttribute("position",c,El);let u=Ab(n,e,t,i,Tl,Al,El,em);if(u){let d=new J;Ya.getBarycoord(em,Tl,Al,El,d),s&&(n.getVertexAttribute("uv",o,Cl),n.getVertexAttribute("uv",l,$l),n.getVertexAttribute("uv",c,Rl),u.uv=new Qe().addScaledVector(Cl,d.x).addScaledVector($l,d.y).addScaledVector(Rl,d.z)),r&&(n.getVertexAttribute("uv1",o,Cl),n.getVertexAttribute("uv1",l,$l),n.getVertexAttribute("uv1",c,Rl),u.uv1=new Qe().addScaledVector(Cl,d.x).addScaledVector($l,d.y).addScaledVector(Rl,d.z)),a&&(n.getVertexAttribute("normal",o,Jf),n.getVertexAttribute("normal",l,Kf),n.getVertexAttribute("normal",c,Qf),u.normal=new J().addScaledVector(Jf,d.x).addScaledVector(Kf,d.y).addScaledVector(Qf,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new J,materialIndex:0};Ya.getNormal(Tl,Al,El,h.normal),u.face=h,u.barycoord=d}return u}function im(n,e,t,i,s,r,a){let o=Vd.distanceSqToPoint(n);if(o<t){let l=new J;Vd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(sm(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(sm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Dn(n){let e={};for(let t=0;t<n.length;t++){let i=pr(n[t]);for(let s in i)e[s]=i[s]}return e}function sm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _h(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}function Wr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ul(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Xm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ib(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Pb(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Xm(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ib(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function rm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function am(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Lb(){this._document.hidden===!1&&this.reset()}function Sh(n,e,t,i){let s=Vb(i);switch(t){case uh:return n*e;case hh:return n*e/s.components*s.byteLength;case Sc:return n*e/s.components*s.byteLength;case Ns:return n*e*2/s.components*s.byteLength;case wc:return n*e*2/s.components*s.byteLength;case dh:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case Tc:return n*e*4/s.components*s.byteLength;case lo:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uo:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:case $c:return Math.max(n,16)*Math.max(e,8)/4;case Ac:case Cc:return Math.max(n,8)*Math.max(e,8)/2;case Rc:case Ic:case Lc:case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pc:case po:case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zc:case Jc:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qc:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fo:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vb(n){switch(n){case ci:case ah:return{byteLength:1,components:1};case aa:case oh:case Sn:return{byteLength:2,components:1};case yc:case Mc:return{byteLength:2,components:4};case Ii:case _c:case Zn:return{byteLength:4,components:1};case lh:case ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var cm,Wd,um,ro,dm,sa,Ps,Gn,gi,cs,ra,Ls,qd,Xd,hm,ur,pm,fm,mm,gm,vm,bm,xm,_m,Yd,jd,ym,Mm,Sm,wm,Tm,Am,Em,Cm,$m,Gl,Hl,Wl,jr,ql,Xl,Yl,jl,Zd,Rm,Im,Yi,Jd,Kd,Qd,eh,th,nh,ih,sh,us,Ds,ao,oo,Zl,Gi,Jl,Kt,xc,rh,zn,Pm,dr,ci,ah,oh,aa,_c,Ii,Zn,Sn,yc,Mc,hr,lh,ch,uh,dh,ui,Wi,ji,hh,Sc,Ns,wc,Tc,lo,co,uo,ho,Ac,Ec,Cc,$c,Rc,Ic,Pc,Lc,Dc,po,Nc,Fc,Uc,kc,Oc,Bc,zc,Vc,Gc,Hc,Wc,qc,Xc,Yc,jc,Zc,Jc,Kc,Qc,eu,fo,tu,za,Kl,zl,kd,Od,Bd,zd,Lm,ph,Dm,ds,oi,sr,Va,Gt,Vl,Nm,Fm,Um,km,fh,Om,Bm,mh,gh,zm,vh,mi,Ga,sb,Uf,Zr,Wm,qi,In,md,Ql,Qe,Xi,J,vd,kf,st,bd,Of,Bf,yt,Nr,ec,ub,Jr,db,_d,jn,Qt,tc,vn,Wa,nc,tn,Fr,Ti,hb,pb,Ms,fl,ri,zf,Vf,As,qa,fb,Gf,Ur,ns,ml,Ua,mb,gb,Hf,Wf,qf,Xf,vb,kr,yd,Md,Sd,Ri,ir,bb,Kr,qm,Ai,Ks,rt,Pn,Xa,Ei,is,Td,ss,Or,Br,Yf,Ad,Ed,Cd,$d,Rd,Id,Ya,Es,rs,Ci,gl,zr,Vr,Gr,Ss,ws,Qs,ka,vl,bl,er,xb,dn,xl,_b,yn,ja,Za,Mn,yb,Oa,Ld,rr,Mb,fi,Dd,Hr,ai,Ba,zi,_l,yl,Vn,Nd,Sb,wb,$i,Tb,Cs,as,Fd,Ml,Sl,Ja,Qr,jf,tr,wl,Zf,Tl,Al,El,Jf,Kf,Qf,Cl,$l,Rl,Ud,Il,em,Pl,Ln,ea,ar,nr,Eb,Dl,or,tm,ic,sc,nm,Vd,Nl,Fl,lr,Ka,ls,Qa,eo,ta,cr,fr,$b,Rb,on,rc,ac,oc,$s,lc,cc,uc,dc,li,Rs,hc,pc,fc,to,Is,mc,gc,Ym,vc,kl,Ol,Vi,no,Ts,om,lm,Bn,na,io,qr,Xr,ia,bc,so,yh,Db,Mh,Nb,Fb,Ub,kb,Ob,Bb,zb,Bl,Gd,Jt,Dw,Hd,wh=Ue(()=>{cm=0,Wd=1,um=2,ro=1,dm=2,sa=3,Ps=0,Gn=1,gi=2,cs=0,ra=1,Ls=2,qd=3,Xd=4,hm=5,ur=100,pm=101,fm=102,mm=103,gm=104,vm=200,bm=201,xm=202,_m=203,Yd=204,jd=205,ym=206,Mm=207,Sm=208,wm=209,Tm=210,Am=211,Em=212,Cm=213,$m=214,Gl=0,Hl=1,Wl=2,jr=3,ql=4,Xl=5,Yl=6,jl=7,Zd=0,Rm=1,Im=2,Yi=0,Jd=1,Kd=2,Qd=3,eh=4,th=5,nh=6,ih=7,sh=300,us=301,Ds=302,ao=303,oo=304,Zl=1e3,Gi=1001,Jl=1002,Kt=1003,xc=1004,rh=1005,zn=1006,Pm=1007,dr=1008,ci=1009,ah=1010,oh=1011,aa=1012,_c=1013,Ii=1014,Zn=1015,Sn=1016,yc=1017,Mc=1018,hr=1020,lh=35902,ch=35899,uh=1021,dh=1022,ui=1023,Wi=1026,ji=1027,hh=1028,Sc=1029,Ns=1030,wc=1031,Tc=1033,lo=33776,co=33777,uo=33778,ho=33779,Ac=35840,Ec=35841,Cc=35842,$c=35843,Rc=36196,Ic=37492,Pc=37496,Lc=37488,Dc=37489,po=37490,Nc=37491,Fc=37808,Uc=37809,kc=37810,Oc=37811,Bc=37812,zc=37813,Vc=37814,Gc=37815,Hc=37816,Wc=37817,qc=37818,Xc=37819,Yc=37820,jc=37821,Zc=36492,Jc=36494,Kc=36495,Qc=36283,eu=36284,fo=36285,tu=36286,za=2300,Kl=2301,zl=2302,kd=2303,Od=2400,Bd=2401,zd=2402,Lm=3200,ph=0,Dm=1,ds="",oi="srgb",sr="srgb-linear",Va="linear",Gt="srgb",Vl=7680,Nm=519,Fm=512,Um=513,km=514,fh=515,Om=516,Bm=517,mh=518,gh=519,zm=35044,vh="300 es",mi=2e3,Ga=2001;sb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sb.Float16Array=Float16Array);Uf={},Zr=null;Wm={[Gl]:Gl,[Wl]:Yl,[ql]:ql,[jr]:Xl,[Hl]:Hl,[Yl]:Wl,[jl]:jl,[Xl]:jr},qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],md=Math.PI/180,Ql=180/Math.PI;Qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],m=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==m||u!==p){let f=l*h+c*m+u*p+d*x;f<0&&(h=-h,m=-m,p=-p,x=-x,f=-f);let v=1-o;if(f<.9995){let y=Math.acos(f),A=Math.sin(y);v=Math.sin(v*y)/A,o=Math.sin(o*y)/A,l=l*v+h*o,c=c*v+m*o,u=u*v+p*o,d=d*v+x*o}else{l=l*v+h*o,c=c*v+m*o,u=u*v+p*o,d=d*v+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],m=r[a+2],p=r[a+3];return e[t]=o*p+u*d+l*m-c*h,e[t+1]=l*p+u*h+c*d-o*m,e[t+2]=c*p+u*m+o*h-l*d,e[t+3]=u*p-o*d-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),m=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*m*p,this._y=c*m*d-h*u*p,this._z=c*u*p+h*m*d,this._w=c*u*d-h*m*p;break;case"YXZ":this._x=h*u*d+c*m*p,this._y=c*m*d-h*u*p,this._z=c*u*p-h*m*d,this._w=c*u*d+h*m*p;break;case"ZXY":this._x=h*u*d-c*m*p,this._y=c*m*d+h*u*p,this._z=c*u*p+h*m*d,this._w=c*u*d-h*m*p;break;case"ZYX":this._x=h*u*d-c*m*p,this._y=c*m*d+h*u*p,this._z=c*u*p-h*m*d,this._w=c*u*d+h*m*p;break;case"YZX":this._x=h*u*d+c*m*p,this._y=c*m*d+h*u*p,this._z=c*u*p-h*m*d,this._w=c*u*d-h*m*p;break;case"XZY":this._x=h*u*d-c*m*p,this._y=c*m*d-h*u*p,this._z=c*u*p+h*m*d,this._w=c*u*d+h*m*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vd.copy(this).projectOnVector(e),this.sub(vd)}reflect(e){return this.sub(vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vd=new J,kf=new Xi,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],m=i[5],p=i[8],x=s[0],f=s[3],v=s[6],y=s[1],A=s[4],S=s[7],w=s[2],E=s[5],g=s[8];return r[0]=a*x+o*y+l*w,r[3]=a*f+o*A+l*E,r[6]=a*v+o*S+l*g,r[1]=c*x+u*y+d*w,r[4]=c*f+u*A+d*E,r[7]=c*v+u*S+d*g,r[2]=h*x+m*y+p*w,r[5]=h*f+m*A+p*E,r[8]=h*v+m*S+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,m=c*r-a*l,p=t*d+i*h+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bd.makeScale(e,t)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bd.makeRotation(-e)),this}translate(e,t){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bd=new st,Of=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);yt=cb();ec=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Nr===void 0&&(Nr=Ha("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(os(t[i]/255)*255):t[i]=os(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ub=0,Jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=mo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xd(s[a].image)):r.push(xd(s[a]))}else r=xd(s);i.url=r}return t||(e.images[this.uuid]=i),i}};db=0,_d=new J,jn=class n extends qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=zn,a=dr,o=ui,l=ci,c=n.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=mo(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_d).x}get height(){return this.source.getSize(_d).y}get depth(){return this.source.getSize(_d).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zl:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zl:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=sh;jn.DEFAULT_ANISOTROPY=1;Qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],m=l[5],p=l[9],x=l[2],f=l[6],v=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+f)<.1&&Math.abs(c+m+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(m+1)/2,w=(v+1)/2,E=(u+h)/4,g=(d+x)/4,_=(p+f)/4;return A>S&&A>w?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=E/i,r=g/i):S>w?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=E/s,r=_/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=g/r,s=_/r),this.set(i,s,r,t),this}let y=Math.sqrt((f-p)*(f-p)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(f-p)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+m+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends tc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wa=class extends jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nc=class extends jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tn=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,d,h,m,p,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,m,p,x,f)}set(e,t,i,s,r,a,o,l,c,u,d,h,m,p,x,f){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=u,v[10]=d,v[14]=h,v[3]=m,v[7]=p,v[11]=x,v[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),a=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*d,p=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+p*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=p+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,m=l*d,p=c*u,x=c*d;t[0]=h+x*o,t[4]=p*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=m*o-p,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,m=l*d,p=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=p+m*o,t[1]=m+p*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,m=a*d,p=o*u,x=o*d;t[0]=l*u,t[4]=p*c-m,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=m*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=p*d+m,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+p,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,m=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=m*d-p,t[2]=p*d-m,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hb,e,pb)}lookAt(e,t,i){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ms.crossVectors(i,ri),Ms.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ms.crossVectors(i,ri)),Ms.normalize(),fl.crossVectors(ri,Ms),s[0]=Ms.x,s[4]=fl.x,s[8]=ri.x,s[1]=Ms.y,s[5]=fl.y,s[9]=ri.y,s[2]=Ms.z,s[6]=fl.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],m=i[13],p=i[2],x=i[6],f=i[10],v=i[14],y=i[3],A=i[7],S=i[11],w=i[15],E=s[0],g=s[4],_=s[8],I=s[12],M=s[1],P=s[5],C=s[9],T=s[13],O=s[2],N=s[6],q=s[10],W=s[14],K=s[3],B=s[7],D=s[11],Z=s[15];return r[0]=a*E+o*M+l*O+c*K,r[4]=a*g+o*P+l*N+c*B,r[8]=a*_+o*C+l*q+c*D,r[12]=a*I+o*T+l*W+c*Z,r[1]=u*E+d*M+h*O+m*K,r[5]=u*g+d*P+h*N+m*B,r[9]=u*_+d*C+h*q+m*D,r[13]=u*I+d*T+h*W+m*Z,r[2]=p*E+x*M+f*O+v*K,r[6]=p*g+x*P+f*N+v*B,r[10]=p*_+x*C+f*q+v*D,r[14]=p*I+x*T+f*W+v*Z,r[3]=y*E+A*M+S*O+w*K,r[7]=y*g+A*P+S*N+w*B,r[11]=y*_+A*C+S*q+w*D,r[15]=y*I+A*T+S*W+w*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],m=e[14],p=e[3],x=e[7],f=e[11],v=e[15],y=l*m-c*h,A=o*m-c*d,S=o*h-l*d,w=a*m-c*u,E=a*h-l*u,g=a*d-o*u;return t*(x*y-f*A+v*S)-i*(p*y-f*w+v*E)+s*(p*A-x*w+v*g)-r*(p*S-x*E+f*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],m=e[11],p=e[12],x=e[13],f=e[14],v=e[15],y=t*o-i*a,A=t*l-s*a,S=t*c-r*a,w=i*l-s*o,E=i*c-r*o,g=s*c-r*l,_=u*x-d*p,I=u*f-h*p,M=u*v-m*p,P=d*f-h*x,C=d*v-m*x,T=h*v-m*f,O=y*T-A*C+S*P+w*M-E*I+g*_;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/O;return e[0]=(o*T-l*C+c*P)*N,e[1]=(s*C-i*T-r*P)*N,e[2]=(x*g-f*E+v*w)*N,e[3]=(h*E-d*g-m*w)*N,e[4]=(l*M-a*T-c*I)*N,e[5]=(t*T-s*M+r*I)*N,e[6]=(f*S-p*g-v*A)*N,e[7]=(u*g-h*S+m*A)*N,e[8]=(a*C-o*M+c*_)*N,e[9]=(i*M-t*C-r*_)*N,e[10]=(p*E-x*S+v*y)*N,e[11]=(d*S-u*E-m*y)*N,e[12]=(o*I-a*P-l*_)*N,e[13]=(t*P-i*I+s*_)*N,e[14]=(x*A-p*w-f*y)*N,e[15]=(u*w-d*A+h*y)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,m=r*u,p=r*d,x=a*u,f=a*d,v=o*d,y=l*c,A=l*u,S=l*d,w=i.x,E=i.y,g=i.z;return s[0]=(1-(x+v))*w,s[1]=(m+S)*w,s[2]=(p-A)*w,s[3]=0,s[4]=(m-S)*E,s[5]=(1-(h+v))*E,s[6]=(f+y)*E,s[7]=0,s[8]=(p+A)*g,s[9]=(f-y)*g,s[10]=(1-(h+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Fr.set(s[0],s[1],s[2]).length(),o=Fr.set(s[4],s[5],s[6]).length(),l=Fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ti.copy(this);let c=1/a,u=1/o,d=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=d,Ti.elements[9]*=d,Ti.elements[10]*=d,t.setFromRotationMatrix(Ti),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=mi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===mi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ga)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=mi,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),m=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===mi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ga)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Fr=new J,Ti=new tn,hb=new J(0,0,0),pb=new J(1,1,1),Ms=new J,fl=new J,ri=new J,zf=new tn,Vf=new Xi,As=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};As.DEFAULT_ORDER="XYZ";qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fb=0,Gf=new J,Ur=new Xi,ns=new tn,ml=new J,Ua=new J,mb=new J,gb=new Xi,Hf=new J(1,0,0),Wf=new J(0,1,0),qf=new J(0,0,1),Xf={type:"added"},vb={type:"removed"},kr={type:"childadded",child:null},yd={type:"childremoved",child:null},Md=!0,Sd=!0,Ri=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new As,i=new Xi,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tn},normalMatrix:{value:new st}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=Md,this.matrixWorldAutoUpdate=Sd,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(Hf,e)}rotateY(e){return this.rotateOnAxis(Wf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hf,e)}translateY(e){return this.translateOnAxis(Wf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ml.copy(e):ml.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Ua,ml,this.up):ns.lookAt(ml,Ua,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(ns),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xf),kr.child=e,this.dispatchEvent(kr),kr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vb),yd.child=e,this.dispatchEvent(yd),yd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xf),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,e,mb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,gb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),m=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Md}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Md=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sd=e}};Ri.DEFAULT_UP=new J(0,1,0);ir=class extends Ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},bb={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,i),v=this._getHandJoint(c,x);f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=f.radius),v.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,p=.005;c.inputState.pinching&&h>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ir;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Ks={h:0,s:0,l:0};rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=ab(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=wd(a,r,e+1/3),this.g=wd(a,r,e),this.b=wd(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=oi){function i(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){let i=qm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return yt.workingToColorSpace(Pn.copy(this),e),Math.round(Et(Pn.r*255,0,255))*65536+Math.round(Et(Pn.g*255,0,255))*256+Math.round(Et(Pn.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Pn.copy(this),t);let i=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=oi){yt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,i=Pn.g,s=Pn.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Ks),Ai.s===0&&(Ai.h=Ks.h),Ks.s===0&&(Ks.h=Ai.h);let i=gd(Ai.h,Ks.h,t),s=gd(Ai.s,Ks.s,t),r=gd(Ai.l,Ks.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new rt;rt.NAMES=qm;Xa=class extends Ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new As,this.environmentIntensity=1,this.environmentRotation=new As,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new J,is=new J,Td=new J,ss=new J,Or=new J,Br=new J,Yf=new J,Ad=new J,Ed=new J,Cd=new J,$d=new Qt,Rd=new Qt,Id=new Qt,Ya=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ei.subVectors(s,t),is.subVectors(i,t),Td.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(is),l=Ei.dot(Td),c=is.dot(is),u=is.dot(Td),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-m-p,p,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(a,ss.y),l.addScaledVector(o,ss.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return $d.setScalar(0),Rd.setScalar(0),Id.setScalar(0),$d.fromBufferAttribute(e,t),Rd.fromBufferAttribute(e,i),Id.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($d,r.x),a.addScaledVector(Rd,r.y),a.addScaledVector(Id,r.z),a}static isFrontFacing(e,t,i,s){return Ei.subVectors(i,t),is.subVectors(e,t),Ei.cross(is).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ei.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,i),Br.subVectors(r,i),Ad.subVectors(e,i);let l=Or.dot(Ad),c=Br.dot(Ad);if(l<=0&&c<=0)return t.copy(i);Ed.subVectors(e,s);let u=Or.dot(Ed),d=Br.dot(Ed);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Or,a);Cd.subVectors(e,r);let m=Or.dot(Cd),p=Br.dot(Cd);if(p>=0&&m<=p)return t.copy(r);let x=m*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Br,o);let f=u*p-m*d;if(f<=0&&d-u>=0&&m-p>=0)return Yf.subVectors(r,s),o=(d-u)/(d-u+(m-p)),t.copy(s).addScaledVector(Yf,o);let v=1/(f+x+h);return a=x*v,o=h*v,t.copy(i).addScaledVector(Or,a).addScaledVector(Br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Es=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gl.copy(i.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ka),vl.subVectors(this.max,ka),zr.subVectors(e.a,ka),Vr.subVectors(e.b,ka),Gr.subVectors(e.c,ka),!Pd(xb,zr,Vr,Gr,vl)))return!1;Ss.subVectors(Vr,zr),ws.subVectors(Gr,Vr),Qs.subVectors(zr,Gr);let t=[0,-Ss.z,Ss.y,0,-ws.z,ws.y,0,-Qs.z,Qs.y,Ss.z,0,-Ss.x,ws.z,0,-ws.x,Qs.z,0,-Qs.x,-Ss.y,Ss.x,0,-ws.y,ws.x,0,-Qs.y,Qs.x,0];return Pd(t,zr,Vr,Gr,vl)?(bl.crossVectors(Ss,ws),t=[bl.x,bl.y,bl.z],Pd(t,zr,Vr,Gr,vl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new J,new J,new J,new J,new J,new J,new J,new J],Ci=new J,gl=new Es,zr=new J,Vr=new J,Gr=new J,Ss=new J,ws=new J,Qs=new J,ka=new J,vl=new J,bl=new J,er=new J,xb=[1,0,0,0,1,0,0,0,1];dn=new J,xl=new Qe,_b=0,yn=class extends qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_b++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zm,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?xh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ob(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lb(e,this.array)}},ja=class extends yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Za=class extends yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Mn=class extends yn{constructor(e,t,i){super(new Float32Array(e),t,i)}},yb=new Es,Oa=new J,Ld=new J,rr=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);let t=Oa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Oa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(Ld)),this.expandByPoint(Oa.copy(e.center).sub(Ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mb=0,fi=new tn,Dd=new Ri,Hr=new J,ai=new Es,Ba=new Es,zi=new J,_l=new J,yl=new J,Vn=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ib(e)?Za:ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return Dd.lookAt(e),Dd.updateMatrix(),this.applyMatrix4(Dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(_l.addVectors(this.boundingBox.min,ai.min),yl.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(_l),this.boundingBox.expandByPoint(yl)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(_l.addVectors(ai.min,Ba.min),yl.addVectors(ai.max,Ba.max),ai.expandByPoint(_l),ai.expandByPoint(yl)):(ai.expandByPoint(Ba.min),ai.expandByPoint(Ba.max))}ai.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)zi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)zi.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(e,c),zi.add(Hr)),s=Math.max(s,i.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new J,l[I]=new J;let u=new J,d=new J,h=new J,m=new Qe,p=new Qe,x=new Qe,f=new J,v=new J;function y(I,M,P){c[I]=c[M]=c[P]=1,u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,M),h.fromBufferAttribute(i,P),m.fromBufferAttribute(r,I),p.fromBufferAttribute(r,M),x.fromBufferAttribute(r,P),d.sub(u),h.sub(u),p.sub(m),x.sub(m);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(f.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(C),v.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(C),o[I].add(f),o[M].add(f),o[P].add(f),l[I].add(v),l[M].add(v),l[P].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let I=0,M=A.length;I<M;++I){let P=A[I],C=P.start,T=P.count;for(let O=C,N=Math.min(e.count,C+T);O<N;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let S=new J,w=new J,E=new J,g=new J;function _(I){E.fromBufferAttribute(s,I),g.copy(E);let M=o[I];S.copy(M),S.sub(E.multiplyScalar(E.dot(M))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),w.crossVectors(g,M);let C=w.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,C)}for(let I=0,M=i.count;I<M;++I)c[I]&&_(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,c=new J,u=new J,d=new J;if(e)for(let h=0,m=e.count;h<m;h+=3){let p=e.getX(h+0),x=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zi.fromBufferAttribute(e,t),zi.normalize(),e.setXYZ(t,zi.x,zi.y,zi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),m=0,p=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let v=0;v<u;v++)h[p++]=c[m++]}return new yn(h,u,d)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],m=e(h,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nd=new J,Sb=new J,wb=new st,$i=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Nd.subVectors(i,t).cross(Sb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Nd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wb.getNormalMatrix(e),s=this.coplanarPoint(Nd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tb=0,Cs=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=mo(),this.name="",this.type="Material",this.blending=ra,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yd,this.blendDst=jd,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vl,this.stencilZFail=Vl,this.stencilZPass=Vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},as=new J,Fd=new J,Ml=new J,Sl=new J,Ja=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Fd.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),Sl.copy(this.origin).sub(Fd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ml),o=Sl.dot(this.direction),l=-Sl.dot(Ml),c=Sl.lengthSq(),u=Math.abs(1-a*a),d,h,m,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let x=1/u;d*=x,h*=x,m=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),m=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fd).addScaledVector(Ml,h),m}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,m=e.z-a.z,p=t.x-a.x,x=t.y-a.y,f=t.z-a.z,v=i.x-a.x,y=i.y-a.y,A=i.z-a.z,S=Math.abs(l),w=Math.abs(c),E=Math.abs(u),g,_,I,M,P,C,T,O,N,q,W,K;if(S>=w&&S>=E?(I=l,C=d,N=p,K=v,l>=0?(g=c,_=u,M=h,P=m,T=x,O=f,q=y,W=A):(g=u,_=c,M=m,P=h,T=f,O=x,q=A,W=y)):w>=E?(I=c,C=h,N=x,K=y,c>=0?(g=u,_=l,M=m,P=d,T=f,O=p,q=A,W=v):(g=l,_=u,M=d,P=m,T=p,O=f,q=v,W=A)):(I=u,C=m,N=f,K=A,u>=0?(g=l,_=c,M=d,P=h,T=p,O=x,q=v,W=y):(g=c,_=l,M=h,P=d,T=x,O=p,q=y,W=v)),I===0)return null;let B=g/I,D=_/I,Z=1/I,F=M-B*C,oe=P-D*C,H=T-B*N,ne=O-D*N,he=q-B*K,De=W-D*K,fe=he*ne-De*H,Ge=F*De-oe*he,Dt=H*oe-ne*F;if(s){if(fe<0||Ge<0||Dt<0)return null}else if((fe<0||Ge<0||Dt<0)&&(fe>0||Ge>0||Dt>0))return null;let Fe=fe+Ge+Dt;if(Fe===0)return null;let Je=Z*(fe*C+Ge*N+Dt*K);return(Fe>0?Je<0:Je>0)?null:this.at(Je/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qr=class extends Cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=Zd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jf=new tn,tr=new Ja,wl=new rr,Zf=new J,Tl=new J,Al=new J,El=new J,Jf=new J,Kf=new J,Qf=new J,Cl=new Qe,$l=new Qe,Rl=new Qe,Ud=new Qt,Il=new Qt,em=new J,Pl=new J,Ln=class extends Ri{constructor(e=new Vn,t=new Qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Il.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(Ud.fromBufferAttribute(a[c],t),o?Il.addScaledVector(Ud,d):Il.addScaledVector(Ud.sub(i),d))}i.add(Il)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(r),tr.copy(e.ray).recast(e.near),!(wl.containsPoint(tr.origin)===!1&&(tr.intersectSphere(wl,Zf)===null||tr.origin.distanceToSquared(Zf)>(e.far-e.near)**2))&&(jf.copy(r).invert(),tr.copy(e.ray).applyMatrix4(jf),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let f=h[p],v=a[f.materialIndex],y=Math.max(f.start,m.start),A=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let S=y,w=A;S<w;S+=3){let E=o.getX(S),g=o.getX(S+1),_=o.getX(S+2);s=Ll(this,v,e,i,c,u,d,E,g,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let f=p,v=x;f<v;f+=3){let y=o.getX(f),A=o.getX(f+1),S=o.getX(f+2);s=Ll(this,a,e,i,c,u,d,y,A,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let f=h[p],v=a[f.materialIndex],y=Math.max(f.start,m.start),A=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let S=y,w=A;S<w;S+=3){let E=S,g=S+1,_=S+2;s=Ll(this,v,e,i,c,u,d,E,g,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=p,v=x;f<v;f+=3){let y=f,A=f+1,S=f+2;s=Ll(this,a,e,i,c,u,d,y,A,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};ea=class extends jn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Kt,u=Kt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ar=class extends yn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new rr,Eb=new Qe(.5,.5),Dl=new J,or=class{constructor(e=new $i,t=new $i,i=new $i,s=new $i,r=new $i,a=new $i){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],m=r[7],p=r[8],x=r[9],f=r[10],v=r[11],y=r[12],A=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,m-u,v-p,w-y).normalize(),s[1].setComponents(c+a,m+u,v+p,w+y).normalize(),s[2].setComponents(c+o,m+d,v+x,w+A).normalize(),s[3].setComponents(c-o,m-d,v-x,w-A).normalize(),i)s[4].setComponents(l,h,f,S).normalize(),s[5].setComponents(c-l,m-h,v-f,w-S).normalize();else if(s[4].setComponents(c-l,m-h,v-f,w-S).normalize(),t===mi)s[5].setComponents(c+l,m+h,v+f,w+S).normalize();else if(t===Ga)s[5].setComponents(l,h,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=Eb.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Dl.x=s.normal.x>0?e.max.x:e.min.x,Dl.y=s.normal.y>0?e.max.y:e.min.y,Dl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tm=new tn,ic=class n{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new or),i[s].setFromProjectionMatrix(tm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new or),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},sc=class extends Cs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nm=new tn,Vd=new Ja,Nl=new rr,Fl=new J,lr=class extends Ri{constructor(e=new Vn,t=new sc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,e.ray.intersectsSphere(Nl)===!1)return;nm.copy(s).invert(),Vd.copy(e.ray).applyMatrix4(nm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let p=h,x=m;p<x;p++){let f=c.getX(p);Fl.fromBufferAttribute(d,f),im(Fl,f,l,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let p=h,x=m;p<x;p++)Fl.fromBufferAttribute(d,p),im(Fl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ka=class extends jn{constructor(e=[],t=us,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ls=class extends jn{constructor(e,t,i=Ii,s,r,a,o=Kt,l=Kt,c,u=Wi,d=1){if(u!==Wi&&u!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qa=class extends ls{constructor(e,t=Ii,i=us,s,r,a=Kt,o=Kt,l,c=Wi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eo=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ta=class n extends Vn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,m=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mn(c,3)),this.setAttribute("normal",new Mn(u,3)),this.setAttribute("uv",new Mn(d,2));function p(x,f,v,y,A,S,w,E,g,_,I){let M=S/g,P=w/_,C=S/2,T=w/2,O=E/2,N=g+1,q=_+1,W=0,K=0,B=new J;for(let D=0;D<q;D++){let Z=D*P-T;for(let F=0;F<N;F++){let oe=F*M-C;B[x]=oe*y,B[f]=Z*A,B[v]=O,c.push(B.x,B.y,B.z),B[x]=0,B[f]=0,B[v]=E>0?1:-1,u.push(B.x,B.y,B.z),d.push(F/g),d.push(1-D/_),W+=1}}for(let D=0;D<_;D++)for(let Z=0;Z<g;Z++){let F=h+Z+N*D,oe=h+Z+N*(D+1),H=h+(Z+1)+N*(D+1),ne=h+(Z+1)+N*D;l.push(F,oe,ne),l.push(oe,H,ne),K+=6}o.addGroup(m,K,I),m+=K,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},cr=class n extends Vn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,m=[],p=[],x=[],f=[];for(let v=0;v<u;v++){let y=v*h-a;for(let A=0;A<c;A++){let S=A*d-r;p.push(S,-y,0),x.push(0,0,1),f.push(A/o),f.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<o;y++){let A=y+c*v,S=y+c*(v+1),w=y+1+c*(v+1),E=y+1+c*v;m.push(A,S,E),m.push(S,w,E)}this.setIndex(m),this.setAttribute("position",new Mn(p,3)),this.setAttribute("normal",new Mn(x,3)),this.setAttribute("uv",new Mn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};fr={clone:pr,merge:Dn},$b=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$b,this.fragmentShader=Rb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Cb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new tn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rc=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ac=class extends Cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends Cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};$s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lc=class extends $s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Od,endingEnd:Od}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bd:r=e,o=2*t-i;break;case zd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bd:a=e,l=2*i-t;break;case zd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,p=(i-t)/(s-t),x=p*p,f=x*p,v=-h*f+2*h*x-h*p,y=(1+h)*f+(-1.5-2*h)*x+(-.5+h)*p+1,A=(-1-m)*f+(1.5+m)*x+.5*p,S=m*f-m*x;for(let w=0;w!==o;++w)r[w]=v*a[u+w]+y*a[c+w]+A*a[l+w]+S*a[d+w];return r}},cc=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},uc=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dc=class extends $s{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(s-t),x=1-p;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*p;return r}let h=o*2,m=e-1;for(let p=0;p!==o;++p){let x=a[c+p],f=a[l+p],v=m*h+p*2,y=d[v],A=d[v+1],S=e*h+p*2,w=u[S],E=u[S+1],g=Pb(i,t,y,w,s);r[p]=Xm(g,x,A,E,f)}return r}};li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wr(t,this.TimeBufferType),this.values=Wr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Wr(e.times,Array),values:Wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ul(e.settings)&&(i.settings={inTangents:Wr(e.settings.inTangents,Array),outTangents:Wr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case za:t=this.InterpolantFactoryMethodDiscrete;break;case Kl:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break;case kd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return it("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Kl;case this.InterpolantFactoryMethodSmooth:return zl;case this.InterpolantFactoryMethodBezier:return kd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ul(this.settings)&&(rm(this.settings.inTangents,e),rm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ul(this.settings)&&(am(this.settings.inTangents,e),am(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&rb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,m=d+i;for(let p=0;p!==i;++p){let x=t[d+p];if(x!==t[h+p]||x!==t[m+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let m=0;m!==i;++m)t[h+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Kl;Rs=class extends li{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=za;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;hc=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};hc.prototype.ValueTypeName="color";pc=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};pc.prototype.ValueTypeName="number";fc=class extends $s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Xi.slerpFlat(r,0,a,c-o,a,c,l);return r}},to=class extends li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;Is=class extends li{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=za;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;mc=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};mc.prototype.ValueTypeName="vector";gc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let m=c[d],p=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ym=new gc,vc=class{constructor(e){this.manager=e!==void 0?e:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";kl=new J,Ol=new Xi,Vi=new J,no=class extends Ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kl,Ol,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Ol,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(kl,Ol,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Ol,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ts=new J,om=new Qe,lm=new Qe,Bn=class extends no{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ql*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(md*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ql*2*Math.atan(Math.tan(md*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,om,lm),t.subVectors(lm,om)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(md*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},na=class extends no{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},io=class extends Vn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},qr=-90,Xr=1,ia=class extends Ri{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(qr,Xr,e,t);s.layers=this.layers,this.add(s);let r=new Bn(qr,Xr,e,t);r.layers=this.layers,this.add(r);let a=new Bn(qr,Xr,e,t);a.layers=this.layers,this.add(a);let o=new Bn(qr,Xr,e,t);o.layers=this.layers,this.add(o);let l=new Bn(qr,Xr,e,t);l.layers=this.layers,this.add(l);let c=new Bn(qr,Xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},bc=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},so=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Lb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};yh="\\[\\]\\.:\\/",Db=new RegExp("["+yh+"]","g"),Mh="[^"+yh+"]",Nb="[^"+yh.replace("\\.","")+"]",Fb=/((?:WC+[\/:])*)/.source.replace("WC",Mh),Ub=/(WCOD+)?/.source.replace("WCOD",Nb),kb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),Ob=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),Bb=new RegExp("^"+Fb+Ub+kb+Ob+"$"),zb=["material","materials","bones","map"],Bl=["__proto__","constructor","prototype"],Gd=class{constructor(e,t,i){let s=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Db,"")}static parseTrackName(e){let t=Bb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bl.includes(i)||Bl.includes(t.objectIndex)||Bl.includes(s)||Bl.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Gd;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Dw=new Float32Array(1),Hd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function gg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Hb(n){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let m=0;for(let p=1;p<h.length;p++){let x=h[m],f=h[p];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++m,h[m]=f)}h.length=m+1;for(let p=0,x=h.length;p<x;p++){let f=h[p];n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}function au(n,e,t){return new bo(n,{minFilter:dr,generateMipmaps:e,type:Sn,colorSpace:sr,depthBuffer:t})}function la(n,e,t){return new on({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Gn,blending:cs,depthTest:!1,depthWrite:!1})}function jm(n){return la(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zm(n){return la(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ay(){return la("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Cy(n,e,t,i,s,r){let a=new rt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,m=new WeakMap,p=null;function x(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let g=E.mapping;(g===us||g===Ds||g===ao||g===oo)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=f(w):E=e.get(E)}return E}function f(w){let E=w.background,g=m.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(w,g));let _=w.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==_){let I=E.image;if(!(I&&(E.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Eh(n)),g.renderTarget=p.fromTexture(E,_,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function v(w){let E=!1,g=x(w);g===null?A(a,o):g&&g.isColor&&(A(g,1),E=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,E){let g=x(E);g&&g.isCubeTexture?(c===void 0&&(c=new Ln(new ta(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:pr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,I,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vg),c.material.toneMapped=yt.getTransfer(g.colorSpace)!==Gt,(u!==g||d!==g.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ln(new cr(2,2),new on({name:"BackgroundMaterial",uniforms:pr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=yt.getTransfer(g.colorSpace)!==Gt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,E){w.getRGB(iu,_h(n)),t.buffers.color.setClear(iu.r,iu.g,iu.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,E=1){a.set(w),o=E,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,A(a,o)},render:v,addToRenderList:y,dispose:S}}function $y(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(P,C,T,O,N){let q=!1,W=d(P,O,T,C);r!==W&&(r=W,c(r.object)),q=m(P,O,T,N),q&&p(P,O,T,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(P,C,T,O),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function d(P,C,T,O){let N=O.wireframe===!0,q=i[C.id];q===void 0&&(q={},i[C.id]=q);let W=P.isInstancedMesh===!0?P.id:0,K=q[W];K===void 0&&(K={},q[W]=K);let B=K[T.id];B===void 0&&(B={},K[T.id]=B);let D=B[N];return D===void 0&&(D=h(l()),B[N]=D),D}function h(P){let C=[],T=[],O=[];for(let N=0;N<t;N++)C[N]=0,T[N]=0,O[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:T,attributeDivisors:O,object:P,attributes:{},index:null}}function m(P,C,T,O){let N=r.attributes,q=C.attributes,W=0,K=T.getAttributes();for(let B in K)if(K[B].location>=0){let Z=N[B],F=q[B];if(F===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(F=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(F=P.instanceColor)),Z===void 0||Z.attribute!==F||F&&Z.data!==F.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function p(P,C,T,O){let N={},q=C.attributes,W=0,K=T.getAttributes();for(let B in K)if(K[B].location>=0){let Z=q[B];Z===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor));let F={};F.attribute=Z,Z&&Z.data&&(F.data=Z.data),N[B]=F,W++}r.attributes=N,r.attributesNum=W,r.index=O}function x(){let P=r.newAttributes;for(let C=0,T=P.length;C<T;C++)P[C]=0}function f(P){v(P,0)}function v(P,C){let T=r.newAttributes,O=r.enabledAttributes,N=r.attributeDivisors;T[P]=1,O[P]===0&&(n.enableVertexAttribArray(P),O[P]=1),N[P]!==C&&(n.vertexAttribDivisor(P,C),N[P]=C)}function y(){let P=r.newAttributes,C=r.enabledAttributes;for(let T=0,O=C.length;T<O;T++)C[T]!==P[T]&&(n.disableVertexAttribArray(T),C[T]=0)}function A(P,C,T,O,N,q,W){W===!0?n.vertexAttribIPointer(P,C,T,N,q):n.vertexAttribPointer(P,C,T,O,N,q)}function S(P,C,T,O){x();let N=O.attributes,q=T.getAttributes(),W=C.defaultAttributeValues;for(let K in q){let B=q[K];if(B.location>=0){let D=N[K];if(D===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(D=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(D=P.instanceColor)),D!==void 0){let Z=D.normalized,F=D.itemSize,oe=e.get(D);if(oe===void 0)continue;let H=oe.buffer,ne=oe.type,he=oe.bytesPerElement,De=ne===n.INT||ne===n.UNSIGNED_INT||D.gpuType===_c;if(D.isInterleavedBufferAttribute){let fe=D.data,Ge=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Dt=D.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Fe=0;Fe<B.locationSize;Fe++)v(B.location+Fe,fe.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Fe=0;Fe<B.locationSize;Fe++)f(B.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,H);for(let Fe=0;Fe<B.locationSize;Fe++)A(B.location+Fe,F/B.locationSize,ne,Z,Ge*he,(Dt+F/B.locationSize*Fe)*he,De)}else{if(D.isInstancedBufferAttribute){for(let fe=0;fe<B.locationSize;fe++)v(B.location+fe,D.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let fe=0;fe<B.locationSize;fe++)f(B.location+fe);n.bindBuffer(n.ARRAY_BUFFER,H);for(let fe=0;fe<B.locationSize;fe++)A(B.location+fe,F/B.locationSize,ne,Z,F*he,F/B.locationSize*fe*he,De)}}else if(W!==void 0){let Z=W[K];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(B.location,Z);break;case 3:n.vertexAttrib3fv(B.location,Z);break;case 4:n.vertexAttrib4fv(B.location,Z);break;default:n.vertexAttrib1fv(B.location,Z)}}}}y()}function w(){I();for(let P in i){let C=i[P];for(let T in C){let O=C[T];for(let N in O){let q=O[N];for(let W in q)u(q[W].object),delete q[W];delete O[N]}}delete i[P]}}function E(P){if(i[P.id]===void 0)return;let C=i[P.id];for(let T in C){let O=C[T];for(let N in O){let q=O[N];for(let W in q)u(q[W].object),delete q[W];delete O[N]}}delete i[P.id]}function g(P){for(let C in i){let T=i[C];for(let O in T){let N=T[O];if(N[P.id]===void 0)continue;let q=N[P.id];for(let W in q)u(q[W].object),delete q[W];delete N[P.id]}}}function _(P){for(let C in i){let T=i[C],O=P.isInstancedMesh===!0?P.id:0,N=T[O];if(N!==void 0){for(let q in N){let W=N[q];for(let K in W)u(W[K].object),delete W[K];delete N[q]}delete T[O],Object.keys(T).length===0&&delete i[C]}}}function I(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function Ry(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Iy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ui&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let _=g===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ci&&g!==Zn&&!_&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(it("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:f,maxAttributes:v,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:S,maxSamples:w,samples:E}}function Py(n){let e=this,t=null,i=0,s=!1,r=!1,a=new $i,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||i!==0||s;return s=h,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let p=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,v=n.get(d);if(!s||p===null||p.length===0||r&&!f)r?u(null):c();else{let y=r?0:i,A=y*4,S=v.clippingState||null;l.value=S,S=u(p,h,A,m);for(let w=0;w!==A;++w)S[w]=t[w];v.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,m,p){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,p!==!0||f===null){let v=m+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<v)&&(f=new Float32Array(v));for(let A=0,S=m;A!==x;++A,S+=4)a.copy(d[A]).applyMatrix4(y,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}function ky(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bg}u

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
	`)}function Oy(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xg}},`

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
	`)}function By(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dy}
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
	`)}function zy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===ao||m===oo)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new bo(p.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,p=m===ao||m===oo,x=m===us||m===Ds;if(p||x){let f=t.get(h),v=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==v)return i===null&&(i=new ou(n)),f=p?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let y=h.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new ou(n)),f=p?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,m){return m===ao?h.mapping=us:m===oo&&(h.mapping=Ds),h}function l(h){let m=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&m++;return m===p}function c(h){let m=h.target;m.removeEventListener("dispose",c);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Vy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function Gy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let f in x)e.update(x[f],n.ARRAY_BUFFER)}function d(p){let x=p.index,f=p.attributes.position,v=0;if(f===void 0)return;let y=x!==null?x.count:f.count-1,A=f.count>=65535?Za:ja,S=new A(Math.ceil(y/3)*6,1),w=S.array;if(x!==null){let g=x.array;v=x.version;for(let _=0,I=0;_<y;_+=3){let M=g[_+0],P=g[_+1],C=g[_+2];w[I++]=M,w[I++]=P,w[I++]=P,w[I++]=C,w[I++]=C,w[I++]=M}}else{v=f.version;for(let g=0,_=0;g<y;g+=3){let I=g+0,M=g+1,P=g+2;w[_++]=I,w[_++]=M,w[_++]=M,w[_++]=P,w[_++]=P,w[_++]=I}}S.version=v;let E=r.get(p);E&&e.remove(E),r.set(p,S)}function h(p){let x=r.get(p);if(x){let f=p.index;f!==null&&x.version<f.version&&d(p)}else d(p);return r.get(p)}function m(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function Hy(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,d*a,m),t.update(h,i,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,m);let x=0;for(let f=0;f<m;f++)x+=h[f];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Wy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qy(n,e,t){let i=new WeakMap,s=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let I=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;m===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let S=o.attributes.position.count*A,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*w*4*d),g=new Wa(E,S,w,d);g.type=Zn,g.needsUpdate=!0;let _=A*4;for(let M=0;M<d;M++){let P=f[M],C=v[M],T=y[M],O=S*w*4*M;for(let N=0;N<P.count;N++){let q=N*_;m===!0&&(s.fromBufferAttribute(P,N),E[O+q+0]=s.x,E[O+q+1]=s.y,E[O+q+2]=s.z,E[O+q+3]=0),p===!0&&(s.fromBufferAttribute(C,N),E[O+q+4]=s.x,E[O+q+5]=s.y,E[O+q+6]=s.z,E[O+q+7]=0),x===!0&&(s.fromBufferAttribute(T,N),E[O+q+8]=s.x,E[O+q+9]=s.y,E[O+q+10]=s.z,E[O+q+11]=T.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new Qe(S,w)},i.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let p=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Xy(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function jy(n,e,t,i,s,r){let a=new vn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Vn;u.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mn([0,2,0,0,2,0],2));let d=new rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ln(u,d),m=new na(-1,1,1,-1,0,1),p=null,x=null,f=!1,v,y=null,A=[],S=!1,w=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let _=0;_<A.length;_++){let I=A[_];I.setSize&&I.setSize(E,g)}},this.setEffects=function(E){A=E,S=A.length>0&&A[0].isRenderPass===!0;let g=a.width,_=a.height;A.length>0&&o===null&&(o=new vn(g,_,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(g,_,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(M=>M.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ls(g,_),r===!0&&(c.format=ji,c.type=hr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let M=0;M<A.length;M++){let P=A[M];P.setSize&&P.setSize(g,_),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,g){if(f||E.toneMapping===Yi&&A.length===0)return!1;if(y=g,g!==null){let _=g.width,I=g.height;(a.width!==_||a.height!==I)&&this.setSize(_,I)}return S===!1&&E.setRenderTarget(a),v=E.toneMapping,E.toneMapping=Yi,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=v,f=!0;let g=performance.now(),_=(g-w)/1e3;w=g;let I=a,M=o;for(let P=0;P<A.length;P++){let C=A[P];C.enabled!==!1&&(C.render(E,M,I,_),C.needsSwap!==!1&&(I=M,M=M===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},yt.getTransfer(p)===Gt&&(d.defines.SRGB_TRANSFER="");let P=Yy[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(y),E.render(h,m),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}function ca(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Qm[s];if(r===void 0&&(r=new Float32Array(s),Qm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function cu(n,e){let t=eg[e];t===void 0&&(t=new Int32Array(e),eg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function eM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;ig.set(i),n.uniformMatrix2fv(this.addr,!1,ig),xn(t,i)}}function tM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;ng.set(i),n.uniformMatrix3fv(this.addr,!1,ng),xn(t,i)}}function nM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;tg.set(i),n.uniformMatrix4fv(this.addr,!1,tg),xn(t,i)}}function iM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function rM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function aM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function oM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function uu(n){return n.version===0&&(n.compareFunction=gh,n.needsUpdate=!0),n}function dM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=uu(yg):r=_g,t.setTexture2D(e||r,s)}function hM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||wg,s)}function pM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=uu(Mg):r=Tg,t.setTextureCube(e||r,s)}function fM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Sg,s)}function mM(n){switch(n){case 5126:return Zy;case 35664:return Jy;case 35665:return Ky;case 35666:return Qy;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return sM;case 35668:case 35672:return rM;case 35669:case 35673:return aM;case 5125:return oM;case 36294:return lM;case 36295:return cM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return fM}}function gM(n,e){n.uniform1fv(this.addr,e)}function vM(n,e){let t=ca(e,this.size,2);n.uniform2fv(this.addr,t)}function bM(n,e){let t=ca(e,this.size,3);n.uniform3fv(this.addr,t)}function xM(n,e){let t=ca(e,this.size,4);n.uniform4fv(this.addr,t)}function _M(n,e){let t=ca(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yM(n,e){let t=ca(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function MM(n,e){let t=ca(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function SM(n,e){n.uniform1iv(this.addr,e)}function wM(n,e){n.uniform2iv(this.addr,e)}function TM(n,e){n.uniform3iv(this.addr,e)}function AM(n,e){n.uniform4iv(this.addr,e)}function EM(n,e){n.uniform1uiv(this.addr,e)}function CM(n,e){n.uniform2uiv(this.addr,e)}function $M(n,e){n.uniform3uiv(this.addr,e)}function RM(n,e){n.uniform4uiv(this.addr,e)}function IM(n,e,t){let i=this.cache,s=e.length,r=cu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=uu(yg):a=_g;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function PM(n,e,t){let i=this.cache,s=e.length,r=cu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wg,r[a])}function LM(n,e,t){let i=this.cache,s=e.length,r=cu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=uu(Mg):a=Tg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function DM(n,e,t){let i=this.cache,s=e.length,r=cu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sg,r[a])}function NM(n){switch(n){case 5126:return gM;case 35664:return vM;case 35665:return bM;case 35666:return xM;case 35674:return _M;case 35675:return yM;case 35676:return MM;case 5124:case 35670:return SM;case 35667:case 35671:return wM;case 35668:case 35672:return TM;case 35669:case 35673:return AM;case 5125:return EM;case 36294:return CM;case 36295:return $M;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return DM}}function sg(n,e){n.seq.push(e),n.map[e.id]=e}function FM(n,e,t){let i=n.name,s=i.length;for(Th.lastIndex=0;;){let r=Th.exec(i),a=Th.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sg(t,c===void 0?new Ch(o,n,e):new $h(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Rh(o),sg(t,d)),t=d}}}function rg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function OM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function BM(n){yt._getMatrix(ag,yt.workingColorSpace,n);let e=`mat3( ${ag.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Va:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function og(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+OM(n.getShaderSource(e),o)}else return r}function zM(n,e){let t=BM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function GM(n,e){let t=VM[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function HM(){yt.getLuminanceCoefficients(su);let n=su.x.toFixed(4),e=su.y.toFixed(4),t=su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function qM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function XM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function vo(n){return n!==""}function lg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ih(n){return n.replace(YM,jM)}function jM(n,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ih(t)}function ug(n){return n.replace(ZM,JM)}function JM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function QM(n){return KM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function t1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":e1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function i1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":n1[n.combine]||"ENVMAP_BLENDING_NONE"}function s1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=QM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=t1(t),d=i1(t),h=WM(t),m=qM(r),p=s.createProgram(),x,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(vo).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(vo).join(`
`),f.length>0&&(f+=`
`)):(x=[dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),f=[dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?pt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?GM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,zM("linearToOutputTexel",t.outputColorSpace),HM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),a=Ih(a),a=lg(a,t),a=cg(a,t),o=Ih(o),o=lg(o,t),o=cg(o,t),a=ug(a),o=ug(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=v+x+a,A=v+f+o,S=rg(s,s.VERTEX_SHADER,y),w=rg(s,s.FRAGMENT_SHADER,A);s.attachShader(p,S),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(M){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(S)||"",T=s.getShaderInfoLog(w)||"",O=P.trim(),N=C.trim(),q=T.trim(),W=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,w);else{let B=og(s,S,"vertex"),D=og(s,w,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+O+`
`+B+`
`+D)}else O!==""?it("WebGLProgram: Program Info Log:",O):(N===""||q==="")&&(K=!1);K&&(M.diagnostics={runnable:W,programLog:O,vertexShader:{log:N,prefix:x},fragmentShader:{log:q,prefix:f}})}s.deleteShader(S),s.deleteShader(w),g=new oa(s,p),_=XM(s,p)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,UM)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}function a1(n){return n===Ns||n===po||n===fo}function o1(n,e,t,i,s,r){let a=new qa,o=new Ph,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,_,I,M,P,C){let T=M.fog,O=P.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?M.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,W=e.get(g.envMap||N,q),K=h[g.type],B=i.precision;g.precision!==null&&(B=i.getMaxPrecision(g.precision),B!==g.precision&&it("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));let D=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Z=D!==void 0?D.length:0,F=0;O.morphAttributes.position!==void 0&&(F=1),O.morphAttributes.normal!==void 0&&(F=2),O.morphAttributes.color!==void 0&&(F=3);let oe,H,ne,he;if(K){let $e=Ji[K];oe=$e.vertexShader,H=$e.fragmentShader}else{oe=g.vertexShader,H=g.fragmentShader;let $e=o.getVertexShaderStage(g),dt=o.getFragmentShaderStage(g);o.update(g,$e,dt),ne=$e.id,he=dt.id}let De=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Ge=P.isInstancedMesh===!0,Dt=P.isBatchedMesh===!0,Fe=!!g.map,Je=!!g.matcap,ot=!!W,ut=ot&&W.isPMREMTexture===!0,hn=!!g.aoMap,Xt=!!g.lightMap,Hn=!!g.bumpMap&&g.wireframe===!1,Ft=!!g.normalMap,Nn=!!g.displacementMap,ln=!!g.emissiveMap,An=!!g.metalnessMap,En=!!g.roughnessMap,Cn=g.anisotropy>0,G=g.clearcoat>0,Fn=g.diffuseRoughness>0,Te=g.dispersion>0,He=g.retroreflectivity>0,le=g.iridescence>0,Ct=g.sheen>0,Le=g.transmission>0,je=Cn&&!!g.anisotropyMap,L=G&&!!g.clearcoatMap,$=G&&!!g.clearcoatNormalMap,X=G&&!!g.clearcoatRoughnessMap,ce=Fn&&!!g.diffuseRoughnessMap,ae=le&&!!g.iridescenceMap,be=le&&!!g.iridescenceThicknessMap,ye=Ct&&!!g.sheenColorMap,ie=Ct&&!!g.sheenRoughnessMap,se=!!g.specularMap,_e=!!g.specularColorMap,ke=!!g.specularIntensityMap,k=Le&&!!g.transmissionMap,ee=Le&&!!g.thicknessMap,ue=!!g.gradientMap,ge=!!g.alphaMap,Ae=g.alphaTest>0,Ce=!!g.alphaHash,et=!!g.extensions,de=Yi;g.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(de=n.toneMapping);let lt=ut?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,We={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:oe,fragmentShader:H,defines:g.defines,customVertexShaderID:ne,customFragmentShaderID:he,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:Dt,batchingColor:Dt&&P._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&P.instanceColor!==null,instancingMorph:Ge&&P.morphTexture!==null,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Fe,matcap:Je,envMap:ot,envMapMode:ot&&W.mapping,envMapPMREM:ut,envMapMaxLod:ut?lt.length-1:null,envMapSize:ut?lt[0].width:null,aoMap:hn,lightMap:Xt,bumpMap:Hn,normalMap:Ft,displacementMap:Nn,emissiveMap:ln,normalMapObjectSpace:Ft&&g.normalMapType===Dm,normalMapTangentSpace:Ft&&g.normalMapType===ph,packedNormalMap:Ft&&g.normalMapType===ph&&a1(g.normalMap.format),metalnessMap:An,roughnessMap:En,anisotropy:Cn,anisotropyMap:je,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:$,clearcoatRoughnessMap:X,diffuseRoughness:Fn,diffuseRoughnessMap:ce,dispersion:Te,retroreflection:He,iridescence:le,iridescenceMap:ae,iridescenceThicknessMap:be,sheen:Ct,sheenColorMap:ye,sheenRoughnessMap:ie,specularMap:se,specularColorMap:_e,specularIntensityMap:ke,transmission:Le,transmissionMap:k,thicknessMap:ee,gradientMap:ue,opaque:g.transparent===!1&&g.blending===ra&&g.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ae,alphaHash:Ce,combine:g.combine,mapUv:Fe&&m(g.map.channel),aoMapUv:hn&&m(g.aoMap.channel),lightMapUv:Xt&&m(g.lightMap.channel),bumpMapUv:Hn&&m(g.bumpMap.channel),normalMapUv:Ft&&m(g.normalMap.channel),displacementMapUv:Nn&&m(g.displacementMap.channel),emissiveMapUv:ln&&m(g.emissiveMap.channel),metalnessMapUv:An&&m(g.metalnessMap.channel),roughnessMapUv:En&&m(g.roughnessMap.channel),anisotropyMapUv:je&&m(g.anisotropyMap.channel),clearcoatMapUv:L&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:$&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:be&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:ie&&m(g.sheenRoughnessMap.channel),specularMapUv:se&&m(g.specularMap.channel),specularColorMapUv:_e&&m(g.specularColorMap.channel),specularIntensityMapUv:ke&&m(g.specularIntensityMap.channel),transmissionMapUv:k&&m(g.transmissionMap.channel),thicknessMapUv:ee&&m(g.thicknessMap.channel),alphaMapUv:ge&&m(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ft||Cn),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Fe||ge),fog:!!T,useFog:g.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&Ft===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:F,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter($e=>$e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:Fe&&g.map.isVideoTexture===!0&&yt.getTransfer(g.map.colorSpace)===Gt,decodeVideoTextureEmissive:ln&&g.emissiveMap.isVideoTexture===!0&&yt.getTransfer(g.emissiveMap.colorSpace)===Gt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===gi,flipSided:g.side===Gn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:et&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&g.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function x(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)_.push(I),_.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(f(_,g),v(_,g)),_.push(g.customProgramCacheKey),_.join()}function f(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function v(g,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let _=h[g.type],I;if(_){let M=Ji[_];I=fr.clone(M.uniforms)}else I=g.uniforms;return I}function A(g,_){let I=u.get(_);return I!==void 0?++I.usedTimes:(I=new s1(n,_,g,s),c.push(I),u.set(_,I)),I}function S(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:E}}function l1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function c1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,p,x,f,v){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:m,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:f,group:v},n[e]=y):(y.id=h.id,y.object=h,y.geometry=m,y.material=p,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=f,y.group=v),e++,y}function l(h,m,p,x,f,v,y){y.reversedDepth===!0&&(f=-f);let A=o(h,m,p,x,f,v);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(h,m,p,x,f,v){let y=o(h,m,p,x,f,v);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,m){t.length>1&&t.sort(h||c1),i.length>1&&i.sort(m||hg),s.length>1&&s.sort(m||hg)}function d(){for(let h=e,m=n.length;h<m;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function u1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new pg,n.set(i,[a])):s>=r.length?(a=new pg,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function d1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new rt};break;case"SpotLight":t={position:new J,direction:new J,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function h1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function f1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function m1(n){let e=new d1,t=h1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new tn,a=new tn;function o(c){let u=0,d=0,h=0,m=0,p=0,x=0,f=0,v=0,y=0,A=0,S=0,w=0,E=0,g=0,_=0,I=0;c.sort(f1);for(let P=0,C=c.length;P<C;P++){let T=c[P],O=T.color,N=T.intensity,q=T.distance,W=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ns?W=T.shadow.map.texture:W=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=O.r*N,d+=O.g*N,h+=O.b*N;else if(T.isSunLight){let K=e.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let B=T.shadow,D=t.get(T);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[p]=D,i.sunShadowMap[p]=W;let Z=B.getViewportCount();for(let F=0;F<Z;F++)i.sunShadowMatrix[x+F]=B.getMatrix(F),i.sunShadowCascade[x+F]=B._cascadeData[F];x+=Z,p++}i.sun[m]=K,m++}else if(T.isDirectionalLight){let K=e.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let B=T.shadow,D=t.get(T);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,i.directionalShadow[f]=D,i.directionalShadowMap[f]=W,i.directionalShadowMatrix[f]=T.shadow.matrix,w++}i.directional[f]=K,f++}else if(T.isSpotLight){let K=e.get(T);K.position.setFromMatrixPosition(T.matrixWorld),K.color.copy(O).multiplyScalar(N),K.distance=q,K.coneCos=Math.cos(T.angle),K.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),K.decay=T.decay,i.spot[y]=K;let B=T.shadow;if(T.map&&(i.spotLightMap[_]=T.map,_++,B.updateMatrices(T),T.castShadow&&I++),i.spotLightMatrix[y]=B.matrix,T.castShadow){let D=t.get(T);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,i.spotShadow[y]=D,i.spotShadowMap[y]=W,g++}y++}else if(T.isRectAreaLight){let K=e.get(T);K.color.copy(O).multiplyScalar(N),K.halfWidth.set(T.width*.5,0,0),K.halfHeight.set(0,T.height*.5,0),i.rectArea[A]=K,A++}else if(T.isPointLight){let K=e.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),K.distance=T.distance,K.decay=T.decay,T.castShadow){let B=T.shadow,D=t.get(T);D.shadowIntensity=B.intensity,D.shadowBias=B.bias,D.shadowNormalBias=B.normalBias,D.shadowRadius=B.radius,D.shadowMapSize=B.mapSize,D.shadowCameraNear=B.camera.near,D.shadowCameraFar=B.camera.far,i.pointShadow[v]=D,i.pointShadowMap[v]=W,i.pointShadowMatrix[v]=T.shadow.matrix,E++}i.point[v]=K,v++}else if(T.isHemisphereLight){let K=e.get(T);K.skyColor.copy(T.color).multiplyScalar(N),K.groundColor.copy(T.groundColor).multiplyScalar(N),i.hemi[S]=K,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let M=i.hash;(M.sunLength!==m||M.directionalLength!==f||M.pointLength!==v||M.spotLength!==y||M.rectAreaLength!==A||M.hemiLength!==S||M.numSunShadows!==p||M.numDirectionalShadows!==w||M.numPointShadows!==E||M.numSpotShadows!==g||M.numSpotMaps!==_)&&(i.sun.length=m,i.directional.length=f,i.spot.length=y,i.rectArea.length=A,i.point.length=v,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+_-I,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=I,M.sunLength=m,M.directionalLength=f,M.pointLength=v,M.spotLength=y,M.rectAreaLength=A,M.hemiLength=S,M.numSunShadows=p,M.numDirectionalShadows=w,M.numPointShadows=E,M.numSpotShadows=g,M.numSpotMaps=_,i.version=p1++)}function l(c,u){let d=0,h=0,m=0,p=0,x=0,f=0,v=u.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let S=c[y];if(S.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(v),d++}else if(S.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),h++}else if(S.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(v),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),p++}else if(S.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(v),a.identity(),r.copy(S.matrixWorld),r.premultiply(v),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let w=i.point[m];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(v),m++}else if(S.isHemisphereLight){let w=i.hemi[f];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(v),f++}}}return{setup:o,setupView:l,state:i}}function fg(n){let e=new m1(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function g1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new fg(n),e.set(s,[o])):r>=a.length?(o=new fg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function y1(n,e,t){let i=new or,s=new Qe,r=new Qe,a=new Qt,o=new ac,l=new oc,c={},u=t.maxTextureSize,d={[Ps]:Gn,[Gn]:Ps,[gi]:gi},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:v1,fragmentShader:b1}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let p=new Vn;p.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ln(p,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let v=this.type;this.render=function(E,g,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===dm&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let I=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),C=n.state;C.setBlending(cs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let T=v!==this.type;T&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(N=>N.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,N=E.length;O<N;O++){let q=E[O],W=q.shadow;if(W===void 0){it("WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let K=W.getFrameExtents();s.multiply(K),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,W.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=B,W.map===null||T===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===sa){if(q.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new vn(s.x,s.y,{format:Ns,type:Sn,minFilter:zn,magFilter:zn,generateMipmaps:!1}),W.map.texture.name=q.name+".shadowMap",W.map.depthTexture=new ls(s.x,s.y,Zn),W.map.depthTexture.name=q.name+".shadowMapDepth",W.map.depthTexture.format=Wi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Kt,W.map.depthTexture.magFilter=Kt}else q.isPointLight?(W.map=new bo(s.x),W.map.depthTexture=new Qa(s.x,Ii)):(W.map=new vn(s.x,s.y),W.map.depthTexture=new ls(s.x,s.y,Ii)),W.map.depthTexture.name=q.name+".shadowMap",W.map.depthTexture.format=Wi,this.type===ro?(W.map.depthTexture.compareFunction=B?mh:fh,W.map.depthTexture.minFilter=zn,W.map.depthTexture.magFilter=zn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Kt,W.map.depthTexture.magFilter=Kt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let D=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();q.isPointLight!==!0&&W.updateMatrices(q,_);let Z=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:_.layers;for(let F=0;F<D;F++){let oe=W.getCamera(F);if(q.isPointLight){let H=W.camera,ne=W.matrix,he=q.distance||H.far;he!==H.far&&(H.far=he,H.updateProjectionMatrix()),go.setFromMatrixPosition(q.matrixWorld),H.position.copy(go),Ah.copy(H.position),Ah.add(x1[F]),H.up.copy(_1[F]),H.lookAt(Ah),H.updateMatrixWorld(),ne.makeTranslation(-go.x,-go.y,-go.z),mg.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),W._frustum.setFromProjectionMatrix(mg,H.coordinateSystem,H.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,F),n.clear();else{F===0&&(n.setRenderTarget(W.map),n.clear());let H=W.getViewport(F);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),C.viewport(a)}i=W.getFrustum(F),S(g,_,oe,q,Z,this.type)}W.isPointLightShadow!==!0&&this.type===sa&&y(W,_),W.needsUpdate=!1}v=this.type,f.needsUpdate=!1,n.setRenderTarget(I,M,P)};function y(E,g){let _=e.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new vn(s.x,s.y,{format:Ns,type:Sn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(g,null,_,h,x,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(g,null,_,m,x,null)}function A(E,g,_,I){let M=null,P=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)M=P;else if(M=_.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let C=M.uuid,T=g.uuid,O=c[C];O===void 0&&(O={},c[C]=O);let N=O[T];N===void 0&&(N=M.clone(),O[T]=N,g.addEventListener("dispose",w)),M=N}if(M.visible=g.visible,M.wireframe=g.wireframe,I===sa?M.side=g.shadowSide!==null?g.shadowSide:g.side:M.side=g.shadowSide!==null?g.shadowSide:d[g.side],M.alphaMap=g.alphaMap,M.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,M.map=g.map,M.clipShadows=g.clipShadows,M.clippingPlanes=g.clippingPlanes,M.clipIntersection=g.clipIntersection,M.displacementMap=g.displacementMap,M.displacementScale=g.displacementScale,M.displacementBias=g.displacementBias,M.wireframeLinewidth=g.wireframeLinewidth,M.linewidth=g.linewidth,_.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=n.properties.get(M);C.light=_}return M}function S(E,g,_,I,M,P){if(E.visible===!1)return;if(E.layers.test(M)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===sa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let O=e.update(E),N=E.material;if(Array.isArray(N)){let q=O.groups;for(let W=0,K=q.length;W<K;W++){let B=q[W],D=N[B.materialIndex];if(D&&D.visible){let Z=A(E,D,I,P);E.onBeforeShadow(n,E,g,_,O,Z,B),n.renderBufferDirect(_,null,O,Z,E,B),E.onAfterShadow(n,E,g,_,O,Z,B)}}}else if(N.visible){let q=A(E,N,I,P);E.onBeforeShadow(n,E,g,_,O,q,null),n.renderBufferDirect(_,null,O,q,E,null),E.onAfterShadow(n,E,g,_,O,q,null)}}let T=E.children;for(let O=0,N=T.length;O<N;O++)S(T[O],g,_,I,M,P)}function w(E){E.target.removeEventListener("dispose",w);for(let _ in c){let I=c[_],M=E.target.uuid;M in I&&(I[M].dispose(),delete I[M])}}}function M1(n,e){function t(){let k=!1,ee=new Qt,ue=null,ge=new Qt(0,0,0,0);return{setMask:function(Ae){ue!==Ae&&!k&&(n.colorMask(Ae,Ae,Ae,Ae),ue=Ae)},setLocked:function(Ae){k=Ae},setClear:function(Ae,Ce,et,de,lt){lt===!0&&(Ae*=de,Ce*=de,et*=de),ee.set(Ae,Ce,et,de),ge.equals(ee)===!1&&(n.clearColor(Ae,Ce,et,de),ge.copy(ee))},reset:function(){k=!1,ue=null,ge.set(-1,0,0,0)}}}function i(){let k=!1,ee=!1,ue=null,ge=null,Ae=null;return{setReversed:function(Ce){if(ee!==Ce){let et=e.get("EXT_clip_control");Ce?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),ee=Ce;let de=Ae;Ae=null,this.setClear(de)}},getReversed:function(){return ee},setTest:function(Ce){Ce?fe(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(Ce){ue!==Ce&&!k&&(n.depthMask(Ce),ue=Ce)},setFunc:function(Ce){if(ee&&(Ce=Wm[Ce]),ge!==Ce){switch(Ce){case Gl:n.depthFunc(n.NEVER);break;case Hl:n.depthFunc(n.ALWAYS);break;case Wl:n.depthFunc(n.LESS);break;case jr:n.depthFunc(n.LEQUAL);break;case ql:n.depthFunc(n.EQUAL);break;case Xl:n.depthFunc(n.GEQUAL);break;case Yl:n.depthFunc(n.GREATER);break;case jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Ce}},setLocked:function(Ce){k=Ce},setClear:function(Ce){Ae!==Ce&&(Ae=Ce,ee&&(Ce=1-Ce),n.clearDepth(Ce))},reset:function(){k=!1,ue=null,ge=null,Ae=null,ee=!1}}}function s(){let k=!1,ee=null,ue=null,ge=null,Ae=null,Ce=null,et=null,de=null,lt=null;return{setTest:function(We){k||(We?fe(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(We){ee!==We&&!k&&(n.stencilMask(We),ee=We)},setFunc:function(We,$e,dt){(ue!==We||ge!==$e||Ae!==dt)&&(n.stencilFunc(We,$e,dt),ue=We,ge=$e,Ae=dt)},setOp:function(We,$e,dt){(Ce!==We||et!==$e||de!==dt)&&(n.stencilOp(We,$e,dt),Ce=We,et=$e,de=dt)},setLocked:function(We){k=We},setClear:function(We){lt!==We&&(n.clearStencil(We),lt=We)},reset:function(){k=!1,ee=null,ue=null,ge=null,Ae=null,Ce=null,et=null,de=null,lt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},m=new WeakMap,p=[],x=null,f=!1,v=null,y=null,A=null,S=null,w=null,E=null,g=null,_=new rt(0,0,0),I=0,M=!1,P=null,C=null,T=null,O=null,N=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,K=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=K>=2);let D=null,Z={},F=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),H=new Qt().fromArray(F),ne=new Qt().fromArray(oe);function he(k,ee,ue,ge){let Ae=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(k,Ce),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<ue;et++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ee+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Ce}let De={};De[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(jr),Ft(!1),Nn(Wd),fe(n.CULL_FACE),Xt(cs);function fe(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function Ge(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Dt(k,ee){return k===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ee&&h[n.READ_FRAMEBUFFER]===ee?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ee),h[n.DRAW_FRAMEBUFFER]=ee,h[n.READ_FRAMEBUFFER]=ee,!0):h[k]===ee?!1:(n.bindFramebuffer(k,ee),h[k]=ee,!0)}function Fe(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),h[k]||null}function Je(k,ee){let ue=p,ge=!1;if(k){ue=m.get(ee),ue===void 0&&(ue=[],m.set(ee,ue));let Ae=k.textures;if(ue.length!==Ae.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,et=Ae.length;Ce<et;Ce++)ue[Ce]=n.COLOR_ATTACHMENT0+Ce;ue.length=Ae.length,ge=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,ge=!0);ge&&n.drawBuffers(ue)}function ot(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let ut={[ur]:n.FUNC_ADD,[pm]:n.FUNC_SUBTRACT,[fm]:n.FUNC_REVERSE_SUBTRACT};ut[mm]=n.MIN,ut[gm]=n.MAX;let hn={[vm]:n.ZERO,[bm]:n.ONE,[xm]:n.SRC_COLOR,[Yd]:n.SRC_ALPHA,[Tm]:n.SRC_ALPHA_SATURATE,[Sm]:n.DST_COLOR,[ym]:n.DST_ALPHA,[_m]:n.ONE_MINUS_SRC_COLOR,[jd]:n.ONE_MINUS_SRC_ALPHA,[wm]:n.ONE_MINUS_DST_COLOR,[Mm]:n.ONE_MINUS_DST_ALPHA,[Am]:n.CONSTANT_COLOR,[Em]:n.ONE_MINUS_CONSTANT_COLOR,[Cm]:n.CONSTANT_ALPHA,[$m]:n.ONE_MINUS_CONSTANT_ALPHA};function Xt(k,ee,ue,ge,Ae,Ce,et,de,lt,We){if(k===cs){f===!0&&(Ge(n.BLEND),f=!1);return}if(f===!1&&(fe(n.BLEND),f=!0),k!==hm){if(k!==v||We!==M){if((y!==ur||w!==ur)&&(n.blendEquation(n.FUNC_ADD),y=ur,w=ur),We)switch(k){case ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFunc(n.ONE,n.ONE);break;case qd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",k);break}else switch(k){case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qd:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xd:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",k);break}A=null,S=null,E=null,g=null,_.set(0,0,0),I=0,v=k,M=We}return}Ae=Ae||ee,Ce=Ce||ue,et=et||ge,(ee!==y||Ae!==w)&&(n.blendEquationSeparate(ut[ee],ut[Ae]),y=ee,w=Ae),(ue!==A||ge!==S||Ce!==E||et!==g)&&(n.blendFuncSeparate(hn[ue],hn[ge],hn[Ce],hn[et]),A=ue,S=ge,E=Ce,g=et),(de.equals(_)===!1||lt!==I)&&(n.blendColor(de.r,de.g,de.b,lt),_.copy(de),I=lt),v=k,M=!1}function Hn(k,ee){k.side===gi?Ge(n.CULL_FACE):fe(n.CULL_FACE);let ue=k.side===Gn;ee&&(ue=!ue),Ft(ue),k.blending===ra&&k.transparent===!1?Xt(cs):Xt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let ge=k.stencilWrite;o.setTest(ge),ge&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),An(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(k){P!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),P=k)}function Nn(k){k!==cm?(fe(n.CULL_FACE),k!==C&&(k===Wd?n.cullFace(n.BACK):k===um?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),C=k}function ln(k){k!==T&&(W&&n.lineWidth(k),T=k)}function An(k,ee,ue){k?(fe(n.POLYGON_OFFSET_FILL),(O!==ee||N!==ue)&&(O=ee,N=ue,a.getReversed()&&(ee=-ee,ue=-ue),n.polygonOffset(ee,ue))):Ge(n.POLYGON_OFFSET_FILL)}function En(k){k?fe(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function Cn(k){k===void 0&&(k=n.TEXTURE0+q-1),D!==k&&(n.activeTexture(k),D=k)}function G(k,ee,ue){ue===void 0&&(D===null?ue=n.TEXTURE0+q-1:ue=D);let ge=Z[ue];ge===void 0&&(ge={type:void 0,texture:void 0},Z[ue]=ge),(ge.type!==k||ge.texture!==ee)&&(D!==ue&&(n.activeTexture(ue),D=ue),n.bindTexture(k,ee||De[k]),ge.type=k,ge.texture=ee)}function Fn(){let k=Z[D];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Te(){try{n.compressedTexImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function He(){try{n.compressedTexImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function le(){try{n.texSubImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function Ct(){try{n.texSubImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function Le(){try{n.compressedTexSubImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function L(){try{n.texStorage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function $(){try{n.texStorage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function X(){try{n.texImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function ce(){try{n.texImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function ae(k){return d[k]!==void 0?d[k]:n.getParameter(k)}function be(k,ee){d[k]!==ee&&(n.pixelStorei(k,ee),d[k]=ee)}function ye(k){H.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),H.copy(k))}function ie(k){ne.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ne.copy(k))}function se(k,ee){let ue=c.get(ee);ue===void 0&&(ue=new WeakMap,c.set(ee,ue));let ge=ue.get(k);ge===void 0&&(ge=n.getUniformBlockIndex(ee,k.name),n.uniformBlockBinding(ee,ge,ge),ue.set(k,ge))}function _e(k,ee,ue){let Ae=c.get(ee).get(k);l[Ae]!==ue&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,ue),l[Ae]=ue)}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},D=null,Z={},h={},l={},m=new WeakMap,p=[],x=null,f=!1,v=null,y=null,A=null,S=null,w=null,E=null,g=null,_=new rt(0,0,0),I=0,M=!1,P=null,C=null,T=null,O=null,N=null,H.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ge,bindFramebuffer:Dt,getBoundFramebuffer:Fe,drawBuffers:Je,useProgram:ot,setBlending:Xt,setMaterial:Hn,setFlipSided:Ft,setCullFace:Nn,setLineWidth:ln,setPolygonOffset:An,setScissorTest:En,activeTexture:Cn,bindTexture:G,unbindTexture:Fn,compressedTexImage2D:Te,compressedTexImage3D:He,texImage2D:X,texImage3D:ce,pixelStorei:be,getParameter:ae,updateUBOMapping:se,uniformBlockBinding:_e,texStorage2D:L,texStorage3D:$,texSubImage2D:le,texSubImage3D:Ct,compressedTexSubImage2D:Le,compressedTexSubImage3D:je,scissor:ye,viewport:ie,reset:ke}}function S1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,d=new Set,h,m=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,$){return f?new OffscreenCanvas(L,$):Ha("canvas")}function y(L,$,X){let ce=1,ae=je(L);if((ae.width>X||ae.height>X)&&(ce=X/Math.max(ae.width,ae.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let be=Math.floor(ce*ae.width),ye=Math.floor(ce*ae.height);h===void 0&&(h=v(be,ye));let ie=$?v(be,ye):h;return ie.width=be,ie.height=ye,ie.getContext("2d").drawImage(L,0,0,be,ye),it("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+be+"x"+ye+")."),ie}else return"data"in L&&it("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function A(L){return L.type===Zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(L,$,X,ce,ae,be=!1){if(L!==null){if(n[L]!==void 0)return n[L];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ye;ce&&(ye=e.get("EXT_texture_norm16"),ye||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=$;if($===n.RED&&(X===n.FLOAT&&(ie=n.R32F),X===n.HALF_FLOAT&&(ie=n.R16F),X===n.UNSIGNED_BYTE&&(ie=n.R8),X===n.UNSIGNED_SHORT&&ye&&(ie=ye.R16_EXT),X===n.SHORT&&ye&&(ie=ye.R16_SNORM_EXT)),$===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.R8UI),X===n.UNSIGNED_SHORT&&(ie=n.R16UI),X===n.UNSIGNED_INT&&(ie=n.R32UI),X===n.BYTE&&(ie=n.R8I),X===n.SHORT&&(ie=n.R16I),X===n.INT&&(ie=n.R32I)),$===n.RG&&(X===n.FLOAT&&(ie=n.RG32F),X===n.HALF_FLOAT&&(ie=n.RG16F),X===n.UNSIGNED_BYTE&&(ie=n.RG8),X===n.UNSIGNED_SHORT&&ye&&(ie=ye.RG16_EXT),X===n.SHORT&&ye&&(ie=ye.RG16_SNORM_EXT)),$===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.RG8UI),X===n.UNSIGNED_SHORT&&(ie=n.RG16UI),X===n.UNSIGNED_INT&&(ie=n.RG32UI),X===n.BYTE&&(ie=n.RG8I),X===n.SHORT&&(ie=n.RG16I),X===n.INT&&(ie=n.RG32I)),$===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),X===n.UNSIGNED_INT&&(ie=n.RGB32UI),X===n.BYTE&&(ie=n.RGB8I),X===n.SHORT&&(ie=n.RGB16I),X===n.INT&&(ie=n.RGB32I)),$===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),X===n.UNSIGNED_INT&&(ie=n.RGBA32UI),X===n.BYTE&&(ie=n.RGBA8I),X===n.SHORT&&(ie=n.RGBA16I),X===n.INT&&(ie=n.RGBA32I)),$===n.RGB&&(X===n.UNSIGNED_SHORT&&ye&&(ie=ye.RGB16_EXT),X===n.SHORT&&ye&&(ie=ye.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),$===n.RGBA){let se=be?Va:yt.getTransfer(ae);X===n.FLOAT&&(ie=n.RGBA32F),X===n.HALF_FLOAT&&(ie=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ie=se===Gt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&ye&&(ie=ye.RGBA16_EXT),X===n.SHORT&&ye&&(ie=ye.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function g(L,$){let X;return L?$===null||$===Ii||$===hr?X=n.DEPTH24_STENCIL8:$===Zn?X=n.DEPTH32F_STENCIL8:$===aa&&(X=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):$===null||$===Ii||$===hr?X=n.DEPTH_COMPONENT24:$===Zn?X=n.DEPTH_COMPONENT32F:$===aa&&(X=n.DEPTH_COMPONENT16),X}function _(L,$){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==Kt&&L.minFilter!==zn?Math.log2(Math.max($.width,$.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?$.mipmaps.length:1}function I(L){let $=new WeakRef(L);i.get(L).__ref=$,p.add($),x.register(L,$,$)}function M(L){let $=i.get(L).__ref;$!==void 0&&(p.delete($),x.unregister($))}function P(L){T(L.target)}function C(L){O(L.target)}function T(L){L.removeEventListener("dispose",P),M(L),q(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function O(L){L.removeEventListener("dispose",C),M(L),K(L)}function N(){for(let L of p){let $=L.deref();$!==void 0&&($.isRenderTarget===!0?O($):T($))}p.clear(),d.clear()}function q(L){let $=i.get(L);if($.__webglInit===void 0)return;let X=L.source,ce=m.get(X);if(ce){let ae=ce[$.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&W(L),Object.keys(ce).length===0&&m.delete(X)}i.remove(L)}function W(L){let $=i.get(L);n.deleteTexture($.__webglTexture);let X=L.source,ce=m.get(X);delete ce[$.__cacheKey],a.memory.textures--}function K(L){let $=i.get(L);$.__depthDisposeCallback&&$.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&T(X),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray($.__webglFramebuffer[ae]))for(let be=0;be<$.__webglFramebuffer[ae].length;be++)n.deleteFramebuffer($.__webglFramebuffer[ae][be]);else n.deleteFramebuffer($.__webglFramebuffer[ae]);$.__webglDepthbuffer&&n.deleteRenderbuffer($.__webglDepthbuffer[ae])}else{if(Array.isArray($.__webglFramebuffer))for(let ae=0;ae<$.__webglFramebuffer.length;ae++)n.deleteFramebuffer($.__webglFramebuffer[ae]);else n.deleteFramebuffer($.__webglFramebuffer);if($.__webglDepthbuffer&&n.deleteRenderbuffer($.__webglDepthbuffer),$.__webglMultisampledFramebuffer&&n.deleteFramebuffer($.__webglMultisampledFramebuffer),$.__webglColorRenderbuffer)for(let ae=0;ae<$.__webglColorRenderbuffer.length;ae++)$.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer($.__webglColorRenderbuffer[ae]);$.__webglDepthRenderbuffer&&n.deleteRenderbuffer($.__webglDepthRenderbuffer)}let ce=L.textures;for(let ae=0,be=ce.length;ae<be;ae++){let ye=i.get(ce[ae]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(ce[ae])}i.remove(L)}let B=0;function D(){B=0}function Z(){return B}function F(L){B=L}function oe(){let L=B;return L>=s.maxTextures&&it("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,L}function H(L){let $=[];return $.push(L.wrapS),$.push(L.wrapT),$.push(L.wrapR||0),$.push(L.magFilter),$.push(L.minFilter),$.push(L.anisotropy),$.push(L.internalFormat),$.push(L.format),$.push(L.type),$.push(L.generateMipmaps),$.push(L.mipmapsAutoUpdate),$.push(L.premultiplyAlpha),$.push(L.flipY),$.push(L.unpackAlignment),$.push(L.colorSpace),$.join()}function ne(L,$){let X=i.get(L);if(L.isVideoTexture&&Ct(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ce=L.image;if(ce===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(X,L,$);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+$)}function he(L,$){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Xt(X,L,$);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+$)}function De(L,$){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Xt(X,L,$);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+$)}function fe(L,$){let X=i.get(L);if(L.version>0&&X.__version!==L.version){Hn(X,L,$);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+$)}let Ge={[Zl]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[Jl]:n.MIRRORED_REPEAT},Dt={[Kt]:n.NEAREST,[xc]:n.NEAREST_MIPMAP_NEAREST,[rh]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Pm]:n.LINEAR_MIPMAP_NEAREST,[dr]:n.LINEAR_MIPMAP_LINEAR},Fe={[Fm]:n.NEVER,[gh]:n.ALWAYS,[Um]:n.LESS,[fh]:n.LEQUAL,[km]:n.EQUAL,[mh]:n.GEQUAL,[Om]:n.GREATER,[Bm]:n.NOTEQUAL};function Je(L,$){let X=$.magFilter,ce=$.minFilter;if($.type===Zn&&$.format!==Wi&&$.format!==ji&&e.has("OES_texture_float_linear")===!1&&((X!==Kt||ce!==Kt&&ce!==xc)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Kt,ce=ce!==Kt&&ce!==zn&&$.mipmaps.length>0?xc:Kt),n.texParameteri(L,n.TEXTURE_WRAP_S,Ge[$.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ge[$.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ge[$.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Dt[X]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Dt[ce]),$.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Fe[$.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if($.magFilter===Kt||$.minFilter!==rh&&$.minFilter!==dr||$.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if($.anisotropy>1||i.get($).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min($.anisotropy,s.getMaxAnisotropy())),i.get($).__currentAnisotropy=$.anisotropy}}}function ot(L,$){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,$.addEventListener("dispose",P),I($));let ce=$.source,ae=m.get(ce);ae===void 0&&(ae={},m.set(ce,ae));let be=H($);if(be!==L.__cacheKey){ae[be]===void 0&&(ae[be]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ae[be].usedTimes++;let ye=ae[L.__cacheKey];ye!==void 0&&(ae[L.__cacheKey].usedTimes--,ye.usedTimes===0&&W($)),L.__cacheKey=be,L.__webglTexture=ae[be].texture}return X}function ut(L,$,X){return Math.floor(Math.floor(L/X)/$)}function hn(L,$,X,ce){let be=L.updateRanges;if(be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,X,ce,$.data);else{be.sort((ke,k)=>ke.start-k.start);let ye=0;for(let ke=1;ke<be.length;ke++){let k=be[ye],ee=be[ke],ue=k.start+k.count,ge=ut(ee.start,$.width,4),Ae=ut(k.start,$.width,4);ee.start<=ue+1&&ge===Ae&&ut(ee.start+ee.count-1,$.width,4)===ge?k.count=Math.max(k.count,ee.start+ee.count-k.start):(++ye,be[ye]=ee)}be.length=ye+1;let ie=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,$.width);for(let ke=0,k=be.length;ke<k;ke++){let ee=be[ke],ue=Math.floor(ee.start/4),ge=Math.ceil(ee.count/4),Ae=ue%$.width,Ce=Math.floor(ue/$.width),et=ge,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Ce,et,de,X,ce,$.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function Xt(L,$,X){let ce=n.TEXTURE_2D;($.isDataArrayTexture||$.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),$.isData3DTexture&&(ce=n.TEXTURE_3D);let ae=ot(L,$),be=$.source;t.bindTexture(ce,L.__webglTexture,n.TEXTURE0+X);let ye=i.get(be);if(be.version!==ye.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&$.image instanceof ImageBitmap)===!1){let de=yt.getPrimaries(yt.workingColorSpace),lt=$.colorSpace===ds?null:yt.getPrimaries($.colorSpace),We=$.colorSpace===ds||de===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,$.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,$.unpackAlignment);let se=y($.image,!1,s.maxTextureSize);se=Le($,se);let _e=r.convert($.format,$.colorSpace),ke=r.convert($.type),k=E($.internalFormat,_e,ke,$.normalized,$.colorSpace,$.isVideoTexture);Je(ce,$);let ee,ue=$.mipmaps,ge=$.isVideoTexture!==!0,Ae=ye.__version===void 0||ae===!0,Ce=be.dataReady,et=_($,se);if($.isDepthTexture)k=g($.format===ji,$.type),Ae&&(ge?t.texStorage2D(n.TEXTURE_2D,1,k,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,k,se.width,se.height,0,_e,ke,null));else if($.isDataTexture)if(ue.length>0){ge&&Ae&&t.texStorage2D(n.TEXTURE_2D,et,k,ue[0].width,ue[0].height);for(let de=0,lt=ue.length;de<lt;de++)ee=ue[de],ge?Ce&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ee.width,ee.height,_e,ke,ee.data):t.texImage2D(n.TEXTURE_2D,de,k,ee.width,ee.height,0,_e,ke,ee.data);$.generateMipmaps=!1}else ge?(Ae&&t.texStorage2D(n.TEXTURE_2D,et,k,se.width,se.height),Ce&&hn($,se,_e,ke)):t.texImage2D(n.TEXTURE_2D,0,k,se.width,se.height,0,_e,ke,se.data);else if($.isCompressedTexture)if($.isCompressedArrayTexture){ge&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,k,ue[0].width,ue[0].height,se.depth);for(let de=0,lt=ue.length;de<lt;de++)if(ee=ue[de],$.format!==ui)if(_e!==null)if(ge){if(Ce)if($.layerUpdates.size>0){let We=Sh(ee.width,ee.height,$.format,$.type);for(let $e of $.layerUpdates){let dt=ee.data.subarray($e*We/ee.data.BYTES_PER_ELEMENT,($e+1)*We/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,$e,ee.width,ee.height,1,_e,dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,se.depth,_e,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,k,ee.width,ee.height,se.depth,0,ee.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,se.depth,_e,ke,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,k,ee.width,ee.height,se.depth,0,_e,ke,ee.data);$.layerUpdates.size>0&&$.clearLayerUpdates()}else{ge&&Ae&&t.texStorage2D(n.TEXTURE_2D,et,k,ue[0].width,ue[0].height);for(let de=0,lt=ue.length;de<lt;de++)ee=ue[de],$.format!==ui?_e!==null?ge?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,ee.width,ee.height,_e,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,de,k,ee.width,ee.height,0,ee.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ce&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,ee.width,ee.height,_e,ke,ee.data):t.texImage2D(n.TEXTURE_2D,de,k,ee.width,ee.height,0,_e,ke,ee.data)}else if($.isDataArrayTexture)if(ge){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,k,se.width,se.height,se.depth),Ce)if($.layerUpdates.size>0){let de=Sh(se.width,se.height,$.format,$.type);for(let lt of $.layerUpdates){let We=se.data.subarray(lt*de/se.data.BYTES_PER_ELEMENT,(lt+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,se.width,se.height,1,_e,ke,We)}$.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,_e,ke,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,se.width,se.height,se.depth,0,_e,ke,se.data);else if($.isData3DTexture)ge?(Ae&&t.texStorage3D(n.TEXTURE_3D,et,k,se.width,se.height,se.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,_e,ke,se.data)):t.texImage3D(n.TEXTURE_3D,0,k,se.width,se.height,se.depth,0,_e,ke,se.data);else if($.isFramebufferTexture){if(Ae)if(ge)t.texStorage2D(n.TEXTURE_2D,et,k,se.width,se.height);else{let de=se.width,lt=se.height;for(let We=0;We<et;We++)t.texImage2D(n.TEXTURE_2D,We,k,de,lt,0,_e,ke,null),de>>=1,lt>>=1}}else if($.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let de=n.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==de){de.appendChild(se),d.add($),de.onpaint=dt=>{let un=dt.changedElements;for(let xi of d)un.includes(xi.image)&&(xi.needsUpdate=!0)},de.requestPaint();return}let lt;try{lt=de.getElementImageDefaultSize(se)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;de.requestPaint();return}let We=Math.ceil(lt.width),$e=Math.ceil(lt.height);if(We===0||$e===0)return;(Ae||L.__width!==We||L.__height!==$e)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,We,$e,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=We,L.__height=$e),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,se,{width:We,height:$e}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ge&&Ae){let de=je(ue[0]);t.texStorage2D(n.TEXTURE_2D,et,k,de.width,de.height)}for(let de=0,lt=ue.length;de<lt;de++)ee=ue[de],ge?Ce&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,_e,ke,ee):t.texImage2D(n.TEXTURE_2D,de,k,_e,ke,ee);$.generateMipmaps=!1}else if(ge){if(Ae){let de=je(se);t.texStorage2D(n.TEXTURE_2D,et,k,de.width,de.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,ke,se)}else t.texImage2D(n.TEXTURE_2D,0,k,_e,ke,se);A($)&&$.mipmapsAutoUpdate===!0&&S(ce),ye.__version=be.version,$.onUpdate&&$.onUpdate($)}L.__version=$.version}function Hn(L,$,X){if($.image.length!==6)return;let ce=ot(L,$),ae=$.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);let be=i.get(ae);if(ae.version!==be.__version||ce===!0){t.activeTexture(n.TEXTURE0+X);let ye=yt.getPrimaries(yt.workingColorSpace),ie=$.colorSpace===ds?null:yt.getPrimaries($.colorSpace),se=$.colorSpace===ds||ye===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,$.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,$.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let _e=$.isCompressedTexture||$.image[0].isCompressedTexture,ke=$.image[0]&&$.image[0].isDataTexture,k=[];for(let $e=0;$e<6;$e++)!_e&&!ke?k[$e]=y($.image[$e],!0,s.maxCubemapSize):k[$e]=ke?$.image[$e].image:$.image[$e],k[$e]=Le($,k[$e]);let ee=k[0],ue=r.convert($.format,$.colorSpace),ge=r.convert($.type),Ae=E($.internalFormat,ue,ge,$.normalized,$.colorSpace),Ce=$.isVideoTexture!==!0,et=be.__version===void 0||ce===!0,de=ae.dataReady,lt=_($,ee);Je(n.TEXTURE_CUBE_MAP,$);let We;if($.isDepthTexture){if(Ae=g($.format===ji,$.type),et)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let $e=0;$e<6;$e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,Ae,ee.width,ee.height,0,ue,ge,null)}else if(_e){Ce&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Ae,ee.width,ee.height);for(let $e=0;$e<6;$e++){We=k[$e].mipmaps;for(let dt=0;dt<We.length;dt++){let un=We[dt];$.format!==ui?ue!==null?Ce?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,dt,0,0,un.width,un.height,ue,un.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,dt,Ae,un.width,un.height,0,un.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,dt,0,0,un.width,un.height,ue,ge,un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,dt,Ae,un.width,un.height,0,ue,ge,un.data)}}}else{if(We=$.mipmaps,Ce&&et){We.length>0&&lt++;let $e=je(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Ae,$e.width,$e.height)}for(let $e=0;$e<6;$e++)if(ke){Ce?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,k[$e].width,k[$e].height,ue,ge,k[$e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,Ae,k[$e].width,k[$e].height,0,ue,ge,k[$e].data);for(let dt=0;dt<We.length;dt++){let xi=We[dt].image[$e].image;Ce?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,dt+1,0,0,xi.width,xi.height,ue,ge,xi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,dt+1,Ae,xi.width,xi.height,0,ue,ge,xi.data)}}else{Ce?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,ue,ge,k[$e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,Ae,ue,ge,k[$e]);for(let dt=0;dt<We.length;dt++){let un=We[dt];Ce?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,dt+1,0,0,ue,ge,un.image[$e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,dt+1,Ae,ue,ge,un.image[$e])}}}A($)&&$.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),be.__version=ae.version,$.onUpdate&&$.onUpdate($)}L.__version=$.version}function Ft(L,$,X,ce,ae,be){let ye=r.convert(X.format,X.colorSpace),ie=r.convert(X.type),se=E(X.internalFormat,ye,ie,X.normalized,X.colorSpace),_e=i.get($),ke=i.get(X);if(ke.__renderTarget=$,!_e.__hasExternalTextures){let k=Math.max(1,$.width>>be),ee=Math.max(1,$.height>>be);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,be,se,k,ee,$.depth,0,ye,ie,null):t.texImage2D(ae,be,se,k,ee,0,ye,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),le($)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ae,ke.__webglTexture,0,He($)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ae,ke.__webglTexture,be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Nn(L,$,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),$.depthBuffer){let ce=$.depthTexture,ae=ce&&ce.isDepthTexture?ce.type:null,be=g($.stencilBuffer,ae),ye=$.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le($)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He($),be,$.width,$.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,He($),be,$.width,$.height):n.renderbufferStorage(n.RENDERBUFFER,be,$.width,$.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,L)}else{let ce=$.textures;for(let ae=0;ae<ce.length;ae++){let be=ce[ae],ye=r.convert(be.format,be.colorSpace),ie=r.convert(be.type),se=E(be.internalFormat,ye,ie,be.normalized,be.colorSpace);le($)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He($),se,$.width,$.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,He($),se,$.width,$.height):n.renderbufferStorage(n.RENDERBUFFER,se,$.width,$.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ln(L,$,X){let ce=$.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!($.depthTexture&&$.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get($.depthTexture);ae.__renderTarget=$;let be=ce?$.depthTexture.image[0]:$.depthTexture.image;(!ae.__webglTexture||be.width!==$.width||be.height!==$.height)&&(be.width=$.width,be.height=$.height,$.depthTexture.needsUpdate=!0),ce?fe($.depthTexture,0):ne($.depthTexture,0);let ye=ae.__webglTexture,ie=He($),se=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,_e=$.depthTexture.format===ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if($.depthTexture.format===Wi)le($)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,se,ye,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,_e,se,ye,0);else if($.depthTexture.format===ji)le($)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,se,ye,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,_e,se,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(L){let $=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if($.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if($.__depthDisposeCallback&&$.__depthDisposeCallback(),ce){let ae=()=>{delete $.__boundDepthTexture,delete $.__depthDisposeCallback,ce.removeEventListener("dispose",ae)};ce.addEventListener("dispose",ae),$.__depthDisposeCallback=ae}$.__boundDepthTexture=ce}if(L.depthTexture&&!$.__autoAllocateDepthBuffer)if(X)for(let ce=0;ce<6;ce++)ln($.__webglFramebuffer[ce],L,ce);else L.texture.mipmaps.length>0?ln($.__webglFramebuffer[0],L,0):ln($.__webglFramebuffer,L,0);else if(X){$.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer[ce]),$.__webglDepthbuffer[ce]===void 0)$.__webglDepthbuffer[ce]=n.createRenderbuffer(),Nn($.__webglDepthbuffer[ce],L,!1);else{let ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=$.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,be)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,$.__webglFramebuffer),$.__webglDepthbuffer===void 0)$.__webglDepthbuffer=n.createRenderbuffer(),Nn($.__webglDepthbuffer,L,!1);else{let ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=$.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function En(L,$,X){let ce=i.get(L);$!==void 0&&Ft(ce.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&An(L)}function Cn(L){let $=L.texture,X=i.get(L),ce=i.get($);L.addEventListener("dispose",C),I(L);let ae=L.textures,be=L.isWebGLCubeRenderTarget===!0,ye=ae.length>1;if(ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=$.version,a.memory.textures++),be){X.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if($.mipmaps.length>0){X.__webglFramebuffer[ie]=[];for(let se=0;se<$.mipmaps.length;se++)X.__webglFramebuffer[ie][se]=n.createFramebuffer()}else X.__webglFramebuffer[ie]=n.createFramebuffer()}else{if($.mipmaps.length>0){X.__webglFramebuffer=[];for(let ie=0;ie<$.mipmaps.length;ie++)X.__webglFramebuffer[ie]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ie=0,se=ae.length;ie<se;ie++){let _e=i.get(ae[ie]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&le(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){let se=ae[ie];X.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);let _e=r.convert(se.format,se.colorSpace),ke=r.convert(se.type),k=E(se.internalFormat,_e,ke,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),ee=He(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,k,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,X.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Nn(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(be){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Je(n.TEXTURE_CUBE_MAP,$);for(let ie=0;ie<6;ie++)if($.mipmaps.length>0)for(let se=0;se<$.mipmaps.length;se++)Ft(X.__webglFramebuffer[ie][se],L,$,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Ft(X.__webglFramebuffer[ie],L,$,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);A($)?S(n.TEXTURE_CUBE_MAP):$.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,$.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ie=0,se=ae.length;ie<se;ie++){let _e=ae[ie],ke=i.get(_e),k=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(k=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,ke.__webglTexture),Je(k,_e),Ft(X.__webglFramebuffer,L,_e,n.COLOR_ATTACHMENT0+ie,k,0),A(_e)&&S(k)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,ce.__webglTexture),Je(ie,$),$.mipmaps.length>0)for(let se=0;se<$.mipmaps.length;se++)Ft(X.__webglFramebuffer[se],L,$,n.COLOR_ATTACHMENT0,ie,se);else Ft(X.__webglFramebuffer,L,$,n.COLOR_ATTACHMENT0,ie,0);A($)?S(ie):$.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,$.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&An(L)}function G(L){let $=L.textures;for(let X=0,ce=$.length;X<ce;X++){let ae=$[X];if(A(ae)&&ae.mipmapsAutoUpdate===!0){let be=w(L),ye=i.get(ae).__webglTexture;t.bindTexture(be,ye),S(be),t.unbindTexture()}}}let Fn=[];function Te(L){if(L.samples>0){if(le(L)===!1){let $=L.textures,X=L.width,ce=L.height,ae=n.COLOR_BUFFER_BIT,be=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(L),ie=$.length>1;if(ie)for(let _e=0;_e<$.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let _e=0;_e<$.length;_e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let ke=i.get($[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,X,ce,0,0,X,ce,ae,n.NEAREST),l===!0&&(Fn.length=0,Fn.push(n.COLOR_ATTACHMENT0+_e),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Fn.push(be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let _e=0;_e<$.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let ke=i.get($[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let $=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[$])}}}function He(L){return Math.min(s.maxSamples,L.samples)}function le(L){let $=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&$.__useRenderToTexture!==!1}function Ct(L){let $=a.render.frame;u.get(L)!==$&&(u.set(L,$),L.update())}function Le(L,$){let X=L.colorSpace,ce=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==sr&&X!==ds&&(yt.getTransfer(X)===Gt?(ce!==ui||ae!==ci)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",X)),$}function je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=D,this.getTextureUnits=Z,this.setTextureUnits=F,this.setTexture2D=ne,this.setTexture2DArray=he,this.setTexture3D=De,this.setTextureCube=fe,this.rebindTextures=En,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=le,this.dispose=N}function w1(n,e){function t(i,s=ds){let r,a=yt.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ch)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ah)return n.BYTE;if(i===oh)return n.SHORT;if(i===aa)return n.UNSIGNED_SHORT;if(i===_c)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===uh)return n.ALPHA;if(i===dh)return n.RGB;if(i===ui)return n.RGBA;if(i===Wi)return n.DEPTH_COMPONENT;if(i===ji)return n.DEPTH_STENCIL;if(i===hh)return n.RED;if(i===Sc)return n.RED_INTEGER;if(i===Ns)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===lo||i===co||i===uo||i===ho)if(a===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ac||i===Ec||i===Cc||i===$c)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===po||i===Nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rc||i===Ic)return a===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lc)return r.COMPRESSED_R11_EAC;if(i===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===po)return r.COMPRESSED_RG11_EAC;if(i===Nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fc||i===Uc||i===kc||i===Oc||i===Bc||i===zc||i===Vc||i===Gc||i===Hc||i===Wc||i===qc||i===Xc||i===Yc||i===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===Jc||i===Kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zc)return a===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qc||i===eu||i===fo||i===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function C1(n,e){function t(f,v){f.matrixAutoUpdate===!0&&f.updateMatrix(),v.value.copy(f.matrix)}function i(f,v){v.color.getRGB(f.fogColor.value,_h(n)),v.isFog?(f.fogNear.value=v.near,f.fogFar.value=v.far):v.isFogExp2&&(f.fogDensity.value=v.density)}function s(f,v,y,A,S){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(f,v):v.isMeshLambertMaterial?(r(f,v),v.envMap&&(f.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(f,v),d(f,v)):v.isMeshPhongMaterial?(r(f,v),u(f,v),v.envMap&&(f.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(f,v),h(f,v),v.isMeshPhysicalMaterial&&m(f,v,S)):v.isMeshMatcapMaterial?(r(f,v),p(f,v)):v.isMeshDepthMaterial?r(f,v):v.isMeshDistanceMaterial?(r(f,v),x(f,v)):v.isMeshNormalMaterial?r(f,v):v.isLineBasicMaterial?(a(f,v),v.isLineDashedMaterial&&o(f,v)):v.isPointsMaterial?l(f,v,y,A):v.isSpriteMaterial?c(f,v):v.isShadowMaterial?(f.color.value.copy(v.color),f.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(f,v){f.opacity.value=v.opacity,v.color&&f.diffuse.value.copy(v.color),v.emissive&&f.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(f.map.value=v.map,t(v.map,f.mapTransform)),v.alphaMap&&(f.alphaMap.value=v.alphaMap,t(v.alphaMap,f.alphaMapTransform)),v.bumpMap&&(f.bumpMap.value=v.bumpMap,t(v.bumpMap,f.bumpMapTransform),f.bumpScale.value=v.bumpScale,v.side===Gn&&(f.bumpScale.value*=-1)),v.normalMap&&(f.normalMap.value=v.normalMap,t(v.normalMap,f.normalMapTransform),f.normalScale.value.copy(v.normalScale),v.side===Gn&&f.normalScale.value.negate()),v.displacementMap&&(f.displacementMap.value=v.displacementMap,t(v.displacementMap,f.displacementMapTransform),f.displacementScale.value=v.displacementScale,f.displacementBias.value=v.displacementBias),v.emissiveMap&&(f.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,f.emissiveMapTransform)),v.specularMap&&(f.specularMap.value=v.specularMap,t(v.specularMap,f.specularMapTransform)),v.alphaTest>0&&(f.alphaTest.value=v.alphaTest);let y=e.get(v),A=y.envMap,S=y.envMapRotation;A&&(f.envMap.value=A,f.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Ag),f.reflectivity.value=v.reflectivity,f.ior.value=v.ior,f.refractionRatio.value=v.refractionRatio),v.lightMap&&(f.lightMap.value=v.lightMap,f.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,f.lightMapTransform)),v.aoMap&&(f.aoMap.value=v.aoMap,f.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,f.aoMapTransform))}function a(f,v){f.diffuse.value.copy(v.color),f.opacity.value=v.opacity,v.map&&(f.map.value=v.map,t(v.map,f.mapTransform))}function o(f,v){f.dashSize.value=v.dashSize,f.totalSize.value=v.dashSize+v.gapSize,f.scale.value=v.scale}function l(f,v,y,A){f.diffuse.value.copy(v.color),f.opacity.value=v.opacity,f.size.value=v.size*y,f.scale.value=A*.5,v.map&&(f.map.value=v.map,t(v.map,f.uvTransform)),v.alphaMap&&(f.alphaMap.value=v.alphaMap,t(v.alphaMap,f.alphaMapTransform)),v.alphaTest>0&&(f.alphaTest.value=v.alphaTest)}function c(f,v){f.diffuse.value.copy(v.color),f.opacity.value=v.opacity,f.rotation.value=v.rotation,v.map&&(f.map.value=v.map,t(v.map,f.mapTransform)),v.alphaMap&&(f.alphaMap.value=v.alphaMap,t(v.alphaMap,f.alphaMapTransform)),v.alphaTest>0&&(f.alphaTest.value=v.alphaTest)}function u(f,v){f.specular.value.copy(v.specular),f.shininess.value=Math.max(v.shininess,1e-4)}function d(f,v){v.gradientMap&&(f.gradientMap.value=v.gradientMap)}function h(f,v){f.metalness.value=v.metalness,v.metalnessMap&&(f.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,f.metalnessMapTransform)),f.roughness.value=v.roughness,v.roughnessMap&&(f.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,f.roughnessMapTransform)),v.envMap&&(f.envMapIntensity.value=v.envMapIntensity)}function m(f,v,y){f.ior.value=v.ior,v.diffuseRoughness>0&&(f.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),v.sheen>0&&(f.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),f.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(f.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,f.sheenColorMapTransform)),v.sheenRoughnessMap&&(f.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,f.sheenRoughnessMapTransform))),v.clearcoat>0&&(f.clearcoat.value=v.clearcoat,f.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(f.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,f.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(f.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Gn&&f.clearcoatNormalScale.value.negate())),v.dispersion>0&&(f.dispersion.value=v.dispersion),v.retroreflectivity>0&&(f.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(f.iridescence.value=v.iridescence,f.iridescenceIOR.value=v.iridescenceIOR,f.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(f.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,f.iridescenceMapTransform)),v.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),v.transmission>0&&(f.transmission.value=v.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),v.transmissionMap&&(f.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,f.transmissionMapTransform)),f.thickness.value=v.thickness,v.thicknessMap&&(f.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=v.attenuationDistance,f.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(f.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(f.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=v.specularIntensity,f.specularColor.value.copy(v.specularColor),v.specularColorMap&&(f.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,f.specularColorMapTransform)),v.specularIntensityMap&&(f.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,v){v.matcap&&(f.matcap.value=v.matcap)}function x(f,v){let y=e.get(v).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $1(n,e,t,i){let s={},r={};function a(y,A){let S=A.program;i.uniformBlockBinding(y,S,s[y.id])}function o(y,A){let S=s[y.id];S===void 0&&(p(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",f));let w=A.program;i.updateUBOMapping(y,w);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let A=n.createBuffer(),S=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],S=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let E=0,g=S.length;E<g;E++){let _=S[E];if(Array.isArray(_))for(let I=0,M=_.length;I<M;I++)u(_[I],E,I,w);else u(_,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,A,S,w){if(h(y,A,S,w)===!0){let E=y.__offset,g=y.value;if(Array.isArray(g)){let _=0;for(let I=0;I<g.length;I++){let M=g[I],P=x(M,!0);d(M,y.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function d(y,A,S){typeof y=="number"||typeof y=="boolean"?A[S]=y:y.isMatrix3?(A[S]=y.elements[0],A[S+1]=y.elements[1],A[S+2]=y.elements[2],A[S+3]=0,A[S+4]=y.elements[3],A[S+5]=y.elements[4],A[S+6]=y.elements[5],A[S+7]=0,A[S+8]=y.elements[6],A[S+9]=y.elements[7],A[S+10]=y.elements[8],A[S+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-S),S):y.toArray(A,S)}function h(y,A,S,w){let E=y.value,g=A+"_"+S;if(Array.isArray(E)){w[g]===void 0&&(w[g]=[]);let _=w[g],I=!1;for(let M=0;M<E.length;M++)m(E[M],_,M)===!0&&(I=!0);return I}return m(E,w,g)}function m(y,A,S){if(A[S]===void 0)return typeof y=="number"||typeof y=="boolean"?A[S]=y:ArrayBuffer.isView(y)?A[S]=y.slice():A[S]=y.clone(),!0;{let w=A[S];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return A[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let A=y.uniforms,S=0,w=16;for(let g=0,_=A.length;g<_;g++){let I=Array.isArray(A[g])?A[g]:[A[g]];for(let M=0,P=I.length;M<P;M++){let C=I[M],T=Array.isArray(C.value)?C.value:[C.value],O=Array.isArray(A[g])||Array.isArray(C.value),N=S;for(let W=0,K=T.length;W<K;W++){let B=T[W],D=x(B,O),Z=S%w,F=Z%D.boundary,oe=Z+F;S+=F,oe!==0&&w-oe<D.storage&&(S+=w-oe),W===0&&(N=S),S+=D.storage}let q=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new q((S-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}let E=S%w;return E>0&&(S+=w-E),y.__size=S,y.__cache={},this}function x(y,A){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):it("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(y){let A=y.target;A.removeEventListener("dispose",f),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function v(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:v}}function I1(){return Zi===null&&(Zi=new ea(R1,16,16,Ns,Sn),Zi.name="DFG_LUT",Zi.minFilter=zn,Zi.magFilter=zn,Zi.wrapS=Gi,Zi.wrapT=Gi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var Wb,qb,Xb,Yb,jb,Zb,Jb,Kb,Qb,ex,tx,nx,ix,sx,rx,ax,ox,lx,cx,ux,dx,hx,px,fx,mx,gx,vx,bx,xx,_x,yx,Mx,Sx,wx,Tx,Ax,Ex,Cx,$x,Rx,Ix,Px,Lx,Dx,Nx,Fx,Ux,kx,Ox,Bx,zx,Vx,Gx,Hx,Wx,qx,Xx,Yx,jx,Zx,Jx,Kx,Qx,e_,t_,n_,i_,s_,r_,a_,o_,l_,c_,u_,d_,h_,p_,f_,m_,g_,v_,b_,x_,__,y_,M_,S_,w_,T_,A_,E_,C_,$_,R_,I_,P_,L_,D_,N_,F_,U_,k_,O_,B_,z_,V_,G_,H_,W_,q_,X_,Y_,j_,Z_,J_,K_,Q_,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,uy,dy,hy,py,fy,my,gy,vy,by,xy,_y,yy,My,Sy,pt,bo,ru,wy,Jm,Ty,Eh,Ie,Ji,iu,Ey,vg,Km,Ly,Dy,bg,xg,Ny,Fy,Uy,ou,Yy,_g,yg,Mg,Sg,wg,Tg,Qm,eg,tg,ng,ig,Ch,$h,Rh,Th,oa,UM,kM,ag,VM,su,YM,ZM,KM,e1,n1,r1,Ph,Lh,p1,v1,b1,x1,_1,mg,go,Ah,T1,A1,Dh,Nh,E1,Ag,R1,Zi,lu,Fs=Ue(()=>{wh();wh();Wb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qb=`#ifdef USE_ALPHAHASH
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
#endif`,Xb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jb=`#ifdef USE_AOMAP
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
#endif`,Kb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qb=`#ifdef USE_BATCHING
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
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sx=`#ifdef USE_IRIDESCENCE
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
#endif`,rx=`#ifdef USE_BUMPMAP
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_x="gl_FragColor = linearToOutputTexel( gl_FragColor );",yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ix=`#ifdef USE_GRADIENTMAP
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
}`,Px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fx=`#ifdef USE_ANISOTROPY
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
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zx=`PhysicalMaterial material;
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
#endif`,Vx=`uniform sampler2D dfgLUT;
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
}`,Gx=`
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e_=`#if defined( USE_POINTS_UV )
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
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s_=`#if defined( USE_MORPHCOLORS )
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
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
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
#endif`,o_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p_=`#ifdef USE_NORMALMAP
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
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,__=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,R_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,P_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W_=`uniform sampler2D t2D;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform float backgroundBlurriness;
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`#include <common>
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
}`,J_=`#if DEPTH_PACKING == 3200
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
}`,K_=`#define DISTANCE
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
}`,Q_=`#define DISTANCE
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`uniform float scale;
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,ry=`uniform vec3 diffuse;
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
}`,ay=`#define LAMBERT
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
}`,oy=`#define LAMBERT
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
}`,ly=`#define MATCAP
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
}`,cy=`#define MATCAP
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
}`,uy=`#define NORMAL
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
}`,dy=`#define NORMAL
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
}`,hy=`#define PHONG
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
}`,py=`#define PHONG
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
}`,fy=`#define STANDARD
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
}`,my=`#define STANDARD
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
}`,gy=`#define TOON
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
}`,vy=`#define TOON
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
}`,by=`uniform float size;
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
}`,xy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,yy=`uniform vec3 color;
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
}`,My=`uniform float rotation;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Wb,alphahash_pars_fragment:qb,alphamap_fragment:Xb,alphamap_pars_fragment:Yb,alphatest_fragment:jb,alphatest_pars_fragment:Zb,aomap_fragment:Jb,aomap_pars_fragment:Kb,batching_pars_vertex:Qb,batching_vertex:ex,begin_vertex:tx,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:sx,bumpmap_pars_fragment:rx,clipping_planes_fragment:ax,clipping_planes_pars_fragment:ox,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:ux,color_pars_fragment:dx,color_pars_vertex:hx,color_vertex:px,common:fx,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:vx,emissivemap_fragment:bx,emissivemap_pars_fragment:xx,colorspace_fragment:_x,colorspace_pars_fragment:yx,envmap_fragment:Mx,envmap_common_pars_fragment:Sx,envmap_pars_fragment:wx,envmap_pars_vertex:Tx,envmap_physical_pars_fragment:Fx,envmap_vertex:Ax,fog_vertex:Ex,fog_pars_vertex:Cx,fog_fragment:$x,fog_pars_fragment:Rx,gradientmap_pars_fragment:Ix,lightmap_pars_fragment:Px,lights_lambert_fragment:Lx,lights_lambert_pars_fragment:Dx,lights_pars_begin:Nx,lights_toon_fragment:Ux,lights_toon_pars_fragment:kx,lights_phong_fragment:Ox,lights_phong_pars_fragment:Bx,lights_physical_fragment:zx,lights_physical_pars_fragment:Vx,lights_fragment_begin:Gx,lights_fragment_maps:Hx,lights_fragment_end:Wx,lightprobes_pars_fragment:qx,logdepthbuf_fragment:Xx,logdepthbuf_pars_fragment:Yx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Zx,map_fragment:Jx,map_pars_fragment:Kx,map_particle_fragment:Qx,map_particle_pars_fragment:e_,metalnessmap_fragment:t_,metalnessmap_pars_fragment:n_,morphinstance_vertex:i_,morphcolor_vertex:s_,morphnormal_vertex:r_,morphtarget_pars_vertex:a_,morphtarget_vertex:o_,normal_fragment_begin:l_,normal_fragment_maps:c_,normal_pars_fragment:u_,normal_pars_vertex:d_,normal_vertex:h_,normalmap_pars_fragment:p_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:g_,iridescence_pars_fragment:v_,opaque_fragment:b_,packing:x_,premultiplied_alpha_fragment:__,project_vertex:y_,dithering_fragment:M_,dithering_pars_fragment:S_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:E_,shadowmap_vertex:C_,shadowmask_pars_fragment:$_,skinbase_vertex:R_,skinning_pars_vertex:I_,skinning_vertex:P_,skinnormal_vertex:L_,specularmap_fragment:D_,specularmap_pars_fragment:N_,tonemapping_fragment:F_,tonemapping_pars_fragment:U_,transmission_fragment:k_,transmission_pars_fragment:O_,uv_pars_fragment:B_,uv_pars_vertex:z_,uv_vertex:V_,worldpos_vertex:G_,background_vert:H_,background_frag:W_,backgroundCube_vert:q_,backgroundCube_frag:X_,cube_vert:Y_,cube_frag:j_,depth_vert:Z_,depth_frag:J_,distance_vert:K_,distance_frag:Q_,equirect_vert:ey,equirect_frag:ty,linedashed_vert:ny,linedashed_frag:iy,meshbasic_vert:sy,meshbasic_frag:ry,meshlambert_vert:ay,meshlambert_frag:oy,meshmatcap_vert:ly,meshmatcap_frag:cy,meshnormal_vert:uy,meshnormal_frag:dy,meshphong_vert:hy,meshphong_frag:py,meshphysical_vert:fy,meshphysical_frag:my,meshtoon_vert:gy,meshtoon_frag:vy,points_vert:by,points_frag:xy,shadow_vert:_y,shadow_frag:yy,sprite_vert:My,sprite_frag:Sy},bo=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ka(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ta(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:cs});r.uniforms.tEquirect.value=t;let a=new Ln(s,r),o=t.minFilter;return t.minFilter===dr&&(t.minFilter=zn),new ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ru=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ia(1,10,null),this._boxMesh=new Ln(new ta(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===us||e.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};wy=256,Jm=256,Ty=512,Eh=class{constructor(e){this._cubeMapGenerator=new ru(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nu(6/r),16),wy),o=Math.min(2*a,Jm),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=au(a,!1,!1),i.texture.minFilter=zn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ay());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===us||e.mapping===Ds?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nu(s),Jm),Ty);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=au(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ie={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ji={basic:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Dn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Dn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new rt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Dn([Ie.points,Ie.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Dn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Dn([Ie.common,Ie.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Dn([Ie.sprite,Ie.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Dn([Ie.common,Ie.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Dn([Ie.lights,Ie.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ji.physical={uniforms:Dn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};iu={r:0,b:0,g:0},Ey=new tn,vg=new st;vg.set(-1,0,0,0,1,0,0,0,1);Km=256,Ly=3,Dy=20,bg=256,xg=16,Ny=3,Fy=new J,Uy=new rt,ou=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ru(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Fy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Uy));let f=new ia(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Km,nu(e))}_fromTexture(e,t){e.mapping===us||e.mapping===Ds?this._setSize(e.image.length===0?Km:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=au(e,!1,!1),i=Math.log2(e)-Ly;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=au(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ky(),this._integrationMaterial=Oy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ny)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(bg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=By());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};Yy={[Jd]:"LINEAR_TONE_MAPPING",[Kd]:"REINHARD_TONE_MAPPING",[Qd]:"CINEON_TONE_MAPPING",[eh]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};_g=new jn,yg=new ls(1,1),Mg=new Qa(1),Sg=new Wa,wg=new nc,Tg=new Ka,Qm=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mM(t.type)}},$h=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=NM(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Th=/(\w+)(\])?(\[|\.)?/g;oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);FM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};UM=37297,kM=0;ag=new st;VM={[Jd]:"Linear",[Kd]:"Reinhard",[Qd]:"Cineon",[eh]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[th]:"Custom"};su=new J;YM=/^[ \t]*#include +<([\w\d./]+)>/gm;ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;KM={[ro]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};e1={[Ds]:"ENVMAP_MODE_REFRACTION"};n1={[Zd]:"ENVMAP_BLENDING_MULTIPLY",[Rm]:"ENVMAP_BLENDING_MIX",[Im]:"ENVMAP_BLENDING_ADD"};r1=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lh(e),t.set(e,i)),i}},Lh=class{constructor(e){this.id=r1++,this.code=e,this.usedTimes=0}};p1=0;v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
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
}`,x1=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],_1=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],mg=new tn,go=new J,Ah=new J;T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A1=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new on({vertexShader:T1,fragmentShader:A1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ln(new cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends qi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,m=null,p=null,x=typeof XRWebGLBinding<"u",f=new Dh,v={},y=t.getContextAttributes(),A=null,S=null,w=[],E=[],g=new Qe,_=null,I=null,M=new Bn;M.viewport=new Qt;let P=new Bn;P.viewport=new Qt;let C=[M,P],T=new bc,O=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ne=w[H];return ne===void 0&&(ne=new Kr,w[H]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(H){let ne=w[H];return ne===void 0&&(ne=new Kr,w[H]=ne),ne.getGripSpace()},this.getHand=function(H){let ne=w[H];return ne===void 0&&(ne=new Kr,w[H]=ne),ne.getHandSpace()};function q(H){let ne=E.indexOf(H.inputSource);if(ne===-1)return;let he=w[ne];he!==void 0&&(he.update(H.inputSource,H.frame,c||a),he.dispatchEvent({type:H.type,data:H.inputSource}))}function W(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",K);for(let H=0;H<w.length;H++){let ne=E[H];ne!==null&&(E[H]=null,w[H].disconnect(ne))}O=null,N=null,f.reset();for(let H in v)delete v[H];if(e.setRenderTarget(A),m=null,h=null,d=null,s=null,S=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(g.width,g.height,!1),I!==null){let H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,De=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=y.stencil?ji:Wi,De=y.stencil?hr:Ii);let Ge={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ge),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new vn(h.textureWidth,h.textureHeight,{format:ui,type:ci,depthTexture:new ls(h.textureWidth,h.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let he={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new vn(m.framebufferWidth,m.framebufferHeight,{format:ui,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(H){for(let ne=0;ne<H.removed.length;ne++){let he=H.removed[ne],De=E.indexOf(he);De>=0&&(E[De]=null,w[De].disconnect(he))}for(let ne=0;ne<H.added.length;ne++){let he=H.added[ne],De=E.indexOf(he);if(De===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=E.length){E.push(he),De=Ge;break}else if(E[Ge]===null){E[Ge]=he,De=Ge;break}if(De===-1)break}let fe=w[De];fe&&fe.connect(he)}}function B(H,ne){ne===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ne.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ne=H.near,he=H.far;f.texture!==null&&(f.depthNear>0&&(ne=f.depthNear),f.depthFar>0&&(he=f.depthFar)),T.near=P.near=M.near=ne,T.far=P.far=M.far=he,(O!==T.near||N!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),O=T.near,N=T.far),T.layers.mask=H.layers.mask|6,M.layers.mask=T.layers.mask&-5,P.layers.mask=T.layers.mask&-3;let De=H.parent,fe=T.cameras;B(T,De);for(let Ge=0;Ge<fe.length;Ge++)B(fe[Ge],De);T.projectionMatrix.copy(M.projectionMatrix),T.projectionMatrixInverse.copy(M.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),D(H,T,De)};function D(H,ne,he){he===null?H.matrix.copy(ne.matrixWorld):(H.matrix.copy(he.matrixWorld),H.matrix.invert(),H.matrix.multiply(ne.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ne.projectionMatrix),H.projectionMatrixInverse.copy(ne.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ql*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(T)},this.getCameraTexture=function(H){return v[H]};let Z=null;function F(H,ne){if(u=ne.getViewerPose(c||a),p=ne,u!==null){let he=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let De=!1;he.length!==T.cameras.length&&(T.cameras.length=0,De=!0);for(let Fe=0;Fe<he.length;Fe++){let Je=he[Fe],ot=null;if(m!==null)ot=m.getViewport(Je);else{let hn=d.getViewSubImage(h,Je);ot=hn.viewport,Fe===0&&(e.setRenderTargetTextures(S,hn.colorTexture,hn.depthStencilTexture),e.setRenderTarget(S))}let ut=C[Fe];ut===void 0&&(ut=new Bn,ut.layers.enable(Fe),ut.viewport=new Qt,C[Fe]=ut),ut.matrix.fromArray(Je.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Je.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ot.x,ot.y,ot.width,ot.height),Fe===0&&(T.matrix.copy(ut.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),De===!0&&T.cameras.push(ut)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Fe=d.getDepthInformation(he[0]);Fe&&Fe.isValid&&Fe.texture&&f.init(Fe,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Fe=0;Fe<he.length;Fe++){let Je=he[Fe].camera;if(Je){let ot=v[Je];ot||(ot=new eo,v[Je]=ot);let ut=d.getCameraImage(Je);ot.sourceTexture=ut}}}}for(let he=0;he<w.length;he++){let De=E[he],fe=w[he];De!==null&&fe!==void 0&&fe.update(De,ne,c||a)}Z&&Z(H,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),p=null}let oe=new gg;oe.setAnimationLoop(F),this.setAnimationLoop=function(H){Z=H},this.dispose=function(){}}},E1=new tn,Ag=new st;Ag.set(-1,0,0,0,1,0,0,0,1);R1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;lu=class{constructor(e={}){let{canvas:t=Vm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=ci}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=m,f=new Set([Tc,wc,Sc]),v=new Set([ci,Ii,aa,hr,yc,Mc]),y=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,g=[],_=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,P=!1,C=null,T=null,O=null,N=null;this._outputColorSpace=oi;let q=0,W=0,K=null,B=-1,D=null,Z=new Qt,F=new Qt,oe=null,H=new rt(0),ne=0,he=t.width,De=t.height,fe=1,Ge=null,Dt=null,Fe=new Qt(0,0,he,De),Je=new Qt(0,0,he,De),ot=!1,ut=new or,hn=new ic,Xt=!1,Hn=!1,Ft=new tn,Nn=new J,ln=new Qt,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},En=!1;function Cn(){return K===null?fe:1}let G=i;function Fn(R,V){return t.getContext(R,V)}let Te,He,le,Ct,Le,je,L,$,X,ce,ae,be,ye,ie,se,_e,ke,k,ee,ue,ge,Ae,Ce;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",$e,!1),G===null){let V="webgl2";if(G=Fn(V,R),G===null)throw Fn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(R){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),tt("WebGLRenderer: "+R.message),R}function et(){Te=new Vy(G),Te.init(),ge=new w1(G,Te),He=new Iy(G,Te,e,ge),le=new M1(G,Te),He.reversedDepthBuffer&&h&&le.buffers.depth.setReversed(!0),T=G.createFramebuffer(),O=G.createFramebuffer(),N=G.createFramebuffer(),Ct=new Wy(G),Le=new l1,je=new S1(G,Te,le,Le,He,ge,Ct),L=new zy(M),$=new Hb(G),Ae=new $y(G,$),X=new Gy(G,$,Ct,Ae),ce=new Xy(G,X,$,Ae,Ct),k=new qy(G,He,je),se=new Py(Le),ae=new o1(M,L,Te,He,Ae,se),be=new C1(M,Le),ye=new u1,ie=new g1(Te),ke=new Cy(M,L,le,ce,p,l),_e=new y1(M,ce,He),Ce=new $1(G,Ct,He,le),ee=new Ry(G,Te,Ct),ue=new Hy(G,Te,Ct),Ct.programs=ae.programs,M.capabilities=He,M.extensions=Te,M.properties=Le,M.renderLists=ye,M.shadowMap=_e,M.state=le,M.info=Ct}x!==ci&&(I=new jy(x,t.width,t.height,o,s,r));let de=new Nh(M,G);this.xr=de,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=Te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(R){R===void 0||R===fe||(fe=R,this.setSize(he,De,!1))},this.getSize=function(R){return R.set(he,De)},this.setSize=function(R,V,Q=!0){if(de.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}he=R,De=V,t.width=Math.floor(R*fe),t.height=Math.floor(V*fe),Q===!0&&(t.style.width=R+"px",t.style.height=V+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(he*fe,De*fe).floor()},this.setDrawingBufferSize=function(R,V,Q){he=R,De=V,fe=Q,t.width=Math.floor(R*Q),t.height=Math.floor(V*Q),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(x===ci){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(Fe)},this.setViewport=function(R,V,Q,Y){R.isVector4?Fe.set(R.x,R.y,R.z,R.w):Fe.set(R,V,Q,Y),le.viewport(Z.copy(Fe).multiplyScalar(Cn()).round())},this.getScissor=function(R){return R.copy(Je)},this.setScissor=function(R,V,Q,Y){R.isVector4?Je.set(R.x,R.y,R.z,R.w):Je.set(R,V,Q,Y),le.scissor(F.copy(Je).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(R){le.setScissorTest(ot=R)},this.setOpaqueSort=function(R){Ge=R},this.setTransparentSort=function(R){Dt=R},this.getClearColor=function(R){return R.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,Q=!0){let Y=0;if(R){let j=!1;if(K!==null){let Me=K.texture.format;j=f.has(Me)}if(j){let Me=K.texture.type,Oe=v.has(Me),Se=ke.getClearColor(),Pe=ke.getClearAlpha(),Ye=Se.r,nt=Se.g,St=Se.b;Oe?(y[0]=Ye,y[1]=nt,y[2]=St,y[3]=Pe,G.clearBufferuiv(G.COLOR,0,y)):(A[0]=Ye,A[1]=nt,A[2]=St,A[3]=Pe,G.clearBufferiv(G.COLOR,0,A))}else Y|=G.COLOR_BUFFER_BIT}V&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),C=R},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),I!==null&&I.dispose(),ke.dispose(),ye.dispose(),ie.dispose(),je.dispose(),Le.dispose(),L.dispose(),ce.dispose(),X.dispose(),Ae.dispose(),Ce.dispose(),ae.dispose(),de.dispose(),de.removeEventListener("sessionstart",fp),de.removeEventListener("sessionend",mp),Bs.stop()};function lt(R){R.preventDefault(),bh("WebGLRenderer: Context Lost."),P=!0}function We(){bh("WebGLRenderer: Context Restored."),P=!1;let R=Ct.autoReset,V=_e.enabled,Q=_e.autoUpdate,Y=_e.needsUpdate,j=_e.type;et(),Ct.autoReset=R,_e.enabled=V,_e.autoUpdate=Q,_e.needsUpdate=Y,_e.type=j}function $e(R){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function dt(R){let V=R.target;V.removeEventListener("dispose",dt),un(V)}function un(R){xi(R),Le.remove(R)}function xi(R){let V=Le.get(R).programs;V!==void 0&&(V.forEach(function(Q){ae.releaseProgram(Q)}),(R.isShaderMaterial||R.isNodeMaterial)&&ae.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Q,Y,j,Me){V===null&&(V=An);let Oe=j.isMesh&&j.matrixWorld.determinantAffine()<0,Se=wv(R,V,Q,Y,j);le.setMaterial(Y,Oe);let Pe=Q.index,Ye=1;if(Y.wireframe===!0){if(Pe=X.getWireframeAttribute(Q),Pe===void 0)return;Ye=2}let nt=Q.drawRange,St=Q.attributes.position,Ve=nt.start*Ye,gt=(nt.start+nt.count)*Ye;Me!==null&&(Ve=Math.max(Ve,Me.start*Ye),gt=Math.min(gt,(Me.start+Me.count)*Ye)),Pe!==null?(Ve=Math.max(Ve,0),gt=Math.min(gt,Pe.count)):St!=null&&(Ve=Math.max(Ve,0),gt=Math.min(gt,St.count));let nn=gt-Ve;if(nn<0||nn===1/0)return;Ae.setup(j,Y,Se,Q,Pe);let Yt,Ht=ee;if(Pe!==null&&(Yt=$.get(Pe),Ht=ue,Ht.setIndex(Yt)),j.isMesh)Y.wireframe===!0?(le.setLineWidth(Y.wireframeLinewidth*Cn()),Ht.setMode(G.LINES)):Ht.setMode(G.TRIANGLES);else if(j.isLine){let $n=Y.linewidth;$n===void 0&&($n=1),le.setLineWidth($n*Cn()),j.isLineSegments?Ht.setMode(G.LINES):j.isLineLoop?Ht.setMode(G.LINE_LOOP):Ht.setMode(G.LINE_STRIP)}else j.isPoints?Ht.setMode(G.POINTS):j.isSprite&&Ht.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Ht.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let $n=j._multiDrawStarts,Be=j._multiDrawCounts,Un=j._multiDrawCount,kt=Pe?$.get(Pe).bytesPerElement:1,zs=Le.get(Y).currentProgram.getUniforms();for(let Rn=0;Rn<Un;Rn++)zs.setValue(G,"_gl_DrawID",Rn),Ht.render($n[Rn]/kt,Be[Rn])}else if(j.isInstancedMesh)Ht.renderInstances(Ve,nn,j.count);else if(Q.isInstancedBufferGeometry){let $n=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Be=Math.min(Q.instanceCount,$n);Ht.renderInstances(Ve,nn,Be)}else Ht.render(Ve,nn)};function pp(R,V,Q,Y){C!==null&&R.isNodeMaterial&&C.setObject(Y,R),Xt===!0&&se.setState(R,Q,!1),R.transparent===!0&&R.side===gi&&R.forceSinglePass===!1?(R.side=Gn,R.needsUpdate=!0,Sa(R,V,Y),R.side=Ps,R.needsUpdate=!0,Sa(R,V,Y),R.side=gi):Sa(R,V,Y)}this.compile=function(R,V,Q=null){Q===null&&(Q=R),C!==null&&C.renderStart(R,V,Q),E=ie.get(Q),E.init(V),_.push(E),Q.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),R!==Q&&R.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),C!==null&&C.updateLights(E.state.lightsArray),Hn=this.localClippingEnabled,Xt=se.init(this.clippingPlanes,Hn),Xt===!0&&se.setGlobalState(this.clippingPlanes,V),C!==null&&_e.render(E.state.shadowsArray,Q,V);let Y=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Me=j.material;if(Me)if(Array.isArray(Me))for(let Oe=0;Oe<Me.length;Oe++){let Se=Me[Oe];pp(Se,Q,V,j),Y.add(Se)}else pp(Me,Q,V,j),Y.add(Me)}),E=_.pop(),C!==null&&C.renderEnd(),Y},this.compileAsync=function(R,V,Q=null){let Y=this.compile(R,V,Q);return new Promise(j=>{function Me(){if(Y.forEach(function(Oe){let Pe=Le.get(Oe).currentProgram;(Pe===void 0||Pe.isReady())&&Y.delete(Oe)}),Y.size===0){j(R);return}setTimeout(Me,10)}Te.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Hu=null;function Mv(R){Hu&&Hu(R)}function fp(){Bs.stop()}function mp(){Bs.start()}let Bs=new gg;Bs.setAnimationLoop(Mv),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(R){Hu=R,de.setAnimationLoop(R),R===null?Bs.stop():Bs.start()},de.addEventListener("sessionstart",fp),de.addEventListener("sessionend",mp),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;C!==null&&C.renderStart(R,V);let Q=de.enabled===!0&&de.isPresenting===!0,Y=I!==null&&(K===null||Q)&&I.begin(M,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(V),V=de.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,V,K),E=ie.get(R,_.length),E.init(V),E.state.textureUnits=je.getTextureUnits(),_.push(E),Ft.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?hn.setFromArrayCamera(V):ut.setFromProjectionMatrix(Ft,mi,V.reversedDepth),Hn=this.localClippingEnabled,Xt=se.init(this.clippingPlanes,Hn),w=ye.get(R,g.length),w.init(),g.push(w),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Oe=M.xr.getDepthSensingMesh();Oe!==null&&Wu(Oe,V,-1/0,M.sortObjects)}Wu(R,V,0,M.sortObjects),w.finish(),C!==null&&C.updateLights(E.state.lightsArray),M.sortObjects===!0&&w.sort(Ge,Dt),En=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,En&&ke.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),Xt===!0&&se.beginShadows();let j=E.state.shadowsArray;if(_e.render(j,R,V),Xt===!0&&se.endShadows(),(Y&&I.hasRenderPass())===!1){let Oe=w.opaque,Se=w.transmissive;if(E.setupLights(),V.isArrayCamera){let Pe=V.cameras;if(Se.length>0)for(let Ye=0,nt=Pe.length;Ye<nt;Ye++){let St=Pe[Ye];vp(Oe,Se,R,St)}En&&ke.render(R);for(let Ye=0,nt=Pe.length;Ye<nt;Ye++){let St=Pe[Ye];gp(w,R,St,St.viewport)}}else Se.length>0&&vp(Oe,Se,R,V),En&&ke.render(R),gp(w,R,V)}K!==null&&W===0&&(je.updateMultisampleRenderTarget(K),je.updateRenderTargetMipmap(K)),Y&&I.end(M),R.isScene===!0&&R.onAfterRender(M,R,V),Ae.resetDefaultState(),B=-1,D=null,_.pop(),_.length>0?(E=_[_.length-1],je.setTextureUnits(E.state.textureUnits),Xt===!0&&se.setGlobalState(M.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,C!==null&&C.renderEnd()};function Wu(R,V,Q,Y){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Oe=V.isArrayCamera?hn:ut;if(!R.frustumCulled||R.intersectsFrustum(Oe)){Y&&ln.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ft);let Se=ce.update(R),Pe=R.material;Pe.visible&&w.push(R,Se,Pe,Q,ln.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Oe=V.isArrayCamera?hn:ut;if(!R.frustumCulled||R.intersectsFrustum(Oe)){let Se=ce.update(R),Pe=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ln.copy(R.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ln.copy(Se.boundingSphere.center)),ln.applyMatrix4(R.matrixWorld).applyMatrix4(Ft)),Array.isArray(Pe)){let Ye=Se.groups;for(let nt=0,St=Ye.length;nt<St;nt++){let Ve=Ye[nt],gt=Pe[Ve.materialIndex];gt&&gt.visible&&w.push(R,Se,gt,Q,ln.z,Ve,V)}}else Pe.visible&&w.push(R,Se,Pe,Q,ln.z,null,V)}}}let Me=R.children;for(let Oe=0,Se=Me.length;Oe<Se;Oe++)Wu(Me[Oe],V,Q,Y)}function gp(R,V,Q,Y){let{opaque:j,transmissive:Me,transparent:Oe}=R;E.setupLightsView(Q),Xt===!0&&se.setGlobalState(M.clippingPlanes,Q),Y&&le.viewport(Z.copy(Y)),j.length>0&&Oo(j,V,Q),Me.length>0&&Oo(Me,V,Q),Oe.length>0&&Oo(Oe,V,Q),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function vp(R,V,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Y.id]===void 0){let Ve=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Y.id]=new vn(1,1,{generateMipmaps:!0,type:Ve?Sn:ci,minFilter:dr,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Me=E.state.transmissionRenderTarget[Y.id],Oe=Y.viewport||Z;Me.setSize(Oe.z*M.transmissionResolutionScale,Oe.w*M.transmissionResolutionScale);let Se=M.getRenderTarget(),Pe=M.getActiveCubeFace(),Ye=M.getActiveMipmapLevel();M.setRenderTarget(Me),M.getClearColor(H),ne=M.getClearAlpha(),ne<1&&M.setClearColor(16777215,.5),M.clear(),En&&ke.render(Q);let nt=M.toneMapping;M.toneMapping=Yi;let St=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),E.setupLightsView(Y),Xt===!0&&se.setGlobalState(M.clippingPlanes,Y),Oo(R,Q,Y),je.updateMultisampleRenderTarget(Me),je.updateRenderTargetMipmap(Me),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let gt=0,nn=V.length;gt<nn;gt++){let Yt=V[gt],{object:Ht,geometry:$n,material:Be,group:Un}=Yt;if(Be.side===gi&&Ht.layers.test(Y.layers)){let kt=Be.side;Be.side=Gn,Be.needsUpdate=!0,bp(Ht,Q,Y,$n,Be,Un),Be.side=kt,Be.needsUpdate=!0,Ve=!0}}Ve===!0&&(je.updateMultisampleRenderTarget(Me),je.updateRenderTargetMipmap(Me))}M.setRenderTarget(Se,Pe,Ye),M.setClearColor(H,ne),St!==void 0&&(Y.viewport=St),M.toneMapping=nt}function Oo(R,V,Q){let Y=V.isScene===!0?V.overrideMaterial:null;for(let j=0,Me=R.length;j<Me;j++){let Oe=R[j],{object:Se,geometry:Pe,group:Ye}=Oe,nt=Oe.material;nt.allowOverride===!0&&Y!==null&&(nt=Y),Se.layers.test(Q.layers)&&bp(Se,V,Q,Pe,nt,Ye)}}function bp(R,V,Q,Y,j,Me){C!==null&&j.isNodeMaterial&&C.setObject(R,j),R.onBeforeRender(M,V,Q,Y,j,Me),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(M,V,Q,Y,R,Me),j.transparent===!0&&j.side===gi&&j.forceSinglePass===!1?(j.side=Gn,j.needsUpdate=!0,M.renderBufferDirect(Q,V,Y,j,R,Me),j.side=Ps,j.needsUpdate=!0,M.renderBufferDirect(Q,V,Y,j,R,Me),j.side=gi):M.renderBufferDirect(Q,V,Y,j,R,Me),R.onAfterRender(M,V,Q,Y,j,Me)}function xp(R){let V=0;for(let Q of R)Q.texture!==null&&V++;return V}function Sa(R,V,Q){V.isScene!==!0&&(V=An);let Y=Le.get(R),j=E.state.lights,Me=E.state.shadowsArray,Oe=j.state.version,Se=ae.getParameters(R,j.state,Me,V,Q,E.state.lightProbeGridArray),Pe=ae.getProgramCacheKey(Se),Ye=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let nt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=L.get(R.envMap||Y.environment,nt),Y.envMapRotation=Y.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ye===void 0&&(R.addEventListener("dispose",dt),Ye=new Map,Y.programs=Ye,Y.programVariants=new Map);let St=Ye.get(Pe);if(St!==void 0){if(Y.currentProgram===St&&Y.lightsStateVersion===Oe)return yp(R,Se),St}else Se.uniforms=ae.getUniforms(R),C!==null&&R.isNodeMaterial&&C.build(R,Q,Se),R.onBeforeCompile(Se,M),St=ae.acquireProgram(Se,Pe),Ye.set(Pe,St),Y.uniforms=Se.uniforms;let Ve=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ve.clippingPlanes=se.uniform),yp(R,Se),Y.needsLights=Av(R),Y.lightsStateVersion=Oe,Y.needsLights&&(Ve.ambientLightColor.value=j.state.ambient,Ve.sunLights.value=j.state.sun,Ve.sunLightShadows.value=j.state.sunShadow,Ve.directionalLights.value=j.state.directional,Ve.directionalLightShadows.value=j.state.directionalShadow,Ve.spotLights.value=j.state.spot,Ve.spotLightShadows.value=j.state.spotShadow,Ve.rectAreaLights.value=j.state.rectArea,Ve.ltc_1.value=j.state.rectAreaLTC1,Ve.ltc_2.value=j.state.rectAreaLTC2,Ve.pointLights.value=j.state.point,Ve.pointLightShadows.value=j.state.pointShadow,Ve.hemisphereLights.value=j.state.hemi,Ve.sunShadowMatrix.value=j.state.sunShadowMatrix,Ve.sunShadowCascade.value=j.state.sunShadowCascade,Ve.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ve.spotLightMatrix.value=j.state.spotLightMatrix,Ve.spotLightMap.value=j.state.spotLightMap,Ve.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=xp(E.state.lightProbeGridArray),Y.currentProgram=St,Y.uniformsList=null,St}function Sv(R,V,Q,Y,j){let Me=Le.get(R),Oe=Me.currentProgram.id+","+Y+","+j,Se=Me.programVariants.get(Oe);return Se===void 0?(Se=Sa(R,V,Q),Me.programVariants.set(Oe,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=Y,Me.toneMapping=j),Se}function _p(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=oa.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function yp(R,V){let Q=Le.get(R);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function wv(R,V,Q,Y,j){V.isScene!==!0&&(V=An),je.resetTextureUnits();let Me=V.fog,Oe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,Se=K===null?M.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:yt.workingColorSpace,Pe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ye=L.get(Y.envMap||Oe,Pe),nt=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,St=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ve=!!Q.morphAttributes.position,gt=!!Q.morphAttributes.normal,nn=!!Q.morphAttributes.color,Yt=Yi;Y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Yt=M.toneMapping);let Ht=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,$n=Ht!==void 0?Ht.length:0,Be=Le.get(Y),Un=E.state.lights;if(Xt===!0&&(Hn===!0||R!==D)){let Zt=R===D&&Y.id===B;se.setState(Y,R,Zt)}let kt=!1,zs=!1;Y.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Un.state.version||j.isBatchedMesh&&Be.batching===!1||!j.isBatchedMesh&&Be.batching===!0||j.isBatchedMesh&&Be.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Be.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Be.instancing===!1||!j.isInstancedMesh&&Be.instancing===!0||j.isSkinnedMesh&&Be.skinning===!1||!j.isSkinnedMesh&&Be.skinning===!0||j.isInstancedMesh&&Be.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Be.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Be.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Be.instancingMorph===!1&&j.morphTexture!==null||Be.envMap!==Ye||Y.fog===!0&&Be.fog!==Me||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==se.numPlanes||Be.numIntersection!==se.numIntersection)||Be.vertexAlphas!==nt||Be.vertexTangents!==St||Be.morphTargets!==Ve||Be.morphNormals!==gt||Be.morphColors!==nn||Be.morphTargetsCount!==$n||Be.numLightProbeGrids!==xp(E.state.lightProbeGridArray)?kt=!0:(Be.outputColorSpace!==Se||Be.toneMapping!==Yt)&&(zs=!0):(kt=!0,Be.__version=Y.version);let Rn=Be.currentProgram;(kt===!0||zs===!0)&&(Rn=zs===!0?Sv(Y,V,j,Se,Yt):Sa(Y,V,j),C&&Y.isNodeMaterial&&C.onUpdateProgram(Y,Rn,Be));let Bo=!1,vs=!1,Vs=!1,Nt=Rn.getUniforms(),_n=Be.uniforms;if(le.useProgram(Rn.program)&&(Bo=!0,vs=!0,Vs=!0),Y.id!==B&&(B=Y.id,vs=!0),Bo||D!==R){le.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Nt.setValue(G,"projectionMatrix",R.projectionMatrix),Nt.setValue(G,"viewMatrix",R.matrixWorldInverse);let pn=Nt.map.cameraPosition;pn!==void 0&&pn.setValue(G,Nn.setFromMatrixPosition(R.matrixWorld)),He.logarithmicDepthBuffer&&Nt.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Nt.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),D!==R&&(D=R,vs=!0,Vs=!0)}if(Be.needsLights&&(Un.state.sunShadowMap.length>0&&Nt.setValue(G,"sunShadowMap",Un.state.sunShadowMap,je),Un.state.directionalShadowMap.length>0&&Nt.setValue(G,"directionalShadowMap",Un.state.directionalShadowMap,je),Un.state.spotShadowMap.length>0&&Nt.setValue(G,"spotShadowMap",Un.state.spotShadowMap,je),Un.state.pointShadowMap.length>0&&Nt.setValue(G,"pointShadowMap",Un.state.pointShadowMap,je)),j.isSkinnedMesh){Nt.setOptional(G,j,"bindMatrix"),Nt.setOptional(G,j,"bindMatrixInverse");let Zt=j.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Nt.setValue(G,"boneTexture",Zt.boneTexture,je))}j.isBatchedMesh&&(Nt.setOptional(G,j,"batchingTexture"),Nt.setValue(G,"batchingTexture",j._matricesTexture,je),Nt.setOptional(G,j,"batchingIdTexture"),Nt.setValue(G,"batchingIdTexture",j._indirectTexture,je),Nt.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&Nt.setValue(G,"batchingColorTexture",j._colorsTexture,je));let _i=Q.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&k.update(j,Q,Rn),(vs||Be.receiveShadow!==j.receiveShadow)&&(Be.receiveShadow=j.receiveShadow,Nt.setValue(G,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(_n.envMapIntensity.value=V.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=I1()),vs){if(Nt.setValue(G,"toneMappingExposure",M.toneMappingExposure),Be.needsLights&&Tv(_n,Vs),Me&&Y.fog===!0&&be.refreshFogUniforms(_n,Me),be.refreshMaterialUniforms(_n,Y,fe,De,E.state.transmissionRenderTarget[R.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Zt=S,pn=0;for(let Di of E.state.lightProbeGridArray)Di.texture!==null&&(Zt.textures[pn]=Di.texture,Zt.min[pn]=Di.boundingBox.min,Zt.max[pn]=Di.boundingBox.max,Zt.resolution[pn]=Di.resolution,Zt.intensity[pn]=Di.intensity,pn++);for(let Di in Zt)Zt[Di].length=pn;_n.probesSH.value=Zt.textures,_n.probesMin.value=Zt.min,_n.probesMax.value=Zt.max,_n.probesResolution.value=Zt.resolution,_n.probesIntensity.value=Zt.intensity}oa.upload(G,_p(Be),_n,je)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(oa.upload(G,_p(Be),_n,je),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Nt.setValue(G,"center",j.center),Nt.setValue(G,"modelViewMatrix",j.modelViewMatrix),Nt.setValue(G,"normalMatrix",j.normalMatrix),Nt.setValue(G,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let Zt=Y.uniformsGroups;for(let pn=0,Di=Zt.length;pn<Di;pn++){let Sp=Zt[pn];Ce.update(Sp,Rn),Ce.bind(Sp,Rn)}}return Rn}function Tv(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Av(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,V,Q){let Y=Le.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Le.get(R.texture).__webglTexture=V,Le.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let Q=Le.get(R);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,Q=0){K=R,q=V,W=Q;let Y=null,j=!1,Me=!1;if(R){let Se=Le.get(R);if(Se.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(G.FRAMEBUFFER,Se.__webglFramebuffer),Z.copy(R.viewport),F.copy(R.scissor),oe=R.scissorTest,le.viewport(Z),le.scissor(F),le.setScissorTest(oe),B=-1;return}else if(Se.__webglFramebuffer===void 0)je.setupRenderTarget(R);else if(Se.__hasExternalTextures)je.rebindTextures(R,Le.get(R.texture).__webglTexture,Le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let nt=R.depthTexture;if(Se.__boundDepthTexture!==nt){if(nt!==null&&Le.has(nt)&&(R.width!==nt.image.width||R.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(R)}}let Pe=R.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);let Ye=Le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?Y=Ye[V][Q]:Y=Ye[V],j=!0):R.samples>0&&je.useMultisampledRTT(R)===!1?Y=Le.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?Y=Ye[Q]:Y=Ye,Z.copy(R.viewport),F.copy(R.scissor),oe=R.scissorTest}else Z.copy(Fe).multiplyScalar(fe).round(),F.copy(Je).multiplyScalar(fe).round(),oe=ot;if(Q!==0&&(Y=T),le.bindFramebuffer(G.FRAMEBUFFER,Y)&&le.drawBuffers(R,Y),le.viewport(Z),le.scissor(F),le.setScissorTest(oe),j){let Se=Le.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Se.__webglTexture,Q)}else if(Me){let Se=V;for(let Pe=0;Pe<R.textures.length;Pe++){let Ye=Le.get(R.textures[Pe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Pe,Ye.__webglTexture,Q,Se)}}else if(R!==null&&Q!==0){let Se=Le.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Se.__webglTexture,Q)}B=-1};function Mp(R){let V=Le.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=He.textureFormatReadable(R.format),V.__typeReadable=He.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,Q,Y,j,Me,Oe,Se=0){if(!(R&&R.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Ye=le.getBoundFramebuffer(G.READ_FRAMEBUFFER);le.bindFramebuffer(G.READ_FRAMEBUFFER,Pe);try{let nt=R.textures[Se],St=nt.format,Ve=nt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se);let gt=Mp(nt);if(gt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Y&&Q>=0&&Q<=R.height-j&&G.readPixels(V,Q,Y,j,ge.convert(St),ge.convert(Ve),Me)}finally{le.bindFramebuffer(G.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(R,V,Q,Y,j,Me,Oe,Se=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(V>=0&&V<=R.width-Y&&Q>=0&&Q<=R.height-j){let Ye=le.getBoundFramebuffer(G.READ_FRAMEBUFFER);le.bindFramebuffer(G.READ_FRAMEBUFFER,Pe);let nt=R.textures[Se],St=nt.format,Ve=nt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se);let gt=Mp(nt);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,nn),G.bufferData(G.PIXEL_PACK_BUFFER,Me.byteLength,G.STREAM_READ),G.readPixels(V,Q,Y,j,ge.convert(St),ge.convert(Ve),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(G.READ_FRAMEBUFFER,Ye);let Yt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Hm(G,Yt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,nn),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Me),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(nn),G.deleteSync(Yt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,Q=0){let Y=Math.pow(2,-Q),j=Math.floor(R.image.width*Y),Me=Math.floor(R.image.height*Y),Oe=V!==null?V.x:0,Se=V!==null?V.y:0;je.setTexture2D(R,0),le.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Oe,Se,j,Me),le.unbindTexture()},this.copyTextureToTexture=function(R,V,Q=null,Y=null,j=0,Me=0){let Oe,Se,Pe,Ye,nt,St,Ve,gt,nn,Yt=R.isCompressedTexture?R.mipmaps[Me]:R.image;if(Q!==null)Oe=Q.max.x-Q.min.x,Se=Q.max.y-Q.min.y,Pe=Q.isBox3?Q.max.z-Q.min.z:1,Ye=Q.min.x,nt=Q.min.y,St=Q.isBox3?Q.min.z:0;else{let Nt=Math.pow(2,-j);Oe=Math.floor(R.width*Nt),Se=Math.floor(R.height*Nt),R.isDataArrayTexture?Pe=Yt.depth:R.isData3DTexture?Pe=Math.floor(Yt.depth*Nt):Pe=1,Ye=0,nt=0,St=0}Y!==null?(Ve=Y.x,gt=Y.y,nn=Y.z):(Ve=0,gt=0,nn=0);let Ht=ge.convert(V.format),$n=ge.convert(V.type),Be;V.isData3DTexture?(je.setTexture3D(V,0),Be=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(je.setTexture2DArray(V,0),Be=G.TEXTURE_2D_ARRAY):(je.setTexture2D(V,0),Be=G.TEXTURE_2D),le.activeTexture(G.TEXTURE0),le.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),le.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),le.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let Un=le.getParameter(G.UNPACK_ROW_LENGTH),kt=le.getParameter(G.UNPACK_IMAGE_HEIGHT),zs=le.getParameter(G.UNPACK_SKIP_PIXELS),Rn=le.getParameter(G.UNPACK_SKIP_ROWS),Bo=le.getParameter(G.UNPACK_SKIP_IMAGES);le.pixelStorei(G.UNPACK_ROW_LENGTH,Yt.width),le.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Yt.height),le.pixelStorei(G.UNPACK_SKIP_PIXELS,Ye),le.pixelStorei(G.UNPACK_SKIP_ROWS,nt),le.pixelStorei(G.UNPACK_SKIP_IMAGES,St);let vs=R.isDataArrayTexture||R.isData3DTexture,Vs=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Nt=Le.get(R),_n=Le.get(V),_i=Le.get(Nt.__renderTarget),Zt=Le.get(_n.__renderTarget);le.bindFramebuffer(G.READ_FRAMEBUFFER,_i.__webglFramebuffer),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let pn=0;pn<Pe;pn++)vs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Le.get(R).__webglTexture,j,St+pn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Le.get(V).__webglTexture,Me,nn+pn)),G.blitFramebuffer(Ye,nt,Ye+Oe,nt+Se,Ve,gt,Ve+Oe,gt+Se,G.DEPTH_BUFFER_BIT,G.NEAREST);le.bindFramebuffer(G.READ_FRAMEBUFFER,null),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||Le.has(R)){let Nt=Le.get(R),_n=Le.get(V);le.bindFramebuffer(G.READ_FRAMEBUFFER,O),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let _i=0;_i<Pe;_i++)vs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nt.__webglTexture,j,St+_i):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Nt.__webglTexture,j),Vs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_n.__webglTexture,Me,nn+_i):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_n.__webglTexture,Me),j!==0?G.blitFramebuffer(Ye,nt,Ye+Oe,nt+Se,Ve,gt,Ve+Oe,gt+Se,G.COLOR_BUFFER_BIT,G.NEAREST):Vs?G.copyTexSubImage3D(Be,Me,Ve,gt,nn+_i,Ye,nt,Oe,Se):G.copyTexSubImage2D(Be,Me,Ve,gt,Ye,nt,Oe,Se);le.bindFramebuffer(G.READ_FRAMEBUFFER,null),le.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Vs?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Be,Me,Ve,gt,nn,Oe,Se,Pe,Ht,$n,Yt.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Be,Me,Ve,gt,nn,Yt.width,Yt.height,Pe,Ht,Yt.data):G.texSubImage3D(Be,Me,Ve,gt,nn,Oe,Se,Pe,Ht,$n,Yt):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Me,Ve,gt,Oe,Se,Ht,$n,Yt.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Me,Ve,gt,Yt.width,Yt.height,Ht,Yt.data):G.texSubImage2D(G.TEXTURE_2D,Me,Ve,gt,Oe,Se,Ht,$n,Yt);le.pixelStorei(G.UNPACK_ROW_LENGTH,Un),le.pixelStorei(G.UNPACK_IMAGE_HEIGHT,kt),le.pixelStorei(G.UNPACK_SKIP_PIXELS,zs),le.pixelStorei(G.UNPACK_SKIP_ROWS,Rn),le.pixelStorei(G.UNPACK_SKIP_IMAGES,Bo),Me===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(Be),le.unbindTexture()},this.initRenderTarget=function(R){Le.get(R).__webglFramebuffer===void 0&&je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?je.setTextureCube(R,0):R.isData3DTexture?je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?je.setTexture2DArray(R,0):je.setTexture2D(R,0),le.unbindTexture()},this.resetState=function(){q=0,W=0,K=null,le.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}});var ua,Fh=Ue(()=>{ua={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Pi,L1,Uh,D1,da,xo=Ue(()=>{Fs();Pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},L1=new na(-1,1,1,-1,0,1),Uh=class extends Vn{constructor(){super(),this.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mn([0,2,0,0,2,0],2))}},D1=new Uh,da=class{constructor(e){this._mesh=new Ln(D1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,L1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var du,Eg=Ue(()=>{Fs();xo();du=class extends Pi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof on?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fr.clone(e.uniforms),this.material=new on({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new da(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var _o,hu,Cg=Ue(()=>{xo();_o=class extends Pi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},hu=class extends Pi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var pu,$g=Ue(()=>{Fs();Fh();Eg();Cg();pu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Qe);this._width=i.width,this._height=i.height,t=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new du(ua),this.copyPass.material.blending=cs,this.timer=new so}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}_o!==void 0&&(a instanceof _o?i=!0:a instanceof hu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Qe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var fu,Rg=Ue(()=>{Fs();xo();fu=class extends Pi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new rt}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}});var Ig,Pg=Ue(()=>{Fs();Ig={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new rt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var ha,Lg=Ue(()=>{Fs();xo();Fh();Pg();ha=class n extends Pi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Qe(e.x,e.y):new Qe(256,256),this.clearColor=new rt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(r,a,{type:Sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new vn(r,a,{type:Sn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new vn(r,a,{type:Sn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=Ig;this.highPassUniforms=fr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Qe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fr.clone(ua.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:ua.vertexShader,fragmentShader:ua.fragmentShader,premultipliedAlpha:!0,blending:Ls,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new rt,this._oldClearAlpha=1,this._basic=new Qr,this._fsQuad=new da(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Qe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new on({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Qe(.5,.5)},direction:{value:new Qe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new on({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ha.BlurDirectionX=new Qe(1,0);ha.BlurDirectionY=new Qe(0,1)});var Dg,kh,mu,Oh,Bh,Ng,Fg,Ug,GC,kg=Ue(()=>{Bi();Dg=`
precision highp float;
uniform highp sampler2D uRig;
uniform float uPhase, uFromPhase, uMix, uTime, uMirror, uTrail;
uniform int uMove, uFrom;
uniform vec3 uAccent;
attribute vec4 aData;   // os, u, angle, fraction du rayon
attribute vec4 aShape;  // rayon début, milieu, fin, profondeur
attribute vec2 aExtra;  // calotte, graine

vec4 rig(int move, int frame, int texel) {
  return texelFetch(uRig, ivec2(texel, move * ${ts} + frame), 0);
}

// fibre : remonte le long du membre : un trait suit le muscle en plus du mouvement.
vec3 body(int move, float phase, float fibre, out vec3 n, out float vis) {
  float f = fract(phase) * float(${ts});
  int f0 = int(floor(f)) % ${ts};
  int f1 = (f0 + 1) % ${ts};
  float k = fract(f);
  int t = int(aData.x + 0.5) * 3;
  vec4 A = mix(rig(move, f0, t), rig(move, f1, t), k);
  vec3 B = mix(rig(move, f0, t + 1).xyz, rig(move, f1, t + 1).xyz, k);
  vec3 F = mix(rig(move, f0, t + 2).xyz, rig(move, f1, t + 2).xyz, k);
  vec3 axis = B - A.xyz;
  vec3 ax = normalize(axis);
  vec3 lat = normalize(cross(ax, F));
  vec3 fwd = cross(lat, ax);
  float u = clamp(aData.y - fibre, 0.0, 1.0);
  float rad = mix(mix(aShape.x, aShape.y, u), mix(aShape.y, aShape.z, u), u);
  if (aExtra.x > 0.5) rad = aShape.y * sqrt(max(0.0, 1.0 - pow(2.0 * u - 1.0, 2.0)));
  float th = aData.z + sin(uTime * 0.7 + aExtra.y * 40.0) * 0.06 + fibre * (aExtra.y > 0.5 ? 1.6 : -1.6);
  vec3 off = (lat * cos(th) + fwd * sin(th) * aShape.w) * rad * aData.w;
  n = normalize(lat * cos(th) * aShape.w + fwd * sin(th));
  vis = A.w;
  return A.xyz + axis * u + off;
}

// Position avec fondu entre deux mouvements : les particules se dispersent puis se recomposent.
vec3 morph(float delay, float fibre, out vec3 n, out float vis, out float burst) {
  vec3 p = body(uMove, uPhase - delay, fibre, n, vis);
  burst = 0.0;
  if (uMix < 1.0) {
    vec3 n0; float v0;
    vec3 p0 = body(uFrom, uFromPhase - delay, fibre, n0, v0);
    float m = smoothstep(0.0, 1.0, clamp(uMix * 1.22 - aExtra.y * 0.22, 0.0, 1.0));
    burst = sin(m * 3.14159);
    float s = aExtra.y * 61.0;
    vec3 swirl = vec3(sin(s + m * 4.0), cos(s * 1.7 + m * 3.0) * 0.7, sin(s * 2.3 - m * 5.0));
    p = mix(p0, p, m) + swirl * burst * (0.025 + 0.16 * fract(s) * fract(s));
    n = normalize(mix(n0, n, m));
    vis = mix(v0, vis, m);
  }
  p.y *= uMirror;
  return p;
}

vec3 shade(vec3 p, vec3 n, float heat, out float alpha) {
  vec3 nn = vec3(n.x, n.y * uMirror, n.z);
  vec3 view = normalize(cameraPosition - p);
  float ndv = dot(nn, view);
  float rim = pow(1.0 - clamp(abs(ndv), 0.0, 1.0), 2.0);
  float key = max(dot(n, normalize(vec3(0.55, 0.75, 0.45))), 0.0);
  float back = max(dot(n, normalize(vec3(-0.75, 0.25, -0.6))), 0.0);
  vec3 white = vec3(0.86, 0.9, 1.0);
  vec3 c = white * (0.13 + 0.86 * key * key + rim * 0.36);
  c += uAccent * (back * 1.6 + rim * back * 1.3 + rim * 0.22);
  c = mix(c, uAccent * (0.6 + 0.75 * key) + vec3(0.3, 0.14, 0.02) * key, heat * 0.82);
  alpha = mix(0.13, 1.0, smoothstep(-0.35, 0.3, ndv));
  return c;
}
`,kh=Dg+`
uniform float uSize, uGain;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec3 n, n1; float vis, v1, burst, b1;
  vec3 p = morph(0.0, 0.0, n, vis, burst);
  vec3 q = morph(0.02, 0.0, n1, v1, b1);
  float heat = max(smoothstep(0.05, 0.17, distance(p, q)), burst * 0.45) * 0.85;
  float alpha;
  vColor = shade(p, n, heat, alpha);
  vAlpha = alpha * vis * (uMirror < 0.0 ? 0.16 * exp(p.y * 2.2) : 0.66 * uGain);
  vColor *= uGain;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.6 + aExtra.y * aExtra.y * 1.1) * (4.2 / -mv.z);
}
`,mu=`
precision highp float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.12, d);
  if (a * vAlpha < 0.004) discard;
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`,Oh=Dg+`
uniform vec2 uRes;
uniform float uWidth;
varying vec3 vColor;
varying float vAlpha;
varying float vSide;
void main() {
  float k = position.x;       // 0 = tête, 1 = queue
  float side = position.y;
  float span = uTrail * (0.45 + aExtra.y * aExtra.y * 1.4);
  vec3 n, n1; float vis, v1, burst, b1;
  float run = k * (0.16 + 0.3 * fract(aExtra.y * 7.31));
  vec3 p = morph(k * span, run, n, vis, burst);
  vec3 q = morph(k * span + 0.012, run, n1, v1, b1);
  vec3 r = morph(k * span, run + 0.03, n1, v1, b1);
  float speed = distance(p, q);
  float heat = max(smoothstep(0.02, 0.11, speed), burst * 0.45);
  float alpha;
  vColor = shade(p, n, heat, alpha);
  vAlpha = alpha * vis * pow(1.0 - k, 1.3) * (0.17 + heat * 0.4) * (uMirror < 0.0 ? 0.14 * exp(p.y * 2.2) : 1.0);
  vSide = side;
  vec4 cp = projectionMatrix * viewMatrix * vec4(p, 1.0);
  // La direction du ruban : mouvement et fibre réunis.
  vec4 cq = projectionMatrix * viewMatrix * vec4(q + (r - p), 1.0);
  vec2 d = (cp.xy / cp.w - cq.xy / cq.w) * uRes;
  d = length(d) > 0.01 ? normalize(d) : vec2(1.0, 0.0);
  vec2 perp = vec2(-d.y, d.x);
  cp.xy += perp * side * uWidth * (1.0 - k * 0.7) / uRes * cp.w;
  gl_Position = cp;
}
`,Bh=`
precision highp float;
varying vec3 vColor;
varying float vAlpha;
varying float vSide;
void main() {
  float a = vAlpha * (1.0 - vSide * vSide);
  if (a < 0.004) discard;
  gl_FragColor = vec4(vColor, a);
}
`,Ng=`
varying vec3 vPos;
void main() {
  vPos = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`,Fg=`
precision highp float;
uniform float uPhase, uScroll, uRun;
uniform vec3 uAccent;
varying vec3 vPos;
const float PI = 3.14159265;
float line(float d, float w) { float aa = fwidth(d) * 1.2; return 1.0 - smoothstep(w - aa, w + aa, abs(d)); }
void main() {
  vec2 p = vPos.xz;
  float r = length(p);
  float pool = exp(-dot(p, p) * 0.55);
  vec3 col = vec3(0.0196, 0.0196, 0.0275) + vec3(0.062, 0.064, 0.08) * pool;

  float a = fract(atan(p.x, -p.y) / (2.0 * PI) + 0.5);
  float tick = line(fract(a * 72.0) - 0.5, 0.06) * step(1.33, r) * step(r, 1.40 + 0.05 * step(fract(a * 12.0 + 0.04), 0.08));
  float passed = step(a, uPhase);
  col += mix(vec3(0.16, 0.17, 0.2), uAccent * 0.85, passed) * tick;
  col += uAccent * line(r - 1.47, 0.0035) * passed * 1.2;
  col += vec3(0.12) * line(r - 1.47, 0.0025) * (1.0 - passed);
  float hand = fract(a - uPhase + 0.5) - 0.5;
  col += uAccent * 1.6 * line(hand * r * 6.28, 0.012) * step(1.28, r) * step(r, 1.55);

  float lane = line(abs(p.y) - 0.42, 0.006) + line(abs(p.y) - 1.05, 0.006);
  float dash = step(fract((p.x + uScroll) * 0.9), 0.55);
  col += vec3(0.11, 0.115, 0.14) * lane * mix(1.0, dash, uRun) * smoothstep(6.0, 0.8, abs(p.x)) * step(r, 6.0);
  float bars = line(fract((p.x + uScroll) * 0.9) - 0.5, 0.008) * step(abs(p.y), 0.42);
  col += vec3(0.05, 0.052, 0.066) * bars * uRun * smoothstep(2.6, 0.4, abs(p.x));

  float fade = smoothstep(7.0, 1.4, r);
  gl_FragColor = vec4(mix(vec3(0.0196, 0.0196, 0.0275), col, fade), 1.0);
}
`,Ug=`
precision highp float;
uniform float uTime, uSize, uFlow;
uniform vec3 uAccent;
attribute float aSeed;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec3 p = position;
  p.x = mod(p.x - uFlow * (0.4 + aSeed) + 3.5, 7.0) - 3.5;
  p.y = mod(p.y + uTime * (0.012 + aSeed * 0.02) + sin(uTime * 0.3 + aSeed * 30.0) * 0.05, 3.4);
  p.z += sin(uTime * 0.21 + aSeed * 50.0) * 0.08;
  vec3 top = vec3(-1.5, 4.0, -0.9);
  vec3 dir = normalize(vec3(0.1, 0.2, 0.0) - top);
  float along = dot(p - top, dir);
  float dist = length(p - top - dir * along);
  float beam = smoothstep(0.22 * along + 0.1, 0.0, dist);
  vColor = mix(vec3(0.75, 0.8, 0.95), uAccent, step(0.9, aSeed));
  vAlpha = 0.04 + beam * 0.55;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.35 + aSeed * aSeed) * (4.2 / -mv.z);
}
`,GC=Zs.length});var Og={};zo(Og,{createStage:()=>F1});function F1(n,{reduced:e=!1,onFrame:t}={}){yt.enabled=!1;let i=new lu({canvas:n,antialias:!1,powerPreference:"high-performance"});i.setClearColor(328967,1),i.outputColorSpace=sr;let s=()=>window.innerWidth<760,r=Math.min(window.devicePixelRatio||1,s()?1.6:1.75),a=new Xa,o=new Bn(30,1,.1,60),l=new rt().setRGB(1,.27,.035),c=Ff(),u=new ea(c.data,c.width,c.height,ui,Zn);u.minFilter=u.magFilter=Kt,u.needsUpdate=!0;let d={uRig:{value:u},uPhase:{value:.93},uFromPhase:{value:0},uMix:{value:1},uTime:{value:0},uTrail:{value:.07},uMove:{value:0},uFrom:{value:0},uAccent:{value:l},uRes:{value:new Qe(1,1)},uSize:{value:3},uWidth:{value:2},uGain:{value:1}},h=Js(s()?1e4:19e3),m=Js(s()?2600:5600,91),p=Te=>{let He=new Float32Array(Te.length*4),le=new Float32Array(Te.length*4),Ct=new Float32Array(Te.length*2);return Te.forEach((Le,je)=>{He.set([Le.bone,Le.u,Le.theta,Le.frac],je*4),le.set([Le.r[0],Le.r[1],Le.r[2],Le.depth],je*4),Ct.set([Le.cap,Le.seed],je*2)}),{data:He,shape:le,extra:Ct}},x=new Vn,f=p(h);x.setAttribute("position",new yn(new Float32Array(h.length*3),3)),x.setAttribute("aData",new yn(f.data,4)),x.setAttribute("aShape",new yn(f.shape,4)),x.setAttribute("aExtra",new yn(f.extra,2));let v=10,y=new io,A=[],S=[];for(let Te=0;Te<=v;Te++)if(A.push(Te/v,-1,0,Te/v,1,0),Te<v){let He=Te*2;S.push(He,He+1,He+2,He+1,He+3,He+2)}y.setAttribute("position",new Mn(A,3)),y.setIndex(S);let w=p(m);y.setAttribute("aData",new ar(w.data,4)),y.setAttribute("aShape",new ar(w.shape,4)),y.setAttribute("aExtra",new ar(w.extra,2)),y.instanceCount=m.length;let E=(Te,He,le)=>new on({vertexShader:Te,fragmentShader:He,uniforms:{...d,uMirror:{value:le}},transparent:!0,depthWrite:!1,depthTest:!1,blending:Ls,side:gi}),g=new on({vertexShader:Ng,fragmentShader:Fg,uniforms:{uPhase:d.uPhase,uScroll:{value:0},uRun:{value:1},uAccent:d.uAccent},depthWrite:!1,depthTest:!1}),_=new Ln(new cr(30,30),g);_.rotation.x=-Math.PI/2,_.renderOrder=0,a.add(_);let I=(Te,He,le,Ct,Le,je)=>{let L=new He(Te,E(le,Ct,Le));L.frustumCulled=!1,L.renderOrder=je,a.add(L)};I(y,Ln,Oh,Bh,-1,1),I(x,lr,kh,mu,-1,1),I(y,Ln,Oh,Bh,1,2),I(x,lr,kh,mu,1,3);let M=s()?600:1500,P=new Float32Array(M*3),C=new Float32Array(M);for(let Te=0;Te<M;Te++){let He=Math.random;P.set([(He()-.5)*7,He()*3.4,(He()-.6)*3.6],Te*3),C[Te]=He()}let T=new Vn;T.setAttribute("position",new yn(P,3)),T.setAttribute("aSeed",new yn(C,1));let O=new on({vertexShader:Ug,fragmentShader:mu,uniforms:{uTime:d.uTime,uSize:{value:3},uFlow:{value:0},uAccent:d.uAccent},transparent:!0,depthWrite:!1,depthTest:!1,blending:Ls}),N=new lr(T,O);N.frustumCulled=!1,N.renderOrder=4,a.add(N);let q=new pu(i);q.addPass(new fu(a,o));let W=new ha(new Qe(256,256),.5,.4,.42);q.addPass(W);let K="run",B=.93,D=.45,Z=!1,F=!0,oe=0,H=0,ne=0,he=0,De=0,fe={x:0,y:0,zoom:1,az:.42},Ge=cn.run.frame[0],Dt=cn.run.frame[1],Fe={...fe,x:0},Je=1,ot=1;function ut(){Je=n.clientWidth||window.innerWidth,ot=n.clientHeight||window.innerHeight,i.setPixelRatio(r),i.setSize(Je,ot,!1),q.setPixelRatio(r),q.setSize(Je,ot),d.uRes.value.set(Je*r,ot*r),d.uSize.value=r*(s(),2.6)*Math.max(.66,Math.min(1.25,ot/850)),d.uWidth.value=r*(s()?1.3:1.35),O.uniforms.uSize.value=r*3.4,o.aspect=Je/ot,d.uGain.value=ot<240?.5:s()&&ot>500?1.4:1,W.strength=ot<240?.16:.5,ot<240&&(d.uSize.value*=.62,d.uWidth.value*=.7),(e||!oe)&&Ft(0)}function hn(Te){let He=e||Te===0?1:1-Math.exp(-Te*3.2);for(let X of["x","y","zoom","az"])Fe[X]+=(fe[X]-Fe[X])*He;let le=Fe.az+ne+he*.12,Ct=Math.tan(o.fov*Math.PI/360),[Le,je]=cn[K].frame;Ge+=(Le-Ge)*He,Dt+=(je-Dt)*He;let L=Math.max(0,(Ge-.9)/.3),$=Math.max(2.45/(2*Ct),1.9/(2*Ct*o.aspect))*Fe.zoom*Dt;o.position.set(Math.sin(le)*$,.32+Ge-De*.15,Math.cos(le)*$),o.lookAt(0,Ge,0),o.setViewOffset(Je,ot,-Fe.x*Je,-Fe.y*ot*(Fe.y<0?1-Math.min(1,L)*.55:1),Je,ot),o.updateProjectionMatrix(),o.updateMatrixWorld()}let Xt=new J,Hn=Te=>(Xt.set(Te[0],Te[1],Te[2]).project(o),[(Xt.x*.5+.5)*Je,(-Xt.y*.5+.5)*ot]);function Ft(Te){if(hn(Te),d.uPhase.value=B,q.render(),!t)return;let He=Oi(K,B),le={};for(let[Ct,Le]of Object.entries(He.joints))le[Ct]=Le&&Hn(Le);t({move:K,phase:B,joints:le,kneeAngle:He.kneeAngle,...Fa(K,B),tempo:Z?.08:D,settled:d.uMix.value>=1})}let Nn=0,ln=0;function An(Te){oe=requestAnimationFrame(An);let He=(Te-(H||Te))/1e3,le=Math.min(.05,He);H=Te;let Ct=Z?.08:D;B=(B+le*Ct/cn[K].seconds)%1,d.uTime.value+=le,d.uTrail.value=cn[K].trail*(.7+Math.min(1,Ct)*.55),d.uMix.value<1&&(d.uMix.value=Math.min(1,d.uMix.value+le/.85),d.uFromPhase.value=(d.uFromPhase.value+le*Ct/cn[Lr[d.uFrom.value]].seconds)%1);let Le=K==="run"?1:0;g.uniforms.uRun.value+=(Le-g.uniforms.uRun.value)*Math.min(1,le*3),g.uniforms.uScroll.value+=le*Ct*3.4*Le,O.uniforms.uFlow.value+=le*Ct*.55*Le,Ft(le),ln++,He>.024&&He<.25&&Nn++,ln>=90&&(Nn>45&&r>.8&&(r=Math.max(.8,r-.3),ut()),ln=Nn=0)}function En(){!e&&!oe&&F&&!document.hidden&&(H=0,oe=requestAnimationFrame(An))}function Cn(){cancelAnimationFrame(oe),oe=0}let G=()=>document.hidden?Cn():En();document.addEventListener("visibilitychange",G);let Fn=new ResizeObserver(ut);return Fn.observe(n),ut(),En(),{setMove(Te,{instant:He=!1}={}){Te!==K&&(d.uFrom.value=Lr.indexOf(K),d.uFromPhase.value=B,d.uMove.value=Lr.indexOf(Te),K=Te,B=He||e?cn[Te].rest:Te==="run"?.93:.05,d.uMix.value=e||He?1:0,e&&Ft(0))},setTempo(Te){D=Te},scrub(Te){B=Te,(e||!oe)&&Ft(0)},hold(Te){Z=Te},rotate(Te){ne=Math.max(-1.6,Math.min(1.6,ne+Te)),e&&Ft(0)},parallax(Te,He){he=Te,De=He},setView(Te){Object.assign(fe,Te),e&&Ft(0)},setVisible(Te){F=Te,Te?(En(),e&&Ft(0)):Cn()},get move(){return K},get phase(){return B},destroy(){Cn(),Fn.disconnect(),document.removeEventListener("visibilitychange",G),i.dispose()}}}var Bg=Ue(()=>{Fs();$g();Rg();Lg();Bi();kg()});var zg={};zo(zg,{createFallback:()=>U1});function U1(n,{onFrame:e}={}){let t=n.getContext("2d"),i=Js(5200),s="run",r=.93,a=0,o=0;function l(){let u=n.clientWidth,d=n.clientHeight;if(!t||!u)return;let h=Math.min(window.devicePixelRatio||1,2);n.width=u*h,n.height=d*h,t.setTransform(h,0,0,h,0,0),t.fillStyle="#050507",t.fillRect(0,0,u,d);let m=Math.min(d/2.55,u/2.1),p=.42,x=Math.cos(p),f=Math.sin(p),v=g=>[u*(.5+a)+(g[0]*x-g[2]*f)*m,d*(.5+o)-(g[1]-.92)*m],[y,A]=v([0,0,0]);t.lineWidth=1,t.strokeStyle="rgba(255,106,36,.7)",t.beginPath(),t.ellipse(y,A,1.4*m,.28*m,0,0,Math.PI*2),t.stroke(),t.globalCompositeOperation="lighter";let S=Oi(s,r),w=[.02,.045].map(g=>Oi(s,r-g));for(let g of i){let _=Dr(g,S.bones);if(!_.vis)continue;let I=Dr(g,w[g.seed>.5?1:0].bones),[M,P]=v(_.pos),[C,T]=v(I.pos),O=_.n[0]*f+_.n[2]*x,N=Math.max(0,_.n[0]*.55+_.n[1]*.75+_.n[2]*.45),q=Math.hypot(M-C,P-T)>14||_.n[0]<-.55,W=O>0?.25+N*.55:.1;t.strokeStyle=q?`rgba(255,106,36,${W})`:`rgba(215,226,255,${W})`,t.beginPath(),t.moveTo(M,P),t.lineTo(C+.8,T+.8),t.stroke()}t.globalCompositeOperation="source-over";let E={};for(let[g,_]of Object.entries(S.joints))E[g]=_&&v(_);e?.({move:s,phase:r,joints:E,kneeAngle:S.kneeAngle,...Fa(s,r),tempo:0,settled:!0})}let c=new ResizeObserver(l);return c.observe(n),l(),{setMove(u){s=u,r=cn[u].rest,l()},setTempo(){},hold(){},rotate(){},parallax(){},setVisible(){},scrub(u){r=u,l()},setView({x:u=a,y:d=o}){a=u,o=d,l()},get move(){return s},get phase(){return r},destroy(){c.disconnect()}}}var Vg=Ue(()=>{Bi()});function k1(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function vu(){if(gu)return gu;let n=document.getElementById("stage");return gu=(async()=>{try{if(!k1())throw new Error("webgl2 indisponible");let{createStage:e}=await Promise.resolve().then(()=>(Bg(),Og));pa=e(n,{reduced:Hg.matches,onFrame:Gg})}catch(e){console.warn("Repli sans WebGL :",e.message);let{createFallback:t}=await Promise.resolve().then(()=>(Vg(),zg)),i=n.cloneNode();n.replaceWith(i),pa=t(i,{onFrame:Gg})}return zh.forEach(e=>e(pa)),zh=[],document.documentElement.classList.add("stage-ready"),pa})(),gu}function wn(n){pa?n(pa):zh.push(n)}var Hg,pa,gu,zh,Vh,yo,Gg,hs,bu=Ue(()=>{Bi();Hg=window.matchMedia("(prefers-reduced-motion: reduce)"),pa=null,gu=null,zh=[],Vh=new Set,yo=n=>(Vh.add(n),()=>Vh.delete(n)),Gg=n=>Vh.forEach(e=>e(n)),hs=()=>Hg.matches});function O1(n){let e={};return n.first.trim()||(e.first="Votre prénom, s’il vous plaît."),n.last.trim()||(e.last="Votre nom, s’il vous plaît."),/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(n.email.trim())||(e.email="Adresse e-mail incomplète."),n.phone.replace(/\D/g,"").length<10&&(e.phone="Numéro à dix chiffres."),n.sessionId||(e.sessionId="Choisissez une séance."),e}function Kg({state:n,sessionId:e,onSession:t}){let[i,s]=z(Jg),[r,a]=z({}),[o,l]=z(null),c=To(n),u=c.some(m=>m.id===e)?e:"",d=m=>({value:i[m],onInput:p=>s({...i,[m]:p.target.value}),autocomplete:"off"}),h=m=>{m.preventDefault();let p=O1({...i,sessionId:u});if(a(p),Object.keys(p).length){let f=Object.keys(p)[0];m.target.elements[f==="sessionId"?"session":f]?.focus();return}let x=ve(f=>{let v={id:Ee(f,"q"),at:en(),status:"new",memberId:null,sessionId:u,first:Ke(i.first.trim()),last:Ke(i.last.trim()),email:i.email.trim(),phone:i.phone.trim(),goal:i.goal,message:i.message.trim()};return f.requests.push(v),v.id});l(x),s(Jg),t("")};if(o){let m=U(n.requests,o),p=m&&U(n.sessions,m.sessionId);if(m&&p)return b`<div class="sent" role="status">
      <h3>C’est noté, ${m.first}.</h3>
      <p>Votre demande pour <b>${U(n.types,p.typeId).name}</b>, ${It(p.date)} à ${ze(p.time)}, attend la confirmation de ${U(n.coaches,p.coachId).first}.</p>
      <p class="dim">Démonstration : aucun message n’est envoyé. Suivez la demande des deux côtés.</p>
      <div class="actions">
        <button class="btn" onClick=${()=>we("/gestion/demandes/"+m.id)}>La traiter en gestion</button>
        <button class="btn ghost" onClick=${()=>we("/client/accueil/"+m.id)}>La voir côté client</button>
        <button class="btn link" onClick=${()=>l(null)}>Nouvelle demande</button>
      </div>
    </div>`}return b`<form class="trial" onSubmit=${h} noValidate>
    <div class="row2">
      <${me} label="Prénom" error=${r.first}><input name="first" ...${d("first")} maxlength="40" /><//>
      <${me} label="Nom" error=${r.last}><input name="last" ...${d("last")} maxlength="40" /><//>
    </div>
    <div class="row2">
      <${me} label="E-mail" error=${r.email}><input name="email" type="email" ...${d("email")} maxlength="80" /><//>
      <${me} label="Téléphone" error=${r.phone}><input name="phone" type="tel" ...${d("phone")} maxlength="20" /><//>
    </div>
    <${me} label="Séance d’essai" error=${r.sessionId} hint="Seules les séances avec une place libre sont proposées.">
      <select name="session" value=${u} onChange=${m=>t(m.target.value)}>
        <option value="">Choisir un créneau</option>
        ${c.map(m=>b`<option value=${m.id}>${Ke(Wn(m.date))}, ${ze(m.time)} · ${U(n.types,m.typeId).name} avec ${U(n.coaches,m.coachId).first}</option>`)}
      </select>
    <//>
    <${me} label="Votre objectif"><select name="goal" value=${i.goal} onChange=${m=>s({...i,goal:m.target.value})}>
      ${wo.map(m=>b`<option value=${m}>${m}</option>`)}</select><//>
    <${me} label="À savoir avant la séance (facultatif)"><textarea name="message" rows="3" maxlength="400" ...${d("message")}></textarea><//>
    <button class="btn big" type="submit">Demander ma séance d’essai</button>
    <p class="dim">La première séance est offerte. Annulation possible jusqu’à 12 h avant.</p>
  </form>`}var wo,To,Jg,Gh=Ue(()=>{mt();Lt();qt();bt();at();wo=["Me remettre au sport","Gagner en force","Courir plus loin","Sauter plus haut","Perdre du poids","Reprendre après une blessure"],To=(n,e=14)=>Bt(n.sessions.filter(t=>kn(t)-Date.now()>2*36e5&&t.date<=re(te(),e)&&an(n,t)>0)),Jg={first:"",last:"",email:"",phone:"",goal:wo[0],message:""}});function X1(n){let e=Oi(n,cn[n].rest),t=Math.cos(.42),i=Math.sin(.42),s=9,r=-9,a=9,o=-9;for(let[l,c,,u]of e.bones)if(u)for(let d of[l,c]){let h=d[0]*t-d[2]*i;s=Math.min(s,h),r=Math.max(r,h),a=Math.min(a,d[1]),o=Math.max(o,d[1])}return{x0:s-.12,x1:r+.12,y0:Math.min(0,a-.08),y1:o+.18}}function e0(n,e,{phase:t=cn[e].rest,width:i,height:s,density:r=1,muscles:a=[]}={}){let o=new Set(a.flatMap(_=>Y1[_]||[]).map(_=>Zs.findIndex(I=>I.id===_))),l=Math.min(window.devicePixelRatio||1,2),c=i||n.clientWidth,u=s||n.clientHeight;if(!c||!u)return;n.width=c*l,n.height=u*l;let d=n.getContext("2d");if(!d)return;d.setTransform(l,0,0,l,0,0),Wh||=Js(2600),Hh.has(e)||Hh.set(e,X1(e));let h=Hh.get(e),m=Math.min(c/(h.x1-h.x0),u/(h.y1-h.y0)),p=Math.cos(.42),x=Math.sin(.42),f=c/2-(h.x0+h.x1)/2*m,v=u/2+(h.y0+h.y1)/2*m,y=_=>[f+(_[0]*p-_[2]*x)*m,v-_[1]*m],[,A]=y([0,0,0]);d.strokeStyle="rgba(255,106,36,.45)",d.lineWidth=1,d.beginPath(),d.moveTo(c*.12,A),d.lineTo(c*.88,A),d.stroke(),d.globalCompositeOperation="lighter";let S=Oi(e,t),w=Oi(e,t-.035),E=c<110,g=E?3:r>=1?1:Math.round(1/r);for(let _=0;_<Wh.length;_+=g){let I=Wh[_],M=Dr(I,S.bones);if(!M.vis)continue;let P=Dr(I,w.bones),[C,T]=y(M.pos),[O,N]=y(P.pos),q=M.n[0]*x+M.n[2]*p,W=Math.max(0,M.n[0]*.55+M.n[1]*.75+M.n[2]*.45),K=o.has(I.bone),B=K||M.n[0]<-.55||Math.hypot(C-O,T-N)>m*.07,D=(q>0?.42+W*.58:.12)*(E?.55:1);d.strokeStyle=B?`rgba(255,${K?128:106},36,${K?Math.min(1,D+.2):D})`:`rgba(214,224,255,${D})`,d.lineWidth=Math.max(.8,m/230),d.beginPath(),d.moveTo(C,T),d.lineTo(O+.9,N+.9),d.stroke()}d.globalCompositeOperation="source-over"}var Hh,Wh,Y1,t0=Ue(()=>{Bi();Hh=new Map;Y1={quads:["thighR","thighL"],ischios:["thighR","thighL"],fessiers:["pelvis"],mollets:["shinR","shinL"],dos:["ribs","abdo"],lombaires:["abdo"],pecs:["ribs"],epaules:["shoulders","armR","armL"],biceps:["armR","armL"],triceps:["armR","armL"],abdos:["abdo"]}});function vi({move:n,tempo:e=.5,cue:t=!0,className:i="",children:s}){let r=jt(null),a=jt(null),o=jt(n);return o.current=n,ft(()=>{let l=!0;vu().then(()=>{!l||!r.current||(r.current.prepend(document.getElementById("stage")),wn(d=>{d.setView({x:0,y:0,zoom:1,az:.42}),d.setMove(o.current,{instant:!0}),d.setTempo(e),d.setVisible(!0)}))});let c="",u=yo(d=>{!a.current||c===d.name+d.cue||(c=d.name+d.cue,a.current.firstChild.textContent=d.name,a.current.lastChild.textContent=d.cue)});return()=>{l=!1,u();let d=document.getElementById("stage");d&&r.current?.contains(d)&&(document.body.insertBefore(d,document.getElementById("veil-scene")),wn(h=>h.setVisible(!1)))}},[]),ft(()=>{wn(l=>l.setMove(n))},[n]),ft(()=>{wn(l=>l.setTempo(e))},[e]),b`<div class=${"athlete "+i} ref=${r} role="img" aria-label=${`Démonstration : ${cn[n].label}${hs()?", image fixe":""}`}>
    ${t&&b`<p class="athlete-cue" ref=${a}><b></b><span></span></p>`}
    ${s}
  </div>`}function bi({move:n,muscles:e,className:t=""}){let i=jt(null),[s,r]=z(!1);return ft(()=>{let a=new IntersectionObserver(o=>o[0].isIntersecting&&r(!0),{rootMargin:"600px"});return a.observe(i.current),()=>a.disconnect()},[]),ft(()=>{s&&e0(i.current,n,{muscles:e})},[s,n,e?.join()]),b`<canvas class=${"thumb "+t} ref=${i} aria-hidden="true"></canvas>`}var Ki=Ue(()=>{mt();bu();Bi();t0()});function vr({points:n,label:e,unit:t="kg",range:i}){if(!n.length)return null;let u=n.map(v=>v.y),d=Math.min(...u),h=Math.max(...u);i?[d,h]=i:h-d<4&&(d-=2,h+=2);let m=v=>40+(n.length===1?468/2:v*468/(n.length-1)),p=v=>14+(1-(v-d)/(h-d))*150,x=n.map((v,y)=>`${y?"L":"M"}${m(y)} ${p(v.y)}`).join(""),f=[d,(d+h)/2,h];return b`<svg class="chart" viewBox=${"0 0 520 190"} role="img" aria-label=${e}>
    ${f.map(v=>b`<line x1=${40} x2=${508} y1=${p(v)} y2=${p(v)} class="grid" /><text x=${32} y=${p(v)+4} text-anchor="end">${Xe(v)}</text>`)}
    <path d=${`${x}L${m(n.length-1)} 164L${m(0)} 164Z`} class="area" />
    <path d=${x} class="line" />
    ${n.map((v,y)=>b`<circle cx=${m(y)} cy=${p(v.y)} r="3.5"><title>${v.title}</title></circle>`)}
    <text x=${40} y=${184}>${n[0].x}</text>
    ${n.length>1&&b`<text x=${508} y=${184} text-anchor="end">${n.at(-1).x}</text>`}
    <text x=${508} y=${11} text-anchor="end">${t}</text>
  </svg>`}function n0({items:n,format:e=Xe,label:t,onPick:i,picked:s,top:r}){let a=r||Math.max(1,...n.map(o=>o.value));return b`<div class="bars" role=${i?"group":"img"} aria-label=${t}>
    ${n.map(o=>b`<${i?"button":"div"} class=${"bar"+(s===o.id?" picked":"")} onClick=${i&&(()=>i(o.id))} aria-label=${`${o.label} : ${e(o.value)}`}>
      <b>${o.value?e(o.value):"–"}</b>
      <span><i style=${`height:${o.value/a*100}%`}></i></span>
      <small>${o.label}</small>
    <//>`)}
  </div>`}function i0({value:n,total:e,size:t=112,children:i,label:s}){let a=2*Math.PI*46,o=e?Math.min(1,n/e):0;return b`<div class="ring" style=${`width:${t}px;height:${t}px`} role="img" aria-label=${s}>
    <svg viewBox="0 0 108 108" aria-hidden="true">
      <circle cx="54" cy="54" r=${46} class="back" />
      <circle cx="54" cy="54" r=${46} class="front" stroke-dasharray=${`${a*o} ${a}`} transform="rotate(-90 54 54)" />
      <circle cx="54" cy="54" r="36" class="ticks" />
    </svg>
    <div>${i}</div>
  </div>`}function xu({items:n,format:e=Xe,label:t,picked:i,onPick:s,height:r=190}){let a=Math.max(1,...n.flatMap(o=>[o.value,o.ghost||0]));return b`<div class="columns" role="group" aria-label=${t} style=${`height:${r}px`}>
    ${n.map(o=>b`<button class=${i===o.id?"picked":""} onClick=${()=>s?.(o.id)} aria-label=${`${o.title||o.label} : ${e(o.value)}${o.ghost!=null?`, ${e(o.ghost)} un an plus tôt`:""}`}>
      <span class="col-plot">
        ${o.ghost!=null&&b`<i class="ghost" style=${`height:${o.ghost/a*100}%`}></i>`}
        <i class="now" style=${`height:${o.value/a*100}%`}></i>
        <em>${e(o.value)}${o.ghost!=null?b`<small>${e(o.ghost)} l’an passé</small>`:""}</em>
      </span>
      <small>${o.label}</small>
    </button>`)}
  </div>`}function _u({visits:n,from:e,to:t,label:i}){let s=new Map;for(let c of n)c.status==="present"&&s.set(c.date,(s.get(c.date)||0)+1);let r=[],a=new Date(e+"T12:00:00"),o=new Date(t+"T12:00:00"),l=-1;for(;a<=o;){let c=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`;((a.getDay()+6)%7===0||!r.length)&&r.push({month:a.getMonth()!==l?a.toLocaleDateString("fr-FR",{month:"short"}):"",days:[]}),l=a.getMonth(),r.at(-1).days.push({iso:c,n:s.get(c)||0}),a.setDate(a.getDate()+1)}return b`<div class="year-grid" role="img" aria-label=${i}>
    ${r.map(c=>b`<div><small>${c.month}</small>${c.days.map(u=>b`<i class=${u.n?u.n>1?"n2":"n1":""} title=${`${u.iso.split("-").reverse().join("/")}${u.n?` : ${u.n} séance${u.n>1?"s":""}`:""}`}></i>`)}</div>`)}
  </div>`}var Ao,ps=Ue(()=>{mt();at();Ao=({value:n,max:e=1,label:t,tone:i})=>b`<span class=${"meter"+(i?" "+i:"")} role="img" aria-label=${t}><i style=${`width:${Math.max(0,Math.min(100,n/e*100))}%`}></i></span>`});function qh(n){if(yu?.key===n.seededOn)return yu;let e=1987,t=()=>((e=e*16807%2147483647)-1)/2147483646,i=vt(re(n.seededOn,-21)),s=vt(re(n.seededOn,-760)),r=[],a=new Map,o=n.members.map(l=>({m:l,f:j1[l.planId]||0,keen:.7+t()*.6}));for(let l=s;l<i;l=re(l,7)){let c=[];for(let[d,h,m,p]of ol){let x=re(l,d-1);if(ll.includes(x.slice(5)))continue;let f=La.find(v=>v.id===m);c.push({date:x,time:h,typeId:m,coachId:p,dur:f.dur,capacity:f.capacity,present:[],absent:[]})}let u=Z1[Number(l.slice(5,7))-1];for(let{m:d,f:h,keen:m}of o){if(!h||d.since>re(l,6)||d.former&&d.former.on<l)continue;let p=Math.floor(h*u*m+t());if(d.planId==="a2"&&(p=Math.min(2,p)),!p)continue;let x=Number(d.id.slice(1))%3,f=c.filter(y=>y.date>=d.since&&y.present.length<y.capacity).map(y=>[t()*(y.coachId===d.coachId?.35:1)*((y.time<"10"?0:y.time<"15"?1:2)===x?.5:1),y]).sort((y,A)=>y[0]-A[0]),v=new Set;for(let[,y]of f){if(v.size>=p)break;if(v.has(y.date))continue;v.add(y.date);let A=t()<.06;(A?y.absent:y.present).push(d.id),a.has(d.id)||a.set(d.id,[]),a.get(d.id).push({date:y.date,time:y.time,typeId:y.typeId,coachId:y.coachId,status:A?"absent":"present"})}}for(let d of c)d.guests=Math.min(d.capacity-d.present.length-d.absent.length,Math.floor(t()*2.6*u));r.push(...c)}for(let l of a.values())l.sort((c,u)=>(c.date+c.time).localeCompare(u.date+u.time));return yu={key:n.seededOn,sessions:r,byMember:a,end:i},yu}function Tn(n,e){let t=qh(n).byMember.get(e)||[],i=new Map(n.sessions.map(r=>[r.id,r])),s=[];for(let r of n.bookings){if(r.memberId!==e||!["present","absent","late"].includes(r.status))continue;let a=i.get(r.sessionId);a&&s.push({date:a.date,time:a.time,typeId:a.typeId,coachId:a.coachId,status:r.status})}return[...t,...s].sort((r,a)=>(a.date+a.time).localeCompare(r.date+r.time))}var j1,Z1,yu,Jn,br,fs=Ue(()=>{at();cl();j1={ax:3.3,a2:1.95,c10:1.3,c20:1.6},Z1=[1.14,1.02,1,.94,.96,.92,.76,.55,1.16,1.06,1,.86],yu=null;Jn=(n,e,t)=>n.filter(i=>i.status==="present"&&i.date>=e&&i.date<=t).length,br=n=>n.find(e=>e.status==="present")?.date||null});function Mu({state:n,invoice:e,member:t}){let i=xs(e.amount);return b`<div class="sheet">
    <${Eo} state=${n} title=${`Facture ${e.number}`} sub=${b`du ${qe(e.issued)}<br />échéance ${qe(e.due)}`} />
    <p>${Re(t)}<br />${t?.email}</p>
    <table><tbody>
      <tr><th scope="row">${e.label}</th><td>${Ne(i.ht)} HT</td></tr>
      <tr class="sub"><th scope="row">Total hors taxes</th><td>${Ne(i.ht)}</td></tr>
      <tr class="sub"><th scope="row">TVA ${Tr} %</th><td>${Ne(i.tva)}</td></tr>
      <tr class="total"><th scope="row">Total TTC</th><td>${Ne(i.ttc)}</td></tr>
    </tbody></table>
    <p class=${e.paidAt?"receipt":""}>${e.paidAt?`Reçu : ${Ne(i.ttc)} réglés le ${qe(e.paidAt)} par ${e.method.toLowerCase()}. Reste dû : 0 €.`:`Reste dû : ${Ne(i.ttc)}.`}</p>
    ${e.reminders.length>0&&b`<p class="fine">Relances : ${e.reminders.map(qe).join(", ")}.</p>`}
    <p class="fine">Document de démonstration, sans valeur comptable.</p>
  </div>`}function Li({state:n,review:e,member:t}){let i=U(n.coaches,e.coachId),s=re($t(e.month,1),-1),r=Tn(n,t.id).filter(c=>c.date>=e.month&&c.date<=s),a=r.filter(c=>c.status==="present"),o=On(n,t.id).filter(c=>c.bestDate>=e.month&&c.bestDate<=s),l=n.types.map(c=>[c.name,a.filter(u=>u.typeId===c.id).length]).filter(c=>c[1]);return b`<div class="sheet">
    <${Eo} state=${n} title=${e.title} sub=${`rédigé le ${qe(e.date)} par ${i.first} ${i.last}`} />
    <p>${Re(t)} · objectif : ${t.goal.toLowerCase()}</p>
    ${a.length>0&&b`<table><tbody>
      <tr><th scope="row">Séances suivies</th><td>${a.length}</td></tr>
      ${l.map(([c,u])=>b`<tr class="sub"><th scope="row">dont ${c.toLowerCase()}</th><td>${u}</td></tr>`)}
      ${r.length>a.length&&b`<tr class="sub"><th scope="row">Absences</th><td>${r.length-a.length}</td></tr>`}
      ${o.map(c=>b`<tr><th scope="row">Record, ${Mt(c.exId).name.toLowerCase()}</th><td>${Xe(c.best,1)} kg × ${c.bestReps}</td></tr>`)}
    </tbody></table>`}
    <h4>Le mot du coach</h4>
    <p>${e.text}</p>
    <h4>Pour la suite</h4>
    <ul class="ticked">${e.next.map(c=>b`<li>${c}</li>`)}</ul>
  </div>`}function ks({state:n,program:e,member:t}){let i=Si(e);return b`<div class="sheet">
    <${Eo} state=${n} title=${e.name} sub=${`semaine ${i} sur ${e.weeks}, à partir du ${qe(e.start)}`} />
    <p>${Re(t)} · coach ${U(n.coaches,e.coachId).first}</p>
    ${e.days.map(s=>b`<div><h4>${s.name}</h4><table><tbody>
      ${s.items.map(r=>{let a=Mi(e,r,i);return b`<tr><th scope="row">${Mt(r.exId).name}</th><td>${ii(e,r,i)} × ${r.reps}${a?` · ${Xe(a,1)} kg`:""} · repos ${r.rest} s</td></tr>`})}
    </tbody></table></div>`)}
    <p class="fine">Charges de la semaine en cours. Progression prévue : ${Xe(e.progression,1)} % par semaine${e.deload?", décharge en semaine 4":""}.</p>
  </div>`}function Su({state:n,member:e}){let t=U(n.plans,e.planId);return b`<div class="sheet">
    <${Eo} state=${n} title="Contrat d’inscription" sub=${`signé le ${It(e.since)}`} />
    <p>Entre le Studio Kadran et ${Re(e)}, ${e.email}, ${e.phone}.</p>
    <table><tbody>
      <tr><th scope="row">Formule</th><td>${t?.name}</td></tr>
      <tr><th scope="row">Tarif TTC</th><td>${t?.price?Ne(t.price):"offerte"}${t?.kind==="abo"?" par mois":""}</td></tr>
      <tr><th scope="row">Validité</th><td>${t?.kind==="abo"?"Sans engagement, résiliable à chaque échéance":`${t?.validity} jours à compter de l’achat`}</td></tr>
    </tbody></table>
    <h4>Conditions</h4>
    <ul class="ticked">
      <li>Une réservation annulée plus de ${n.settings.cancelHours} h avant le début est rendue. Passé ce délai, la séance est décomptée.</li>
      <li>Le membre signale toute douleur, blessure ou traitement avant la séance.</li>
      <li>Les carnets ne sont ni cessibles ni remboursables ; les abonnements se résilient par simple message.</li>
    </ul>
    <p class="fine">Document de démonstration, sans valeur contractuelle.</p>
  </div>`}function Tu({state:n,member:e}){let t=e.health?.some(i=>i.active);return b`<div class="sheet">
    <${Eo} state=${n} title="Questionnaire de santé" sub=${e.questionnaire?`rempli le ${qe(e.questionnaire)}`:"à remplir"} />
    <p>${Re(e)}</p>
    <table><tbody>${wu.map((i,s)=>b`<tr><th scope="row">${i}</th><td>${e.questionnaire?s===4&&t?"Oui":"Non":"—"}</td></tr>`)}</tbody></table>
    ${t&&b`<div><h4>Précautions signalées</h4><ul class="ticked">${e.health.filter(i=>i.active).map(i=>b`<li>${i.zone} : ${i.title}. ${i.precaution}</li>`)}</ul></div>`}
  </div>`}var Eo,wu,ms=Ue(()=>{mt();bt();ti();fs();at();Eo=({state:n,title:e,sub:t})=>b`<header class="sheet-head">
  <div><strong>Studio Kadran</strong><p>${n.settings.address}<br />${n.settings.phone}<br />${n.settings.email}</p></div>
  <div class="right"><strong>${e}</strong><p>${t}</p></div>
</header>`;wu=["Un médecin vous a-t-il déconseillé une activité physique ?","Ressentez-vous une douleur dans la poitrine à l’effort ?","Avez-vous eu un malaise ou un vertige ces douze derniers mois ?","Suivez-vous un traitement pour le cœur ou la tension ?","Avez-vous une blessure ou une opération de moins d’un an ?"]});function Eu(n,e){let t=n.programs.find(a=>a.memberId===e);if(!t)return null;let i=Si(t),s=new Map(n.logs.filter(a=>a.programId===t.id&&vt(a.date)===vt(te())).map(a=>[a.dayId,a])),r=t.days.find(a=>!s.has(a.id))||t.days[0];return{program:t,week:i,done:s,next:r}}var Au,s0,Cu,Co=Ue(()=>{bt();at();ti();Au=(n,e)=>Bt(n.bookings.filter(t=>t.memberId===e&&(t.status==="booked"||t.status==="wait")).map(t=>({...U(n.sessions,t.sessionId),booking:t})).filter(t=>t.id&&!Ot(t)));s0=n=>n?.items.length?Mt(n.items[0].exId).move:"run",Cu=(n,e)=>n.cycles.filter(t=>t.memberId===e).sort((t,i)=>t.start.localeCompare(i.start))});async function $u(n,e){let t=U(n.sessions,e.sessionId),i=e.status==="wait",s=!i&&ed(n,t);if(!await gn({title:i?"Quitter la liste d’attente":"Annuler ma place",text:i?"Vous ne serez plus prévenu si une place se libère.":s?`La séance commence dans moins de ${Xs(n)} h : elle sera tout de même décomptée de votre formule.`:"La séance vous est rendue et la place profite à la liste d’attente.",ok:i?"Quitter la liste":"Annuler ma place"}))return;let a=ve(o=>tl(o,e.id));xe(i?"Vous avez quitté la liste d’attente.":a.late?"Place libérée. La séance est décomptée.":"Place libérée, séance rendue.")}function J1(n,e){let t=ve(i=>yi(i,n,e.id));if(!t.ok)return xe(t.reason,{error:!0});xe(t.wait?"Cours complet : vous êtes sur la liste d’attente.":"Place réservée.")}function r0({state:n,member:e}){let t=te(),i=Array.from({length:21},(S,w)=>re(t,w)),s=(S,w)=>n.sessions.filter(E=>E.date===S&&!Ot(E)&&(!w||E.typeId===w)),[r,a]=z(""),[o,l]=z(""),[c,u]=z(()=>i.find(S=>s(S).length>=2)||t),[d,h]=z(null),m=ni(n,e.id).map(S=>Ni(n,S)),p=Bt(s(c,r).filter(S=>!o||S.coachId===o)),x=new Map(n.bookings.filter(S=>S.memberId===e.id&&(S.status==="booked"||S.status==="wait")).map(S=>[S.sessionId,S])),f=p.find(S=>S.id===d)||p.find(S=>x.has(S.id))||p[0],v=Au(n,e.id),y=Tn(n,e.id).slice(0,6),A=()=>{if(!f)return null;let S=U(n.types,f.typeId),w=U(n.coaches,f.coachId),E=x.get(f.id),g=an(n,f),_=!E&&qs(n,e.id,f),I=E?.status==="wait"&&mn(n,f.id).findIndex(M=>M.id===E.id)+1;return b`<section class="panel class-card">
      <div class="class-visual"><${bi} move=${S.move} /><div><h2>${S.name}</h2><p>${Ke(sn(f.date))} à ${ze(f.time)} · ${f.dur} min</p></div></div>
      <p>${S.text}</p>
      <dl class="facts2">
        <div><dt>Niveau</dt><dd>${S.level}</dd></div>
        <div><dt>Salle</dt><dd>${U(n.rooms,f.roomId).name}</dd></div>
        <div><dt>Places</dt><dd>${rn(n,f.id).length} prises sur ${f.capacity}${mn(n,f.id).length?`, ${mn(n,f.id).length} en attente`:""}</dd></div>
        <div><dt>À prévoir</dt><dd>${S.bring}</dd></div>
      </dl>
      <div class="person-line"><${Pt} who=${w} /><p><b>${w.first} ${w.last}</b><small>${w.bio}</small></p></div>
      ${E?b`<div class="actions start"><${xt} tone=${I?"warn":"ok"}>${I?`Attente n° ${I}`:"Votre place est réservée"}<//><button class="btn ghost" onClick=${()=>$u(n,E)}>Annuler</button></div>`:b`<button class="btn big" disabled=${!_.ok} onClick=${()=>J1(e.id,f)}>${g?"Réserver ma place":"Rejoindre la liste d’attente"}</button>
        ${!_.ok&&b`<p class="why">${_.reason}</p>`}`}
      <p class="rule">Annulation sans frais jusqu’à ${Xs(n)} h avant le début. Après ce délai, la séance est décomptée.</p>
    </section>`};return b`<div class="page">
    <header class="page-head with-tools"><div><h1>Réserver</h1>
      <p class="dim">${m.length?m.map(S=>`${S.plan.name} : ${S.unlimited?"illimité":S.label}`).join(" · "):"Aucune formule active"}</p></div>
      <div class="tools">
        <select class="input auto" aria-label="Filtrer par coach" value=${o} onChange=${S=>l(S.target.value)}>
          <option value="">Tous les coachs</option>${n.coaches.map(S=>b`<option value=${S.id}>${S.first} ${S.last}</option>`)}
        </select>
      </div>
    </header>
    <div class="strip" role="group" aria-label="Jour">
      ${i.map(S=>b`<button aria-pressed=${S===c} onClick=${()=>{u(S),h(null)}}>
        <small>${Ke(hi(S))}</small><b>${Number(S.slice(8))}</b>${[...x.keys()].some(w=>U(n.sessions,w)?.date===S)?b`<i aria-label="séance réservée"></i>`:""}</button>`)}
    </div>
    <div class="chips" role="group" aria-label="Type de cours">
      <button aria-pressed=${!r} onClick=${()=>a("")}>Tous</button>
      ${n.types.map(S=>b`<button aria-pressed=${r===S.id} onClick=${()=>a(S.id)}>${S.name}</button>`)}
    </div>
    <div class="book-grid">
      <div class="stack">
        <h2 class="day-title">${Ke(sn(c))}</h2>
        ${p.length===0?b`<${_t} title="Aucun cours">Choisissez un autre jour, un autre type de cours ou un autre coach.<//>`:b`<ul class="slots-list">${p.map(S=>{let w=x.get(S.id),E=an(n,S),g=U(n.coaches,S.coachId),_=U(n.types,S.typeId);return b`<li><button class=${(f?.id===S.id?"on":"")+(w?" mine":"")} aria-pressed=${f?.id===S.id} onClick=${()=>h(S.id)}>
              <b class="time">${ze(S.time)}</b>
              <span class="grow"><b>${_.name}</b><small>${g.first} ${g.last} · ${_.level.toLowerCase()}</small></span>
              <span class="pips" aria-hidden="true">${Array.from({length:S.capacity},(I,M)=>b`<i class=${M<S.capacity-E?"on":""}></i>`)}</span>
              <em>${w?w.status==="wait"?"en attente":"réservé":E?`${E} libre${E>1?"s":""}`:"complet"}</em>
            </button></li>`})}</ul>`}
        <section class="panel">
          <h3>Mes places à venir</h3>
          ${v.length?b`<ul class="rows">${v.slice(0,6).map(S=>b`<li>
            <button onClick=${()=>{u(S.date),h(S.id),a(""),l("")}}><span class="grow"><b>${U(n.types,S.typeId).name}</b><small>${Ke(sn(S.date))} à ${ze(S.time)} · ${U(n.coaches,S.coachId).first}</small></span></button>
            ${S.booking.status==="wait"&&b`<${xt} tone="warn">attente<//>`}
            <button class="btn ghost small" onClick=${()=>$u(n,S.booking)}>Annuler</button></li>`)}</ul>`:b`<p class="dim">Aucune réservation. Choisissez un cours dans la liste.</p>`}
        </section>
      </div>
      <div class="stack">
        ${A()}
        <section class="panel">
          <h3>Dernières séances</h3>
          ${y.length?b`<ul class="rows plain">${y.map(S=>b`<li><span class="grow"><b>${U(n.types,S.typeId).name}</b><small>${Wn(S.date)} à ${ze(S.time)} · ${U(n.coaches,S.coachId).first}</small></span>
            <${xt} tone=${S.status==="present"?"ok":"bad"}>${S.status==="present"?"présent":S.status==="late"?"annulée hors délai":"absent"}<//></li>`)}</ul>`:b`<p class="dim">Votre première séance apparaîtra ici.</p>`}
        </section>
      </div>
    </div>
  </div>`}var Xh=Ue(()=>{mt();Lt();Ki();qt();bt();fs();at();Co()});function K1(n,e,t){if(t.done)return{share:1,text:`Atteint le ${Ze(t.done)}`,current:t.target};if(t.kind==="attendance"){let r=Jn(Tn(n,e.id),re(te(),-28),te());return{share:Math.min(1,r/t.target),text:`${r} sur ${t.target} en quatre semaines`,current:r}}let i=t.current??t.start;if(t.exId){let r=On(n,e.id).find(a=>a.exId===t.exId);i=r?Math.max(...r.points.slice(-6).map(a=>a.load)):t.start}return{share:Math.max(0,Math.min(1,(i-t.start)/(t.target-t.start||1))),text:`${Xe(i,1)} ${t.unit} sur ${Xe(t.target,1)} ${t.unit}`,current:i}}function a0({state:n,member:e,to:t}){let[i,s]=z(null),r=te(),a=Au(n,e.id),o=a.find(N=>N.booking.status==="booked")||a[0],l=Eu(n,e.id),c=Tn(n,e.id),u=U(n.coaches,e.coachId),d=ni(n,e.id).map(N=>Ni(n,N)),h=n.invoices.filter(N=>N.memberId===e.id&&Wt(N)!=="paid"),m=[...n.messages].filter(N=>N.memberId===e.id&&N.from!=="member").sort((N,q)=>q.at.localeCompare(N.at))[0],p=n.reviews.filter(N=>N.memberId===e.id).sort((N,q)=>q.date.localeCompare(N.date))[0],f=[...Cu(n,e.id)].reverse().find(N=>N.start<=r),v=n.checkins.some(N=>N.memberId===e.id&&zt(N.date,r)<3),y=o&&zt(r,o.date)<=1,A=y?U(n.types,o.typeId).move:l?s0(l.next):o?U(n.types,o.typeId).move:u?.move||"run",S=y?`comme au cours de ${U(n.types,o.typeId).name.toLowerCase()}`:l?`${Mt(l.next.items[0]?.exId||"squat").name.toLowerCase()}, ${l.next.name.toLowerCase()}`:"la spécialité de votre coach",w=[!e.questionnaire&&{label:"Remplir votre questionnaire de santé",icon:"file",go:"profil",hot:!0},h.length&&{label:`Régler ${Ne(ct(h,N=>N.amount))}`,icon:"card",go:"abonnement",hot:!0},m&&!m.read&&{label:`Lire la réponse : ${m.topic||"message"}`,icon:"message",go:"messages",hot:!0},l&&!l.done.has(l.next.id)&&{label:`${l.next.name} à faire, environ ${_s(l.next)} min`,icon:"program",go:"seance"},!v&&{label:"Dire comment vous récupérez",icon:"heart",go:"recuperation"},!a.length&&{label:"Réserver votre prochaine séance",icon:"calendar",go:"reserver"}].filter(Boolean),E=o&&new Date(kn(o)-Xs(n)*36e5),g=o?.booking.status==="wait"&&mn(n,o.id).findIndex(N=>N.id===o.booking.id)+1,_=o&&Math.max(0,Math.round((kn(o)-new Date)/36e5)),I=vt(r),M=Array.from({length:7},(N,q)=>re(I,q)),P=f?Math.min(f.weeks,Math.floor(zt(f.start,r)/7)+1):0,C=c.filter(N=>N.status==="present"),T=Jn(c,re(r,-28),r),O=On(n,e.id).slice(0,3);return b`<div class="page home">
    <section class="stagecard">
      <div class="stage-text">
        <h1>Bonjour ${e.first}</h1>
        ${o?b`
          <p class="when">${g?`Liste d’attente, n° ${g}`:_<1?"Dans moins d’une heure":_<48?`Dans ${_} h`:`Dans ${Math.round(_/24)} jours`}</p>
          <h2>${U(n.types,o.typeId).name}</h2>
          <p class="next-when">${Ke(sn(o.date))} à <b>${ze(o.time)}</b></p>
          <p>${o.dur} min avec ${U(n.coaches,o.coachId).first} · ${U(n.rooms,o.roomId).name}</p>
          <p class="bring">${U(n.types,o.typeId).bring}</p>
          <div class="actions start">
            <button class="btn" onClick=${()=>t("reserver")}>Voir le planning</button>
            <button class="btn ghost" onClick=${()=>$u(n,o.booking)}>${g?"Quitter la liste":"Annuler ma place"}</button>
          </div>
          <p class="rule">${g?"Inscription automatique si une place se libère.":E>new Date?`Annulation sans frais jusqu’au ${It(Ta(E))} à ${ze(Ea(E.getHours()*60+E.getMinutes()))}.`:`Moins de ${Xs(n)} h avant : une annulation consomme la séance.`}</p>`:b`<h2>Rien de réservé</h2><p>Le planning de la semaine est ouvert.</p>
          <div class="actions start"><button class="btn" onClick=${()=>t("reserver")}>Réserver une séance</button></div>`}
      </div>
      <${vi} move=${A} tempo=${.45} className="in-card" />
      <p class="stage-note">${cn[A].label} : ${S}</p>
    </section>

    <aside class="home-side">
      <section class="panel">
        <h3>De votre côté</h3>
        ${w.length?b`<ul class="rows">${w.map(N=>b`<li><button onClick=${()=>t(N.go)}>
          <span class=${"mark"+(N.hot?" hot":"")}><${pe} name=${N.icon} size=${17} /></span><span class="grow">${N.label}</span><${pe} name="right" size=${16} /></button></li>`)}</ul>`:b`<p class="dim">Rien ne vous attend : profitez de la semaine.</p>`}
      </section>
      <section class="panel coach-card">
        <header><${Pt} who=${u} size="large" /><div><b>${u.first} ${u.last}</b><small>votre coach, ${u.field.toLowerCase()}</small></div></header>
        ${m&&b`<blockquote>${m.text}<small>${Ke(sn(m.at.slice(0,10)))}</small></blockquote>`}
        <button class="btn ghost" onClick=${()=>t("messages")}>Écrire à ${u.first}</button>
      </section>
    </aside>

    <section class="panel wide-8 cycle">
      <header class="panel-head"><h3>${f?f.name:"Votre semaine"}</h3>${f&&b`<span class="dim">semaine ${P} sur ${f.weeks} · ${f.focus.toLowerCase()}</span>`}</header>
      ${f&&b`<div class="track">${Array.from({length:f.weeks},(N,q)=>b`<i class=${q+1<P?"done":q+1===P?"now":""}></i>`)}</div>`}
      <ol class="week-strip">${M.map(N=>{let q=a.filter(D=>D.date===N),W=C.filter(D=>D.date===N),K=l?[...l.done.values()].filter(D=>D.date===N).map(D=>l.program.days.find(Z=>Z.id===D.dayId)).filter(Boolean):[],B=N>=r?l?.program.days.find(D=>D.dow===M.indexOf(N)+1&&!l.done.has(D.id)):null;return b`<li class=${N===r?"today":N<r?"past":""}>
          <span>${Ke(hi(N))} ${Number(N.slice(8))}</span>
          ${W.map(D=>b`<b class="ok">${U(n.types,D.typeId).name}</b><small>${ze(D.time)}, fait</small>`)}
          ${q.map(D=>b`<b class="hot">${U(n.types,D.typeId).name}</b><small>${ze(D.time)}</small>`)}
          ${K.map(D=>b`<b class="ok">${D.name}</b><small>faite</small>`)}
          ${!W.length&&!q.length&&!K.length&&(B?b`<b>${B.name}</b><small>en autonomie</small>`:b`<small>repos</small>`)}
        </li>`})}</ol>
    </section>

    <section class="panel wide-4">
      <header class="panel-head"><h3>Vos objectifs</h3><button class="btn link" onClick=${()=>t("progres")}>Détail</button></header>
      <ul class="goals">${(e.goals||[]).slice(0,3).map(N=>b`<${ma} state=${n} member=${e} goal=${N} />`)}</ul>
    </section>

    <section class="panel wide-8">
      <header class="panel-head"><h3>Six mois de présence</h3><span class="dim">${C.length} séances depuis votre arrivée, ${T} ces quatre dernières semaines</span></header>
      <${_u} visits=${c} from=${re(vt(r),-175)} to=${r} label=${`${C.length} séances suivies au studio`} />
      ${O.length>0&&b`<ul class="bests">${O.map(N=>b`<li><span>${Mt(N.exId).name}</span><b>${Xe(N.best,1)} kg × ${N.bestReps}</b><small>estimé ${Xe(Xn(N.best,N.bestReps),1)} kg sur une répétition</small></li>`)}</ul>`}
    </section>

    <section class="panel wide-4">
      <header class="panel-head"><h3>${p?p.title:"Votre premier bilan"}</h3></header>
      ${p?b`<p class="quote">${p.text}</p><button class="btn ghost" onClick=${()=>s(p)}>Lire le bilan</button>`:b`<p class="dim">${u.first} le rédige après votre premier mois.</p>`}
      <div class="mine-formula">
        ${d.map(N=>b`<p><b>${N.plan.name}</b><span>${N.unlimited?"séances illimitées":N.label}</span></p>`)}
        ${!d.length&&b`<p><b>Aucune formule active</b></p>`}
        <button class="btn link" onClick=${()=>t("abonnement")}>Mon abonnement</button>
      </div>
    </section>

    <p class="news wide-12"><${pe} name="alert" size=${16} /><span>Le studio ferme le 25 décembre et le 1<sup>er</sup> janvier. Tous les autres cours sont maintenus.</span></p>
    ${i&&b`<${Yn} title=${i.title} onClose=${()=>s(null)}><${Li} state=${n} review=${i} member=${e} /><//>`}
  </div>`}var ma,Ru=Ue(()=>{mt();Lt();Ki();ps();ms();bt();fs();at();Bi();ti();Xh();Co();ma=({state:n,member:e,goal:t})=>{let i=K1(n,e,t);return b`<li class="goal">
    <div><b>${t.label}</b><span>${i.text}</span></div>
    <span class=${"meter"+(i.share>=1?" ok":"")} role="img" aria-label=${`${Math.round(i.share*100)} %`}><i style=${`width:${i.share*100}%`}></i></span>
  </li>`}});function Q1({timer:n,onDone:e}){let[t,i]=z(n.seconds);return ft(()=>{let s=Date.now()+n.seconds*1e3,r=setInterval(()=>{let a=Math.max(0,Math.round((s-Date.now())/1e3));i(a),a||(clearInterval(r),xe("Repos terminé : série suivante."),e())},250);return()=>clearInterval(r)},[n.key]),b`<div class="rest-timer" role="timer" aria-label="Temps de repos">
    <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" /><circle class="run" cx="20" cy="20" r="17" stroke-dasharray=${`${t/n.seconds*106.8} 106.8`} /></svg>
    <div><b>${o0(t)}</b><small>repos</small></div>
    <button class="btn ghost small" onClick=${e}>Passer</button>
  </div>`}function l0({state:n,member:e,to:t}){let i=Eu(n,e.id),[s,r]=z(i?.next.id),[a,o]=z(0),[l,c]=z({}),[u,d]=z(null),[h,m]=z(!1),[p,x]=z({rpe:7,note:""});if(!i)return b`<div class="page narrow"><h1>Ma séance</h1>
    <${_t} title="Pas encore de programme">Votre coach le construit après la première séance. Il apparaîtra ici, geste par geste.<//></div>`;let{program:f,week:v,done:y}=i,A=f.days.find(B=>B.id===s)||i.next,S=y.get(A.id),w=A.items[Math.min(a,A.items.length-1)],E=w&&Mt(w.exId),g=w?ii(f,w,v):0,_=w?Mi(f,w,v):0,I=B=>l[B.id]||{sets:[],load:Mi(f,B,v),reps:B.reps},M=(B,D)=>c({...l,[B.id]:{...I(B),...D}}),P=A.items.reduce((B,D)=>B+ii(f,D,v),0),C=A.items.reduce((B,D)=>B+I(D).sets.length,0),T=w&&eS(n,e.id,w.exId),O=w?(On(n,e.id).find(B=>B.exId===w.exId)?.points||[]).slice(-10):[],N=B=>{let D=I(w),Z=D.sets.includes(B);M(w,{sets:Z?D.sets.filter(F=>F!==B):[...D.sets,B]}),!Z&&D.sets.length+1<g?d({seconds:w.rest,key:`${w.id}-${B}-${Date.now()}`}):d(null)},q=()=>{let B=A.items.filter(F=>I(F).sets.length).map(F=>({exId:F.exId,sets:I(F).sets.length,reps:Math.max(0,Number(I(F).reps)||0),load:Math.max(0,Number(I(F).load)||0)})),D=new Map(On(n,e.id).map(F=>[F.exId,Xn(F.best,F.bestReps)])),Z=B.filter(F=>F.load&&D.has(F.exId)&&Xn(F.load,F.reps)>D.get(F.exId));ve(F=>{F.logs.push({id:Ee(F,"l"),memberId:e.id,programId:f.id,dayId:A.id,date:te(),week:v,items:B,rpe:Number(p.rpe),note:p.note.trim()}),si(F,"log",`${Re(e)} a terminé sa ${A.name.toLowerCase()} (effort ${p.rpe}/10)`,e.id)}),c({}),d(null),xe(Z.length?`Séance enregistrée, ${Z.length} record${Z.length>1?"s":""} battu${Z.length>1?"s":""} : ${Z.map(F=>Ut(Mt(F.exId)).toLowerCase()).join(", ")}.`:"Séance enregistrée.")},W=()=>{ve(B=>{B.logs=B.logs.filter(D=>D.id!==S.id)}),xe("Séance rouverte.")},K=B=>{r(B),o(0),c({}),d(null)};return b`<div class="page wide session-page">
    <header class="page-head with-tools"><div><h1>Ma séance</h1><p class="dim">${f.name} · semaine ${v} sur ${f.weeks}${f.deload&&v===4?", décharge":""} · environ ${_s(A)} min</p></div>
      <${Fi} label="Séance" value=${A.id} onChange=${K} tabs=${f.days.map(B=>[B.id,B.name+(y.has(B.id)?" ✓":"")])} />
    </header>
    <div class="guided">
      <ol class="steps" aria-label="Exercices">${A.items.map((B,D)=>{let Z=Mt(B.exId),F=S?S.items.find(oe=>oe.exId===B.exId)?.sets||0:I(B).sets.length;return b`<li><button aria-current=${D===a?"step":null} onClick=${()=>{o(D),d(null)}}>
          <${bi} move=${Z.move} muscles=${Z.primary} />
          <span><b>${Ut(Z)}</b><small>${Yh(f,B,v)}</small></span>
          <i class=${F>=ii(f,B,v)?"full":""}>${F}/${ii(f,B,v)}</i>
        </button></li>`})}</ol>

      <div class="demo">
        <${vi} move=${E.move} tempo=${h?.3:.75} />
        <div class="demo-tools">
          <p>${E.primary.map(B=>Qn[B]).join(", ")}</p>
          <button class="btn ghost small" aria-pressed=${h} onClick=${()=>m(!h)}>${h?"Vitesse réelle":"Au ralenti"}</button>
        </div>
      </div>

      <div class="doing">
        <h2>${Ut(E)}</h2>
        ${S?b`<section class="panel">
            <${xt} tone="ok">Faite le ${Ze(S.date)}<//>
            <ul class="rows plain">${S.items.map(B=>b`<li><span class="grow"><b>${Ut(Mt(B.exId))}</b></span><span class="num">${B.sets} × ${B.reps}${B.load?` · ${Xe(B.load,1)} kg`:""}</span></li>`)}</ul>
            ${S.note&&b`<blockquote>${S.note}</blockquote>`}
            <div class="actions start"><button class="btn ghost" onClick=${W}>Modifier cette séance</button><button class="btn" onClick=${()=>t("progres")}>Voir mes records</button></div>
          </section>`:b`<div class="advice">
            ${_>0?b`<p><b>${Xe(_,1)} kg</b><span>charge conseillée cette semaine${T?.load?`, ${_>T.load?"+":""}${Xe(_-T.load,1)} kg depuis le ${Ze(T.date)}`:""}</span></p>`:b`<p><b>${w.reps} ${xr(E)}</b><span>au poids du corps${T?`, ${T.reps} le ${Ze(T.date)}`:""}</span></p>`}
          </div>
          <div class="actual">
            ${w.load>0&&b`<label><span>Charge (kg)</span><input class="input" type="number" inputmode="decimal" min="0" step="0.5" value=${I(w).load} onInput=${B=>M(w,{load:B.target.value})} /></label>`}
            <label><span>Par série (${xr(E)})</span><input class="input" type="number" inputmode="numeric" min="0" value=${I(w).reps} onInput=${B=>M(w,{reps:B.target.value})} /></label>
          </div>
          <ul class="sets">${Array.from({length:g},(B,D)=>{let Z=I(w).sets.includes(D);return b`<li><button role="checkbox" aria-checked=${Z} onClick=${()=>N(D)}><span class="box"><${pe} name="check" size=${18} /></span>Série ${D+1}<em>${I(w).reps} ${xr(E)}${w.load>0?` × ${Xe(Number(I(w).load),1)} kg`:""}</em></button></li>`})}</ul>
          ${u?b`<${Q1} timer=${u} onDone=${()=>d(null)} key=${u.key} />`:b`<p class="dim">Repos de ${o0(w.rest)} entre les séries, lancé dès qu’une série est cochée.</p>`}`}
        <div class="pager-ex">
          <button class="btn ghost" disabled=${a===0} onClick=${()=>{o(a-1),d(null)}}><${pe} name="left" size=${16} />Précédent</button>
          <span>${a+1} sur ${A.items.length}</span>
          <button class="btn ghost" disabled=${a>=A.items.length-1} onClick=${()=>{o(a+1),d(null)}}>Suivant<${pe} name="right" size=${16} /></button>
        </div>
      </div>
    </div>

    <div class="guided-foot">
      <section class="panel">
        <h3>Les trois repères</h3>
        <ol class="cues">${E.cues.map(B=>b`<li>${B}</li>`)}</ol>
        <p><b>À éviter.</b> ${E.error}</p>
        <p><b>Respiration.</b> ${E.breath}</p>
      </section>
      <section class="panel">
        <h3>${O.length>1?"Vos dernières charges":"Votre historique sur ce geste"}</h3>
        ${O.length>1?b`<${vr} points=${O.map(B=>({x:Ze(B.date),y:B.load,title:`${qe(B.date)} : ${Xe(B.load,1)} kg × ${B.reps}`}))} label=${`Charges, ${Ut(E)}`} />`:b`<p class="dim">${T?`Dernière fois le ${Ze(T.date)} : ${T.sets} × ${T.reps}.`:"Première fois : allez-y léger et notez vos sensations."}</p>`}
      </section>
      ${!S&&b`<section class="panel finish-card">
        <h3>Terminer la séance</h3>
        <div class="progress"><i style=${`width:${C/P*100}%`}></i></div>
        <p class="dim">${C} série${C>1?"s":""} sur ${P} cochée${C>1?"s":""}</p>
        <label class="range"><span>Effort ressenti <b>${p.rpe}/10</b></span><input type="range" min="1" max="10" value=${p.rpe} onInput=${B=>x({...p,rpe:B.target.value})} /></label>
        <label class="field"><span>Un mot pour le coach (facultatif)</span><textarea rows="2" maxlength="200" value=${p.note} onInput=${B=>x({...p,note:B.target.value})}></textarea></label>
        <button class="btn big" disabled=${!C} onClick=${q}>Terminer la séance</button>
      </section>`}
    </div>
  </div>`}var xr,Ut,Yh,o0,eS,_r=Ue(()=>{mt();Lt();Ki();ps();qt();bt();ti();at();Co();xr=n=>n.name.endsWith("(s)")?"s":n.name.endsWith("(m)")?"m":n.name.endsWith("(min)")?"min":"rép.",Ut=n=>n.name.replace(/ \((s|m|min)\)$/,""),Yh=(n,e,t)=>{let i=Mt(e.exId),s=Mi(n,e,t);return`${ii(n,e,t)} × ${e.reps} ${xr(i)}${s?` à ${Xe(s,1)} kg`:""}`},o0=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;eS=(n,e,t)=>{for(let i of n.logs.filter(s=>s.memberId===e).sort((s,r)=>r.date.localeCompare(s.date))){let s=i.items.find(r=>r.exId===t);if(s)return{...s,date:i.date}}return null}});function Zh(n){let e=te(),t=qh(n).sessions.map(s=>({...s,taken:s.present.length+s.absent.length+s.guests,came:s.present.length+s.guests})),i=new Map;for(let s of n.bookings)el.has(s.status)&&i.set(s.sessionId,[...i.get(s.sessionId)||[],s]);for(let s of n.sessions){if(s.date>=e)continue;let r=i.get(s.id)||[];t.push({...s,taken:r.length,came:r.filter(a=>a.status!=="absent").length})}return t}function c0(n,e=12){let t=Zh(n),i=new Map,s=r=>i.get(r)||i.set(r,{month:r,revenue:0,visits:0,seats:0,taken:0,classes:0,joined:0,left:0}).get(r);for(let r of n.invoices)r.paidAt&&(s($o(r.paidAt)).revenue+=r.amount);for(let r of t){let a=s($o(r.date));a.visits+=r.came,a.seats+=r.capacity,a.taken+=r.taken,a.classes++}for(let r of n.members)s($o(r.since)).joined++,r.former&&s($o(r.former.on)).left++;return jh(e).map(r=>{let a=`${Number(r.slice(0,4))-1}${r.slice(4)}`,o=s(r),l=i.get(a);return{...o,fill:o.seats?o.taken/o.seats:0,last:l?{...l,fill:l.seats?l.taken/l.seats:0}:null}})}function u0(n,e,t=te()){let i=new Map;for(let s of n.invoices)s.paidAt&&s.paidAt>=e&&s.paidAt<=t&&i.set(s.label,(i.get(s.label)||0)+s.amount);return[...i].map(([s,r])=>({label:s,value:r})).sort((s,r)=>r.value-s.value)}function d0(n,e=12){let t=re(vt(te()),-7*e),i=Ro.map(()=>Array.from({length:7},()=>({taken:0,seats:0,n:0})));for(let s of Zh(n)){if(s.date<t)continue;let r=Ro.findIndex(o=>Rt(s.time)>=o[1]&&Rt(s.time)<o[2]),a=i[r][Aa(s.date)-1];a.taken+=s.taken,a.seats+=s.capacity,a.n++}return i}function Iu(n,e,t){let i=Zh(n).filter(s=>s.date>=e&&s.date<=t);return n.coaches.map(s=>{let r=i.filter(l=>l.coachId===s.id),a=ct(r,l=>l.capacity),o=ct(r,l=>l.taken);return{coach:s,classes:r.length,hours:ct(r,l=>l.dur||60)/60,taken:o,fill:a?o/a:0,referents:n.members.filter(l=>l.coachId===s.id&&!l.former).length}})}function Os(n){let e=te(),t=[];for(let s of n.members){if(s.former)continue;let r=pi(n,s.id),a=n.invoices.filter(d=>d.memberId===s.id&&Wt(d)==="late");if(a.length&&t.push({m:s,kind:"late",label:"Facture en retard",detail:`${a.length>1?a.length+" factures":a[0].number}, échue depuis ${sl(a[0])} jours`,weight:1}),!r)continue;if(r.plan.id==="essai"){t.push({m:s,kind:"trial",label:"Essai sans formule",detail:"Venu essayer, pas encore de proposition.",weight:2});continue}let o=Tn(n,s.id),l=br(o),c=l?zt(l,e):zt(s.since,e),u=n.bookings.some(d=>d.memberId===s.id&&d.status==="booked"&&U(n.sessions,d.sessionId)?.date>=e);c>n.settings.inactiveDays&&!u?t.push({m:s,kind:"away",label:"Ne vient plus",detail:l?`Dernière séance il y a ${c} jours`:`Aucune séance en ${c} jours`,weight:3,away:c}):r.plan.perWeek===2&&zt(s.since,e)>30&&Jn(o,re(e,-28),e)<=3&&t.push({m:s,kind:"slow",label:"Sous son rythme",detail:`${Jn(o,re(e,-28),e)} séances en quatre semaines sur un abonnement de 8`,weight:5}),!r.unlimited&&!r.weekly&&r.left<=n.settings.lowCredits&&t.push({m:s,kind:"low",label:"Carnet bientôt fini",detail:`${r.left} séance${r.left>1?"s":""} sur ${r.total}`,weight:4,left:r.left})}let i=new Set;return t.sort((s,r)=>s.weight-r.weight||s.m.last.localeCompare(r.m.last)).filter(s=>!i.has(s.m.id)&&i.add(s.m.id))}function p0(n,e=12){let t=r=>Re(U(n.members,r)),i=re(te(),-10);return[...n.journal,...n.invoices.filter(r=>r.paidAt&&r.paidAt>=i).map(r=>({at:`${r.paidAt} 09:00`,kind:"money",text:`${t(r.memberId)} : ${r.number} réglée`,memberId:r.memberId,amount:r.amount})),...n.messages.filter(r=>r.from==="member"&&r.at.slice(0,10)>=i).map(r=>({at:r.at,kind:"message",text:`${t(r.memberId)} a écrit : « ${r.topic||"message"} »`,memberId:r.memberId})),...n.requests.filter(r=>r.at.slice(0,10)>=i).map(r=>({at:r.at,kind:"request",text:`${r.first} ${r.last} a demandé un essai`,path:"/gestion/demandes/"+r.id}))].sort((r,a)=>a.at.localeCompare(r.at)).slice(0,e)}var $o,jh,Ro,h0,yr=Ue(()=>{at();bt();fs();$o=n=>n.slice(0,7),jh=(n,e=te())=>Array.from({length:n},(t,i)=>$o($t(e.slice(0,8)+"01",i-n+1)));Ro=[["7 h",0,600],["9 h – 11 h",600,720],["Midi",720,900],["17 h – 18 h",900,1110],["18 h 30",1110,1155],["19 h et après",1155,1440]];h0=(n,e)=>n.base+e*n.rate});function Jh({state:n,memberId:e}){let t=On(n,e),[i,s]=z(null),r=t.find(u=>u.exId===i)||t[0];if(!r)return b`<${_t} title="Pas encore de record">Terminez une première séance avec des charges pour suivre la progression.<//>`;let a=Mt(r.exId),o=zt(r.points[0].date,te())>300,l=r.points.map(u=>({x:o?qe(u.date):Ze(u.date),y:u.est,title:`${qe(u.date)} : ${Xe(u.load,1)} kg × ${u.reps}`})),c=l.length>1?l.at(-1).y-l[0].y:0;return b`<div class="records">
    <ul class="record-list">${t.map(u=>b`<li><button aria-pressed=${u.exId===r.exId} onClick=${()=>s(u.exId)}>
      <${bi} move=${Mt(u.exId).move} muscles=${Mt(u.exId).primary} />
      <span class="grow"><b>${Ut(Mt(u.exId))}</b><small>${Ze(u.bestDate)} · ${Xe(u.best,1)} kg × ${u.bestReps}</small></span>
      <b class="big-num">${Xe(Xn(u.best,u.bestReps),1)}<small> kg</small></b></button></li>`)}</ul>
    <section class="panel">
      <header class="panel-head"><h3>${Ut(a)}</h3><span class=${c>=0?"gain":"dim"}>${c>=0?"+":""}${Xe(c,1)} kg depuis le ${qe(r.points[0].date)}</span></header>
      <${vr} points=${l} label=${`Progression du maximum estimé, ${Ut(a)}`} />
      <p class="dim">Maximum estimé sur une répétition, calculé à partir de vos séries (formule d’Epley).</p>
      <table class="data"><thead><tr><th>Date</th><th>Charge</th><th>Répétitions</th><th>Estimé</th></tr></thead>
        <tbody>${[...r.points].reverse().slice(0,6).map(u=>b`<tr><td>${qe(u.date)}</td><td>${Xe(u.load,1)} kg</td><td>${u.reps}</td><td>${Xe(u.est,1)} kg</td></tr>`)}</tbody></table>
    </section>
  </div>`}function Io({state:n,memberId:e}){let t=Cu(n,e),i=te();return t.length?b`<ol class="cycles">${t.map(s=>{let a=re(s.start,s.weeks*7-1)<i?"done":s.start>i?"next":"now";return b`<li class=${a}><span>${a==="now"?"En cours":a==="next"?"À venir":"Terminé"}</span><b>${s.name}</b><p>${s.focus}</p><small>${Ze(s.start)} ${s.start.slice(0,4)} · ${s.weeks} semaines</small></li>`})}</ol>`:b`<p class="dim">Aucun cycle planifié pour l’instant.</p>`}function Kh({state:n,member:e}){let t=e.measures||[],[i,s]=z({weight:"",waist:"",test:""}),[r,a]=z(""),o=e.test||{label:"Test",unit:""},l=u=>{u.preventDefault();let d={weight:Number(String(i.weight).replace(",",".")),waist:Number(String(i.waist).replace(",",".")),test:Number(String(i.test).replace(",","."))};if(!(d.weight>30&&d.weight<250))return a("Indiquez un poids entre 30 et 250 kg.");if(!(d.waist>40&&d.waist<200))return a("Indiquez un tour de taille entre 40 et 200 cm.");if(i.test===""||!Number.isFinite(d.test))return a(`Indiquez le résultat : ${o.label.toLowerCase()}.`);ve(h=>{let m=U(h.members,e.id);m.measures=[...(m.measures||[]).filter(p=>p.date!==te()),{date:te(),...d}]}),s({weight:"",waist:"",test:""}),a(""),xe("Mesures enregistrées.")},c=[["weight","Poids","kg"],["waist","Tour de taille","cm"],["test",o.label,o.unit]];return b`<div class="measures">
    ${t.length>0&&c.map(([u,d,h])=>{let m=t.at(-1)[u]-t[0][u];return b`<section class="panel"><header class="panel-head"><h3>${d}</h3><span class="num">${Xe(t.at(-1)[u],1)} ${h} <small class="dim">${m>0?"+":""}${Xe(m,1)}</small></span></header>
        <${vr} points=${t.map(p=>({x:Ze(p.date),y:p[u],title:`${qe(p.date)} : ${Xe(p[u],1)} ${h}`}))} unit=${h} label=${d} /></section>`})}
    <form class="panel" onSubmit=${l} noValidate>
      <h3>Ajouter les mesures du jour</h3>
      ${[["weight","Poids (kg)"],["waist","Tour de taille (cm)"],["test",`${o.label} (${o.unit})`]].map(([u,d])=>b`<label class="field"><span>${d}</span><input type="text" inputmode="decimal" value=${i[u]} onInput=${h=>s({...i,[u]:h.target.value})} /></label>`)}
      ${r&&b`<p class="form-error" role="alert">${r}</p>`}
      <button class="btn" type="submit">Enregistrer</button>
      <p class="dim">Visibles par vous et votre coach seulement.</p>
    </form>
  </div>`}function Qh({state:n,member:e}){let t=n.reviews.filter(l=>l.memberId===e.id).sort((l,c)=>c.month.localeCompare(l.month)),[i,s]=z(null),[r,a]=z(!1),o=t.find(l=>l.id===i)||t[0];return o?b`<div class="split">
    <ul class="picker">${t.map(l=>b`<li><button aria-pressed=${l.id===o.id} onClick=${()=>s(l.id)}><b>${l.title}</b><small>${l.text.slice(0,70)}…</small></button></li>`)}</ul>
    <section class="panel paper"><${Li} state=${n} review=${o} member=${e} />
      <div class="actions start"><button class="btn ghost" onClick=${()=>a(!0)}>Ouvrir pour imprimer</button></div>
    </section>
    ${r&&b`<${Yn} title=${o.title} onClose=${()=>a(!1)}><${Li} state=${n} review=${o} member=${e} /><//>`}
  </div>`:b`<${_t} title="Pas encore de bilan">Le premier arrive après un mois d’entraînement.<//>`}function ep({state:n,member:e}){let t=Tn(n,e.id),[i,s]=z(""),[r,a]=z(""),[o,l]=z(12),c=te(),u=jh(12),d=t.filter(p=>(!i||p.typeId===i)&&(!r||p.date.startsWith(r))),h=t.filter(p=>p.status==="present"),m=Jn(t,re(c,-365),c);return b`<div class="history">
    <section class="panel span">
      <header class="panel-head"><h3>Un an au studio</h3><span class="dim">${qn(m,"séance")} sur douze mois, ${h.length} depuis le ${qe(e.since)}</span></header>
      <${_u} visits=${t} from=${re(vt(c),-364)} to=${c} label=${`${m} séances sur douze mois`} />
    </section>
    <section class="panel">
      <header class="panel-head"><h3>Par mois</h3>${r&&b`<button class="btn link" onClick=${()=>a("")}>Tous les mois</button>`}</header>
      <${xu} label="Séances suivies par mois" picked=${r} onPick=${p=>a(p===r?"":p)} items=${u.map(p=>({id:p,label:wr(p+"-15"),title:Kn(p+"-15"),value:h.filter(x=>x.date.startsWith(p)).length}))} />
      <ul class="rows plain">${n.types.map(p=>b`<li><span class="grow">${p.name}</span><span class="num">${h.filter(x=>x.typeId===p.id).length}</span></li>`)}</ul>
    </section>
    <section class="panel">
      <header class="panel-head"><h3>${r?Ke(Kn(r+"-15")):"Toutes les séances"}</h3><span class="dim">${d.length}</span></header>
      <div class="chips small" role="group" aria-label="Type de cours"><button aria-pressed=${!i} onClick=${()=>s("")}>Tous</button>${n.types.map(p=>b`<button aria-pressed=${i===p.id} onClick=${()=>s(p.id)}>${p.name}</button>`)}</div>
      <ul class="rows plain">${d.slice(0,o).map(p=>b`<li><span class="grow"><b>${U(n.types,p.typeId).name}</b><small>${Ke(Wn(p.date))} ${p.date.slice(0,4)} à ${ze(p.time)} · ${U(n.coaches,p.coachId).first}</small></span>
        <${xt} tone=${p.status==="present"?"ok":"bad"}>${p.status==="present"?"présent":p.status==="late"?"hors délai":"absent"}<//></li>`)}</ul>
      ${!d.length&&b`<p class="dim">Aucune séance avec ces filtres.</p>`}
      ${d.length>o&&b`<button class="btn ghost" onClick=${()=>l(o+20)}>Voir plus</button>`}
    </section>
  </div>`}function f0({state:n,member:e}){let[t,i]=z(On(n,e.id).length?"records":"objectifs");return b`<div class="page">
    <header class="page-head with-tools"><div><h1>Mes progrès</h1><p class="dim">Objectif : ${e.goal.toLowerCase()}</p></div>
      <${Fi} label="Progrès" value=${t} onChange=${i} tabs=${[["records","Records"],["objectifs","Objectifs et cycles"],["mesures","Mesures"],["bilans","Bilans"],["historique","Historique"]]} />
    </header>
    ${t==="records"&&b`<${Jh} state=${n} memberId=${e.id} />`}
    ${t==="objectifs"&&b`<div class="stack">
      <section class="panel"><h3>Objectifs</h3><ul class="goals big">${(e.goals||[]).map(s=>b`<${ma} state=${n} member=${e} goal=${s} />`)}</ul>
        ${!e.goals?.length&&b`<p class="dim">Vos objectifs seront fixés avec votre coach au premier bilan.</p>`}</section>
      <section class="panel"><h3>Cycles d’entraînement</h3><${Io} state=${n} memberId=${e.id} /></section></div>`}
    ${t==="mesures"&&b`<${Kh} state=${n} member=${e} />`}
    ${t==="bilans"&&b`<${Qh} state=${n} member=${e} />`}
    ${t==="historique"&&b`<${ep} state=${n} member=${e} />`}
  </div>`}var Po=Ue(()=>{mt();Lt();Ki();ps();ms();qt();bt();ti();fs();yr();at();_r();Ru();Co()});function sS({routine:n,onClose:e}){let[t,i]=z(0),[s,r]=z(n.steps[0][2]),[a,o]=z(!0),l=n.steps[t];return ft(()=>{r(l[2])},[t,n.id]),ft(()=>{if(!a)return;let c=setInterval(()=>r(u=>Math.max(0,u-1)),1e3);return()=>clearInterval(c)},[a,t]),ft(()=>{s>0||(t<n.steps.length-1?i(t+1):(o(!1),xe("Routine terminée.")))},[s]),b`<section class="player">
    <${vi} move=${l[0]} tempo=${.22} cue=${!1} />
    <div class="player-text">
      <p class="dim">${n.name} · ${t+1} sur ${n.steps.length}</p>
      <h2>${l[1]}</h2>
      <p>${l[3]}</p>
      <p class="count-big" role="timer">${s} s</p>
      <div class="actions start">
        <button class="btn" onClick=${()=>o(!a)}><${pe} name=${a?"pause":"play"} size=${16} />${a?"Pause":"Reprendre"}</button>
        <button class="btn ghost" onClick=${()=>t<n.steps.length-1?i(t+1):e()}>${t<n.steps.length-1?"Étape suivante":"Terminer"}</button>
        <button class="btn link" onClick=${e}>Fermer</button>
      </div>
    </div>
  </section>`}function m0({state:n,member:e}){let t=n.checkins.filter(h=>h.memberId===e.id).sort((h,m)=>h.date.localeCompare(m.date)),i=t.find(h=>h.date===te()),[s,r]=z(i||{sleep:3,sore:2,energy:3,note:""}),[a,o]=z(null),l=U(n.coaches,e.coachId),c=h=>{h.preventDefault(),ve(m=>{m.checkins=m.checkins.filter(p=>!(p.memberId===e.id&&p.date===te())),m.checkins.push({id:Ee(m,"k"),memberId:e.id,date:te(),sleep:Number(s.sleep),sore:Number(s.sore),energy:Number(s.energy),note:s.note.trim()})}),xe(`Envoyé à ${l.first}.`)},u=i&&(i.sore>=4||i.sleep<=2),d=(e.health||[]).filter(h=>h.active);return b`<div class="page">
    <header class="page-head"><h1>Récupération</h1><p class="dim">Trente secondes pour dire où vous en êtes : ${l.first} ajuste la séance.</p></header>
    ${a&&b`<${sS} routine=${a} onClose=${()=>o(null)} key=${a.id} />`}
    <div class="recover-grid">
      <form class="panel" onSubmit=${c}>
        <h3>Comment ça va aujourd’hui ?</h3>
        ${nS.map(([h,m,p,x])=>b`<label class="range"><span>${m} <b>${s[h]}/5</b></span><input type="range" min="1" max="5" value=${s[h]} onInput=${f=>r({...s,[h]:f.target.value})} /><small><i>${p}</i><i>${x}</i></small></label>`)}
        <label class="field"><span>Une douleur, une remarque</span><textarea rows="2" maxlength="200" value=${s.note} onInput=${h=>r({...s,note:h.target.value})}></textarea></label>
        <button class="btn" type="submit">${i?"Mettre à jour":"Envoyer au coach"}</button>
        ${u&&b`<p class="why">Nuit courte ou grosses courbatures : gardez dix pour cent de marge sur les charges aujourd’hui.</p>`}
      </form>
      <section class="panel">
        <h3>Vos dernières réponses</h3>
        ${t.length>1?b`<p class="dim">Énergie</p><${vr} points=${t.map(h=>({x:Ze(h.date),y:h.energy,title:`${Ke(It(h.date))} : énergie ${h.energy}/5`}))} unit="sur 5" range=${[1,5]} label="Énergie ressentie" />`:""}
        <ul class="rows plain">${[...t].reverse().slice(0,5).map(h=>b`<li><span class="grow"><b>${Ke(It(h.date))}</b><small>sommeil ${h.sleep} · courbatures ${h.sore} · énergie ${h.energy}${h.note?` · ${h.note}`:""}</small></span></li>`)}</ul>
        ${!t.length&&b`<p class="dim">Aucune réponse pour l’instant.</p>`}
      </section>
      <section class="panel">
        <h3>Ce que ${l.first} prend en compte</h3>
        ${d.length?b`<ul class="care">${d.map(h=>b`<li><b>${h.zone}</b><p>${h.title}</p><small>${h.precaution}</small></li>`)}</ul>`:b`<p class="dim">Aucune précaution particulière. Signalez toute douleur depuis votre profil ou le champ ci-contre.</p>`}
      </section>
    </div>

    <h2 class="section-title">Routines de mobilité</h2>
    <ul class="routines">${tS.map(h=>b`<li class=${a?.id===h.id?"on":""}>
      <div class="routine-figs">${h.steps.slice(0,3).map(m=>b`<${bi} move=${m[0]} />`)}</div>
      <h3>${h.name}</h3><p>${h.when}</p>
      <ul>${h.steps.map(m=>b`<li><span>${m[1]}</span><em>${m[2]} s</em></li>`)}</ul>
      <button class="btn ghost" onClick=${()=>{o(h),window.scrollTo(0,0)}}><${pe} name="play" size=${15} />Suivre, ${Math.round(h.steps.reduce((m,p)=>m+p[2],0)/60)} min</button>
    </li>`)}</ul>

    <h2 class="section-title">Les conseils du moment</h2>
    <ul class="tips">${iS.map(([h,m])=>b`<li><b>${h}</b><p>${m}</p></li>`)}</ul>
  </div>`}var tS,nS,iS,g0=Ue(()=>{mt();Lt();Ki();ps();qt();bt();at();tS=[{id:"hips",name:"Hanches et bas du dos",when:"Avant un soulevé, ou après une journée assise",steps:[["squat","Squat profond tenu",45,"Talons au sol, coudes qui écartent les genoux."],["lunge","Fente longue",40,"Bassin vers l’avant, fessier arrière serré. Changez de côté à mi-temps."],["thrust","Pont fessier lent",40,"Montez vertèbre après vertèbre."],["plank","Gainage respiré",30,"Expirations longues."]]},{id:"run",name:"Après la course",when:"Dans l’heure qui suit une sortie",steps:[["calf","Mollets en descente lente",40,"Trois secondes pour redescendre."],["lunge","Fléchisseurs de hanche",40,"Sans cambrer."],["squat","Accroupi relâché",30,"Laissez le poids descendre."]]},{id:"desk",name:"Épaules et nuque",when:"Au milieu d’une journée d’écran",steps:[["row","Omoplates qui se rapprochent",40,"Coudes vers l’arrière, nuque longue."],["press","Bras vers le plafond",30,"Côtes rentrées."],["pull","Suspension passive",20,"Ou les mains posées en haut d’une porte."]]},{id:"sleep",name:"Avant de dormir",when:"Les soirs de grosse séance",steps:[["squat","Accroupi et respiration",40,"Quatre temps à l’inspiration, six à l’expiration."],["thrust","Pont relâché",40,"Sans forcer en haut."],["plank","Dos rond, dos creux",40,"Au rythme du souffle."]]}],nS=[["sleep","Sommeil","très mauvais","excellent"],["sore","Courbatures","aucune","très fortes"],["energy","Énergie","à plat","en forme"]],iS=[["Courir par temps froid","Couvrez mains et oreilles, allongez l’échauffement de cinq minutes et commencez lentement."],["Repas de fête et entraînement","Une séance tranquille le lendemain vaut mieux qu’une séance punitive. Buvez, dormez, reprenez."],["Courbatures","Elles culminent à quarante-huit heures. Marcher ou pédaler doucement les fait passer plus vite que le repos complet."]]});function aS({state:n,id:e,onClose:t}){let[i,s]=z("Carte"),r=U(n.invoices,e),a=()=>{ve(o=>{Er(o,e,i),si(o,"money",`${Re(U(o.members,r.memberId))} a réglé ${r.number}`,r.memberId)}),t(),xe("Paiement simulé enregistré. Aucune somme n’a été prélevée.")};return b`<${wt} title="Régler la facture" onClose=${t}>
    <p class="pay-amount">${Ne(r.amount)}</p>
    <p>${r.label} · ${r.number}</p>
    <${me} label="Moyen de paiement"><select value=${i} onChange=${o=>s(o.target.value)}>${["Carte","Virement","Prélèvement"].map(o=>b`<option value=${o}>${o}</option>`)}</select><//>
    <p class="simulated"><${pe} name="alert" size=${18} /> Paiement simulé : aucune carte n’est demandée et aucune somme n’est prélevée.</p>
    <div class="actions"><button class="btn ghost" onClick=${t}>Plus tard</button><button class="btn" onClick=${a}>Simuler le paiement</button></div>
  <//>`}function v0({state:n,member:e,to:t}){let[i,s]=z(null),[r,a]=z(null),[o,l]=z(null),[c,u]=z(""),[d,h]=z(!1),m=te(),p=n.invoices.filter(M=>M.memberId===e.id).sort((M,P)=>P.issued.localeCompare(M.issued)),x=p.filter(M=>!M.paidAt),f=ni(n,e.id).map(M=>Ni(n,M)),v=f.find(M=>M.plan.kind==="abo")||f[0],y=Jn(Tn(n,e.id),re(m,-28),m)/4,A=n.programs.find(M=>M.memberId===e.id),S=n.reviews.filter(M=>M.memberId===e.id).sort((M,P)=>P.month.localeCompare(M.month)),w=ct(p.filter(M=>M.paidAt&&M.paidAt>=re(m,-365)),M=>M.amount),E=v?.plan.kind==="abo"?[1,2,3].map(M=>{let P=$t(v.ms.start,M);for(;P<=m;)P=$t(P,1);return P}):[],g=async()=>{let M=U(n.plans,c);M&&await gn({title:"Changer de formule",text:`Demander « ${M.name} » à ${Ne(M.price)}${M.kind==="abo"?" par mois":""} ? Le studio vous confirme le changement, rien n’est prélevé maintenant.`,ok:"Envoyer la demande"})&&(ve(P=>{P.messages.push({id:Ee(P,"x"),memberId:e.id,topic:"Abonnement",from:"member",text:`Je souhaite passer à la formule « ${M.name} ».`,at:en(),read:!1})}),u(""),xe("Demande envoyée. La réponse arrivera dans vos messages."))},_=[["contract","Contrat d’inscription",`signé le ${qe(e.since)}`],e.questionnaire&&["health","Questionnaire de santé",`rempli le ${qe(e.questionnaire)}`],A&&["program",A.name,"programme en cours"],...S.slice(0,3).map(M=>["review:"+M.id,M.title,`du ${qe(M.date)}`])].filter(Boolean),I=()=>{if(o==="contract")return["Contrat d’inscription",b`<${Su} state=${n} member=${e} />`];if(o==="health")return["Questionnaire de santé",b`<${Tu} state=${n} member=${e} />`];if(o==="program")return[A.name,b`<${ks} state=${n} program=${A} member=${e} />`];let M=U(n.reviews,o.slice(7));return[M.title,b`<${Li} state=${n} review=${M} member=${e} />`]};return b`<div class="page">
    <header class="page-head"><h1>Abonnement et factures</h1><p class="dim">${Ne(w)} réglés sur douze mois${x.length?` · ${Ne(ct(x,M=>M.amount))} à régler`:" · rien à régler"}</p></header>
    <div class="bill-grid">
      <section class="panel formula-big">
        ${v?b`
          <${i0} value=${v.unlimited?1:v.left} total=${v.unlimited?1:v.total} label=${v.label} size=${150}><b>${v.unlimited?"∞":v.left}</b><small>${v.unlimited?"illimité":v.weekly?"cette semaine":v.left>1?"restantes":"restante"}</small><//>
          <div><h2>${v.plan.name}</h2><p>${Ne(v.plan.price)}${v.plan.kind==="abo"?" par mois":""}</p>
            <p class="dim">${v.plan.note}</p>
            <p>${v.plan.kind==="abo"?`Prochaine reconduction le ${It(E[0])}.`:v.left&&y>0?`À votre rythme de ${y.toFixed(1).replace(".",",")} séance par semaine, le carnet durera jusqu’au ${It(re(m,Math.min(zt(m,v.ms.end),Math.round(v.left/y*7))))}.`:`Valable jusqu’au ${It(v.ms.end)}.`}</p>
          </div>`:b`<div><h2>Aucune formule active</h2><p class="dim">Choisissez-en une ci-contre : le studio l’ouvre et vous envoie la facture.</p></div>`}
      </section>

      <section class="panel">
        <h3>${E.length?"Prochaines échéances":"Changer de formule"}</h3>
        ${E.length>0&&b`<ol class="schedule">${E.map(M=>b`<li><span>${Ke(It(M))}</span><b>${Ne(v.plan.price)}</b><small>prélèvement simulé</small></li>`)}</ol>`}
        <div class="add-row"><${me} label="Demander une autre formule"><select value=${c} onChange=${M=>u(M.target.value)}><option value="">Choisir…</option>${n.plans.filter(M=>M.price>0&&!M.hidden&&M.id!==v?.plan.id).map(M=>b`<option value=${M.id}>${M.name} · ${Ne(M.price)}</option>`)}</select><//>
          <button class="btn ghost" disabled=${!c} onClick=${g}>Demander</button></div>
      </section>

      <section class="panel invoices-panel">
        <header class="panel-head"><h3>Factures et reçus</h3><span class="dim">${p.length}</span></header>
        ${p.length?b`<table class="data"><thead><tr><th>Date</th><th>Numéro</th><th>Objet</th><th class="r">Total TTC</th><th>Statut</th><th><span class="sr">Actions</span></th></tr></thead>
          <tbody>${p.slice(0,d?99:10).map(M=>b`<tr>
            <td data-l="Date">${qe(M.issued)}</td><td data-l="Numéro">${M.number}</td><td data-l="Objet">${M.label}</td><td class="r" data-l="Total">${Ne(M.amount)}</td>
            <td data-l="Statut"><${Lo} invoice=${M} /></td>
            <td class="r"><button class="btn ghost small" aria-label=${`Voir la facture ${M.number}`} onClick=${()=>s(M.id)}>${M.paidAt?"Reçu":"Voir"}</button>${M.paidAt?"":b`<button class="btn small" onClick=${()=>a(M.id)}>Payer</button>`}</td></tr>`)}</tbody></table>
          ${p.length>10&&b`<button class="btn link" onClick=${()=>h(!d)}>${d?"Réduire":`Voir les ${p.length-10} plus anciennes`}</button>`}`:b`<${_t} title="Aucune facture">La séance d’essai est offerte.<//>`}
      </section>

      <section class="panel">
        <h3>Mes documents</h3>
        <ul class="rows">${_.map(([M,P,C])=>b`<li><button onClick=${()=>l(M)}><span class="mark"><${pe} name="file" size=${17} /></span><span class="grow"><b>${P}</b><small>${C}</small></span><${pe} name="right" size=${16} /></button></li>`)}</ul>
        <button class="btn link" onClick=${()=>t("profil")}>Questions sur la facturation</button>
      </section>
    </div>
    ${i&&b`<${Yn} title=${"Facture "+U(n.invoices,i).number} onClose=${()=>s(null)}><${Mu} state=${n} invoice=${U(n.invoices,i)} member=${e} /><//>`}
    ${r&&b`<${aS} state=${n} id=${r} onClose=${()=>a(null)} />`}
    ${o&&b`<${Yn} title=${I()[0]} onClose=${()=>l(null)}>${I()[1]}<//>`}
  </div>`}var rS,Lo,Pu=Ue(()=>{mt();Lt();ps();ms();qt();bt();fs();at();rS={paid:"ok",open:"warn",late:"bad"},Lo=({invoice:n})=>{let e=Wt(n);return b`<${xt} tone=${rS[e]}>${Ar[e]}<//>`}});function Du(n,e){let t=new Map;for(let i of n.messages){if(i.memberId!==e)continue;let s=i.topic||"Studio";t.has(s)||t.set(s,[]),t.get(s).push(i)}return[...t].map(([i,s])=>({topic:i,list:s.sort((r,a)=>r.at.localeCompare(a.at))})).sort((i,s)=>s.list.at(-1).at.localeCompare(i.list.at(-1).at))}function ga({state:n,memberId:e,topic:t,side:i,author:s}){let[r,a]=z(""),[o,l]=z(null),c=jt(null),u=n.messages.filter(f=>f.memberId===e&&(f.topic||"Studio")===t).sort((f,v)=>f.at.localeCompare(v.at)),d=u.filter(f=>!f.read&&Lu(i,f)).length,h=U(n.members,e);ft(()=>{d&&ve(f=>f.messages.forEach(v=>{v.memberId===e&&(v.topic||"Studio")===t&&Lu(i,v)&&(v.read=!0)}))},[d,e,t]),ft(()=>{c.current&&(c.current.scrollTop=c.current.scrollHeight)},[u.length,t]);let m=f=>{f.preventDefault(),r.trim()&&(ve(v=>{v.messages.push({id:Ee(v,"x"),memberId:e,topic:t,from:i==="member"?"member":"coach",coachId:s||h.coachId,text:r.trim(),at:en(),read:!1})}),a(""))},p=f=>f.from==="member"?h.first:f.from==="studio"?"Le studio":U(n.coaches,f.coachId||h.coachId)?.first,x=f=>f.kind==="bilan"?n.reviews.filter(v=>v.memberId===e).sort((v,y)=>y.month.localeCompare(v.month))[0]:n.programs.find(v=>v.memberId===e);return b`<div class="thread">
    <div class="bubbles" ref=${c}>
      ${u.map((f,v)=>b`<div class=${"bubble"+(Lu(i,f)?"":" mine")}>
        <b>${p(f)}</b><p>${f.text}</p>
        ${f.file&&x(f.file)&&b`<button class="attach" onClick=${()=>l(f.file)}><${pe} name="file" size=${16} />${f.file.label}</button>`}
        <small>${Ze(f.at.slice(0,10))} à ${ze(f.at.slice(11))}${!Lu(i,f)&&v===u.length-1?f.read?" · lu":" · envoyé":""}</small></div>`)}
    </div>
    <form class="composer" onSubmit=${m}>
      <input class="input" value=${r} onInput=${f=>a(f.target.value)} placeholder="Votre message" aria-label="Votre message" maxlength="500" />
      <button class="btn" type="submit" aria-label="Envoyer" disabled=${!r.trim()}><${pe} name="send" size=${18} /><span>Envoyer</span></button>
    </form>
    ${o&&b`<${Yn} title=${o.label} onClose=${()=>l(null)}>
      ${o.kind==="bilan"?b`<${Li} state=${n} review=${x(o)} member=${h} />`:b`<${ks} state=${n} program=${x(o)} member=${h} />`}<//>`}
  </div>`}var Lu,Nu=Ue(()=>{mt();Lt();qt();bt();ms();at();Lu=(n,e)=>n==="member"?e.from!=="member":e.from==="member"});function lS({member:n,onClose:e}){let[t,i]=z(""),[s,r]=z(""),[a,o]=z("");return b`<${wt} title="Nouveau sujet" onClose=${()=>e()}>
    <form class="stack" onSubmit=${c=>{if(c.preventDefault(),!t.trim()||!s.trim())return o("Indiquez un sujet et un message.");ve(u=>{u.messages.push({id:Ee(u,"x"),memberId:n.id,topic:t.trim(),from:"member",text:s.trim(),at:en(),read:!1})}),xe("Message envoyé."),e(t.trim())}} noValidate>
      <${me} label="Sujet"><input value=${t} maxlength="60" onInput=${c=>i(c.target.value)} /><//>
      <${me} label="Message"><textarea rows="4" maxlength="500" value=${s} onInput=${c=>r(c.target.value)}></textarea><//>
      ${a&&b`<p class="form-error" role="alert">${a}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${()=>e()}>Annuler</button><button class="btn" type="submit">Envoyer</button></div>
    </form>
  <//>`}function b0({state:n,member:e}){let t=Du(n,e.id),[i,s]=z(()=>(t.find(p=>p.list.some(x=>!x.read&&x.from!=="member"))||t[0])?.topic),[r,a]=z(!1),o=U(n.coaches,e.coachId),l=t.find(p=>p.topic===i)||t[0],[c,u]=z(null),d=n.programs.find(p=>p.memberId===e.id),h=n.reviews.filter(p=>p.memberId===e.id).sort((p,x)=>x.month.localeCompare(p.month))[0],m=Bt(n.sessions.filter(p=>p.coachId===o.id&&!Ot(p))).slice(0,4);return b`<div class="page">
    <header class="page-head with-tools"><div><h1>Messages</h1><p class="dim">${o.first} répond en général dans la journée.</p></div>
      <button class="btn" onClick=${()=>a(!0)}><${pe} name="plus" size=${17} />Nouveau sujet</button></header>
    <div class="mail">
      <ul class="thread-list">${t.map(p=>{let x=p.list.at(-1),f=p.list.filter(v=>!v.read&&v.from!=="member").length;return b`<li><button aria-pressed=${l?.topic===p.topic} onClick=${()=>s(p.topic)}>
          <b>${p.topic}${f?b` <i class="count">${f}</i>`:""}</b><small>${x.from==="member"?"Vous : ":""}${x.text}</small><time>${Ze(x.at.slice(0,10))}</time></button></li>`})}</ul>
      <section class="panel">
        ${l?b`<header class="panel-head"><h3>${l.topic}</h3><span class="person-inline"><${Pt} who=${o} size="small" />${o.first} ${o.last}</span></header>
          <${ga} state=${n} memberId=${e.id} topic=${l.topic} side="member" key=${l.topic} />`:b`<p class="dim">Aucun échange pour l’instant. Ouvrez un sujet : une question sur un exercice, un horaire, une facture.</p>`}
      </section>
      <aside class="stack">
        <section class="panel">
          <div class="person-line top"><${Pt} who=${o} size="large" /><p><b>${o.first} ${o.last}</b><small>${o.field}</small></p></div>
          <p class="dim">${o.bio}</p>
          <p class="dim">Au studio : ${o.avail.map(p=>oS[p[0]-1]).join(" ")}</p>
          <h4>Ses prochains cours</h4>
          <ul class="rows plain">${m.map(p=>b`<li><span class="grow">${U(n.types,p.typeId).name}</span><span class="dim num">${Ke(Wn(p.date))}, ${ze(p.time)}</span></li>`)}</ul>
        </section>
        ${(d||h)&&b`<section class="panel">
          <h3>Pièces partagées</h3>
          <ul class="rows">
            ${d&&b`<li><button onClick=${()=>u("program")}><span class="mark"><${pe} name="file" size=${17} /></span><span class="grow"><b>${d.name}</b><small>programme en cours</small></span></button></li>`}
            ${h&&b`<li><button onClick=${()=>u("review")}><span class="mark"><${pe} name="file" size=${17} /></span><span class="grow"><b>${h.title}</b><small>du ${Ze(h.date)}</small></span></button></li>`}
          </ul>
        </section>`}
      </aside>
    </div>
    ${c&&b`<${Yn} title=${c==="program"?d.name:h.title} onClose=${()=>u(null)}>
      ${c==="program"?b`<${ks} state=${n} program=${d} member=${e} />`:b`<${Li} state=${n} review=${h} member=${e} />`}<//>`}
    ${r&&b`<${lS} member=${e} onClose=${p=>{a(!1),p&&s(p)}} />`}
  </div>`}var oS,x0=Ue(()=>{mt();Lt();ms();Nu();qt();bt();at();oS=["lun.","mar.","mer.","jeu.","ven.","sam.","dim."]});function dS({state:n,member:e}){let[t,i]=z({}),[s,r]=z("");return b`<form class="panel questionnaire" onSubmit=${o=>{if(o.preventDefault(),wu.some((l,c)=>!t[c]))return r("Répondez aux cinq questions.");ve(l=>{U(l.members,e.id).questionnaire=te(),si(l,"health",`${Re(e)} a rempli son questionnaire de santé`,e.id)}),xe("Questionnaire enregistré.")}} noValidate>
    <header class="panel-head"><h3>Questionnaire de santé</h3><${xt} tone="warn">à remplir<//></header>
    ${wu.map((o,l)=>b`<fieldset><legend>${o}</legend>${["Non","Oui"].map(c=>b`<label><input type="radio" name=${"q"+l} checked=${t[l]===c} onChange=${()=>i({...t,[l]:c})} />${c}</label>`)}</fieldset>`)}
    ${Object.values(t).includes("Oui")&&b`<p class="why">Une réponse positive : votre coach vous demandera un avis médical avant les séances intenses.</p>`}
    ${s&&b`<p class="form-error" role="alert">${s}</p>`}
    <button class="btn" type="submit">Signer et envoyer</button>
  </form>`}function _0({state:n,member:e}){let[t,i]=z({email:e.email,phone:e.phone,job:e.job||""}),[s,r]=z(""),[a,o]=z({zone:"",title:""}),l=m=>{if(m.preventDefault(),!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t.email.trim()))return r("Adresse e-mail incomplète.");if(t.phone.replace(/\D/g,"").length<10)return r("Numéro à dix chiffres.");ve(p=>Object.assign(U(p.members,e.id),{email:t.email.trim(),phone:t.phone.trim(),job:t.job.trim()})),r(""),xe("Coordonnées mises à jour.")},c=m=>e.prefs?.[m]??m!=="news",u=m=>{ve(p=>{let x=U(p.members,e.id);x.prefs={...x.prefs,[m]:!c(m)}}),xe("Préférence enregistrée.")},d=m=>{if(m.preventDefault(),!a.zone.trim()||!a.title.trim())return xe("Indiquez la zone et ce que vous ressentez.",{error:!0});ve(p=>{U(p.members,e.id).health=[...e.health||[],{id:Ee(p,"h"),zone:a.zone.trim(),title:a.title.trim(),precaution:"Signalé par le membre : à voir avant la prochaine séance.",since:te(),active:!0}],p.tasks.push({id:Ee(p,"o"),title:`Voir ${e.first} : ${a.zone.trim().toLowerCase()}`,coachId:e.coachId,memberId:e.id,due:te(),done:null}),p.messages.push({id:Ee(p,"x"),memberId:e.id,topic:"Santé",from:"member",text:`${a.zone.trim()} : ${a.title.trim()}`,at:en(),read:!1})}),o({zone:"",title:""}),xe("Votre coach est prévenu.")},h=(e.health||[]).filter(m=>m.active);return b`<div class="page">
    <header class="page-head"><h1>Profil et aide</h1><p class="dim">Membre depuis le ${qe(e.since)}</p></header>
    <div class="profile-grid">
      ${!e.questionnaire&&b`<${dS} state=${n} member=${e} />`}
      <form class="panel" onSubmit=${l} noValidate>
        <h3>Mes coordonnées</h3>
        <${me} label="E-mail"><input type="email" value=${t.email} onInput=${m=>i({...t,email:m.target.value})} /><//>
        <${me} label="Téléphone"><input type="tel" value=${t.phone} onInput=${m=>i({...t,phone:m.target.value})} /><//>
        <${me} label="Métier" hint="Utile au coach : assis, debout, de nuit…"><input value=${t.job} maxlength="60" onInput=${m=>i({...t,job:m.target.value})} /><//>
        ${s&&b`<p class="form-error" role="alert">${s}</p>`}
        <button class="btn" type="submit">Enregistrer</button>
      </form>
      <section class="panel">
        <h3>Mes rappels</h3>
        <ul class="toggles">${cS.map(([m,p])=>b`<li><label><span>${p}</span><input type="checkbox" role="switch" checked=${c(m)} onChange=${()=>u(m)} /></label></li>`)}</ul>
        <p class="dim">Les envois sont simulés dans cette démonstration.</p>
      </section>
      <form class="panel" onSubmit=${d} noValidate>
        <h3>Ma santé</h3>
        ${h.length?b`<ul class="care">${h.map(m=>b`<li><b>${m.zone}</b><p>${m.title}</p><small>${m.precaution} Depuis le ${qe(m.since)}.</small></li>`)}</ul>`:b`<p class="dim">Rien de signalé.</p>`}
        <${me} label="Zone"><input value=${a.zone} maxlength="40" placeholder="Genou droit" onInput=${m=>o({...a,zone:m.target.value})} /><//>
        <${me} label="Ce que vous ressentez"><input value=${a.title} maxlength="120" placeholder="Douleur en descendant les marches" onInput=${m=>o({...a,title:m.target.value})} /><//>
        <button class="btn ghost" type="submit">Signaler au coach</button>
      </form>
      <section class="panel faq">
        <h3>Questions fréquentes</h3>
        ${uS(n).map(([m,p])=>b`<details><summary>${m}</summary><p>${p}</p></details>`)}
      </section>
      <section class="panel">
        <h3>Le studio</h3>
        <p>${n.settings.address}</p>
        <p><a href=${"tel:"+n.settings.phone.replace(/\s/g,"")}>${n.settings.phone}</a> · <a href=${"mailto:"+n.settings.email}>${n.settings.email}</a></p>
        <table class="data"><tbody>${[["Lundi à vendredi","7 h à 21 h"],["Samedi","9 h à 13 h"],["Dimanche","10 h à 12 h"],["25 décembre et 1er janvier","fermé"]].map(([m,p])=>b`<tr><th scope="row">${m}</th><td class="r">${p}</td></tr>`)}</tbody></table>
      </section>
    </div>
  </div>`}var cS,uS,y0=Ue(()=>{mt();Lt();ms();qt();bt();at();cS=[["reminder","Rappel la veille d’un cours"],["waitlist","Alerte quand une place se libère"],["review","Bilan mensuel par e-mail"],["news","Nouvelles du studio"]],uS=n=>[["Jusqu’à quand puis-je annuler ?",`Jusqu’à ${n.settings.cancelHours} h avant le début : la séance vous est rendue. Après, elle est décomptée.`],["Comment fonctionne la liste d’attente ?","La première personne inscrite en attente prend la place dès qu’elle se libère, si sa formule le permet. Vous recevez un message."],["Mon abonnement peut-il être mis en pause ?","Oui, deux semaines par an, sur simple message au studio au moins sept jours avant."],["Puis-je venir avec une blessure ?","Signalez-la ici avant la séance. Votre coach adapte, ou vous demande un avis médical."],["Y a-t-il des vestiaires ?","Oui, avec deux douches. Apportez une serviette ; les casiers ferment à code."],["Comment payer ?","Carte, virement ou prélèvement. Dans cette démonstration, tous les paiements sont simulés."]]});var T0={};zo(T0,{Client:()=>gS});function mS({state:n,request:e}){let t=U(n.sessions,e.sessionId),i=t&&U(n.coaches,t.coachId),s=e.status==="declined";return b`<div class="page narrow">
    <h1>Bonjour ${e.first}</h1>
    <section class="panel pending">
      <${xt} tone=${s?"bad":"warn"}>${s?"Demande non retenue":"En attente de confirmation"}<//>
      <h2>${t?U(n.types,t.typeId).name:"Séance d’essai"}</h2>
      ${t&&b`<p>${It(t.date)} à ${ze(t.time)} avec ${i.first} ${i.last}</p>`}
      ${e.reply&&b`<blockquote>${e.reply}</blockquote>`}
      ${!s&&b`<p class="dim">Dès que le coach confirme, la séance apparaît ici avec de quoi vous préparer.</p>`}
      <div class="actions start">
        ${s?b`<button class="btn" onClick=${()=>we("/")}>Choisir un autre créneau</button>`:b`<button class="btn" onClick=${()=>we("/gestion/demandes/"+e.id)}>La confirmer en gestion</button>`}
      </div>
    </section>
  </div>`}function gS({view:n="accueil",id:e}){let t=Rr(),[i,s]=z(!1),r=t.requests.filter(A=>A.status==="new"||A.status==="declined"),a=A=>{if(!A)return null;let S=U(t.requests,A);return S?.memberId&&U(t.members,S.memberId)?S.memberId:U(t.members,A)||S&&S.status!=="converted"?A:null},o=a(e)||a(hS())||(U(t.members,"m1")?"m1":t.members[0]?.id),l=U(t.members,o),c=!l&&U(t.requests,o),u=fS[n]||n,d=S0[u]?u:"accueil";ft(()=>{o&&M0(o)},[o]),ft(()=>{document.title=`${Do.find(A=>A[0]===d)[1]} · Espace client Studio Kadran`},[d]),ft(()=>{s(!1),window.scrollTo(0,0)},[d,o]);let h=l?{messages:al(t,"member",o),abonnement:t.invoices.filter(A=>A.memberId===o&&Wt(A)!=="paid").length,profil:l.questionnaire?0:1}:{},m=A=>{M0(A),we(`/client/${d}/${A}`)},p=A=>we(`/client/${A}/${o}`),x=S0[d],f=pS.filter(([A])=>U(t.members,A)),v=([A,S,w])=>b`<button aria-current=${d===A?"page":null} onClick=${()=>p(A)}>
    <${pe} name=${w} /><span>${S}</span>${h[A]?b`<i class="count">${h[A]}</i>`:null}
  </button>`,y=Do.filter(A=>!Fu.includes(A[0])).reduce((A,[S])=>A+(h[S]||0),0);return b`<div class="app client">
    <header class="app-top">
      <button class="brand" onClick=${()=>we("/")} aria-label="Retour au site"><${ys} /></button>
      <label class="who"><span>Compte affiché</span>
        <select value=${o} onChange=${A=>m(A.target.value)}>
          ${r.length>0&&b`<optgroup label="Demandes du site">${r.map(A=>b`<option value=${A.id}>${A.first} ${A.last}</option>`)}</optgroup>`}
          <optgroup label="Trois parcours à essayer">${f.map(([A,S])=>b`<option value=${A}>${Re(U(t.members,A))}, ${S}</option>`)}</optgroup>
          <optgroup label="Tous les membres">${t.members.filter(A=>!A.former&&!f.some(S=>S[0]===A.id)).sort((A,S)=>A.first.localeCompare(S.first)).map(A=>b`<option value=${A.id}>${Re(A)}</option>`)}</optgroup>
        </select>
      </label>
      <${Ir} />
    </header>
    ${l&&b`<nav class="tabs" aria-label="Mon espace">${Do.map(v)}</nav>`}
    ${l&&b`<nav class="dock" aria-label="Mon espace">
      ${Do.filter(A=>Fu.includes(A[0])).map(v)}
      <button aria-current=${Fu.includes(d)?null:"page"} onClick=${()=>s(!0)}><${pe} name="more" /><span>Plus</span>${y?b`<i class="count">${y}</i>`:null}</button>
    </nav>`}
    <main>
      ${l?b`<${x} state=${t} member=${l} to=${p} key=${d+l.id} />`:c?b`<${mS} state=${t} request=${c} />`:b`<div class="page"><h1>Espace client</h1><${_t} title="Aucun compte à afficher">Ajoutez un membre depuis la gestion.<//></div>`}
    </main>
    <footer class="app-foot"><p>Projet de démonstration conçu par Venio. Entreprise et données fictives.</p><${Pr} /></footer>
    ${i&&b`<${wt} title="Mon espace" onClose=${()=>s(!1)}><nav class="more-nav">${Do.filter(A=>!Fu.includes(A[0])).map(v)}</nav><//>`}
  </div>`}var w0,M0,hS,pS,Do,Fu,fS,S0,A0=Ue(()=>{mt();Lt();Da();bt();at();Ru();Xh();_r();Po();g0();Pu();x0();y0();w0="venio-demo-09-coach-sportif-qui",M0=n=>{try{sessionStorage.setItem(w0,n)}catch{}},hS=()=>{try{return sessionStorage.getItem(w0)}catch{return null}},pS=[["m1","en plein cycle, depuis un an"],["m5","vient d’arriver"],["m2","fidèle depuis plus de deux ans"]],Do=[["accueil","Accueil","home"],["reserver","Réserver","calendar"],["seance","Ma séance","program"],["progres","Progrès","chart"],["recuperation","Récupération","heart"],["abonnement","Abonnement","card"],["messages","Messages","message"],["profil","Profil","user"]],Fu=["accueil","reserver","seance","progres"],fS={records:"progres",factures:"abonnement"},S0={accueil:a0,reserver:r0,seance:l0,progres:f0,recuperation:m0,abonnement:v0,messages:b0,profil:_0}});function C0({state:n,onClose:e}){let[t,i]=z(""),[s,r]=z(0),a=E0(t.trim()),o=[],l=(d,h,m,p,x)=>o.length<40&&E0(x||h).includes(a)&&o.push({kind:d,label:h,detail:m,path:p});if(a){for(let d of n.members)l("Membre",Re(d),d.former?"ancien membre":pi(n,d.id)?.plan.name||"sans formule","/gestion/membres/"+d.id,`${Re(d)} ${d.email} ${d.phone}`);for(let[,d]of No)for(let[h,m]of d)l("Écran",m,"","/gestion/"+h);for(let d of ei)l("Mouvement",d.name,d.family,"/gestion/mouvements/"+d.id);for(let d of n.requests)l("Demande",`${d.first} ${d.last}`,d.goal,"/gestion/demandes/"+d.id);for(let d of n.invoices)l("Facture",d.number,`${Re(U(n.members,d.memberId))} · ${Ne(d.amount)} · ${qe(d.issued)}`,"/gestion/paiements/"+d.id,`${d.number} ${Re(U(n.members,d.memberId))}`)}let c=d=>{e(),we(d.path)};return b`<${wt} title="Recherche" onClose=${e}>
    <input class="input" type="search" autofocus placeholder="Un nom, un numéro de facture, un mouvement" aria-label="Recherche" value=${t} onInput=${d=>{i(d.target.value),r(0)}} onKeyDown=${d=>{d.key==="ArrowDown"&&(d.preventDefault(),r(Math.min(o.length-1,s+1))),d.key==="ArrowUp"&&(d.preventDefault(),r(Math.max(0,s-1))),d.key==="Enter"&&o[s]&&(d.preventDefault(),c(o[s]))}} />
    ${a?o.length?b`<ul class="found">${o.map((d,h)=>b`<li><button class=${h===s?"on":""} onClick=${()=>c(d)}><span>${d.kind}</span><b>${d.label}</b><small>${d.detail}</small><${pe} name="right" size=${14} /></button></li>`)}</ul>`:b`<p class="dim">Rien ne correspond à « ${t} ».</p>`:b`<p class="dim">Tapez quelques lettres. Flèches pour choisir, Entrée pour ouvrir.</p>`}
  <//>`}var E0,$0=Ue(()=>{mt();Lt();bt();ti();at();tp();E0=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")});function I0(n,e,t){let i=U(n.sessions,t);if(!i)return{ok:!1,reason:"Choisissez une séance."};if(Ot(i))return{ok:!1,reason:"La séance a déjà commencé."};let s=n.members.find(r=>r.email.toLowerCase()===e.email.toLowerCase());return s&&$a(n,t).some(r=>r.memberId===s.id)?{ok:!1,reason:"Cette personne est déjà inscrite à la séance."}:s&&Ra(n,s.id,i)?{ok:!1,reason:"Cette personne a déjà une séance à cette heure."}:ve(r=>{let a=U(r.requests,e.id),o=r.members.find(u=>u.email.toLowerCase()===a.email.toLowerCase());o||(o={id:Ee(r,"m"),first:a.first,last:a.last,email:a.email,phone:a.phone,since:te(),goal:a.goal,coachId:i.coachId,note:a.message,planId:"essai",job:"",health:[],measures:[],goals:[]},r.members.push(o)),Ws(r,o.id,i.date)||Pa(r,o.id,"essai",te());let l=yi(r,o.id,t);if(a.memberId=o.id,a.sessionId=t,!l.ok)return l;a.status="confirmed";let c=U(r.coaches,i.coachId);return l.wait?R0(r,o.id,`Bonjour ${a.first}, le cours est complet : vous êtes sur la liste d’attente pour la séance ${Uu(r,i)}.`,"Séance d’essai"):Cr(r,o.id,"welcome",{seance:Uu(r,i),coach:c.first}),si(r,"request",`Essai confirmé : ${Re(o)}`,o.id),l})}function P0(n,e){Vt("Demande refusée.",()=>ve(t=>Object.assign(U(t.requests,n.id),{status:"declined",reply:e})))}function ku(n,e,t){let i=ve(s=>{let{inv:r}=Pa(s,n,e),a=U(s.plans,e);t&&(U(s.requests,t).status="converted");let o=U(s.members,n);return o.planId=e,delete o.former,r&&Cr(s,n,"plan",{formule:a.name,facture:r.number,montant:Ne(r.amount)}),si(s,"plan",`${Re(o)} : ${a.name} ouverte`,n),r});xe(i?`Formule ouverte, facture ${i.number} créée.`:"Formule ouverte.")}function L0(n,e,t){let i=U(n.sessions,t),s=qs(n,e,i);if(!s.ok)return xe(s.reason,{error:!0});let r=ve(a=>yi(a,e,t));xe(r.wait?"Cours complet : ajouté à la liste d’attente.":"Inscription enregistrée.")}function Fo(n){Vt("Inscription retirée, séance rendue.",()=>ve(t=>tl(t,n.id,{force:!0}).promoted)).length&&xe("La première personne en attente prend la place.")}function va(n,e){ve(t=>{let i=U(t.bookings,n);i.status=i.status===e?"booked":e})}function D0(n,e){let t=U(n.sessions,e.sessionId);if(an(n,t)===0)return xe("Le cours est complet : libérez d’abord une place.",{error:!0});let i=Ws(n,e.memberId,t.date);if(!i)return xe("Plus de séance disponible sur sa formule.",{error:!0});ve(s=>{Object.assign(U(s.bookings,e.id),{status:"booked",membershipId:i.ms.id}),R0(s,e.memberId,`Une place s’est libérée : votre ${Uu(s,t)} est confirmé.`)}),xe("Place attribuée.")}async function N0(n,e){let t=n.bookings.filter(s=>s.sessionId===e.id&&(s.status==="booked"||s.status==="wait"));return await gn({title:"Supprimer ce cours",text:t.length?`${t.length} personne${t.length>1?"s seront prévenues":" sera prévenue"} et leur séance rendue.`:"Personne n’est inscrit à ce cours."})?(Vt("Cours supprimé.",()=>ve(s=>{for(let r of s.bookings.filter(a=>a.sessionId===e.id))(r.status==="booked"||r.status==="wait")&&Cr(s,r.memberId,"cancel",{seance:Uu(s,e)});s.bookings=s.bookings.filter(r=>r.sessionId!==e.id),s.sessions=s.sessions.filter(r=>r.id!==e.id)})),!0):!1}function ba(n){Vt("Relance envoyée (simulation).",()=>ve(e=>{let t=U(e.invoices,n.id);t.reminders.push(te()),Cr(e,t.memberId,"remind",{facture:t.number,montant:Ne(t.amount)}),si(e,"money",`Relance envoyée pour ${t.number}`,t.memberId)}))}function Ou(n,e,t){Vt(`Message envoyé à ${e.length} membre${e.length>1?"s":""} (simulation).`,()=>ve(i=>{for(let s of e){let r=pi(i,s);Cr(i,s,t,{reste:r&&Number.isFinite(r.left)?`${r.left} séance${r.left>1?"s":""}`:"quelques séances"})}si(i,"message",`Message « ${U(i.templates,t).name} » envoyé à ${e.length} membre${e.length>1?"s":""}`)}))}var R0,Uu,xa,Qi=Ue(()=>{qt();bt();at();Lt();R0=(n,e,t,i="Planning")=>n.messages.push({id:Ee(n,"x"),memberId:e,from:"studio",topic:i,text:t,at:en(),read:!1}),Uu=(n,e)=>`${U(n.types,e.typeId).name} du ${It(e.date)} à ${ze(e.time)}`;xa=n=>ve(e=>{let t=U(e.tasks,n);t.done=t.done?null:te()})});function vS({state:n,session:e}){let t=rn(n,e.id),i=e.date<=te();return t.length?b`<ul class="rows people">${t.map(s=>{let r=U(n.members,s.memberId);return b`<li>
      <button class="person" onClick=${()=>we("/gestion/membres/"+r.id)}><${Pt} who=${r} size="small" /><span>${Re(r)}</span></button>
      ${i?b`<span class="presence" role="group" aria-label=${`Présence de ${Re(r)}`}>
        <button aria-pressed=${s.status==="present"} onClick=${()=>va(s.id,"present")}>Présent</button>
        <button aria-pressed=${s.status==="absent"} class="no" onClick=${()=>va(s.id,"absent")}>Absent</button>
      </span>`:b`<${xt}>inscrit<//>`}
      ${s.status==="booked"&&b`<button class="icon-btn" aria-label=${`Retirer ${Re(r)}`} onClick=${()=>Fo(s)}><${pe} name="close" size=${16} /></button>`}
    </li>`})}</ul>`:b`<p class="dim">Personne pour l’instant.</p>`}function _a({state:n,id:e,onClose:t,onEdit:i}){let s=U(n.sessions,e),[r,a]=z("");if(!s)return null;let o=U(n.types,s.typeId),l=U(n.coaches,s.coachId),c=mn(n,e),u=rn(n,e).length,d=new Set($a(n,e).map(x=>x.memberId)),h=n.members.filter(x=>!d.has(x.id)).sort((x,f)=>x.last.localeCompare(f.last)),m=Ot(s),p=r&&!m&&qs(n,r,s);return b`<${wt} title=${`${o.name}, ${ze(s.time)}`} onClose=${t} side>
    <p>${Ke(It(s.date))} · ${s.dur} min<br />${l.first} ${l.last} · ${U(n.rooms,s.roomId).name}</p>
    <div class="fill"><div class="fill-bar"><i style=${`width:${u/s.capacity*100}%`}></i></div><span>${u} / ${s.capacity} places${c.length?` · ${c.length} en attente`:""}</span></div>
    <h3>Inscrits</h3>
    <${vS} state=${n} session=${s} />
    ${c.length>0&&b`<h3>Liste d’attente</h3><ol class="rows people">${c.map((x,f)=>{let v=U(n.members,x.memberId);return b`<li><span class="rank">${f+1}</span><button class="person" onClick=${()=>we("/gestion/membres/"+v.id)}>${Re(v)}</button>
        <button class="btn ghost small" onClick=${()=>D0(n,x)}>Inscrire</button>
        <button class="icon-btn" aria-label=${`Retirer ${Re(v)} de l’attente`} onClick=${()=>Fo(x)}><${pe} name="close" size=${16} /></button></li>`})}</ol>`}
    ${!m&&b`<div class="add-row">
      <${me} label="Inscrire un membre" error=${p&&!p.ok?p.reason:null}><select value=${r} onChange=${x=>a(x.target.value)}>
        <option value="">Choisir…</option>${h.map(x=>b`<option value=${x.id}>${x.last} ${x.first}</option>`)}</select><//>
      <button class="btn" disabled=${!r||p&&!p.ok} onClick=${()=>{L0(n,r,e),a("")}}>${u>=s.capacity?"Mettre en attente":"Inscrire"}</button>
    </div>`}
    ${m?b`<p class="dim">Cours commencé ou passé : seule la présence se modifie.</p>`:b`<div class="actions">
      <button class="btn link danger-link" onClick=${async()=>await N0(n,s)&&t()}>Supprimer le cours</button>
      <button class="btn ghost" onClick=${()=>i(s)}>Modifier</button>
    </div>`}
  <//>`}function ya({state:n,session:e,onClose:t}){let i=e.id?e:{typeId:n.types[0].id,coachId:n.coaches[0].id,roomId:n.types[0].roomId,date:e.date||te(),time:e.time||"12:00",dur:n.types[0].dur,capacity:n.types[0].capacity},[s,r]=z({...i}),[a,o]=z(""),l=d=>h=>r({...s,[d]:h.target.value}),c=d=>{let h=U(n.types,d.target.value);r({...s,typeId:h.id,dur:h.dur,capacity:h.capacity,roomId:h.roomId})},u=d=>{d.preventDefault();let h={...s,dur:Number(s.dur),capacity:Number(s.capacity)},m=nl(n,h)||(Ot(h)?"Ce créneau est déjà passé.":null);if(m)return o(m);if(h.id){let p=h.date!==e.date||h.time!==e.time;Vt("Cours modifié.",()=>ve(x=>{if(Object.assign(U(x.sessions,h.id),h),p)for(let f of x.bookings.filter(v=>v.sessionId===h.id&&(v.status==="booked"||v.status==="wait")))x.messages.push({id:Ee(x,"x"),memberId:f.memberId,from:"studio",at:`${te()} 09:00`,read:!1,text:`Votre cours est déplacé au ${It(h.date)} à ${ze(h.time)}.`})}))}else ve(p=>{p.sessions.push({...h,id:Ee(p,"s")})}),xe("Cours ajouté au planning.");t()};return b`<${wt} title=${e.id?"Modifier le cours":"Nouveau cours"} onClose=${t}>
    <form class="stack" onSubmit=${u} noValidate>
      <div class="row2">
        <${me} label="Type de cours"><select value=${s.typeId} onChange=${c}>${n.types.map(d=>b`<option value=${d.id}>${d.name}</option>`)}</select><//>
        <${me} label="Coach"><select value=${s.coachId} onChange=${l("coachId")}>${n.coaches.map(d=>b`<option value=${d.id}>${d.first} ${d.last}</option>`)}</select><//>
      </div>
      <div class="row2">
        <${me} label="Date"><input type="date" value=${s.date} onInput=${l("date")} /><//>
        <${me} label="Heure"><input type="time" step="900" value=${s.time} onInput=${l("time")} /><//>
      </div>
      <div class="row3">
        <${me} label="Salle"><select value=${s.roomId} onChange=${l("roomId")}>${n.rooms.map(d=>b`<option value=${d.id}>${d.name}</option>`)}</select><//>
        <${me} label="Durée (min)"><input type="number" min="30" max="120" step="5" value=${s.dur} onInput=${l("dur")} /><//>
        <${me} label="Capacité"><input type="number" min="1" max="12" value=${s.capacity} onInput=${l("capacity")} /><//>
      </div>
      ${a&&b`<p class="form-error" role="alert">${a}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${t}>Annuler</button><button class="btn" type="submit">${e.id?"Enregistrer":"Ajouter le cours"}</button></div>
    </form>
  <//>`}var Bu=Ue(()=>{mt();Lt();qt();bt();at();Qi()});function xS(n){let e=[];for(let t of n.requests.filter(i=>i.status==="new")){let i=U(n.sessions,t.sessionId);e.push({key:t.id,tone:"hot",icon:"inbox",title:`${t.first} ${t.last} demande une séance d’essai`,detail:i?`${U(n.types,i.typeId).name}, ${sn(i.date)} à ${ze(i.time)}`:t.goal,action:"Répondre",run:()=>we("/gestion/demandes/"+t.id)})}for(let t of n.requests.filter(i=>i.status==="confirmed")){let i=U(n.sessions,t.sessionId);i&&es(i)&&e.push({key:"conv"+t.id,tone:"warn",icon:"plans",title:`${t.first} a fait sa séance d’essai`,detail:"Proposez une formule tant que l’envie est là.",action:"Proposer",run:()=>we("/gestion/demandes/"+t.id)})}for(let t of n.messages.filter(i=>!i.read&&i.from==="member")){let i=U(n.members,t.memberId);e.push({key:t.id,tone:"hot",icon:"message",title:`${Re(i)} attend une réponse`,detail:t.text,action:"Lire",run:()=>we(`/gestion/messages/${t.memberId}`)})}for(let t of n.invoices.filter(i=>Wt(i)==="late")){let i=U(n.members,t.memberId),s=t.reminders.at(-1);e.push({key:t.id,tone:"bad",icon:"money",title:`${Re(i)} : ${Ne(t.amount)} en retard`,detail:`${t.number}, échue depuis ${qn(sl(t),"jour")}${s?`, relancée ${sn(s)}`:""}`,action:s===te()?"Relancée":"Relancer",disabled:s===te(),run:()=>ba(t)})}for(let t of n.sessions.filter(i=>i.date>=te()&&i.date<=re(te(),3)&&!Ot(i))){let i=mn(n,t.id).length;i&&e.push({key:"w"+t.id,tone:"warn",icon:"clock",title:`${qn(i,"personne")} en attente`,detail:`${U(n.types,t.typeId).name} ${sn(t.date)} à ${ze(t.time)}`,action:"Voir",session:t.id})}for(let t of n.equipment.filter(i=>i.status==="out"))e.push({key:t.id,tone:"warn",icon:"gear",title:`${t.name} hors service`,detail:t.note,action:"Voir",run:()=>we("/gestion/materiel/"+t.id)});for(let{m:t,f:i}of bS(n))e.push({key:"c"+t.id,tone:"warn",icon:"plans",title:`${Re(t)} : ${i.left?qn(i.left,"séance restante","séances restantes"):"carnet épuisé"}`,detail:i.plan.name,action:"Renouveler",run:()=>we(`/gestion/membres/${t.id}`)});return e}function _S({state:n,date:e,onPick:t}){let i=Bt(n.sessions.filter(a=>a.date===e)),s=[...new Set(i.map(a=>a.time))].sort(),r=e===te()?new Date().getHours()*60+new Date().getMinutes():-1;return b`<div class="floor" style=${`--n:${s.length}`}>
    <span></span>${s.map(a=>b`<b class="floor-time">${ze(a)}</b>`)}
    ${n.rooms.map(a=>b`<b class="floor-room">${a.name}</b>${s.map(o=>{let l=i.find(h=>h.roomId===a.id&&h.time===o);if(!l)return b`<span class="floor-empty"></span>`;let c=rn(n,l.id).length,u=mn(n,l.id).length,d=r>=Rt(l.time)&&r<Rt(l.time)+l.dur;return b`<button class=${(es(l)?"past":"")+(c>=l.capacity?" full":"")+(d?" live":"")} onClick=${()=>t(l.id)}
        aria-label=${`${U(n.types,l.typeId).name} à ${ze(l.time)}, ${c} sur ${l.capacity}`}>
        <b>${U(n.types,l.typeId).name}</b><small>${U(n.coaches,l.coachId).first} · ${l.dur} min</small>
        <span class="pips" aria-hidden="true">${Array.from({length:l.capacity},(h,m)=>b`<i class=${m<c?"on":""}></i>`)}</span>
        <em>${d?"en cours · ":es(l)?"terminé · ":""}${c}/${l.capacity}${u?` +${u}`:""}</em></button>`})}`)}
  </div>`}function F0({state:n}){let[e,t]=z(null),[i,s]=z(null),[r,a]=z(!1),[o,l]=z(0),c=te(),u=re(c,o),d=xS(n),h=Bt(n.sessions.filter(w=>w.date===u)),m=c.slice(0,7),p=ct(n.invoices.filter(w=>w.paidAt?.startsWith(m)),w=>w.amount),x=ct(n.invoices.filter(w=>!w.paidAt),w=>w.amount),f=n.settings.monthlyGoal,v=n.tasks.filter(w=>!w.done||w.done===c).sort((w,E)=>w.due.localeCompare(E.due)),y=n.coaches.map(w=>({c:w,mine:h.filter(E=>E.coachId===w.id)})),A=h.find(w=>!es(w)),S=Os(n).filter(w=>w.kind==="away");return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>${Ke(It(u))}</h1>
      <p class="dim">${h.length?`${qn(h.length,"cours","cours")}, ${qn(ct(h,w=>rn(n,w.id).length),"inscrit")} sur ${ct(h,w=>w.capacity)} places`:"Studio fermé"} · ${qn(d.length,"chose")} à traiter</p></div>
      <div class="tools"><div class="pager">
        <button class="icon-btn" aria-label="Jour précédent" onClick=${()=>l(o-1)}><${pe} name="left" /></button>
        <button class="btn ghost small" onClick=${()=>l(0)}>Aujourd’hui</button>
        <button class="icon-btn" aria-label="Jour suivant" onClick=${()=>l(o+1)}><${pe} name="right" /></button></div>
        ${A&&o===0&&b`<button class="btn" onClick=${()=>we("/gestion/direct/"+A.id)}><${pe} name="live" size=${17} />Ouvrir le cours de ${ze(A.time)}</button>`}
      </div></header>

    <section class="panel">
      ${h.length?b`<${_S} state=${n} date=${u} onPick=${t} />`:b`<${_t} title="Pas de cours ce jour-là">Le studio est fermé.<//>`}
    </section>

    <div class="today-grid">
      <section class="panel todo">
        <header class="panel-head"><h3>À faire</h3><span class="dim">${d.length}</span></header>
        ${d.length?b`<ul class="rows">${(r?d:d.slice(0,9)).map(w=>b`<li key=${w.key}>
          <span class=${"mark "+w.tone}><${pe} name=${w.icon} size=${17} /></span>
          <span class="grow"><b>${w.title}</b><small>${w.detail}</small></span>
          <button class="btn ghost small" disabled=${w.disabled} onClick=${w.session?()=>t(w.session):w.run}>${w.action}</button></li>`)}</ul>
          ${d.length>9&&b`<button class="btn link" onClick=${()=>a(!r)}>${r?"Réduire":`Voir les ${d.length-9} autres`}</button>`}`:b`<${_t} title="Tout est à jour">Aucune demande, aucun retard, aucune attente.<//>`}
      </section>

      <div class="stack">
        <section class="panel">
          <header class="panel-head"><h3>L’argent du mois</h3><button class="btn link" onClick=${()=>we("/gestion/pilotage")}>Pilotage</button></header>
          <p class="big-money"><b>${Ne(p)}</b><span>encaissés sur ${Ne(f)} visés</span></p>
          <span class="meter tall" role="img" aria-label=${`${Math.round(p/f*100)} % de l’objectif`}><i style=${`width:${Math.min(100,p/f*100)}%`}></i></span>
          <ul class="rows plain">
            <li><span class="grow">Reste à encaisser</span><span class="num">${Ne(x)}</span></li>
            <li><span class="grow">dont en retard</span><span class="num">${Ne(ct(n.invoices.filter(w=>Wt(w)==="late"),w=>w.amount))}</span></li>
          </ul>
        </section>
        <section class="panel">
          <header class="panel-head"><h3>Sur le plancher</h3><button class="btn link" onClick=${()=>we("/gestion/equipe")}>Équipe</button></header>
          <ul class="rows">${y.map(({c:w,mine:E})=>b`<li><button onClick=${()=>we("/gestion/equipe/"+w.id)}><${Pt} who=${w} size="small" />
            <span class="grow"><b>${w.first}</b><small>${E.length?E.map(g=>ze(g.time)).join(" · "):"pas de cours ce jour"}</small></span>
            <span class="dim num">${E.length?qn(ct(E,g=>rn(n,g.id).length),"personne"):""}</span></button></li>`)}</ul>
        </section>
        <section class="panel">
          <header class="panel-head"><h3>On ne les voit plus</h3><button class="btn link" onClick=${()=>we("/gestion/pilotage")}>Relances</button></header>
          <ul class="rows">${S.slice(0,4).map(w=>b`<li><button onClick=${()=>we("/gestion/membres/"+w.m.id)}><${Pt} who=${w.m} size="small" /><span class="grow"><b>${Re(w.m)}</b><small>${w.detail}</small></span></button></li>`)}</ul>
          ${!S.length&&b`<p class="dim">Tout le monde est venu récemment.</p>`}
        </section>
      </div>

      <div class="stack">
        <section class="panel">
          <header class="panel-head"><h3>Tâches de l’équipe</h3><button class="btn link" onClick=${()=>we("/gestion/equipe")}>Toutes</button></header>
          <ul class="tasks">${v.slice(0,7).map(w=>b`<li key=${w.id} class=${w.done?"done":""}><label>
            <input type="checkbox" checked=${!!w.done} onChange=${()=>xa(w.id)} />
            <span><b>${w.title}</b><small class=${!w.done&&w.due<c?"late":""}>${U(n.coaches,w.coachId).first} · ${w.done?"fait":sn(w.due)}</small></span></label></li>`)}</ul>
        </section>
        <section class="panel">
          <h3>Ce qui vient de se passer</h3>
          <ol class="feed">${p0(n,9).map(w=>b`<li><button onClick=${()=>we(w.path||(w.memberId?"/gestion/membres/"+w.memberId:"/gestion"))}>
            <time>${w.at.slice(0,10)===c?w.at.slice(11):Ze(w.at.slice(0,10))}</time><span>${w.text}</span></button></li>`)}</ol>
        </section>
      </div>
    </div>
    ${e&&!i&&b`<${_a} state=${n} id=${e} onClose=${()=>t(null)} onEdit=${s} />`}
    ${i&&b`<${ya} state=${n} session=${i} onClose=${()=>s(null)} />`}
  </div>`}var bS,U0=Ue(()=>{mt();Lt();bt();yr();at();Bu();Qi();bS=n=>n.members.filter(e=>!e.former).map(e=>({m:e,f:pi(n,e.id)})).filter(e=>e.f&&!e.f.unlimited&&!e.f.weekly&&e.f.plan.id!=="essai"&&e.f.left<=n.settings.lowCredits)});function yS(n){let e=[],t=[],i=0,s=()=>{let r=[];for(let a of t){let o=r.findIndex(l=>l<=Rt(a.time));o<0&&(o=r.length),r[o]=Rt(a.time)+a.dur,e.push({s:a,lane:o})}for(let a of e.slice(e.length-t.length))a.of=r.length;t=[]};for(let r of n)t.length&&Rt(r.time)>=i&&s(),t.push(r),i=Math.max(i,Rt(r.time)+r.dur);return s(),e}function k0({state:n}){let[e,t]=z(vt(te())),[i,s]=z(te()),[r,a]=z(""),[o,l]=z(null),[c,u]=z(null),[d,h]=z(null),m=jt(null),p=jt(null),x=Array.from({length:7},(g,_)=>re(e,_)),f=g=>Bt(n.sessions.filter(_=>_.date===g&&(!r||_.coachId===r))),v=g=>{let _=re(e,g*7);t(_),s(g===0?te():re(i,g*7))},y=(g,_)=>{if(g.button>0)return;let I=g.currentTarget.getBoundingClientRect();p.current={s:_,x:g.clientX,y:g.clientY,grab:g.clientY-I.top,moved:!1},g.currentTarget.setPointerCapture(g.pointerId)},A=g=>{let _=p.current,I=[...m.current.querySelectorAll(".col")],M=I.findIndex(O=>g.clientX>=O.getBoundingClientRect().left&&g.clientX<O.getBoundingClientRect().right);if(M<0)return null;let P=I[M].getBoundingClientRect().top,C=Mr+(g.clientY-_.grab-P)/Ma*60,T=Math.max(Mr,Math.min(np-_.s.dur,Math.round(C/15)*15));return{date:x[M],time:Ea(T)}},S=g=>{let _=p.current;if(!_||!_.moved&&Math.hypot(g.clientX-_.x,g.clientY-_.y)<6||Ot(_.s))return;_.moved=!0;let I=A(g);I&&h({..._.s,...I,problem:nl(n,{..._.s,...I})})},w=g=>{let _=p.current;if(p.current=null,!_)return;if(!_.moved){h(null),g.type==="pointerup"&&l(_.s.id);return}let I=d;if(h(null),!(g.type!=="pointerup"||!I||I.date===_.s.date&&I.time===_.s.time)){if(I.problem)return xe(I.problem,{error:!0});if(Ot(I))return xe("Ce créneau est déjà passé.",{error:!0});Vt(`Cours déplacé au ${It(I.date)} à ${ze(I.time)}.`,()=>ve(M=>{Object.assign(U(M.sessions,_.s.id),{date:I.date,time:I.time});for(let P of M.bookings.filter(C=>C.sessionId===_.s.id&&(C.status==="booked"||C.status==="wait")))M.messages.push({id:`x${M.seq+=1}`,memberId:P.memberId,from:"studio",at:`${te()} 09:00`,read:!1,text:`Votre cours est déplacé au ${It(I.date)} à ${ze(I.time)}.`})}))}},E=({s:g,lane:_,of:I},M="")=>{let P=U(n.types,g.typeId),C=U(n.coaches,g.coachId),T=rn(n,g.id).length,O=mn(n,g.id).length;return b`<button class=${`block ${M}${T>=g.capacity?" full":""}${Ot(g)?" past":""}`} data-id=${g.id}
      style=${`top:${(Rt(g.time)-Mr)/60*Ma}px;height:${g.dur/60*Ma-3}px;left:${_/I*100}%;width:${100/I}%`}
      aria-label=${`${P.name}, ${It(g.date)} à ${ze(g.time)}, ${C.first}, ${T} sur ${g.capacity}`}
      onPointerDown=${N=>y(N,g)} onPointerMove=${S} onPointerUp=${w} onPointerCancel=${w}
      onKeyDown=${N=>(N.key==="Enter"||N.key===" ")&&(N.preventDefault(),l(g.id))}>
      <b>${P.name}</b><span>${ze(g.time)}${I>1?"":" · "+C.first}</span><em>${T}/${g.capacity}${O?` +${O}`:""}</em>
    </button>`};return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Planning</h1><p class="dim">Semaine du ${Ze(e)} au ${Ze(re(e,6))}</p></div>
      <div class="tools">
        <div class="pager">
          <button class="icon-btn" aria-label="Semaine précédente" onClick=${()=>v(-1)}><${pe} name="left" /></button>
          <button class="btn ghost small" onClick=${()=>{t(vt(te())),s(te())}}>Cette semaine</button>
          <button class="icon-btn" aria-label="Semaine suivante" onClick=${()=>v(1)}><${pe} name="right" /></button>
        </div>
        <select class="input auto" aria-label="Filtrer par coach" value=${r} onChange=${g=>a(g.target.value)}>
          <option value="">Tous les coachs</option>${n.coaches.map(g=>b`<option value=${g.id}>${g.first} ${g.last}</option>`)}
        </select>
        <button class="btn" onClick=${()=>u({date:i>=te()?i:te()})}><${pe} name="plus" size=${17} />Nouveau cours</button>
      </div>
    </header>

    <div class="grid-week" ref=${m}>
      <div class="hours" aria-hidden="true">${Array.from({length:(np-Mr)/60},(g,_)=>b`<span style=${`top:${_*Ma}px`}>${Mr/60+_} h</span>`)}</div>
      ${x.map(g=>b`<div class=${"day-col"+(g===te()?" today":"")}>
        <h3>${Ke(hi(g))} <b>${Number(g.slice(8))}</b></h3>
        <div class="col" style=${`height:${(np-Mr)/60*Ma}px`} onDblClick=${_=>{if(_.target!==_.currentTarget)return;let I=Math.floor((Mr+_.offsetY/Ma*60)/30)*30;u({date:g,time:Ea(I)})}}>
          ${yS(f(g)).map(_=>E(_))}
          ${d?.date===g&&E({s:d,lane:0,of:1},"ghost"+(d.problem?" refused":""))}
        </div>
      </div>`)}
    </div>
    <p class="dim hint">Glissez un cours pour le déplacer, touchez-le pour voir les inscrits.</p>

    <div class="day-list">
      <div class="strip" role="group" aria-label="Jour">${x.map(g=>b`<button aria-pressed=${g===i} onClick=${()=>s(g)}><small>${Ke(hi(g))}</small><b>${Number(g.slice(8))}</b></button>`)}</div>
      ${f(i).length?b`<ul class="rows">${f(i).map(g=>{let _=rn(n,g.id).length,I=mn(n,g.id).length;return b`<li><button class="class-row" onClick=${()=>l(g.id)}>
          <b class="time">${ze(g.time)}</b>
          <span class="grow"><b>${U(n.types,g.typeId).name}</b><small>${U(n.coaches,g.coachId).first} · ${U(n.rooms,g.roomId).name}</small></span>
          <em>${_}/${g.capacity}${I?` +${I}`:""}</em><${pe} name="right" size=${16} /></button></li>`})}</ul>`:b`<${_t} title="Aucun cours">Ajoutez un cours à cette journée.<//>`}
    </div>

    <div class="planning-extra">
      <section class="panel"><h3>À remplir sous sept jours</h3>
        <ul class="rows">${Bt(n.sessions.filter(g=>g.date>te()&&g.date<=re(te(),7))).map(g=>({s:g,share:rn(n,g.id).length/g.capacity})).sort((g,_)=>g.share-_.share).slice(0,6).map(({s:g})=>b`<li><button onClick=${()=>l(g.id)}>
          <span class="grow"><b>${U(n.types,g.typeId).name}</b><small>${Ke(It(g.date))} à ${ze(g.time)} · ${U(n.coaches,g.coachId).first}</small></span><span class="num">${rn(n,g.id).length}/${g.capacity}</span></button></li>`)}</ul></section>
      <section class="panel"><h3>Listes d’attente</h3>
        ${(()=>{let g=Bt(n.sessions.filter(_=>!Ot(_)&&mn(n,_.id).length));return g.length?b`<ul class="rows">${g.slice(0,6).map(_=>b`<li><button onClick=${()=>l(_.id)}>
          <span class="grow"><b>${U(n.types,_.typeId).name}, ${Ke(It(_.date))} à ${ze(_.time)}</b><small>${mn(n,_.id).map(I=>Re(U(n.members,I.memberId))).join(", ")}</small></span><span class="num">+${mn(n,_.id).length}</span></button></li>`)}</ul>`:b`<p class="dim">Aucune attente.</p>`})()}</section>
      <section class="panel"><h3>La semaine affichée</h3>
        ${n.coaches.map(g=>{let _=n.sessions.filter(P=>P.coachId===g.id&&P.date>=e&&P.date<=re(e,6)),I=ct(_,P=>P.capacity),M=ct(_,P=>rn(n,P.id).length);return b`<div class="week-coach"><span><b>${g.first}</b> ${_.length} cours</span><${Ao} value=${M} max=${I||1} label=${`${g.first} : ${M} places prises sur ${I}`} /><em>${M}/${I}</em></div>`})}</section>
    </div>
    ${o&&!c&&b`<${_a} state=${n} id=${o} onClose=${()=>l(null)} onEdit=${u} />`}
    ${c&&b`<${ya} state=${n} session=${c} onClose=${()=>u(null)} />`}
  </div>`}var Ma,Mr,np,O0=Ue(()=>{mt();Lt();ps();qt();bt();at();Bu();Ma=52,Mr=Rt(Ju),np=Rt(Ku)});function SS(){let[n,e]=z({work:40,rest:20,rounds:8}),[t,i]=z(!1),[s,r]=z(0),a=jt(0);ft(()=>{if(!t)return;a.current=Date.now()-s*1e3;let p=setInterval(()=>r(Math.floor((Date.now()-a.current)/1e3)),200);return()=>clearInterval(p)},[t]);let o=n.work+n.rest,l=o*n.rounds,c=s>=l;ft(()=>{c&&t&&(i(!1),xe("Série d’intervalles terminée."))},[c]);let u=s%o,d=u<n.work,h=c?0:d?n.work-u:o-u,m=p=>x=>{e({...n,[p]:Math.max(1,Math.min(600,Number(x.target.value)||1))}),r(0),i(!1)};return b`<section class=${"panel chrono"+(t&&d?" working":"")}>
    <h3>Chrono d’intervalles</h3>
    <p class="chrono-num" role="timer">${String(Math.floor(h/60))}:${String(h%60).padStart(2,"0")}</p>
    <p class="chrono-state">${c?"Terminé":`${d?"Effort":"Repos"} · tour ${Math.min(n.rounds,Math.floor(s/o)+1)} sur ${n.rounds}`}</p>
    <div class="chrono-set">${[["work","Effort (s)"],["rest","Repos (s)"],["rounds","Tours"]].map(([p,x])=>b`<label><span>${x}</span><input class="input" type="number" min="1" value=${n[p]} onChange=${m(p)} /></label>`)}</div>
    <div class="actions start"><button class="btn" onClick=${()=>{c&&r(0),i(!t)}}><${pe} name=${t?"pause":"play"} size=${16} />${t?"Pause":"Lancer"}</button>
      <button class="btn ghost" onClick=${()=>{i(!1),r(0)}}>Remettre à zéro</button></div>
  </section>`}function wS({state:n,booking:e,session:t}){let i=U(n.members,e.memberId),[s,r]=z(null),a=n.programs.find(p=>p.memberId===i.id),o=a?a.days.flatMap(p=>p.items):[],c={force:["deadlift","squat","front","bench","thrust"],puissance:["boxjump","kbswing","squat"],course:["sprint","tempo","calf"],mobilite:["plank","pallof","facepull"]}[t.typeId].map(p=>o.find(x=>x.exId===p)).find(Boolean),u=c&&Mi(a,c,Si(a)),d=(i.health||[]).filter(p=>p.active),h=n.checkins.filter(p=>p.memberId===i.id).sort((p,x)=>x.date.localeCompare(p.date))[0],m=p=>{p.preventDefault(),s.trim()&&(ve(x=>{let f=U(x.members,i.id);f.notes=[...f.notes||[],{id:Ee(x,"z"),at:en(),by:t.coachId,text:s.trim()}]}),xe(`Note ajoutée à la fiche de ${i.first}.`)),r(null)};return b`<li class=${"athlete-row "+e.status}>
    <button class="who-cell" onClick=${()=>we("/gestion/membres/"+i.id)}><${Pt} who=${i} /><span><b>${Re(i)}</b><small>${i.goal}</small></span></button>
    <div class="athlete-load">${c?b`<b>${Ut(Mt(c.exId))}</b><span>${c.sets} × ${c.reps}${u?` à ${Xe(u,1)} kg`:""}</span>`:b`<b>Sans programme</b><span>Charge à la sensation</span>`}</div>
    <div class="athlete-care">
      ${d.map(p=>b`<p class="warn"><${pe} name="alert" size=${14} /><span><b>${p.zone}.</b> ${p.precaution}</span></p>`)}
      ${h&&h.date>=TS(3)&&(h.sore>=4||h.sleep<=2)&&b`<p class="warn"><${pe} name="heart" size=${14} /><span>Fatigue signalée le ${Ze(h.date).replace(/\.$/,"")}.</span></p>`}
      ${!d.length&&b`<p class="dim">${i.note||"Rien de particulier."}</p>`}
    </div>
    <span class="presence" role="group" aria-label=${`Présence de ${Re(i)}`}>
      <button aria-pressed=${e.status==="present"} onClick=${()=>va(e.id,"present")}>Présent</button>
      <button class="no" aria-pressed=${e.status==="absent"} onClick=${()=>va(e.id,"absent")}>Absent</button>
    </span>
    <button class="btn ghost small" onClick=${()=>r(s===null?"":null)}>Noter</button>
    ${s!==null&&b`<form class="athlete-note" onSubmit=${m}><input class="input" autofocus maxlength="200" placeholder="Ressenti, charge, correction…" aria-label=${`Note sur ${Re(i)}`} value=${s} onInput=${p=>r(p.target.value)} /><button class="btn small" type="submit">Ajouter</button></form>`}
  </li>`}function B0({state:n,id:e}){let t=te(),i=Bt(n.sessions.filter(x=>x.date===t)),s=i.find(x=>!es(x))||i.at(-1)||Bt(n.sessions.filter(x=>x.date>t))[0],r=U(n.sessions,e)||s,[a,o]=z(0);if(!r)return b`<div class="page"><h1>Séance en direct</h1><${_t} title="Aucun cours à venir">Ajoutez un cours au planning.<//></div>`;let l=U(n.types,r.typeId),c=U(n.coaches,r.coachId),u=MS[r.typeId],d=u[Math.min(a,u.length-1)],h=rn(n,r.id),m=r.date<=t,p=Bt(n.sessions.filter(x=>x.date===r.date));return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Séance en direct</h1><p class="dim">${l.name} · ${Ke(Wn(r.date))} à ${ze(r.time)} · ${c.first} · ${U(n.rooms,r.roomId).name}</p></div>
      <div class="seg" role="group" aria-label="Cours du jour">${p.map(x=>b`<button aria-selected=${x.id===r.id} onClick=${()=>{o(0),we("/gestion/direct/"+x.id)}}>${ze(x.time)}</button>`)}</div></header>
    <div class="live-grid">
      <div class="live-demo">
        <${vi} move=${d[2]} tempo=${.55} />
        <ol class="live-plan">${u.map((x,f)=>b`<li><button aria-current=${f===a?"step":null} onClick=${()=>o(f)}><span>${x[1]} min</span><b>${x[0]}</b><small>${x[3]}</small></button></li>`)}</ol>
      </div>
      <section class="panel roster">
        <header class="panel-head"><h3>Sur le tapis</h3><span class="dim">${h.filter(x=>x.status==="present").length} présent${h.filter(x=>x.status==="present").length>1?"s":""} sur ${h.length} inscrits</span></header>
        ${!m&&b`<p class="dim">Le cours n’a pas encore eu lieu : vous pouvez préparer les charges et les notes.</p>`}
        ${h.length?b`<ul>${h.map(x=>b`<${wS} state=${n} booking=${x} session=${r} key=${x.id} />`)}</ul>`:b`<${_t} title="Personne d’inscrit">Les inscriptions apparaissent ici.<//>`}
      </section>
      <${SS} />
    </div>
  </div>`}var MS,TS,z0=Ue(()=>{mt();Lt();Ki();qt();bt();ti();at();_r();Qi();MS={force:[["Échauffement",12,"squat","Mobilité de hanches et d’épaules, puis barre à vide."],["Mouvement lourd",24,"lift","Quatre séries montantes, une correction par personne et par série."],["Complément",18,"row","Tirage et gainage en binôme."],["Retour au calme",6,"plank","Respiration et notes de charges."]],puissance:[["Échauffement",10,"run","Corde, montées de genoux, sauts de faible amplitude."],["Sauts",14,"jump","Peu de répétitions, qualité de réception."],["Lancers et sprints",16,"swing","Effort court, récupération complète."],["Retour au calme",5,"squat","Mobilité de cheville."]],course:[["Footing",12,"run","En aisance, on parle."],["Éducatifs",8,"lunge","Foulées bondissantes et talons-fesses."],["Bloc principal",22,"run","Fractionné à l’allure de chacun."],["Retour au calme",8,"calf","Marche puis mollets."]],mobilite:[["Respiration",5,"plank","Allongé puis à quatre pattes."],["Hanches",14,"squat","Accroupi tenu et fentes longues."],["Épaules",14,"press","Amplitude sans douleur."],["Chaîne arrière",12,"thrust","Ponts lents."]]};TS=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10)});function AS({state:n,request:e}){let t=U(n.sessions,e.sessionId),i=Bt(n.sessions.filter(v=>!Ot(v)&&v.date<=re(te(),21))),[s,r]=z(t&&!Ot(t)?t.id:""),[a,o]=z(()=>n.plans.find(v=>v.price>0&&!v.hidden)?.id),[l,c]=z(!1),[u,d]=z("Le créneau n’est plus disponible. Proposons un autre horaire : répondez à ce message."),h=U(n.sessions,s),m=e.memberId&&U(n.members,e.memberId),p=h&&U(n.coaches,h.coachId),x=()=>{let v=I0(n,e,s);if(!v.ok)return xe(v.reason,{error:!0});we("/gestion/demandes/"+e.id),xe(v.wait?"Cours complet : inscription sur liste d’attente.":`Essai confirmé. ${e.first} le voit dans son espace.`)},f=async()=>{await gn({title:"Supprimer la demande",text:`La demande de ${e.first} ${e.last} disparaît de la liste.`})&&(Vt("Demande supprimée.",()=>ve(v=>{v.requests=v.requests.filter(y=>y.id!==e.id)})),we("/gestion/demandes"))};return b`<section class="panel detail">
    <button class="btn link back" onClick=${()=>we("/gestion/demandes")}><${pe} name="left" size=${16} />Toutes les demandes</button>
    <header class="panel-head"><h2>${e.first} ${e.last}</h2><${xt} tone=${zu[e.status][0]}>${zu[e.status][1]}<//></header>
    <p class="dim">Reçue ${G0(e)} depuis le site</p>
    <dl class="facts">
      <div><dt>E-mail</dt><dd>${e.email}</dd></div>
      <div><dt>Téléphone</dt><dd>${e.phone}</dd></div>
      <div><dt>Objectif</dt><dd>${e.goal}</dd></div>
      <div><dt>Créneau demandé</dt><dd>${t?`${U(n.types,t.typeId).name}, ${It(t.date)} à ${ze(t.time)}`:"non précisé"}</dd></div>
    </dl>
    ${e.message&&b`<blockquote>${e.message}</blockquote>`}

    ${e.status==="new"&&b`<div class="stack">
      <${me} label="Séance d’essai à confirmer" hint=${h?`${p.first} ${p.last} · ${an(n,h)||"aucune"} place${an(n,h)>1?"s":""} libre${an(n,h)>1?"s":""}${an(n,h)?"":" : liste d’attente"}`:null}>
        <select value=${s} onChange=${v=>r(v.target.value)}><option value="">Choisir</option>
          ${i.map(v=>b`<option value=${v.id}>${Ke(Wn(v.date))}, ${ze(v.time)} · ${U(n.types,v.typeId).name} (${an(n,v)||"complet"})</option>`)}</select><//>
      <div class="actions">
        <button class="btn ghost" onClick=${()=>c(!0)}>Refuser</button>
        <button class="btn" disabled=${!s} onClick=${x}>Confirmer la séance d’essai</button>
      </div>
    </div>`}

    ${e.status==="confirmed"&&b`<div class="stack">
      <p>Séance d’essai inscrite au planning. Après le cours, ouvrez la formule choisie : la facture est créée aussitôt.</p>
      <${me} label="Formule à proposer"><select value=${a} onChange=${v=>o(v.target.value)}>
        ${n.plans.filter(v=>v.price>0&&!v.hidden).map(v=>b`<option value=${v.id}>${v.name} · ${(v.price/100).toLocaleString("fr-FR")} €${v.kind==="abo"?" / mois":""}</option>`)}</select><//>
      <div class="actions">
        <button class="btn ghost" onClick=${()=>we("/gestion/programmes/"+m.id)}>Préparer le programme</button>
        <button class="btn" onClick=${()=>ku(m.id,a,e.id)}>Ouvrir la formule et facturer</button>
      </div>
    </div>`}

    ${e.reply&&b`<p>Réponse envoyée : « ${e.reply} »</p>`}
    <div class="actions start">
      ${m&&b`<button class="btn ghost small" onClick=${()=>we("/gestion/membres/"+m.id)}>Fiche membre</button>`}
      <button class="btn ghost small" onClick=${()=>we("/client/accueil/"+e.id)}>Voir son espace</button>
      <button class="btn link danger-link" onClick=${f}>Supprimer</button>
    </div>
    ${l&&b`<${wt} title="Refuser la demande" onClose=${()=>c(!1)}>
      <${me} label="Message à la personne"><textarea rows="4" value=${u} onInput=${v=>d(v.target.value)}></textarea><//>
      <div class="actions"><button class="btn ghost" onClick=${()=>c(!1)}>Annuler</button><button class="btn danger" disabled=${!u.trim()} onClick=${()=>{P0(e,u.trim()),c(!1)}}>Refuser la demande</button></div>
    <//>`}
  </section>`}function ES({state:n}){let e=re(te(),-365),t=n.requests.filter(s=>s.at.slice(0,10)>=e),i=[["Demandes reçues",t.length],["Essais confirmés",t.filter(s=>s.status==="confirmed"||s.status==="converted").length],["Devenus membres",t.filter(s=>s.status==="converted").length]];return b`<dl class="funnel">${i.map(([s,r])=>b`<div style=${`--w:${t.length?Math.round(r/t.length*100):0}%`}><dt>${s}</dt><dd>${r}<small>${t.length?Math.round(r/t.length*100):0} %</small></dd></div>`)}</dl>`}function H0({state:n,id:e}){let[t,i]=z("open"),[s,r]=z(""),a=V0.find(c=>c[0]===t)[2],o=n.requests.filter(c=>a(c)&&`${c.first} ${c.last} ${c.email} ${c.goal}`.toLowerCase().includes(s.trim().toLowerCase())).sort((c,u)=>u.at.localeCompare(c.at)),l=U(n.requests,e)||(window.innerWidth>1e3?o[0]:null);return b`<div class=${"page"+(e?" has-detail":"")}>
    <header class="page-head"><h1>Demandes</h1><p class="dim">Les séances d’essai réservées sur le site.</p></header>
    <${ES} state=${n} />
    <div class="split">
      <div class="split-list">
        <input class="input" type="search" placeholder="Chercher un nom, un objectif" aria-label="Chercher une demande" value=${s} onInput=${c=>r(c.target.value)} />
        <div class="chips" role="group" aria-label="Filtre">${V0.map(([c,u,d])=>b`<button aria-pressed=${t===c} onClick=${()=>i(c)}>${u} <small>${n.requests.filter(d).length}</small></button>`)}</div>
        ${o.length?b`<ul class="rows">${o.map(c=>b`<li><button class=${"pick"+(l?.id===c.id?" on":"")} onClick=${()=>we("/gestion/demandes/"+c.id)}>
          <span class="grow"><b>${c.first} ${c.last}</b><small>${c.goal} · ${G0(c)}</small></span><${xt} tone=${zu[c.status][0]}>${zu[c.status][1]}<//></button></li>`)}</ul>`:b`<${_t} title="Aucune demande ici">${t==="open"?"Tout est traité. Les nouvelles demandes du site arrivent dans cette liste.":"Changez de filtre ou de recherche."}<//>`}
      </div>
      ${l?b`<${AS} state=${n} request=${l} key=${l.id} />`:b`<div class="panel detail empty-detail"><p class="dim">Choisissez une demande.</p></div>`}
    </div>
  </div>`}var zu,V0,G0,W0=Ue(()=>{mt();Lt();qt();bt();at();Qi();zu={new:["hot","Nouvelle"],confirmed:["ok","Essai confirmé"],converted:["mute","Devenu membre"],declined:["bad","Refusée"]},V0=[["open","À traiter",n=>n.status==="new"],["confirmed","Essais confirmés",n=>n.status==="confirmed"],["done","Terminées",n=>n.status==="converted"||n.status==="declined"],["all","Toutes",()=>!0]],G0=n=>`${sn(n.at.slice(0,10))} à ${ze(n.at.slice(11))}`});function CS(n){let e=new Map;for(let t of n.messages){let i=t.memberId+"|"+(t.topic||"Studio");e.has(i)||e.set(i,{key:i,memberId:t.memberId,topic:t.topic||"Studio",list:[]}),e.get(i).list.push(t)}return[...e.values()].map(t=>(t.list.sort((i,s)=>i.at.localeCompare(s.at)),t.last=t.list.at(-1),t.unread=t.list.filter(i=>!i.read&&i.from==="member").length,t.waiting=t.last.from==="member",t)).filter(t=>U(n.members,t.memberId)).sort((t,i)=>i.last.at.localeCompare(t.last.at))}function $S({state:n,onClose:e}){let[t,i]=z({memberId:"",template:"",topic:"",text:""}),[s,r]=z(""),a=l=>{if(!l)return i({...t,template:""});let c=U(n.members,t.memberId),u=id(n,l,{prenom:c?.first||"…",reste:"quelques séances"});i({...t,template:l,topic:u.topic,text:u.text})};return b`<${wt} title="Nouveau message" onClose=${()=>e()}>
    <form class="stack" onSubmit=${l=>{if(l.preventDefault(),!t.memberId||!t.topic.trim()||!t.text.trim())return r("Choisissez un membre, un sujet et écrivez le message.");if(/\{\w+\}/.test(t.text))return r("Complétez les champs entre accolades avant d’envoyer.");ve(c=>{c.messages.push({id:Ee(c,"x"),memberId:t.memberId,topic:t.topic.trim(),from:"studio",text:t.text.trim(),at:en(),read:!1})}),xe("Message envoyé (simulation)."),we("/gestion/messages/"+t.memberId),e(t.memberId+"|"+t.topic.trim())}} noValidate>
      <${me} label="Membre"><select value=${t.memberId} onChange=${l=>i({...t,memberId:l.target.value})}><option value="">Choisir…</option>${n.members.filter(l=>!l.former).sort((l,c)=>l.last.localeCompare(c.last)).map(l=>b`<option value=${l.id}>${l.last} ${l.first}</option>`)}</select><//>
      <${me} label="Modèle"><select value=${t.template} onChange=${l=>a(l.target.value)}><option value="">Sans modèle</option>${n.templates.map(l=>b`<option value=${l.id}>${l.name}</option>`)}</select><//>
      <${me} label="Sujet"><input value=${t.topic} maxlength="60" onInput=${l=>i({...t,topic:l.target.value})} /><//>
      <${me} label="Message"><textarea rows="5" maxlength="600" value=${t.text} onInput=${l=>i({...t,text:l.target.value})}></textarea><//>
      ${s&&b`<p class="form-error" role="alert">${s}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${()=>e()}>Annuler</button><button class="btn" type="submit">Envoyer</button></div>
    </form>
  <//>`}function q0({state:n,id:e}){let t=CS(n),[i,s]=z("all"),[r,a]=z(""),[o,l]=z(null),[c,u]=z(!1),d=t.filter(x=>(i==="all"||(i==="wait"?x.waiting:x.memberId&&U(n.members,x.memberId).coachId===i))&&`${Re(U(n.members,x.memberId))} ${x.topic} ${x.list.map(f=>f.text).join(" ")}`.toLowerCase().includes(r.trim().toLowerCase())),h=t.find(x=>x.key===o)||(e?t.find(x=>x.memberId===e&&x.unread)||t.find(x=>x.memberId===e):null)||d.find(x=>x.unread)||d[0],m=h&&U(n.members,h.memberId),p=m&&n.bookings.filter(x=>x.memberId===m.id&&x.status==="booked").map(x=>U(n.sessions,x.sessionId)).filter(x=>x&&x.date>=h.last.at.slice(0,10)).sort((x,f)=>x.date.localeCompare(f.date))[0];return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Messages</h1><p class="dim">${t.filter(x=>x.waiting).length} fils attendent une réponse du studio.</p></div>
      <div class="tools"><button class="btn" onClick=${()=>u(!0)}><${pe} name="plus" size=${17} />Nouveau message</button></div></header>
    <div class="inbox">
      <div class="stack">
        <input class="input" type="search" placeholder="Chercher un nom, un sujet, un mot" aria-label="Chercher dans les messages" value=${r} onInput=${x=>a(x.target.value)} />
        <div class="chips small" role="group" aria-label="Filtre">
          <button aria-pressed=${i==="all"} onClick=${()=>s("all")}>Tous</button>
          <button aria-pressed=${i==="wait"} onClick=${()=>s("wait")}>À répondre</button>
          ${n.coaches.map(x=>b`<button aria-pressed=${i===x.id} onClick=${()=>s(x.id)}>Suivis de ${x.first}</button>`)}
        </div>
        <ul class="thread-list scroll">${d.map(x=>b`<li key=${x.key}><button aria-pressed=${h?.key===x.key} onClick=${()=>l(x.key)}>
          <b>${Re(U(n.members,x.memberId))}${x.unread?b` <i class="count">${x.unread}</i>`:""}</b>
          <time>${Ze(x.last.at.slice(0,10))}</time>
          <small>${x.topic} · ${x.last.text}</small></button></li>`)}</ul>
        ${!d.length&&b`<p class="dim">Aucun fil avec ce filtre.</p>`}
      </div>
      <section class="panel">
        ${h?b`<header class="panel-head"><h3>${h.topic}</h3>${h.waiting?b`<${xt} tone="warn">à répondre<//>`:b`<${xt}>répondu<//>`}</header>
          <${ga} state=${n} memberId=${h.memberId} topic=${h.topic} side="studio" key=${h.key} />`:b`<${_t} title="Aucun message">Les échanges avec les membres arrivent ici.<//>`}
      </section>
      ${m&&b`<aside class="panel context">
        <div class="person-line top"><${Pt} who=${m} size="large" /><p><b>${Re(m)}</b><small>${m.goal}</small></p></div>
        <dl class="facts2 one">
          <div><dt>Formule</dt><dd>${pi(n,m.id)?.plan.name||"aucune"}</dd></div>
          <div><dt>Coach référent</dt><dd>${U(n.coaches,m.coachId).first}</dd></div>
          <div><dt>Prochaine séance</dt><dd>${p?`${Ze(p.date)}, ${U(n.types,p.typeId).name}`:"aucune"}</dd></div>
          ${(m.health||[]).map(x=>b`<div><dt>${x.zone}</dt><dd>${x.precaution}</dd></div>`)}
        </dl>
        <button class="btn ghost" onClick=${()=>we("/gestion/membres/"+m.id)}>Ouvrir la fiche</button>
      </aside>`}
    </div>
    ${c&&b`<${$S} state=${n} onClose=${x=>{u(!1),x&&l(x)}} />`}
  </div>`}var X0=Ue(()=>{mt();Lt();Nu();qt();bt();at()});function ip({state:n,member:e,onClose:t}){let[i,s]=z(e||{first:"",last:"",email:"",phone:"",goal:wo[0],coachId:n.coaches[0].id,note:""}),[r,a]=z({}),o=c=>u=>s({...i,[c]:u.target.value});return b`<${wt} title=${e?"Modifier la fiche":"Nouveau membre"} onClose=${t}>
    <form class="stack" onSubmit=${c=>{c.preventDefault();let u={};if(i.first.trim()||(u.first="Prénom obligatoire."),i.last.trim()||(u.last="Nom obligatoire."),/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.email.trim())?n.members.some(m=>m.id!==i.id&&m.email.toLowerCase()===i.email.trim().toLowerCase())&&(u.email="Cette adresse est déjà utilisée."):u.email="Adresse incomplète.",i.phone.replace(/\D/g,"").length<10&&(u.phone="Numéro à dix chiffres."),a(u),Object.keys(u).length)return;let d={...i,first:i.first.trim(),last:i.last.trim(),email:i.email.trim(),phone:i.phone.trim()},h=ve(m=>{if(d.id)return Object.assign(U(m.members,d.id),d),d.id;let p={...d,id:Ee(m,"m"),since:te(),planId:"essai",job:"",health:[],measures:[],goals:[]};return m.members.push(p),p.id});xe(e?"Fiche enregistrée.":`${d.first} ajouté au studio.`),t(),e||we("/gestion/membres/"+h)}} noValidate>
      <div class="row2"><${me} label="Prénom" error=${r.first}><input value=${i.first} onInput=${o("first")} maxlength="40" /><//><${me} label="Nom" error=${r.last}><input value=${i.last} onInput=${o("last")} maxlength="40" /><//></div>
      <div class="row2"><${me} label="E-mail" error=${r.email}><input type="email" value=${i.email} onInput=${o("email")} maxlength="80" /><//><${me} label="Téléphone" error=${r.phone}><input type="tel" value=${i.phone} onInput=${o("phone")} maxlength="20" /><//></div>
      <${me} label="Objectif"><input value=${i.goal} onInput=${o("goal")} maxlength="120" list="goals" /><datalist id="goals">${wo.map(c=>b`<option value=${c}></option>`)}</datalist><//>
      <${me} label="Coach référent"><select value=${i.coachId} onChange=${o("coachId")}>${n.coaches.map(c=>b`<option value=${c.id}>${c.first} ${c.last}</option>`)}</select><//>
      <${me} label="Notes (blessures, contraintes)"><textarea rows="3" value=${i.note} onInput=${o("note")} maxlength="400"></textarea><//>
      <div class="actions"><button type="button" class="btn ghost" onClick=${t}>Annuler</button><button class="btn" type="submit">${e?"Enregistrer":"Créer la fiche"}</button></div>
    </form>
  <//>`}function RS(n){let e=te();return n.members.map(t=>{let i=t.former?null:pi(n,t.id),s=n.invoices.filter(o=>o.memberId===t.id&&Wt(o)!=="paid"),r=Bt(n.bookings.filter(o=>o.memberId===t.id&&o.status==="booked").map(o=>U(n.sessions,o.sessionId)).filter(o=>o&&!Ot(o)))[0],a=Tn(n,t.id);return{m:t,f:i,owed:s,late:s.some(o=>Wt(o)==="late"),low:i&&!i.unlimited&&!i.weekly&&i.left<=n.settings.lowCredits&&i.plan.id!=="essai",next:r,last:br(a),month:Jn(a,re(e,-28),e)}})}function j0({state:n}){let[e,t]=z(""),[i,s]=z("all"),[r,a]=z(""),[o,l]=z(["name",1]),[c,u]=z(new Set),[d,h]=z("absent"),[m,p]=z(!1),[x,f]=z(25),v=RS(n),y=new Set(Os(n).map(T=>T.m.id)),A=T=>T.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),S=A(e.trim()),w=Y0.find(T=>T[0]===i)[2],E={name:T=>T.m.last,coach:T=>U(n.coaches,T.m.coachId)?.first||"",formula:T=>T.f?.plan.name||"zz",month:T=>T.month,last:T=>T.last||"",since:T=>T.m.since}[o[0]],g=v.filter(T=>w(T,y)&&(!r||T.m.coachId===r)&&A(`${Re(T.m)} ${T.m.email} ${T.m.phone} ${T.m.goal}`).includes(S)).sort((T,O)=>{let N=E(T),q=E(O);return(typeof N=="number"?N-q:String(N).localeCompare(String(q)))*o[1]||T.m.last.localeCompare(O.m.last)}),_=g.filter(T=>c.has(T.m.id)),I=T=>u(O=>{let N=new Set(O);return N.has(T)?N.delete(T):N.add(T),N}),M=g.length>0&&_.length===g.length,P=()=>Ui("membres-kadran.csv",["Nom","Prénom","E-mail","Téléphone","Formule","Coach","Arrivée","Dernière venue","Séances sur 4 semaines"],(_.length?_:g).map(T=>[T.m.last,T.m.first,T.m.email,T.m.phone,T.f?.plan.name||"",U(n.coaches,T.m.coachId)?.first||"",qe(T.m.since),T.last?qe(T.last):"",T.month])),C=([T,O])=>b`<th scope="col" aria-sort=${o[0]===T?o[1]>0?"ascending":"descending":"none"}><button onClick=${()=>l([T,o[0]===T?-o[1]:["month","last","since"].includes(T)?-1:1])}>${O}${o[0]===T?o[1]>0?" ↑":" ↓":""}</button></th>`;return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Membres</h1><p class="dim">${n.members.filter(T=>!T.former).length} actifs, ${n.members.filter(T=>T.former).length} anciens</p></div>
      <div class="tools"><button class="btn ghost" onClick=${P}><${pe} name="download" size=${17} />Exporter en CSV</button><button class="btn" onClick=${()=>p(!0)}><${pe} name="plus" size=${17} />Nouveau membre</button></div></header>
    <div class="filters">
      <input class="input" type="search" placeholder="Nom, téléphone, objectif" aria-label="Chercher un membre" value=${e} onInput=${T=>t(T.target.value)} />
      <select class="input auto" aria-label="Filtrer par coach" value=${r} onChange=${T=>a(T.target.value)}><option value="">Tous les coachs</option>${n.coaches.map(T=>b`<option value=${T.id}>${T.first} ${T.last}</option>`)}</select>
    </div>
    <div class="chips" role="group" aria-label="Filtre">${Y0.map(([T,O,N])=>b`<button aria-pressed=${i===T} onClick=${()=>{s(T),u(new Set)}}>${O} <small>${v.filter(q=>N(q,y)).length}</small></button>`)}</div>
    ${_.length>0&&b`<div class="bulk" role="region" aria-label="Actions groupées">
      <b>${_.length} sélectionné${_.length>1?"s":""}</b>
      <select class="input auto" aria-label="Modèle de message" value=${d} onChange=${T=>h(T.target.value)}>${n.templates.filter(T=>["absent","low"].includes(T.id)||T.id.startsWith("tp")).map(T=>b`<option value=${T.id}>${T.name}</option>`)}</select>
      <button class="btn small" onClick=${()=>{Ou(n,_.map(T=>T.m.id),d),u(new Set)}}>Envoyer le message</button>
      <button class="btn ghost small" onClick=${P}>Exporter la sélection</button>
      <button class="btn link" onClick=${()=>u(new Set)}>Tout désélectionner</button>
    </div>`}
    ${g.length===0?b`<${_t} title="Aucun membre trouvé">Essayez un autre nom ou retirez un filtre.<//>`:b`<table class="grid-table">
      <thead><tr><th class="pick-col"><input type="checkbox" aria-label="Tout sélectionner" checked=${M} onChange=${()=>u(M?new Set:new Set(g.map(T=>T.m.id)))} /></th>
        ${C(Uo[0])}${C(Uo[2])}${C(Uo[1])}${C(Uo[3])}${C(Uo[4])}<th scope="col">Prochaine</th><th scope="col">Suivi</th></tr></thead>
      <tbody>${g.slice(0,x).map(T=>b`<tr key=${T.m.id} class=${c.has(T.m.id)?"on":""}>
        <td class="pick-col"><input type="checkbox" aria-label=${`Sélectionner ${Re(T.m)}`} checked=${c.has(T.m.id)} onChange=${()=>I(T.m.id)} /></td>
        <td class="name-col"><button class="who-cell" onClick=${()=>we("/gestion/membres/"+T.m.id)}><${Pt} who=${T.m} size="small" /><span><b>${Re(T.m)}</b><small>${T.m.former?T.m.former.reason:T.m.goal}</small></span></button></td>
        <td class="formula-col">${T.f?b`<b>${T.f.plan.name.replace("Abonnement","Abo").replace(" séances","")}</b><small>${T.f.unlimited?"sans limite":T.f.label}</small>`:b`<small>${T.m.former?"parti le "+qe(T.m.former.on):"aucune"}</small>`}</td>
        <td class="opt">${U(n.coaches,T.m.coachId)?.first}</td>
        <td class="opt num" title="Séances sur quatre semaines">${T.month}</td>
        <td class="opt num">${T.last?Ze(T.last):"–"}</td>
        <td class="opt">${T.next?b`${Ze(T.next.date)}, ${ze(T.next.time)}`:b`<span class="dim">–</span>`}</td>
        <td class="flags">${T.late&&b`<${xt} tone="bad">impayé<//>`}${T.low&&b`<${xt} tone="warn">carnet bas<//>`}${y.has(T.m.id)&&!T.late&&!T.low&&b`<${xt} tone="warn">à relancer<//>`}</td>
      </tr>`)}</tbody></table>`}
    ${g.length>x&&b`<button class="btn ghost" onClick=${()=>f(x+40)}>Afficher les ${g.length-x} suivants</button>`}
    ${m&&b`<${ip} state=${n} onClose=${()=>p(!1)} />`}
  </div>`}var Y0,Uo,sp=Ue(()=>{mt();Lt();qt();bt();at();fs();yr();Gh();Qi();Y0=[["all","Actifs",n=>!n.m.former],["abo","Abonnés",n=>n.f?.plan.kind==="abo"],["carnet","Carnets",n=>n.f?.plan.kind==="carnet"&&n.f.plan.id!=="essai"],["essai","En essai",n=>n.f?.plan.id==="essai"],["watch","À relancer",(n,e)=>e.has(n.m.id)],["low","Bientôt à court",n=>n.low],["late","Impayés",n=>n.late],["none","Sans formule",n=>!n.f&&!n.m.former],["former","Anciens",n=>n.m.former]],Uo=[["name","Nom"],["coach","Coach"],["formula","Formule"],["month","Séances"],["last","Dernière venue"],["since","Arrivée"]]});function rp({state:n,id:e,onClose:t}){let i=U(n.invoices,e);return i?b`<${wt} title=${"Facture "+i.number} onClose=${t}><${Mu} state=${n} invoice=${i} member=${U(n.members,i.memberId)} /><//>`:null}function ap({state:n,id:e,onClose:t}){let i=U(n.invoices,e),[s,r]=z("Carte"),[a,o]=z(te());if(!i)return null;let l=a&&a<=te()&&a>=i.issued,c=u=>{u.preventDefault(),l&&(Vt(`${Ne(i.amount)} encaissés (simulation).`,()=>ve(d=>Er(d,e,s,a))),t())};return b`<${wt} title="Enregistrer un paiement" onClose=${t}>
    <p class="pay-amount">${Ne(i.amount)}</p>
    <p class="dim">${i.number} · ${i.label} · ${Re(U(n.members,i.memberId))}</p>
    <form class="stack" onSubmit=${c}>
      <div class="row2">
        <${me} label="Moyen"><select value=${s} onChange=${u=>r(u.target.value)}>${["Carte","Virement","Prélèvement","Espèces"].map(u=>b`<option value=${u}>${u}</option>`)}</select><//>
        <${me} label="Date" error=${l?null:"Entre l’émission et aujourd’hui."}><input type="date" value=${a} min=${i.issued} max=${te()} onInput=${u=>o(u.target.value)} /><//>
      </div>
      <p class="simulated"><${pe} name="alert" size=${18} /> Démonstration : aucun paiement réel n’est effectué.</p>
      <div class="actions"><button type="button" class="btn ghost" onClick=${t}>Annuler</button><button class="btn" type="submit" disabled=${!l}>Enregistrer</button></div>
    </form>
  <//>`}function IS({state:n,onClose:e}){let[t,i]=z({memberId:"",label:"",amount:""}),[s,r]=z({}),a=l=>{l.preventDefault();let c=Math.round(Number(String(t.amount).replace(",","."))*100),u={};if(t.memberId||(u.memberId="Choisissez un membre."),t.label.trim()||(u.label="Décrivez la prestation."),c>0&&c<=1e6||(u.amount="Montant entre 0,01 € et 10 000 €."),r(u),Object.keys(u).length)return;let d=ve(h=>Ia(h,{memberId:t.memberId,label:t.label.trim(),amount:c}));xe(`Facture ${d.number} créée.`),e()},o=Math.round(Number(String(t.amount).replace(",","."))*100)||0;return b`<${wt} title="Nouvelle facture" onClose=${e}>
    <form class="stack" onSubmit=${a} noValidate>
      <${me} label="Membre" error=${s.memberId}><select value=${t.memberId} onChange=${l=>i({...t,memberId:l.target.value})}><option value="">Choisir…</option>${[...n.members].sort((l,c)=>l.last.localeCompare(c.last)).map(l=>b`<option value=${l.id}>${l.last} ${l.first}</option>`)}</select><//>
      <${me} label="Prestation" error=${s.label}><input value=${t.label} onInput=${l=>i({...t,label:l.target.value})} maxlength="80" placeholder="Coaching individuel, 1 heure" /><//>
      <${me} label="Montant TTC (€)" error=${s.amount} hint=${o>0?`Dont TVA ${Tr} % : ${Ne(xs(o).tva)}`:null}><input inputmode="decimal" value=${t.amount} onInput=${l=>i({...t,amount:l.target.value})} /><//>
      <div class="actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Créer la facture</button></div>
    </form>
  <//>`}function LS(n,e=30){let t=te(),i=re(t,e),s=[];for(let r of n.members){if(r.former)continue;let a=n.memberships.filter(c=>c.memberId===r.id&&U(n.plans,c.planId).kind==="abo").sort((c,u)=>u.start.localeCompare(c.start))[0];if(!a)continue;let o=1,l=$t(a.start,1);for(;l<=t;)l=$t(a.start,++o);l<=i&&s.push({m:r,date:l,plan:U(n.plans,a.planId)})}return s.sort((r,a)=>r.date.localeCompare(a.date))}function Z0({state:n,id:e}){let[t,i]=z("all"),[s,r]=z(""),[a,o]=z(te().slice(0,7)),[l,c]=z(!1),[u,d]=z(null),[h,m]=z(e||null),[p,x]=z(20),[f,v]=z(""),y=LS(n),S=Array.from({length:6},(M,P)=>$t(te(),P-5).slice(0,7)).map(M=>({id:M,label:Ke(wr(M+"-01")),value:ct(n.invoices.filter(P=>P.paidAt?.startsWith(M)),P=>P.amount)})),w=n.invoices.filter(M=>M.paidAt?.startsWith(a)),E=n.invoices.filter(M=>Wt(M)==="open"),g=n.invoices.filter(M=>Wt(M)==="late"),_=n.invoices.filter(M=>(t==="all"||Wt(M)===t)&&(!f||M.issued.startsWith(f))&&`${M.number} ${M.label} ${Re(U(n.members,M.memberId))}`.toLowerCase().includes(s.trim().toLowerCase())).sort((M,P)=>P.issued.localeCompare(M.issued)||P.number.localeCompare(M.number)),I=async M=>{await gn({title:`Supprimer ${M.number}`,text:"La facture est retirée. Utilisez ceci pour une erreur de saisie."})&&Vt("Facture supprimée.",()=>ve(P=>{P.invoices=P.invoices.filter(C=>C.id!==M.id)}))};return b`<div class="page">
    <header class="page-head with-tools"><div><h1>Paiements</h1><p class="dim">Montants toutes taxes comprises, TVA ${Tr} %.</p></div>
      <div class="tools"><button class="btn ghost" onClick=${()=>Ui("factures-kadran.csv",["Numéro","Émise","Membre","Objet","TTC (€)","TVA (€)","Statut","Réglée le"],_.map(M=>[M.number,qe(M.issued),Re(U(n.members,M.memberId)),M.label,(M.amount/100).toFixed(2).replace(".",","),(xs(M.amount).tva/100).toFixed(2).replace(".",","),Ar[Wt(M)],M.paidAt?qe(M.paidAt):""]))}><${pe} name="download" size=${17} />Exporter</button>
        <button class="btn" onClick=${()=>c(!0)}><${pe} name="plus" size=${17} />Nouvelle facture</button></div></header>
    <div class="money-top">
      <section class="panel stats">
        <div><small>Encaissé en ${Kn(a+"-01")}</small><b>${Ne(ct(w,M=>M.amount))}</b><small>dont TVA ${Ne(ct(w,M=>xs(M.amount).tva))}</small></div>
        <div><small>À régler</small><b>${Ne(ct(E,M=>M.amount))}</b><small>${E.length} facture${E.length>1?"s":""}</small></div>
        <div class=${g.length?"alert":""}><small>En retard</small><b>${Ne(ct(g,M=>M.amount))}</b><small>${g.length} facture${g.length>1?"s":""}</small></div>
      </section>
      <section class="panel"><h3>Encaissements, six derniers mois</h3><${n0} items=${S} format=${M=>Xe(M/100)+" €"} label="Encaissements par mois" onPick=${o} picked=${a} /></section>
    </div>
    <div class="pay-grid">
    <div class="stack">
    <div class="filters">
      <select class="input auto" aria-label="Mois d’émission" value=${f} onChange=${M=>v(M.target.value)}><option value="">Tous les mois</option>${Array.from({length:12},(M,P)=>$t(te(),-P).slice(0,7)).map(M=>b`<option value=${M}>${Ke(Kn(M+"-15"))}</option>`)}</select>
      <input class="input" type="search" placeholder="Numéro, membre, formule" aria-label="Chercher une facture" value=${s} onInput=${M=>r(M.target.value)} />
    </div>
    <div class="chips" role="group" aria-label="Statut">${PS.map(([M,P])=>b`<button aria-pressed=${t===M} onClick=${()=>i(M)}>${P} <small>${M==="all"?n.invoices.length:n.invoices.filter(C=>Wt(C)===M).length}</small></button>`)}</div>
    ${_.length?b`<ul class="rows invoices">${_.slice(0,p).map(M=>{let P=U(n.members,M.memberId),C=Wt(M);return b`<li key=${M.id}>
        <span class="grow"><b>${Re(P)}</b><small>${M.number} · ${M.label} · émise ${Ze(M.issued)}${M.paidAt?` · réglée ${Ze(M.paidAt)} (${M.method.toLowerCase()})`:` · échéance ${qe(M.due)}`}${M.reminders.length?` · relancée ${M.reminders.length} fois`:""}</small></span>
        <b class="amount">${Ne(M.amount)}</b><${Lo} invoice=${M} />
        <span class="row-actions">
          <button class="btn ghost small" onClick=${()=>m(M.id)}>Voir</button>
          ${C==="late"&&b`<button class="btn ghost small" disabled=${M.reminders.at(-1)===te()} onClick=${()=>ba(M)}>${M.reminders.at(-1)===te()?"Relancée":"Relancer"}</button>`}
          ${!M.paidAt&&b`<button class="btn small" onClick=${()=>d(M.id)}>Encaisser</button>`}
          ${!M.paidAt&&b`<button class="icon-btn" aria-label=${"Supprimer "+M.number} onClick=${()=>I(M)}><${pe} name="trash" size=${16} /></button>`}
        </span></li>`})}</ul>
    ${_.length>p&&b`<button class="btn ghost" onClick=${()=>x(p+30)}>Afficher ${_.length-p} de plus</button>`}`:b`<${_t} title="Aucune facture">Aucune ne correspond à cette recherche.<//>`}
    </div>
    <aside class="panel">
      <header class="panel-head"><h3>Prélèvements à venir</h3><span class="dim">30 jours</span></header>
      <p class="big-money"><b>${Ne(ct(y,M=>M.plan.price))}</b><span>${y.length} abonnements, simulés</span></p>
      <ul class="rows">${y.slice(0,14).map(M=>b`<li><button onClick=${()=>we("/gestion/membres/"+M.m.id)}><${Pt} who=${M.m} size="small" /><span class="grow"><b>${Re(M.m)}</b><small>${Ze(M.date)} · ${M.plan.perWeek?"2 par semaine":"illimité"}</small></span><span class="num">${Ne(M.plan.price)}</span></button></li>`)}</ul>
      ${y.length>14&&b`<p class="dim">et ${y.length-14} autres.</p>`}
    </aside>
    </div>
    ${l&&b`<${IS} state=${n} onClose=${()=>c(!1)} />`}
    ${u&&b`<${ap} state=${n} id=${u} onClose=${()=>d(null)} />`}
    ${h&&b`<${rp} state=${n} id=${h} onClose=${()=>m(null)} />`}
  </div>`}var PS,op=Ue(()=>{mt();Lt();ps();qt();bt();at();Pu();ms();Qi();PS=[["all","Toutes"],["open","À régler"],["late","En retard"],["paid","Réglées"]]});function DS({member:n,onClose:e}){let[t,i]=z({label:"",unit:"kg",start:"",target:"",months:3}),[s,r]=z(""),a=l=>{l.preventDefault();let c=Number(String(t.start).replace(",",".")),u=Number(String(t.target).replace(",","."));if(!t.label.trim()||t.start===""||t.target===""||!Number.isFinite(c)||!Number.isFinite(u)||c===u)return r("Intitulé, valeur de départ et valeur visée (différentes) sont nécessaires.");ve(d=>{U(d.members,n.id).goals=[...n.goals||[],{id:Ee(d,"g"),label:t.label.trim(),unit:t.unit.trim(),start:c,current:c,target:u,due:$t(te(),Number(t.months))}]}),xe("Objectif ajouté. Le membre le voit dans son espace."),e()},o=l=>c=>i({...t,[l]:c.target.value});return b`<${wt} title="Nouvel objectif" onClose=${e}>
    <form class="stack" onSubmit=${a} noValidate>
      <${me} label="Intitulé"><input value=${t.label} onInput=${o("label")} maxlength="80" placeholder="Courir 5 km sans pause" /><//>
      <div class="row3"><${me} label="Départ"><input inputmode="decimal" value=${t.start} onInput=${o("start")} /><//><${me} label="Visé"><input inputmode="decimal" value=${t.target} onInput=${o("target")} /><//><${me} label="Unité"><input value=${t.unit} onInput=${o("unit")} maxlength="8" /><//></div>
      <${me} label="Échéance"><select value=${t.months} onChange=${o("months")}>${[1,3,6,12].map(l=>b`<option value=${l}>dans ${l} mois</option>`)}</select><//>
      ${s&&b`<p class="form-error" role="alert">${s}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Ajouter</button></div>
    </form>
  <//>`}function NS({state:n,member:e}){let[t,i]=z({zone:"",title:"",precaution:""}),[s,r]=z(!1),a=c=>{if(c.preventDefault(),!t.zone.trim()||!t.title.trim()||!t.precaution.trim())return xe("Indiquez la zone, le constat et la précaution.",{error:!0});ve(u=>{U(u.members,e.id).health=[...e.health||[],{id:Ee(u,"h"),zone:t.zone.trim(),title:t.title.trim(),precaution:t.precaution.trim(),since:te(),active:!0}]}),i({zone:"",title:"",precaution:""}),xe("Précaution ajoutée : elle s’affiche en séance.")},o=c=>Vt(c.active?"Précaution levée.":"Précaution réactivée.",()=>ve(u=>{let d=U(U(u.members,e.id).health,c.id);d.active=!d.active})),l=n.checkins.filter(c=>c.memberId===e.id).sort((c,u)=>u.date.localeCompare(c.date)).slice(0,8);return b`<div class="two">
    <section class="panel"><h3>Blessures et précautions</h3>
      ${e.health?.length?b`<ul class="care">${e.health.map(c=>b`<li class=${c.active?"":"closed"}><b>${c.zone}</b><p>${c.title}</p><small>${c.precaution} Depuis le ${qe(c.since)}.</small>
        <button class="btn link" onClick=${()=>o(c)}>${c.active?"Lever la précaution":"Réactiver"}</button></li>`)}</ul>`:b`<p class="dim">Rien au dossier.</p>`}
      <form class="stack" onSubmit=${a} noValidate>
        <div class="row2"><${me} label="Zone"><input value=${t.zone} maxlength="40" onInput=${c=>i({...t,zone:c.target.value})} /><//><${me} label="Constat"><input value=${t.title} maxlength="100" onInput=${c=>i({...t,title:c.target.value})} /><//></div>
        <${me} label="Précaution en séance"><input value=${t.precaution} maxlength="160" onInput=${c=>i({...t,precaution:c.target.value})} /><//>
        <button class="btn ghost" type="submit">Ajouter au dossier</button>
      </form>
    </section>
    <div class="stack">
      <section class="panel"><header class="panel-head"><h3>Questionnaire de santé</h3>${e.questionnaire?b`<${xt} tone="ok">signé le ${qe(e.questionnaire)}<//>`:b`<${xt} tone="warn">non rempli<//>`}</header>
        <button class="btn ghost" onClick=${()=>r(!0)}>Lire le questionnaire</button></section>
      <section class="panel"><h3>Récupération signalée</h3>
        ${l.length?b`<table class="data"><thead><tr><th>Jour</th><th>Sommeil</th><th>Courbatures</th><th>Énergie</th></tr></thead><tbody>
          ${l.map(c=>b`<tr><td>${Ze(c.date)}${c.note?b`<small class="block-note">${c.note}</small>`:""}</td><td>${c.sleep}/5</td><td>${c.sore}/5</td><td>${c.energy}/5</td></tr>`)}</tbody></table>`:b`<p class="dim">Aucune réponse depuis l’espace membre.</p>`}
      </section>
    </div>
    ${s&&b`<${Yn} title="Questionnaire de santé" onClose=${()=>r(!1)}><${Tu} state=${n} member=${e} /><//>`}
  </div>`}function FS({state:n,member:e}){let[t,i]=z(""),[s,r]=z({title:"",coachId:e.coachId,due:re(te(),7)}),a=[...e.notes||[]].sort((u,d)=>d.at.localeCompare(u.at)),o=n.tasks.filter(u=>u.memberId===e.id).sort((u,d)=>(u.done?1:0)-(d.done?1:0)||u.due.localeCompare(d.due)),l=u=>{u.preventDefault(),t.trim()&&(ve(d=>{let h=U(d.members,e.id);h.notes=[...h.notes||[],{id:Ee(d,"z"),at:en(),by:e.coachId,text:t.trim()}]}),i(""),xe("Note enregistrée."))},c=u=>{if(u.preventDefault(),!s.title.trim()||!s.due)return xe("Intitulé et échéance sont nécessaires.",{error:!0});ve(d=>{d.tasks.push({id:Ee(d,"o"),title:s.title.trim(),coachId:s.coachId,memberId:e.id,due:s.due,done:null})}),r({...s,title:""}),xe("Tâche assignée.")};return b`<div class="two">
    <section class="panel"><h3>Notes de l’équipe</h3>
      <form class="composer" onSubmit=${l}><input class="input" maxlength="300" placeholder="Ce que le prochain coach doit savoir" aria-label="Nouvelle note" value=${t} onInput=${u=>i(u.target.value)} /><button class="btn" type="submit" disabled=${!t.trim()}>Noter</button></form>
      <ul class="notes">${a.map(u=>b`<li><p>${u.text}</p><small>${U(n.coaches,u.by)?.first}, ${sn(u.at.slice(0,10))}</small></li>`)}
        ${e.note&&b`<li><p>${e.note}</p><small>${U(n.coaches,e.coachId)?.first}, note du dossier</small></li>`}</ul>
      <p class="dim">Invisibles pour le membre.</p>
    </section>
    <section class="panel"><h3>Tâches liées</h3>
      <ul class="tasks">${o.map(u=>b`<li class=${u.done?"done":""}><label><input type="checkbox" checked=${!!u.done} onChange=${()=>xa(u.id)} /><span><b>${u.title}</b><small>${U(n.coaches,u.coachId).first} · ${u.done?"fait":sn(u.due)}</small></span></label></li>`)}</ul>
      ${!o.length&&b`<p class="dim">Aucune tâche en cours.</p>`}
      <form class="stack" onSubmit=${c} noValidate>
        <${me} label="Nouvelle tâche"><input value=${s.title} maxlength="100" onInput=${u=>r({...s,title:u.target.value})} /><//>
        <div class="row2"><${me} label="Pour"><select value=${s.coachId} onChange=${u=>r({...s,coachId:u.target.value})}>${n.coaches.map(u=>b`<option value=${u.id}>${u.first}</option>`)}</select><//><${me} label="Échéance"><input type="date" value=${s.due} onInput=${u=>r({...s,due:u.target.value})} /><//></div>
        <button class="btn ghost" type="submit">Assigner</button>
      </form>
    </section>
  </div>`}function US(n,e,t,i){return[...i.map(r=>({at:r.issued,icon:"money",text:`${r.label} facturé, ${Ne(r.amount)}`,sub:r.paidAt?`${r.number}, réglée le ${qe(r.paidAt)}`:`${r.number}, à régler`})),...n.reviews.filter(r=>r.memberId===e.id).map(r=>({at:r.date,icon:"file",text:r.title,sub:r.text})),...n.messages.filter(r=>r.memberId===e.id).map(r=>({at:r.at.slice(0,10),icon:"message",text:r.from==="member"?`${e.first} a écrit`:"Le studio a écrit",sub:r.text})),...On(n,e.id).slice(0,5).map(r=>({at:r.bestDate,icon:"chart",text:`Record : ${Ut(Mt(r.exId)).toLowerCase()}`,sub:`${Xe(r.best,1)} kg × ${r.bestReps}`})),...t.slice(0,12).map(r=>({at:r.date,icon:"check",text:`${U(n.types,r.typeId).name} avec ${U(n.coaches,r.coachId).first}`,sub:r.status==="present"?`présent, ${ze(r.time)}`:"absent"})),{at:e.since,icon:"user",text:"Arrivée au studio",sub:e.goal}].sort((r,a)=>a.at.localeCompare(r.at))}function J0({state:n,id:e}){let t=U(n.members,e),[i,s]=z("resume"),[r,a]=z(!1),[o,l]=z(!1),[c,u]=z(()=>(n.plans.find(F=>F.price>0&&!F.hidden)||n.plans[0]).id),[d,h]=z(null),[m,p]=z(null),[x,f]=z(!1),[v,y]=z(null),[A,S]=z(14),[w,E]=z(null);if(!t)return b`<div class="page"><h1>Membre introuvable</h1><button class="btn" onClick=${()=>we("/gestion/membres")}>Retour aux membres</button></div>`;let g=te(),_=U(n.coaches,t.coachId),I=ni(n,e).map(F=>Ni(n,F)),M=n.bookings.filter(F=>F.memberId===e&&(F.status==="booked"||F.status==="wait")).map(F=>({b:F,s:U(n.sessions,F.sessionId)})).filter(F=>F.s&&!Ot(F.s)).sort((F,oe)=>(F.s.date+F.s.time).localeCompare(oe.s.date+oe.s.time)),P=Tn(n,e),C=n.invoices.filter(F=>F.memberId===e).sort((F,oe)=>oe.issued.localeCompare(F.issued)),T=C.filter(F=>!F.paidAt),O=n.programs.find(F=>F.memberId===e),N=Du(n,e),q=n.messages.filter(F=>F.memberId===e&&!F.read&&F.from==="member").length,W=Os(n).filter(F=>F.m.id===e),K=N.find(F=>F.topic===w)||N[0],B=US(n,t,P,C),D=async()=>{await gn({title:`Supprimer ${Re(t)}`,text:`Ses inscriptions à venir, son programme et ses messages seront effacés${T.length?`, ainsi que ${qn(T.length,"facture non réglée","factures non réglées")}`:""}. Les factures réglées restent en comptabilité.`})&&(Vt("Membre supprimé.",()=>ve(F=>{let oe=F.bookings.filter(H=>H.memberId===e).map(H=>H.sessionId);F.members=F.members.filter(H=>H.id!==e);for(let H of["memberships","bookings","programs","logs","messages","requests","tasks","reviews","cycles","checkins"])F[H]=F[H].filter(ne=>ne.memberId!==e);F.invoices=F.invoices.filter(H=>H.memberId!==e||H.paidAt),new Set(oe).forEach(H=>td(F,H))})),we("/gestion/membres"))},Z=[["resume","Résumé"],["programme","Programme"],["assiduite","Assiduité"],["objectifs","Objectifs"],["sante","Santé"],["mesures","Mesures"],["echanges","Échanges",q||null],["paiements","Paiements",T.length||null],["notes","Notes et tâches"]];return b`<div class="page wide member">
    <button class="btn link back" onClick=${()=>we("/gestion/membres")}><${pe} name="left" size=${16} />Membres</button>
    <header class="member-head">
      <${Pt} who=${t} size="large" />
      <div class="grow"><h1>${Re(t)}</h1><p class="dim">${[t.born&&`${lf(t.born)} ans`,t.job,`membre depuis le ${qe(t.since)}`,`suivi par ${_?.first}`].filter(Boolean).join(" · ")}</p>
        <p class="contact"><a href=${"mailto:"+t.email}>${t.email}</a> · <a href=${"tel:"+t.phone.replace(/\s/g,"")}>${t.phone}</a></p></div>
      <div class="tools">
        <button class="btn" onClick=${()=>we("/gestion/programmes/"+e)}><${pe} name="program" size=${17} />${O?"Programme":"Créer un programme"}</button>
        <button class="btn ghost" onClick=${()=>a(!0)}><${pe} name="edit" size=${17} />Modifier</button>
        <button class="btn ghost" onClick=${()=>we("/client/accueil/"+e)}>Voir son espace</button>
        <button class="icon-btn" aria-label="Supprimer le membre" onClick=${D}><${pe} name="trash" size=${18} /></button>
      </div>
    </header>
    <${Fi} label="Fiche" tabs=${Z} value=${i} onChange=${s} />

    ${i==="resume"&&b`<div class="summary">
      <div class="stack">
        <section class="panel">
          <h3>Objectif</h3>
          <p class="lead">${t.goal}</p>
          <ul class="goals">${(t.goals||[]).slice(0,2).map(F=>b`<${ma} state=${n} member=${t} goal=${F} />`)}</ul>
        </section>
        ${(t.health||[]).some(F=>F.active)&&b`<section class="panel"><h3>À savoir avant la séance</h3><ul class="care">${t.health.filter(F=>F.active).map(F=>b`<li><b>${F.zone}</b><p>${F.precaution}</p></li>`)}</ul></section>`}
        <section class="panel"><h3>Note du coach</h3><p>${[...t.notes||[]].sort((F,oe)=>oe.at.localeCompare(F.at))[0]?.text||t.note||"Rien de noté."}</p>
          <button class="btn link" onClick=${()=>s("notes")}>Notes et tâches</button></section>
      </div>
      <section class="panel">
        <h3>Chronologie</h3>
        <ol class="timeline-list">${B.slice(0,A).map(F=>b`<li><span class="mark"><${pe} name=${F.icon} size=${15} /></span><div><b>${F.text}</b><p>${F.sub}</p></div><time>${Ze(F.at)}${F.at.slice(0,4)!==g.slice(0,4)?" "+F.at.slice(0,4):""}</time></li>`)}</ol>
        ${B.length>A&&b`<button class="btn ghost" onClick=${()=>S(A+20)}>Voir plus</button>`}
      </section>
      <div class="stack">
        <section class="panel">
          <h3>Formule</h3>
          ${I.map(F=>b`<div><p class="lead">${F.plan.name}</p><p class="hot-text">${F.unlimited?"illimité":F.label}</p><p class="dim">${F.plan.kind==="abo"?`reconduit le ${Ze(re(F.ms.end,1))}`:`jusqu’au ${qe(F.ms.end)}`}</p></div>`)}
          ${!I.length&&b`<p>${t.former?`Parti le ${qe(t.former.on)} : ${t.former.reason.toLowerCase()}.`:"Aucune formule active : impossible de réserver."}</p>`}
          <button class="btn ghost" onClick=${()=>l(!0)}>Ouvrir une formule</button>
        </section>
        <section class="panel">
          <h3>Prochaines séances</h3>
          ${M.length?b`<ul class="rows">${M.slice(0,5).map(({b:F,s:oe})=>b`<li><span class="grow"><b>${U(n.types,oe.typeId).name}</b><small>${Ke(sn(oe.date))} à ${ze(oe.time)}${F.status==="wait"?", en attente":""}</small></span><button class="btn ghost small" onClick=${()=>Fo(F)}>Retirer</button></li>`)}</ul>`:b`<p class="dim">Rien de réservé.</p>`}
        </section>
        <section class="panel">
          <h3>En chiffres</h3>
          <ul class="rows plain">
            <li><span class="grow">Séances sur quatre semaines</span><b class="num">${Jn(P,re(g,-28),g)}</b></li>
            <li><span class="grow">Séances depuis l’arrivée</span><b class="num">${P.filter(F=>F.status==="present").length}</b></li>
            <li><span class="grow">Dernière venue</span><b class="num">${br(P)?Ze(br(P)):"–"}</b></li>
            <li><span class="grow">Réglé au total</span><b class="num">${Ne(ct(C.filter(F=>F.paidAt),F=>F.amount))}</b></li>
          </ul>
          ${W.map(F=>b`<p class="why">${F.label} : ${F.detail.toLowerCase()}.</p>`)}
        </section>
      </div>
    </div>`}

    ${i==="programme"&&b`<div class="stack">
      ${O?b`<section class="panel"><header class="panel-head"><h3>${O.name}</h3><span class="dim">semaine ${Si(O)} sur ${O.weeks}</span></header>
        <div class="program-days">${O.days.map(F=>b`<div><h4>${F.name} · ${_s(F)} min</h4><ul>${F.items.map(oe=>b`<li><${bi} move=${Mt(oe.exId).move} muscles=${Mt(oe.exId).primary} /><span><b>${Ut(Mt(oe.exId))}</b><small>${Yh(O,oe,Si(O))}</small></span></li>`)}</ul></div>`)}</div>
        <div class="actions start"><button class="btn" onClick=${()=>we("/gestion/programmes/"+e)}>Modifier le programme</button><button class="btn ghost" onClick=${()=>y("program")}>Imprimer la feuille</button></div></section>`:b`<${_t} title="Pas encore de programme">Créez-le depuis le constructeur.<//>`}
      <section class="panel"><h3>Cycles</h3><${Io} state=${n} memberId=${e} /></section>
      <${Jh} state=${n} memberId=${e} />
    </div>`}

    ${i==="assiduite"&&b`<${ep} state=${n} member=${t} />`}
    ${i==="objectifs"&&b`<div class="stack"><section class="panel">
      <header class="panel-head"><h3>Objectifs</h3><button class="btn small" onClick=${()=>f(!0)}>Ajouter un objectif</button></header>
      <ul class="goals big">${(t.goals||[]).map(F=>b`<li class="goal-wrap"><ul><${ma} state=${n} member=${t} goal=${F} /></ul>
        <button class="btn link" onClick=${()=>Vt("Objectif retiré.",()=>ve(oe=>{let H=U(oe.members,e);H.goals=H.goals.filter(ne=>ne.id!==F.id)}))}>Retirer</button></li>`)}</ul>
      ${!t.goals?.length&&b`<p class="dim">Aucun objectif fixé.</p>`}</section>
      <${Qh} state=${n} member=${t} /></div>`}
    ${i==="sante"&&b`<${NS} state=${n} member=${t} />`}
    ${i==="mesures"&&b`<${Kh} state=${n} member=${t} />`}
    ${i==="echanges"&&b`<div class="mail">
      <ul class="thread-list">${N.map(F=>b`<li><button aria-pressed=${K?.topic===F.topic} onClick=${()=>E(F.topic)}><b>${F.topic}</b><small>${F.list.at(-1).text}</small><time>${Ze(F.list.at(-1).at.slice(0,10))}</time></button></li>`)}</ul>
      <section class="panel">${K?b`<h3>${K.topic}</h3><${ga} state=${n} memberId=${e} topic=${K.topic} side="studio" key=${K.topic} />`:b`<p class="dim">Aucun échange pour l’instant.</p><button class="btn" onClick=${()=>we("/gestion/messages")}>Écrire un message</button>`}</section>
    </div>`}
    ${i==="paiements"&&b`<div class="two">
      <section class="panel span"><header class="panel-head"><h3>Factures</h3><span class="dim">${Ne(ct(T,F=>F.amount))} à régler</span></header>
        ${C.length?b`<div class="scroll-x"><table class="data"><thead><tr><th>Émise</th><th>Numéro</th><th>Objet</th><th class="r">TTC</th><th>Statut</th><th><span class="sr">Actions</span></th></tr></thead><tbody>
          ${C.map(F=>b`<tr><td>${qe(F.issued)}</td><td>${F.number}</td><td>${F.label}</td><td class="r">${Ne(F.amount)}</td><td><${Lo} invoice=${F} /></td>
            <td class="r"><button class="btn ghost small" onClick=${()=>p(F.id)}>Voir</button>${F.paidAt?"":b`<button class="btn small" onClick=${()=>h(F.id)}>Encaisser</button>`}${Wt(F)==="late"&&F.reminders.at(-1)!==g?b`<button class="btn ghost small" onClick=${()=>ba(F)}>Relancer</button>`:""}</td></tr>`)}</tbody></table></div>`:b`<${_t} title="Aucune facture">Ouvrez une formule payante pour en créer une.<//>`}
        <div class="actions start"><button class="btn ghost" onClick=${()=>y("contract")}>Contrat d’inscription</button></div>
      </section></div>`}
    ${i==="notes"&&b`<${FS} state=${n} member=${t} />`}

    ${r&&b`<${ip} state=${n} member=${t} onClose=${()=>a(!1)} />`}
    ${o&&b`<${wt} title="Ouvrir une formule" onClose=${()=>l(!1)}>
      <${me} label="Formule" hint=${`Démarre le ${qe(g)}. La facture est créée automatiquement.`}><select value=${c} onChange=${F=>u(F.target.value)}>
        ${n.plans.filter(F=>!F.hidden).map(F=>b`<option value=${F.id}>${F.name} · ${F.price?Ne(F.price):"offerte"}${F.kind==="abo"?" / mois":""}</option>`)}</select><//>
      <div class="actions"><button class="btn ghost" onClick=${()=>l(!1)}>Annuler</button><button class="btn" onClick=${()=>{ku(e,c,n.requests.find(F=>F.memberId===e&&F.status==="confirmed")?.id),l(!1)}}>Ouvrir la formule</button></div>
    <//>`}
    ${x&&b`<${DS} member=${t} onClose=${()=>f(!1)} />`}
    ${v&&b`<${Yn} title=${v==="program"?O.name:"Contrat d’inscription"} onClose=${()=>y(null)}>${v==="program"?b`<${ks} state=${n} program=${O} member=${t} />`:b`<${Su} state=${n} member=${t} />`}<//>`}
    ${d&&b`<${ap} state=${n} id=${d} onClose=${()=>h(null)} />`}
    ${m&&b`<${rp} state=${n} id=${m} onClose=${()=>p(null)} />`}
  </div>`}var K0=Ue(()=>{mt();Lt();qt();bt();fs();yr();ti();at();Ki();Nu();ms();sp();Qi();Pu();Po();Po();Ru();_r();op()});function Q0({map:n,volume:e,label:t,focus:i,onFocus:s}){return b`<figure>
    <svg viewBox="0 0 120 258" role="img" aria-label=${`Vue de ${t.toLowerCase()} : muscles sollicités`}>
      <path d=${kS} class="skin" />
      ${Object.entries(n).map(([r,a])=>b`<g class=${"muscle"+(i===r?" focus":"")} style=${`fill:${lp(e[r])}`} onPointerEnter=${()=>s(r)} onPointerLeave=${()=>s(null)} onClick=${()=>s(r)}>
        <title>${Qn[r]} : ${Xe(e[r],1)} séries</title>
        ${a.map(o=>b`<path d=${o} /><path d=${o} transform="matrix(-1 0 0 1 120 0)" />`)}
      </g>`)}
    </svg>
    <figcaption>${t}</figcaption>
  </figure>`}var kS,OS,BS,lp,ev,tv=Ue(()=>{mt();ti();at();kS="M60 4C52 4 48 10 48 19S52 36 60 36 72 28 72 19 68 4 60 4ZM55 35V42C50 45 42 45 37 48 31 51 29 58 28 68L23 100 17 132C15 137 17 144 21 143S26 136 26 132L34 103 41 76 45 100 44 118C41 126 41 134 42 146L45 180 47 192 46 212 48 238 45 250C45 254 56 254 56 250L56 238 58 210 57 192 59 160 60 134 61 160 63 192 62 210 64 238V250C64 254 75 254 75 250L72 238 74 212 73 192 75 180 78 146C79 134 79 126 76 118L75 100 79 76 86 103 94 132C94 136 95 142 99 143S105 137 103 132L97 100 92 68C91 58 89 51 83 48 78 45 70 45 65 42V35Z",OS={epaules:["M36 49C31 52 30 58 30 66C35 66 40 61 43 52C41 49 39 49 36 49Z"],pecs:["M44 52C42 58 41 66 43 70C48 74 55 73 59 69V51C54 49 48 49 44 52Z"],biceps:["M30 70C28 78 26 88 27 94C31 94 35 90 37 82C39 76 39 70 38 66C35 67 32 68 30 70Z"],abdos:["M51 77H58.5V89H51ZM51 91H58.5V103H51ZM52 105H58.5V122C55 120 53 116 52 105Z","M45 82L49 80 50 108 46 112Z"],quads:["M45 132C43 148 45 166 48 182C51 186 55 185 56 180C59 166 59 150 58 138C54 134 49 132 45 132Z"],mollets:["M49 198C47 208 48 222 51 232C54 224 55 210 55 198C53 196 51 196 49 198Z"]},BS={dos:["M59 42C54 46 47 47 43 51C44 60 48 68 59 82ZM43 64C43 74 46 86 51 96L59 100V86C52 78 47 72 43 64Z"],epaules:["M36 49C31 52 30 58 30 66C35 66 40 61 43 51C41 49 39 49 36 49Z"],triceps:["M30 70C27 80 26 90 27 96C31 96 36 90 38 80C39 75 39 70 38 66C35 67 32 68 30 70Z"],lombaires:["M51 100L59 103V118L49 116C49 110 50 104 51 100Z"],fessiers:["M46 119C43 126 43 134 45 140C50 144 56 143 59 138V121C55 119 50 118 46 119Z"],ischios:["M45 145C44 158 46 172 48 184L53 182 55 160 58 145C54 147 49 147 45 145Z"],mollets:["M48 194C45 202 45 212 49 222C52 224 55 221 57 214C58 206 57 198 56 194C53 192 50 192 48 194Z"]},lp=n=>n<=0?"var(--muscle-off)":`color-mix(in srgb, ${n>20?"#ffd08a":"var(--accent)"} ${Math.round(28+Math.min(1,n/14)*72)}%, var(--muscle-off))`;ev=({volume:n,focus:e,onFocus:t})=>b`<div class="bodymap">
  <${Q0} map=${OS} volume=${n} label="Face" focus=${e} onFocus=${t} />
  <${Q0} map=${BS} volume=${n} label="Dos" focus=${e} onFocus=${t} />
</div>`});function iv({onPick:n,onDrag:e,target:t}){let[i,s]=z(""),[r,a]=z(""),o=i.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),l=ei.filter(c=>(!r||c.family===r)&&(c.name+" "+c.primary.map(u=>Qn[u]).join(" ")).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(o));return b`<div class="library">
    <input class="input" type="search" placeholder="Exercice ou muscle" aria-label="Chercher un exercice" value=${i} onInput=${c=>s(c.target.value)} />
    <div class="chips small" role="group" aria-label="Famille"><button aria-pressed=${!r} onClick=${()=>a("")}>Tous</button>
      ${zS.map(c=>b`<button aria-pressed=${r===c} onClick=${()=>a(c)}>${c}</button>`)}</div>
    <ul>${l.map(c=>b`<li key=${c.id}>
      <div class="lib-drag" onPointerDown=${e&&(u=>e(u,{exId:c.id},Ut(c)))}>
        ${e&&b`<${pe} name="grip" size=${15} />`}
        <span><b>${Ut(c)}</b><small>${c.primary.map(u=>Qn[u]).join(", ")}</small></span>
      </div>
      <button class="icon-btn" aria-label=${`Ajouter ${Ut(c)} à ${t}`} onClick=${()=>n(c.id)}><${pe} name="plus" size=${17} /></button>
    </li>`)}</ul>
    ${!l.length&&b`<p class="dim">Aucun exercice ne correspond.</p>`}
  </div>`}function GS({program:n,day:e,item:t,index:i,week:s,onDrag:r,onShow:a,shown:o}){let l=Mt(t.exId),c=x=>f=>{let[v,y]=cp[x],A=Number(f.target.value);Number.isFinite(A)||(A=t[x]),A=Math.max(v,Math.min(y,x==="load"?Math.round(A*2)/2:Math.round(A))),f.target.value=A,gs(n.id,S=>{U(U(S.days,e.id).items,t.id)[x]=A})},u=x=>gs(n.id,f=>{let v=U(f.days,e.id).items,y=i+x;y<0||y>=v.length||([v[i],v[y]]=[v[y],v[i]])}),d=()=>Vt(`${Ut(l)} retiré.`,()=>gs(n.id,x=>{let f=U(x.days,e.id);f.items=f.items.filter(v=>v.id!==t.id)})),h=Mi(n,t,s),m=ii(n,t,s),p=(x,f)=>b`<label><span>${f}</span><input type="number" inputmode=${x==="load"?"decimal":"numeric"} min=${cp[x][0]} max=${cp[x][1]} step=${x==="load"?.5:x==="rest"?15:1} value=${t[x]} onChange=${c(x)} aria-label=${`${f}, ${Ut(l)}`} /></label>`;return b`<li class="item" data-item=${t.id}>
    <header>
      <span class="grip" onPointerDown=${x=>r(x,{itemId:t.id,dayId:e.id},Ut(l))} title="Glisser pour déplacer"><${pe} name="grip" size=${15} /></span>
      <button class="item-name" aria-pressed=${o} onClick=${a} title="Voir le geste">${Ut(l)}</button>
      <span class="item-tools">
        <button aria-label=${`Monter ${Ut(l)}`} disabled=${i===0} onClick=${()=>u(-1)}><${pe} name="up" size=${14} /></button>
        <button aria-label=${`Descendre ${Ut(l)}`} disabled=${i===e.items.length-1} onClick=${()=>u(1)}><${pe} name="down" size=${14} /></button>
        <button aria-label=${`Retirer ${Ut(l)}`} onClick=${d}><${pe} name="close" size=${14} /></button>
      </span>
    </header>
    <div class="item-fields">${p("sets","Séries")}${p("reps",xr(l)==="rép."?"Rép.":xr(l))}${p("load","kg")}${p("rest","Repos s")}</div>
    ${s>1&&b`<p class="item-week">Semaine ${s} : <b>${m} × ${t.reps}${h?` à ${Xe(h,1)} kg`:""}</b></p>`}
  </li>`}function sv({state:n,id:e}){let t=n.programs[0]?.memberId||n.members[0]?.id,i=U(n.members,e)||U(n.members,t),s=i&&n.programs.find(D=>D.memberId===i.id),[r,a]=z(()=>s?Si(s):1),[o,l]=z(null),[c,u]=z(null),[d,h]=z(null),[m,p]=z(null),[x,f]=z(null),v=jt(null),y=jt(null);if(!i)return b`<div class="page"><h1>Programmes</h1><${_t} title="Aucun membre">Créez un membre pour lui écrire un programme.<//></div>`;let A=b`<select class="input auto" aria-label="Membre" value=${i.id} onChange=${D=>we("/gestion/programmes/"+D.target.value)}>
    ${[...n.members].sort((D,Z)=>D.last.localeCompare(Z.last)).map(D=>b`<option value=${D.id}>${D.last} ${D.first}${n.programs.some(Z=>Z.memberId===D.id)?"":" (sans programme)"}</option>`)}
  </select>`,S=D=>{ve(Z=>{Z.programs.push({id:Ee(Z,"p"),memberId:i.id,coachId:i.coachId,name:D?D[0]:"Nouveau programme",start:vt(te()),weeks:6,progression:2.5,deload:!0,days:(D?D[1]:[[],[]]).map((F,oe)=>({id:Ee(Z,"d"),name:`Séance ${"ABCDE"[oe]}`,dow:[1,3,5][oe],items:F.map(H=>nv(Z,H))}))})}),a(1)};if(!s)return b`<div class="page">
    <header class="page-head with-tools"><div><h1>Programmes</h1><p class="dim">${Re(i)} · ${i.goal}</p></div><div class="tools">${A}</div></header>
    <section class="panel start-program"><h2>Écrire le programme de ${i.first}</h2><p class="dim">Partez d’un modèle puis ajustez, ou d’une semaine vide.</p>
      <ul class="rows">${VS.map(D=>b`<li><button onClick=${()=>S(D)}><span class="grow"><b>${D[0]}</b><small>${D[1].flat().slice(0,5).map(Z=>Ut(Mt(Z))).join(", ")}…</small></span><${pe} name="arrow" size=${17} /></button></li>`)}</ul>
      <button class="btn ghost" onClick=${()=>S(null)}><${pe} name="plus" size=${17} />Semaine vide</button></section>
  </div>`;let w=Math.min(r,s.weeks),E=s.days.find(D=>D.id===o)||s.days[0],g=af(s,w),_=Mt(x||E?.items[0]?.exId||"squat"),I=Array.from({length:s.weeks},(D,Z)=>nd(s,Z+1)),M=Math.max(1,...I),P=(D,Z,F)=>{gs(s.id,(oe,H)=>{let ne=U(oe.days,Z);ne.items.splice(F??ne.items.length,0,nv(H,D))})},C=D=>{if(!E)return xe("Ajoutez d’abord une séance.",{error:!0});P(D,E.id),xe(`${Ut(Mt(D))} ajouté à ${E.name}.`)},T=(D,Z)=>{let F=document.elementFromPoint(D,Z)?.closest("[data-day]");if(!F)return null;let oe=[...F.querySelectorAll(".item")],H=oe.findIndex(ne=>{let he=ne.getBoundingClientRect();return Z<he.top+he.height/2});return{dayId:F.dataset.day,index:H<0?oe.length:H}},O=(D,Z,F)=>{if(D.button>0||D.pointerType==="touch"&&Z.exId)return;D.preventDefault(),document.documentElement.classList.add("dragging"),y.current={payload:Z,label:F,over:null};let oe=ne=>{y.current.over=T(ne.clientX,ne.clientY),p({label:F,x:ne.clientX,y:ne.clientY,over:y.current.over});let he=v.current?.getBoundingClientRect();he&&ne.clientX>he.right-50&&(v.current.scrollLeft+=14),he&&ne.clientX<he.left+50&&(v.current.scrollLeft-=14),ne.clientY>window.innerHeight-90&&window.scrollBy(0,14),ne.clientY<90&&window.scrollBy(0,-14)},H=ne=>{window.removeEventListener("pointermove",oe),window.removeEventListener("pointerup",H),window.removeEventListener("pointercancel",H),document.documentElement.classList.remove("dragging");let{over:he}=y.current;if(p(null),!(ne.type!=="pointerup"||!he)){if(Z.exId)return P(Z.exId,he.dayId,he.index);gs(s.id,De=>{let fe=U(De.days,Z.dayId),Ge=U(De.days,he.dayId),Dt=fe.items.findIndex(Je=>Je.id===Z.itemId),[Fe]=fe.items.splice(Dt,1);Ge.items.splice(fe===Ge&&he.index>Dt?he.index-1:he.index,0,Fe)})}};window.addEventListener("pointermove",oe),window.addEventListener("pointerup",H),window.addEventListener("pointercancel",H)},N=D=>Z=>{let F=Z.target.value;gs(s.id,oe=>{D==="name"?oe.name=F.trim()||oe.name:D==="coachId"?oe.coachId=F:D==="weeks"?oe.weeks=Math.max(1,Math.min(12,Math.round(Number(F))||oe.weeks)):D==="progression"?oe.progression=Math.max(0,Math.min(10,Number(F)||0)):oe.deload=Z.target.checked})},q=()=>gs(s.id,(D,Z)=>{let F={id:Ee(Z,"d"),name:`Séance ${"ABCDE"[D.days.length]}`,dow:D.days.length+1,items:[]};D.days.push(F)}),W=async D=>{D.items.length&&!await gn({title:`Supprimer ${D.name}`,text:`Les ${D.items.length} exercices de cette séance sont retirés du programme.`})||Vt(`${D.name} supprimée.`,()=>gs(s.id,Z=>{Z.days=Z.days.filter(F=>F.id!==D.id)}))},K=()=>{ve(D=>{D.messages.push({id:Ee(D,"x"),memberId:i.id,from:"coach",topic:"Programme",coachId:s.coachId,at:en(),read:!1,text:`Votre programme « ${s.name} » est à jour : ${s.days.length} séances, à retrouver dans « Ma séance ».`})}),xe(`${i.first} est prévenu dans son espace.`)},B=async()=>{await gn({title:"Supprimer le programme",text:`Le programme de ${i.first} est effacé. Les séances déjà cochées restent dans ses records.`})&&Vt("Programme supprimé.",()=>ve(D=>{D.programs=D.programs.filter(Z=>Z.id!==s.id)}))};return b`<div class="page wide builder">
    <header class="page-head with-tools">
      <div><h1>Programme</h1><p class="dim">${i.goal}</p></div>
      <div class="tools">${A}
        <button class="btn" onClick=${K}><${pe} name="send" size=${16} />Envoyer à ${i.first}</button>
        <button class="icon-btn" aria-label="Supprimer le programme" onClick=${B}><${pe} name="trash" size=${18} /></button>
      </div>
    </header>

    <div class="program-meta">
      <label class="wide-field"><span>Nom du programme</span><input class="input" value=${s.name} onChange=${N("name")} maxlength="60" /></label>
      <label><span>Coach</span><select class="input" value=${s.coachId} onChange=${N("coachId")}>${n.coaches.map(D=>b`<option value=${D.id}>${D.first} ${D.last}</option>`)}</select></label>
      <label><span>Semaines</span><input class="input" type="number" min="1" max="12" value=${s.weeks} onChange=${N("weeks")} /></label>
      <label><span>+ charge / sem. (%)</span><input class="input" type="number" min="0" max="10" step="0.5" value=${s.progression} onChange=${N("progression")} /></label>
      <label class="check-field"><input type="checkbox" checked=${s.deload} onChange=${N("deload")} /><span>Décharge en semaine 4</span></label>
    </div>

    ${n.cycles.some(D=>D.memberId===i.id)&&b`<section class="panel cycle-strip"><h3>Cycles de ${i.first}</h3><${Io} state=${n} memberId=${i.id} /></section>`}

    <section class="weeks panel" aria-label="Progression semaine par semaine">
      <header class="panel-head"><h3>Progression</h3><span class="dim">Tonnage de la semaine ${w} : <b>${Xe(nd(s,w))} kg</b> · ${of(s,w)} séries</span></header>
      <div class="week-bars" role="group" aria-label="Choisir la semaine">${I.map((D,Z)=>b`<button aria-pressed=${w===Z+1} class=${s.deload&&Z===3?"deload":""} onClick=${()=>a(Z+1)} aria-label=${`Semaine ${Z+1}, ${Xe(D)} kg soulevés${s.deload&&Z===3?", décharge":""}`}>
        <span><i style=${`height:${D/M*100}%`}></i></span><b>S${Z+1}</b><small>${Xe(D/1e3,1)} t</small></button>`)}</div>
    </section>

    <div class="builder-grid">
      <aside class="panel lib-panel"><h3>Exercices</h3><p class="dim">Glissez vers une séance, ou <b>+</b> pour ${E?.name||"la séance"}.</p>
        <${iv} onPick=${C} onDrag=${O} target=${E?.name} /></aside>

      <div class="board-wrap">
        <div class="day-switch chips" role="group" aria-label="Séance affichée">${s.days.map(D=>b`<button aria-pressed=${D.id===E?.id} onClick=${()=>l(D.id)}>${D.name} <small>${D.items.length}</small></button>`)}
          ${s.days.length<5&&b`<button class="add-day" onClick=${q} aria-label="Ajouter une séance">+</button>`}</div>
        <div class="board" ref=${v}>
          ${s.days.map(D=>b`<section class=${"day-card"+(D.id===E?.id?" selected":"")+(m?.over?.dayId===D.id?" over":"")} data-day=${D.id} key=${D.id} onPointerDown=${()=>l(D.id)}>
            <header>
              <input aria-label="Nom de la séance" value=${D.name} maxlength="24" onChange=${Z=>gs(s.id,F=>{U(F.days,D.id).name=Z.target.value.trim()||D.name})} />
              <small>≈ ${_s(D)} min</small>
              <button class="icon-btn" aria-label=${"Supprimer "+D.name} onClick=${()=>W(D)}><${pe} name="trash" size=${15} /></button>
            </header>
            <ol>
              ${D.items.map((Z,F)=>b`${m?.over?.dayId===D.id&&m.over.index===F&&b`<li class="drop-line" aria-hidden="true"></li>`}
                <${GS} key=${Z.id} program=${s} day=${D} item=${Z} index=${F} week=${w} onDrag=${O} shown=${x===Z.exId} onShow=${()=>f(Z.exId)} />`)}
              ${m?.over?.dayId===D.id&&m.over.index===D.items.length&&b`<li class="drop-line" aria-hidden="true"></li>`}
            </ol>
            ${!D.items.length&&b`<p class="drop-hint">Déposez un exercice ici</p>`}
            <button class="btn ghost add-ex" onClick=${()=>u(D.id)}><${pe} name="plus" size=${16} />Ajouter un exercice</button>
          </section>`)}
          ${s.days.length<5&&b`<button class="day-add" onClick=${q}><${pe} name="plus" /><span>Ajouter une séance</span></button>`}
        </div>
      </div>

      <aside class="panel volume-panel">
        <div class="builder-demo"><${vi} move=${_.move} tempo=${.55} cue=${!1} />
          <p><b>${Ut(_)}</b><span>${_.cues[0]}</span></p></div>
        <h3>Volume, semaine ${w}</h3>
        <${ev} volume=${g} focus=${d} onFocus=${h} />
        <ul class="volume">${Object.entries(Qn).sort((D,Z)=>g[Z[0]]-g[D[0]]).map(([D,Z])=>b`<li class=${d===D?"focus":""} onPointerEnter=${()=>h(D)} onPointerLeave=${()=>h(null)}>
          <span>${Z}</span><span class="vbar"><i style=${`width:${Math.min(100,g[D]/24*100)}%;background:${lp(g[D])}`}></i></span><b>${Xe(g[D],1)}</b></li>`)}</ul>
        <p class="dim">Séries par semaine (muscle secondaire compté pour moitié). La zone marquée va de 10 à 20 séries, repère courant en renforcement.</p>
        ${Object.entries(g).some(([,D])=>D>20)&&b`<p><${xt} tone="warn">Plus de 20 séries : surveillez la récupération<//></p>`}
      </aside>
    </div>

    ${m&&b`<div class="drag-ghost" style=${`transform:translate(${m.x+12}px,${m.y+8}px)`}>${m.label}</div>`}
    ${c&&b`<${wt} title=${"Ajouter à "+U(s.days,c)?.name} onClose=${()=>u(null)}>
      <${iv} target=${U(s.days,c)?.name} onPick=${D=>{P(D,c),xe(`${Ut(Mt(D))} ajouté.`)}} />
      <div class="actions"><button class="btn" onClick=${()=>u(null)}>Terminé</button></div>
    <//>`}
  </div>`}var zS,cp,VS,nv,gs,rv=Ue(()=>{mt();Lt();qt();bt();ti();at();_r();tv();Ki();Po();zS=[...new Set(ei.map(n=>n.family))],cp={sets:[1,10],reps:[1,100],load:[0,400],rest:[0,600]},VS=[["Force, trois séances",[["squat","bench","row","plank"],["deadlift","ohp","pulldown","lunge"],["thrust","front","pushup","kbswing"]]],["Coureur, deux séances",[["sprint","bulgare","nordic","plank"],["tempo","calf","rdl","pallof"]]],["Reprise en douceur, deux séances",[["lunge","pushup","pulldown","pallof"],["thrust","facepull","calf","plank"]]]],nv=(n,e)=>{let t=Mt(e);return{id:Ee(n,"i"),exId:e,sets:t.sets,reps:t.reps,load:t.load,rest:t.rest}},gs=(n,e)=>ve(t=>e(U(t.programs,n),t))});function av({state:n,id:e}){let[t,i]=z(""),[s,r]=z(""),[a,o]=z(""),[l,c]=z(.7),[u,d]=z(null),h=ei.filter(y=>(!t||y.family===t)&&(!s||y.primary.includes(s)||y.secondary.includes(s))&&y.name.toLowerCase().includes(a.trim().toLowerCase())),m=Mt(e)||h[0]||ei[0],p=n.exerciseNotes?.[m.id]||"",x=n.programs.map(y=>({p:y,m:U(n.members,y.memberId),item:y.days.flatMap(A=>A.items).find(A=>A.exId===m.id)})).filter(y=>y.item&&y.m),f=n.members.map(y=>({m:y,r:n.logs.some(A=>A.memberId===y.id)&&On(n,y.id).find(A=>A.exId===m.id)})).filter(y=>y.r).sort((y,A)=>Xn(A.r.best,A.r.bestReps)-Xn(y.r.best,y.r.bestReps)).slice(0,5),v=y=>{y.preventDefault(),ve(A=>{A.exerciseNotes={...A.exerciseNotes,[m.id]:u.trim()}}),d(null)};return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Mouvements</h1><p class="dim">${ei.length} exercices du studio, démontrés et commentés.</p></div>
      <div class="tools"><input class="input auto" type="search" placeholder="Chercher un exercice" aria-label="Chercher un exercice" value=${a} onInput=${y=>o(y.target.value)} />
        <select class="input auto" aria-label="Muscle" value=${s} onChange=${y=>r(y.target.value)}><option value="">Tous les muscles</option>${Object.entries(Qn).map(([y,A])=>b`<option value=${y}>${A}</option>`)}</select></div></header>
    <div class="chips" role="group" aria-label="Famille"><button aria-pressed=${!t} onClick=${()=>i("")}>Toutes les familles</button>${HS.map(y=>b`<button aria-pressed=${t===y} onClick=${()=>i(y)}>${y} <small>${ei.filter(A=>A.family===y).length}</small></button>`)}</div>
    <div class="library-grid">
      <ul class="moves-grid">${h.map(y=>b`<li key=${y.id}><button aria-pressed=${y.id===m.id} onClick=${()=>we("/gestion/mouvements/"+y.id)}>
        <${bi} move=${y.move} muscles=${y.primary} /><b>${Ut(y)}</b><small>${y.primary.map(A=>Qn[A]).join(", ")}</small></button></li>`)}
        ${!h.length&&b`<li class="span"><${_t} title="Aucun exercice">Retirez un filtre.<//></li>`}</ul>
      <section class="move-card">
        <${vi} move=${m.move} tempo=${l} />
        <div class="move-tools">
          <h2>${Ut(m)}</h2>
          <label class="range inline"><span>Vitesse <b>${Xe(l,1)}×</b></span><input type="range" min="0.1" max="1.2" step="0.1" value=${l} onInput=${y=>c(Number(y.target.value))} /></label>
        </div>
        <div class="move-body">
          <div>
            <h4>Consignes</h4>
            <ol class="cues">${m.cues.map(y=>b`<li>${y}</li>`)}</ol>
            <p><b>À éviter.</b> ${m.error}</p>
            <p><b>Respiration.</b> ${m.breath}</p>
            <h4>Mot du studio</h4>
            ${u===null?b`<p class=${p?"":"dim"}>${p||"Aucune remarque propre au studio."}</p><button class="btn link" onClick=${()=>d(p)}>${p?"Modifier":"Ajouter une remarque"}</button>`:b`<form class="stack" onSubmit=${v}><textarea class="input" rows="3" maxlength="300" aria-label="Remarque du studio" value=${u} onInput=${y=>d(y.target.value)}></textarea><div class="actions start"><button class="btn small" type="submit">Enregistrer</button><button type="button" class="btn ghost small" onClick=${()=>d(null)}>Annuler</button></div></form>`}
          </div>
          <div>
            <h4>Au programme de ${x.length} membre${x.length>1?"s":""}</h4>
            <ul class="rows">${x.map(({m:y,item:A})=>b`<li><button onClick=${()=>we("/gestion/programmes/"+y.id)}><${Pt} who=${y} size="small" /><span class="grow"><b>${Re(y)}</b><small>${A.sets} × ${A.reps}${A.load?` à ${Xe(A.load,1)} kg`:""}</small></span></button></li>`)}</ul>
            ${f.length>0&&b`<h4>Meilleures charges du studio</h4><ul class="rows plain">${f.map(({m:y,r:A})=>b`<li><span class="grow">${Re(y)}<small> · ${Ze(A.bestDate)}</small></span><span class="num">${Xe(A.best,1)} kg × ${A.bestReps}</span></li>`)}</ul>`}
          </div>
        </div>
      </section>
    </div>
  </div>`}var HS,ov=Ue(()=>{mt();Lt();Ki();qt();bt();ti();at();_r();HS=[...new Set(ei.map(n=>n.family))]});function cv({state:n}){let[e,t]=z("revenue"),[i,s]=z(te().slice(0,7)),[r,a]=z(null),o=te(),l=c0(n,12),[,c,u]=lv.find(C=>C[0]===e),d=l.find(C=>C.month===i)||l.at(-1),h=l.slice(0,-1),m=ct(h,C=>C.revenue),p=ct(h,C=>C.last?.revenue||0),x=p?Math.round((m-p)/p*100):0,f=n.invoices.filter(C=>C.paidAt?.startsWith(i)).sort((C,T)=>T.amount-C.amount),v=re(o,-365),y=u0(n,v),A=ct(y,C=>C.value)||1,S=Iu(n,re(o,-90),o),w=d0(n),E=Os(n),g=n.members.filter(C=>!C.former),_=n.members.filter(C=>C.former&&C.former.on>=v),I=g.filter(C=>C.since<v).length,M=I+_.filter(C=>C.since<v).length,P=()=>Ui("pilotage-kadran.csv",["Mois","Encaissé (€)","Même mois l’an passé (€)","Présences","Remplissage (%)","Arrivées","Départs"],l.map(C=>[C.month,(C.revenue/100).toFixed(2).replace(".",","),C.last?(C.last.revenue/100).toFixed(2).replace(".",","):"",C.visits,Math.round(C.fill*100),C.joined,C.left]));return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Pilotage</h1>
      <p class="lead-line">Sur les onze derniers mois pleins, <b>${Ne(m)}</b> encaissés, ${x>=0?"soit":"en recul de"} <b class=${x>=0?"up":"down"}>${x>=0?"+":""}${x} %</b> sur la même période un an plus tôt. ${g.length} membres actifs.</p></div>
      <div class="tools"><button class="btn ghost" onClick=${P}><${pe} name="download" size=${17} />Exporter</button></div></header>

    <section class="panel">
      <header class="panel-head"><h3>${c}, douze mois</h3><${Fi} label="Mesure" value=${e} onChange=${t} tabs=${lv.map(([C,T])=>[C,T])} /></header>
      <${xu} height=${250} label=${`${c} par mois`} picked=${i} onPick=${s} format=${u}
        items=${l.map(C=>({id:C.month,label:wr(C.month+"-15"),title:Kn(C.month+"-15"),value:C[e],ghost:C.last?C.last[e]:0}))} />
      <p class="legend"><i class="now"></i> Cette année <i class="ghost"></i> L’an passé. Touchez un mois pour le détail${i===o.slice(0,7)?" ; le mois en cours n’est pas terminé":""}.</p>
    </section>

    <div class="pilot-grid">
      <section class="panel">
        <header class="panel-head"><h3>${Ke(Kn(d.month+"-15"))}</h3><button class="btn link" onClick=${()=>we("/gestion/paiements")}>Toutes les factures</button></header>
        <dl class="facts2">
          <div><dt>Encaissé</dt><dd class="big">${Ne(d.revenue)}</dd></div><div><dt>Présences</dt><dd class="big">${d.visits}</dd></div>
          <div><dt>Cours tenus</dt><dd>${d.classes}</dd></div><div><dt>Remplissage</dt><dd>${Math.round(d.fill*100)} %</dd></div>
          <div><dt>Arrivées</dt><dd>${d.joined}</dd></div><div><dt>Départs</dt><dd>${d.left}</dd></div>
        </dl>
        <ul class="rows plain">${f.slice(0,6).map(C=>b`<li><button onClick=${()=>we("/gestion/membres/"+C.memberId)}><span class="grow"><b>${Re(U(n.members,C.memberId))}</b><small>${C.label}</small></span><span class="num">${Ne(C.amount)}</span></button></li>`)}</ul>
        ${f.length>6&&b`<p class="dim">et ${qn(f.length-6,"autre facture","autres factures")}.</p>`}
      </section>

      <section class="panel">
        <header class="panel-head"><h3>Remplissage par créneau</h3><span class="dim">douze semaines</span></header>
        <table class="heat"><thead><tr><th></th>${["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"].map(C=>b`<th>${C}</th>`)}</tr></thead>
          <tbody>${Ro.map(([C],T)=>b`<tr><th scope="row">${C}</th>${w[T].map((O,N)=>{let q=O.seats?O.taken/O.seats:null;return b`<td>${q===null?"":b`<button style=${`--v:${Math.round(q*100)}%`} aria-label=${`${C}, ${["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"][N]} : ${Math.round(q*100)} % sur ${O.n} cours`} onClick=${()=>a([T,N])}>${Math.round(q*100)}</button>`}</td>`})}</tr>`)}</tbody></table>
        <p class="dim">${r?`${Ro[r[0]][0]}, ${["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"][r[1]]} : ${w[r[0]][r[1]].taken} places prises sur ${w[r[0]][r[1]].seats}, ${w[r[0]][r[1]].n} cours.`:"En pourcentage des places. Touchez une case pour le détail."}</p>
      </section>

      <section class="panel">
        <header class="panel-head"><h3>Recettes par offre</h3><span class="dim">douze mois</span></header>
        <ul class="bars-h">${y.map(C=>b`<li><span>${C.label}</span><b class="num">${Ne(C.value)}</b><${Ao} value=${C.value} max=${y[0].value} label=${`${Math.round(C.value/A*100)} %`} /><small>${Math.round(C.value/A*100)} %</small></li>`)}</ul>
        <h4>Fidélité</h4>
        <p><b class="big">${M?Math.round(I/M*100):100} %</b> des membres présents il y a un an sont toujours là.</p>
        <ul class="rows plain">${_.sort((C,T)=>T.former.on.localeCompare(C.former.on)).slice(0,4).map(C=>b`<li><button onClick=${()=>we("/gestion/membres/"+C.id)}><span class="grow"><b>${Re(C)}</b><small>${C.former.reason}</small></span><span class="dim num">${qe(C.former.on)}</span></button></li>`)}</ul>
      </section>
    </div>

    <section class="panel">
      <header class="panel-head"><h3>Par coach, trois mois</h3><button class="btn link" onClick=${()=>we("/gestion/equipe")}>Équipe et paie</button></header>
      <div class="scroll-x"><table class="data"><thead><tr><th>Coach</th><th class="r">Cours</th><th class="r">Heures</th><th class="r">Places prises</th><th>Remplissage</th><th class="r">Membres suivis</th></tr></thead>
        <tbody>${S.map(C=>b`<tr><th scope="row"><button class="who-cell" onClick=${()=>we("/gestion/equipe/"+C.coach.id)}><${Pt} who=${C.coach} size="small" /><span>${C.coach.first} ${C.coach.last}</span></button></th>
          <td class="r">${C.classes}</td><td class="r">${Xe(C.hours)}</td><td class="r">${C.taken}</td><td><span class="meter-line"><${Ao} value=${C.fill} label=${`${Math.round(C.fill*100)} %`} /><em>${Math.round(C.fill*100)} %</em></span></td><td class="r">${C.referents}</td></tr>`)}</tbody></table></div>
    </section>

    <section class="panel">
      <header class="panel-head"><h3>À relancer</h3><span class="dim">${E.length} situations</span></header>
      ${E.length?b`<table class="data stack-mobile"><thead><tr><th>Membre</th><th>Situation</th><th>Détail</th><th><span class="sr">Actions</span></th></tr></thead>
        <tbody>${E.slice(0,16).map(C=>{let T=WS[C.kind],O=n.messages.some(N=>N.memberId===C.m.id&&N.from==="studio"&&N.at.startsWith(o));return b`<tr key=${C.m.id+C.kind}><th scope="row"><button class="who-cell" onClick=${()=>we("/gestion/membres/"+C.m.id)}><${Pt} who=${C.m} size="small" /><span>${Re(C.m)}</span></button></th>
            <td><${xt} tone=${C.kind==="late"?"bad":C.kind==="slow"?"mute":"warn"}>${C.label}<//></td><td>${C.detail}</td>
            <td class="r">${C.kind==="late"||C.kind==="trial"?b`<button class="btn ghost small" onClick=${()=>we("/gestion/membres/"+C.m.id)}>Ouvrir</button>`:b`<button class="btn ghost small" disabled=${O} onClick=${()=>Ou(n,[C.m.id],T)}>${O?"Message envoyé":"Envoyer un mot"}</button>`}</td></tr>`})}</tbody></table>`:b`<${_t} title="Personne à relancer">Tout le monde est venu et à jour.<//>`}
    </section>
  </div>`}var lv,WS,uv=Ue(()=>{mt();Lt();ps();bt();yr();at();Qi();lv=[["revenue","Encaissements",n=>Xe(n/100)+" €"],["visits","Présences",n=>Xe(n)],["fill","Remplissage",n=>Math.round(n*100)+" %"],["joined","Arrivées",n=>Xe(n)]],WS={away:"absent",slow:"absent",low:"low",trial:"welcome",late:"remind"}});function qS({plan:n,onClose:e}){let[t,i]=z(n?{...n,price:String(n.price/100).replace(".",",")}:{name:"",kind:"carnet",price:"",credits:10,validity:180,perWeek:2,note:""}),[s,r]=z(""),a=l=>c=>i({...t,[l]:c.target.value});return b`<${wt} title=${n?"Modifier la formule":"Nouvelle formule"} onClose=${e}>
    <form class="stack" onSubmit=${l=>{l.preventDefault();let c=Math.round(Number(String(t.price).replace(",","."))*100),u={...t,name:t.name.trim(),price:c,credits:Number(t.credits),validity:Number(t.validity),perWeek:Number(t.perWeek)};if(!u.name)return r("Donnez un nom à la formule.");if(!(c>=0&&c<=2e5)||c===0&&t.id!=="essai")return r("Indiquez un prix entre 1 € et 2 000 €.");if(u.kind==="carnet"&&!(Number.isInteger(u.credits)&&u.credits>=1&&u.credits<=100&&u.validity>=7))return r("Un carnet a entre 1 et 100 séances et au moins 7 jours de validité.");if(u.kind==="abo"&&!(Number.isInteger(u.perWeek)&&u.perWeek>=0&&u.perWeek<=7))return r("Séances par semaine : de 0 (illimité) à 7.");ve(d=>{u.id?Object.assign(U(d.plans,u.id),u):d.plans.push({...u,id:Ee(d,"pl")})}),xe("Formule enregistrée. Les factures déjà émises ne changent pas."),e()}} noValidate>
      <${me} label="Nom"><input value=${t.name} onInput=${a("name")} maxlength="50" /><//>
      <div class="row2">
        <${me} label="Type"><select value=${t.kind} disabled=${!!n} onChange=${a("kind")}><option value="carnet">Carnet de séances</option><option value="abo">Abonnement mensuel</option></select><//>
        <${me} label="Prix TTC (€)"><input inputmode="decimal" value=${t.price} onInput=${a("price")} /><//>
      </div>
      ${t.kind==="carnet"?b`<div class="row2"><${me} label="Nombre de séances"><input type="number" min="1" value=${t.credits} onInput=${a("credits")} /><//><${me} label="Validité (jours)"><input type="number" min="7" value=${t.validity} onInput=${a("validity")} /><//></div>`:b`<${me} label="Séances par semaine" hint="0 pour illimité."><input type="number" min="0" max="7" value=${t.perWeek} onInput=${a("perWeek")} /><//>`}
      <${me} label="Phrase sur le site"><input value=${t.note} onInput=${a("note")} maxlength="90" /><//>
      ${s&&b`<p class="form-error" role="alert">${s}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  <//>`}function dv({state:n}){let[e,t]=z(void 0),[i,s]=z(null),r=p=>n.memberships.filter(x=>x.planId===p),a=p=>{Vt(p.hidden?"Formule remise en vente.":"Formule retirée de la vente.",()=>ve(x=>{U(x.plans,p.id).hidden=!p.hidden}))},o=async p=>{await gn({title:`Supprimer « ${p.name} »`,text:"Aucun membre ne l’a jamais prise : elle disparaît définitivement."})&&Vt("Formule supprimée.",()=>ve(x=>{x.plans=x.plans.filter(f=>f.id!==p.id)}))},l=te(),c=n.invoices.filter(p=>p.paidAt&&p.paidAt>=re(l,-365)),u=n.plans.map(p=>{let x=n.members.filter(v=>!v.former&&ni(n,v.id).some(y=>y.planId===p.id)),f=ct(c.filter(v=>v.label===p.name),v=>v.amount);return{p,members:x,revenue:f,sold:r(p.id).filter(v=>v.start>=re(l,-365)).length}}),d=Math.max(1,...u.map(p=>p.revenue)),h=u.find(p=>p.p.id===i)||u.find(p=>p.p.id==="a2")||u[0],m=ct(u.filter(p=>p.p.kind==="abo"),p=>p.members.length*p.p.price);return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Formules</h1><p class="dim">Ce qui est en vente s’affiche sur le site. Les abonnements en cours représentent ${Ne(m)} par mois.</p></div>
      <div class="tools"><button class="btn" onClick=${()=>t(null)}><${pe} name="plus" size=${17} />Nouvelle formule</button></div></header>
    <div class="plans-grid">
      <ul class="plan-list">${u.map(({p,members:x,revenue:f,sold:v})=>b`<li class=${"panel"+(h.p.id===p.id?" on":"")} key=${p.id}>
        <header><button class="plan-name" aria-pressed=${h.p.id===p.id} onClick=${()=>s(p.id)}><h2>${p.name}</h2><p>${p.kind==="abo"?p.perWeek?`${p.perWeek} séances par semaine`:"séances illimitées":`${p.credits} séance${p.credits>1?"s":""}, valable ${p.validity} jours`}</p></button>
          ${p.hidden&&b`<${xt} tone="warn">hors vente<//>`}
          <b class="price">${p.price?Ne(p.price):"offerte"}${p.kind==="abo"?b`<small> / mois</small>`:""}</b></header>
        <p>${p.note}</p>
        <dl class="facts3"><div><dt>Membres en cours</dt><dd>${x.length}</dd></div><div><dt>Ventes sur un an</dt><dd>${v}</dd></div><div><dt>Encaissé sur un an</dt><dd>${Ne(f)}</dd></div></dl>
        <span class="meter" role="img" aria-label="Poids dans les recettes"><i style=${`width:${f/d*100}%`}></i></span>
        <span class="row-actions">
          <button class="btn ghost small" onClick=${()=>t(p)}>Modifier</button>
          ${p.id!=="essai"&&b`<button class="btn ghost small" onClick=${()=>a(p)}>${p.hidden?"Remettre en vente":"Retirer de la vente"}</button>`}
          ${p.id!=="essai"&&!r(p.id).length&&b`<button class="icon-btn" aria-label=${"Supprimer "+p.name} onClick=${()=>o(p)}><${pe} name="trash" size=${16} /></button>`}
        </span></li>`)}</ul>
      <aside class="panel">
        <header class="panel-head"><h3>${h.p.name}</h3><span class="dim">${h.members.length} en cours</span></header>
        ${h.p.price>0&&h.p.kind==="carnet"&&b`<p class="dim">Soit ${Ne(Math.round(h.p.price/h.p.credits))} la séance.</p>`}
        <ul class="rows scroll">${h.members.sort((p,x)=>p.last.localeCompare(x.last)).map(p=>b`<li><button onClick=${()=>we("/gestion/membres/"+p.id)}><${Pt} who=${p} size="small" /><span class="grow"><b>${Re(p)}</b><small>${p.goal}</small></span></button></li>`)}</ul>
        ${!h.members.length&&b`<p class="dim">Personne sur cette formule pour l’instant.</p>`}
      </aside>
    </div>
    ${e!==void 0&&b`<${qS} plan=${e} onClose=${()=>t(void 0)} />`}
  </div>`}var hv=Ue(()=>{mt();Lt();qt();bt();at()});function XS({coach:n,onClose:e}){let[t,i]=z({...n}),[s,r]=z(""),a=l=>c=>i({...t,[l]:c.target.value});return b`<${wt} title="Modifier la fiche coach" onClose=${e}>
    <form class="stack" onSubmit=${l=>{if(l.preventDefault(),!t.first.trim()||!t.last.trim()||!t.field.trim())return r("Prénom, nom et spécialité sont obligatoires.");ve(c=>Object.assign(U(c.coaches,t.id),t)),xe("Fiche enregistrée. Le site affiche la mise à jour."),e()}}>
      <div class="row2"><${me} label="Prénom"><input value=${t.first} onInput=${a("first")} maxlength="40" /><//><${me} label="Nom"><input value=${t.last} onInput=${a("last")} maxlength="40" /><//></div>
      <${me} label="Spécialité"><input value=${t.field} onInput=${a("field")} maxlength="60" /><//>
      <${me} label="Téléphone"><input value=${t.phone} onInput=${a("phone")} maxlength="20" /><//>
      <${me} label="Présentation sur le site"><textarea rows="4" value=${t.bio} onInput=${a("bio")} maxlength="300"></textarea><//>
      ${s&&b`<p class="form-error" role="alert">${s}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  <//>`}function YS({coach:n}){let e=Rt("07:00"),t=Rt("21:00"),[i,s]=z({day:"1",from:"07:00",to:"12:00"}),r=a=>{if(a.preventDefault(),Rt(i.to)<=Rt(i.from))return xe("La fin doit suivre le début.",{error:!0});let o=Number(i.day);ve(l=>{let c=U(l.coaches,n.id);c.avail=[...c.avail.filter(u=>u[0]!==o),[o,i.from,i.to]].sort((u,d)=>u[0]-d[0])}),xe("Disponibilité enregistrée.")};return b`<section class="panel">
    <h3>Disponibilités habituelles</h3>
    <ul class="avail">${pv.map((a,o)=>{let l=n.avail.find(c=>c[0]===o+1);return b`<li><span>${a}</span><div>${l&&b`<i style=${`left:${(Rt(l[1])-e)/(t-e)*100}%;width:${(Rt(l[2])-Rt(l[1]))/(t-e)*100}%`}></i>`}</div>
        <em>${l?`${ze(l[1])} – ${ze(l[2])}`:"repos"}</em>${l?b`<button class="icon-btn" aria-label=${`Retirer ${a}`} onClick=${()=>ve(c=>{let u=U(c.coaches,n.id);u.avail=u.avail.filter(d=>d[0]!==o+1)})}><${pe} name="close" size=${14} /></button>`:b`<span></span>`}</li>`})}</ul>
    <form class="avail-form" onSubmit=${r}>
      <label class="field"><span>Jour</span><select value=${i.day} onChange=${a=>s({...i,day:a.target.value})}>${pv.map((a,o)=>b`<option value=${String(o+1)}>${a}</option>`)}</select></label>
      <label class="field"><span>De</span><input type="time" step="900" value=${i.from} onInput=${a=>s({...i,from:a.target.value})} /></label>
      <label class="field"><span>À</span><input type="time" step="900" value=${i.to} onInput=${a=>s({...i,to:a.target.value})} /></label>
      <button class="btn ghost" type="submit">Enregistrer</button>
    </form>
  </section>`}function up({state:n,id:e}){let t=U(n.coaches,e)||n.coaches[0],[i,s]=z(vt(te())),[r,a]=z(te().slice(0,7)),[o,l]=z(!1),[c,u]=z(null),[d,h]=z(null),[m,p]=z({from:"",to:"",reason:""}),x=te(),f=Array.from({length:7},(C,T)=>re(i,T)),v=Bt(n.sessions.filter(C=>C.coachId===t.id&&C.date>=i&&C.date<=f[6])),y=[-2,-1,0,1].map(C=>$t(x.slice(0,8)+"01",C).slice(0,7)),A=re($t(r+"-01",1),-1),S=Iu(n,r+"-01",r>=x.slice(0,7)?re(x,-1):A).find(C=>C.coach.id===t.id).classes,w=n.sessions.filter(C=>C.coachId===t.id&&C.date>=x&&C.date.startsWith(r)).length,E=[...(t.leaves||[]).map(([C,T,O])=>({from:re(n.seededOn,C),to:re(n.seededOn,T),reason:O})),...t.away||[]].sort((C,T)=>C.from.localeCompare(T.from)),g=n.tasks.filter(C=>C.coachId===t.id).sort((C,T)=>(C.done?1:0)-(T.done?1:0)||C.due.localeCompare(T.due)),_=n.members.filter(C=>C.coachId===t.id&&!C.former).sort((C,T)=>C.last.localeCompare(T.last)),I=C=>n.sessions.filter(T=>T.coachId===t.id&&T.date>=C.from&&T.date<=C.to&&T.date>=x),M=C=>{if(C.preventDefault(),!m.from||!m.to||m.to<m.from||m.from<x)return xe("Choisissez une période à venir, fin après le début.",{error:!0});ve(T=>{let O=U(T.coaches,t.id);O.away=[...O.away||[],{...m,reason:m.reason.trim()||"Absence"}]}),p({from:"",to:"",reason:""}),xe("Absence posée.")},P=(C,T)=>{if(n.sessions.some(N=>N.id!==C.id&&N.coachId===T&&N.date===C.date&&Rt(N.time)<Rt(C.time)+C.dur&&Rt(C.time)<Rt(N.time)+N.dur))return xe(`${U(n.coaches,T).first} anime déjà un cours à cette heure.`,{error:!0});ve(N=>{U(N.sessions,C.id).coachId=T}),xe(`Cours confié à ${U(n.coaches,T).first}.`)};return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Équipe</h1><p class="dim">Quatre coachs, ${n.sessions.filter(C=>vt(C.date)===vt(x)).length} cours cette semaine.</p></div>
      <${Fi} label="Coach" value=${t.id} onChange=${C=>we("/gestion/equipe/"+C)} tabs=${n.coaches.map(C=>[C.id,C.first])} /></header>
    <section class="panel coach-banner">
      <${Pt} who=${t} size="large" />
      <div class="grow"><h2>${t.first} ${t.last}</h2><p>${t.field} · ${t.diploma}</p><p class="dim">${t.phone} · ${t.email} · au studio depuis le ${It(t.since).split(" ").slice(1).join(" ")} ${t.since.slice(0,4)}</p></div>
      <button class="btn ghost" onClick=${()=>l(!0)}><${pe} name="edit" size=${16} />Modifier la fiche</button>
    </section>

    <section class="panel">
      <header class="panel-head"><h3>Semaine du ${Ze(i)}</h3><div class="pager">
        <button class="icon-btn" aria-label="Semaine précédente" onClick=${()=>s(re(i,-7))}><${pe} name="left" /></button>
        <button class="btn ghost small" onClick=${()=>s(vt(x))}>Cette semaine</button>
        <button class="icon-btn" aria-label="Semaine suivante" onClick=${()=>s(re(i,7))}><${pe} name="right" /></button></div></header>
      <div class="coach-week">${f.map(C=>b`<div class=${C===x?"today":""}><small>${Ke(hi(C))} ${Number(C.slice(8))}</small>
        ${v.filter(T=>T.date===C).map(T=>b`<button class=${Ot(T)?"past":""} onClick=${()=>u(T.id)}><b>${ze(T.time)}</b><em>${U(n.types,T.typeId).name} · ${rn(n,T.id).length}/${T.capacity}</em></button>`)}
        ${!v.some(T=>T.date===C)&&b`<span class="rest-day">repos</span>`}</div>`)}</div>
    </section>

    <div class="team-grid">
      <section class="panel">
        <header class="panel-head"><h3>Paie</h3><select class="input auto" aria-label="Mois" value=${r} onChange=${C=>a(C.target.value)}>${y.map(C=>b`<option value=${C}>${Ke(Kn(C+"-15"))}</option>`)}</select></header>
        <table class="data keep"><tbody>
          <tr><th scope="row">Fixe mensuel</th><td class="r">${Ne(t.base)}</td></tr>
          <tr><th scope="row">${S} cours tenus × ${Ne(t.rate)}</th><td class="r">${Ne(S*t.rate)}</td></tr>
          ${w>0&&b`<tr><th scope="row">${w} cours encore prévus × ${Ne(t.rate)}</th><td class="r">${Ne(w*t.rate)}</td></tr>`}
          <tr class="total"><th scope="row">${w?"Prévision du mois":"Brut du mois"}</th><td class="r">${Ne(h0(t,S+w))}</td></tr>
        </tbody></table>
        <p class="dim">Montants bruts indicatifs, hors charges.</p>
      </section>
      <${YS} coach=${t} key=${t.id} />
      <section class="panel">
        <h3>Absences</h3>
        <ul class="leaves">${E.map(C=>{let T=I(C);return b`<li><b>${Ze(C.from)} – ${Ze(C.to)}</b><span>${C.reason}</span>
          ${T.length>0&&b`<details><summary>${T.length} cours à réaffecter</summary><ul>${T.slice(0,8).map(O=>b`<li><span>${Ke(Ze(O.date))}, ${ze(O.time)} ${U(n.types,O.typeId).name}</span>
            <select class="input auto" aria-label=${`Remplaçant le ${Ze(O.date)} à ${ze(O.time)}`} value="" onChange=${N=>N.target.value&&P(O,N.target.value)}><option value="">Confier à…</option>${n.coaches.filter(N=>N.id!==t.id).map(N=>b`<option value=${N.id}>${N.first}</option>`)}</select></li>`)}</ul></details>`}</li>`})}</ul>
        ${!E.length&&b`<p class="dim">Aucune absence posée.</p>`}
        <form class="stack" onSubmit=${M} noValidate>
          <div class="row2"><${me} label="Du"><input type="date" min=${x} value=${m.from} onInput=${C=>p({...m,from:C.target.value})} /><//><${me} label="Au"><input type="date" min=${x} value=${m.to} onInput=${C=>p({...m,to:C.target.value})} /><//></div>
          <${me} label="Motif"><input value=${m.reason} maxlength="60" onInput=${C=>p({...m,reason:C.target.value})} /><//>
          <button class="btn ghost" type="submit">Poser l’absence</button>
        </form>
      </section>
      <section class="panel">
        <h3>Ses tâches</h3>
        <ul class="tasks">${g.map(C=>b`<li class=${C.done?"done":""}><label><input type="checkbox" checked=${!!C.done} onChange=${()=>xa(C.id)} /><span><b>${C.title}</b><small class=${!C.done&&C.due<x?"late":""}>${C.done?"fait":sn(C.due)}${C.memberId&&U(n.members,C.memberId)?" · "+Re(U(n.members,C.memberId)):""}</small></span></label></li>`)}</ul>
        ${!g.length&&b`<p class="dim">Rien en attente.</p>`}
      </section>
      <section class="panel span">
        <header class="panel-head"><h3>Membres suivis</h3><span class="dim">${_.length}</span></header>
        <ul class="people-grid">${_.map(C=>b`<li><button onClick=${()=>we("/gestion/membres/"+C.id)}><${Pt} who=${C} size="small" /><span><b>${Re(C)}</b><small>${C.goal}</small></span></button></li>`)}</ul>
      </section>
    </div>
    ${o&&b`<${XS} coach=${t} onClose=${()=>l(!1)} />`}
    ${c&&!d&&b`<${_a} state=${n} id=${c} onClose=${()=>u(null)} onEdit=${h} />`}
    ${d&&b`<${ya} state=${n} session=${d} onClose=${()=>h(null)} />`}
  </div>`}var pv,fv=Ue(()=>{mt();Lt();qt();bt();yr();at();Bu();Qi();pv=["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"]});function jS({onClose:n}){let[e,t]=z({name:"",zone:"Le plateau",qty:1,every:180}),[i,s]=z("");return b`<${wt} title="Nouveau matériel" onClose=${n}>
    <form class="stack" onSubmit=${a=>{if(a.preventDefault(),!e.name.trim()||!(Number(e.qty)>=1))return s("Un nom et une quantité d’au moins 1 sont nécessaires.");ve(o=>{o.equipment.push({id:Ee(o,"e"),name:e.name.trim(),zone:e.zone,qty:Number(e.qty),status:"ok",checked:te(),next:re(te(),Number(e.every)),note:"",history:[{date:te(),text:"Mise en service."}]})}),xe("Matériel ajouté."),n()}} noValidate>
      <${me} label="Désignation"><input value=${e.name} maxlength="60" onInput=${a=>t({...e,name:a.target.value})} /><//>
      <div class="row3"><${me} label="Zone"><select value=${e.zone} onChange=${a=>t({...e,zone:a.target.value})}>${["Le plateau","La salle noire","La piste","Accueil"].map(a=>b`<option value=${a}>${a}</option>`)}</select><//>
        <${me} label="Quantité"><input type="number" min="1" value=${e.qty} onInput=${a=>t({...e,qty:a.target.value})} /><//>
        <${me} label="Contrôle"><select value=${e.every} onChange=${a=>t({...e,every:a.target.value})}><option value="90">tous les 3 mois</option><option value="180">tous les 6 mois</option><option value="365">chaque année</option></select><//></div>
      ${i&&b`<p class="form-error" role="alert">${i}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${n}>Annuler</button><button class="btn" type="submit">Ajouter</button></div>
    </form>
  <//>`}function mv({state:n,id:e}){let[t,i]=z(""),[s,r]=z(""),[a,o]=z(""),[l,c]=z(!1),u=te(),d=f=>f.next<u,h=n.equipment.filter(f=>(!s||f.zone===s)&&(!t||(t==="due"?f.next<=re(u,14):f.status===t))).sort((f,v)=>({out:0,watch:1,ok:2})[f.status]-{out:0,watch:1,ok:2}[v.status]||f.next.localeCompare(v.next)),m=U(n.equipment,e)||h[0],p=(f,v,y)=>Vt(f,()=>ve(A=>{let S=U(A.equipment,m.id);Object.assign(S,v),S.history=[{date:u,text:y},...S.history],si(A,"gear",`${S.name} : ${y}`)})),x=f=>{if(!a.trim())return xe("Décrivez ce que vous avez constaté.",{error:!0});p(f==="out"?"Matériel mis hors service.":"Signalement enregistré.",{status:f,note:a.trim()},a.trim()),o("")};return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Matériel</h1><p class="dim">${n.equipment.filter(f=>f.status==="out").length} hors service, ${n.equipment.filter(f=>f.next<=re(u,14)).length} contrôles à faire sous quinze jours.</p></div>
      <div class="tools"><button class="btn ghost" onClick=${()=>Ui("materiel-kadran.csv",["Désignation","Zone","Quantité","État","Dernier contrôle","Prochain contrôle","Remarque"],h.map(f=>[f.name,f.zone,f.qty,ko[f.status][1],qe(f.checked),qe(f.next),f.note]))}><${pe} name="download" size=${17} />Exporter</button>
        <button class="btn" onClick=${()=>c(!0)}><${pe} name="plus" size=${17} />Ajouter</button></div></header>
    <div class="chips" role="group" aria-label="Filtre">
      ${[["","Tout"],["out","Hors service"],["watch","À surveiller"],["due","Contrôle proche"],["ok","En service"]].map(([f,v])=>b`<button aria-pressed=${t===f} onClick=${()=>i(f)}>${v}</button>`)}
      <select class="input auto" aria-label="Zone" value=${s} onChange=${f=>r(f.target.value)}><option value="">Toutes les zones</option>${[...new Set(n.equipment.map(f=>f.zone))].map(f=>b`<option value=${f}>${f}</option>`)}</select>
    </div>
    <div class="gear-grid">
      ${h.length?b`<table class="grid-table gear"><thead><tr><th>Désignation</th><th>Zone</th><th>Qté</th><th>Prochain contrôle</th><th>État</th></tr></thead>
        <tbody>${h.map(f=>b`<tr class=${m?.id===f.id?"on":""} key=${f.id}><td class="name-col"><button onClick=${()=>we("/gestion/materiel/"+f.id)}><b>${f.name}</b></button></td><td class="opt">${f.zone}</td><td class="opt num">${f.qty}</td>
          <td class=${"num opt"+(d(f)?" late":"")}>${qe(f.next)}</td><td><${xt} tone=${ko[f.status][0]}>${ko[f.status][1]}<//></td></tr>`)}</tbody></table>`:b`<${_t} title="Rien à montrer">Retirez un filtre.<//>`}
      ${m&&b`<section class="panel">
        <header class="panel-head"><h3>${m.name}</h3><${xt} tone=${ko[m.status][0]}>${ko[m.status][1]}<//></header>
        <dl class="facts2"><div><dt>Zone</dt><dd>${m.zone}</dd></div><div><dt>Quantité</dt><dd>${m.qty}</dd></div><div><dt>Dernier contrôle</dt><dd>${qe(m.checked)}</dd></div><div><dt>Prochain contrôle</dt><dd class=${d(m)?"late":""}>${qe(m.next)}</dd></div></dl>
        ${m.note&&b`<blockquote>${m.note}</blockquote>`}
        <label class="field"><span>Constat</span><textarea rows="2" maxlength="200" value=${a} onInput=${f=>o(f.target.value)}></textarea></label>
        <div class="actions start">
          <button class="btn ghost small" onClick=${()=>x("watch")}>Signaler</button>
          <button class="btn ghost small" onClick=${()=>x("out")}>Mettre hors service</button>
          <button class="btn small" onClick=${()=>p("Contrôle enregistré.",{status:"ok",checked:u,next:re(u,180),note:""},a.trim()||"Contrôlé, remis en service.")}>Contrôle fait</button>
        </div>
        <h4>Historique</h4>
        <ul class="rows plain">${m.history.map(f=>b`<li><span class="grow">${f.text}</span><span class="dim num">${qe(f.date)}</span></li>`)}</ul>
      </section>`}
    </div>
    ${l&&b`<${jS} onClose=${()=>c(!1)} />`}
  </div>`}var ko,gv=Ue(()=>{mt();Lt();qt();bt();at();ko={ok:["ok","En service"],watch:["warn","À surveiller"],out:["bad","Hors service"]}});function ZS({state:n}){let[e,t]=z(n.templates[0].id),i=U(n.templates,e)||n.templates[0],[s,r]=z(null),a=s&&s.id===i.id?s:i,o={prenom:"Léa",seance:"Force du jeudi à 18 h 30",coach:"Inès",formule:"Abonnement 2 par semaine",facture:"F-0000",montant:"139 €",reste:"2 séances"},l=a.body.replace(/\{(\w+)\}/g,(m,p)=>o[p]??m),c=[...a.body.matchAll(/\{(\w+)\}/g)].map(m=>m[1]).filter(m=>!(m in o)),u=m=>{if(m.preventDefault(),!a.name.trim()||!a.body.trim())return xe("Nom et texte sont nécessaires.",{error:!0});if(c.length)return xe(`Champ inconnu : {${c[0]}}.`,{error:!0});ve(p=>Object.assign(U(p.templates,a.id),{name:a.name.trim(),topic:a.topic.trim()||"Studio",body:a.body.trim()})),r(null),xe("Modèle enregistré : les prochains messages l’utilisent.")},d=()=>{let m=ve(p=>{let x=Ee(p,"tp");return p.templates.push({id:x,name:"Nouveau modèle",topic:"Studio",body:"Bonjour {prenom}, "}),x});t(m),r(null)},h=m=>p=>r({...a,[m]:p.target.value});return b`<section class="panel span">
    <header class="panel-head"><h3>Modèles de messages</h3><button class="btn ghost small" onClick=${d}><${pe} name="plus" size=${15} />Nouveau modèle</button></header>
    <div class="split-tpl">
      <ul class="picker">${n.templates.map(m=>b`<li><button aria-pressed=${m.id===i.id} onClick=${()=>{t(m.id),r(null)}}><b>${m.name}</b><small>${m.topic}</small></button></li>`)}</ul>
      <form class="stack" onSubmit=${u} noValidate>
        <div class="row2"><${me} label="Nom du modèle"><input value=${a.name} maxlength="50" onInput=${h("name")} /><//><${me} label="Sujet du fil"><input value=${a.topic} maxlength="50" onInput=${h("topic")} /><//></div>
        <${me} label="Texte" hint=${"Champs disponibles : "+Object.keys(o).map(m=>`{${m}}`).join(" ")}><textarea rows="5" maxlength="600" value=${a.body} onInput=${h("body")}></textarea><//>
        <div class="preview"><span>Aperçu</span><p>${l}</p></div>
        <div class="actions start"><button class="btn" type="submit" disabled=${!s}>Enregistrer</button>
          ${i.id.startsWith("tp")&&b`<button type="button" class="btn link danger-link" onClick=${()=>{Vt("Modèle supprimé.",()=>ve(m=>{m.templates=m.templates.filter(p=>p.id!==i.id)})),t(n.templates[0].id)}}>Supprimer</button>`}</div>
      </form>
    </div>
  </section>`}function vv({state:n}){let e=n.settings,[t,i]=z({...e,monthlyGoal:e.monthlyGoal/100}),[s,r]=z(""),a=l=>{l.preventDefault();for(let[c,u,,d,h]of dp){let m=Number(t[c]);if(!(Number.isInteger(m)&&m>=d&&m<=h))return r(`${u} : un entier entre ${d} et ${h}.`)}if(!t.address.trim()||t.phone.replace(/\D/g,"").length<10)return r("Adresse et téléphone du studio sont nécessaires.");r(""),ve(c=>{c.settings={...c.settings,...Object.fromEntries(dp.map(([u])=>[u,Number(t[u])])),monthlyGoal:Number(t.monthlyGoal)*100,address:t.address.trim(),phone:t.phone.trim(),email:t.email.trim()}}),xe("Réglages enregistrés.")},o=()=>Ui("factures-kadran.csv",["Numéro","Émise","Échéance","Membre","Objet","HT (€)","TVA (€)","TTC (€)","Statut","Réglée le","Moyen"],n.invoices.map(l=>{let c=xs(l.amount),u=d=>(d/100).toFixed(2).replace(".",",");return[l.number,qe(l.issued),qe(l.due),Re(U(n.members,l.memberId)),l.label,u(c.ht),u(c.tva),u(c.ttc),Ar[Wt(l)],l.paidAt?qe(l.paidAt):"",l.method||""]}));return b`<div class="page">
    <header class="page-head"><h1>Réglages</h1><p class="dim">Chaque réglage a un effet visible ailleurs dans la démonstration.</p></header>
    <div class="settings-grid">
      <form class="panel" onSubmit=${a} noValidate>
        <h3>Règles du studio</h3>
        ${dp.map(([l,c,u,d,h,m])=>b`<label class="rule-row"><span><b>${c}</b><small>${m}</small></span><input class="input" type="number" min=${d} max=${h} value=${t[l]} onInput=${p=>i({...t,[l]:p.target.value})} /><em>${u}</em></label>`)}
        <h3>Coordonnées</h3>
        <${me} label="Adresse"><input value=${t.address} maxlength="80" onInput=${l=>i({...t,address:l.target.value})} /><//>
        <div class="row2"><${me} label="Téléphone"><input value=${t.phone} maxlength="20" onInput=${l=>i({...t,phone:l.target.value})} /><//><${me} label="E-mail"><input type="email" value=${t.email} maxlength="60" onInput=${l=>i({...t,email:l.target.value})} /><//></div>
        ${s&&b`<p class="form-error" role="alert">${s}</p>`}
        <button class="btn" type="submit">Enregistrer les réglages</button>
      </form>
      <section class="panel">
        <h3>Données</h3>
        <p>Les factures s’exportent au format CSV pour le comptable.</p>
        <button class="btn ghost" onClick=${o}><${pe} name="download" size=${17} />Exporter les ${n.invoices.length} factures</button>
        <p class="dim">Tout est enregistré dans ce navigateur, rien n’est envoyé.</p>
        <button class="btn ghost" onClick=${fd}><${pe} name="reset" size=${17} />Réinitialiser la démonstration</button>
      </section>
      <${ZS} state=${n} />
    </div>
  </div>`}var dp,bv=Ue(()=>{mt();Lt();qt();bt();at();Da();dp=[["cancelHours","Délai d’annulation sans frais","heures",0,72,"S’applique aux réservations de l’espace membre."],["inactiveDays","Membre « absent » après","jours sans venir",7,120,"Alimente les relances du pilotage et de l’accueil."],["lowCredits","Carnet « bientôt fini » à partir de","séances restantes",1,10,"Signalé à l’équipe et dans l’annuaire."],["monthlyGoal","Objectif d’encaissement mensuel","€",500,1e5,"Jauge de l’accueil."]]});var _v={};zo(_v,{Gestion:()=>JS,NAV:()=>No});function JS({view:n="jour",id:e}){let t=Rr(),[i,s]=z(!1),[r,a]=z(!1),o=n==="coachs"?"equipe":n,l=xv[o]?o:"jour",c={demandes:t.requests.filter(p=>p.status==="new").length,paiements:t.invoices.filter(p=>Wt(p)==="late").length,messages:al(t,"studio"),materiel:t.equipment.filter(p=>p.status==="out").length},u=Vu.find(p=>p[0]===l)[1];ft(()=>{document.title=`${u} · Gestion Studio Kadran`},[l]),ft(()=>{s(!1),a(!1),window.scrollTo(0,0)},[l,e]),ft(()=>{let p=x=>{((x.metaKey||x.ctrlKey)&&x.key.toLowerCase()==="k"||x.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)&&!document.querySelector(".modal"))&&(x.preventDefault(),a(!0))};return document.addEventListener("keydown",p),()=>document.removeEventListener("keydown",p)},[]);let d=([p,x,f])=>b`<button aria-current=${l===p?"page":null} onClick=${()=>we("/gestion/"+p)}>
    <${pe} name=${f} /><span>${x}</span>${c[p]?b`<i class="count" aria-label=${`${c[p]} à traiter`}>${c[p]}</i>`:null}
  </button>`,h=l==="membres"&&e?J0:xv[l],m=Vu.filter(p=>!Gu.includes(p[0])).reduce((p,[x])=>p+(c[x]||0),0);return b`<div class="app gestion">
    <aside class="sidebar">
      <button class="brand" onClick=${()=>we("/")} aria-label="Retour au site"><${ys} /></button>
      <button class="search-open" onClick=${()=>a(!0)}><${pe} name="search" size=${16} /><span>Chercher</span><kbd>/</kbd></button>
      <nav aria-label="Gestion">${No.map(([p,x])=>b`<p>${p}</p>${x.map(d)}`)}</nav>
      <${Pr} />
    </aside>
    <header class="app-top">
      <button class="brand" onClick=${()=>we("/")} aria-label="Retour au site"><${ys} /></button>
      <button class="icon-btn top-search" aria-label="Chercher" onClick=${()=>a(!0)}><${pe} name="search" /></button>
      <${Ir} />
    </header>
    <main><${h} state=${t} id=${e} key=${l+(l==="membres"&&e||"")} />
      <footer class="app-foot"><p>Projet de démonstration conçu par Venio. Entreprise et données fictives.</p><${Pr} /></footer>
    </main>
    <nav class="dock" aria-label="Gestion">
      ${Vu.filter(p=>Gu.includes(p[0])).map(([p,x,f])=>d([p,p==="direct"?"Direct":x,f]))}
      <button aria-current=${Gu.includes(l)?null:"page"} onClick=${()=>s(!0)}><${pe} name="more" /><span>Plus</span>${m?b`<i class="count">${m}</i>`:null}</button>
    </nav>
    ${i&&b`<${wt} title="Gestion" onClose=${()=>s(!1)}><nav class="more-nav">${Vu.filter(p=>!Gu.includes(p[0])).map(d)}</nav><${Pr} /><//>`}
    ${r&&b`<${C0} state=${t} onClose=${()=>a(!1)} />`}
  </div>`}var No,Vu,Gu,xv,tp=Ue(()=>{mt();Lt();Da();bt();$0();U0();O0();z0();W0();X0();sp();K0();rv();ov();uv();op();hv();fv();gv();bv();No=[["Au quotidien",[["jour","Aujourd’hui","today"],["planning","Planning","calendar"],["direct","Séance en direct","live"],["demandes","Demandes","inbox"],["messages","Messages","message"]]],["Entraînement",[["membres","Membres","people"],["programmes","Programmes","program"],["mouvements","Mouvements","moves"]]],["Le studio",[["pilotage","Pilotage","chart"],["paiements","Paiements","money"],["formules","Formules","plans"],["equipe","Équipe","team"],["materiel","Matériel","gear"],["reglages","Réglages","settings"]]]],Vu=No.flatMap(n=>n[1]),Gu=["jour","planning","direct","membres"],xv={jour:F0,planning:k0,direct:B0,demandes:H0,messages:q0,membres:j0,programmes:sv,mouvements:av,pilotage:cv,paiements:Z0,formules:dv,equipe:up,coachs:up,materiel:mv,reglages:vv}});var Ep="venio-demo-",wp="venio-demos-ouvertes",Tp=Ep+"09-coach-sportif",Cv=3e6,Ap=n=>n.startsWith(Ep),qu=n=>n===Tp||n.startsWith(`${Tp}-`),Vo=n=>n.length*(/[^\0-\xff]/.test(n)?2:1);try{let n=()=>Object.keys(localStorage).filter(Ap),e=Storage.prototype.setItem,t=()=>{try{return JSON.parse(localStorage.getItem(wp))||{}}catch{return{}}},i=a=>{try{e.call(localStorage,wp,JSON.stringify(a))}catch{}},s=a=>{let o=t();i(Object.fromEntries(n().map(l=>[l,a.includes(l)?Date.now():o[l]??0])))},r=(a,o,l)=>{let c=t(),u=new Map(n().filter(m=>m!==a).map(m=>[m,Vo(m)+Vo(localStorage.getItem(m)??"")])),d=[...u.values()].reduce((m,p)=>m+p,Vo(a)+Vo(o)),h=[];for(let m of[...u.keys()].filter(p=>!qu(p)).sort((p,x)=>(c[p]??0)-(c[x]??0))){if(d<=l)break;d-=u.get(m),h.push(m),delete c[m]}if(h.length){i(c);for(let m of h)localStorage.removeItem(m)}};s(n().filter(qu)),Storage.prototype.setItem=function(a,o){let l=String(a);if(!Ap(l)||this!==localStorage)return e.call(this,a,o);let c=String(o);r(l,c,Cv);try{e.call(this,l,c)}catch{r(l,c,0),e.call(this,l,c)}s([l])},addEventListener("storage",a=>{a.key&&qu(a.key)&&a.newValue===null&&!(a.key in t())&&a.stopImmediatePropagation()},!0)}catch{}mt();Lt();mt();Lt();Da();bu();mt();bu();Bi();at();function qg({move:n,onPick:e}){return b`<div class="moves" role="group" aria-label="Geste affiché">
    ${Lf.map(t=>b`<button aria-pressed=${n===t} onClick=${()=>e(t)}>${cn[t].label}</button>`)}
  </div>`}var mr=.1,Mo=1.5,gr=135,Us=270,So=(n,e)=>[80+e*Math.cos(n*Math.PI/180),80+e*Math.sin(n*Math.PI/180)],Wg=(n,e,t)=>{let[i,s]=So(n,t),[r,a]=So(e,t);return`M${i} ${s}A${t} ${t} 0 ${e-n>180?1:0} 1 ${r} ${a}`};function Xg({tempo:n,onChange:e}){let t=jt(null),i=hs(),s=(n-mr)/(Mo-mr),r=p=>e(Math.round(Math.max(mr,Math.min(Mo,p))*20)/20),a=p=>{let x=t.current.getBoundingClientRect(),f=Math.atan2(p.clientY-x.top-x.height/2,p.clientX-x.left-x.width/2)*180/Math.PI;f=(f-gr+360)%360,f>Us&&(f=f>Us+(360-Us)/2?0:Us),r(mr+f/Us*(Mo-mr))},o=p=>{p.currentTarget.setPointerCapture(p.pointerId),a(p)},l=p=>p.currentTarget.hasPointerCapture(p.pointerId)&&a(p),c=p=>{let x={ArrowRight:.05,ArrowUp:.05,ArrowLeft:-.05,ArrowDown:-.05,PageUp:.25,PageDown:-.25}[p.key];x&&(p.preventDefault(),r(n+x)),p.key==="Home"&&(p.preventDefault(),r(mr)),p.key==="End"&&(p.preventDefault(),r(Mo))},u=gr+Us*s,[d,h]=So(u,62),m=i?"Image du geste":"Tempo";return b`<div class="dial" ref=${t} role="slider" tabindex="0" aria-label=${m}
    aria-valuemin=${mr} aria-valuemax=${Mo} aria-valuenow=${n} aria-valuetext=${`${Xe(n,2)} fois la vitesse réelle`}
    onPointerDown=${o} onPointerMove=${l} onKeyDown=${c}>
    <svg viewBox="0 0 160 160" aria-hidden="true">
      ${Array.from({length:28},(p,x)=>{let f=gr+Us*x/27,[v,y]=So(f,x%9===0?67:70),[A,S]=So(f,76);return b`<line x1=${v} y1=${y} x2=${A} y2=${S} class=${x/27<=s?"on":""} />`})}
      <path d=${Wg(gr,gr+Us,62)} class="track" />
      <path d=${Wg(gr,Math.max(gr+.5,u),62)} class="value" />
      <circle cx=${d} cy=${h} r="7" class="knob" />
    </svg>
    <span class="dial-num">${i?Math.round(s*100)+" %":Xe(n,2)+"×"}</span>
    <span class="dial-label">${m}</span>
  </div>`}function Yg(){let n=jt(null);return ft(()=>{let[e,t,i]=[".r-name",".r-cue",".r-angle"].map(r=>n.current.querySelector(r)),s="";return yo(r=>{s!==r.name+r.cue&&(e.textContent=r.name,t.textContent=r.cue,s=r.name+r.cue),i.textContent=r.kneeAngle+"°"})},[]),b`<div class="readout" ref=${n}>
    <strong class="r-name">Appui</strong>
    <span class="r-cue">Le pied se pose sous le bassin</span>
    <span class="r-knee">Angle du genou <b class="r-angle">160°</b></span>
  </div>`}function jg(){let n=jt(null);return ft(()=>{let e=n.current,[t,i,s,r,a]=[".arc",".legs",".lead",".dot","text"].map(o=>e.querySelector(o));return yo(o=>{let{hip:l,knee:c,ankle:u}=o.joints;e.classList.toggle("off",!o.settled);let d=w=>Math.atan2(w[1]-c[1],w[0]-c[0]),h=Math.hypot(l[0]-c[0],l[1]-c[1]),m=Math.max(16,Math.min(34,h*.26)),p=d(l),x=d(u),f=x-p;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;let v=(w,E)=>`${(c[0]+Math.cos(w)*E).toFixed(1)} ${(c[1]+Math.sin(w)*E).toFixed(1)}`;t.setAttribute("d",`M${v(p,m)}A${m} ${m} 0 0 ${f>0?1:0} ${v(x,m)}`),i.setAttribute("d",`M${v(p,m*1.45)}L${c[0]} ${c[1]}L${v(x,m*1.45)}`);let y=c[0]<o.joints.pelvis[0]-6?-1:1,A=c[0]+y*Math.max(64,h*.95),S=c[1]-26;s.setAttribute("d",`M${c[0]} ${c[1]}L${A-y*34} ${S}L${A} ${S}`),r.setAttribute("cx",c[0]),r.setAttribute("cy",c[1]),a.setAttribute("x",A+y*7),a.setAttribute("y",S+5),a.setAttribute("text-anchor",y>0?"start":"end"),a.textContent=o.kneeAngle+"°"})},[]),b`<svg class="knee" ref=${n} aria-hidden="true">
    <path class="legs" /><path class="arc" /><path class="lead" /><circle class="dot" r="3" /><text></text>
  </svg>`}function Zg(){let n=jt(null),[e,t]=z(!1),i=a=>{a.button>0||(n.current={x:a.clientX,id:a.pointerId},a.currentTarget.setPointerCapture(a.pointerId),t(!0),wn(o=>o.hold(!0)))},s=a=>{if(wn(l=>l.parallax(a.clientX/window.innerWidth-.5,a.clientY/window.innerHeight-.5)),!n.current)return;let o=a.clientX-n.current.x;n.current.x=a.clientX,wn(l=>l.rotate(-o*.007))},r=()=>{n.current=null,t(!1),wn(a=>a.hold(!1))};return b`<div class=${"touch"+(e?" held":"")} onPointerDown=${i} onPointerMove=${s} onPointerUp=${r} onPointerCancel=${r}></div>`}Gh();bt();at();Bi();function B1(n,e){let[t,i]=n.split(":");return e?t==="hero"?{x:0,y:-.04,zoom:1.04,az:.42,dim:0}:t==="chapter"?{x:0,y:-.2,zoom:1.3,az:.42,dim:0}:{x:0,y:-.1,zoom:1.2,az:.6,dim:.78}:t==="hero"?{x:0,y:-.012,zoom:1.14,az:.42,dim:0}:t==="chapter"?{x:i==="left"?.22:-.22,y:-.01,zoom:1.02,az:i==="left"?.55:.2,dim:0}:t==="planning"?{x:.34,y:0,zoom:1.25,az:.75,dim:.8}:t==="coachs"?{x:.27,y:-.01,zoom:1.1,az:.35,dim:.12}:t==="tarifs"?{x:-.3,y:0,zoom:1.35,az:-.1,dim:.72}:{x:-.25,y:-.02,zoom:1.05,az:.75,dim:.15}}function z1(n,e,t){let[i,s]=z("hero"),r=jt("");return ft(()=>{let a=0,o=()=>{a=0;let c=window.innerHeight*.55,u=null;for(let f of document.querySelectorAll("[data-scene]")){let v=f.getBoundingClientRect();v.top<=c&&v.bottom>c&&(u=f)}if(!u)return;let{scene:d,move:h}=u.dataset,m=window.innerWidth<860,p=B1(d,m),x=d+h+m;x!==r.current&&(r.current=x,s(d),document.documentElement.style.setProperty("--dim",p.dim),wn(f=>{f.setView(p),h&&f.setMove(h)}),h&&n(h),wn(f=>f.setTempo(d==="essai"?Math.min(.2,t.current):t.current)))},l=()=>{a||=requestAnimationFrame(o)};return window.addEventListener("scroll",l,{passive:!0}),window.addEventListener("resize",l),o(),()=>{cancelAnimationFrame(a),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),r.current=""}},[]),i}var fa=n=>document.getElementById(n)?.scrollIntoView({behavior:hs()?"auto":"smooth"}),V1=[{type:"force",move:"lift",side:"right",title:"Force",line:"La barre ne monte que quand le dos est prêt."},{type:"puissance",move:"jump",side:"left",title:"Puissance",line:"Sauter haut, c’est d’abord bien retomber."},{type:"course",move:"run",side:"right",title:"Course",line:"La foulée se travaille comme un mouvement de barre."}];function G1({state:n,chapter:e,onPick:t}){let i=U(n.types,e.type),s=To(n).filter(r=>r.typeId===e.type).slice(0,3);return b`<section class=${"chapter "+e.side} data-scene=${"chapter:"+e.side} data-move=${e.move}>
    <div class="chapter-text">
      <h2>${e.title}</h2>
      <p class="lead">${e.line}</p>
      <p>${i.text}</p>
      <p class="facts">${i.dur} min · ${i.capacity} personnes au plus</p>
      <ul class="slots">
        ${s.map(r=>b`<li><button onClick=${()=>t(r.id)}>
          <span><b>${Ke(sn(r.date))}</b> à ${ze(r.time)}</span>
          <span>${an(n,r)} place${an(n,r)>1?"s":""}</span>
        </button></li>`)}
      </ul>
    </div>
  </section>`}function H1({state:n,onPick:e}){let t=te(),i=Array.from({length:7},(c,u)=>re(t,u)),[s,r]=z(()=>i.find(c=>To(n).some(u=>u.date===c))||t),a=c=>Bt(n.sessions.filter(u=>u.date===c)),o=new Set(To(n).map(c=>c.id)),l=c=>{let u=an(n,c),d=Ot(c),h=!d&&u>0&&!o.has(c.id),m=U(n.types,c.typeId);return b`<li><button disabled=${d||!u||h} onClick=${()=>e(c.id)} aria-label=${`${m.name} ${Wn(c.date)} à ${ze(c.time)}, ${d?"commencé":u?u+" places":"complet"}`}>
      <b>${ze(c.time)}</b>
      <span class="w-type">${m.name}<small>${U(n.coaches,c.coachId).first}</small></span>
      <span class="pips" aria-hidden="true">${Array.from({length:c.capacity},(p,x)=>b`<i class=${x<c.capacity-u?"on":""}></i>`)}</span>
      <em>${d?"Commencé":h?"Bientôt":u?`${u} libre${u>1?"s":""}`:"Complet"}</em>
    </button></li>`};return b`<section class="band planning" id="planning" data-scene="planning">
    <div class="wrap">
      <div class="band-head"><h2>La semaine au studio</h2><p>Touchez un créneau pour le demander en séance d’essai.</p></div>
      <div class="day-tabs" role="group" aria-label="Jour">
        ${i.map(c=>b`<button aria-pressed=${s===c} onClick=${()=>r(c)}><span>${hi(c)}</span><b>${Number(c.slice(8))}</b></button>`)}
      </div>
      <div class="week">
        ${i.map(c=>b`<div class=${"week-day"+(c===s?" current":"")}>
          <h3>${Ke(hi(c))} <span>${Ze(c)}</span></h3>
          <ul>${a(c).map(l)}</ul>
          ${!a(c).length&&b`<p class="closed">Studio fermé</p>`}
        </div>`)}
      </div>
    </div>
  </section>`}function W1({state:n}){let[e,t]=z(n.coaches[0].id),i=vt(te()),s=a=>n.sessions.filter(o=>o.coachId===a&&vt(o.date)===i).length,r=U(n.coaches,e);return b`<section class="coaches" id="coachs" data-scene="coachs" data-move=${r.move}>
    <div class="coach-list">
      <h2>Quatre coachs, quatre façons de regarder un corps</h2>
      <ul>${n.coaches.map(a=>b`<li class=${e===a.id?"open":""}>
        <button aria-expanded=${e===a.id} onClick=${()=>t(a.id)} onMouseEnter=${()=>t(a.id)}>
          <${Pt} who=${a} /><span><b>${a.first} ${a.last}</b><small>${a.field}</small></span>
        </button>
        <div class="coach-more"><p>${a.bio}</p><p class="dim">${s(a.id)} cours cette semaine · geste affiché : ${cn[a.move].label.toLowerCase()}</p></div>
      </li>`)}</ul>
    </div>
  </section>`}function q1({state:n}){return b`<section class="band prices" id="tarifs" data-scene="tarifs">
    <div class="wrap narrow">
      <div class="band-head"><h2>Tarifs</h2><p>TVA comprise. Un carnet se partage sur tous les cours.</p></div>
      <ul class="price-list">
        ${n.plans.filter(e=>e.price>0&&!e.hidden).map(e=>b`<li>
          <div><h3>${e.name}</h3><p>${e.note}</p></div>
          <p class="amount">${Ne(e.price)}<small>${e.kind==="abo"?"par mois":`soit ${Ne(Math.round(e.price/e.credits))} la séance`}</small></p>
        </li>`)}
      </ul>
      <p class="dim">La séance d’essai est offerte : on fait connaissance avant de parler formule.</p>
    </div>
  </section>`}function Qg(){let n=Rr(),[e,t]=z("run"),[i,s]=z(hs()?.9:.45),[r,a]=z(""),[o,l]=z(!1),c=jt(i);ft(()=>{document.documentElement.classList.add("on-site"),document.title="Studio Kadran · coaching sportif en petits groupes à Paris",vu(),wn(f=>{f.setVisible(!0),f.setTempo(c.current)});let x=()=>l(window.scrollY>40);return window.addEventListener("scroll",x,{passive:!0}),()=>{document.documentElement.classList.remove("on-site"),window.removeEventListener("scroll",x),wn(f=>f.setVisible(!1))}},[]);let u=z1(t,s,c),d=x=>{t(x),wn(f=>f.setMove(x))},h=x=>{c.current=x,s(x),wn(f=>hs()?f.scrub((x-.1)/1.4*.999):f.setTempo(x))},m=x=>{a(x),fa("essai")},p=u==="hero";return b`<div class="site">
    <header class=${"topbar"+(o?" solid":"")}>
      <button class="brand" onClick=${()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Studio Kadran, haut de page"><${ys} /></button>
      <nav aria-label="Sections">
        <button onClick=${()=>fa("cours")}>Les cours</button>
        <button onClick=${()=>fa("planning")}>Planning</button>
        <button onClick=${()=>fa("coachs")}>Coachs</button>
        <button onClick=${()=>fa("tarifs")}>Tarifs</button>
      </nav>
      <${Ir} />
    </header>

    <div class=${"instruments"+(p||u.startsWith("chapter")?"":" hidden")} data-scene-active=${u}>
      <${jg} />
    </div>

    <main>
      <section class="hero" data-scene="hero">
        <${Zg} />
        <${qg} move=${e} onPick=${d} />
        <${Yg} />
        <div class="dial-box">
          <${Xg} tempo=${i} onChange=${h} />
          <p>${hs()?"Tournez le cadran pour parcourir le geste.":"Maintenez sur la scène pour ralentir, glissez pour tourner."}</p>
        </div>
        <div class="hero-title">
          <h1>Le geste d’abord.</h1>
          <p>Coaching en petits groupes à Paris. On corrige chaque répétition avant d’ajouter du poids.</p>
          <button class="btn big" onClick=${()=>fa("essai")}>Réserver une séance d’essai</button>
        </div>
      </section>

      <div id="cours">
        ${V1.map(x=>b`<${G1} state=${n} chapter=${x} onPick=${m} />`)}
      </div>
      <${H1} state=${n} onPick=${m} />
      <${W1} state=${n} />
      <${q1} state=${n} />

      <section class="essai" id="essai" data-scene="essai" data-move="jump">
        <div class="essai-box">
          <h2>Venez essayer</h2>
          <p>Choisissez un créneau : le coach vous confirme la place et vous retrouve dix minutes avant.</p>
          <${Kg} state=${n} sessionId=${r} onSession=${a} />
        </div>
      </section>
    </main>

    <footer class="foot">
      <${ys} />
      <p>Projet de démonstration conçu par Venio. Entreprise et données fictives.</p>
      <p><button class="btn link" onClick=${()=>we("/gestion")}>Accès gestion</button></p>
    </footer>
  </div>`}var hp=()=>window.location.hash.replace(/^#\/?/,"").split("/").filter(Boolean),yv=(n,e)=>{let t=null,i=!1;return function(r){let[,a]=z(0);return ft(()=>{t||n().then(o=>{t=o[e],a(1)},()=>{i=!0,a(2)})},[]),t?b`<${t} ...${r} />`:b`<div class="boot" role="status">${i?"Cet écran n’a pas pu être chargé. Rechargez la page.":"Ouverture du studio…"}</div>`}},KS=yv(()=>Promise.resolve().then(()=>(A0(),T0)),"Client"),QS=yv(()=>Promise.resolve().then(()=>(tp(),_v)),"Gestion");function ew(){let[n,e]=z(hp);ft(()=>{let r=hp()[0]||"",a=()=>{let o=hp();(o[0]||"")!==r&&(r=o[0]||"",window.scrollTo(0,0)),e(o)};return window.addEventListener("hashchange",a),()=>window.removeEventListener("hashchange",a)},[]);let[t,i,s]=n;return b`
    ${t==="client"?b`<${KS} view=${i} id=${s} />`:t==="gestion"?b`<${QS} view=${i} id=${s} />`:b`<${Qg} />`}
    <${$f} />`}Qp(b`<${ew} />`,document.getElementById("app"));
