var Dv=Object.defineProperty;var Oe=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Go=(n,e)=>{for(var t in e)Dv(n,t,{get:e[t],enumerable:!0})};function xs(n,e){for(var t in e)n[t]=e[t];return n}function Jp(n){var e=n.parentNode;e&&e.removeChild(n)}function Kp(n,e,t){var i,s,r,a={};for(r in e)r=="key"?i=e[r]:r=="ref"?s=e[r]:a[r]=e[r];if(arguments.length>2&&(a.children=arguments.length>3?Ko.call(arguments,2):t),typeof n=="function"&&n.defaultProps!=null)for(r in n.defaultProps)a[r]===void 0&&(a[r]=n.defaultProps[r]);return qo(n,a,i,s,null)}function qo(n,e,t,i,s){var r={type:n,props:e,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:s??++Yp};return pt.vnode!=null&&pt.vnode(r),r}function Qo(n){return n.children}function Xo(n,e){this.props=n,this.context=e}function wr(n,e){if(e==null)return n.__?wr(n.__,n.__.__k.indexOf(n)+1):null;for(var t;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null)return t.__e;return typeof n.type=="function"?wr(n):null}function Qp(n){var e,t;if((n=n.__)!=null&&n.__c!=null){for(n.__e=n.__c.base=null,e=0;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null){n.__e=n.__c.base=t.__e;break}return Qp(n)}}function Fp(n){(!n.__d&&(n.__d=!0)&&Aa.push(n)&&!Zo.__r++||Np!==pt.debounceRendering)&&((Np=pt.debounceRendering)||jp)(Zo)}function Zo(){for(var n;Zo.__r=Aa.length;)n=Aa.sort(function(e,t){return e.__v.__b-t.__v.__b}),Aa=[],n.some(function(e){var t,i,s,r,a,o;e.__d&&(a=(r=(t=e).__v).__e,(o=t.__P)&&(i=[],(s=xs({},r)).__v=r.__v+1,Ku(o,r,s,t.__n,o.ownerSVGElement!==void 0,r.__h!=null?[a]:null,i,a??wr(r),r.__h),sf(i,r),r.__e!=a&&Qp(r)))})}function ef(n,e,t,i,s,r,a,o,l,c){var u,h,d,m,f,x,p,v=i&&i.__k||Zp,w=v.length;for(t.__k=[],u=0;u<e.length;u++)if((m=t.__k[u]=(m=e[u])==null||typeof m=="boolean"?null:typeof m=="string"||typeof m=="number"||typeof m=="bigint"?qo(null,m,null,null,m):Array.isArray(m)?qo(Qo,{children:m},null,null,null):m.__b>0?qo(m.type,m.props,m.key,null,m.__v):m)!=null){if(m.__=t,m.__b=t.__b+1,(d=v[u])===null||d&&m.key==d.key&&m.type===d.type)v[u]=void 0;else for(h=0;h<w;h++){if((d=v[h])&&m.key==d.key&&m.type===d.type){v[h]=void 0;break}d=null}Ku(n,m,d=d||jo,s,r,a,o,l,c),f=m.__e,(h=m.ref)&&d.ref!=h&&(p||(p=[]),d.ref&&p.push(d.ref,null,m),p.push(h,m.__c||f,m)),f!=null?(x==null&&(x=f),typeof m.type=="function"&&m.__k!=null&&m.__k===d.__k?m.__d=l=tf(m,l,n):l=nf(n,m,d,v,f,l),c||t.type!=="option"?typeof t.type=="function"&&(t.__d=l):n.value=""):l&&d.__e==l&&l.parentNode!=n&&(l=wr(d))}for(t.__e=x,u=w;u--;)v[u]!=null&&(typeof t.type=="function"&&v[u].__e!=null&&v[u].__e==t.__d&&(t.__d=wr(i,u+1)),af(v[u],v[u]));if(p)for(u=0;u<p.length;u++)rf(p[u],p[++u],p[++u])}function tf(n,e,t){var i,s;for(i=0;i<n.__k.length;i++)(s=n.__k[i])&&(s.__=n,e=typeof s.type=="function"?tf(s,e,t):nf(t,s,s,n.__k,s.__e,e));return e}function nf(n,e,t,i,s,r){var a,o,l;if(e.__d!==void 0)a=e.__d,e.__d=void 0;else if(t==null||s!=r||s.parentNode==null)e:if(r==null||r.parentNode!==n)n.appendChild(s),a=null;else{for(o=r,l=0;(o=o.nextSibling)&&l<i.length;l+=2)if(o==s)break e;n.insertBefore(s,r),a=r}return a!==void 0?a:s.nextSibling}function Up(n,e,t){e[0]==="-"?n.setProperty(e,t):n[e]=t==null?"":typeof t!="number"||kv.test(e)?t:t+"px"}function Wo(n,e,t,i,s){var r;e:if(e==="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof i=="string"&&(n.style.cssText=i=""),i)for(e in i)t&&e in t||Up(n.style,e,"");if(t)for(e in t)i&&t[e]===i[e]||Up(n.style,e,t[e])}else if(e[0]==="o"&&e[1]==="n")r=e!==(e=e.replace(/Capture$/,"")),e=e.toLowerCase()in n?e.toLowerCase().slice(2):e.slice(2),n.l||(n.l={}),n.l[e+r]=t,t?i||n.addEventListener(e,r?kp:Op,r):n.removeEventListener(e,r?kp:Op,r);else if(e!=="dangerouslySetInnerHTML"){if(s)e=e.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(e!=="href"&&e!=="list"&&e!=="form"&&e!=="tabIndex"&&e!=="download"&&e in n)try{n[e]=t??"";break e}catch{}typeof t=="function"||(t!=null&&(t!==!1||e[0]==="a"&&e[1]==="r")?n.setAttribute(e,t):n.removeAttribute(e))}}function Op(n){this.l[n.type+!1](pt.event?pt.event(n):n)}function kp(n){this.l[n.type+!0](pt.event?pt.event(n):n)}function Ku(n,e,t,i,s,r,a,o,l){var c,u,h,d,m,f,x,p,v,w,$,_=e.type;if(e.constructor!==void 0)return null;t.__h!=null&&(l=t.__h,o=e.__e=t.__e,e.__h=null,r=[o]),(c=pt.__b)&&c(e);try{e:if(typeof _=="function"){if(p=e.props,v=(c=_.contextType)&&i[c.__c],w=c?v?v.props.value:c.__:i,t.__c?x=(u=e.__c=t.__c).__=u.__E:("prototype"in _&&_.prototype.render?e.__c=u=new _(p,w):(e.__c=u=new Xo(p,w),u.constructor=_,u.render=zv),v&&v.sub(u),u.props=p,u.state||(u.state={}),u.context=w,u.__n=i,h=u.__d=!0,u.__h=[]),u.__s==null&&(u.__s=u.state),_.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=xs({},u.__s)),xs(u.__s,_.getDerivedStateFromProps(p,u.__s))),d=u.props,m=u.state,h)_.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(_.getDerivedStateFromProps==null&&p!==d&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(p,w),!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(p,u.__s,w)===!1||e.__v===t.__v){u.props=p,u.state=u.__s,e.__v!==t.__v&&(u.__d=!1),u.__v=e,e.__e=t.__e,e.__k=t.__k,e.__k.forEach(function(S){S&&(S.__=e)}),u.__h.length&&a.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(p,u.__s,w),u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(d,m,f)})}u.context=w,u.props=p,u.state=u.__s,(c=pt.__r)&&c(e),u.__d=!1,u.__v=e,u.__P=n,c=u.render(u.props,u.state,u.context),u.state=u.__s,u.getChildContext!=null&&(i=xs(xs({},i),u.getChildContext())),h||u.getSnapshotBeforeUpdate==null||(f=u.getSnapshotBeforeUpdate(d,m)),$=c!=null&&c.type===Qo&&c.key==null?c.props.children:c,ef(n,Array.isArray($)?$:[$],e,t,i,s,r,a,o,l),u.base=e.__e,e.__h=null,u.__h.length&&a.push(u),x&&(u.__E=u.__=null),u.__e=!1}else r==null&&e.__v===t.__v?(e.__k=t.__k,e.__e=t.__e):e.__e=Bv(t.__e,e,t,i,s,r,a,l);(c=pt.diffed)&&c(e)}catch(S){e.__v=null,(l||r!=null)&&(e.__e=o,e.__h=!!l,r[r.indexOf(o)]=null),pt.__e(S,e,t)}}function sf(n,e){pt.__c&&pt.__c(e,n),n.some(function(t){try{n=t.__h,t.__h=[],n.some(function(i){i.call(t)})}catch(i){pt.__e(i,t.__v)}})}function Bv(n,e,t,i,s,r,a,o){var l,c,u,h=t.props,d=e.props,m=e.type,f=0;if(m==="svg"&&(s=!0),r!=null){for(;f<r.length;f++)if((l=r[f])&&(l===n||(m?l.localName==m:l.nodeType==3))){n=l,r[f]=null;break}}if(n==null){if(m===null)return document.createTextNode(d);n=s?document.createElementNS("http://www.w3.org/2000/svg",m):document.createElement(m,d.is&&d),r=null,o=!1}if(m===null)h===d||o&&n.data===d||(n.data=d);else{if(r=r&&Ko.call(n.childNodes),c=(h=t.props||jo).dangerouslySetInnerHTML,u=d.dangerouslySetInnerHTML,!o){if(r!=null)for(h={},f=0;f<n.attributes.length;f++)h[n.attributes[f].name]=n.attributes[f].value;(u||c)&&(u&&(c&&u.__html==c.__html||u.__html===n.innerHTML)||(n.innerHTML=u&&u.__html||""))}if((function(x,p,v,w,$){var _;for(_ in v)_==="children"||_==="key"||_ in p||Wo(x,_,null,v[_],w);for(_ in p)$&&typeof p[_]!="function"||_==="children"||_==="key"||_==="value"||_==="checked"||v[_]===p[_]||Wo(x,_,p[_],v[_],w)})(n,d,h,s,o),u)e.__k=[];else if(f=e.props.children,ef(n,Array.isArray(f)?f:[f],e,t,i,s&&m!=="foreignObject",r,a,r?r[0]:t.__k&&wr(t,0),o),r!=null)for(f=r.length;f--;)r[f]!=null&&Jp(r[f]);o||("value"in d&&(f=d.value)!==void 0&&(f!==n.value||m==="progress"&&!f)&&Wo(n,"value",f,h.value,!1),"checked"in d&&(f=d.checked)!==void 0&&f!==n.checked&&Wo(n,"checked",f,h.checked,!1))}return n}function rf(n,e,t){try{typeof n=="function"?n(e):n.current=e}catch(i){pt.__e(i,t)}}function af(n,e,t){var i,s;if(pt.unmount&&pt.unmount(n),(i=n.ref)&&(i.current&&i.current!==n.__e||rf(i,null,e)),(i=n.__c)!=null){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(r){pt.__e(r,e)}i.base=i.__P=null}if(i=n.__k)for(s=0;s<i.length;s++)i[s]&&af(i[s],e,typeof n.type!="function");t||n.__e==null||Jp(n.__e),n.__e=n.__d=void 0}function zv(n,e,t){return this.constructor(n,t)}function of(n,e,t){var i,s,r;pt.__&&pt.__(n,e),s=(i=typeof t=="function")?null:t&&t.__k||e.__k,r=[],Ku(e,n=(!i&&t||e).__k=Kp(Qo,null,[n]),s||jo,jo,e.ownerSVGElement!==void 0,!i&&t?[t]:s?null:e.firstChild?Ko.call(e.childNodes):null,r,!i&&t?t:s?s.__e:e.firstChild,i),sf(r,n)}function Qu(n,e){pt.__h&&pt.__h(di,n,Jo||e),Jo=0;var t=di.__H||(di.__H={__:[],__h:[]});return n>=t.__.length&&t.__.push({}),t.__[n]}function z(n){return Jo=1,Vv(cf,n)}function Vv(n,e,t){var i=Qu(el++,2);return i.t=n,i.__c||(i.__=[t?t(e):cf(void 0,e),function(s){var r=i.t(i.__[0],s);i.__[0]!==r&&(i.__=[r,i.__[1]],i.__c.setState({}))}],i.__c=di),i.__}function mt(n,e){var t=Qu(el++,3);!pt.__s&&lf(t.__H,e)&&(t.__=n,t.__H=e,di.__H.__h.push(t))}function jt(n){return Jo=5,Gv(function(){return{current:n}},[])}function Gv(n,e){var t=Qu(el++,7);return lf(t.__H,e)&&(t.__=n(),t.__H=e,t.__h=n),t.__}function Hv(){Zu.forEach(function(n){if(n.__P)try{n.__H.__h.forEach(Yo),n.__H.__h.forEach(Ju),n.__H.__h=[]}catch(e){n.__H.__h=[],pt.__e(e,n.__v)}}),Zu=[]}function Yo(n){var e=di;typeof n.__c=="function"&&n.__c(),di=e}function Ju(n){var e=di;n.__c=n.__(),di=e}function lf(n,e){return!n||n.length!==e.length||e.some(function(t,i){return t!==n[i]})}function cf(n,e){return typeof e=="function"?e(n):e}var Ko,pt,Yp,Aa,jp,Np,Ov,jo,Zp,kv,el,di,Bp,Jo,Zu,zp,Vp,Gp,Hp,Wp,qp,uf,Xp,b,gt=Oe(()=>{jo={},Zp=[],kv=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;Ko=Zp.slice,pt={__e:function(n,e){for(var t,i,s;e=e.__;)if((t=e.__c)&&!t.__)try{if((i=t.constructor)&&i.getDerivedStateFromError!=null&&(t.setState(i.getDerivedStateFromError(n)),s=t.__d),t.componentDidCatch!=null&&(t.componentDidCatch(n),s=t.__d),s)return t.__E=t}catch(r){n=r}throw n}},Yp=0,Xo.prototype.setState=function(n,e){var t;t=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=xs({},this.state),typeof n=="function"&&(n=n(xs({},t),this.props)),n&&xs(t,n),n!=null&&this.__v&&(e&&this.__h.push(e),Fp(this))},Xo.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),Fp(this))},Xo.prototype.render=Qo,Aa=[],jp=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Zo.__r=0,Ov=0;Jo=0,Zu=[],zp=pt.__b,Vp=pt.__r,Gp=pt.diffed,Hp=pt.__c,Wp=pt.unmount;pt.__b=function(n){di=null,zp&&zp(n)},pt.__r=function(n){Vp&&Vp(n),el=0;var e=(di=n.__c).__H;e&&(e.__h.forEach(Yo),e.__h.forEach(Ju),e.__h=[])},pt.diffed=function(n){Gp&&Gp(n);var e=n.__c;e&&e.__H&&e.__H.__h.length&&(Zu.push(e)!==1&&Bp===pt.requestAnimationFrame||((Bp=pt.requestAnimationFrame)||function(t){var i,s=function(){clearTimeout(r),qp&&cancelAnimationFrame(i),setTimeout(t)},r=setTimeout(s,100);qp&&(i=requestAnimationFrame(s))})(Hv)),di=void 0},pt.__c=function(n,e){e.some(function(t){try{t.__h.forEach(Yo),t.__h=t.__h.filter(function(i){return!i.__||Ju(i)})}catch(i){e.some(function(s){s.__h&&(s.__h=[])}),e=[],pt.__e(i,t.__v)}}),Hp&&Hp(n,e)},pt.unmount=function(n){Wp&&Wp(n);var e=n.__c;if(e&&e.__H)try{e.__H.__.forEach(Yo)}catch(t){pt.__e(t,e.__v)}};qp=typeof requestAnimationFrame=="function";uf=function(n,e,t,i){var s;e[0]=0;for(var r=1;r<e.length;r++){var a=e[r++],o=e[r]?(e[0]|=a?1:2,t[e[r++]]):e[++r];a===3?i[0]=o:a===4?i[1]=Object.assign(i[1]||{},o):a===5?(i[1]=i[1]||{})[e[++r]]=o:a===6?i[1][e[++r]]+=o+"":a?(s=n.apply(o,uf(n,o,t,["",null])),i.push(s),o[0]?e[0]|=2:(e[r-2]=0,e[r]=s)):i.push(o)}return i},Xp=new Map,b=(function(n){var e=Xp.get(this);return e||(e=new Map,Xp.set(this,e)),(e=uf(this,e.get(n)||(e.set(n,e=(function(t){for(var i,s,r=1,a="",o="",l=[0],c=function(d){r===1&&(d||(a=a.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?l.push(0,d,a):r===3&&(d||a)?(l.push(3,d,a),r=2):r===2&&a==="..."&&d?l.push(4,d,0):r===2&&a&&!d?l.push(5,0,!0,a):r>=5&&((a||!d&&r===5)&&(l.push(r,0,a,s),r=6),d&&(l.push(r,d,0,s),r=6)),a=""},u=0;u<t.length;u++){u&&(r===1&&c(),c(u));for(var h=0;h<t[u].length;h++)i=t[u][h],r===1?i==="<"?(c(),l=[l],r=3):a+=i:r===4?a==="--"&&i===">"?(r=1,a=""):a=i+a[0]:o?i===o?o="":a+=i:i==='"'||i==="'"?o=i:i===">"?(c(),r=1):r&&(i==="="?(r=5,s=a,a=""):i==="/"&&(r<5||t[u][h+1]===">")?(c(),r===3&&(l=l[0]),r=l,(l=l[0]).push(2,0,r),r=0):i===" "||i==="	"||i===`
`||i==="\r"?(c(),r=2):a+=i),r===3&&a==="!--"&&(r=4,l=l[0])}return c(),l})(n)),e),arguments,[])).length>1?e:e[0]}).bind(Kp)});var tl,fn,Ea,ne,re,Rt,Ca,bt,zt,It,$a,Ve,Hs,Ws,Pt,Wn,Je,Xe,hi,Kn,Tr,rn,Qe,Wv,qv,Ue,Ye,qn,ct=Oe(()=>{tl=n=>String(n).padStart(2,"0"),fn=(n,e="12:00")=>new Date(`${n}T${e}:00`),Ea=n=>`${n.getFullYear()}-${tl(n.getMonth()+1)}-${tl(n.getDate())}`,ne=()=>Ea(new Date),re=(n,e)=>{let t=fn(n);return t.setDate(t.getDate()+e),Ea(t)},Rt=(n,e)=>{let t=fn(n),i=t.getDate();return t.setDate(1),t.setMonth(t.getMonth()+e),t.setDate(Math.min(i,new Date(t.getFullYear(),t.getMonth()+1,0).getDate())),Ea(t)},Ca=n=>(fn(n).getDay()+6)%7+1,bt=n=>re(n,1-Ca(n)),zt=(n,e)=>Math.round((fn(e)-fn(n))/864e5),It=n=>Number(n.slice(0,2))*60+Number(n.slice(3,5)),$a=n=>`${tl(Math.floor(n/60))}:${tl(n%60)}`,Ve=n=>`${Number(n.slice(0,2))} h${n.slice(3,5)==="00"?"":" "+n.slice(3,5)}`,Hs=n=>new Intl.DateTimeFormat("fr-FR",n),Ws={long:Hs({weekday:"long",day:"numeric",month:"long"}),short:Hs({weekday:"short",day:"numeric",month:"short"}),day:Hs({day:"numeric",month:"short"}),num:Hs({day:"2-digit",month:"2-digit",year:"numeric"}),wd:Hs({weekday:"short"}),month:Hs({month:"long",year:"numeric"}),mon:Hs({month:"short"})},Pt=n=>Ws.long.format(fn(n)),Wn=n=>Ws.short.format(fn(n)),Je=n=>Ws.day.format(fn(n)),Xe=n=>Ws.num.format(fn(n)),hi=n=>Ws.wd.format(fn(n)).replace(".",""),Kn=n=>Ws.month.format(fn(n)),Tr=n=>Ws.mon.format(fn(n)),rn=n=>{let e=zt(ne(),n);return e===0?"aujourd’hui":e===1?"demain":e===-1?"hier":Pt(n)},Qe=n=>n.charAt(0).toUpperCase()+n.slice(1),Wv=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}),qv=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0}),Ue=n=>(n%100===0?qv:Wv).format(n/100),Ye=(n,e=0)=>new Intl.NumberFormat("fr-FR",{maximumFractionDigits:e}).format(n),qn=(n,e,t=e+"s")=>`${Ye(n)} ${Math.abs(n)>1?t:e}`});var Qn,Xv,ei,St,Yv,ti=Oe(()=>{Qn={quads:"Quadriceps",ischios:"Ischios",fessiers:"Fessiers",mollets:"Mollets",dos:"Dos",lombaires:"Lombaires",pecs:"Pectoraux",epaules:"Épaules",biceps:"Biceps",triceps:"Triceps",abdos:"Abdos"},Xv=[["squat","Squat barre","Jambes",["quads","fessiers"],["ischios","lombaires","abdos"],4,6,50,150],["front","Squat avant","Jambes",["quads"],["fessiers","abdos"],3,6,35,120],["deadlift","Soulevé de terre","Jambes",["ischios","fessiers","lombaires"],["dos","quads"],4,5,60,180],["rdl","Soulevé roumain","Jambes",["ischios","fessiers"],["lombaires"],3,8,40,120],["thrust","Hip thrust","Jambes",["fessiers"],["ischios"],4,8,60,90],["lunge","Fentes marchées","Jambes",["quads","fessiers"],["ischios","abdos"],3,10,14,90],["bulgare","Fente bulgare","Jambes",["quads","fessiers"],["ischios"],3,8,12,90],["calf","Mollets debout","Jambes",["mollets"],[],3,15,30,60],["nordic","Nordic hamstring","Jambes",["ischios"],["mollets"],3,6,0,90],["bench","Développé couché","Poussée",["pecs","triceps"],["epaules"],4,8,30,120],["ohp","Développé militaire","Poussée",["epaules"],["triceps","abdos"],3,8,22.5,120],["pushup","Pompes","Poussée",["pecs"],["triceps","epaules","abdos"],3,12,0,60],["dips","Dips","Poussée",["triceps","pecs"],["epaules"],3,8,0,90],["pullup","Tractions","Tirage",["dos","biceps"],["abdos"],4,5,0,120],["row","Rowing barre","Tirage",["dos"],["biceps","lombaires"],4,8,32.5,90],["pulldown","Tirage vertical","Tirage",["dos"],["biceps"],3,10,35,75],["facepull","Face pull","Tirage",["epaules"],["dos"],3,15,15,60],["curl","Curl haltères","Tirage",["biceps"],[],3,10,9,60],["plank","Gainage planche (s)","Tronc",["abdos"],["epaules"],3,45,0,45],["pallof","Pallof press","Tronc",["abdos"],[],3,12,10,45],["boxjump","Saut sur box","Puissance",["quads","fessiers"],["mollets"],4,5,0,90],["kbswing","Kettlebell swing","Puissance",["fessiers","ischios"],["lombaires","epaules"],4,15,16,60],["sled","Poussée de traîneau (m)","Puissance",["quads","mollets"],["fessiers","abdos"],5,20,60,90],["sprint","Sprints en côte (s)","Course",["fessiers","mollets"],["quads","ischios"],8,12,0,75],["tempo","Course au tempo (min)","Course",["mollets","quads"],["ischios"],3,8,0,90]],ei=Xv.map(([n,e,t,i,s,r,a,o,l])=>({id:n,name:e,family:t,primary:i,secondary:s,sets:r,reps:a,load:o,rest:l})),St=n=>ei.find(e=>e.id===n),Yv={squat:["squat",["Pieds à la largeur des épaules, pointes légèrement ouvertes.","Descendez hanches et genoux ensemble, trois secondes.","Remontez en poussant le milieu du pied."],"Les genoux qui rentrent à la remontée.","Inspirez debout, bloquez, soufflez en haut."],front:["squat",["Barre sur l’avant des épaules, coudes hauts.","Buste le plus vertical possible.","Descendez entre les talons."],"Les coudes qui tombent : la barre part en avant.","Inspirez avant de descendre."],deadlift:["lift",["Barre contre les tibias, milieu du pied dessous.","Dos gainé, épaules juste devant la barre.","Poussez le sol, la barre longe les jambes."],"Le bas du dos qui s’arrondit au décollage.","Grande inspiration, gainage, soufflez verrouillé."],rdl:["lift",["Genoux à peine fléchis, ils ne bougent plus.","Reculez les hanches jusqu’à sentir l’arrière des cuisses.","La barre frôle les jambes."],"Transformer le mouvement en squat.","Inspirez en descendant."],thrust:["thrust",["Bas des omoplates sur le bord du banc.","Tibias verticaux en haut.","Serrez les fessiers deux secondes."],"Cambrer pour monter plus haut.","Soufflez en montant."],lunge:["lunge",["Grand pas, buste droit.","Le genou arrière descend vers le sol.","Poussez dans le talon avant."],"Un pas trop court qui écrase le genou.","Inspirez en descendant."],bulgare:["lunge",["Pied arrière posé sur le banc.","Descendez à la verticale.","Poids sur la jambe avant."],"Partir trop près du banc.","Soufflez en remontant."],calf:["calf",["Avant du pied sur une cale.","Étirez en bas, sans rebond.","Montez le plus haut possible."],"Des demi-répétitions rapides.","Respiration régulière."],nordic:["plank",["Chevilles tenues, genoux sur un coussin.","Corps droit des genoux à la tête.","Freinez la chute aussi longtemps que possible."],"Casser aux hanches.","Soufflez en freinant."],bench:["bench",["Omoplates serrées, pieds au sol.","La barre touche le bas de la poitrine.","Poussez en gardant les poignets droits."],"Décoller les fesses du banc.","Inspirez à la descente, soufflez à la poussée."],ohp:["press",["Poignées juste hors des épaules.","Fessiers serrés avant de pousser.","La tête passe sous la barre."],"Cambrer pour finir.","Soufflez au passage du front."],pushup:["pushup",["Mains sous les épaules.","Un seul bloc des talons à la tête.","Coudes à quarante-cinq degrés."],"Le bassin qui tombe.","Inspirez en bas, soufflez en poussant."],dips:["press",["Épaules basses, loin des oreilles.","Descendez jusqu’à l’angle droit.","Poussez sans verrouiller brutalement."],"Descendre trop bas sur une épaule sensible.","Soufflez en montant."],pullup:["pull",["Suspension complète au départ.","Coudes vers les côtes.","Menton au-dessus de la barre."],"Balancer les jambes pour s’aider.","Soufflez en tirant."],row:["row",["Buste penché, dos plat.","Tirez vers le nombril.","Reposez bras tendus."],"Redresser le buste à chaque tirage.","Soufflez en tirant."],pulldown:["pull",["Cuisses calées, buste à peine incliné.","Amenez la barre sur le haut de la poitrine.","Retenez la montée."],"Tirer derrière la nuque.","Soufflez en tirant."],facepull:["row",["Corde à hauteur du front.","Coudes hauts et ouverts.","Terminez les pouces vers l’arrière."],"Charger trop lourd et tirer avec le dos.","Respiration calme."],curl:["curl",["Coudes collés au buste.","Montez sans élan.","Freinez deux secondes."],"Basculer le buste pour lancer.","Soufflez en montant."],plank:["plank",["Coudes sous les épaules.","Ventre et fessiers serrés.","Regard au sol."],"Retenir sa respiration.","Expirations longues."],pallof:["press",["De profil au câble, poignée au sternum.","Tendez les bras sans tourner.","Tenez une seconde."],"Laisser le buste suivre le câble.","Soufflez bras tendus."],boxjump:["jump",["Box à hauteur confortable.","Armez les bras, hanches en arrière.","Atterrissez en silence puis descendez en marchant."],"Redescendre en sautant.","Soufflez à la réception."],kbswing:["swing",["Kettlebell un pas devant.","Les hanches lancent, les bras suivent.","Arrêt net à hauteur de poitrine."],"En faire un squat avec les bras.","Souffle sec à chaque extension."],sled:["run",["Bras tendus sur les montants.","Buste penché, petits pas puissants.","Poussez jusqu’au bout de la piste."],"Se redresser et perdre l’appui.","Soufflez à chaque pas."],sprint:["run",["Buste légèrement vers l’avant.","Appuis brefs sous le bassin.","Redescente en marchant."],"Partir à fond sur la première.","Récupérez complètement."],tempo:["run",["Allure où l’on dit trois mots.","Cadence régulière.","Épaules relâchées."],"Accélérer en fin de bloc.","Deux temps d’inspiration, deux d’expiration."]};for(let n of ei)[n.move,n.cues,n.error,n.breath]=Yv[n.id]});function Ni(n,e,t=ne()){let i=N(n.plans,e.planId);if(i.kind==="abo"){if(!i.perWeek)return{plan:i,ms:e,unlimited:!0,left:1/0,label:"Illimité"};let r=Math.max(0,i.perWeek-nd(n,e,t));return{plan:i,ms:e,left:r,total:i.perWeek,weekly:!0,label:`${r} sur ${i.perWeek} cette semaine`}}let s=Math.max(0,i.credits-Zv(n,e));return{plan:i,ms:e,left:s,total:i.credits,label:`${s} séance${s>1?"s":""} sur ${i.credits}`}}function ni(n,e,t=ne()){let i=n.memberships.filter(r=>r.memberId===e),s=i.filter(r=>N(n.plans,r.planId).kind==="abo").sort((r,a)=>a.start.localeCompare(r.start))[0];return i.filter(r=>r.start<=t&&(r.end>=t||r===s&&zt(r.end,t)<=31))}function qs(n,e,t){let i=ni(n,e,t).map(s=>Ni(n,s,t)).filter(s=>s.left>0);return i.sort((s,r)=>(r.plan.kind==="abo")-(s.plan.kind==="abo")||s.ms.end.localeCompare(r.ms.end)),i[0]||null}function pi(n,e,t=ne()){let i=ni(n,e,t).map(s=>Ni(n,s,t));return i.sort((s,r)=>(r.plan.kind==="abo")-(s.plan.kind==="abo")||(r.left>0)-(s.left>0)||s.ms.end.localeCompare(r.ms.end)),i[0]||null}function Pa(n,e,t){let i=kn(t),s=Ra(t);return n.bookings.find(r=>{if(r.memberId!==e||!nl.has(r.status)||r.sessionId===t.id)return!1;let a=N(n.sessions,r.sessionId);return a&&kn(a)<s&&Ra(a)>i})}function Xs(n,e,t,i=new Date){if(kt(t,i))return{ok:!1,reason:"La séance a déjà commencé."};if(Ia(n,t.id).some(r=>r.memberId===e))return{ok:!1,reason:"Déjà inscrit à cette séance."};if(Pa(n,e,t))return{ok:!1,reason:"Une autre séance est déjà réservée à cette heure."};let s=qs(n,e,t.date);return s?{ok:!0,wait:on(n,t)===0,pay:s}:{ok:!1,reason:ni(n,e,t.date).length?"Plus de séance disponible sur la formule à cette date.":"Aucune formule active à cette date."}}function yi(n,e,t,i=new Date){let s=N(n.sessions,t),r=Xs(n,e,s,i);if(!r.ok)return r;let a={id:Ce(n,"b"),sessionId:t,memberId:e,at:ne(),order:n.seq,status:r.wait?"wait":"booked",membershipId:r.wait?null:r.pay.ms.id};return n.bookings.push(a),{ok:!0,wait:r.wait,booking:a}}function sd(n,e,t=new Date){let i=N(n.sessions,e),s=[];if(!i||kt(i,t))return s;for(let r of mn(n,e)){if(on(n,i)===0)break;let a=qs(n,r.memberId,i.date);!a||Pa(n,r.memberId,i)||(r.status="booked",r.membershipId=a.ms.id,s.push(r),n.messages.push({id:Ce(n,"x"),memberId:r.memberId,from:"studio",topic:"Planning",at:en(),read:!1,text:`Une place s’est libérée : votre séance du ${i.date.split("-").reverse().join("/")} à ${i.time.replace(":"," h ")} est confirmée.`}))}return s}function il(n,e,{force:t=!1,now:i=new Date}={}){let s=N(n.bookings,e),r=N(n.sessions,s.sessionId),a=!t&&s.status==="booked"&&id(n,r,i);s.status=a?"late":"cancelled",a||(s.membershipId=null);let o=sd(n,r.id,i);return{late:a,promoted:o}}function sl(n,e){if(!e.date||!e.time)return"Indiquez la date et l’heure.";if(!Number.isInteger(e.capacity)||e.capacity<1||e.capacity>12)return"La capacité doit être comprise entre 1 et 12 personnes.";if(!(e.dur>=30&&e.dur<=120))return"La durée doit être comprise entre 30 et 120 minutes.";if(It(e.time)<It(ed)||It(e.time)+e.dur>It(td))return"Le studio est ouvert de 7 h à 21 h.";let t=n.sessions.filter(a=>a.id!==e.id&&Jv(a,e)),i=t.find(a=>a.coachId===e.coachId);if(i)return`${N(n.coaches,e.coachId).first} anime déjà une séance à ${i.time.replace(":"," h ")}.`;let s=t.find(a=>a.roomId===e.roomId);if(s)return`${N(n.rooms,e.roomId).name} est occupé à ${s.time.replace(":"," h ")}.`;let r=e.id?an(n,e.id).length:0;if(r>e.capacity)return`${r} personnes sont déjà inscrites : la capacité ne peut pas descendre en dessous.`;if(e.id){let a=an(n,e.id).find(o=>Pa(n,o.memberId,e));if(a)return`${Pe(N(n.members,a.memberId))} a déjà une autre séance à cette heure.`}return null}function La(n,{memberId:e,label:t,amount:i,issued:s=ne(),due:r=re(s,7)}){let a=s.slice(0,4),o=n.invoiceSeq[a]=(n.invoiceSeq[a]||0)+1,l={id:Ce(n,"f"),number:`F-${a}-${String(o).padStart(4,"0")}`,memberId:e,label:t,amount:i,issued:s,due:r,paidAt:null,method:null,reminders:[]};return n.invoices.push(l),l}function rl(n,e){return n.kind==="abo"?re(Rt(e,1),-1):re(e,n.validity)}function Da(n,e,t,i=ne()){let s=N(n.plans,t),r={id:Ce(n,"ms"),memberId:e,planId:t,start:i,end:rl(s,i),usedBefore:0};n.memberships.push(r);let a=s.price>0?La(n,{memberId:e,label:s.name,amount:s.price}):null;return a&&(r.invoiceId=a.id),{ms:r,inv:a}}function Cr(n,e,t,i=ne()){let s=N(n.invoices,e);return!s||s.paidAt?null:(s.paidAt=i,s.method=t,s)}function Kv(n,e){if(n.deload&&e===4)return .85;let t=n.deload&&e>4?e-2:e-1;return 1+n.progression/100*t}function pf(n,e=1){let t=Object.fromEntries(Object.keys(Qn).map(i=>[i,0]));for(let i of n.days)for(let s of i.items){let r=St(s.exId),a=ii(n,s,e);r.primary.forEach(o=>t[o]+=a),r.secondary.forEach(o=>t[o]+=a*.5)}return t}function Bn(n,e){var s;let t={},i=n.logs.filter(r=>r.memberId===e).sort((r,a)=>r.date.localeCompare(a.date));for(let r of i)for(let a of r.items){if(!a.load)continue;let o=t[s=a.exId]||(t[s]={exId:a.exId,best:0,bestReps:0,bestDate:"",points:[]}),l=Xn(a.load,a.reps);o.points.push({date:r.date,load:a.load,reps:a.reps,est:l}),(l>Xn(o.best,o.bestReps)||!o.best)&&(o.best=a.load,o.bestReps=a.reps,o.bestDate=r.date)}return Object.values(t).sort((r,a)=>Xn(a.best,a.bestReps)-Xn(r.best,r.bestReps))}function $r(n,e,t,i={}){let s=N(n.members,e),{topic:r,text:a}=ad(n,t,{prenom:s==null?void 0:s.first,...i});n.messages.push({id:Ce(n,"x"),memberId:e,from:"studio",topic:r,text:a,at:en(),read:!1})}var jv,Ar,ed,td,df,nl,Ce,N,Pe,hf,kn,Ra,es,kt,Ia,an,mn,on,Bt,Zv,nd,Ys,id,Jv,en,_s,qt,Er,dt,al,ol,Mi,ii,rd,ff,ys,Si,Xn,ll,ad,si,mf,xt=Oe(()=>{ct();ti();jv=12,Ar=20,ed="07:00",td="21:00",df=new Set(["booked","present","absent","late"]),nl=new Set(["booked","present","absent"]),Ce=(n,e)=>`${e}${n.seq=(n.seq||0)+1}`,N=(n,e)=>n.find(t=>t.id===e),Pe=n=>n?`${n.first} ${n.last}`:"Membre supprimé",hf=n=>n?`${n.first[0]}${n.last[0]}`:"?",kn=n=>fn(n.date,n.time),Ra=n=>new Date(kn(n).getTime()+n.dur*6e4),es=(n,e=new Date)=>Ra(n)<=e,kt=(n,e=new Date)=>kn(n)<=e,Ia=(n,e)=>n.bookings.filter(t=>t.sessionId===e&&t.status!=="cancelled"&&t.status!=="late"),an=(n,e)=>n.bookings.filter(t=>t.sessionId===e&&nl.has(t.status)),mn=(n,e)=>n.bookings.filter(t=>t.sessionId===e&&t.status==="wait").sort((t,i)=>t.order-i.order),on=(n,e)=>Math.max(0,e.capacity-an(n,e.id).length),Bt=n=>[...n].sort((e,t)=>(e.date+e.time).localeCompare(t.date+t.time)||e.id.localeCompare(t.id)),Zv=(n,e)=>e.usedBefore+n.bookings.filter(t=>t.membershipId===e.id&&df.has(t.status)).length,nd=(n,e,t)=>{let i=bt(t);return n.bookings.filter(s=>{if(s.membershipId!==e.id||!df.has(s.status))return!1;let r=N(n.sessions,s.sessionId);return r&&bt(r.date)===i}).length};Ys=n=>{var e;return((e=n.settings)==null?void 0:e.cancelHours)??jv},id=(n,e,t=new Date)=>kn(e)-t<Ys(n)*36e5;Jv=(n,e)=>n.date===e.date&&It(n.time)<It(e.time)+e.dur&&It(e.time)<It(n.time)+n.dur;en=()=>{let n=new Date;return`${ne()} ${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`},_s=n=>{let e=Math.round(n*100/(100+Ar));return{ht:e,tva:n-e,ttc:n}},qt=(n,e=ne())=>n.paidAt?"paid":n.due<e?"late":"open",Er={paid:"Réglée",late:"En retard",open:"À régler"},dt=(n,e)=>n.reduce((t,i)=>t+e(i),0);al=n=>Math.max(0,zt(n.due,ne()));ol=n=>Math.round(n*2)/2,Mi=(n,e,t)=>ol(e.load*Kv(n,t)),ii=(n,e,t)=>n.deload&&t===4?Math.max(1,e.sets-1):e.sets;rd=(n,e)=>dt(n.days,t=>dt(t.items,i=>ii(n,i,e)*i.reps*Mi(n,i,e))),ff=(n,e)=>dt(n.days,t=>dt(t.items,i=>ii(n,i,e))),ys=n=>Math.round(dt(n.items,e=>e.sets*(40+e.rest))/60),Si=(n,e=ne())=>Math.min(n.weeks,Math.max(1,Math.floor(zt(bt(n.start),e)/7)+1)),Xn=(n,e)=>ol(n*(1+e/30));ll=(n,e,t)=>n.messages.filter(i=>!i.read&&(e==="member"?i.from!=="member"&&i.memberId===t:i.from==="member")).length,ad=(n,e,t)=>{let i=N(n.templates,e);return{topic:i.topic,text:i.body.replace(/\{(\w+)\}/g,(s,r)=>t[r]??s)}};si=(n,e,t,i)=>n.journal.push({at:en(),kind:e,text:t,memberId:i}),mf=(n,e=ne())=>Math.floor((fn(e)-fn(n))/315576e5)});var gf,ld,Na,vf,cl,ul,bf,xf,_f,dl=Oe(()=>{gf=[{id:"c1",first:"Inès",last:"Marchal",field:"Force et haltérophilie",move:"lift",phone:"01 99 00 21 01",email:"ines@kadran.example",since:"2023-09-04",rate:3800,base:9e4,diploma:"BPJEPS haltérophilie et musculation",bio:"Vous apprend à soulever lourd sans abîmer le dos : technique d’abord, charge ensuite.",avail:[[1,"07:00","21:00"],[2,"07:00","13:00"],[3,"11:00","21:00"],[5,"07:00","13:00"],[6,"09:00","13:00"],[7,"10:00","13:00"]],leaves:[[40,47,"Congés"]]},{id:"c2",first:"Yanis",last:"Belkacem",field:"Explosivité et pliométrie",move:"jump",phone:"01 99 00 21 02",email:"yanis@kadran.example",since:"2023-11-13",rate:3600,base:8e4,diploma:"Licence STAPS, préparation physique",bio:"Sauts, lancers, réceptions. Pour les sports collectifs comme pour retrouver du ressort.",avail:[[1,"11:00","14:00"],[2,"17:00","21:00"],[3,"07:00","10:00"],[4,"11:00","21:00"],[5,"17:00","20:00"],[6,"10:00","13:00"]],leaves:[[12,13,"Formation premiers secours"]]},{id:"c3",first:"Marion",last:"Tessier",field:"Course et endurance",move:"run",phone:"01 99 00 21 03",email:"marion@kadran.example",since:"2024-02-05",rate:3600,base:7e4,diploma:"BPJEPS activités de la forme, entraîneur running",bio:"Du premier footing au semi-marathon : foulée, allures et renforcement du coureur.",avail:[[1,"07:00","10:00"],[2,"18:00","21:00"],[3,"17:00","20:00"],[4,"07:00","10:00"],[5,"11:00","14:00"],[6,"09:00","11:00"]],leaves:[[58,62,"Semaine de stage trail"]]},{id:"c4",first:"Hugo",last:"Lanvin",field:"Mobilité et reprise",move:"squat",phone:"01 99 00 21 04",email:"hugo@kadran.example",since:"2024-04-02",rate:3600,base:7e4,diploma:"Master activité physique adaptée",bio:"Reprise après une longue pause ou une blessure, en lien avec votre kinésithérapeute.",avail:[[1,"17:00","21:00"],[2,"11:00","14:00"],[3,"19:00","21:00"],[4,"17:00","21:00"],[5,"17:00","21:00"],[7,"10:00","12:00"]],leaves:[]}],ld=[{id:"r1",name:"Le plateau"},{id:"r2",name:"La salle noire"},{id:"r3",name:"La piste"}],Na=[{id:"force",name:"Force",level:"Tous niveaux",dur:60,capacity:6,move:"lift",roomId:"r1",bring:"Chaussures plates, une bouteille d’eau.",text:"Soulevé de terre, squat, développés. Six personnes au plus, chaque barre est corrigée."},{id:"puissance",name:"Puissance",level:"Intermédiaire",dur:45,capacity:8,move:"jump",roomId:"r2",bring:"Chaussures stables, échauffement compris dans la séance.",text:"Sauts, lancers et sprints courts. On travaille la vitesse autant que la force."},{id:"course",name:"Course",level:"Tous niveaux",dur:50,capacity:8,move:"run",roomId:"r3",bring:"Chaussures de course, une couche en plus quand il fait froid.",text:"Fractionné, côtes et technique de foulée, à votre allure dans le groupe."},{id:"mobilite",name:"Mobilité",level:"Débutant bienvenu",dur:45,capacity:8,move:"squat",roomId:"r2",bring:"Tenue souple. Les tapis sont sur place.",text:"Hanches, épaules, chevilles. La séance qui rend les trois autres possibles."}],vf=[{id:"essai",name:"Séance d’essai",kind:"carnet",credits:1,price:0,validity:45,note:"Offerte, une fois par personne."},{id:"c10",name:"Carnet 10 séances",kind:"carnet",credits:10,price:22e3,validity:180,note:"Valable six mois, sur tous les cours."},{id:"c20",name:"Carnet 20 séances",kind:"carnet",credits:20,price:39e3,validity:365,note:"Valable un an, sur tous les cours."},{id:"a2",name:"Abonnement 2 par semaine",kind:"abo",perWeek:2,price:13900,note:"Programme personnel inclus. Sans engagement."},{id:"ax",name:"Abonnement illimité",kind:"abo",perWeek:0,price:18900,note:"Tous les cours et le programme personnel. Sans engagement."}],cl=[[1,"07:00","course","c3"],[1,"12:15","puissance","c2"],[1,"18:00","force","c1"],[1,"18:30","mobilite","c4"],[1,"19:15","force","c1"],[2,"07:00","force","c1"],[2,"12:15","mobilite","c4"],[2,"18:30","puissance","c2"],[2,"19:30","course","c3"],[3,"07:00","puissance","c2"],[3,"12:15","force","c1"],[3,"18:00","course","c3"],[3,"18:30","force","c1"],[3,"19:45","mobilite","c4"],[4,"07:00","course","c3"],[4,"12:15","puissance","c2"],[4,"18:30","force","c4"],[4,"19:30","puissance","c2"],[5,"07:00","force","c1"],[5,"12:15","course","c3"],[5,"17:30","puissance","c2"],[5,"18:45","mobilite","c4"],[6,"09:00","course","c3"],[6,"10:00","force","c1"],[6,"11:15","puissance","c2"],[7,"10:00","mobilite","c4"],[7,"11:00","force","c1"]],ul=["12-25","01-01","05-01"],bf=[["Barres olympiques 20 kg","Le plateau",6,"ok",34,146,"Manchons graissés."],["Barres techniques 10 kg","Le plateau",3,"ok",34,146,""],["Disques caoutchouc (paires)","Le plateau",24,"ok",60,120,"Une paire de 5 kg à remplacer au printemps."],["Cages à squat","Le plateau",3,"watch",92,-2,"Cage 2 : goupille de sécurité dure à enclencher."],["Bancs réglables","Le plateau",4,"ok",50,130,""],["Kettlebells 8 à 32 kg","La salle noire",22,"ok",75,105,""],["Box de saut 40, 50, 60 cm","La salle noire",6,"ok",20,160,"Arêtes protégées."],["Traîneau et harnais","La salle noire",2,"watch",110,10,"Patins usés sur le traîneau 1."],["Ballons lestés","La salle noire",10,"ok",45,135,""],["Rameurs","La piste",3,"out",8,6,"Rameur 3 : sangle rompue, pièce commandée."],["Vélos à air","La piste",4,"ok",28,62,""],["Tapis de course sans moteur","La piste",2,"ok",41,49,""],["Barres de traction","Le plateau",4,"ok",62,118,"Visserie resserrée."],["Anneaux et sangles","Le plateau",5,"ok",62,118,""],["Tapis de mobilité","La salle noire",16,"watch",14,40,"Quatre tapis décollés à remplacer."],["Élastiques","La salle noire",30,"ok",14,76,""],["Défibrillateur","Accueil",1,"ok",120,62,"Électrodes valables jusqu’à l’été."],["Trousse de secours","Accueil",2,"ok",25,65,""]],xf=[{id:"welcome",name:"Essai confirmé",topic:"Séance d’essai",body:"Bonjour {prenom}, votre séance d’essai est confirmée : {seance}. {coach} vous retrouve dix minutes avant."},{id:"plan",name:"Formule ouverte",topic:"Abonnement",body:"Votre formule « {formule} » est ouverte. La facture {facture} ({montant}) vous attend dans votre espace."},{id:"remind",name:"Relance de facture",topic:"Facturation",body:"Petit rappel : la facture {facture} ({montant}) est en attente. Vous pouvez la régler depuis votre espace, ou nous en parler au studio."},{id:"absent",name:"Membre qu’on ne voit plus",topic:"On prend des nouvelles",body:"Bonjour {prenom}, on ne vous a pas vu depuis un moment. Tout va bien ? Dites-moi ce qui coince, on adapte."},{id:"low",name:"Carnet bientôt fini",topic:"Abonnement",body:"Bonjour {prenom}, il vous reste {reste} sur votre carnet. Je vous en prépare un nouveau quand vous voulez."},{id:"cancel",name:"Cours annulé",topic:"Planning",body:"Le cours {seance} est annulé. Votre séance vous est rendue."}],_f={cancelHours:12,inactiveDays:21,lowCredits:3,graceDays:0,monthlyGoal:12e5,phone:"01 99 00 21 00",email:"bonjour@kadran.example",address:"12, rue des Fondeurs, 75010 Paris"}});var hl,yf,cd,Mf=Oe(()=>{hl=[["Léa","Fontaine","a2","Soulever 80 kg avant l’été","c1",14,1993,"Architecte","Aime comprendre le pourquoi. Filmer une série de côté l’aide plus qu’une longue explication.",["Lombaires","Raideur en bas du dos après le soulevé","Échauffement de hanches obligatoire, pas de maximum les jours de raideur."],"La barre monte plus droite et le dos reste plat jusqu’à 67,5 kg. Le mois prochain, on travaille le départ avec une pause sous le genou."],["Karim","Aubert","ax","Courir 10 km en moins de 45 minutes","c3",29,1986,"Ingénieur réseau","Pilier du mardi soir. A tendance à partir trop vite sur les fractionnés.",["Mollet droit","Ancienne élongation (printemps dernier)","Montée progressive sur les côtes, mollets excentriques deux fois par semaine."],"Les 400 m sont réguliers à la seconde près. Il reste à tenir l’allure sur les deux dernières répétitions."],["Sophie","Renard","c10","Se remettre au sport après deux ans","c4",9,1979,"Comptable","Revient après un long arrêt. Encourager la régularité plutôt que la charge.",["Genou gauche","Gêne en descente d’escalier","Squat à amplitude confortable, fentes arrière plutôt qu’avant."],"Huit séances en cinq semaines, c’est le meilleur rythme depuis son arrivée. On peut ajouter un peu de gainage."],["Mathieu","Guérin","ax","Gagner en détente pour le volley","c2",19,1997,"Kinésithérapeute","Très à l’écoute, connaît son corps. Saison de volley le samedi : alléger le vendredi.",null,"Détente à 52 cm, trois de plus qu’en septembre. Les réceptions sont enfin silencieuses."],["Camille","Perrin","a2","Un dos plus solide au bureau","c4",.6,1991,"Juriste","Première inscription en salle. Montrer avant d’expliquer, peu de consignes à la fois.",["Nuque","Tensions en fin de journée devant écran","Pas de charge au-dessus de la tête le premier mois."],"Trois premières séances très appliquées. Le rowing est compris, le gainage tient déjà trente secondes."],["Thomas","Delorme","c20","Prendre du muscle proprement","c1",22,1989,"Chef de cuisine","Horaires décalés, vient surtout à 7 h. Dort peu : surveiller la récupération.",null,"Développé couché à 72,5 kg sur six répétitions. Le sommeil reste le frein principal."],["Nadia","Cherif","a2","Courir 10 km sans s’arrêter","c3",7,1984,"Professeure des écoles","Parle beaucoup en courant : bon signe d’allure facile, l’encourager.",null,"7,5 km sans marcher dimanche dernier. La respiration s’est nettement calmée."],["Julien","Mercier","c10","Perdre 6 kg et garder la force","c1",11,1982,"Commercial","Déplacements fréquents. Lui laisser une séance d’hôtel sans matériel.",["Épaule droite","Conflit sous-acromial ancien","Développé haltères en prise neutre, pas de dips."],"Moins quatre kilos depuis septembre et la force tient. Deux séances sautées pour un salon."],["Élise","Caron","ax","Trail de 25 km au printemps","c3",16,1990,"Vétérinaire","Descentes à travailler. Très dure avec elle-même : rappeler les progrès chiffrés.",["Cheville gauche","Entorses répétées","Proprioception en début de séance, chaussure montante sur terrain gras."],"Deux sorties longues de 18 km sans douleur à la cheville. On ajoute des côtes en janvier."],["Antoine","Vasseur","c10","Reprise après une entorse","c4",5,1995,"Développeur","En lien avec sa kinésithérapeute. Envoyer le programme avant chaque nouveau cycle.",["Cheville droite","Entorse grave à l’automne","Pas de saut ni de course en côte avant accord de la kinésithérapeute."],"La mobilité de cheville est presque symétrique. Les petits sauts pourront reprendre après avis du cabinet."],["Manon","Lefèvre","a2","Première traction stricte","c1",13,1998,"Étudiante en pharmacie","Examens en janvier : accepter une séance plus courte.",null,"Descente de traction tenue huit secondes. La première complète n’est plus loin."],["Romain","Garnier","c20","Vitesse sur 100 m","c2",17,2e3,"Alternant en logistique","Sprinteur en club. Ne pas empiler avec ses séances de piste du jeudi.",["Ischios gauches","Claquage il y a un an","Nordic chaque semaine, échauffement de vingt minutes avant tout sprint."],"Temps de contact au sol en baisse sur les bondissements. Aucun signe aux ischios."],["Chloé","Marin","c10","Tonicité et posture","c4",8,1987,"Sage-femme","Gardes de douze heures : proposer la mobilité les lendemains.",null,"La planche passe à une minute. Le tirage vertical est propre à 30 kg."],["Nicolas","Brunet","a2","Squat à une fois et demie son poids","c1",24,1985,"Menuisier","Poignets sensibles après ses journées d’atelier.",["Poignets","Douleur en extension chargée","Barre en position basse au squat, sangles au tirage."],"Squat à 110 kg pour trois répétitions, à 7,5 kg de l’objectif. Profondeur constante."],["Sarah","Benoît","c10","Se sentir en forme","c2",4,1996,"Graphiste","Vient pour l’ambiance autant que pour le sport. La mettre en binôme.",null,"Elle revient le samedi et s’est fait deux partenaires. L’endurance suit."],["Paul","Rivière","ax","Tenir toute la saison de rugby","c2",21,1992,"Conducteur de travaux","Match le dimanche. Rien de lourd le samedi.",["Épaule gauche","Luxation il y a deux ans","Rotateurs en échauffement, développé militaire modéré."],"Aucun arrêt depuis septembre. La puissance au traîneau progresse."],["Bastien","Colin","ax","Préparer un triathlon","c3",12,1988,"Cadre hospitalier","Très chargé : trois sports à caser. Tenir à jour son calendrier de compétitions.",null,"Volume tenu malgré les gardes. La course après vélo reste lourde les dix premières minutes."],["Océane","Faure","a2","Des jambes plus fortes pour le ski","c1",6,1999,"Hôtesse de l’air","Planning irrégulier : réservation au dernier moment, garder une place à 7 h.",null,"Fentes et squat réguliers avant les vacances. Bonnes pistes."],["Hakim","Belaïd","c20","Reprendre le football sans blessure","c2",10,1983,"Chauffeur-livreur","Se crispe quand il fatigue. Répéter la consigne des épaules.",["Adducteurs","Pubalgie résolue","Gainage latéral à chaque séance, pas de changements d’appui brusques à froid."],"Deux matchs complets sans gêne. Le Copenhagen passe à vingt secondes par côté."],["Justine","Arnaud","c10","Trente minutes de course sans pause","c3",3,2001,"Étudiante en droit","Commence à peine à courir. Alterner marche et course sans le présenter comme un échec.",null,"Vingt-deux minutes d’affilée. L’objectif tombera probablement avant février."],["Olivier","Sauvage","a2","Ne plus avoir mal au dos en télétravail","c4",15,1975,"Consultant","Préfère 12 h 15. A besoin de routines courtes à faire chez lui.",["Lombaires","Lombalgie chronique","Charnière de hanche sans charge lourde, stop si douleur irradiante."],"Plus d’arrêt de travail depuis six mois. La routine du matin est tenue quatre jours sur sept."],["Mélanie","Perrot","ax","Force et confiance","c1",18,1994,"Infirmière","Sous-estime toujours ce qu’elle peut soulever. Charger avec elle.",null,"Hip thrust à 100 kg. Elle l’a proposé elle-même."],["Quentin","Lacroix","c10","Toucher le cercle au basket","c2",2,2002,"Apprenti électricien","Impatient sur les charges, freiner.",["Genoux","Douleur sous la rotule à l’effort","Volume de sauts limité à quarante par séance."],"Technique de réception en progrès. La douleur au genou a disparu depuis qu’on a baissé le volume."],["Aurélie","Vidal","a2","Rester mobile après 40 ans","c4",26,1980,"Libraire","Ancienne danseuse, grande amplitude : renforcer plutôt qu’étirer.",["Hanche droite","Hypermobilité","Pas d’amplitude maximale sous charge."],"Force de fin de course nettement meilleure. Elle garde sa souplesse sans la douleur."],["Samir","Kaci","ax","Soulevé de terre à 150 kg","c1",23,1990,"Agent de sécurité","Travaille de nuit. Pas de maximum après une nuit complète.",null,"142,5 kg en simple, propre. Encore un bloc de six semaines avant de tenter 150."],["Pauline","Meyer","c20","Semi-marathon sous 2 heures","c3",13,1992,"Responsable des achats","Court avec une montre, l’aider à courir aux sensations une fois par semaine.",null,"10 km en 54 minutes. L’allure du semi est à portée si les sorties longues tiennent."],["Gaël","Le Goff","a2","Retrouver du souffle","c2",5,1977,"Professeur de musique","Ancien fumeur, arrêté en août. Saluer chaque palier.",["Cardio","Essoufflement, avis médical favorable","Fréquence cardiaque surveillée sur les intervalles."],"Récupère deux fois plus vite entre les séries. Cinq mois sans tabac."],["Anaïs","Rolland","c10","Se tenir plus droite","c4",7,1997,"Orthophoniste","Très douce, ose peu demander. Venir la voir entre les ateliers.",null,"Tirage et face pull réguliers, les épaules s’ouvrent. Photo de posture à refaire en février."],["Cédric","Boyer","c20","Reprise après une opération du genou","c4",8,1981,"Gérant de boulangerie","Opéré en mars. Compte rendu chirurgical au dossier.",["Genou droit","Ligament croisé reconstruit","Pas de saut unipodal avant neuf mois, ischios avant quadriceps."],"Flexion complète retrouvée. Force de la jambe opérée à 85 % de l’autre."],["Lucie","Barbier","ax","Crossfit et technique","c2",16,1995,"Chargée de communication","Vient d’une box où la technique passait après le chrono.",null,"Épaulé beaucoup plus propre. Elle accepte de baisser la charge sans discuter."],["Inaya","Morel","a2","Renforcement pour l’escalade","c1",11,1998,"Doctorante","Grimpe deux fois par semaine. Peu de tirage les veilles de falaise.",["Doigts","Poulie de l’annulaire fragile","Pas de prise en pince ni de suspension lestée."],"Rotateurs et poussée renforcés, plus de douleur à l’épaule en bloc."],["David","Lemoine","c10","Retrouver la mobilité d’épaule","c4",4,1973,"Agent immobilier","Ne lève pas le bras à la verticale. Avancer au centimètre.",["Épaule droite","Capsulite en fin d’évolution","Travail sous l’horizontale, aucune douleur acceptée."],"Vingt degrés gagnés en flexion. Il attrape de nouveau l’étagère du haut."],["Claire","Dumont","c20","Marathon à l’automne","c3",20,1987,"Orthodontiste","Déjà deux marathons. Veut un plan écrit à la semaine.",["Tendon d’Achille","Sensibilité gauche","Mollets excentriques, pas deux séances de côtes à la suite."],"Saison bouclée sans blessure. Reprise du plan spécifique en mars."],["Mehdi","Haddad","a2","Boxe : puissance et cardio","c2",9,1996,"Barman","Vient à 12 h 15 après la fermeture de la veille.",null,"Les enchaînements de traîneau tiennent cinq tours. Le souffle suit enfin les frappes."],["Laura","Picard","c10","Retour après une grossesse","c4",6,1989,"Attachée de presse","Accouchement en avril, rééducation périnéale terminée. Vient parfois avec très peu de sommeil.",["Sangle abdominale","Diastasis en résorption","Pas de relevé de buste, gainage progressif, expiration à l’effort."],"Le diastasis est passé sous deux doigts. On introduit la charnière chargée."],["Florian","Roche","a2","Développé couché à 100 kg","c1",28,1984,"Pompier","Gardes de 24 heures, réserve en début de semaine.",null,"92,5 kg pour deux répétitions. On garde le cap sans forcer les épaules."]],yf=[["Marine","Josse","a2",27,2,"Déménagement à Lyon","c3"],["Vincent","Aubry","ax",25,4,"Blessure au travail, en arrêt","c1"],["Elsa","Nguyen","c10",18,1.4,"Horaires incompatibles depuis son nouveau poste","c4"],["Yann","Cordier","a2",29,9,"Budget","c2"],["Fanny","Leblanc","ax",22,7,"Congé maternité, pense revenir","c4"],["Arthur","Besson","c20",24,3,"Rejoint un club d’athlétisme","c3"],["Solène","Huet","a2",15,5,"Ne s’est plus manifestée","c2"],["Kevin","Masson","c10",20,11,"Déménagement","c1"],["Amélie","Roy","a2",28,13,"Objectif atteint, court désormais seule","c3"],["Loïc","Ferrand","ax",26,15,"Budget","c2"],["Myriam","Saïdi","c10",17,6,"Ne s’est plus manifestée","c4"],["Benjamin","Tanguy","a2",23,16,"Mutation à Nantes","c1"]],cd=[["Adrien","Lopez","ax","c1",20,"Avocat","Gagner en force","Vient à 7 h avant l’audience, aime les séances courtes et lourdes."],["Bérénice","Joly","a2","c4",15,"Kinésiologue","Stabilité de hanche","Pose beaucoup de questions anatomiques."],["Cyril","Maillard","a2","c2",11,"Cuisinier","Perdre du ventre","Préfère les ateliers en binôme."],["Delphine","Aubry","c10","c3",8,"Traductrice","Courir un 5 km","Court avec de la musique, baisser le volume pour les consignes."],["Émile","Bertin","c20","c1",13,"Lycéen en terminale","Apprendre les bases","Autorisation parentale au dossier."],["Flora","Devaux","ax","c2",17,"Danseuse","Puissance de saut","Très bonne coordination, charger progressivement."],["Grégoire","Pasquier","a2","c4",9,"Banquier","Posture et épaules","Arrive souvent cinq minutes en retard : commencer par la mobilité."],["Héloïse","Carlier","a2","c1",22,"Éditrice","Première traction","Note tout dans un carnet papier."],["Ismaël","Diallo","ax","c3",14,"Infirmier","Marathon sous 3 h 30","Horaires en trois-huit, plan flexible."],["Jade","Morin","c10","c4",4,"Stagiaire en communication","Reprendre confiance","Mal à l’aise devant le miroir : la placer côté piste."],["Kylian","Brun","c10","c2",7,"Étudiant en BTS","Vitesse au football","Saute les échauffements si on ne regarde pas."],["Lina","Charpentier","a2","c3",19,"Pharmacienne","Souffle en montagne","Randonne en août, préparer dès juin."],["Maxime","Dubois","c20","c1",12,"Serrurier","Force générale","Excellent soulevé de terre, à montrer aux débutants."],["Noémie","Guillot","ax","c4",25,"Psychomotricienne","Entretenir la mobilité","Membre depuis l’ouverture ou presque."],["Oscar","Lemaire","a2","c2",6,"Monteur vidéo","Cardio","Sédentaire, beaucoup de progrès en peu de temps."],["Priscillia","Hamel","c10","c1",10,"Esthéticienne","Dos et jambes","Préfère le samedi matin."],["Raphaëlle","Imbert","a2","c3",16,"Urbaniste","Trail de 15 km","Fait ses sorties longues en forêt, partage ses parcours."],["Sébastien","Klein","ax","c1",21,"Pompiste","Squat à 140 kg","Sérieux, un peu pressé sur la technique."],["Tiphaine","Laurent","c20","c4",9,"Fleuriste","Soulager les trapèzes","Porte des seaux toute la journée."],["Ulysse","Marchand","c10","c2",5,"Guide conférencier","Détente","Basketteur du dimanche."],["Valentine","Noël","a2","c1",18,"Contrôleuse de gestion","Développé couché à son poids","Demande ses chiffres chaque mois."],["Wassim","Ouali","ax","c2",13,"Chauffeur VTC","Perdre 10 kg","Moins six kilos depuis le printemps."],["Yasmine","Pons","a2","c4",7,"Architecte d’intérieur","Gainage","Voyage souvent, prévenir de la suspension d’août."],["Zoé","Quéré","c10","c3",3,"Étudiante en arts","Courir sans point de côté","Travailler la respiration avant l’allure."],["Alban","Rey","a2","c1",10,"Boulanger","Santé du dos","Ne vient que l’après-midi."],["Bertille","Simon","ax","c3",23,"Data analyst","Semi sous 1 h 50","Aime les séances sur piste par tous les temps."],["Corentin","Thibault","c20","c2",15,"Couvreur","Explosivité","Vertige : pas de box haute."],["Daphné","Vasquez","a2","c4",12,"Orthoptiste","Retrouver de l’amplitude","Raideur de cheville côté gauche."],["Elias","Weber","c10","c1",6,"Ingénieur du son","Prendre du poids","Mange trop peu les jours d’entraînement."],["Faustine","Arnoux","ax","c2",11,"Journaliste","Forme générale","Bouclages le jeudi."],["Gaspard","Bonnet","a2","c3",8,"Professeur d’histoire","Reprendre le vélo et la course","Disponible surtout pendant les vacances scolaires."],["Honorine","Clerc","c10","c4",14,"Retraitée","Équilibre","Doyenne du studio, ponctuelle."],["Ivan","Denis","ax","c1",19,"Vigile","Force et poids de corps","Tractions lestées."],["Juliette","Étienne","a2","c2",9,"Créatrice de bijoux","Cardio et bras","Vient avec sa sœur le mardi."],["Léonard","Fabre","c20","c3",17,"Libraire","10 km","Court tôt, avant l’ouverture de la boutique."],["Maëlys","Giraud","a2","c1",5,"Interne en médecine","Décompresser et se renforcer","Gardes imprévisibles, annulations fréquentes dans les délais."],["Nathan","Henry","ax","c2",8,"Développeur","Condition physique","A découvert le traîneau et ne veut plus rien d’autre."],["Ombeline","Jacob","c10","c4",10,"Professeure de yoga","Renforcer ce que le yoga laisse de côté","Très souple, peu de force de tirage."]]});function wf(n,e){let t=ne(),i=g=>n.members.find(y=>`${y.first} ${y.last}`===g),s=()=>n.members.filter(g=>!g.former),r=(g,y)=>`${re(t,-g)} ${y}`,a="m1",o="m2",l="m5",c=(g,y,I,M,P)=>({id:Ce(n,"i"),exId:g,sets:y,reps:I,load:M,rest:P}),u=(g,y,I,M,P,E=2.5)=>{let T=n.members.find(k=>k.id===g).coachId,F={id:Ce(n,"p"),memberId:g,coachId:T,name:y,start:re(bt(t),-I),weeks:M,progression:E,deload:M>4,days:P.map(([k,B,W])=>({id:Ce(n,"d"),name:k,dow:B,items:W.map(Z=>c(...Z))}))};return n.programs.push(F),F},h=u(a,"Force générale, bloc d’hiver",14,6,[["Séance A",1,[["squat",4,6,52.5,150],["bench",4,8,30,120],["row",4,8,32.5,90],["plank",3,45,0,45]]],["Séance B",3,[["deadlift",4,5,67.5,180],["ohp",3,8,22.5,120],["pulldown",3,10,35,75],["lunge",3,10,12,90]]],["Séance C",5,[["thrust",4,8,70,90],["front",3,6,37.5,120],["pushup",3,12,0,60],["kbswing",4,15,16,60]]]]),d=u(o,"Préparation 10 km en 45 minutes",21,8,[["Fractionné",2,[["sprint",10,12,0,75],["nordic",3,6,0,90],["calf",4,15,40,60]]],["Force du coureur",4,[["squat",4,5,85,150],["rdl",3,8,72.5,120],["bulgare",3,8,18,90],["plank",3,75,0,45]]],["Allure",6,[["tempo",3,10,0,90],["pallof",3,12,12.5,45]]]],2),m=u(l,"Premiers pas",14,4,[["Séance A",2,[["squat",3,8,20,90],["row",3,10,20,90],["plank",3,30,0,45]]],["Séance B",4,[["rdl",3,8,25,90],["pushup",3,8,0,60],["pallof",3,10,7.5,45],["facepull",3,15,10,60]]]],3),f=[["m4","Détente et réceptions",[["Détente",2,[["boxjump",5,5,0,90],["squat",4,5,80,150],["calf",4,12,40,60]]],["Chaîne arrière",4,[["kbswing",4,15,20,60],["rdl",3,8,60,120],["pallof",3,12,12.5,45]]]]],["m6","Hypertrophie, haut et bas",[["Haut",1,[["bench",4,8,70,120],["row",4,8,65,90],["curl",3,10,14,60]]],["Bas",4,[["squat",4,8,90,150],["thrust",4,10,100,90]]]]],["m9","Trail 25 km",[["Côtes",2,[["sprint",10,12,0,75],["bulgare",3,8,12,90],["nordic",3,6,0,90]]],["Endurance",4,[["tempo",3,10,0,90],["calf",4,15,30,60],["plank",3,60,0,45]]]]],["m11","Vers la première traction",[["Tirage",1,[["pullup",5,3,0,120],["pulldown",4,8,32.5,90],["curl",3,10,7.5,60]]],["Gainage",3,[["plank",4,45,0,45],["row",3,10,27.5,90]]]]],["m14","Squat à 1,5 fois le poids de corps",[["Lourd",2,[["squat",5,3,107.5,180],["rdl",3,6,90,120]]],["Volume",5,[["front",4,6,75,120],["lunge",3,10,22,90]]]]],["m22","Force et confiance",[["Séance A",1,[["thrust",4,8,100,120],["bench",4,6,40,120]]],["Séance B",4,[["deadlift",4,5,80,180],["ohp",3,8,27.5,90]]]]],["m25","Vers 150 kg",[["Lourd",1,[["deadlift",5,3,130,210],["row",4,8,75,90]]],["Technique",4,[["deadlift",6,2,105,90],["front",3,5,80,120]]]]],["m29","Genou, mois neuf",[["Séance A",2,[["squat",3,10,45,90],["nordic",3,5,0,90],["calf",4,15,30,60]]],["Séance B",5,[["thrust",4,10,60,90],["pallof",3,12,10,45]]]]],["m36","Développé couché à 100 kg",[["Couché lourd",1,[["bench",5,3,87.5,180],["dips",3,8,0,90]]],["Couché volume",4,[["bench",4,8,72.5,120],["facepull",3,15,20,60],["pullup",4,6,0,120]]]]]].map(([g,y,I])=>u(g,y,7*(1+Math.floor(e()*3)),6,I,3)),x=(g,y,I,M,P)=>n.cycles.push({id:Ce(n,"y"),memberId:g,name:y,start:re(bt(t),-7*I),weeks:M,focus:P});x(a,"Reprise et technique",60,10,"Apprendre les cinq mouvements de base"),x(a,"Base de force",48,12,"Volume modéré, amplitude complète"),x(a,"Hypertrophie",34,10,"Séries de huit à douze"),x(a,"Force, premier bloc",20,10,"Charges en hausse, dos plat"),x(a,"Force générale, bloc d’hiver",2,6,"Soulevé et squat lourds"),x(a,"Pic de printemps",-5,8,"Vers les 80 kg au soulevé"),x(o,"Base foncière",52,12,"Volume facile"),x(o,"Semi-marathon",38,14,"Allure spécifique"),x(o,"Récupération",22,4,"Vélo et mobilité"),x(o,"Force du coureur",17,12,"Jambes et gainage"),x(o,"Préparation 10 km",3,8,"Fractionné court et allure 4 min 30"),x(o,"Affûtage",-6,2,"Moins de volume, même vitesse"),x(l,"Premiers pas",2,4,"Gestes simples, sans charge lourde"),x(l,"Dos solide",-2,8,"Tirages et gainage");for(let g of f)n.cycles.push({id:Ce(n,"y"),memberId:g.memberId,name:g.name,start:g.start,weeks:g.weeks,focus:"Cycle en cours"});let p=(g,y,I,M)=>{let P=bt(t),E=0;for(let T=y;T>=0;T--){let F=M>=g.days.length?g.days.length:e()<M%1?Math.ceil(M):Math.floor(M);for(let k=0;k<F;k++){let B=g.days[E++%g.days.length],W=re(P,-7*T+(T?B.dow-1:k));if(W>=t)continue;let Z=I+(1-I)*(1-T/Math.max(1,y))-(T%9===4?.05:0)+(e()-.5)*(T>2?.025:0);n.logs.push({id:Ce(n,"l"),memberId:g.memberId,programId:g.id,dayId:B.id,date:W,week:0,items:B.items.map(q=>({exId:q.exId,sets:q.sets,reps:q.reps,load:q.load?ol(q.load*Z):0}))})}}};p(h,56,.6,1.7),p(d,80,.7,1.6),p(m,2,.85,2),f.forEach(g=>p(g,10,.88,1.6));for(let g of s()){let y=zt(g.since,t)/30,[I,M,P,E]=Qv[g.coachId],T=Math.max(1,Math.min(9,Math.floor(y/2)+1)),F=56+Math.floor(e()*32),k=Math.round(F*1.08),B=Math.round((e()-.5)*4);g.test={label:I,unit:M},g.measures=Array.from({length:T},(q,G)=>(F+=Math.round((e()-.62)*12)/10,k+=Math.round((e()-.66)*14)/10,{date:re(t,-(T-1-G)*61-6-Number(g.id.slice(1))%9),weight:Math.round(F*10)/10,waist:Math.round(k*10)/10,test:P+B*E/2+E*G+Math.round(e()*E/2)})).filter(q=>q.date>=re(g.since,-7)),g.measures.length||(g.measures=[{date:g.since,weight:F,waist:k,test:P+B}]);let W=g.measures[0].test,Z=g.measures.at(-1).test;g.goals=[{id:Ce(n,"g"),label:g.goal,unit:M,start:W,current:Z,target:Z+E*3,due:Rt(t,4),measured:I},{id:Ce(n,"g"),label:"Venir régulièrement",kind:"attendance",target:g.planId==="ax"?10:6,due:Rt(t,1)}]}let v=[{label:"Soulevé de terre à 80 kg",exId:"deadlift",unit:"kg",start:45,target:80,due:Rt(t,6)},{label:"Squat à 70 kg",exId:"squat",unit:"kg",start:35,target:70,due:Rt(t,4)},{label:"Deux séances par semaine",kind:"attendance",target:8,due:Rt(t,1)}];i("Léa Fontaine").goals=v.map(g=>({id:Ce(n,"g"),...g})),i("Karim Aubert").goals=[{id:Ce(n,"g"),label:"10 km en moins de 45 minutes",unit:"m",start:2250,current:2780,target:2900,due:Rt(t,3),measured:"Test de 12 minutes"},{id:Ce(n,"g"),label:"Squat à 100 kg",exId:"squat",unit:"kg",start:60,target:100,due:Rt(t,5)},{id:Ce(n,"g"),label:"Semi-marathon en 1 h 45",done:Rt(t,-4),unit:"",start:0,current:1,target:1,due:Rt(t,-4)},{id:Ce(n,"g"),label:"Trois séances par semaine",kind:"attendance",target:10,due:Rt(t,1)}],i("Camille Perrin").goals=[{id:Ce(n,"g"),label:"Huit séances le premier mois",kind:"attendance",target:8,due:re(t,12)},{id:Ce(n,"g"),label:"Gainage d’une minute",unit:"s",start:18,current:32,target:60,due:Rt(t,2),measured:"Gainage en planche"},{id:Ce(n,"g"),label:"Squat à 35 kg",exId:"squat",unit:"kg",start:20,target:35,due:Rt(t,3)}];let w=(g,y,I)=>{let M=Rt(t.slice(0,8)+"01",-y);n.reviews.push({id:Ce(n,"v"),memberId:g.id,coachId:g.coachId,month:M,date:re(M,2)>t?t:re(M,2),title:`Bilan de ${Kn(M)}`,text:I,next:eb[g.coachId]})};for(let g of s())Sf[g.id]?Sf[g.id].forEach((y,I)=>w(g,I+1,y)):g.id===l?n.reviews.push({id:Ce(n,"v"),memberId:g.id,coachId:g.coachId,month:t.slice(0,8)+"01",date:re(t,-16),title:"Bilan d’arrivée",text:"Pas d’antécédent sportif récent, tensions dans la nuque en fin de journée. On commence par trois mouvements simples, deux fois par semaine, et on fera le point à un mois.",next:["Venir deux fois par semaine pendant quatre semaines.","Écran à hauteur des yeux au bureau, une pause toutes les heures."]}):zt(g.since,t)>45&&Number(g.id.slice(1))<=36&&w(g,1,g.review);n.checkins=[[1,3,2,4,"Jambes encore lourdes du hip thrust."],[4,4,1,4,""],[8,2,3,2,"Semaine de rendu, peu dormi."],[11,4,2,3,""],[15,3,2,4,"Bas du dos un peu raide au réveil."],[22,5,1,5,"Très en forme."]].map(([g,y,I,M,P])=>({id:Ce(n,"k"),memberId:a,date:re(t,-g),sleep:y,sore:I,energy:M,note:P})),n.checkins.push({id:Ce(n,"k"),memberId:o,date:re(t,-2),sleep:4,sore:2,energy:4,note:"Mollet droit normal ce matin."},{id:Ce(n,"k"),memberId:l,date:re(t,-3),sleep:3,sore:4,energy:3,note:"Courbatures dans le dos après la première séance de rowing."});let $=(g,y,I)=>{let M=n.members.find(P=>P.id===g).coachId;for(let[P,E,T,F,k]of I)n.messages.push({id:Ce(n,"x"),memberId:g,topic:y,from:P,coachId:M,at:r(E,T),text:F,read:!0,...k||{}})},_={read:!1};$(a,"Soulevé de terre",[["coach",9,"09:12","Belle séance lundi. On garde la charge au squat et on soigne la descente, trois secondes."],["member",2,"20:41","Noté. Le bas du dos tire un peu au soulevé, je fais quoi ?"],["coach",1,"08:05","Baissez à 65 kg et filmez une série de côté, on regarde ensemble à la prochaine séance.",_]]),$(a,"Bilan du mois",[["coach",20,"17:30","Votre bilan est prêt. Lisez surtout la partie sur le départ de barre.",{file:{kind:"bilan",label:"Bilan du mois"}}],["member",20,"21:02","Lu. La pause sous le genou, à quelle charge ?"],["coach",19,"07:55","Soixante-dix pour cent, pas plus. L’objectif est de sentir la position, pas de forcer."]]),$(a,"Planning des fêtes",[["studio",6,"10:00","Le studio est fermé le 25 décembre et le 1er janvier. Tous les autres créneaux sont maintenus."],["member",5,"12:18","Est-ce que la séance du 31 a bien lieu ?"],["studio",5,"14:40","Oui, les cours du 31 sont maintenus, le dernier commence à 19 h 30."]]),$(o,"Objectif 10 km",[["coach",12,"18:10","Voici les allures pour les trois prochaines semaines.",{file:{kind:"programme",label:"Allures 10 km"}}],["member",11,"07:35","Merci. Les 400 en 1 min 36, ça me paraît rapide."],["coach",11,"09:02","Vous les avez tenus deux fois en 1 min 37. On essaie, et si la dernière dépasse 1 min 40 on ralentit."],["member",3,"20:15","Fait ce soir : 1 min 36 de moyenne, la dernière en 1 min 38."],["coach",3,"21:00","Parfait. Footing très facile jeudi."]]),$(o,"Mollet droit",[["member",26,"22:10","Petite pointe au mollet en descendant de la piste."],["coach",25,"08:20","Pas de côtes cette semaine. Excentriques tous les deux jours et dites-moi vendredi."],["member",21,"19:44","Plus rien, je confirme."]]),$(o,"Abonnement",[["studio",40,"09:00","Cela fait deux ans que vous êtes avec nous. Un t-shirt vous attend à l’accueil."]]),$(l,"Bienvenue",[["coach",17,"11:20","Bienvenue Camille. Voici votre programme de départ : trois gestes, pas plus.",{file:{kind:"programme",label:"Premiers pas"}}],["member",17,"12:45","Merci ! Faut-il des chaussures particulières ?"],["coach",17,"14:05","Des baskets à semelle plate suffisent. Arrivez dix minutes avant la première fois."],["member",3,"08:50","J’ai des courbatures dans tout le dos, c’est normal ?"],["coach",3,"09:30","Normal après un premier rowing, tant que ce n’est pas une douleur précise. Ça passe en deux jours."]]),$(l,"Questionnaire de santé",[["studio",2,"10:00","Il manque votre questionnaire de santé signé. Vous pouvez le remplir depuis votre espace, rubrique Profil.",_]]),[["Sophie Renard","Abonnement",[["member",0,"07:48","Bonjour, je n’ai plus beaucoup de séances sur mon carnet, je peux en reprendre un ?",_]]],["Mathieu Guérin","Volley du samedi",[["member",1,"22:30","Match gagné, mais jambes lourdes. On allège vendredi prochain ?",_]]],["Antoine Vasseur","Cheville",[["coach",14,"16:00","Pouvez-vous demander à votre kinésithérapeute son avis sur les sauts ?"],["member",8,"19:12","Rendez-vous le 8 janvier, je vous envoie le compte rendu après."]]],["Cédric Boyer","Genou, mois neuf",[["member",4,"06:40","Plus aucune gêne dans les escaliers. Je peux reprendre le vélo dehors ?"],["coach",4,"12:00","Oui, à plat pour commencer, trente minutes."]]],["Nadia Cherif","Sortie de dimanche",[["member",3,"11:58","7,5 km sans marcher !"],["coach",3,"13:10","Bravo. Gardez exactement cette allure dimanche prochain, sans rallonger."]]],["Paul Rivière","Épaule",[["coach",7,"18:00","On garde les rotateurs avant chaque match jusqu’à la trêve."]]],["Julien Mercier","Déplacement à Lyon",[["member",10,"08:15","Trois jours à Lyon, je n’ai qu’une chambre d’hôtel."],["coach",10,"09:40","Je vous envoie une séance sans matériel : vingt-cinq minutes, rien d’autre.",{file:{kind:"programme",label:"Séance d’hôtel"}}]]],["Claire Dumont","Marathon",[["member",15,"21:30","J’ai un dossard pour octobre. On commence quand ?"],["coach",14,"08:00","Plan spécifique en mars. D’ici là, de la force et deux sorties faciles."]]],["Laura Picard","Facturation",[["studio",16,"09:00","Petit rappel : votre dernière facture de carnet est en attente."],["member",15,"10:20","Désolée, je règle après les fêtes."]]],["Pauline Meyer","Montre et allures",[["member",6,"20:00","Ma montre affiche 6 min au kilomètre, c’est trop lent ?"],["coach",6,"20:45","Pour une sortie facile, c’est exactement ce qu’il faut."]]],["Gaël Le Goff","On prend des nouvelles",[["coach",9,"17:00","Bonjour Gaël, on ne vous a pas vu depuis un moment. Tout va bien ?"]]],["Inaya Morel","Doigts",[["member",12,"09:25","La poulie tire un peu après la falaise de dimanche."],["coach",12,"10:02","Aucun tirage cette semaine, on fait jambes et poussée."]]]].forEach(([g,y,I])=>$(i(g).id,y,I));let A=(g,y,I,M,P)=>n.tasks.push({id:Ce(n,"o"),title:g,coachId:y,memberId:M?i(M).id:null,due:re(t,I),done:P?re(t,Math.min(0,I)):null});A("Regarder la vidéo de soulevé de Léa et ajuster la charge","c1",1,"Léa Fontaine"),A("Faire signer le questionnaire de santé","c4",0,"Camille Perrin"),A("Préparer le bloc « Dos solide »","c4",9,"Camille Perrin"),A("Appeler au sujet de la facture de septembre","c4",-2,"Sophie Renard"),A("Écrire le plan marathon semaine par semaine","c3",45,"Claire Dumont"),A("Demander l’avis de la kinésithérapeute sur les sauts","c4",16,"Antoine Vasseur"),A("Commander la sangle du rameur 3","c2",-5,null,!0),A("Vérifier la goupille de la cage 2","c1",-1,null),A("Afficher le planning des fêtes à l’accueil","c2",-4,null,!0),A("Remplacer quatre tapis de mobilité","c4",12,null),A("Mesures de janvier : réserver un créneau par membre","c1",8,null),A("Proposer un horaire fixe à Gaël","c2",2,"Gaël Le Goff"),A("Bilans de décembre à rédiger","c3",10,null),bf.forEach(([g,y,I,M,P,E,T],F)=>n.equipment.push({id:`e${F+1}`,name:g,zone:y,qty:I,status:M,checked:re(t,-P),next:re(t,E),note:T,history:[{date:re(t,-P),text:T||"Contrôle de routine, rien à signaler."}]}));for(let g of n.members)g.id!==l&&(g.questionnaire=g.since);tb(n,e),n.invoices.sort((g,y)=>g.issued.localeCompare(y.issued)||g.id.localeCompare(y.id)),n.invoiceSeq={};for(let g of n.invoices){let y=g.issued.slice(0,4),I=n.invoiceSeq[y]=(n.invoiceSeq[y]||0)+1;g.number=`F-${y}-${String(I).padStart(4,"0")}`}}function tb(n){let e=ne(),t=Bt(n.sessions),i=l=>l.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),s=(l,c)=>t.find(u=>u.typeId===l&&u.date>c&&on(n,u)>0),r=(l,c,u,h,d,m,f,x={})=>{let p=x.session||s(h,re(e,f)),v={id:Ce(n,"q"),at:`${re(e,-m)} ${["08:14","19:52","12:30"][f%3]}`,first:l,last:c,email:`${i(l)}.${i(c)}@courriel.example`,phone:`01 99 00 7${f%10} ${20+f}`,goal:u,message:d,sessionId:(p==null?void 0:p.id)||null,status:"new",memberId:null};return Object.assign(v,x),delete v.session,n.requests.push(v),v};for(let[l,c,u,h]of[[2,"Camille Perrin","Me remettre au sport","Je travaille assise toute la journée."],[3,"Justine Arnaud","Courir plus loin","Je m’essouffle au bout de cinq minutes."],[4,"Quentin Lacroix","Sauter plus haut","Je joue au basket le dimanche."]]){let d=n.members.find(m=>`${m.first} ${m.last}`===c);r(d.first,d.last,u,"force",h,Math.round(zt(d.since,e))+6,l,{status:"converted",memberId:d.id,email:d.email,sessionId:null,session:null})}n.members.filter(l=>!l.former&&zt(l.since,e)<340&&!["m5","m20","m23"].includes(l.id)).slice(0,16).forEach((l,c)=>r(l.first,l.last,l.goal,"force",c%3?"Vu le planning sur le site.":"Un ami m’a parlé du studio.",Math.round(zt(l.since,e))+5,c%8,{status:"converted",memberId:l.id,email:l.email,sessionId:null,session:null}));for(let[l,c,u,h,d,m]of[["Margaux","Tellier","Courir plus loin","Je cherche un créneau après 20 h.",48,"Nos derniers cours commencent à 19 h 45."],["Damien","Fournier","Gagner en force","Je voudrais du coaching individuel uniquement.",96,"Nous travaillons en petits groupes, pas en individuel."],["Sonia","Benali","Reprendre après une blessure","Opérée du dos il y a six semaines.",130,"Revenez vers nous avec l’accord de votre chirurgien."]])r(l,c,u,"force",h,d,2,{status:"declined",reply:m,sessionId:null,session:null});r("Rémi","Castel","Perdre du poids","course","Je ne suis libre que le dimanche soir.",12,5,{status:"declined",reply:"Nous n’avons pas de cours le dimanche soir. Le samedi à 9 h pourrait vous aller : écrivez-nous quand vous voulez.",sessionId:null});let o=[...t].reverse().find(l=>l.date<e&&l.typeId==="force"&&on(n,l)>0);if(o){let l={id:Ce(n,"m"),first:"Noé",last:"Garcia",email:"noe.garcia@courriel.example",phone:"01 99 00 74 16",since:o.date,born:"1999-03-18",job:"Cuisinier",goal:"Gagner en force",coachId:o.coachId,note:"Très bon premier essai, demande les horaires du samedi.",planId:"essai",health:[],measures:[],goals:[]};n.members.push(l),Da(n,l.id,"essai",re(o.date,-2));let c=yi(n,l.id,o.id,new Date(kn(o).getTime()-36e5*30));c.ok&&(c.booking.status="present"),r("Noé","Garcia","Gagner en force","force","Je voudrais apprendre à soulever correctement.",zt(o.date,e)+3,6,{status:"confirmed",memberId:l.id,sessionId:o.id,session:o})}r("Hélène","Carpentier","Me remettre au sport","mobilite","J’ai mal au genou droit depuis l’automne, est-ce un problème ?",0,0),r("Victor","Sanchez","Gagner en force","force","Je n’ai jamais touché une barre.",1,1)}var Qv,eb,Sf,Tf=Oe(()=>{ct();xt();dl();Qv={c1:["Gainage en planche","s",40,9],c2:["Détente verticale","cm",34,2],c3:["Test de 12 minutes","m",1850,70],c4:["Flexion avant, au-delà des pieds","cm",-8,2]},eb={c1:["Garder la descente en trois secondes sur les mouvements lourds.","Dormir sept heures la veille des séances de charge."],c2:["Deux séances de sauts au plus par semaine, à frais.","Filmer les réceptions une fois par mois."],c3:["Une sortie facile où l’on peut parler, chaque semaine.","Mollets excentriques deux fois par semaine."],c4:["Cinq minutes de mobilité les jours sans séance.","Noter toute douleur, même légère, avant de commencer."]},Sf={m1:["La barre monte plus droite et le dos reste plat jusqu’à 67,5 kg. Le mois prochain, on travaille le départ avec une pause sous le genou.","Très bon mois de squat : la profondeur est là à chaque répétition. Le développé militaire stagne, on ajoute une série à charge moyenne.","Reprise après les vacances sans perte de force. La raideur lombaire revient quand l’échauffement est écourté : on le garde complet.","Vous avez tenu deux séances par semaine tout le mois, sauf une. La fente bulgare n’est plus un combat.","Fin du bloc de base. Le hip thrust a pris 12 kg et le gainage tient une minute.","Premier soulevé de terre à 50 kg, technique propre. On peut commencer à parler d’objectif."],m2:["Les 400 m sont réguliers à la seconde près. Il reste à tenir l’allure sur les deux dernières répétitions.","10 km en 46 min 20 à l’entraînement. L’objectif des 45 minutes se joue maintenant sur la régularité des sorties longues.","Semaine de stage trail bien digérée. Aucune alerte au mollet, on reprend les côtes.","Semi-marathon bouclé en 1 h 41 : objectif de l’an dernier largement tenu. Deux semaines légères avant de repartir.","La préparation du semi se passe bien, 45 km par semaine sans douleur.","Le travail de force paie en côte : cadence stable, buste moins penché."]}});function dd(n,e,t,i,s,r){let a=ne(),o=n.plans.find(u=>u.id===t),l=r||a,c=[];if(o.kind==="abo"){let u=r?re(r,-29):re(a,-(3+i*5%24));for(let h=0;h<44;h++){let d=Rt(u,-h);if(h&&d<e.since)break;c.unshift({start:d,end:rl(o,d),used:0})}}else{let u=o.credits===10?80:119,h=re(l,-Math.round(u*(.25+s()*.45))),d=rl(o,h),m=Math.floor(zt(h,l)/u*o.credits*.5);do c.unshift({start:h,end:d,used:m}),d=re(h,-1),h=re(h,-u),m=o.credits;while(h>=e.since)}return e.since=c[0].start,c.forEach((u,h)=>{let d={id:Ce(n,"ms"),memberId:e.id,planId:t,start:u.start,end:u.end,usedBefore:u.used};n.memberships.push(d);let m=La(n,{memberId:e.id,label:o.name,amount:o.price,issued:u.start});d.invoiceId=m.id;let f=o.kind==="abo"?"Prélèvement":["Carte","Carte","Virement"][Math.floor(s()*3)],x=s()<.08?9+Math.floor(s()*12):Math.floor(s()*3),p=re(u.start,x);Cr(n,m.id,f,p>a?a:p)}),c}function ib(n,e){let t=ne(),i=(s,{issued:r,reminded:a})=>{let o=e(s),l=n.invoices.filter(c=>c.memberId===o.id).sort((c,u)=>u.issued.localeCompare(c.issued))[0];l&&(r!==void 0&&(l.issued=re(t,-r),l.due=re(l.issued,7)),l.paidAt=null,l.method=null,a!==void 0&&l.reminders.push(re(t,-a)))};i("Laura Picard",{issued:24}),i("Sophie Renard",{issued:41,reminded:16}),i("Antoine Vasseur",{issued:18,reminded:6}),i("Sarah Benoît",{issued:3}),i("Hakim Belaïd",{issued:2})}function pd(n=new Date){let e=nb(4242),t=ne(),i={version:hd,seededOn:t,seq:100,invoiceSeq:{},settings:structuredClone(_f),coaches:structuredClone(gf),rooms:ld,types:Na,plans:structuredClone(vf),templates:structuredClone(xf),members:[],memberships:[],sessions:[],bookings:[],invoices:[],requests:[],programs:[],logs:[],messages:[],cycles:[],reviews:[],checkins:[],tasks:[],equipment:[],journal:[]};hl.forEach(([p,v,w,$,_,S,A,g,y,I,M],P)=>{let E={id:`m${P+1}`,first:p,last:v,email:`${Rr(p)}.${Rr(v)}@courriel.example`,phone:ud(P),since:re(t,-Math.round(Af(`m${P+1}`,S)*30.4)),born:`${A}-${String(1+P*7%12).padStart(2,"0")}-${String(1+P*11%28).padStart(2,"0")}`,job:g,goal:$,coachId:_,note:y,review:M,planId:w,health:I?[{id:`h${P+1}`,zone:I[0],title:I[1],precaution:I[2],since:re(t,-Math.round(Math.min(S*30,60+P*37%200))),active:!0}]:[]};i.members.push(E),dd(i,E,w,P,e)}),cd.forEach(([p,v,w,$,_,S,A,g],y)=>{let I=hl.length+y,M={id:`m${I+1}`,first:p,last:v,email:`${Rr(p)}.${Rr(v)}@courriel.example`,phone:ud(I),since:re(t,-Math.round(Af(`m${I+1}`,_)*30.4)),born:`${S.startsWith("Lycéen")?2009:S==="Retraitée"?1958:1972+y*13%31}-${String(1+y*5%12).padStart(2,"0")}-${String(1+y*17%28).padStart(2,"0")}`,job:S,goal:A,coachId:$,note:g,planId:w,health:[],review:`${A} : la régularité est là, on continue le cycle en cours en ajustant les charges à la sensation.`};i.members.push(M),dd(i,M,w,I,e)}),yf.forEach(([p,v,w,$,_,S,A],g)=>{let y={id:`m${hl.length+cd.length+g+1}`,first:p,last:v,email:`${Rr(p)}.${Rr(v)}@courriel.example`,phone:ud(40+g),since:re(t,-Math.round($*30.4)),born:`${1975+g*5%28}-${String(1+g%12).padStart(2,"0")}-14`,job:"",goal:"Ancien membre",coachId:A,note:S,planId:w,health:[],measures:[],goals:[],former:{on:re(t,-Math.round(_*30.4)),reason:S}};i.members.push(y),dd(i,y,w,g,e,y.former.on)});let s=bt(re(t,-21));for(let p=0;p<112;p++){let v=re(s,p);if(!ul.includes(v.slice(5)))for(let[w,$,_,S]of cl){if(w!==Ca(v))continue;let A=Na.find(I=>I.id===_),g=I=>!i.sessions.some(M=>M.date===v&&M.roomId===I&&Ra(M)>fn(v,$)&&kn(M)<new Date(fn(v,$).getTime()+A.dur*6e4)),y=g(A.roomId)?A.roomId:ld.find(I=>g(I.id)).id;i.sessions.push({id:Ce(i,"s"),typeId:_,coachId:S,roomId:y,date:v,time:$,dur:A.dur,capacity:A.capacity})}}let r=re(t,-70),a=i.memberships.filter(p=>p.end<r);i.memberships=i.memberships.filter(p=>p.end>=r);let o=i.members.filter(p=>!p.former),l=Bt(i.sessions),c=l.find(p=>p.typeId==="force"&&p.date>t&&p.date<=re(t,3)),u=Object.fromEntries(o.map((p,v)=>[p.id,[2,7,9].includes(v)?v===9?3:1:4+Math.floor(e()*4)])),h=new Set(["Gaël Le Goff","Anaïs Rolland","Océane Faure","David Lemoine"]),d=(p,v)=>{if(p.since>v||h.has(`${p.first} ${p.last}`)&&v>re(t,-26))return!1;let w=qs(i,p.id,v);return w?p.id==="m1"?w.plan.kind!=="abo"||nd(i,w.ms,v)<(bt(v)===bt(t)?1:2):w.plan.kind==="abo"||w.left>u[p.id]:!1},m=p=>new Date(kn(p).getTime()-36e5*30),f=l.find(p=>p.date>t&&p.typeId==="force");f&&yi(i,"m1",f.id,m(f));for(let p of l){if(p.date>re(t,12))continue;let v=Math.max(0,zt(t,p.date)),w=Math.round(p.capacity*(.45+e()*.5)*Math.max(.3,1-v/15));c&&p.id===c.id&&(w=p.capacity+2);let $=o.map(S=>[e()*(S.coachId===p.coachId?.6:1),S]).sort((S,A)=>S[0]-A[0]).map(S=>S[1]),_=0;for(let S of $){if(_>=w)break;!d(S,p.date)&&!(c&&p.id===c.id)||yi(i,S.id,p.id,m(p)).ok&&_++}}let x=o.filter(p=>["ax","a2"].includes(p.planId)&&!h.has(`${p.first} ${p.last}`));for(let p of l)if(!(p.date<=re(t,12)||p.date>re(t,45)))for(let v of x)v.coachId===p.coachId&&e()<(p.date>re(t,24)?.04:.09)&&yi(i,v.id,p.id,n);for(let p of i.bookings){let v=i.sessions.find(w=>w.id===p.sessionId);p.status==="booked"&&es(v,n)&&(p.status=e()<.92?"present":"absent")}return i.messages=[],i.memberships=[...a,...i.memberships],ib(i,p=>i.members.find(v=>`${v.first} ${v.last}`===p)),wf(i,e),i}var hd,nb,Rr,ud,Af,Ef=Oe(()=>{ct();xt();dl();Mf();Tf();hd=2,nb=n=>()=>((n=n*16807%2147483647)-1)/2147483646,Rr=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]+/g,"-"),ud=n=>`01 99 00 ${String(30+n%60).padStart(2,"0")} ${String(10+n*7%89).padStart(2,"0")}`,Af=(n,e)=>["m1","m2","m5"].includes(n)||e<5?e:Math.min(36,e*1.7)});function sb(n){let e={...n};for(let t of Cf){let i=[...new Set(n[t].flatMap(s=>Object.keys(s)))];e[t]={cols:i,rows:n[t].map(s=>i.map(r=>s[r]===void 0?null:s[r]))}}return JSON.stringify(e)}function $f(n){let e=JSON.parse(n);for(let t of Cf){let i=e[t];i!=null&&i.cols&&(e[t]=i.rows.map(s=>Object.fromEntries(i.cols.map((r,a)=>[r,s[a]]))))}return e}function rb(){try{let e=window.localStorage.getItem(md);if(e){let t=$f(e);if(t.version===hd&&zt(t.seededOn,ne())<8)return t}}catch{}let n=pd();return pl(n),n}function pl(n){try{window.localStorage.setItem(md,sb(n))}catch{}}function be(n){let e=structuredClone(wi),t=n(e);return wi=e,pl(wi),fl(),t}function Pf(n){wi=n,pl(wi),fl()}function Lf(){wi=pd(),pl(wi),fl()}var md,fd,Cf,wi,fl,gd,Rf,If,Xt=Oe(()=>{Ef();ct();md="venio-demo-09-coach-sportif",fd=new Set,Cf=["memberships","invoices","bookings","sessions","logs"],wi=rb();fl=()=>fd.forEach(n=>n(wi)),gd=()=>wi,Rf=n=>(fd.add(n),()=>fd.delete(n));If=()=>wi;window.addEventListener("storage",n=>{if(!(n.key!==md||!n.newValue))try{wi=$f(n.newValue),fl()}catch{}})});function Ir(){let[n,e]=z(gd);return mt(()=>(e(gd()),Rf(e)),[]),n}function Fi({tabs:n,value:e,onChange:t,label:i}){let s=(r,a)=>{let o=r.key==="ArrowRight"?1:r.key==="ArrowLeft"?-1:0;if(!o)return;r.preventDefault();let l=n[(a+o+n.length)%n.length];t(l[0]),r.currentTarget.parentElement.children[(a+o+n.length)%n.length].focus()};return b`<div class="seg" role="tablist" aria-label=${i}>
    ${n.map(([r,a,o],l)=>b`<button role="tab" aria-selected=${e===r} tabindex=${e===r?0:-1} onClick=${()=>t(r)} onKeyDown=${c=>s(c,l)}>${a}${o?b`<i class="count">${o}</i>`:null}</button>`)}
  </div>`}function Ui(n,e,t){let i=a=>{let o=String(a??"");return/^[=+\-@]/.test(o)&&(o="’"+o),/[";\n]/.test(o)?`"${o.replace(/"/g,'""')}"`:o},s=new Blob(["\uFEFF"+[e,...t].map(a=>a.map(i).join(";")).join(`\r
`)],{type:"text/csv;charset=utf-8"}),r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=n,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1e3),_e(`${t.length} lignes exportées dans ${n}.`)}function Yn({title:n,onClose:e,children:t,actions:i}){return b`<${Tt} title=${n} onClose=${e} wide>
    <div class="paper">${t}</div>
    <div class="actions no-print">${i}<button class="btn ghost" onClick=${()=>window.print()}>Imprimer</button><button class="btn" onClick=${e}>Fermer</button></div>
  <//>`}function fe({label:n,error:e,hint:t,children:i}){return b`<label class=${"field"+(e?" bad":"")}>
    <span>${n}</span>${i}
    ${e?b`<em role="alert">${e}</em>`:t&&b`<small>${t}</small>`}
  </label>`}function Tt({title:n,onClose:e,children:t,wide:i,side:s}){let r=jt(null),a=jt(e);return a.current=e,mt(()=>{let o=document.activeElement,l=r.current,c=()=>[...l.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(d=>!d.disabled&&d.offsetParent!==null);(l.querySelector("[autofocus]")||l).focus();let h=d=>{if([...document.querySelectorAll(".modal")].at(-1)!==l||(d.key==="Escape"&&(d.preventDefault(),a.current()),d.key!=="Tab"))return;let f=c();if(!f.length)return;let x=f[0],p=f.at(-1);d.shiftKey&&(document.activeElement===x||document.activeElement===l)?(d.preventDefault(),p.focus()):!d.shiftKey&&document.activeElement===p&&(d.preventDefault(),x.focus())};return document.addEventListener("keydown",h),document.documentElement.classList.add("locked"),()=>{document.removeEventListener("keydown",h),document.querySelectorAll(".modal").length<=1&&document.documentElement.classList.remove("locked"),o!=null&&o.isConnected&&o.focus()}},[]),b`<div class=${"veil"+(s?" side":"")} onPointerDown=${o=>o.target===o.currentTarget&&e()}>
    <div class=${"modal"+(i?" wide":"")} ref=${r} role="dialog" aria-modal="true" aria-label=${n} tabindex="-1">
      <header><h2>${n}</h2><button class="icon-btn" onClick=${e} aria-label="Fermer"><${pe} name="close" /></button></header>
      <div class="modal-body">${t}</div>
    </div>
  </div>`}function Vt(n,e){let t=If(),i=e();return _e(n,{undo:()=>Pf(t)}),i}function Ff(){let[n,e]=z([]),[t,i]=z(null);mt(()=>{let r=0;Df=a=>{let o=++r;e(l=>[...l.slice(-2),{...a,id:o}]),setTimeout(()=>e(l=>l.filter(c=>c.id!==o)),a.undo?7e3:4200)},Nf=a=>new Promise(o=>i({...a,resolve:o}))},[]);let s=r=>{t.resolve(r),i(null)};return b`
    ${t&&b`<${Tt} title=${t.title} onClose=${()=>s(!1)}>
      <p>${t.text}</p>
      <div class="actions">
        <button class="btn ghost" onClick=${()=>s(!1)}>Annuler</button>
        <button class="btn danger" autofocus onClick=${()=>s(!0)}>${t.ok||"Supprimer"}</button>
      </div>
    <//>`}
    <div class="toasts" role="status" aria-live="polite">
      ${n.map(r=>b`<div class=${"toast"+(r.error?" error":"")} key=${r.id}>
        <span>${r.text}</span>
        ${r.undo&&b`<button onClick=${()=>{r.undo(),e(a=>a.filter(o=>o.id!==r.id)),_e("Action annulée.")}}>Annuler</button>`}
      </div>`)}
    </div>`}var Te,ab,pe,Ms,Lt,_t,yt,Df,Nf,_e,gn,Dt=Oe(()=>{gt();Xt();xt();Te=n=>{window.location.hash=n};ab={today:"M12 8v4l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",calendar:"M5 5h14v15H5zM5 10h14M9 3v4M15 3v4",inbox:"M4 13l2-8h12l2 8v6H4zM4 13h4l1.5 3h5L16 13h4",people:"M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.7-4 3.3-5.500 6.500-5.500s5.800 1.500 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 3.100 2.500 3.500 5.500",program:"M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12",money:"M4 7h16v11H4zM4 10.500h16M7 15h4",coach:"M12 3l2.6 5.6 6 .7-4.500 4.100 1.200 6L12 16.400 6.700 19.400l1.200-6L3.400 9.300l6-.7z",plans:"M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3",plus:"M12 5v14M5 12h14",close:"M6 6l12 12M18 6L6 18",check:"M5 12.500l4.500 4.500L19 7",search:"M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM16 16l4.500 4.500",trash:"M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10 11v5M14 11v5",edit:"M4 20l1-4L16 5l3 3L8 19zM14 7l3 3",left:"M14.500 5l-7 7 7 7",right:"M9.500 5l7 7-7 7",up:"M5 14.500l7-7 7 7",down:"M5 9.500l7 7 7-7",grip:"M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01",send:"M4 12l16-8-6 16-3-6.500z",more:"M5 12h.01M12 12h.01M19 12h.01",alert:"M12 4l9 16H3zM12 10v4M12 17h.01",clock:"M12 7v5l3.500 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",copy:"M9 9h11v11H9zM5 15H4V4h11v1",reset:"M4 12a8 8 0 1 1 2.500 5.800M4 12V6M4 12h6",message:"M4 5h16v11H9l-5 4z",chart:"M4 20V4M4 20h16M7 15l4-5 3 3 5-7",home:"M4 11l8-7 8 7v9h-5v-6H9v6H4z",play:"M7 5l12 7-12 7z",pause:"M8 5v14M16 5v14",moves:"M13 4.500a1.800 1.800 0 1 0 .1 0M6 21l3-6 3 2v4M9 15l1.500-6L7 10.500 6 13M10.500 9l3 1.500 3.500.500M12 12l4 3 1 6",live:"M12 12h.01M8.500 8.500a5 5 0 0 0 0 7M15.500 8.500a5 5 0 0 1 0 7M5.500 5.500a9.200 9.200 0 0 0 0 13M18.500 5.500a9.200 9.200 0 0 1 0 13",team:"M12 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM5 20c.800-4 3.500-5.500 7-5.500s6.200 1.500 7 5.500",gear:"M4 8h16M4 16h16M8 5v6M16 13v6",settings:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M5.600 18.400l2.200-2.200M16.200 7.800l2.200-2.200",heart:"M12 20s-8-4.800-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6.200-8 11-8 11Z",card:"M3 6h18v12H3zM3 10h18M7 14h4",download:"M12 4v11M7 11l5 5 5-5M5 20h14",file:"M6 3h9l4 4v14H6zM14 3v5h5",user:"M12 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM4 20c1-4.500 4-6 8-6s7 1.500 8 6",arrow:"M4 12h15M13 6l6 6-6 6"},pe=({name:n,size:e=20})=>b`<svg class="ico" width=${e} height=${e} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=${n==="grip"||n==="more"?2.6:1.7} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${ab[n]} /></svg>`,Ms=()=>b`<span class="logo">
  <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
    <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 3.1" />
    <path d="M16 3a13 13 0 0 1 12.400 9" fill="none" stroke="var(--accent)" stroke-width="3" />
    <path d="M16 16l7.500-6.500" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" />
    <circle cx="16" cy="16" r="2.400" fill="currentColor" />
  </svg>
  <span>Studio <b>Kadran</b></span>
</span>`,Lt=({who:n,size:e})=>b`<span class=${"avatar"+(e?" "+e:"")} aria-hidden="true">${hf(n)}</span>`,_t=({tone:n="mute",children:e})=>b`<span class=${"badge "+n}>${e}</span>`,yt=({title:n,children:e})=>b`<div class="empty"><strong>${n}</strong><p>${e}</p></div>`;Df=()=>{},Nf=()=>Promise.resolve(!1),_e=(n,e={})=>Df({text:n,...e}),gn=n=>Nf(n)});function Pr(){let n=lb();return b`<nav class="faces" aria-label="Changer de vue">
    ${ob.map(([e,t])=>b`<a href=${"#/"+e} aria-current=${n===e?"page":null}>${t}</a>`)}
  </nav>`}async function vd(){await gn({title:"Réinitialiser la démonstration",text:"Vos demandes, réservations et modifications seront effacées. Les données d’exemple reviennent.",ok:"Réinitialiser"})&&(Lf(),_e("Démonstration réinitialisée."))}var ob,lb,Lr,Fa=Oe(()=>{gt();Dt();Xt();ob=[["","Site"],["client","Espace client"],["gestion","Gestion"]],lb=()=>window.location.hash.replace(/^#\//,"").split("/")[0];Lr=()=>b`<button class="btn link reset" onClick=${vd}><${pe} name="reset" size="16" /> Réinitialiser la démonstration</button>`});var Ua,Uf=Oe(()=>{Ua={squat:{label:"Squat",seconds:3.4,frame:[.9,1.04],rest:.5,keys:[[0,0,.955,.06],[.1,0,.955,.06],[.45,-.2,.52,.72],[.56,-.2,.52,.72],[.9,0,.955,.06]],feet:[.02,.02],footZ:.17,back:!0,elbow:[-.5,-1,.5],prop:"bar",phases:[[0,"Gainage","Inspirez, serrez le ventre avant de descendre"],[.1,"Descente","Trois secondes, genoux dans l’axe des pieds"],[.45,"Point bas","Talons au sol, buste fier"],[.56,"Remontée","Poussez le sol, hanches et épaules ensemble"]]},press:{label:"Développé militaire",seconds:3,frame:[1.12,1.2],rest:.5,keys:[[0,0,.955,.02],[.45,0,.955,-.05],[.6,0,.955,-.05]],hands:[[0,.17,1.45],[.12,.17,1.45],[.45,.02,2.02],[.6,.02,2.02],[.92,.17,1.45]],feet:[0,0],footZ:.13,handZ:.25,elbow:[.5,-1,.7],prop:"bar",phases:[[0,"Départ","Barre sur les clavicules, fessiers serrés"],[.12,"Poussée","La barre monte droit, la tête recule puis passe dessous"],[.45,"Verrouillage","Bras tendus, côtes rentrées"],[.6,"Retour","Freinez jusqu’aux clavicules"]]},row:{label:"Rowing barre",seconds:2.8,frame:[.72,1],rest:.45,keys:[[0,-.24,.8,1.15]],hands:[[0,.2,.44],[.1,.2,.44],[.42,.01,.86],[.55,.01,.86],[.92,.2,.44]],feet:[0,0],footZ:.14,handZ:.27,elbow:[-1,.7,.45],prop:"bar",phases:[[0,"Position","Dos plat, regard un mètre devant"],[.1,"Tirage","Les coudes filent vers les hanches"],[.42,"Contraction","Omoplates serrées une seconde"],[.55,"Retour","Bras longs sans arrondir le dos"]]},pushup:{label:"Pompes",seconds:2.6,frame:[.42,.98],rest:.1,keys:[[0,-.01,.47,1.19],[.45,.05,.215,1.49],[.55,.05,.215,1.49]],hands:[[0,.43,.09]],feet:[-.86,-.86],footY:.13,footPitch:-1.3,footZ:.1,handZ:.3,elbow:[-1,.35,.8],knee:[0,-1,0],prop:"none",phases:[[0,"Planche","Mains sous les épaules, corps d’un seul bloc"],[.12,"Descente","Coudes à quarante-cinq degrés"],[.45,"Point bas","Poitrine à un poing du sol"],[.55,"Poussée","Repoussez le sol, bassin immobile"]]},plank:{label:"Gainage",seconds:6,frame:[.38,.96],rest:.3,keys:[[0,.04,.265,1.43],[.5,.04,.28,1.41]],hands:[[0,.72,.06]],feet:[-.86,-.86],footY:.13,footPitch:-1.3,footZ:.1,handZ:.2,elbow:[-.2,-1,.2],knee:[0,-1,0],prop:"none",phases:[[0,"Tenir","Coudes sous les épaules, ventre rentré"],[.5,"Respirer","Soufflez long sans lâcher le bassin"]]},bench:{label:"Développé couché",seconds:3,frame:[.62,.98],rest:.5,keys:[[0,.15,.52,-1.5708]],hands:[[0,-.27,1.04],[.1,-.27,1.04],[.48,-.19,.68],[.58,-.19,.68],[.92,-.27,1.04]],feet:[.6,.6],footZ:.22,handZ:.33,elbow:[.35,-1,1],knee:[0,1,0],prop:"bar",bench:[[-.6,.4],[.24,.4]],phases:[[0,"Départ","Omoplates serrées dans le banc, pieds ancrés"],[.1,"Descente","La barre vient au bas de la poitrine"],[.48,"Contact","Sans rebond"],[.58,"Poussée","Poussez vers le haut et un peu vers le visage"]]},lunge:{label:"Fentes",seconds:2.8,frame:[.86,1.04],rest:.5,keys:[[0,-.03,.9,.05],[.12,-.03,.9,.05],[.48,-.06,.56,.12],[.58,-.06,.56,.12],[.92,-.03,.9,.05]],feet:[.34,-.5],footZ:.11,split:!0,hang:!0,prop:"none",phases:[[0,"Position","Grand pas, bassin de face"],[.12,"Descente","Le genou arrière vise le sol"],[.48,"Point bas","Genou avant au-dessus du pied"],[.58,"Remontée","Poussez dans le talon avant"]]},pull:{label:"Traction",seconds:3.2,frame:[1.22,1.3],rest:.45,keys:[[0,0,1.06,.02],[.1,0,1.06,.02],[.45,-.06,1.42,-.16],[.56,-.06,1.42,-.16],[.92,0,1.06,.02]],hands:[[0,.04,2.06]],hangFeet:!0,footZ:.09,handZ:.33,elbow:[.25,-1,.9],prop:"highbar",phases:[[0,"Suspension","Bras tendus, épaules loin des oreilles"],[.1,"Tirage","Coudes vers les côtes"],[.45,"Menton","Poitrine vers la barre, sans balancer"],[.56,"Descente","Contrôlée jusqu’aux bras tendus"]]},swing:{label:"Kettlebell swing",seconds:1.9,frame:[.95,1.1],rest:.55,keys:[[0,-.24,.8,1.02],[.45,0,.955,-.03],[.6,0,.955,-.03]],hands:[[0,-.08,.58],[.22,.3,.8],[.45,.54,1.43],[.6,.54,1.43],[.82,.3,.82]],feet:[0,0],footZ:.2,handZ:.05,elbow:[0,-1,.3],prop:"bell",phases:[[0,"Armement","Hanches en arrière, avant-bras contre les cuisses"],[.15,"Extension","C’est le bassin qui lance la charge"],[.45,"Planche","Debout, abdos verrouillés"],[.6,"Retour","Laissez redescendre puis pliez les hanches"]]},thrust:{label:"Hip thrust",seconds:2.6,frame:[.52,.98],rest:.45,keys:[[0,-.045,.21,-.95],[.1,-.045,.21,-.95],[.42,.05,.5,-1.5708],[.62,.05,.5,-1.5708],[.92,-.045,.21,-.95]],feet:[.52,.52],footZ:.18,handZ:.34,elbow:[0,-1,1],knee:[0,1,0],prop:"hipbar",bench:[[-.66,.36],[-.42,.36]],phases:[[0,"Départ","Haut du dos sur le banc, menton rentré"],[.1,"Montée","Poussez dans les talons"],[.42,"Blocage","Fessiers serrés deux secondes, sans cambrer"],[.62,"Descente","Lente, sans s’asseoir"]]},curl:{label:"Curl",seconds:2.6,frame:[.95,1],rest:.45,keys:[[0,0,.955,.02]],curl:[[0,.2],[.1,.2],[.45,2.35],[.58,2.35],[.92,.2]],feet:[0,0],footZ:.12,prop:"bar",phases:[[0,"Départ","Coudes collés au buste"],[.1,"Flexion","Montez sans lancer les épaules"],[.45,"Sommet","Serrez une seconde"],[.58,"Retour","Freinez la descente"]]},calf:{label:"Mollets",seconds:2,frame:[.96,1.02],rest:.4,keys:[[0,0,.955,.02],[.35,.03,1.035,.02],[.55,.03,1.035,.02]],lift:[[0,.08,0],[.35,.155,-.75],[.55,.155,-.75]],feet:[0,0],footZ:.1,hang:!0,prop:"none",phases:[[0,"Talons bas","Étirez complètement"],[.15,"Montée","Sur l’avant du pied, sans rouler vers l’extérieur"],[.35,"Sommet","Tenez une seconde"],[.6,"Descente","Deux secondes"]]}}});function Oa(n,e){let t=Of[n][0];for(let i of Of[n])e>=i[0]&&(t=i);return{name:t[1],cue:t[2]}}function js(n,e){let t=n.length,i=d=>n[ml(d,t)][0]+Math.floor(d/t),s=t-1;for(let d=0;d<t;d++)e>=n[d][0]&&(s=d);e<n[0][0]&&(s=-1);let r=i(s),a=i(s+1),o=a-r,l=(e-r)/o,c=l*l,u=c*l,h=[];for(let d=1;d<n[0].length;d++){let m=x=>n[ml(x,t)][d],f=x=>{let p=m(x)-m(x-1),v=m(x+1)-m(x);return p*v<=0?0:(m(x+1)-m(x-1))/(i(x+1)-i(x-1))};h.push((2*u-3*c+1)*m(s)+(u-2*c+l)*o*f(s)+(-2*u+3*c)*m(s+1)+(u-c)*o*f(s+1))}return h}function kf(n,e,t,i,s){let r=Zs(e,n),a=Math.min(t+i-.002,Math.max(Math.abs(t-i)+.002,Vf(r))),o=Oi(r),l=(t*t+a*a-i*i)/(2*t*a),c=Math.sqrt(Math.max(0,1-l*l)),u=Oi(Zs(s,Et(o,zf(s,o))));return{mid:At(At(n,Et(o,t*l)),Et(u,t*c)),end:At(n,Et(o,a))}}function ki(n,e){e=ml(e,1);let t=Ua[n],i,s,r=0,a,o,l=.12,c=null,u=null;if(n==="run")l=.09,s=.19,i=[0,.915+.045*Math.cos(4*Math.PI*(e-.425)),0],r=.22*Math.cos(2*Math.PI*e),o=[0,.5].map(le=>{let[D,U,K]=js(cb,ml(e+le,1));return{x:D,y:U,p:K}}),a=[0,.5].map(le=>{let D=Math.cos(2*Math.PI*(e+le));return{a:-.12-.88*D,b:1.55-.32*D}});else if(n==="jump"){let[le,D,U,K,ge,oe,De,Ke]=js(ub,e);i=[le,D,0],s=U,o=[0,1].map(()=>({x:oe,y:Math.max(.075,De),p:Ke})),a=[0,1].map(()=>({a:K,b:ge}))}else if(n==="lift"){let[le,D,U,K]=js(db,e);i=[le,D,0],s=U,l=.14,o=[0,1].map(()=>({x:0,y:.08,p:0})),c={x:K}}else{let[le,D,U]=t.keys.length>1?js(t.keys,e):t.keys[0].slice(1);i=[le,D,0],s=U,l=t.footZ;let[K,ge]=t.lift?js(t.lift,e):[t.footY||.08,t.footPitch||0];o=[0,1].map(oe=>t.hangFeet?{x:le-.27,y:D-.74,p:-.8}:t.split?oe===0?{x:t.feet[0],y:.08,p:0}:{x:t.feet[1],y:.15,p:-.95}:{x:t.feet[oe],y:K,p:ge}),t.curl?(u=js(t.curl,e)[0],a=[0,1].map(()=>({a:.02+u*.04,b:u}))):t.hang&&(a=[0,1].map(()=>({a:0,b:.08})))}let h=[Math.sin(s),Math.cos(s),0],d=[Math.cos(s),-Math.sin(s),0],m=At(i,Et(h,.5)),f=[Math.sin(s*.45),Math.cos(s*.45),0],x=Math.abs(s)>1.3?Oi([h[0],h[1]+(s>0?.25:0),0]):f,p=[Math.sin(r),0,Math.cos(r)],v=[-Math.sin(r*.5),0,Math.cos(r*.5)],w=[1,-1],$=w.map(le=>At(At(m,Et(h,-.045)),Et(p,le*.188))),_=w.map(le=>At(At(i,Et(h,-.035)),Et(v,le*.092))),S=t!=null&&t.back?At(At(m,Et(d,-.1)),Et(h,-.05)):(t==null?void 0:t.prop)==="hipbar"?At(i,Et(d,.19)):null,A=t&&!a?S?[S[0],S[1]]:t.hands.length>1?js(t.hands,e):t.hands[0].slice(1):null,g=w.map((le,D)=>{let U=$[D];if(n==="lift"){let $e=[c.x,U[1]-.63,le*.25],qe=Oi(Zs($e,U));return{sh:U,el:At(U,Et(qe,.3)),wr:At(U,Et(qe,.56)),ha:At(U,Et(qe,.635))}}if(A){let $e=le*(t.back?.42:t.handZ),qe=kf(U,[A[0],A[1],$e],.29,.255,[t.elbow[0],t.elbow[1],t.elbow[2]*le]),at=Oi(Zs(qe.end,qe.mid));return{sh:U,el:qe.mid,wr:qe.end,ha:At(qe.end,Et(at,.07))}}let{a:K,b:ge}=a[D],oe=At(At(U,Et([Math.sin(K),-Math.cos(K),0],.29)),[0,0,le*.045]),De=At(oe,Et([Math.sin(K+ge),-Math.cos(K+ge),0],.255)),Ke=At(De,Et([Math.sin(K+ge+.12),-Math.cos(K+ge+.12),0],.085));return{sh:U,el:oe,wr:De,ha:Ke}}),y=w.map((le,D)=>{let U=o[D],K=(t==null?void 0:t.knee)||[1,0,le*.08],ge=kf(_[D],[U.x,U.y,le*l],.45,.43,K),oe=ge.end,De=[Math.cos(U.p),Math.sin(U.p),0],Ke=At(oe,[-.045,-.03,0]),$e=At(At(oe,Et(De,.17)),[0,-.048,0]);return{hip:_[D],knee:ge.mid,ankle:oe,heel:Ke,toe:$e}}),I=[0,1,0],M=[1,0,0],P=(le,D,U=d,K=1)=>[le,D,U,K],E=[P(At(i,Et(h,-.1)),At(i,Et(h,.075))),P(At(i,Et(h,.03)),At(i,Et(h,.28))),P(At(i,Et(h,.22)),At(i,Et(h,.52))),P(At(m,Et(h,-.03)),At(m,Et(x,.11))),P(At(m,Et(x,.065)),At(m,Et(x,.31))),P(g[0].sh,g[0].el),P(g[1].sh,g[1].el),P(g[0].el,g[0].wr),P(g[1].el,g[1].wr),P(g[0].wr,g[0].ha),P(g[1].wr,g[1].ha),P(y[0].hip,y[0].knee),P(y[1].hip,y[1].knee),P(y[0].knee,y[0].ankle),P(y[1].knee,y[1].ankle),P(y[0].heel,y[0].toe,I),P(y[1].heel,y[1].toe,I),P(g[1].sh,g[0].sh)],T=n==="lift"?"bar":t==null?void 0:t.prop,F=[(g[0].ha[0]+g[1].ha[0])/2,(g[0].ha[1]+g[1].ha[1])/2],[k,B]=S?[S[0],S[1]]:T&&T!=="none"?F:[.09,.23],W=T==="bar"||T==="hipbar",Z=T==="bell",q=T==="highbar"?.6:Z?.04:.82,G=(le,D,U)=>[[k,B-(Z?.12:0),le],[k,B-(Z?.12:0),D],M,U],te=t==null?void 0:t.bench;E.push([[k,B,-q],[k,B,q],M,T&&T!=="none"?1:0],G(.6,.655,W?1:0),G(-.6,-.655,W?1:0),Z?G(.02,.07,1):G(.675,.715,W?1:0),Z?G(-.02,-.07,1):G(-.675,-.715,W?1:0),te?[[te[0][0],te[0][1],0],[te[1][0],te[1][1],0],I,1]:[[0,.1,0],[.1,.1,0],I,0]);let me=(le,D,U)=>Math.round(Math.acos(Math.max(-1,Math.min(1,zf(Oi(Zs(le,D)),Oi(Zs(U,D))))))*180/Math.PI);return{bones:E,joints:{hip:y[0].hip,knee:y[0].knee,ankle:y[0].ankle,pelvis:i,shoulder:$[0],bar:n==="lift"?[k,B,.66]:null},kneeAngle:me(y[0].hip,y[0].knee,y[0].ankle),hipAngle:me($[0],y[0].hip,y[0].knee)}}function Gf(){let n=Js.length*3,e=Dr.length*ts,t=new Float32Array(n*e*4);return Dr.forEach((i,s)=>{for(let r=0;r<ts;r++){let{bones:a}=ki(i,r/ts);a.forEach(([o,l,c,u],h)=>{let d=((s*ts+r)*n+h*3)*4;t.set([o[0],o[1],o[2],u],d),d+=4,t.set([l[0],l[1],l[2],0],d),d+=4,t.set([c[0],c[1],c[2],0],d)})}}),{data:t,width:n,height:e}}function Ks(n,e=7){let t=e,i=()=>((t=t*16807%2147483647)-1)/2147483646,s=Js.reduce((a,o)=>a+o.w,0),r=[];Js.forEach((a,o)=>{let l=Math.round(n*a.w/s);for(let c=0;c<l;c++){let u=i(),h=i()*Math.PI*2,d=1;a.disc?d=i()<.45?1:i()<.35?.28:Math.sqrt(i()):!a.cap&&!a.prop&&i()<.55?h=Math.round(h/(Math.PI*2)*18)/18*Math.PI*2+u*.7:a.cap&&i()<.5&&(u=(Math.round(u*11)+.5)/12),r.push({bone:o,u,theta:h,frac:d,r:a.r,depth:a.depth,cap:a.cap||0,seed:i()})}});for(let a=r.length-1;a>0;a--){let o=Math.floor(i()*(a+1));[r[a],r[o]]=[r[o],r[a]]}return r}function Nr(n,e){let[t,i,s,r]=e[n.bone],a=Zs(i,t),o=Oi(a),l=Oi([o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]]),c=[l[1]*o[2]-l[2]*o[1],l[2]*o[0]-l[0]*o[2],l[0]*o[1]-l[1]*o[0]],u=n.u,h=(1-u)*(1-u)*n.r[0]+2*u*(1-u)*n.r[1]+u*u*n.r[2];n.cap&&(h=n.r[1]*Math.sqrt(Math.max(0,1-(2*u-1)**2)));let d=Math.cos(n.theta)*h*n.frac,m=Math.sin(n.theta)*h*n.frac*n.depth,f=At(At(t,Et(a,u)),At(Et(l,d),Et(c,m))),x=Oi(At(Et(l,Math.cos(n.theta)*n.depth),Et(c,Math.sin(n.theta))));return{pos:f,n:x,vis:r}}var Dr,Bf,ts,un,Of,Js,At,Zs,Et,zf,Vf,Oi,ml,cb,ub,db,Bi=Oe(()=>{Uf();Dr=["run","jump","lift",...Object.keys(Ua)],Bf=["run","jump","lift"],ts=96,un={run:{label:"Course",seconds:.78,frame:[.9,1],rest:.93,trail:.085},jump:{label:"Saut",seconds:2.4,frame:[1.2,1.34],rest:.5,trail:.026},lift:{label:"Soulevé",seconds:4.2,frame:[.9,1],rest:.3,trail:.04},...Object.fromEntries(Object.entries(Ua).map(([n,e])=>[n,{label:e.label,seconds:e.seconds,frame:e.frame,rest:e.rest,trail:.04}]))},Of={...Object.fromEntries(Object.entries(Ua).map(([n,e])=>[n,e.phases])),run:[[0,"Appui droit","Le pied se pose sous le bassin"],[.35,"Suspension","Talon droit sous la fesse"],[.5,"Appui gauche","Le genou droit revient devant"],[.85,"Suspension","Bras en opposition, épaules basses"]],jump:[[0,"Position","Pieds à la largeur du bassin"],[.07,"Descente","Hanches en arrière, bras loin derrière"],[.27,"Impulsion","Extension des chevilles aux épaules"],[.42,"Vol","Gainage jusqu’au point haut"],[.68,"Réception","Genoux souples, talons posés"],[.82,"Retour","On se replace avant de repartir"]],lift:[[0,"Mise en tension","Dos gainé, barre contre les tibias"],[.12,"Tirage","On pousse le sol, la barre suit la jambe"],[.44,"Verrouillage","Hanches ouvertes, sans cambrer"],[.61,"Descente","Contrôlée, hanches d’abord en arrière"],[.96,"Mise en tension","Dos gainé, barre contre les tibias"]]};Js=[{id:"pelvis",r:[.125,.155,.118],depth:.76,w:.9},{id:"abdo",r:[.12,.096,.13],depth:.74,w:.95},{id:"ribs",r:[.128,.19,.07],depth:.68,w:1.9},{id:"neck",r:[.056,.047,.05],depth:1,w:.22},{id:"head",r:[.1,.104,.1],depth:1.08,w:1.15,cap:1},{id:"armR",r:[.062,.062,.038],depth:1,w:.78},{id:"armL",r:[.062,.062,.038],depth:1,w:.78},{id:"foreR",r:[.042,.048,.024],depth:.9,w:.55},{id:"foreL",r:[.042,.048,.024],depth:.9,w:.55},{id:"handR",r:[.026,.044,.01],depth:.55,w:.2},{id:"handL",r:[.026,.044,.01],depth:.55,w:.2},{id:"thighR",r:[.098,.096,.052],depth:1,w:1.75},{id:"thighL",r:[.098,.096,.052],depth:1,w:1.75},{id:"shinR",r:[.052,.07,.03],depth:1,w:1.2},{id:"shinL",r:[.052,.07,.03],depth:1,w:1.2},{id:"footR",r:[.046,.048,.022],depth:.7,w:.45},{id:"footL",r:[.046,.048,.022],depth:.7,w:.45},{id:"shoulders",r:[.064,.058,.064],depth:1,w:.7},{id:"bar",r:[.016,.016,.016],depth:1,w:.5,prop:1},{id:"plateR1",r:[.222,.222,.222],depth:1,w:.62,prop:1,disc:1},{id:"plateL1",r:[.222,.222,.222],depth:1,w:.62,prop:1,disc:1},{id:"plateR2",r:[.165,.165,.165],depth:1,w:.3,prop:1,disc:1},{id:"plateL2",r:[.165,.165,.165],depth:1,w:.3,prop:1,disc:1},{id:"bench",r:[.15,.15,.15],depth:.3,w:.4,prop:1}],At=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Zs=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Et=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],zf=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Vf=n=>Math.hypot(n[0],n[1],n[2]),Oi=n=>Et(n,1/(Vf(n)||1)),ml=(n,e)=>(n%e+e)%e;cb=[[0,.27,.085,.15],[.17,-.05,.08,0],[.35,-.4,.12,-.7],[.48,-.57,.41,-1.3],[.64,-.17,.57,-.9],[.8,.32,.41,-.1],[.92,.43,.2,.25]],ub=[[0,0,.96,.06,.05,.25,0,.08,0],[.06,0,.955,.07,0,.25,0,.08,0],[.22,-.1,.68,.72,-1.15,.22,0,.08,0],[.28,-.09,.66,.75,-1.2,.22,0,.08,0],[.36,.02,1,.14,1.5,.5,0,.13,-.5],[.42,.03,1.15,.04,2.55,.35,-.01,.23,-.85],[.52,.03,1.44,.1,2.95,.25,-.1,.6,-.55],[.62,.02,1.17,.12,2.15,.4,.02,.23,-.5],[.7,0,.92,.32,1.35,.35,.02,.085,0],[.78,-.08,.7,.68,1,.3,0,.08,0],[.92,-.01,.92,.18,.28,.26,0,.08,0]],db=[[0,-.34,.66,1.12,.09],[.11,-.34,.66,1.12,.09],[.28,-.2,.83,.72,.085],[.45,-.01,.962,-.02,.095],[.6,-.008,.968,-.045,.095],[.78,-.22,.83,.75,.085],[.95,-.34,.66,1.12,.09]]});function hb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jm(){let n=qa("canvas");return n.style.display="block",n}function yh(...n){let e="THREE."+n.shift();Jr?Jr("log",e,...n):console.log(e,...n)}function Zm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function st(...n){n=Zm(n);let e="THREE."+n.shift();if(Jr)Jr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=Zm(n);let e="THREE."+n.shift();if(Jr)Jr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Hi(...n){let e=n.join(" ");e in Hf||(Hf[e]=!0,st(...n))}function Jm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function vo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function mb(n,e){return(n%e+e)%e}function xd(n,e,t){return(1-t)*n+t*e}function ru(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function bb(){let n={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Gt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rr]:{primaries:e,whitePoint:i,transfer:Ha,toXYZ:qf,fromXYZ:Xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:i,transfer:Gt,toXYZ:qf,fromXYZ:Xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),n}function os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Md(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}function Ed(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Nd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){tr.fromArray(n,r);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),u=i.dot(tr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Nb(n,e,t,i,s,r,a,o){let l;if(e.side===Hn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ls,o),l===null)return null;Dl.copy(o),Dl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Dl);return c<t.near||c>t.far?null:{distance:c,point:Dl.clone(),object:n}}function Nl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,El),n.getVertexAttribute("position",l,Cl),n.getVertexAttribute("position",c,$l);let u=Nb(n,e,t,i,El,Cl,$l,om);if(u){let h=new J;Za.getBarycoord(om,El,Cl,$l,h),s&&(n.getVertexAttribute("uv",o,Rl),n.getVertexAttribute("uv",l,Il),n.getVertexAttribute("uv",c,Pl),u.uv=new et().addScaledVector(Rl,h.x).addScaledVector(Il,h.y).addScaledVector(Pl,h.z)),r&&(n.getVertexAttribute("uv1",o,Rl),n.getVertexAttribute("uv1",l,Il),n.getVertexAttribute("uv1",c,Pl),u.uv1=new et().addScaledVector(Rl,h.x).addScaledVector(Il,h.y).addScaledVector(Pl,h.z)),a&&(n.getVertexAttribute("normal",o,sm),n.getVertexAttribute("normal",l,rm),n.getVertexAttribute("normal",c,am),u.normal=new J().addScaledVector(sm,h.x).addScaledVector(rm,h.y).addScaledVector(am,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new J,materialIndex:0};Za.getNormal(El,Cl,$l,d.normal),u.face=d,u.barycoord=h}return u}function um(n,e,t,i,s,r,a){let o=Wd.distanceSqToPoint(n);if(o<t){let l=new J;Wd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(dm(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(dm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=fr(n[t]);for(let s in i)e[s]=i[s]}return e}function dm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ub(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}function qr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function kl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function eg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Bb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function zb(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=eg(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Bb(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function hm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function pm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Vb(){this._document.hidden===!1&&this.reset()}function Ah(n,e,t,i){let s=Jb(i);switch(t){case ph:return n*e;case mh:return n*e/s.components*s.byteLength;case Ac:return n*e/s.components*s.byteLength;case Fs:return n*e*2/s.components*s.byteLength;case Ec:return n*e*2/s.components*s.byteLength;case fh:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case Cc:return n*e*4/s.components*s.byteLength;case uo:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case po:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Pc:return Math.max(n,16)*Math.max(e,8)/4;case $c:case Ic:return Math.max(n,8)*Math.max(e,8)/2;case Lc:case Dc:case Fc:case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nc:case mo:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qc:case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nu:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case go:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jb(n){switch(n){case ci:case ch:return{byteLength:1,components:1};case oa:case uh:case Sn:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case Ii:case Sc:case Zn:return{byteLength:4,components:1};case dh:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var gm,Yd,vm,oo,bm,ra,Ls,Hn,gi,cs,aa,Ds,jd,Zd,xm,dr,_m,ym,Mm,Sm,wm,Tm,Am,Em,Jd,Kd,Cm,$m,Rm,Im,Pm,Lm,Dm,Nm,Fm,Wl,ql,Xl,Zr,Yl,jl,Zl,Jl,Qd,Um,Om,Yi,eh,th,nh,ih,sh,rh,ah,oh,us,Ns,lo,co,Kl,Gi,Ql,Kt,Mc,lh,Vn,km,hr,ci,ch,uh,oa,Sc,Ii,Zn,Sn,wc,Tc,pr,dh,hh,ph,fh,ui,Wi,ji,mh,Ac,Fs,Ec,Cc,uo,ho,po,fo,$c,Rc,Ic,Pc,Lc,Dc,Nc,Fc,Uc,mo,Oc,kc,Bc,zc,Vc,Gc,Hc,Wc,qc,Xc,Yc,jc,Zc,Jc,Kc,Qc,eu,tu,nu,iu,go,su,Ga,ec,Gl,zd,Vd,Gd,Hd,Bm,gh,zm,ds,oi,rr,Ha,Gt,Hl,Vm,Gm,Hm,Wm,vh,qm,Xm,bh,xh,Ym,_h,mi,Wa,pb,Hf,Jr,Km,qi,Pn,bd,tc,Eh,et,Xi,Ch,J,_d,Wf,$h,rt,yd,qf,Xf,Mt,Fr,nc,xb,Kr,_b,Sd,jn,Rh,Qt,ic,vn,Xa,sc,yc,tn,Ur,Ti,yb,Mb,Ss,gl,ri,Yf,jf,Es,Ya,Sb,Zf,Or,ns,vl,ka,wb,Tb,Jf,Kf,Qf,em,Ab,kr,wd,Td,Ad,Ri,sr,Eb,Qr,Qm,Ai,Qs,lt,Ln,ja,Ei,is,Cd,ss,Br,zr,tm,$d,Rd,Id,Pd,Ld,Dd,Za,Cs,rs,Ci,bl,Vr,Gr,Hr,ws,Ts,er,Ba,xl,_l,tr,Cb,hn,yl,$b,yn,Ja,Ka,Mn,Rb,za,Fd,ar,Ib,fi,Ud,Wr,ai,Va,zi,Ml,Sl,Gn,Od,Pb,Lb,$i,Db,$s,as,kd,wl,Tl,Qa,ea,nm,nr,Al,im,El,Cl,$l,sm,rm,am,Rl,Il,Pl,Bd,Ll,om,Dl,Dn,ta,or,ir,Fb,Fl,lr,lm,rc,ac,cm,Wd,Ul,Ol,cr,eo,ls,to,no,na,ur,mr,Ob,kb,ln,oc,lc,cc,Rs,uc,dc,hc,pc,li,Is,fc,mc,gc,io,Ps,vc,bc,tg,xc,Bl,zl,Vi,so,As,fm,mm,zn,ia,ro,Xr,Yr,sa,_c,ao,wh,Gb,Th,Hb,Wb,qb,Xb,Yb,jb,Zb,Vl,qd,Jt,Gw,Ih,Xd,Ph=Oe(()=>{gm=0,Yd=1,vm=2,oo=1,bm=2,ra=3,Ls=0,Hn=1,gi=2,cs=0,aa=1,Ds=2,jd=3,Zd=4,xm=5,dr=100,_m=101,ym=102,Mm=103,Sm=104,wm=200,Tm=201,Am=202,Em=203,Jd=204,Kd=205,Cm=206,$m=207,Rm=208,Im=209,Pm=210,Lm=211,Dm=212,Nm=213,Fm=214,Wl=0,ql=1,Xl=2,Zr=3,Yl=4,jl=5,Zl=6,Jl=7,Qd=0,Um=1,Om=2,Yi=0,eh=1,th=2,nh=3,ih=4,sh=5,rh=6,ah=7,oh=300,us=301,Ns=302,lo=303,co=304,Kl=1e3,Gi=1001,Ql=1002,Kt=1003,Mc=1004,lh=1005,Vn=1006,km=1007,hr=1008,ci=1009,ch=1010,uh=1011,oa=1012,Sc=1013,Ii=1014,Zn=1015,Sn=1016,wc=1017,Tc=1018,pr=1020,dh=35902,hh=35899,ph=1021,fh=1022,ui=1023,Wi=1026,ji=1027,mh=1028,Ac=1029,Fs=1030,Ec=1031,Cc=1033,uo=33776,ho=33777,po=33778,fo=33779,$c=35840,Rc=35841,Ic=35842,Pc=35843,Lc=36196,Dc=37492,Nc=37496,Fc=37488,Uc=37489,mo=37490,Oc=37491,kc=37808,Bc=37809,zc=37810,Vc=37811,Gc=37812,Hc=37813,Wc=37814,qc=37815,Xc=37816,Yc=37817,jc=37818,Zc=37819,Jc=37820,Kc=37821,Qc=36492,eu=36494,tu=36495,nu=36283,iu=36284,go=36285,su=36286,Ga=2300,ec=2301,Gl=2302,zd=2303,Vd=2400,Gd=2401,Hd=2402,Bm=3200,gh=0,zm=1,ds="",oi="srgb",rr="srgb-linear",Ha="linear",Gt="srgb",Hl=7680,Vm=519,Gm=512,Hm=513,Wm=514,vh=515,qm=516,Xm=517,bh=518,xh=519,Ym=35044,_h="300 es",mi=2e3,Wa=2001;pb={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pb.Float16Array=Float16Array);Hf={},Jr=null;Km={[Wl]:Wl,[Xl]:Zl,[Yl]:Yl,[Zr]:jl,[ql]:ql,[Zl]:Xl,[Jl]:Jl,[jl]:Zr},qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=Math.PI/180,tc=180/Math.PI;Eh=class Eh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eh.prototype.isVector2=!0;et=Eh,Xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],m=r[a+1],f=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==m||u!==f){let p=l*d+c*m+u*f+h*x;p<0&&(d=-d,m=-m,f=-f,x=-x,p=-p);let v=1-o;if(p<.9995){let w=Math.acos(p),$=Math.sin(w);v=Math.sin(v*w)/$,o=Math.sin(o*w)/$,l=l*v+d*o,c=c*v+m*o,u=u*v+f*o,h=h*v+x*o}else{l=l*v+d*o,c=c*v+m*o,u=u*v+f*o,h=h*v+x*o;let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],m=r[a+2],f=r[a+3];return e[t]=o*f+u*h+l*m-c*d,e[t+1]=l*f+u*d+c*h-o*m,e[t+2]=c*f+u*m+o*d-l*h,e[t+3]=u*f-o*h-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),m=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*m*f,this._y=c*m*h-d*u*f,this._z=c*u*f+d*m*h,this._w=c*u*h-d*m*f;break;case"YXZ":this._x=d*u*h+c*m*f,this._y=c*m*h-d*u*f,this._z=c*u*f-d*m*h,this._w=c*u*h+d*m*f;break;case"ZXY":this._x=d*u*h-c*m*f,this._y=c*m*h+d*u*f,this._z=c*u*f+d*m*h,this._w=c*u*h-d*m*f;break;case"ZYX":this._x=d*u*h-c*m*f,this._y=c*m*h+d*u*f,this._z=c*u*f-d*m*h,this._w=c*u*h+d*m*f;break;case"YZX":this._x=d*u*h+c*m*f,this._y=c*m*h+d*u*f,this._z=c*u*f-d*m*h,this._w=c*u*h-d*m*f;break;case"XZY":this._x=d*u*h-c*m*f,this._y=c*m*h-d*u*f,this._z=c*u*f+d*m*h,this._w=c*u*h+d*m*f;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>h){let m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>h){let m=2*Math.sqrt(1+o-i-h);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ch=class Ch{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _d.copy(this).projectOnVector(e),this.sub(_d)}reflect(e){return this.sub(_d.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ch.prototype.isVector3=!0;J=Ch,_d=new J,Wf=new Xi,$h=class $h{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],m=i[5],f=i[8],x=s[0],p=s[3],v=s[6],w=s[1],$=s[4],_=s[7],S=s[2],A=s[5],g=s[8];return r[0]=a*x+o*w+l*S,r[3]=a*p+o*$+l*A,r[6]=a*v+o*_+l*g,r[1]=c*x+u*w+h*S,r[4]=c*p+u*$+h*A,r[7]=c*v+u*_+h*g,r[2]=d*x+m*w+f*S,r[5]=d*p+m*$+f*A,r[8]=d*v+m*_+f*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,m=c*r-a*l,f=t*h+i*d+s*m;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yd.makeScale(e,t)),this}rotate(e){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yd.makeRotation(-e)),this}translate(e,t){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$h.prototype.isMatrix3=!0;rt=$h,yd=new rt,qf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Mt=bb();nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fr===void 0&&(Fr=qa("canvas")),Fr.width=e.width,Fr.height=e.height;let s=Fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(os(t[i]/255)*255):t[i]=os(t[i]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xb=0,Kr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=vo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Md(s[a].image)):r.push(Md(s[a]))}else r=Md(s);i.url=r}return t||(e.images[this.uuid]=i),i}};_b=0,Sd=new J,jn=class n extends qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,s=Gi,r=Vn,a=hr,o=ui,l=ci,c=n.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=vo(),this.name="",this.source=new Kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sd).x}get height(){return this.source.getSize(Sd).y}get depth(){return this.source.getSize(Sd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kl:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kl:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=oh;jn.DEFAULT_ANISOTROPY=1;Rh=class Rh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],f=l[9],x=l[2],p=l[6],v=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(f-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(f+p)<.1&&Math.abs(c+m+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let $=(c+1)/2,_=(m+1)/2,S=(v+1)/2,A=(u+d)/4,g=(h+x)/4,y=(f+p)/4;return $>_&&$>S?$<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt($),s=A/i,r=g/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=y/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=g/r,s=y/r),this.set(i,s,r,t),this}let w=Math.sqrt((p-f)*(p-f)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(p-f)/w,this.y=(h-x)/w,this.z=(d-u)/w,this.w=Math.acos((c+m+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rh.prototype.isVector4=!0;Qt=Rh,ic=class extends qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Kr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends ic{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xa=class extends jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},sc=class extends jn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yc=class yc{constructor(e,t,i,s,r,a,o,l,c,u,h,d,m,f,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,m,f,x,p)}set(e,t,i,s,r,a,o,l,c,u,h,d,m,f,x,p){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=u,v[10]=h,v[14]=d,v[3]=m,v[7]=f,v[11]=x,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ur.setFromMatrixColumn(e,0).length(),r=1/Ur.setFromMatrixColumn(e,1).length(),a=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,m=a*h,f=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+f*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=f+m*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,m=l*h,f=c*u,x=c*h;t[0]=d+x*o,t[4]=f*o-m,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-f,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,m=l*h,f=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=f+m*o,t[1]=m+f*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,m=a*h,f=o*u,x=o*h;t[0]=l*u,t[4]=f*c-m,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=m*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*c,f=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=f*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+f,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,m=a*c,f=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=m*h-f,t[2]=f*h-m,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yb,e,Mb)}lookAt(e,t,i){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ss.crossVectors(i,ri),Ss.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ss.crossVectors(i,ri)),Ss.normalize(),gl.crossVectors(ri,Ss),s[0]=Ss.x,s[4]=gl.x,s[8]=ri.x,s[1]=Ss.y,s[5]=gl.y,s[9]=ri.y,s[2]=Ss.z,s[6]=gl.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],m=i[13],f=i[2],x=i[6],p=i[10],v=i[14],w=i[3],$=i[7],_=i[11],S=i[15],A=s[0],g=s[4],y=s[8],I=s[12],M=s[1],P=s[5],E=s[9],T=s[13],F=s[2],k=s[6],B=s[10],W=s[14],Z=s[3],q=s[7],G=s[11],te=s[15];return r[0]=a*A+o*M+l*F+c*Z,r[4]=a*g+o*P+l*k+c*q,r[8]=a*y+o*E+l*B+c*G,r[12]=a*I+o*T+l*W+c*te,r[1]=u*A+h*M+d*F+m*Z,r[5]=u*g+h*P+d*k+m*q,r[9]=u*y+h*E+d*B+m*G,r[13]=u*I+h*T+d*W+m*te,r[2]=f*A+x*M+p*F+v*Z,r[6]=f*g+x*P+p*k+v*q,r[10]=f*y+x*E+p*B+v*G,r[14]=f*I+x*T+p*W+v*te,r[3]=w*A+$*M+_*F+S*Z,r[7]=w*g+$*P+_*k+S*q,r[11]=w*y+$*E+_*B+S*G,r[15]=w*I+$*T+_*W+S*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],m=e[14],f=e[3],x=e[7],p=e[11],v=e[15],w=l*m-c*d,$=o*m-c*h,_=o*d-l*h,S=a*m-c*u,A=a*d-l*u,g=a*h-o*u;return t*(x*w-p*$+v*_)-i*(f*w-p*S+v*A)+s*(f*$-x*S+v*g)-r*(f*_-x*A+p*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],m=e[11],f=e[12],x=e[13],p=e[14],v=e[15],w=t*o-i*a,$=t*l-s*a,_=t*c-r*a,S=i*l-s*o,A=i*c-r*o,g=s*c-r*l,y=u*x-h*f,I=u*p-d*f,M=u*v-m*f,P=h*p-d*x,E=h*v-m*x,T=d*v-m*p,F=w*T-$*E+_*P+S*M-A*I+g*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return e[0]=(o*T-l*E+c*P)*k,e[1]=(s*E-i*T-r*P)*k,e[2]=(x*g-p*A+v*S)*k,e[3]=(d*A-h*g-m*S)*k,e[4]=(l*M-a*T-c*I)*k,e[5]=(t*T-s*M+r*I)*k,e[6]=(p*_-f*g-v*$)*k,e[7]=(u*g-d*_+m*$)*k,e[8]=(a*E-o*M+c*y)*k,e[9]=(i*M-t*E-r*y)*k,e[10]=(f*A-x*_+v*w)*k,e[11]=(h*_-u*A-m*w)*k,e[12]=(o*I-a*P-l*y)*k,e[13]=(t*P-i*I+s*y)*k,e[14]=(x*$-f*S-p*w)*k,e[15]=(u*S-h*$+d*w)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,m=r*u,f=r*h,x=a*u,p=a*h,v=o*h,w=l*c,$=l*u,_=l*h,S=i.x,A=i.y,g=i.z;return s[0]=(1-(x+v))*S,s[1]=(m+_)*S,s[2]=(f-$)*S,s[3]=0,s[4]=(m-_)*A,s[5]=(1-(d+v))*A,s[6]=(p+w)*A,s[7]=0,s[8]=(f+$)*g,s[9]=(p-w)*g,s[10]=(1-(d+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),l=Ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ti.copy(this);let c=1/a,u=1/o,h=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=mi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===mi)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Wa)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=mi,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),m=-(i+s)/(i-s),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===mi)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===Wa)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};yc.prototype.isMatrix4=!0;tn=yc,Ur=new J,Ti=new tn,yb=new J(0,0,0),Mb=new J(1,1,1),Ss=new J,gl=new J,ri=new J,Yf=new tn,jf=new Xi,Es=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jf.setFromEuler(this),this.setFromQuaternion(jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";Ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sb=0,Zf=new J,Or=new Xi,ns=new tn,vl=new J,ka=new J,wb=new J,Tb=new Xi,Jf=new J(1,0,0),Kf=new J(0,1,0),Qf=new J(0,0,1),em={type:"added"},Ab={type:"removed"},kr={type:"childadded",child:null},wd={type:"childremoved",child:null},Td=!0,Ad=!0,Ri=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new Es,i=new Xi,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tn},normalMatrix:{value:new rt}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=Td,this.matrixWorldAutoUpdate=Ad,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Jf,e)}rotateY(e){return this.rotateOnAxis(Kf,e)}rotateZ(e){return this.rotateOnAxis(Qf,e)}translateOnAxis(e,t){return Zf.copy(e).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jf,e)}translateY(e){return this.translateOnAxis(Kf,e)}translateZ(e){return this.translateOnAxis(Qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vl.copy(e):vl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(ka,vl,this.up):ns.lookAt(vl,ka,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(ns),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(em),kr.child=e,this.dispatchEvent(kr),kr.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ab),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(em),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,wb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Tb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),m=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Td}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Td=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ad}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ad=e}};Ri.DEFAULT_UP=new J(0,1,0);sr=class extends Ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eb={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),v=this._getHandJoint(c,x);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,f=.005;c.inputState.pinching&&d>m+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Eb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new sr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Qs={h:0,s:0,l:0};lt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Mt.workingColorSpace){if(e=mb(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ed(a,r,e+1/3),this.g=Ed(a,r,e),this.b=Ed(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=oi){function i(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){let i=Qm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return Mt.workingToColorSpace(Ln.copy(this),e),Math.round(Ct(Ln.r*255,0,255))*65536+Math.round(Ct(Ln.g*255,0,255))*256+Math.round(Ct(Ln.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Ln.copy(this),t);let i=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=oi){Mt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,i=Ln.g,s=Ln.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Qs),Ai.s===0&&(Ai.h=Qs.h),Qs.s===0&&(Qs.h=Ai.h);let i=xd(Ai.h,Qs.h,t),s=xd(Ai.s,Qs.s,t),r=xd(Ai.l,Qs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new lt;lt.NAMES=Qm;ja=class extends Ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new J,is=new J,Cd=new J,ss=new J,Br=new J,zr=new J,tm=new J,$d=new J,Rd=new J,Id=new J,Pd=new Qt,Ld=new Qt,Dd=new Qt,Za=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ei.subVectors(s,t),is.subVectors(i,t),Cd.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(is),l=Ei.dot(Cd),c=is.dot(is),u=is.dot(Cd),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(c*l-o*u)*d,f=(a*u-o*l)*d;return r.set(1-m-f,f,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(a,ss.y),l.addScaledVector(o,ss.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Pd.setScalar(0),Ld.setScalar(0),Dd.setScalar(0),Pd.fromBufferAttribute(e,t),Ld.fromBufferAttribute(e,i),Dd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pd,r.x),a.addScaledVector(Ld,r.y),a.addScaledVector(Dd,r.z),a}static isFrontFacing(e,t,i,s){return Ei.subVectors(i,t),is.subVectors(e,t),Ei.cross(is).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ei.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Br.subVectors(s,i),zr.subVectors(r,i),$d.subVectors(e,i);let l=Br.dot($d),c=zr.dot($d);if(l<=0&&c<=0)return t.copy(i);Rd.subVectors(e,s);let u=Br.dot(Rd),h=zr.dot(Rd);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Br,a);Id.subVectors(e,r);let m=Br.dot(Id),f=zr.dot(Id);if(f>=0&&m<=f)return t.copy(r);let x=m*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(zr,o);let p=u*f-m*h;if(p<=0&&h-u>=0&&m-f>=0)return tm.subVectors(r,s),o=(h-u)/(h-u+(m-f)),t.copy(s).addScaledVector(tm,o);let v=1/(p+x+d);return a=x*v,o=d*v,t.copy(i).addScaledVector(Br,a).addScaledVector(zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cs=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bl.copy(i.boundingBox)),bl.applyMatrix4(e.matrixWorld),this.union(bl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ba),xl.subVectors(this.max,Ba),Vr.subVectors(e.a,Ba),Gr.subVectors(e.b,Ba),Hr.subVectors(e.c,Ba),!Nd(Cb,Vr,Gr,Hr,xl)))return!1;ws.subVectors(Gr,Vr),Ts.subVectors(Hr,Gr),er.subVectors(Vr,Hr);let t=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-er.z,er.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,er.z,0,-er.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-er.y,er.x,0];return Nd(t,Vr,Gr,Hr,xl)?(_l.crossVectors(ws,Ts),t=[_l.x,_l.y,_l.z],Nd(t,Vr,Gr,Hr,xl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new J,new J,new J,new J,new J,new J,new J,new J],Ci=new J,bl=new Cs,Vr=new J,Gr=new J,Hr=new J,ws=new J,Ts=new J,er=new J,Ba=new J,xl=new J,_l=new J,tr=new J,Cb=[1,0,0,0,1,0,0,0,1];hn=new J,yl=new et,$b=0,yn=class extends qi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$b++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ym,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?Mh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gb(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vb(e,this.array)}},Ja=class extends yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ka=class extends yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Mn=class extends yn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Rb=new Cs,za=new J,Fd=new J,ar=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Rb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(Fd)),this.expandByPoint(za.copy(e.center).sub(Fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ib=0,fi=new tn,Ud=new Ri,Wr=new J,ai=new Cs,Va=new Cs,zi=new J,Ml=new J,Sl=new J,Gn=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hb(e)?Ka:Ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return Ud.lookAt(e),Ud.updateMatrix(),this.applyMatrix4(Ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Ml.addVectors(this.boundingBox.min,ai.min),Sl.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Ml),this.boundingBox.expandByPoint(Sl)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(Ml.addVectors(ai.min,Va.min),Sl.addVectors(ai.max,Va.max),ai.expandByPoint(Ml),ai.expandByPoint(Sl)):(ai.expandByPoint(Va.min),ai.expandByPoint(Va.max))}ai.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)zi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)zi.fromBufferAttribute(o,c),l&&(Wr.fromBufferAttribute(e,c),zi.add(Wr)),s=Math.max(s,i.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new J,l[I]=new J;let u=new J,h=new J,d=new J,m=new et,f=new et,x=new et,p=new J,v=new J;function w(I,M,P){c[I]=c[M]=c[P]=1,u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,P),m.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),x.fromBufferAttribute(r,P),h.sub(u),d.sub(u),f.sub(m),x.sub(m);let E=1/(f.x*x.y-x.x*f.y);isFinite(E)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(E),v.copy(d).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(E),o[I].add(p),o[M].add(p),o[P].add(p),l[I].add(v),l[M].add(v),l[P].add(v))}let $=this.groups;$.length===0&&($=[{start:0,count:e.count}]);for(let I=0,M=$.length;I<M;++I){let P=$[I],E=P.start,T=P.count;for(let F=E,k=Math.min(e.count,E+T);F<k;F+=3)w(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new J,S=new J,A=new J,g=new J;function y(I){A.fromBufferAttribute(s,I),g.copy(A);let M=o[I];_.copy(M),_.sub(A.multiplyScalar(A.dot(M))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),S.crossVectors(g,M);let E=S.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,E)}for(let I=0,M=i.count;I<M;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,c=new J,u=new J,h=new J;if(e)for(let d=0,m=e.count;d<m;d+=3){let f=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zi.fromBufferAttribute(e,t),zi.normalize(),e.setXYZ(t,zi.x,zi.y,zi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),m=0,f=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let v=0;v<u;v++)d[f++]=c[m++]}return new yn(d,u,h)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],m=e(d,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Od=new J,Pb=new J,Lb=new rt,$i=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Od.subVectors(i,t).cross(Pb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Od),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lb.getNormalMatrix(e),s=this.coplanarPoint(Od).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Db=0,$s=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=vo(),this.name="",this.type="Material",this.blending=aa,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jd,this.blendDst=Kd,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hl,this.stencilZFail=Hl,this.stencilZPass=Hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new $i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},as=new J,kd=new J,wl=new J,Tl=new J,Qa=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){kd.copy(e).add(t).multiplyScalar(.5),wl.copy(t).sub(e).normalize(),Tl.copy(this.origin).sub(kd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wl),o=Tl.dot(this.direction),l=-Tl.dot(wl),c=Tl.lengthSq(),u=Math.abs(1-a*a),h,d,m,f;if(u>0)if(h=a*l-o,d=a*o-l,f=r*u,h>=0)if(d>=-f)if(d<=f){let x=1/u;h*=x,d*=x,m=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;else d<=-f?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=f?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kd).addScaledVector(wl,d),m}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,m=e.z-a.z,f=t.x-a.x,x=t.y-a.y,p=t.z-a.z,v=i.x-a.x,w=i.y-a.y,$=i.z-a.z,_=Math.abs(l),S=Math.abs(c),A=Math.abs(u),g,y,I,M,P,E,T,F,k,B,W,Z;if(_>=S&&_>=A?(I=l,E=h,k=f,Z=v,l>=0?(g=c,y=u,M=d,P=m,T=x,F=p,B=w,W=$):(g=u,y=c,M=m,P=d,T=p,F=x,B=$,W=w)):S>=A?(I=c,E=d,k=x,Z=w,c>=0?(g=u,y=l,M=m,P=h,T=p,F=f,B=$,W=v):(g=l,y=u,M=h,P=m,T=f,F=p,B=v,W=$)):(I=u,E=m,k=p,Z=$,u>=0?(g=l,y=c,M=h,P=d,T=f,F=x,B=v,W=w):(g=c,y=l,M=d,P=h,T=x,F=f,B=w,W=v)),I===0)return null;let q=g/I,G=y/I,te=1/I,me=M-q*E,le=P-G*E,D=T-q*k,U=F-G*k,K=B-q*Z,ge=W-G*Z,oe=K*U-ge*D,De=me*ge-le*K,Ke=D*le-U*me;if(s){if(oe<0||De<0||Ke<0)return null}else if((oe<0||De<0||Ke<0)&&(oe>0||De>0||Ke>0))return null;let $e=oe+De+Ke;if($e===0)return null;let qe=te*(oe*E+De*k+Ke*Z);return($e>0?qe<0:qe>0)?null:this.at(qe/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ea=class extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=Qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nm=new tn,nr=new Qa,Al=new ar,im=new J,El=new J,Cl=new J,$l=new J,sm=new J,rm=new J,am=new J,Rl=new et,Il=new et,Pl=new et,Bd=new Qt,Ll=new Qt,om=new J,Dl=new J,Dn=class extends Ri{constructor(e=new Gn,t=new ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ll.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Bd.fromBufferAttribute(a[c],t),o?Ll.addScaledVector(Bd,h):Ll.addScaledVector(Bd.sub(i),h))}i.add(Ll)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(Al.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Al,im)===null||nr.origin.distanceToSquared(im)>(e.far-e.near)**2))&&(nm.copy(r).invert(),nr.copy(e.ray).applyMatrix4(nm),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let p=d[f],v=a[p.materialIndex],w=Math.max(p.start,m.start),$=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let _=w,S=$;_<S;_+=3){let A=o.getX(_),g=o.getX(_+1),y=o.getX(_+2);s=Nl(this,v,e,i,c,u,h,A,g,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let f=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=f,v=x;p<v;p+=3){let w=o.getX(p),$=o.getX(p+1),_=o.getX(p+2);s=Nl(this,a,e,i,c,u,h,w,$,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let p=d[f],v=a[p.materialIndex],w=Math.max(p.start,m.start),$=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let _=w,S=$;_<S;_+=3){let A=_,g=_+1,y=_+2;s=Nl(this,v,e,i,c,u,h,A,g,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let f=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=f,v=x;p<v;p+=3){let w=p,$=p+1,_=p+2;s=Nl(this,a,e,i,c,u,h,w,$,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};ta=class extends jn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Kt,u=Kt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},or=class extends yn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ir=new ar,Fb=new et(.5,.5),Fl=new J,lr=class{constructor(e=new $i,t=new $i,i=new $i,s=new $i,r=new $i,a=new $i){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],m=r[7],f=r[8],x=r[9],p=r[10],v=r[11],w=r[12],$=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-a,m-u,v-f,S-w).normalize(),s[1].setComponents(c+a,m+u,v+f,S+w).normalize(),s[2].setComponents(c+o,m+h,v+x,S+$).normalize(),s[3].setComponents(c-o,m-h,v-x,S-$).normalize(),i)s[4].setComponents(l,d,p,_).normalize(),s[5].setComponents(c-l,m-d,v-p,S-_).normalize();else if(s[4].setComponents(c-l,m-d,v-p,S-_).normalize(),t===mi)s[5].setComponents(c+l,m+d,v+p,S+_).normalize();else if(t===Wa)s[5].setComponents(l,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=Fb.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fl.x=s.normal.x>0?e.max.x:e.min.x,Fl.y=s.normal.y>0?e.max.y:e.min.y,Fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lm=new tn,rc=class n{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];lm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new lr),i[s].setFromProjectionMatrix(lm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new lr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},ac=class extends $s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cm=new tn,Wd=new Qa,Ul=new ar,Ol=new J,cr=class extends Ri{constructor(e=new Gn,t=new ac){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(s),Ul.radius+=r,e.ray.intersectsSphere(Ul)===!1)return;cm.copy(s).invert(),Wd.copy(e.ray).applyMatrix4(cm);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let f=d,x=m;f<x;f++){let p=c.getX(f);Ol.fromBufferAttribute(h,p),um(Ol,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let f=d,x=m;f<x;f++)Ol.fromBufferAttribute(h,f),um(Ol,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};eo=class extends jn{constructor(e=[],t=us,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ls=class extends jn{constructor(e,t,i=Ii,s,r,a,o=Kt,l=Kt,c,u=Wi,h=1){if(u!==Wi&&u!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},to=class extends ls{constructor(e,t=Ii,i=us,s,r,a=Kt,o=Kt,l,c=Wi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},no=class extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},na=class n extends Gn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,m=0;f("z","y","x",-1,-1,i,t,e,a,r,0),f("z","y","x",1,-1,i,t,-e,a,r,1),f("x","z","y",1,1,e,i,t,s,a,2),f("x","z","y",1,-1,e,i,-t,s,a,3),f("x","y","z",1,-1,e,t,i,s,r,4),f("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mn(c,3)),this.setAttribute("normal",new Mn(u,3)),this.setAttribute("uv",new Mn(h,2));function f(x,p,v,w,$,_,S,A,g,y,I){let M=_/g,P=S/y,E=_/2,T=S/2,F=A/2,k=g+1,B=y+1,W=0,Z=0,q=new J;for(let G=0;G<B;G++){let te=G*P-T;for(let me=0;me<k;me++){let le=me*M-E;q[x]=le*w,q[p]=te*$,q[v]=F,c.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[v]=A>0?1:-1,u.push(q.x,q.y,q.z),h.push(me/g),h.push(1-G/y),W+=1}}for(let G=0;G<y;G++)for(let te=0;te<g;te++){let me=d+te+k*G,le=d+te+k*(G+1),D=d+(te+1)+k*(G+1),U=d+(te+1)+k*G;l.push(me,le,U),l.push(le,D,U),Z+=6}o.addGroup(m,Z,I),m+=Z,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ur=class n extends Gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,m=[],f=[],x=[],p=[];for(let v=0;v<u;v++){let w=v*d-a;for(let $=0;$<c;$++){let _=$*h-r;f.push(_,-w,0),x.push(0,0,1),p.push($/o),p.push(1-v/l)}}for(let v=0;v<l;v++)for(let w=0;w<o;w++){let $=w+c*v,_=w+c*(v+1),S=w+1+c*(v+1),A=w+1+c*v;m.push($,_,A),m.push(_,S,A)}this.setIndex(m),this.setAttribute("position",new Mn(f,3)),this.setAttribute("normal",new Mn(x,3)),this.setAttribute("uv",new Mn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};mr={clone:fr,merge:Nn},Ob=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ob,this.fragmentShader=kb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Ub(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new lt().setHex(s.value);break;case"v2":this.uniforms[i].value=new et().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new tn().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oc=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},lc=class extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Rs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vd,endingEnd:Vd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gd:r=e,o=2*t-i;break;case Hd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gd:a=e,l=2*i-t;break;case Hd:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,f=(i-t)/(s-t),x=f*f,p=x*f,v=-d*p+2*d*x-d*f,w=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*f+1,$=(-1-m)*p+(1.5+m)*x+.5*f,_=m*p-m*x;for(let S=0;S!==o;++S)r[S]=v*a[u+S]+w*a[c+S]+$*a[l+S]+_*a[h+S];return r}},dc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},hc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pc=class extends Rs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let f=(i-t)/(s-t),x=1-f;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*f;return r}let d=o*2,m=e-1;for(let f=0;f!==o;++f){let x=a[c+f],p=a[l+f],v=m*d+f*2,w=h[v],$=h[v+1],_=e*d+f*2,S=u[_],A=u[_+1],g=zb(i,t,w,S,s);r[f]=eg(g,x,$,A,p)}return r}};li=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),kl(e.settings)&&(i.settings={inTangents:qr(e.settings.inTangents,Array),outTangents:qr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ga:t=this.InterpolantFactoryMethodDiscrete;break;case ec:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break;case zd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return st("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Gl;case this.InterpolantFactoryMethodBezier:return zd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;kl(this.settings)&&(hm(this.settings.inTangents,e),hm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;kl(this.settings)&&(pm(this.settings.inTangents,e),pm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){nt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&fb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,m=h+i;for(let f=0;f!==i;++f){let x=t[h+f];if(x!==t[d+f]||x!==t[m+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let m=0;m!==i;++m)t[d+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=ec;Is=class extends li{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Ga;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;fc=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};fc.prototype.ValueTypeName="color";mc=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};mc.prototype.ValueTypeName="number";gc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Xi.slerpFlat(r,0,a,c-o,a,c,l);return r}},io=class extends li{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;Ps=class extends li{constructor(e,t,i){super(e,t,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ga;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;vc=class extends li{constructor(e,t,i,s){super(e,t,i,s)}};vc.prototype.ValueTypeName="vector";bc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let m=c[h],f=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tg=new bc,xc=class{constructor(e){this.manager=e!==void 0?e:tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";Bl=new J,zl=new Xi,Vi=new J,so=class extends Ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bl,zl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,zl,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Bl,zl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,zl,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},As=new J,fm=new et,mm=new et,zn=class extends so{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(bd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,fm,mm),t.subVectors(mm,fm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bd*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ia=class extends so{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ro=class extends Gn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Xr=-90,Yr=1,sa=class extends Ri{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(Xr,Yr,e,t);s.layers=this.layers,this.add(s);let r=new zn(Xr,Yr,e,t);r.layers=this.layers,this.add(r);let a=new zn(Xr,Yr,e,t);a.layers=this.layers,this.add(a);let o=new zn(Xr,Yr,e,t);o.layers=this.layers,this.add(o);let l=new zn(Xr,Yr,e,t);l.layers=this.layers,this.add(l);let c=new zn(Xr,Yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},_c=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ao=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Vb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};wh="\\[\\]\\.:\\/",Gb=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",Hb="[^"+wh.replace("\\.","")+"]",Wb=/((?:WC+[\/:])*)/.source.replace("WC",Th),qb=/(WCOD+)?/.source.replace("WCOD",Hb),Xb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),Yb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),jb=new RegExp("^"+Wb+qb+Xb+Yb+"$"),Zb=["material","materials","bones","map"],Vl=["__proto__","constructor","prototype"],qd=class{constructor(e,t,i){let s=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gb,"")}static parseTrackName(e){let t=jb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vl.includes(i)||Vl.includes(t.objectIndex)||Vl.includes(s)||Vl.includes(r)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=qd;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Gw=new Float32Array(1),Ih=class Ih{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Ih.prototype.isMatrix2=!0;Xd=Ih;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Sg(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qb(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,u,h),l.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let m=0;for(let f=1;f<d.length;f++){let x=d[m],p=d[f];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,d[m]=p)}d.length=m+1;for(let f=0,x=d.length;f<x;f++){let p=d[f];n.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}function cu(n,e,t){return new _o(n,{minFilter:hr,generateMipmaps:e,type:Sn,colorSpace:rr,depthBuffer:t})}function ca(n,e,t){return new ln({name:n,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Hn,blending:cs,depthTest:!1,depthWrite:!1})}function ng(n){return ca(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ig(n){return ca(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ny(){return ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Uy(n,e,t,i,s,r){let a=new lt(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,m=new WeakMap,f=null;function x(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){let g=A.mapping;(g===us||g===Ns||g===lo||g===co)&&S.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=p(S):A=e.get(A)}return A}function p(S){let A=S.background,g=m.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(S,g));let y=S.backgroundBlurriness;if(g.texture!==A||g.version!==A.pmremVersion||g.blurriness!==y){let I=A.image;if(!(I&&(A.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;f===null&&(f=new Nh(n)),g.renderTarget=f.fromTexture(A,y,g.renderTarget),g.texture!==A&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),A.addEventListener("dispose",g.onTextureDispose),g.texture=A),g.version=A.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function v(S){let A=!1,g=x(S);g===null?$(a,o):g&&g.isColor&&($(g,1),A=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(S,A){let g=x(A);g&&g.isCubeTexture?(c===void 0&&(c=new Dn(new na(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:fr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(A.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wg),c.material.toneMapped=Mt.getTransfer(g.colorSpace)!==Gt,(u!==g||h!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Dn(new ur(2,2),new ln({name:"BackgroundMaterial",uniforms:fr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(g.colorSpace)!==Gt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function $(S,A){S.getRGB(au,Sh(n)),t.buffers.color.setClear(au.r,au.g,au.b,A,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(S,A=1){a.set(S),o=A,$(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,$(a,o)},render:v,addToRenderList:w,dispose:_}}function Oy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(P,E,T,F,k){let B=!1,W=h(P,F,T,E);r!==W&&(r=W,c(r.object)),B=m(P,F,T,k),B&&f(P,F,T,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(P,E,T,F),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function h(P,E,T,F){let k=F.wireframe===!0,B=i[E.id];B===void 0&&(B={},i[E.id]=B);let W=P.isInstancedMesh===!0?P.id:0,Z=B[W];Z===void 0&&(Z={},B[W]=Z);let q=Z[T.id];q===void 0&&(q={},Z[T.id]=q);let G=q[k];return G===void 0&&(G=d(l()),q[k]=G),G}function d(P){let E=[],T=[],F=[];for(let k=0;k<t;k++)E[k]=0,T[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:T,attributeDivisors:F,object:P,attributes:{},index:null}}function m(P,E,T,F){let k=r.attributes,B=E.attributes,W=0,Z=T.getAttributes();for(let q in Z)if(Z[q].location>=0){let te=k[q],me=B[q];if(me===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(me=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(me=P.instanceColor)),te===void 0||te.attribute!==me||me&&te.data!==me.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function f(P,E,T,F){let k={},B=E.attributes,W=0,Z=T.getAttributes();for(let q in Z)if(Z[q].location>=0){let te=B[q];te===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(te=P.instanceColor));let me={};me.attribute=te,te&&te.data&&(me.data=te.data),k[q]=me,W++}r.attributes=k,r.attributesNum=W,r.index=F}function x(){let P=r.newAttributes;for(let E=0,T=P.length;E<T;E++)P[E]=0}function p(P){v(P,0)}function v(P,E){let T=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;T[P]=1,F[P]===0&&(n.enableVertexAttribArray(P),F[P]=1),k[P]!==E&&(n.vertexAttribDivisor(P,E),k[P]=E)}function w(){let P=r.newAttributes,E=r.enabledAttributes;for(let T=0,F=E.length;T<F;T++)E[T]!==P[T]&&(n.disableVertexAttribArray(T),E[T]=0)}function $(P,E,T,F,k,B,W){W===!0?n.vertexAttribIPointer(P,E,T,k,B):n.vertexAttribPointer(P,E,T,F,k,B)}function _(P,E,T,F){x();let k=F.attributes,B=T.getAttributes(),W=E.defaultAttributeValues;for(let Z in B){let q=B[Z];if(q.location>=0){let G=k[Z];if(G===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let te=G.normalized,me=G.itemSize,le=e.get(G);if(le===void 0)continue;let D=le.buffer,U=le.type,K=le.bytesPerElement,ge=U===n.INT||U===n.UNSIGNED_INT||G.gpuType===Sc;if(G.isInterleavedBufferAttribute){let oe=G.data,De=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Ke=G.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let $e=0;$e<q.locationSize;$e++)v(q.location+$e,oe.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let $e=0;$e<q.locationSize;$e++)p(q.location+$e);n.bindBuffer(n.ARRAY_BUFFER,D);for(let $e=0;$e<q.locationSize;$e++)$(q.location+$e,me/q.locationSize,U,te,De*K,(Ke+me/q.locationSize*$e)*K,ge)}else{if(G.isInstancedBufferAttribute){for(let oe=0;oe<q.locationSize;oe++)v(q.location+oe,G.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let oe=0;oe<q.locationSize;oe++)p(q.location+oe);n.bindBuffer(n.ARRAY_BUFFER,D);for(let oe=0;oe<q.locationSize;oe++)$(q.location+oe,me/q.locationSize,U,te,me*K,me/q.locationSize*oe*K,ge)}}else if(W!==void 0){let te=W[Z];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(q.location,te);break;case 3:n.vertexAttrib3fv(q.location,te);break;case 4:n.vertexAttrib4fv(q.location,te);break;default:n.vertexAttrib1fv(q.location,te)}}}}w()}function S(){I();for(let P in i){let E=i[P];for(let T in E){let F=E[T];for(let k in F){let B=F[k];for(let W in B)u(B[W].object),delete B[W];delete F[k]}}delete i[P]}}function A(P){if(i[P.id]===void 0)return;let E=i[P.id];for(let T in E){let F=E[T];for(let k in F){let B=F[k];for(let W in B)u(B[W].object),delete B[W];delete F[k]}}delete i[P.id]}function g(P){for(let E in i){let T=i[E];for(let F in T){let k=T[F];if(k[P.id]===void 0)continue;let B=k[P.id];for(let W in B)u(B[W].object),delete B[W];delete k[P.id]}}}function y(P){for(let E in i){let T=i[E],F=P.isInstancedMesh===!0?P.id:0,k=T[F];if(k!==void 0){for(let B in k){let W=k[B];for(let Z in W)u(W[Z].object),delete W[Z];delete k[B]}delete T[F],Object.keys(T).length===0&&delete i[E]}}}function I(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function ky(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function By(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ui&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ci&&g!==Zn&&!y&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(st("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),$=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:w,maxVaryings:$,maxFragmentUniforms:_,maxSamples:S,samples:A}}function zy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new $i,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||s;return s=d,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let f=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,v=n.get(h);if(!s||f===null||f.length===0||r&&!p)r?u(null):c();else{let w=r?0:i,$=w*4,_=v.clippingState||null;l.value=_,_=u(f,d,$,m);for(let S=0;S!==$;++S)_[S]=t[S];v.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,m,f){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,f!==!0||p===null){let v=m+x*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<v)&&(p=new Float32Array(v));for(let $=0,_=m;$!==x;++$,_+=4)a.copy(h[$]).applyMatrix4(w,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Xy(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tg}u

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
	`)}function Yy(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ag}},`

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
	`)}function jy(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gy}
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
	`)}function Zy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===lo||m===co)if(e.has(d)){let f=e.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new _o(f.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,f=m===lo||m===co,x=m===us||m===Ns;if(f||x){let p=t.get(d),v=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new uu(n)),p=f?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let w=d.image;return f&&w&&w.height>0||x&&w&&l(w)?(i===null&&(i=new uu(n)),p=f?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,m){return m===lo?d.mapping=us:m===co&&(d.mapping=Ns),d}function l(d){let m=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&m++;return m===f}function c(d){let m=d.target;m.removeEventListener("dispose",c);let f=e.get(m);f!==void 0&&(e.delete(m),f.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let f=t.get(m);f!==void 0&&(t.delete(m),f.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Jy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function Ky(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let x=r.get(f);x&&(e.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(f){let x=f.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function h(f){let x=f.index,p=f.attributes.position,v=0;if(p===void 0)return;let w=x!==null?x.count:p.count-1,$=p.count>=65535?Ka:Ja,_=new $(Math.ceil(w/3)*6,1),S=_.array;if(x!==null){let g=x.array;v=x.version;for(let y=0,I=0;y<w;y+=3){let M=g[y+0],P=g[y+1],E=g[y+2];S[I++]=M,S[I++]=P,S[I++]=P,S[I++]=E,S[I++]=E,S[I++]=M}}else{v=p.version;for(let g=0,y=0;g<w;g+=3){let I=g+0,M=g+1,P=g+2;S[y++]=I,S[y++]=M,S[y++]=M,S[y++]=P,S[y++]=P,S[y++]=I}}_.version=v;let A=r.get(f);A&&e.remove(A),r.set(f,_)}function d(f){let x=r.get(f);if(x){let p=f.index;p!==null&&x.version<p.version&&h(f)}else h(f);return r.get(f)}function m(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function Qy(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,h*a,m),t.update(d,i,m))}function u(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function eM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tM(n,e,t){let i=new WeakMap,s=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let I=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],$=0;m===!0&&($=1),f===!0&&($=2),x===!0&&($=3);let _=o.attributes.position.count*$,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*S*4*h),g=new Xa(A,_,S,h);g.type=Zn,g.needsUpdate=!0;let y=$*4;for(let M=0;M<h;M++){let P=p[M],E=v[M],T=w[M],F=_*S*4*M;for(let k=0;k<P.count;k++){let B=k*y;m===!0&&(s.fromBufferAttribute(P,k),A[F+B+0]=s.x,A[F+B+1]=s.y,A[F+B+2]=s.z,A[F+B+3]=0),f===!0&&(s.fromBufferAttribute(E,k),A[F+B+4]=s.x,A[F+B+5]=s.y,A[F+B+6]=s.z,A[F+B+7]=0),x===!0&&(s.fromBufferAttribute(T,k),A[F+B+8]=s.x,A[F+B+9]=s.y,A[F+B+10]=s.z,A[F+B+11]=T.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new et(_,S)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let f=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function nM(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function sM(n,e,t,i,s,r){let a=new vn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Gn;u.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mn([0,2,0,0,2,0],2));let h=new oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Dn(u,h),m=new ia(-1,1,1,-1,0,1),f=null,x=null,p=!1,v,w=null,$=[],_=!1,S=performance.now();this.setSize=function(A,g){a.setSize(A,g),o!==null&&o.setSize(A,g),l!==null&&l.setSize(A,g);for(let y=0;y<$.length;y++){let I=$[y];I.setSize&&I.setSize(A,g)}},this.setEffects=function(A){$=A,_=$.length>0&&$[0].isRenderPass===!0;let g=a.width,y=a.height;$.length>0&&o===null&&(o=new vn(g,y,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(g,y,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&$.some(M=>M.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ls(g,y),r===!0&&(c.format=ji,c.type=pr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let M=0;M<$.length;M++){let P=$[M];P.setSize&&P.setSize(g,y),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(A,g){if(p||A.toneMapping===Yi&&$.length===0)return!1;if(w=g,g!==null){let y=g.width,I=g.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return _===!1&&A.setRenderTarget(a),v=A.toneMapping,A.toneMapping=Yi,!0},this.hasRenderPass=function(){return _},this.end=function(A){A.toneMapping=v,p=!0;let g=performance.now(),y=(g-S)/1e3;S=g;let I=a,M=o;for(let P=0;P<$.length;P++){let E=$[P];E.enabled!==!1&&(E.render(A,M,I,y),E.needsSwap!==!1&&(I=M,M=M===o?l:o))}if(f!==A.outputColorSpace||x!==A.toneMapping){f=A.outputColorSpace,x=A.toneMapping,h.defines={},Mt.getTransfer(f)===Gt&&(h.defines.SRGB_TRANSFER="");let P=iM[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,A.setRenderTarget(w),A.render(d,m),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function ua(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ag[s];if(r===void 0&&(r=new Float32Array(s),ag[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hu(n,e){let t=og[e];t===void 0&&(t=new Int32Array(e),og[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function aM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function oM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function lM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function cM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;ug.set(i),n.uniformMatrix2fv(this.addr,!1,ug),xn(t,i)}}function uM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;cg.set(i),n.uniformMatrix3fv(this.addr,!1,cg),xn(t,i)}}function dM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,i))return;lg.set(i),n.uniformMatrix4fv(this.addr,!1,lg),xn(t,i)}}function hM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function pM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function fM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function mM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function gM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function bM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function xM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function pu(n){return n.version===0&&(n.compareFunction=xh,n.needsUpdate=!0),n}function _M(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=pu(Cg):r=Eg,t.setTexture2D(e||r,s)}function yM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ig,s)}function MM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=pu($g):r=Pg,t.setTextureCube(e||r,s)}function SM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rg,s)}function wM(n){switch(n){case 5126:return rM;case 35664:return aM;case 35665:return oM;case 35666:return lM;case 35674:return cM;case 35675:return uM;case 35676:return dM;case 5124:case 35670:return hM;case 35667:case 35671:return pM;case 35668:case 35672:return fM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return vM;case 36295:return bM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return SM}}function TM(n,e){n.uniform1fv(this.addr,e)}function AM(n,e){let t=ua(e,this.size,2);n.uniform2fv(this.addr,t)}function EM(n,e){let t=ua(e,this.size,3);n.uniform3fv(this.addr,t)}function CM(n,e){let t=ua(e,this.size,4);n.uniform4fv(this.addr,t)}function $M(n,e){let t=ua(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function RM(n,e){let t=ua(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function IM(n,e){let t=ua(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function PM(n,e){n.uniform1iv(this.addr,e)}function LM(n,e){n.uniform2iv(this.addr,e)}function DM(n,e){n.uniform3iv(this.addr,e)}function NM(n,e){n.uniform4iv(this.addr,e)}function FM(n,e){n.uniform1uiv(this.addr,e)}function UM(n,e){n.uniform2uiv(this.addr,e)}function OM(n,e){n.uniform3uiv(this.addr,e)}function kM(n,e){n.uniform4uiv(this.addr,e)}function BM(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=pu(Cg):a=Eg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function zM(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ig,r[a])}function VM(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=pu($g):a=Pg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function GM(n,e,t){let i=this.cache,s=e.length,r=hu(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rg,r[a])}function HM(n){switch(n){case 5126:return TM;case 35664:return AM;case 35665:return EM;case 35666:return CM;case 35674:return $M;case 35675:return RM;case 35676:return IM;case 5124:case 35670:return PM;case 35667:case 35671:return LM;case 35668:case 35672:return DM;case 35669:case 35673:return NM;case 5125:return FM;case 36294:return UM;case 36295:return OM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return zM;case 35680:case 36300:case 36308:case 36293:return VM;case 36289:case 36303:case 36311:case 36292:return GM}}function dg(n,e){n.seq.push(e),n.map[e.id]=e}function WM(n,e,t){let i=n.name,s=i.length;for(Lh.lastIndex=0;;){let r=Lh.exec(i),a=Lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dg(t,c===void 0?new Fh(o,n,e):new Uh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Oh(o),dg(t,h)),t=h}}}function hg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function YM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function jM(n){Mt._getMatrix(pg,Mt.workingColorSpace,n);let e=`mat3( ${pg.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case Ha:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+YM(n.getShaderSource(e),o)}else return r}function ZM(n,e){let t=jM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function KM(n,e){let t=JM[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function QM(){Mt.getLuminanceCoefficients(ou);let n=ou.x.toFixed(4),e=ou.y.toFixed(4),t=ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function t1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function n1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xo(n){return n!==""}function mg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function kh(n){return n.replace(i1,s1)}function s1(n,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kh(t)}function vg(n){return n.replace(r1,a1)}function a1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function l1(n){return o1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function u1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":c1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function h1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":d1[n.combine]||"ENVMAP_BLENDING_NONE"}function p1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=l1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=u1(t),h=h1(t),d=e1(t),m=t1(r),f=s.createProgram(),x,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(x=[bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?ft.tonemapping_pars_fragment:"",t.toneMapping!==Yi?KM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,ZM("linearToOutputTexel",t.outputColorSpace),QM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),a=kh(a),a=mg(a,t),a=gg(a,t),o=kh(o),o=mg(o,t),o=gg(o,t),a=vg(a),o=vg(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=v+x+a,$=v+p+o,_=hg(s,s.VERTEX_SHADER,w),S=hg(s,s.FRAGMENT_SHADER,$);s.attachShader(f,_),s.attachShader(f,S),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function A(M){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(f)||"",E=s.getShaderInfoLog(_)||"",T=s.getShaderInfoLog(S)||"",F=P.trim(),k=E.trim(),B=T.trim(),W=!0,Z=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,_,S);else{let q=fg(s,_,"vertex"),G=fg(s,S,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+F+`
`+q+`
`+G)}else F!==""?st("WebGLProgram: Program Info Log:",F):(k===""||B==="")&&(Z=!1);Z&&(M.diagnostics={runnable:W,programLog:F,vertexShader:{log:k,prefix:x},fragmentShader:{log:B,prefix:p}})}s.deleteShader(_),s.deleteShader(S),g=new la(s,f),y=n1(s,f)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(f,qM)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XM++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=S,this}function m1(n){return n===Fs||n===mo||n===go}function g1(n,e,t,i,s,r){let a=new Ya,o=new Bh,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,y,I,M,P,E){let T=M.fog,F=P.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?M.environment:null,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,W=e.get(g.envMap||k,B),Z=d[g.type],q=i.precision;g.precision!==null&&(q=i.getMaxPrecision(g.precision),q!==g.precision&&st("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let G=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,te=G!==void 0?G.length:0,me=0;F.morphAttributes.position!==void 0&&(me=1),F.morphAttributes.normal!==void 0&&(me=2),F.morphAttributes.color!==void 0&&(me=3);let le,D,U,K;if(Z){let Ie=Ji[Z];le=Ie.vertexShader,D=Ie.fragmentShader}else{le=g.vertexShader,D=g.fragmentShader;let Ie=o.getVertexShaderStage(g),ht=o.getFragmentShaderStage(g);o.update(g,Ie,ht),U=Ie.id,K=ht.id}let ge=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),De=P.isInstancedMesh===!0,Ke=P.isBatchedMesh===!0,$e=!!g.map,qe=!!g.matcap,at=!!W,ot=at&&W.isPMREMTexture===!0,nn=!!g.aoMap,Ht=!!g.lightMap,An=!!g.bumpMap&&g.wireframe===!1,Ft=!!g.normalMap,Fn=!!g.displacementMap,cn=!!g.emissiveMap,En=!!g.metalnessMap,Cn=!!g.roughnessMap,$n=g.anisotropy>0,H=g.clearcoat>0,Un=g.diffuseRoughness>0,Ae=g.dispersion>0,He=g.retroreflectivity>0,ce=g.iridescence>0,$t=g.sheen>0,Fe=g.transmission>0,Ze=$n&&!!g.anisotropyMap,L=H&&!!g.clearcoatMap,C=H&&!!g.clearcoatNormalMap,X=H&&!!g.clearcoatRoughnessMap,ue=Un&&!!g.diffuseRoughnessMap,ae=ce&&!!g.iridescenceMap,xe=ce&&!!g.iridescenceThicknessMap,Me=$t&&!!g.sheenColorMap,ie=$t&&!!g.sheenRoughnessMap,se=!!g.specularMap,ye=!!g.specularColorMap,ke=!!g.specularIntensityMap,O=Fe&&!!g.transmissionMap,ee=Fe&&!!g.thicknessMap,de=!!g.gradientMap,ve=!!g.alphaMap,Ee=g.alphaTest>0,Re=!!g.alphaHash,tt=!!g.extensions,he=Yi;g.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(he=n.toneMapping);let ut=ot?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,We={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:le,fragmentShader:D,defines:g.defines,customVertexShaderID:U,customFragmentShaderID:K,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:Ke,batchingColor:Ke&&P._colorsTexture!==null,instancing:De,instancingColor:De&&P.instanceColor!==null,instancingMorph:De&&P.morphTexture!==null,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:$e,matcap:qe,envMap:at,envMapMode:at&&W.mapping,envMapPMREM:ot,envMapMaxLod:ot?ut.length-1:null,envMapSize:ot?ut[0].width:null,aoMap:nn,lightMap:Ht,bumpMap:An,normalMap:Ft,displacementMap:Fn,emissiveMap:cn,normalMapObjectSpace:Ft&&g.normalMapType===zm,normalMapTangentSpace:Ft&&g.normalMapType===gh,packedNormalMap:Ft&&g.normalMapType===gh&&m1(g.normalMap.format),metalnessMap:En,roughnessMap:Cn,anisotropy:$n,anisotropyMap:Ze,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:X,diffuseRoughness:Un,diffuseRoughnessMap:ue,dispersion:Ae,retroreflection:He,iridescence:ce,iridescenceMap:ae,iridescenceThicknessMap:xe,sheen:$t,sheenColorMap:Me,sheenRoughnessMap:ie,specularMap:se,specularColorMap:ye,specularIntensityMap:ke,transmission:Fe,transmissionMap:O,thicknessMap:ee,gradientMap:de,opaque:g.transparent===!1&&g.blending===aa&&g.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ee,alphaHash:Re,combine:g.combine,mapUv:$e&&m(g.map.channel),aoMapUv:nn&&m(g.aoMap.channel),lightMapUv:Ht&&m(g.lightMap.channel),bumpMapUv:An&&m(g.bumpMap.channel),normalMapUv:Ft&&m(g.normalMap.channel),displacementMapUv:Fn&&m(g.displacementMap.channel),emissiveMapUv:cn&&m(g.emissiveMap.channel),metalnessMapUv:En&&m(g.metalnessMap.channel),roughnessMapUv:Cn&&m(g.roughnessMap.channel),anisotropyMapUv:Ze&&m(g.anisotropyMap.channel),clearcoatMapUv:L&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:C&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:ie&&m(g.sheenRoughnessMap.channel),specularMapUv:se&&m(g.specularMap.channel),specularColorMapUv:ye&&m(g.specularColorMap.channel),specularIntensityMapUv:ke&&m(g.specularIntensityMap.channel),transmissionMapUv:O&&m(g.transmissionMap.channel),thicknessMapUv:ee&&m(g.thicknessMap.channel),alphaMapUv:ve&&m(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ft||$n),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&($e||ve),fog:!!T,useFog:g.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&Ft===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:me,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:E.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:$e&&g.map.isVideoTexture===!0&&Mt.getTransfer(g.map.colorSpace)===Gt,decodeVideoTextureEmissive:cn&&g.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(g.emissiveMap.colorSpace)===Gt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===gi,flipSided:g.side===Hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:tt&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&g.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function x(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)y.push(I),y.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(y,g),v(y,g)),y.push(g.customProgramCacheKey),y.join()}function p(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function v(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function w(g){let y=d[g.type],I;if(y){let M=Ji[y];I=mr.clone(M.uniforms)}else I=g.uniforms;return I}function $(g,y){let I=u.get(y);return I!==void 0?++I.usedTimes:(I=new p1(n,y,g,s),c.push(I),u.set(y,I)),I}function _(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function A(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:w,acquireProgram:$,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:A}}function v1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function b1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _g(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,f,x,p,v){let w=n[e];return w===void 0?(w={id:d.id,object:d,geometry:m,material:f,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:v},n[e]=w):(w.id=d.id,w.object=d,w.geometry=m,w.material=f,w.materialVariant=a(d),w.groupOrder=x,w.renderOrder=d.renderOrder,w.z=p,w.group=v),e++,w}function l(d,m,f,x,p,v,w){w.reversedDepth===!0&&(p=-p);let $=o(d,m,f,x,p,v);f.transmission>0?i.push($):f.transparent===!0?s.push($):t.push($)}function c(d,m,f,x,p,v){let w=o(d,m,f,x,p,v);f.transmission>0?i.unshift(w):f.transparent===!0?s.unshift(w):t.unshift(w)}function u(d,m){t.length>1&&t.sort(d||b1),i.length>1&&i.sort(m||xg),s.length>1&&s.sort(m||xg)}function h(){for(let d=e,m=n.length;d<m;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function x1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new _g,n.set(i,[a])):s>=r.length?(a=new _g,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function _1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new lt};break;case"SpotLight":t={position:new J,direction:new J,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function y1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function S1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function w1(n){let e=new _1,t=y1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new tn,a=new tn;function o(c){let u=0,h=0,d=0,m=0,f=0,x=0,p=0,v=0,w=0,$=0,_=0,S=0,A=0,g=0,y=0,I=0;c.sort(S1);for(let P=0,E=c.length;P<E;P++){let T=c[P],F=T.color,k=T.intensity,B=T.distance,W=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Fs?W=T.shadow.map.texture:W=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=F.r*k,h+=F.g*k,d+=F.b*k;else if(T.isSunLight){let Z=e.get(T);if(Z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,G=t.get(T);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[f]=G,i.sunShadowMap[f]=W;let te=q.getViewportCount();for(let me=0;me<te;me++)i.sunShadowMatrix[x+me]=q.getMatrix(me),i.sunShadowCascade[x+me]=q._cascadeData[me];x+=te,f++}i.sun[m]=Z,m++}else if(T.isDirectionalLight){let Z=e.get(T);if(Z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,G=t.get(T);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=T.shadow.matrix,S++}i.directional[p]=Z,p++}else if(T.isSpotLight){let Z=e.get(T);Z.position.setFromMatrixPosition(T.matrixWorld),Z.color.copy(F).multiplyScalar(k),Z.distance=B,Z.coneCos=Math.cos(T.angle),Z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Z.decay=T.decay,i.spot[w]=Z;let q=T.shadow;if(T.map&&(i.spotLightMap[y]=T.map,y++,q.updateMatrices(T),T.castShadow&&I++),i.spotLightMatrix[w]=q.matrix,T.castShadow){let G=t.get(T);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.spotShadow[w]=G,i.spotShadowMap[w]=W,g++}w++}else if(T.isRectAreaLight){let Z=e.get(T);Z.color.copy(F).multiplyScalar(k),Z.halfWidth.set(T.width*.5,0,0),Z.halfHeight.set(0,T.height*.5,0),i.rectArea[$]=Z,$++}else if(T.isPointLight){let Z=e.get(T);if(Z.color.copy(T.color).multiplyScalar(T.intensity),Z.distance=T.distance,Z.decay=T.decay,T.castShadow){let q=T.shadow,G=t.get(T);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=W,i.pointShadowMatrix[v]=T.shadow.matrix,A++}i.point[v]=Z,v++}else if(T.isHemisphereLight){let Z=e.get(T);Z.skyColor.copy(T.color).multiplyScalar(k),Z.groundColor.copy(T.groundColor).multiplyScalar(k),i.hemi[_]=Z,_++}}$>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let M=i.hash;(M.sunLength!==m||M.directionalLength!==p||M.pointLength!==v||M.spotLength!==w||M.rectAreaLength!==$||M.hemiLength!==_||M.numSunShadows!==f||M.numDirectionalShadows!==S||M.numPointShadows!==A||M.numSpotShadows!==g||M.numSpotMaps!==y)&&(i.sun.length=m,i.directional.length=p,i.spot.length=w,i.rectArea.length=$,i.point.length=v,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+y-I,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=I,M.sunLength=m,M.directionalLength=p,M.pointLength=v,M.spotLength=w,M.rectAreaLength=$,M.hemiLength=_,M.numSunShadows=f,M.numDirectionalShadows=S,M.numPointShadows=A,M.numSpotShadows=g,M.numSpotMaps=y,i.version=M1++)}function l(c,u){let h=0,d=0,m=0,f=0,x=0,p=0,v=u.matrixWorldInverse;for(let w=0,$=c.length;w<$;w++){let _=c[w];if(_.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(v),h++}else if(_.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),d++}else if(_.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),f++}else if(_.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(v),a.identity(),r.copy(_.matrixWorld),r.premultiply(v),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let S=i.point[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(v),m++}else if(_.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(v),p++}}}return{setup:o,setupView:l,state:i}}function yg(n){let e=new w1(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function T1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yg(n),e.set(s,[o])):r>=a.length?(o=new yg(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function R1(n,e,t){let i=new lr,s=new et,r=new et,a=new Qt,o=new lc,l=new cc,c={},u=t.maxTextureSize,h={[Ls]:Hn,[Hn]:Ls,[gi]:gi},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:A1,fragmentShader:E1}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let f=new Gn;f.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Dn(f,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let v=this.type;this.render=function(A,g,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===bm&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oo);let I=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),E=n.state;E.setBlending(cs),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let T=v!==this.type;T&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=A.length;F<k;F++){let B=A[F],W=B.shadow;if(W===void 0){st("WebGLShadowMap:",B,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Z=W.getFrameExtents();s.multiply(Z),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,W.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||T===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ra){if(B.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new vn(s.x,s.y,{format:Fs,type:Sn,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),W.map.texture.name=B.name+".shadowMap",W.map.depthTexture=new ls(s.x,s.y,Zn),W.map.depthTexture.name=B.name+".shadowMapDepth",W.map.depthTexture.format=Wi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Kt,W.map.depthTexture.magFilter=Kt}else B.isPointLight?(W.map=new _o(s.x),W.map.depthTexture=new to(s.x,Ii)):(W.map=new vn(s.x,s.y),W.map.depthTexture=new ls(s.x,s.y,Ii)),W.map.depthTexture.name=B.name+".shadowMap",W.map.depthTexture.format=Wi,this.type===oo?(W.map.depthTexture.compareFunction=q?bh:vh,W.map.depthTexture.minFilter=Vn,W.map.depthTexture.magFilter=Vn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Kt,W.map.depthTexture.magFilter=Kt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let G=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();B.isPointLight!==!0&&W.updateMatrices(B,y);let te=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:y.layers;for(let me=0;me<G;me++){let le=W.getCamera(me);if(B.isPointLight){let D=W.camera,U=W.matrix,K=B.distance||D.far;K!==D.far&&(D.far=K,D.updateProjectionMatrix()),bo.setFromMatrixPosition(B.matrixWorld),D.position.copy(bo),Dh.copy(D.position),Dh.add(C1[me]),D.up.copy($1[me]),D.lookAt(Dh),D.updateMatrixWorld(),U.makeTranslation(-bo.x,-bo.y,-bo.z),Mg.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Mg,D.coordinateSystem,D.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,me),n.clear();else{me===0&&(n.setRenderTarget(W.map),n.clear());let D=W.getViewport(me);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),E.viewport(a)}i=W.getFrustum(me),_(g,y,le,B,te,this.type)}W.isPointLightShadow!==!0&&this.type===ra&&w(W,y),W.needsUpdate=!1}v=this.type,p.needsUpdate=!1,n.setRenderTarget(I,M,P)};function w(A,g){let y=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new vn(s.x,s.y,{format:Fs,type:Sn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(g,null,y,d,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(g,null,y,m,x,null)}function $(A,g,y,I){let M=null,P=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=y.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let E=M.uuid,T=g.uuid,F=c[E];F===void 0&&(F={},c[E]=F);let k=F[T];k===void 0&&(k=M.clone(),F[T]=k,g.addEventListener("dispose",S)),M=k}if(M.visible=g.visible,M.wireframe=g.wireframe,I===ra?M.side=g.shadowSide!==null?g.shadowSide:g.side:M.side=g.shadowSide!==null?g.shadowSide:h[g.side],M.alphaMap=g.alphaMap,M.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,M.map=g.map,M.clipShadows=g.clipShadows,M.clippingPlanes=g.clippingPlanes,M.clipIntersection=g.clipIntersection,M.displacementMap=g.displacementMap,M.displacementScale=g.displacementScale,M.displacementBias=g.displacementBias,M.wireframeLinewidth=g.wireframeLinewidth,M.linewidth=g.linewidth,y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let E=n.properties.get(M);E.light=y}return M}function _(A,g,y,I,M,P){if(A.visible===!1)return;if(A.layers.test(M)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===ra)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let F=e.update(A),k=A.material;if(Array.isArray(k)){let B=F.groups;for(let W=0,Z=B.length;W<Z;W++){let q=B[W],G=k[q.materialIndex];if(G&&G.visible){let te=$(A,G,I,P);A.onBeforeShadow(n,A,g,y,F,te,q),n.renderBufferDirect(y,null,F,te,A,q),A.onAfterShadow(n,A,g,y,F,te,q)}}}else if(k.visible){let B=$(A,k,I,P);A.onBeforeShadow(n,A,g,y,F,B,null),n.renderBufferDirect(y,null,F,B,A,null),A.onAfterShadow(n,A,g,y,F,B,null)}}let T=A.children;for(let F=0,k=T.length;F<k;F++)_(T[F],g,y,I,M,P)}function S(A){A.target.removeEventListener("dispose",S);for(let y in c){let I=c[y],M=A.target.uuid;M in I&&(I[M].dispose(),delete I[M])}}}function I1(n,e){function t(){let O=!1,ee=new Qt,de=null,ve=new Qt(0,0,0,0);return{setMask:function(Ee){de!==Ee&&!O&&(n.colorMask(Ee,Ee,Ee,Ee),de=Ee)},setLocked:function(Ee){O=Ee},setClear:function(Ee,Re,tt,he,ut){ut===!0&&(Ee*=he,Re*=he,tt*=he),ee.set(Ee,Re,tt,he),ve.equals(ee)===!1&&(n.clearColor(Ee,Re,tt,he),ve.copy(ee))},reset:function(){O=!1,de=null,ve.set(-1,0,0,0)}}}function i(){let O=!1,ee=!1,de=null,ve=null,Ee=null;return{setReversed:function(Re){if(ee!==Re){let tt=e.get("EXT_clip_control");Re?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ee=Re;let he=Ee;Ee=null,this.setClear(he)}},getReversed:function(){return ee},setTest:function(Re){Re?oe(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(Re){de!==Re&&!O&&(n.depthMask(Re),de=Re)},setFunc:function(Re){if(ee&&(Re=Km[Re]),ve!==Re){switch(Re){case Wl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Xl:n.depthFunc(n.LESS);break;case Zr:n.depthFunc(n.LEQUAL);break;case Yl:n.depthFunc(n.EQUAL);break;case jl:n.depthFunc(n.GEQUAL);break;case Zl:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Re}},setLocked:function(Re){O=Re},setClear:function(Re){Ee!==Re&&(Ee=Re,ee&&(Re=1-Re),n.clearDepth(Re))},reset:function(){O=!1,de=null,ve=null,Ee=null,ee=!1}}}function s(){let O=!1,ee=null,de=null,ve=null,Ee=null,Re=null,tt=null,he=null,ut=null;return{setTest:function(We){O||(We?oe(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(We){ee!==We&&!O&&(n.stencilMask(We),ee=We)},setFunc:function(We,Ie,ht){(de!==We||ve!==Ie||Ee!==ht)&&(n.stencilFunc(We,Ie,ht),de=We,ve=Ie,Ee=ht)},setOp:function(We,Ie,ht){(Re!==We||tt!==Ie||he!==ht)&&(n.stencilOp(We,Ie,ht),Re=We,tt=Ie,he=ht)},setLocked:function(We){O=We},setClear:function(We){ut!==We&&(n.clearStencil(We),ut=We)},reset:function(){O=!1,ee=null,de=null,ve=null,Ee=null,Re=null,tt=null,he=null,ut=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},m=new WeakMap,f=[],x=null,p=!1,v=null,w=null,$=null,_=null,S=null,A=null,g=null,y=new lt(0,0,0),I=0,M=!1,P=null,E=null,T=null,F=null,k=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Z=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=Z>=2);let G=null,te={},me=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),D=new Qt().fromArray(me),U=new Qt().fromArray(le);function K(O,ee,de,ve){let Ee=new Uint8Array(4),Re=n.createTexture();n.bindTexture(O,Re),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<de;tt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(ee+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Re}let ge={};ge[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),ge[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ge[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(n.DEPTH_TEST),a.setFunc(Zr),Ft(!1),Fn(Yd),oe(n.CULL_FACE),Ht(cs);function oe(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function De(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Ke(O,ee){return O===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ee&&d[n.READ_FRAMEBUFFER]===ee?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ee),d[n.DRAW_FRAMEBUFFER]=ee,d[n.READ_FRAMEBUFFER]=ee,!0):d[O]===ee?!1:(n.bindFramebuffer(O,ee),d[O]=ee,!0)}function $e(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),d[O]||null}function qe(O,ee){let de=f,ve=!1;if(O){de=m.get(ee),de===void 0&&(de=[],m.set(ee,de));let Ee=O.textures;if(de.length!==Ee.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,tt=Ee.length;Re<tt;Re++)de[Re]=n.COLOR_ATTACHMENT0+Re;de.length=Ee.length,ve=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,ve=!0);ve&&n.drawBuffers(de)}function at(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let ot={[dr]:n.FUNC_ADD,[_m]:n.FUNC_SUBTRACT,[ym]:n.FUNC_REVERSE_SUBTRACT};ot[Mm]=n.MIN,ot[Sm]=n.MAX;let nn={[wm]:n.ZERO,[Tm]:n.ONE,[Am]:n.SRC_COLOR,[Jd]:n.SRC_ALPHA,[Pm]:n.SRC_ALPHA_SATURATE,[Rm]:n.DST_COLOR,[Cm]:n.DST_ALPHA,[Em]:n.ONE_MINUS_SRC_COLOR,[Kd]:n.ONE_MINUS_SRC_ALPHA,[Im]:n.ONE_MINUS_DST_COLOR,[$m]:n.ONE_MINUS_DST_ALPHA,[Lm]:n.CONSTANT_COLOR,[Dm]:n.ONE_MINUS_CONSTANT_COLOR,[Nm]:n.CONSTANT_ALPHA,[Fm]:n.ONE_MINUS_CONSTANT_ALPHA};function Ht(O,ee,de,ve,Ee,Re,tt,he,ut,We){if(O===cs){p===!0&&(De(n.BLEND),p=!1);return}if(p===!1&&(oe(n.BLEND),p=!0),O!==xm){if(O!==v||We!==M){if((w!==dr||S!==dr)&&(n.blendEquation(n.FUNC_ADD),w=dr,S=dr),We)switch(O){case aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFunc(n.ONE,n.ONE);break;case jd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",O);break}else switch(O){case aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jd:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zd:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",O);break}$=null,_=null,A=null,g=null,y.set(0,0,0),I=0,v=O,M=We}return}Ee=Ee||ee,Re=Re||de,tt=tt||ve,(ee!==w||Ee!==S)&&(n.blendEquationSeparate(ot[ee],ot[Ee]),w=ee,S=Ee),(de!==$||ve!==_||Re!==A||tt!==g)&&(n.blendFuncSeparate(nn[de],nn[ve],nn[Re],nn[tt]),$=de,_=ve,A=Re,g=tt),(he.equals(y)===!1||ut!==I)&&(n.blendColor(he.r,he.g,he.b,ut),y.copy(he),I=ut),v=O,M=!1}function An(O,ee){O.side===gi?De(n.CULL_FACE):oe(n.CULL_FACE);let de=O.side===Hn;ee&&(de=!de),Ft(de),O.blending===aa&&O.transparent===!1?Ht(cs):Ht(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ve=O.stencilWrite;o.setTest(ve),ve&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),En(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?oe(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){P!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),P=O)}function Fn(O){O!==gm?(oe(n.CULL_FACE),O!==E&&(O===Yd?n.cullFace(n.BACK):O===vm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),E=O}function cn(O){O!==T&&(W&&n.lineWidth(O),T=O)}function En(O,ee,de){O?(oe(n.POLYGON_OFFSET_FILL),(F!==ee||k!==de)&&(F=ee,k=de,a.getReversed()&&(ee=-ee,de=-de),n.polygonOffset(ee,de))):De(n.POLYGON_OFFSET_FILL)}function Cn(O){O?oe(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function $n(O){O===void 0&&(O=n.TEXTURE0+B-1),G!==O&&(n.activeTexture(O),G=O)}function H(O,ee,de){de===void 0&&(G===null?de=n.TEXTURE0+B-1:de=G);let ve=te[de];ve===void 0&&(ve={type:void 0,texture:void 0},te[de]=ve),(ve.type!==O||ve.texture!==ee)&&(G!==de&&(n.activeTexture(de),G=de),n.bindTexture(O,ee||ge[O]),ve.type=O,ve.texture=ee)}function Un(){let O=te[G];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ae(){try{n.compressedTexImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function He(){try{n.compressedTexImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function ce(){try{n.texSubImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function $t(){try{n.texSubImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function Fe(){try{n.compressedTexSubImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function Ze(){try{n.compressedTexSubImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function L(){try{n.texStorage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function C(){try{n.texStorage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function X(){try{n.texImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function ue(){try{n.texImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function ae(O){return h[O]!==void 0?h[O]:n.getParameter(O)}function xe(O,ee){h[O]!==ee&&(n.pixelStorei(O,ee),h[O]=ee)}function Me(O){D.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),D.copy(O))}function ie(O){U.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),U.copy(O))}function se(O,ee){let de=c.get(ee);de===void 0&&(de=new WeakMap,c.set(ee,de));let ve=de.get(O);ve===void 0&&(ve=n.getUniformBlockIndex(ee,O.name),n.uniformBlockBinding(ee,ve,ve),de.set(O,ve))}function ye(O,ee,de){let Ee=c.get(ee).get(O);l[Ee]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,de),l[Ee]=de)}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},G=null,te={},d={},l={},m=new WeakMap,f=[],x=null,p=!1,v=null,w=null,$=null,_=null,S=null,A=null,g=null,y=new lt(0,0,0),I=0,M=!1,P=null,E=null,T=null,F=null,k=null,D.set(0,0,n.canvas.width,n.canvas.height),U.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:De,bindFramebuffer:Ke,getBoundFramebuffer:$e,drawBuffers:qe,useProgram:at,setBlending:Ht,setMaterial:An,setFlipSided:Ft,setCullFace:Fn,setLineWidth:cn,setPolygonOffset:En,setScissorTest:Cn,activeTexture:$n,bindTexture:H,unbindTexture:Un,compressedTexImage2D:Ae,compressedTexImage3D:He,texImage2D:X,texImage3D:ue,pixelStorei:xe,getParameter:ae,updateUBOMapping:se,uniformBlockBinding:ye,texStorage2D:L,texStorage3D:C,texSubImage2D:ce,texSubImage3D:$t,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ze,scissor:Me,viewport:ie,reset:ke}}function P1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,u=new WeakMap,h=new Set,d,m=new WeakMap,f=new Set,x=new FinalizationRegistry(L=>f.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,C){return p?new OffscreenCanvas(L,C):qa("canvas")}function w(L,C,X){let ue=1,ae=Ze(L);if((ae.width>X||ae.height>X)&&(ue=X/Math.max(ae.width,ae.height)),ue<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xe=Math.floor(ue*ae.width),Me=Math.floor(ue*ae.height);d===void 0&&(d=v(xe,Me));let ie=C?v(xe,Me):d;return ie.width=xe,ie.height=Me,ie.getContext("2d").drawImage(L,0,0,xe,Me),st("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+xe+"x"+Me+")."),ie}else return"data"in L&&st("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function $(L){return L.type===Zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){n.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(L,C,X,ue,ae,xe=!1){if(L!==null){if(n[L]!==void 0)return n[L];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Me;ue&&(Me=e.get("EXT_texture_norm16"),Me||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=C;if(C===n.RED&&(X===n.FLOAT&&(ie=n.R32F),X===n.HALF_FLOAT&&(ie=n.R16F),X===n.UNSIGNED_BYTE&&(ie=n.R8),X===n.UNSIGNED_SHORT&&Me&&(ie=Me.R16_EXT),X===n.SHORT&&Me&&(ie=Me.R16_SNORM_EXT)),C===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.R8UI),X===n.UNSIGNED_SHORT&&(ie=n.R16UI),X===n.UNSIGNED_INT&&(ie=n.R32UI),X===n.BYTE&&(ie=n.R8I),X===n.SHORT&&(ie=n.R16I),X===n.INT&&(ie=n.R32I)),C===n.RG&&(X===n.FLOAT&&(ie=n.RG32F),X===n.HALF_FLOAT&&(ie=n.RG16F),X===n.UNSIGNED_BYTE&&(ie=n.RG8),X===n.UNSIGNED_SHORT&&Me&&(ie=Me.RG16_EXT),X===n.SHORT&&Me&&(ie=Me.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.RG8UI),X===n.UNSIGNED_SHORT&&(ie=n.RG16UI),X===n.UNSIGNED_INT&&(ie=n.RG32UI),X===n.BYTE&&(ie=n.RG8I),X===n.SHORT&&(ie=n.RG16I),X===n.INT&&(ie=n.RG32I)),C===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),X===n.UNSIGNED_INT&&(ie=n.RGB32UI),X===n.BYTE&&(ie=n.RGB8I),X===n.SHORT&&(ie=n.RGB16I),X===n.INT&&(ie=n.RGB32I)),C===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),X===n.UNSIGNED_INT&&(ie=n.RGBA32UI),X===n.BYTE&&(ie=n.RGBA8I),X===n.SHORT&&(ie=n.RGBA16I),X===n.INT&&(ie=n.RGBA32I)),C===n.RGB&&(X===n.UNSIGNED_SHORT&&Me&&(ie=Me.RGB16_EXT),X===n.SHORT&&Me&&(ie=Me.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),C===n.RGBA){let se=xe?Ha:Mt.getTransfer(ae);X===n.FLOAT&&(ie=n.RGBA32F),X===n.HALF_FLOAT&&(ie=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ie=se===Gt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Me&&(ie=Me.RGBA16_EXT),X===n.SHORT&&Me&&(ie=Me.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function g(L,C){let X;return L?C===null||C===Ii||C===pr?X=n.DEPTH24_STENCIL8:C===Zn?X=n.DEPTH32F_STENCIL8:C===oa&&(X=n.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ii||C===pr?X=n.DEPTH_COMPONENT24:C===Zn?X=n.DEPTH_COMPONENT32F:C===oa&&(X=n.DEPTH_COMPONENT16),X}function y(L,C){return $(L)===!0||L.isFramebufferTexture&&L.minFilter!==Kt&&L.minFilter!==Vn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function I(L){let C=new WeakRef(L);i.get(L).__ref=C,f.add(C),x.register(L,C,C)}function M(L){let C=i.get(L).__ref;C!==void 0&&(f.delete(C),x.unregister(C))}function P(L){T(L.target)}function E(L){F(L.target)}function T(L){L.removeEventListener("dispose",P),M(L),B(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function F(L){L.removeEventListener("dispose",E),M(L),Z(L)}function k(){for(let L of f){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?F(C):T(C))}f.clear(),h.clear()}function B(L){let C=i.get(L);if(C.__webglInit===void 0)return;let X=L.source,ue=m.get(X);if(ue){let ae=ue[C.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&W(L),Object.keys(ue).length===0&&m.delete(X)}i.remove(L)}function W(L){let C=i.get(L);n.deleteTexture(C.__webglTexture);let X=L.source,ue=m.get(X);delete ue[C.__cacheKey],a.memory.textures--}function Z(L){let C=i.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let X=L.depthTexture;if(X&&X.renderTarget===L&&T(X),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(C.__webglFramebuffer[ae]))for(let xe=0;xe<C.__webglFramebuffer[ae].length;xe++)n.deleteFramebuffer(C.__webglFramebuffer[ae][xe]);else n.deleteFramebuffer(C.__webglFramebuffer[ae]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ae])}else{if(Array.isArray(C.__webglFramebuffer))for(let ae=0;ae<C.__webglFramebuffer.length;ae++)n.deleteFramebuffer(C.__webglFramebuffer[ae]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ae=0;ae<C.__webglColorRenderbuffer.length;ae++)C.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ae]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ue=L.textures;for(let ae=0,xe=ue.length;ae<xe;ae++){let Me=i.get(ue[ae]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(ue[ae])}i.remove(L)}let q=0;function G(){q=0}function te(){return q}function me(L){q=L}function le(){let L=q;return L>=s.maxTextures&&st("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,L}function D(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function U(L,C){let X=i.get(L);if(L.isVideoTexture&&$t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ue=L.image;if(ue===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(X,L,C);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+C)}function K(L,C){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Ht(X,L,C);return}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+C)}function ge(L,C){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){Ht(X,L,C);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+C)}function oe(L,C){let X=i.get(L);if(L.version>0&&X.__version!==L.version){An(X,L,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+C)}let De={[Kl]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[Ql]:n.MIRRORED_REPEAT},Ke={[Kt]:n.NEAREST,[Mc]:n.NEAREST_MIPMAP_NEAREST,[lh]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[km]:n.LINEAR_MIPMAP_NEAREST,[hr]:n.LINEAR_MIPMAP_LINEAR},$e={[Gm]:n.NEVER,[xh]:n.ALWAYS,[Hm]:n.LESS,[vh]:n.LEQUAL,[Wm]:n.EQUAL,[bh]:n.GEQUAL,[qm]:n.GREATER,[Xm]:n.NOTEQUAL};function qe(L,C){let X=C.magFilter,ue=C.minFilter;if(C.type===Zn&&C.format!==Wi&&C.format!==ji&&e.has("OES_texture_float_linear")===!1&&((X!==Kt||ue!==Kt&&ue!==Mc)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Kt,ue=ue!==Kt&&ue!==Vn&&C.mipmaps.length>0?Mc:Kt),n.texParameteri(L,n.TEXTURE_WRAP_S,De[C.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,De[C.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,De[C.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ke[X]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ke[ue]),C.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,$e[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Kt||C.minFilter!==lh&&C.minFilter!==hr||C.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function at(L,C){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",P),I(C));let ue=C.source,ae=m.get(ue);ae===void 0&&(ae={},m.set(ue,ae));let xe=D(C);if(xe!==L.__cacheKey){ae[xe]===void 0&&(ae[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ae[xe].usedTimes++;let Me=ae[L.__cacheKey];Me!==void 0&&(ae[L.__cacheKey].usedTimes--,Me.usedTimes===0&&W(C)),L.__cacheKey=xe,L.__webglTexture=ae[xe].texture}return X}function ot(L,C,X){return Math.floor(Math.floor(L/X)/C)}function nn(L,C,X,ue){let xe=L.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,X,ue,C.data);else{xe.sort((ke,O)=>ke.start-O.start);let Me=0;for(let ke=1;ke<xe.length;ke++){let O=xe[Me],ee=xe[ke],de=O.start+O.count,ve=ot(ee.start,C.width,4),Ee=ot(O.start,C.width,4);ee.start<=de+1&&ve===Ee&&ot(ee.start+ee.count-1,C.width,4)===ve?O.count=Math.max(O.count,ee.start+ee.count-O.start):(++Me,xe[Me]=ee)}xe.length=Me+1;let ie=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ke=0,O=xe.length;ke<O;ke++){let ee=xe[ke],de=Math.floor(ee.start/4),ve=Math.ceil(ee.count/4),Ee=de%C.width,Re=Math.floor(de/C.width),tt=ve,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,Ee,Re,tt,he,X,ue,C.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function Ht(L,C,X){let ue=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ue=n.TEXTURE_3D);let ae=at(L,C),xe=C.source;t.bindTexture(ue,L.__webglTexture,n.TEXTURE0+X);let Me=i.get(xe);if(xe.version!==Me.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let he=Mt.getPrimaries(Mt.workingColorSpace),ut=C.colorSpace===ds?null:Mt.getPrimaries(C.colorSpace),We=C.colorSpace===ds||he===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let se=w(C.image,!1,s.maxTextureSize);se=Fe(C,se);let ye=r.convert(C.format,C.colorSpace),ke=r.convert(C.type),O=A(C.internalFormat,ye,ke,C.normalized,C.colorSpace,C.isVideoTexture);qe(ue,C);let ee,de=C.mipmaps,ve=C.isVideoTexture!==!0,Ee=Me.__version===void 0||ae===!0,Re=xe.dataReady,tt=y(C,se);if(C.isDepthTexture)O=g(C.format===ji,C.type),Ee&&(ve?t.texStorage2D(n.TEXTURE_2D,1,O,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,O,se.width,se.height,0,ye,ke,null));else if(C.isDataTexture)if(de.length>0){ve&&Ee&&t.texStorage2D(n.TEXTURE_2D,tt,O,de[0].width,de[0].height);for(let he=0,ut=de.length;he<ut;he++)ee=de[he],ve?Re&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ee.width,ee.height,ye,ke,ee.data):t.texImage2D(n.TEXTURE_2D,he,O,ee.width,ee.height,0,ye,ke,ee.data);C.generateMipmaps=!1}else ve?(Ee&&t.texStorage2D(n.TEXTURE_2D,tt,O,se.width,se.height),Re&&nn(C,se,ye,ke)):t.texImage2D(n.TEXTURE_2D,0,O,se.width,se.height,0,ye,ke,se.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ve&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,O,de[0].width,de[0].height,se.depth);for(let he=0,ut=de.length;he<ut;he++)if(ee=de[he],C.format!==ui)if(ye!==null)if(ve){if(Re)if(C.layerUpdates.size>0){let We=Ah(ee.width,ee.height,C.format,C.type);for(let Ie of C.layerUpdates){let ht=ee.data.subarray(Ie*We/ee.data.BYTES_PER_ELEMENT,(Ie+1)*We/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ie,ee.width,ee.height,1,ye,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,ee.width,ee.height,se.depth,ye,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,O,ee.width,ee.height,se.depth,0,ee.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,ee.width,ee.height,se.depth,ye,ke,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,O,ee.width,ee.height,se.depth,0,ye,ke,ee.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ve&&Ee&&t.texStorage2D(n.TEXTURE_2D,tt,O,de[0].width,de[0].height);for(let he=0,ut=de.length;he<ut;he++)ee=de[he],C.format!==ui?ye!==null?ve?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,ee.width,ee.height,ye,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,he,O,ee.width,ee.height,0,ee.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Re&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ee.width,ee.height,ye,ke,ee.data):t.texImage2D(n.TEXTURE_2D,he,O,ee.width,ee.height,0,ye,ke,ee.data)}else if(C.isDataArrayTexture)if(ve){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,O,se.width,se.height,se.depth),Re)if(C.layerUpdates.size>0){let he=Ah(se.width,se.height,C.format,C.type);for(let ut of C.layerUpdates){let We=se.data.subarray(ut*he/se.data.BYTES_PER_ELEMENT,(ut+1)*he/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,se.width,se.height,1,ye,ke,We)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,ke,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,se.width,se.height,se.depth,0,ye,ke,se.data);else if(C.isData3DTexture)ve?(Ee&&t.texStorage3D(n.TEXTURE_3D,tt,O,se.width,se.height,se.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,ke,se.data)):t.texImage3D(n.TEXTURE_3D,0,O,se.width,se.height,se.depth,0,ye,ke,se.data);else if(C.isFramebufferTexture){if(Ee)if(ve)t.texStorage2D(n.TEXTURE_2D,tt,O,se.width,se.height);else{let he=se.width,ut=se.height;for(let We=0;We<tt;We++)t.texImage2D(n.TEXTURE_2D,We,O,he,ut,0,ye,ke,null),he>>=1,ut>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let he=n.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==he){he.appendChild(se),h.add(C),he.onpaint=ht=>{let dn=ht.changedElements;for(let xi of h)dn.includes(xi.image)&&(xi.needsUpdate=!0)},he.requestPaint();return}let ut;try{ut=he.getElementImageDefaultSize(se)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;he.requestPaint();return}let We=Math.ceil(ut.width),Ie=Math.ceil(ut.height);if(We===0||Ie===0)return;(Ee||L.__width!==We||L.__height!==Ie)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,We,Ie,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=We,L.__height=Ie),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,se,{width:We,height:Ie}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ve&&Ee){let he=Ze(de[0]);t.texStorage2D(n.TEXTURE_2D,tt,O,he.width,he.height)}for(let he=0,ut=de.length;he<ut;he++)ee=de[he],ve?Re&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ye,ke,ee):t.texImage2D(n.TEXTURE_2D,he,O,ye,ke,ee);C.generateMipmaps=!1}else if(ve){if(Ee){let he=Ze(se);t.texStorage2D(n.TEXTURE_2D,tt,O,he.width,he.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,ke,se)}else t.texImage2D(n.TEXTURE_2D,0,O,ye,ke,se);$(C)&&C.mipmapsAutoUpdate===!0&&_(ue),Me.__version=xe.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function An(L,C,X){if(C.image.length!==6)return;let ue=at(L,C),ae=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);let xe=i.get(ae);if(ae.version!==xe.__version||ue===!0){t.activeTexture(n.TEXTURE0+X);let Me=Mt.getPrimaries(Mt.workingColorSpace),ie=C.colorSpace===ds?null:Mt.getPrimaries(C.colorSpace),se=C.colorSpace===ds||Me===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ye=C.isCompressedTexture||C.image[0].isCompressedTexture,ke=C.image[0]&&C.image[0].isDataTexture,O=[];for(let Ie=0;Ie<6;Ie++)!ye&&!ke?O[Ie]=w(C.image[Ie],!0,s.maxCubemapSize):O[Ie]=ke?C.image[Ie].image:C.image[Ie],O[Ie]=Fe(C,O[Ie]);let ee=O[0],de=r.convert(C.format,C.colorSpace),ve=r.convert(C.type),Ee=A(C.internalFormat,de,ve,C.normalized,C.colorSpace),Re=C.isVideoTexture!==!0,tt=xe.__version===void 0||ue===!0,he=ae.dataReady,ut=y(C,ee);qe(n.TEXTURE_CUBE_MAP,C);let We;if(C.isDepthTexture){if(Ee=g(C.format===ji,C.type),tt)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ee,ee.width,ee.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ee,ee.width,ee.height,0,de,ve,null)}else if(ye){Re&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ee,ee.width,ee.height);for(let Ie=0;Ie<6;Ie++){We=O[Ie].mipmaps;for(let ht=0;ht<We.length;ht++){let dn=We[ht];C.format!==ui?de!==null?Re?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ht,0,0,dn.width,dn.height,de,dn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ht,Ee,dn.width,dn.height,0,dn.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ht,0,0,dn.width,dn.height,de,ve,dn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ht,Ee,dn.width,dn.height,0,de,ve,dn.data)}}}else{if(We=C.mipmaps,Re&&tt){We.length>0&&ut++;let Ie=Ze(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Ee,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(ke){Re?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,O[Ie].width,O[Ie].height,de,ve,O[Ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ee,O[Ie].width,O[Ie].height,0,de,ve,O[Ie].data);for(let ht=0;ht<We.length;ht++){let xi=We[ht].image[Ie].image;Re?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ht+1,0,0,xi.width,xi.height,de,ve,xi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ht+1,Ee,xi.width,xi.height,0,de,ve,xi.data)}}else{Re?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,de,ve,O[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ee,de,ve,O[Ie]);for(let ht=0;ht<We.length;ht++){let dn=We[ht];Re?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ht+1,0,0,de,ve,dn.image[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ht+1,Ee,de,ve,dn.image[Ie])}}}$(C)&&C.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),xe.__version=ae.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Ft(L,C,X,ue,ae,xe){let Me=r.convert(X.format,X.colorSpace),ie=r.convert(X.type),se=A(X.internalFormat,Me,ie,X.normalized,X.colorSpace),ye=i.get(C),ke=i.get(X);if(ke.__renderTarget=C,!ye.__hasExternalTextures){let O=Math.max(1,C.width>>xe),ee=Math.max(1,C.height>>xe);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,xe,se,O,ee,C.depth,0,Me,ie,null):t.texImage2D(ae,xe,se,O,ee,0,Me,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ce(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ae,ke.__webglTexture,0,He(C)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,ae,ke.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fn(L,C,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),C.depthBuffer){let ue=C.depthTexture,ae=ue&&ue.isDepthTexture?ue.type:null,xe=g(C.stencilBuffer,ae),Me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(C),xe,C.width,C.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(C),xe,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,xe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,L)}else{let ue=C.textures;for(let ae=0;ae<ue.length;ae++){let xe=ue[ae],Me=r.convert(xe.format,xe.colorSpace),ie=r.convert(xe.type),se=A(xe.internalFormat,Me,ie,xe.normalized,xe.colorSpace);ce(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(C),se,C.width,C.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(C),se,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,se,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function cn(L,C,X){let ue=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(C.depthTexture);ae.__renderTarget=C;let xe=ue?C.depthTexture.image[0]:C.depthTexture.image;(!ae.__webglTexture||xe.width!==C.width||xe.height!==C.height)&&(xe.width=C.width,xe.height=C.height,C.depthTexture.needsUpdate=!0),ue?oe(C.depthTexture,0):U(C.depthTexture,0);let Me=ae.__webglTexture,ie=He(C),se=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,ye=C.depthTexture.format===ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Wi)ce(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,se,Me,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ye,se,Me,0);else if(C.depthTexture.format===ji)ce(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,se,Me,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ye,se,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function En(L){let C=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let ue=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ue){let ae=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ue.removeEventListener("dispose",ae)};ue.addEventListener("dispose",ae),C.__depthDisposeCallback=ae}C.__boundDepthTexture=ue}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(X)for(let ue=0;ue<6;ue++)cn(C.__webglFramebuffer[ue],L,ue);else L.texture.mipmaps.length>0?cn(C.__webglFramebuffer[0],L,0):cn(C.__webglFramebuffer,L,0);else if(X){C.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ue]),C.__webglDepthbuffer[ue]===void 0)C.__webglDepthbuffer[ue]=n.createRenderbuffer(),Fn(C.__webglDepthbuffer[ue],L,!1);else{let ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=C.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,xe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Fn(C.__webglDepthbuffer,L,!1);else{let ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Cn(L,C,X){let ue=i.get(L);C!==void 0&&Ft(ue.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&En(L)}function $n(L){let C=L.texture,X=i.get(L),ue=i.get(C);L.addEventListener("dispose",E),I(L);let ae=L.textures,xe=L.isWebGLCubeRenderTarget===!0,Me=ae.length>1;if(Me||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=C.version,a.memory.textures++),xe){X.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(C.mipmaps.length>0){X.__webglFramebuffer[ie]=[];for(let se=0;se<C.mipmaps.length;se++)X.__webglFramebuffer[ie][se]=n.createFramebuffer()}else X.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(C.mipmaps.length>0){X.__webglFramebuffer=[];for(let ie=0;ie<C.mipmaps.length;ie++)X.__webglFramebuffer[ie]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ie=0,se=ae.length;ie<se;ie++){let ye=i.get(ae[ie]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ce(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){let se=ae[ie];X.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);let ye=r.convert(se.format,se.colorSpace),ke=r.convert(se.type),O=A(se.internalFormat,ye,ke,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),ee=He(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,O,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,X.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Fn(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),qe(n.TEXTURE_CUBE_MAP,C);for(let ie=0;ie<6;ie++)if(C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)Ft(X.__webglFramebuffer[ie][se],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Ft(X.__webglFramebuffer[ie],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);$(C)?_(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ie=0,se=ae.length;ie<se;ie++){let ye=ae[ie],ke=i.get(ye),O=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,ke.__webglTexture),qe(O,ye),Ft(X.__webglFramebuffer,L,ye,n.COLOR_ATTACHMENT0+ie,O,0),$(ye)&&_(O)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),qe(ie,C),C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)Ft(X.__webglFramebuffer[se],L,C,n.COLOR_ATTACHMENT0,ie,se);else Ft(X.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0,ie,0);$(C)?_(ie):C.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&En(L)}function H(L){let C=L.textures;for(let X=0,ue=C.length;X<ue;X++){let ae=C[X];if($(ae)&&ae.mipmapsAutoUpdate===!0){let xe=S(L),Me=i.get(ae).__webglTexture;t.bindTexture(xe,Me),_(xe),t.unbindTexture()}}}let Un=[];function Ae(L){if(L.samples>0){if(ce(L)===!1){let C=L.textures,X=L.width,ue=L.height,ae=n.COLOR_BUFFER_BIT,xe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(L),ie=C.length>1;if(ie)for(let ye=0;ye<C.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ye=0;ye<C.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let ke=i.get(C[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,X,ue,0,0,X,ue,ae,n.NEAREST),l===!0&&(Un.length=0,Un.push(n.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Un.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Un))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let ye=0;ye<C.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let ke=i.get(C[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function He(L){return Math.min(s.maxSamples,L.samples)}function ce(L){let C=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function $t(L){let C=a.render.frame;u.get(L)!==C&&(u.set(L,C),L.update())}function Fe(L,C){let X=L.colorSpace,ue=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==rr&&X!==ds&&(Mt.getTransfer(X)===Gt?(ue!==ui||ae!==ci)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",X)),C}function Ze(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=G,this.getTextureUnits=te,this.setTextureUnits=me,this.setTexture2D=U,this.setTexture2DArray=K,this.setTexture3D=ge,this.setTextureCube=oe,this.rebindTextures=Cn,this.setupRenderTarget=$n,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=En,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=ce,this.dispose=k}function L1(n,e){function t(i,s=ds){let r,a=Mt.getTransfer(s);if(i===ci)return n.UNSIGNED_BYTE;if(i===wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ch)return n.BYTE;if(i===uh)return n.SHORT;if(i===oa)return n.UNSIGNED_SHORT;if(i===Sc)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Sn)return n.HALF_FLOAT;if(i===ph)return n.ALPHA;if(i===fh)return n.RGB;if(i===ui)return n.RGBA;if(i===Wi)return n.DEPTH_COMPONENT;if(i===ji)return n.DEPTH_STENCIL;if(i===mh)return n.RED;if(i===Ac)return n.RED_INTEGER;if(i===Fs)return n.RG;if(i===Ec)return n.RG_INTEGER;if(i===Cc)return n.RGBA_INTEGER;if(i===uo||i===ho||i===po||i===fo)if(a===Gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$c||i===Rc||i===Ic||i===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lc||i===Dc||i===Nc||i===Fc||i===Uc||i===mo||i===Oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lc||i===Dc)return a===Gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fc)return r.COMPRESSED_R11_EAC;if(i===Uc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===mo)return r.COMPRESSED_RG11_EAC;if(i===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kc||i===Bc||i===zc||i===Vc||i===Gc||i===Hc||i===Wc||i===qc||i===Xc||i===Yc||i===jc||i===Zc||i===Jc||i===Kc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kc)return a===Gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qc||i===eu||i===tu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Qc)return a===Gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nu||i===iu||i===go||i===su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===nu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function U1(n,e){function t(p,v){p.matrixAutoUpdate===!0&&p.updateMatrix(),v.value.copy(p.matrix)}function i(p,v){v.color.getRGB(p.fogColor.value,Sh(n)),v.isFog?(p.fogNear.value=v.near,p.fogFar.value=v.far):v.isFogExp2&&(p.fogDensity.value=v.density)}function s(p,v,w,$,_){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(p,v):v.isMeshLambertMaterial?(r(p,v),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(p,v),h(p,v)):v.isMeshPhongMaterial?(r(p,v),u(p,v),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(p,v),d(p,v),v.isMeshPhysicalMaterial&&m(p,v,_)):v.isMeshMatcapMaterial?(r(p,v),f(p,v)):v.isMeshDepthMaterial?r(p,v):v.isMeshDistanceMaterial?(r(p,v),x(p,v)):v.isMeshNormalMaterial?r(p,v):v.isLineBasicMaterial?(a(p,v),v.isLineDashedMaterial&&o(p,v)):v.isPointsMaterial?l(p,v,w,$):v.isSpriteMaterial?c(p,v):v.isShadowMaterial?(p.color.value.copy(v.color),p.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(p,v){p.opacity.value=v.opacity,v.color&&p.diffuse.value.copy(v.color),v.emissive&&p.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.bumpMap&&(p.bumpMap.value=v.bumpMap,t(v.bumpMap,p.bumpMapTransform),p.bumpScale.value=v.bumpScale,v.side===Hn&&(p.bumpScale.value*=-1)),v.normalMap&&(p.normalMap.value=v.normalMap,t(v.normalMap,p.normalMapTransform),p.normalScale.value.copy(v.normalScale),v.side===Hn&&p.normalScale.value.negate()),v.displacementMap&&(p.displacementMap.value=v.displacementMap,t(v.displacementMap,p.displacementMapTransform),p.displacementScale.value=v.displacementScale,p.displacementBias.value=v.displacementBias),v.emissiveMap&&(p.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,p.emissiveMapTransform)),v.specularMap&&(p.specularMap.value=v.specularMap,t(v.specularMap,p.specularMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest);let w=e.get(v),$=w.envMap,_=w.envMapRotation;$&&(p.envMap.value=$,p.envMapRotation.value.setFromMatrix4(F1.makeRotationFromEuler(_)).transpose(),$.isCubeTexture&&$.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Lg),p.reflectivity.value=v.reflectivity,p.ior.value=v.ior,p.refractionRatio.value=v.refractionRatio),v.lightMap&&(p.lightMap.value=v.lightMap,p.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,p.lightMapTransform)),v.aoMap&&(p.aoMap.value=v.aoMap,p.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,p.aoMapTransform))}function a(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform))}function o(p,v){p.dashSize.value=v.dashSize,p.totalSize.value=v.dashSize+v.gapSize,p.scale.value=v.scale}function l(p,v,w,$){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.size.value=v.size*w,p.scale.value=$*.5,v.map&&(p.map.value=v.map,t(v.map,p.uvTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function c(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.rotation.value=v.rotation,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function u(p,v){p.specular.value.copy(v.specular),p.shininess.value=Math.max(v.shininess,1e-4)}function h(p,v){v.gradientMap&&(p.gradientMap.value=v.gradientMap)}function d(p,v){p.metalness.value=v.metalness,v.metalnessMap&&(p.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,p.metalnessMapTransform)),p.roughness.value=v.roughness,v.roughnessMap&&(p.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,p.roughnessMapTransform)),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)}function m(p,v,w){p.ior.value=v.ior,v.diffuseRoughness>0&&(p.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),v.sheen>0&&(p.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),p.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(p.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,p.sheenColorMapTransform)),v.sheenRoughnessMap&&(p.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,p.sheenRoughnessMapTransform))),v.clearcoat>0&&(p.clearcoat.value=v.clearcoat,p.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(p.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,p.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(p.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Hn&&p.clearcoatNormalScale.value.negate())),v.dispersion>0&&(p.dispersion.value=v.dispersion),v.retroreflectivity>0&&(p.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(p.iridescence.value=v.iridescence,p.iridescenceIOR.value=v.iridescenceIOR,p.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(p.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,p.iridescenceMapTransform)),v.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),v.transmission>0&&(p.transmission.value=v.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),v.transmissionMap&&(p.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,p.transmissionMapTransform)),p.thickness.value=v.thickness,v.thicknessMap&&(p.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=v.attenuationDistance,p.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(p.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(p.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=v.specularIntensity,p.specularColor.value.copy(v.specularColor),v.specularColorMap&&(p.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,p.specularColorMapTransform)),v.specularIntensityMap&&(p.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,v){v.matcap&&(p.matcap.value=v.matcap)}function x(p,v){let w=e.get(v).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O1(n,e,t,i){let s={},r={};function a(w,$){let _=$.program;i.uniformBlockBinding(w,_,s[w.id])}function o(w,$){let _=s[w.id];_===void 0&&(f(w),_=l(w),s[w.id]=_,w.addEventListener("dispose",p));let S=$.program;i.updateUBOMapping(w,S);let A=e.render.frame;r[w.id]!==A&&(c(w),r[w.id]=A)}function l(w){let $=n.createBuffer(),_=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,$),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),$}function c(w){let $=s[w.id],_=w.uniforms,S=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,$);for(let A=0,g=_.length;A<g;A++){let y=_[A];if(Array.isArray(y))for(let I=0,M=y.length;I<M;I++)u(y[I],A,I,S);else u(y,A,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(w,$,_,S){if(d(w,$,_,S)===!0){let A=w.__offset,g=w.value;if(Array.isArray(g)){let y=0;for(let I=0;I<g.length;I++){let M=g[I],P=x(M,!0);h(M,w.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,w.__data)}}function h(w,$,_){typeof w=="number"||typeof w=="boolean"?$[_]=w:w.isMatrix3?($[_]=w.elements[0],$[_+1]=w.elements[1],$[_+2]=w.elements[2],$[_+3]=0,$[_+4]=w.elements[3],$[_+5]=w.elements[4],$[_+6]=w.elements[5],$[_+7]=0,$[_+8]=w.elements[6],$[_+9]=w.elements[7],$[_+10]=w.elements[8],$[_+11]=0):ArrayBuffer.isView(w)?$.set(w.subarray(0,$.length-_),_):w.toArray($,_)}function d(w,$,_,S){let A=w.value,g=$+"_"+_;if(Array.isArray(A)){S[g]===void 0&&(S[g]=[]);let y=S[g],I=!1;for(let M=0;M<A.length;M++)m(A[M],y,M)===!0&&(I=!0);return I}return m(A,S,g)}function m(w,$,_){if($[_]===void 0)return typeof w=="number"||typeof w=="boolean"?$[_]=w:ArrayBuffer.isView(w)?$[_]=w.slice():$[_]=w.clone(),!0;{let S=$[_];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return $[_]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(S.equals(w)===!1)return S.copy(w),!0}}return!1}function f(w){let $=w.uniforms,_=0,S=16;for(let g=0,y=$.length;g<y;g++){let I=Array.isArray($[g])?$[g]:[$[g]];for(let M=0,P=I.length;M<P;M++){let E=I[M],T=Array.isArray(E.value)?E.value:[E.value],F=Array.isArray($[g])||Array.isArray(E.value),k=_;for(let W=0,Z=T.length;W<Z;W++){let q=T[W],G=x(q,F),te=_%S,me=te%G.boundary,le=te+me;_+=me,le!==0&&S-le<G.storage&&(_+=S-le),W===0&&(k=_),_+=G.storage}let B=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new B((_-k)/Float32Array.BYTES_PER_ELEMENT),E.__offset=k}}let A=_%S;return A>0&&(_+=S-A),w.__size=_,w.__cache={},this}function x(w,$){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=16,_.storage=48):w.isMatrix4?(_.boundary=16,_.storage=64):w.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(_.boundary=16,_.storage=w.byteLength):st("WebGLRenderer: Unsupported uniform value type.",w),$===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(w){let $=w.target;$.removeEventListener("dispose",p),n.deleteBuffer(s[$.id]),delete s[$.id],delete r[$.id]}function v(){for(let w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:v}}function B1(){return Zi===null&&(Zi=new ta(k1,16,16,Fs,Sn),Zi.name="DFG_LUT",Zi.minFilter=Vn,Zi.magFilter=Vn,Zi.wrapS=Gi,Zi.wrapT=Gi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var ex,tx,nx,ix,sx,rx,ax,ox,lx,cx,ux,dx,hx,px,fx,mx,gx,vx,bx,xx,_x,yx,Mx,Sx,wx,Tx,Ax,Ex,Cx,$x,Rx,Ix,Px,Lx,Dx,Nx,Fx,Ux,Ox,kx,Bx,zx,Vx,Gx,Hx,Wx,qx,Xx,Yx,jx,Zx,Jx,Kx,Qx,e_,t_,n_,i_,s_,r_,a_,o_,l_,c_,u_,d_,h_,p_,f_,m_,g_,v_,b_,x_,__,y_,M_,S_,w_,T_,A_,E_,C_,$_,R_,I_,P_,L_,D_,N_,F_,U_,O_,k_,B_,z_,V_,G_,H_,W_,q_,X_,Y_,j_,Z_,J_,K_,Q_,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,uy,dy,hy,py,fy,my,gy,vy,by,xy,_y,yy,My,Sy,wy,Ty,Ay,Ey,Cy,$y,Ry,Iy,Py,ft,_o,lu,Ly,sg,Dy,Nh,Le,Ji,au,Fy,wg,rg,Vy,Gy,Tg,Ag,Hy,Wy,qy,uu,iM,Eg,Cg,$g,Rg,Ig,Pg,ag,og,lg,cg,ug,Fh,Uh,Oh,Lh,la,qM,XM,pg,JM,ou,i1,r1,o1,c1,d1,f1,Bh,zh,M1,A1,E1,C1,$1,Mg,bo,Dh,D1,N1,Vh,Gh,F1,Lg,k1,Zi,du,Us=Oe(()=>{Ph();Ph();ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,fx=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sx=`#define PI 3.141592653589793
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
} // validated`,wx=`vec3 transformedNormal = objectNormal;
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
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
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
}`,zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wx=`#ifdef USE_ANISOTROPY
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
#endif`,qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zx=`PhysicalMaterial material;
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
#endif`,Jx=`uniform sampler2D dfgLUT;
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
}`,Kx=`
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c_=`#if defined( USE_POINTS_UV )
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
#endif`,u_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p_=`#if defined( USE_MORPHCOLORS )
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
#endif`,f_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O_=`float getShadowMask() {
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
}`,k_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform float backgroundBlurriness;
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`#include <common>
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
}`,ay=`#if DEPTH_PACKING == 3200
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
}`,oy=`#define DISTANCE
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
}`,ly=`#define DISTANCE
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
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
}`,hy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,my=`#define LAMBERT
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
}`,gy=`#define LAMBERT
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
}`,vy=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,xy=`#define NORMAL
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
}`,_y=`#define NORMAL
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
}`,yy=`#define PHONG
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
}`,My=`#define PHONG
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
}`,Sy=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,Ty=`#define TOON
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
}`,Ay=`#define TOON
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
}`,Ey=`uniform float size;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Ry=`uniform vec3 color;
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
}`,Iy=`uniform float rotation;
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
}`,Py=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:ex,alphahash_pars_fragment:tx,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:sx,alphatest_pars_fragment:rx,aomap_fragment:ax,aomap_pars_fragment:ox,batching_pars_vertex:lx,batching_vertex:cx,begin_vertex:ux,beginnormal_vertex:dx,bsdfs:hx,iridescence_fragment:px,bumpmap_pars_fragment:fx,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:vx,clipping_planes_vertex:bx,color_fragment:xx,color_pars_fragment:_x,color_pars_vertex:yx,color_vertex:Mx,common:Sx,defaultnormal_vertex:wx,displacementmap_pars_vertex:Tx,displacementmap_vertex:Ax,emissivemap_fragment:Ex,emissivemap_pars_fragment:Cx,colorspace_fragment:$x,colorspace_pars_fragment:Rx,envmap_fragment:Ix,envmap_common_pars_fragment:Px,envmap_pars_fragment:Lx,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:Wx,envmap_vertex:Nx,fog_vertex:Fx,fog_pars_vertex:Ux,fog_fragment:Ox,fog_pars_fragment:kx,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:zx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Gx,lights_pars_begin:Hx,lights_toon_fragment:qx,lights_toon_pars_fragment:Xx,lights_phong_fragment:Yx,lights_phong_pars_fragment:jx,lights_physical_fragment:Zx,lights_physical_pars_fragment:Jx,lights_fragment_begin:Kx,lights_fragment_maps:Qx,lights_fragment_end:e_,lightprobes_pars_fragment:t_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:a_,map_pars_fragment:o_,map_particle_fragment:l_,map_particle_pars_fragment:c_,metalnessmap_fragment:u_,metalnessmap_pars_fragment:d_,morphinstance_vertex:h_,morphcolor_vertex:p_,morphnormal_vertex:f_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:v_,normal_fragment_maps:b_,normal_pars_fragment:x_,normal_pars_vertex:__,normal_vertex:y_,normalmap_pars_fragment:M_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:T_,iridescence_pars_fragment:A_,opaque_fragment:E_,packing:C_,premultiplied_alpha_fragment:$_,project_vertex:R_,dithering_fragment:I_,dithering_pars_fragment:P_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:N_,shadowmap_pars_vertex:F_,shadowmap_vertex:U_,shadowmask_pars_fragment:O_,skinbase_vertex:k_,skinning_pars_vertex:B_,skinning_vertex:z_,skinnormal_vertex:V_,specularmap_fragment:G_,specularmap_pars_fragment:H_,tonemapping_fragment:W_,tonemapping_pars_fragment:q_,transmission_fragment:X_,transmission_pars_fragment:Y_,uv_pars_fragment:j_,uv_pars_vertex:Z_,uv_vertex:J_,worldpos_vertex:K_,background_vert:Q_,background_frag:ey,backgroundCube_vert:ty,backgroundCube_frag:ny,cube_vert:iy,cube_frag:sy,depth_vert:ry,depth_frag:ay,distance_vert:oy,distance_frag:ly,equirect_vert:cy,equirect_frag:uy,linedashed_vert:dy,linedashed_frag:hy,meshbasic_vert:py,meshbasic_frag:fy,meshlambert_vert:my,meshlambert_frag:gy,meshmatcap_vert:vy,meshmatcap_frag:by,meshnormal_vert:xy,meshnormal_frag:_y,meshphong_vert:yy,meshphong_frag:My,meshphysical_vert:Sy,meshphysical_frag:wy,meshtoon_vert:Ty,meshtoon_frag:Ay,points_vert:Ey,points_frag:Cy,shadow_vert:$y,shadow_frag:Ry,sprite_vert:Iy,sprite_frag:Py},_o=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new na(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:cs});r.uniforms.tEquirect.value=t;let a=new Dn(s,r),o=t.minFilter;return t.minFilter===hr&&(t.minFilter=Vn),new sa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},lu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sa(1,10,null),this._boxMesh=new Dn(new na(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===us||e.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=ig(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ng(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ig(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ng(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Ly=256,sg=256,Dy=512,Nh=class{constructor(e){this._cubeMapGenerator=new lu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ru(6/r),16),Ly),o=Math.min(2*a,sg),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=cu(a,!1,!1),i.texture.minFilter=Vn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ny());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===us||e.mapping===Ns?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ru(s),sg),Dy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Le={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ji={basic:{uniforms:Nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Nn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Nn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Nn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new lt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Nn([Le.points,Le.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Nn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Nn([Le.common,Le.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Nn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Nn([Le.sprite,Le.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Nn([Le.common,Le.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Nn([Le.lights,Le.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ji.physical={uniforms:Nn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};au={r:0,b:0,g:0},Fy=new tn,wg=new rt;wg.set(-1,0,0,0,1,0,0,0,1);rg=256,Vy=3,Gy=20,Tg=256,Ag=16,Hy=3,Wy=new J,qy=new lt,uu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Wy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,f=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(qy));let p=new sa(i,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=f,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rg,ru(e))}_fromTexture(e,t){e.mapping===us||e.mapping===Ns?this._setSize(e.image.length===0?rg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=cu(e,!1,!1),i=Math.log2(e)-Vy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xy(),this._integrationMaterial=Yy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ag);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Hy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Tg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};iM={[eh]:"LINEAR_TONE_MAPPING",[th]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[ih]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};Eg=new jn,Cg=new ls(1,1),$g=new to(1),Rg=new Xa,Ig=new sc,Pg=new eo,ag=[],og=[],lg=new Float32Array(16),cg=new Float32Array(9),ug=new Float32Array(4);Fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wM(t.type)}},Uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=HM(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Lh=/(\w+)(\])?(\[|\.)?/g;la=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);WM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};qM=37297,XM=0;pg=new rt;JM={[eh]:"Linear",[th]:"Reinhard",[nh]:"Cineon",[ih]:"ACESFilmic",[rh]:"AgX",[ah]:"Neutral",[sh]:"Custom"};ou=new J;i1=/^[ \t]*#include +<([\w\d./]+)>/gm;r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;o1={[oo]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};c1={[Ns]:"ENVMAP_MODE_REFRACTION"};d1={[Qd]:"ENVMAP_BLENDING_MULTIPLY",[Um]:"ENVMAP_BLENDING_MIX",[Om]:"ENVMAP_BLENDING_ADD"};f1=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zh(e),t.set(e,i)),i}},zh=class{constructor(e){this.id=f1++,this.code=e,this.usedTimes=0}};M1=0;A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`,C1=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],$1=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Mg=new tn,bo=new J,Dh=new J;D1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new no(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ln({vertexShader:D1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dn(new ur(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends qi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,f=null,x=typeof XRWebGLBinding<"u",p=new Vh,v={},w=t.getContextAttributes(),$=null,_=null,S=[],A=[],g=new et,y=null,I=null,M=new zn;M.viewport=new Qt;let P=new zn;P.viewport=new Qt;let E=[M,P],T=new _c,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let U=S[D];return U===void 0&&(U=new Qr,S[D]=U),U.getTargetRaySpace()},this.getControllerGrip=function(D){let U=S[D];return U===void 0&&(U=new Qr,S[D]=U),U.getGripSpace()},this.getHand=function(D){let U=S[D];return U===void 0&&(U=new Qr,S[D]=U),U.getHandSpace()};function B(D){let U=A.indexOf(D.inputSource);if(U===-1)return;let K=S[U];K!==void 0&&(K.update(D.inputSource,D.frame,c||a),K.dispatchEvent({type:D.type,data:D.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let D=0;D<S.length;D++){let U=A[D];U!==null&&(A[D]=null,S[D].disconnect(U))}F=null,k=null,p.reset();for(let D in v)delete v[D];if(e.setRenderTarget($),m=null,d=null,h=null,s=null,_=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),I!==null){let D=I.camera;D.fov=I.fov,D.zoom=I.zoom,D.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,i.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,i.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if($=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),w.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ge=null,oe=null;w.depth&&(oe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=w.stencil?ji:Wi,ge=w.stencil?pr:Ii);let De={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(De),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new vn(d.textureWidth,d.textureHeight,{format:ui,type:ci,depthTexture:new ls(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let K={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new vn(m.framebufferWidth,m.framebufferHeight,{format:ui,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(D){for(let U=0;U<D.removed.length;U++){let K=D.removed[U],ge=A.indexOf(K);ge>=0&&(A[ge]=null,S[ge].disconnect(K))}for(let U=0;U<D.added.length;U++){let K=D.added[U],ge=A.indexOf(K);if(ge===-1){for(let De=0;De<S.length;De++)if(De>=A.length){A.push(K),ge=De;break}else if(A[De]===null){A[De]=K,ge=De;break}if(ge===-1)break}let oe=S[ge];oe&&oe.connect(K)}}function q(D,U){U===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(U.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let U=D.near,K=D.far;p.texture!==null&&(p.depthNear>0&&(U=p.depthNear),p.depthFar>0&&(K=p.depthFar)),T.near=P.near=M.near=U,T.far=P.far=M.far=K,(F!==T.near||k!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),F=T.near,k=T.far),T.layers.mask=D.layers.mask|6,M.layers.mask=T.layers.mask&-5,P.layers.mask=T.layers.mask&-3;let ge=D.parent,oe=T.cameras;q(T,ge);for(let De=0;De<oe.length;De++)q(oe[De],ge);T.projectionMatrix.copy(M.projectionMatrix),T.projectionMatrixInverse.copy(M.projectionMatrixInverse),I===null&&D.isPerspectiveCamera&&(I={camera:D,fov:D.fov,zoom:D.zoom}),G(D,T,ge)};function G(D,U,K){K===null?D.matrix.copy(U.matrixWorld):(D.matrix.copy(K.matrixWorld),D.matrix.invert(),D.matrix.multiply(U.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(U.projectionMatrix),D.projectionMatrixInverse.copy(U.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=tc*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=D)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(T)},this.getCameraTexture=function(D){return v[D]};let te=null;function me(D,U){if(u=U.getViewerPose(c||a),f=U,u!==null){let K=u.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let ge=!1;K.length!==T.cameras.length&&(T.cameras.length=0,ge=!0);for(let $e=0;$e<K.length;$e++){let qe=K[$e],at=null;if(m!==null)at=m.getViewport(qe);else{let nn=h.getViewSubImage(d,qe);at=nn.viewport,$e===0&&(e.setRenderTargetTextures(_,nn.colorTexture,nn.depthStencilTexture),e.setRenderTarget(_))}let ot=E[$e];ot===void 0&&(ot=new zn,ot.layers.enable($e),ot.viewport=new Qt,E[$e]=ot),ot.matrix.fromArray(qe.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(qe.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(at.x,at.y,at.width,at.height),$e===0&&(T.matrix.copy(ot.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ge===!0&&T.cameras.push(ot)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let $e=h.getDepthInformation(K[0]);$e&&$e.isValid&&$e.texture&&p.init($e,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let $e=0;$e<K.length;$e++){let qe=K[$e].camera;if(qe){let at=v[qe];at||(at=new no,v[qe]=at);let ot=h.getCameraImage(qe);at.sourceTexture=ot}}}}for(let K=0;K<S.length;K++){let ge=A[K],oe=S[K];ge!==null&&oe!==void 0&&oe.update(ge,U,c||a)}te&&te(D,U),U.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:U}),f=null}let le=new Sg;le.setAnimationLoop(me),this.setAnimationLoop=function(D){te=D},this.dispose=function(){}}},F1=new tn,Lg=new rt;Lg.set(-1,0,0,0,1,0,0,0,1);k1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;du=class{constructor(e={}){let{canvas:t=jm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=ci}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=m,p=new Set([Cc,Ec,Ac]),v=new Set([ci,Ii,oa,pr,wc,Tc]),w=new Uint32Array(4),$=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,A=null,g=[],y=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,P=!1,E=null,T=null,F=null,k=null;this._outputColorSpace=oi;let B=0,W=0,Z=null,q=-1,G=null,te=new Qt,me=new Qt,le=null,D=new lt(0),U=0,K=t.width,ge=t.height,oe=1,De=null,Ke=null,$e=new Qt(0,0,K,ge),qe=new Qt(0,0,K,ge),at=!1,ot=new lr,nn=new rc,Ht=!1,An=!1,Ft=new tn,Fn=new J,cn=new Qt,En={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Cn=!1;function $n(){return Z===null?oe:1}let H=i;function Un(R,V){return t.getContext(R,V)}let Ae,He,ce,$t,Fe,Ze,L,C,X,ue,ae,xe,Me,ie,se,ye,ke,O,ee,de,ve,Ee,Re;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),H===null){let V="webgl2";if(H=Un(V,R),H===null)throw Un(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(R){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),nt("WebGLRenderer: "+R.message),R}function tt(){Ae=new Jy(H),Ae.init(),ve=new L1(H,Ae),He=new By(H,Ae,e,ve),ce=new I1(H,Ae),He.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),T=H.createFramebuffer(),F=H.createFramebuffer(),k=H.createFramebuffer(),$t=new eM(H),Fe=new v1,Ze=new P1(H,Ae,ce,Fe,He,ve,$t),L=new Zy(M),C=new Qb(H),Ee=new Oy(H,C),X=new Ky(H,C,$t,Ee),ue=new nM(H,X,C,Ee,$t),O=new tM(H,He,Ze),se=new zy(Fe),ae=new g1(M,L,Ae,He,Ee,se),xe=new U1(M,Fe),Me=new x1,ie=new T1(Ae),ke=new Uy(M,L,ce,ue,f,l),ye=new R1(M,ue,He),Re=new O1(H,$t,He,ce),ee=new ky(H,Ae,$t),de=new Qy(H,Ae,$t),$t.programs=ae.programs,M.capabilities=He,M.extensions=Ae,M.properties=Fe,M.renderLists=Me,M.shadowMap=ye,M.state=ce,M.info=$t}x!==ci&&(I=new sM(x,t.width,t.height,o,s,r));let he=new Gh(M,H);this.xr=he,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(R){R===void 0||R===oe||(oe=R,this.setSize(K,ge,!1))},this.getSize=function(R){return R.set(K,ge)},this.setSize=function(R,V,Q=!0){if(he.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}K=R,ge=V,t.width=Math.floor(R*oe),t.height=Math.floor(V*oe),Q===!0&&(t.style.width=R+"px",t.style.height=V+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(K*oe,ge*oe).floor()},this.setDrawingBufferSize=function(R,V,Q){K=R,ge=V,oe=Q,t.width=Math.floor(R*Q),t.height=Math.floor(V*Q),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(x===ci){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(te)},this.getViewport=function(R){return R.copy($e)},this.setViewport=function(R,V,Q,Y){R.isVector4?$e.set(R.x,R.y,R.z,R.w):$e.set(R,V,Q,Y),ce.viewport(te.copy($e).multiplyScalar($n()).round())},this.getScissor=function(R){return R.copy(qe)},this.setScissor=function(R,V,Q,Y){R.isVector4?qe.set(R.x,R.y,R.z,R.w):qe.set(R,V,Q,Y),ce.scissor(me.copy(qe).multiplyScalar($n()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(R){ce.setScissorTest(at=R)},this.setOpaqueSort=function(R){De=R},this.setTransparentSort=function(R){Ke=R},this.getClearColor=function(R){return R.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,Q=!0){let Y=0;if(R){let j=!1;if(Z!==null){let Se=Z.texture.format;j=p.has(Se)}if(j){let Se=Z.texture.type,Be=v.has(Se),we=ke.getClearColor(),Ne=ke.getClearAlpha(),je=we.r,it=we.g,wt=we.b;Be?(w[0]=je,w[1]=it,w[2]=wt,w[3]=Ne,H.clearBufferuiv(H.COLOR,0,w)):($[0]=je,$[1]=it,$[2]=wt,$[3]=Ne,H.clearBufferiv(H.COLOR,0,$))}else Y|=H.COLOR_BUFFER_BIT}V&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),E=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),I!==null&&I.dispose(),ke.dispose(),Me.dispose(),ie.dispose(),Ze.dispose(),Fe.dispose(),L.dispose(),ue.dispose(),X.dispose(),Ee.dispose(),Re.dispose(),ae.dispose(),he.dispose(),he.removeEventListener("sessionstart",yp),he.removeEventListener("sessionend",Mp),zs.stop()};function ut(R){R.preventDefault(),yh("WebGLRenderer: Context Lost."),P=!0}function We(){yh("WebGLRenderer: Context Restored."),P=!1;let R=$t.autoReset,V=ye.enabled,Q=ye.autoUpdate,Y=ye.needsUpdate,j=ye.type;tt(),$t.autoReset=R,ye.enabled=V,ye.autoUpdate=Q,ye.needsUpdate=Y,ye.type=j}function Ie(R){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ht(R){let V=R.target;V.removeEventListener("dispose",ht),dn(V)}function dn(R){xi(R),Fe.remove(R)}function xi(R){let V=Fe.get(R).programs;V!==void 0&&(V.forEach(function(Q){ae.releaseProgram(Q)}),(R.isShaderMaterial||R.isNodeMaterial)&&ae.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Q,Y,j,Se){V===null&&(V=En);let Be=j.isMesh&&j.matrixWorld.determinantAffine()<0,we=Iv(R,V,Q,Y,j);ce.setMaterial(Y,Be);let Ne=Q.index,je=1;if(Y.wireframe===!0){if(Ne=X.getWireframeAttribute(Q),Ne===void 0)return;je=2}let it=Q.drawRange,wt=Q.attributes.position,Ge=it.start*je,vt=(it.start+it.count)*je;Se!==null&&(Ge=Math.max(Ge,Se.start*je),vt=Math.min(vt,(Se.start+Se.count)*je)),Ne!==null?(Ge=Math.max(Ge,0),vt=Math.min(vt,Ne.count)):wt!=null&&(Ge=Math.max(Ge,0),vt=Math.min(vt,wt.count));let sn=vt-Ge;if(sn<0||sn===1/0)return;Ee.setup(j,Y,we,Q,Ne);let Yt,Wt=ee;if(Ne!==null&&(Yt=C.get(Ne),Wt=de,Wt.setIndex(Yt)),j.isMesh)Y.wireframe===!0?(ce.setLineWidth(Y.wireframeLinewidth*$n()),Wt.setMode(H.LINES)):Wt.setMode(H.TRIANGLES);else if(j.isLine){let Rn=Y.linewidth;Rn===void 0&&(Rn=1),ce.setLineWidth(Rn*$n()),j.isLineSegments?Wt.setMode(H.LINES):j.isLineLoop?Wt.setMode(H.LINE_LOOP):Wt.setMode(H.LINE_STRIP)}else j.isPoints?Wt.setMode(H.POINTS):j.isSprite&&Wt.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))Wt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Rn=j._multiDrawStarts,ze=j._multiDrawCounts,On=j._multiDrawCount,Ot=Ne?C.get(Ne).bytesPerElement:1,Vs=Fe.get(Y).currentProgram.getUniforms();for(let In=0;In<On;In++)Vs.setValue(H,"_gl_DrawID",In),Wt.render(Rn[In]/Ot,ze[In])}else if(j.isInstancedMesh)Wt.renderInstances(Ge,sn,j.count);else if(Q.isInstancedBufferGeometry){let Rn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ze=Math.min(Q.instanceCount,Rn);Wt.renderInstances(Ge,sn,ze)}else Wt.render(Ge,sn)};function _p(R,V,Q,Y){E!==null&&R.isNodeMaterial&&E.setObject(Y,R),Ht===!0&&se.setState(R,Q,!1),R.transparent===!0&&R.side===gi&&R.forceSinglePass===!1?(R.side=Hn,R.needsUpdate=!0,Ta(R,V,Y),R.side=Ls,R.needsUpdate=!0,Ta(R,V,Y),R.side=gi):Ta(R,V,Y)}this.compile=function(R,V,Q=null){Q===null&&(Q=R),E!==null&&E.renderStart(R,V,Q),A=ie.get(Q),A.init(V),y.push(A),Q.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),R!==Q&&R.traverseVisible(function(j){j.isLight&&j.layers.test(V.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),A.setupLights(),E!==null&&E.updateLights(A.state.lightsArray),An=this.localClippingEnabled,Ht=se.init(this.clippingPlanes,An),Ht===!0&&se.setGlobalState(this.clippingPlanes,V),E!==null&&ye.render(A.state.shadowsArray,Q,V);let Y=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Se=j.material;if(Se)if(Array.isArray(Se))for(let Be=0;Be<Se.length;Be++){let we=Se[Be];_p(we,Q,V,j),Y.add(we)}else _p(Se,Q,V,j),Y.add(Se)}),A=y.pop(),E!==null&&E.renderEnd(),Y},this.compileAsync=function(R,V,Q=null){let Y=this.compile(R,V,Q);return new Promise(j=>{function Se(){if(Y.forEach(function(Be){let Ne=Fe.get(Be).currentProgram;(Ne===void 0||Ne.isReady())&&Y.delete(Be)}),Y.size===0){j(R);return}setTimeout(Se,10)}Ae.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Xu=null;function $v(R){Xu&&Xu(R)}function yp(){zs.stop()}function Mp(){zs.start()}let zs=new Sg;zs.setAnimationLoop($v),typeof self<"u"&&zs.setContext(self),this.setAnimationLoop=function(R){Xu=R,he.setAnimationLoop(R),R===null?zs.stop():zs.start()},he.addEventListener("sessionstart",yp),he.addEventListener("sessionend",Mp),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;E!==null&&E.renderStart(R,V);let Q=he.enabled===!0&&he.isPresenting===!0,Y=I!==null&&(Z===null||Q)&&I.begin(M,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(V),V=he.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,V,Z),A=ie.get(R,y.length),A.init(V),A.state.textureUnits=Ze.getTextureUnits(),y.push(A),Ft.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?nn.setFromArrayCamera(V):ot.setFromProjectionMatrix(Ft,mi,V.reversedDepth),An=this.localClippingEnabled,Ht=se.init(this.clippingPlanes,An),S=Me.get(R,g.length),S.init(),g.push(S),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Be=M.xr.getDepthSensingMesh();Be!==null&&Yu(Be,V,-1/0,M.sortObjects)}Yu(R,V,0,M.sortObjects),S.finish(),E!==null&&E.updateLights(A.state.lightsArray),M.sortObjects===!0&&S.sort(De,Ke),Cn=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Cn&&ke.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&se.beginShadows();let j=A.state.shadowsArray;if(ye.render(j,R,V),Ht===!0&&se.endShadows(),(Y&&I.hasRenderPass())===!1){let Be=S.opaque,we=S.transmissive;if(A.setupLights(),V.isArrayCamera){let Ne=V.cameras;if(we.length>0)for(let je=0,it=Ne.length;je<it;je++){let wt=Ne[je];wp(Be,we,R,wt)}Cn&&ke.render(R);for(let je=0,it=Ne.length;je<it;je++){let wt=Ne[je];Sp(S,R,wt,wt.viewport)}}else we.length>0&&wp(Be,we,R,V),Cn&&ke.render(R),Sp(S,R,V)}Z!==null&&W===0&&(Ze.updateMultisampleRenderTarget(Z),Ze.updateRenderTargetMipmap(Z)),Y&&I.end(M),R.isScene===!0&&R.onAfterRender(M,R,V),Ee.resetDefaultState(),q=-1,G=null,y.pop(),y.length>0?(A=y[y.length-1],Ze.setTextureUnits(A.state.textureUnits),Ht===!0&&se.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,E!==null&&E.renderEnd()};function Yu(R,V,Q,Y){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)A.pushLight(R),R.castShadow&&A.pushShadow(R);else if(R.isSprite){let Be=V.isArrayCamera?nn:ot;if(!R.frustumCulled||R.intersectsFrustum(Be)){Y&&cn.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ft);let we=ue.update(R),Ne=R.material;Ne.visible&&S.push(R,we,Ne,Q,cn.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Be=V.isArrayCamera?nn:ot;if(!R.frustumCulled||R.intersectsFrustum(Be)){let we=ue.update(R),Ne=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),cn.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),cn.copy(we.boundingSphere.center)),cn.applyMatrix4(R.matrixWorld).applyMatrix4(Ft)),Array.isArray(Ne)){let je=we.groups;for(let it=0,wt=je.length;it<wt;it++){let Ge=je[it],vt=Ne[Ge.materialIndex];vt&&vt.visible&&S.push(R,we,vt,Q,cn.z,Ge,V)}}else Ne.visible&&S.push(R,we,Ne,Q,cn.z,null,V)}}}let Se=R.children;for(let Be=0,we=Se.length;Be<we;Be++)Yu(Se[Be],V,Q,Y)}function Sp(R,V,Q,Y){let{opaque:j,transmissive:Se,transparent:Be}=R;A.setupLightsView(Q),Ht===!0&&se.setGlobalState(M.clippingPlanes,Q),Y&&ce.viewport(te.copy(Y)),j.length>0&&zo(j,V,Q),Se.length>0&&zo(Se,V,Q),Be.length>0&&zo(Be,V,Q),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function wp(R,V,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Y.id]===void 0){let Ge=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Y.id]=new vn(1,1,{generateMipmaps:!0,type:Ge?Sn:ci,minFilter:hr,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Se=A.state.transmissionRenderTarget[Y.id],Be=Y.viewport||te;Se.setSize(Be.z*M.transmissionResolutionScale,Be.w*M.transmissionResolutionScale);let we=M.getRenderTarget(),Ne=M.getActiveCubeFace(),je=M.getActiveMipmapLevel();M.setRenderTarget(Se),M.getClearColor(D),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),Cn&&ke.render(Q);let it=M.toneMapping;M.toneMapping=Yi;let wt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),A.setupLightsView(Y),Ht===!0&&se.setGlobalState(M.clippingPlanes,Y),zo(R,Q,Y),Ze.updateMultisampleRenderTarget(Se),Ze.updateRenderTargetMipmap(Se),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let vt=0,sn=V.length;vt<sn;vt++){let Yt=V[vt],{object:Wt,geometry:Rn,material:ze,group:On}=Yt;if(ze.side===gi&&Wt.layers.test(Y.layers)){let Ot=ze.side;ze.side=Hn,ze.needsUpdate=!0,Tp(Wt,Q,Y,Rn,ze,On),ze.side=Ot,ze.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ze.updateMultisampleRenderTarget(Se),Ze.updateRenderTargetMipmap(Se))}M.setRenderTarget(we,Ne,je),M.setClearColor(D,U),wt!==void 0&&(Y.viewport=wt),M.toneMapping=it}function zo(R,V,Q){let Y=V.isScene===!0?V.overrideMaterial:null;for(let j=0,Se=R.length;j<Se;j++){let Be=R[j],{object:we,geometry:Ne,group:je}=Be,it=Be.material;it.allowOverride===!0&&Y!==null&&(it=Y),we.layers.test(Q.layers)&&Tp(we,V,Q,Ne,it,je)}}function Tp(R,V,Q,Y,j,Se){E!==null&&j.isNodeMaterial&&E.setObject(R,j),R.onBeforeRender(M,V,Q,Y,j,Se),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(M,V,Q,Y,R,Se),j.transparent===!0&&j.side===gi&&j.forceSinglePass===!1?(j.side=Hn,j.needsUpdate=!0,M.renderBufferDirect(Q,V,Y,j,R,Se),j.side=Ls,j.needsUpdate=!0,M.renderBufferDirect(Q,V,Y,j,R,Se),j.side=gi):M.renderBufferDirect(Q,V,Y,j,R,Se),R.onAfterRender(M,V,Q,Y,j,Se)}function Ap(R){let V=0;for(let Q of R)Q.texture!==null&&V++;return V}function Ta(R,V,Q){V.isScene!==!0&&(V=En);let Y=Fe.get(R),j=A.state.lights,Se=A.state.shadowsArray,Be=j.state.version,we=ae.getParameters(R,j.state,Se,V,Q,A.state.lightProbeGridArray),Ne=ae.getProgramCacheKey(we),je=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=L.get(R.envMap||Y.environment,it),Y.envMapRotation=Y.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",ht),je=new Map,Y.programs=je,Y.programVariants=new Map);let wt=je.get(Ne);if(wt!==void 0){if(Y.currentProgram===wt&&Y.lightsStateVersion===Be)return Cp(R,we),wt}else we.uniforms=ae.getUniforms(R),E!==null&&R.isNodeMaterial&&E.build(R,Q,we),R.onBeforeCompile(we,M),wt=ae.acquireProgram(we,Ne),je.set(Ne,wt),Y.uniforms=we.uniforms;let Ge=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=se.uniform),Cp(R,we),Y.needsLights=Lv(R),Y.lightsStateVersion=Be,Y.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.sunLights.value=j.state.sun,Ge.sunLightShadows.value=j.state.sunShadow,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.sunShadowMatrix.value=j.state.sunShadowMatrix,Ge.sunShadowCascade.value=j.state.sunShadowCascade,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=Ap(A.state.lightProbeGridArray),Y.currentProgram=wt,Y.uniformsList=null,wt}function Rv(R,V,Q,Y,j){let Se=Fe.get(R),Be=Se.currentProgram.id+","+Y+","+j,we=Se.programVariants.get(Be);return we===void 0?(we=Ta(R,V,Q),Se.programVariants.set(Be,we)):(Se.currentProgram=we,Se.uniformsList=null,Se.outputColorSpace=Y,Se.toneMapping=j),we}function Ep(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=la.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Cp(R,V){let Q=Fe.get(R);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function Iv(R,V,Q,Y,j){V.isScene!==!0&&(V=En),Ze.resetTextureUnits();let Se=V.fog,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,we=Z===null?M.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Mt.workingColorSpace,Ne=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,je=L.get(Y.envMap||Be,Ne),it=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,wt=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ge=!!Q.morphAttributes.position,vt=!!Q.morphAttributes.normal,sn=!!Q.morphAttributes.color,Yt=Yi;Y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Yt=M.toneMapping);let Wt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Rn=Wt!==void 0?Wt.length:0,ze=Fe.get(Y),On=A.state.lights;if(Ht===!0&&(An===!0||R!==G)){let Zt=R===G&&Y.id===q;se.setState(Y,R,Zt)}let Ot=!1,Vs=!1;Y.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==On.state.version||j.isBatchedMesh&&ze.batching===!1||!j.isBatchedMesh&&ze.batching===!0||j.isBatchedMesh&&ze.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ze.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ze.instancing===!1||!j.isInstancedMesh&&ze.instancing===!0||j.isSkinnedMesh&&ze.skinning===!1||!j.isSkinnedMesh&&ze.skinning===!0||j.isInstancedMesh&&ze.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ze.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ze.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ze.instancingMorph===!1&&j.morphTexture!==null||ze.envMap!==je||Y.fog===!0&&ze.fog!==Se||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==se.numPlanes||ze.numIntersection!==se.numIntersection)||ze.vertexAlphas!==it||ze.vertexTangents!==wt||ze.morphTargets!==Ge||ze.morphNormals!==vt||ze.morphColors!==sn||ze.morphTargetsCount!==Rn||ze.numLightProbeGrids!==Ap(A.state.lightProbeGridArray)?Ot=!0:(ze.outputColorSpace!==we||ze.toneMapping!==Yt)&&(Vs=!0):(Ot=!0,ze.__version=Y.version);let In=ze.currentProgram;(Ot===!0||Vs===!0)&&(In=Vs===!0?Rv(Y,V,j,we,Yt):Ta(Y,V,j),E&&Y.isNodeMaterial&&E.onUpdateProgram(Y,In,ze));let Vo=!1,vs=!1,Gs=!1,Nt=In.getUniforms(),_n=ze.uniforms;if(ce.useProgram(In.program)&&(Vo=!0,vs=!0,Gs=!0),Y.id!==q&&(q=Y.id,vs=!0),Vo||G!==R){ce.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Nt.setValue(H,"projectionMatrix",R.projectionMatrix),Nt.setValue(H,"viewMatrix",R.matrixWorldInverse);let pn=Nt.map.cameraPosition;pn!==void 0&&pn.setValue(H,Fn.setFromMatrixPosition(R.matrixWorld)),He.logarithmicDepthBuffer&&Nt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Nt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),G!==R&&(G=R,vs=!0,Gs=!0)}if(ze.needsLights&&(On.state.sunShadowMap.length>0&&Nt.setValue(H,"sunShadowMap",On.state.sunShadowMap,Ze),On.state.directionalShadowMap.length>0&&Nt.setValue(H,"directionalShadowMap",On.state.directionalShadowMap,Ze),On.state.spotShadowMap.length>0&&Nt.setValue(H,"spotShadowMap",On.state.spotShadowMap,Ze),On.state.pointShadowMap.length>0&&Nt.setValue(H,"pointShadowMap",On.state.pointShadowMap,Ze)),j.isSkinnedMesh){Nt.setOptional(H,j,"bindMatrix"),Nt.setOptional(H,j,"bindMatrixInverse");let Zt=j.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Nt.setValue(H,"boneTexture",Zt.boneTexture,Ze))}j.isBatchedMesh&&(Nt.setOptional(H,j,"batchingTexture"),Nt.setValue(H,"batchingTexture",j._matricesTexture,Ze),Nt.setOptional(H,j,"batchingIdTexture"),Nt.setValue(H,"batchingIdTexture",j._indirectTexture,Ze),Nt.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&Nt.setValue(H,"batchingColorTexture",j._colorsTexture,Ze));let _i=Q.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&O.update(j,Q,In),(vs||ze.receiveShadow!==j.receiveShadow)&&(ze.receiveShadow=j.receiveShadow,Nt.setValue(H,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(_n.envMapIntensity.value=V.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=B1()),vs){if(Nt.setValue(H,"toneMappingExposure",M.toneMappingExposure),ze.needsLights&&Pv(_n,Gs),Se&&Y.fog===!0&&xe.refreshFogUniforms(_n,Se),xe.refreshMaterialUniforms(_n,Y,oe,ge,A.state.transmissionRenderTarget[R.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Zt=_,pn=0;for(let Di of A.state.lightProbeGridArray)Di.texture!==null&&(Zt.textures[pn]=Di.texture,Zt.min[pn]=Di.boundingBox.min,Zt.max[pn]=Di.boundingBox.max,Zt.resolution[pn]=Di.resolution,Zt.intensity[pn]=Di.intensity,pn++);for(let Di in Zt)Zt[Di].length=pn;_n.probesSH.value=Zt.textures,_n.probesMin.value=Zt.min,_n.probesMax.value=Zt.max,_n.probesResolution.value=Zt.resolution,_n.probesIntensity.value=Zt.intensity}la.upload(H,Ep(ze),_n,Ze)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(la.upload(H,Ep(ze),_n,Ze),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Nt.setValue(H,"center",j.center),Nt.setValue(H,"modelViewMatrix",j.modelViewMatrix),Nt.setValue(H,"normalMatrix",j.normalMatrix),Nt.setValue(H,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let Zt=Y.uniformsGroups;for(let pn=0,Di=Zt.length;pn<Di;pn++){let Rp=Zt[pn];Re.update(Rp,In),Re.bind(Rp,In)}}return In}function Pv(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Lv(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,V,Q){let Y=Fe.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Fe.get(R.texture).__webglTexture=V,Fe.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let Q=Fe.get(R);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,Q=0){Z=R,B=V,W=Q;let Y=null,j=!1,Se=!1;if(R){let we=Fe.get(R);if(we.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(H.FRAMEBUFFER,we.__webglFramebuffer),te.copy(R.viewport),me.copy(R.scissor),le=R.scissorTest,ce.viewport(te),ce.scissor(me),ce.setScissorTest(le),q=-1;return}else if(we.__webglFramebuffer===void 0)Ze.setupRenderTarget(R);else if(we.__hasExternalTextures)Ze.rebindTextures(R,Fe.get(R.texture).__webglTexture,Fe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let it=R.depthTexture;if(we.__boundDepthTexture!==it){if(it!==null&&Fe.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(R)}}let Ne=R.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Se=!0);let je=Fe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[V])?Y=je[V][Q]:Y=je[V],j=!0):R.samples>0&&Ze.useMultisampledRTT(R)===!1?Y=Fe.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?Y=je[Q]:Y=je,te.copy(R.viewport),me.copy(R.scissor),le=R.scissorTest}else te.copy($e).multiplyScalar(oe).round(),me.copy(qe).multiplyScalar(oe).round(),le=at;if(Q!==0&&(Y=T),ce.bindFramebuffer(H.FRAMEBUFFER,Y)&&ce.drawBuffers(R,Y),ce.viewport(te),ce.scissor(me),ce.setScissorTest(le),j){let we=Fe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,we.__webglTexture,Q)}else if(Se){let we=V;for(let Ne=0;Ne<R.textures.length;Ne++){let je=Fe.get(R.textures[Ne]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ne,je.__webglTexture,Q,we)}}else if(R!==null&&Q!==0){let we=Fe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,we.__webglTexture,Q)}q=-1};function $p(R){let V=Fe.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=He.textureFormatReadable(R.format),V.__typeReadable=He.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,Q,Y,j,Se,Be,we=0){if(!(R&&R.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let je=ce.getBoundFramebuffer(H.READ_FRAMEBUFFER);ce.bindFramebuffer(H.READ_FRAMEBUFFER,Ne);try{let it=R.textures[we],wt=it.format,Ge=it.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let vt=$p(it);if(vt.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Y&&Q>=0&&Q<=R.height-j&&H.readPixels(V,Q,Y,j,ve.convert(wt),ve.convert(Ge),Se)}finally{ce.bindFramebuffer(H.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,V,Q,Y,j,Se,Be,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(V>=0&&V<=R.width-Y&&Q>=0&&Q<=R.height-j){let je=ce.getBoundFramebuffer(H.READ_FRAMEBUFFER);ce.bindFramebuffer(H.READ_FRAMEBUFFER,Ne);let it=R.textures[we],wt=it.format,Ge=it.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let vt=$p(it);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,sn),H.bufferData(H.PIXEL_PACK_BUFFER,Se.byteLength,H.STREAM_READ),H.readPixels(V,Q,Y,j,ve.convert(wt),ve.convert(Ge),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(H.READ_FRAMEBUFFER,je);let Yt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Jm(H,Yt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,sn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Se),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(sn),H.deleteSync(Yt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,Q=0){let Y=Math.pow(2,-Q),j=Math.floor(R.image.width*Y),Se=Math.floor(R.image.height*Y),Be=V!==null?V.x:0,we=V!==null?V.y:0;Ze.setTexture2D(R,0),ce.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Q,0,0,Be,we,j,Se),ce.unbindTexture()},this.copyTextureToTexture=function(R,V,Q=null,Y=null,j=0,Se=0){let Be,we,Ne,je,it,wt,Ge,vt,sn,Yt=R.isCompressedTexture?R.mipmaps[Se]:R.image;if(Q!==null)Be=Q.max.x-Q.min.x,we=Q.max.y-Q.min.y,Ne=Q.isBox3?Q.max.z-Q.min.z:1,je=Q.min.x,it=Q.min.y,wt=Q.isBox3?Q.min.z:0;else{let Nt=Math.pow(2,-j);Be=Math.floor(R.width*Nt),we=Math.floor(R.height*Nt),R.isDataArrayTexture?Ne=Yt.depth:R.isData3DTexture?Ne=Math.floor(Yt.depth*Nt):Ne=1,je=0,it=0,wt=0}Y!==null?(Ge=Y.x,vt=Y.y,sn=Y.z):(Ge=0,vt=0,sn=0);let Wt=ve.convert(V.format),Rn=ve.convert(V.type),ze;V.isData3DTexture?(Ze.setTexture3D(V,0),ze=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ze.setTexture2DArray(V,0),ze=H.TEXTURE_2D_ARRAY):(Ze.setTexture2D(V,0),ze=H.TEXTURE_2D),ce.activeTexture(H.TEXTURE0),ce.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),ce.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ce.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let On=ce.getParameter(H.UNPACK_ROW_LENGTH),Ot=ce.getParameter(H.UNPACK_IMAGE_HEIGHT),Vs=ce.getParameter(H.UNPACK_SKIP_PIXELS),In=ce.getParameter(H.UNPACK_SKIP_ROWS),Vo=ce.getParameter(H.UNPACK_SKIP_IMAGES);ce.pixelStorei(H.UNPACK_ROW_LENGTH,Yt.width),ce.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Yt.height),ce.pixelStorei(H.UNPACK_SKIP_PIXELS,je),ce.pixelStorei(H.UNPACK_SKIP_ROWS,it),ce.pixelStorei(H.UNPACK_SKIP_IMAGES,wt);let vs=R.isDataArrayTexture||R.isData3DTexture,Gs=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Nt=Fe.get(R),_n=Fe.get(V),_i=Fe.get(Nt.__renderTarget),Zt=Fe.get(_n.__renderTarget);ce.bindFramebuffer(H.READ_FRAMEBUFFER,_i.__webglFramebuffer),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let pn=0;pn<Ne;pn++)vs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fe.get(R).__webglTexture,j,wt+pn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fe.get(V).__webglTexture,Se,sn+pn)),H.blitFramebuffer(je,it,je+Be,it+we,Ge,vt,Ge+Be,vt+we,H.DEPTH_BUFFER_BIT,H.NEAREST);ce.bindFramebuffer(H.READ_FRAMEBUFFER,null),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||Fe.has(R)){let Nt=Fe.get(R),_n=Fe.get(V);ce.bindFramebuffer(H.READ_FRAMEBUFFER,F),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let _i=0;_i<Ne;_i++)vs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Nt.__webglTexture,j,wt+_i):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Nt.__webglTexture,j),Gs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_n.__webglTexture,Se,sn+_i):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_n.__webglTexture,Se),j!==0?H.blitFramebuffer(je,it,je+Be,it+we,Ge,vt,Ge+Be,vt+we,H.COLOR_BUFFER_BIT,H.NEAREST):Gs?H.copyTexSubImage3D(ze,Se,Ge,vt,sn+_i,je,it,Be,we):H.copyTexSubImage2D(ze,Se,Ge,vt,je,it,Be,we);ce.bindFramebuffer(H.READ_FRAMEBUFFER,null),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Gs?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(ze,Se,Ge,vt,sn,Be,we,Ne,Wt,Rn,Yt.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(ze,Se,Ge,vt,sn,Yt.width,Yt.height,Ne,Wt,Yt.data):H.texSubImage3D(ze,Se,Ge,vt,sn,Be,we,Ne,Wt,Rn,Yt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Se,Ge,vt,Be,we,Wt,Rn,Yt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Se,Ge,vt,Yt.width,Yt.height,Wt,Yt.data):H.texSubImage2D(H.TEXTURE_2D,Se,Ge,vt,Be,we,Wt,Rn,Yt);ce.pixelStorei(H.UNPACK_ROW_LENGTH,On),ce.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ot),ce.pixelStorei(H.UNPACK_SKIP_PIXELS,Vs),ce.pixelStorei(H.UNPACK_SKIP_ROWS,In),ce.pixelStorei(H.UNPACK_SKIP_IMAGES,Vo),Se===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(ze),ce.unbindTexture()},this.initRenderTarget=function(R){Fe.get(R).__webglFramebuffer===void 0&&Ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ze.setTextureCube(R,0):R.isData3DTexture?Ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ze.setTexture2DArray(R,0):Ze.setTexture2D(R,0),ce.unbindTexture()},this.resetState=function(){B=0,W=0,Z=null,ce.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}});var da,Hh=Oe(()=>{da={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Pi,V1,Wh,G1,ha,yo=Oe(()=>{Us();Pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},V1=new ia(-1,1,1,-1,0,1),Wh=class extends Gn{constructor(){super(),this.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mn([0,2,0,0,2,0],2))}},G1=new Wh,ha=class{constructor(e){this._mesh=new Dn(G1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,V1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var fu,Dg=Oe(()=>{Us();yo();fu=class extends Pi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ln?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=mr.clone(e.uniforms),this.material=new ln({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ha(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Mo,mu,Ng=Oe(()=>{yo();Mo=class extends Pi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mu=class extends Pi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var gu,Fg=Oe(()=>{Us();Hh();Dg();Ng();gu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new et);this._width=i.width,this._height=i.height,t=new vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fu(da),this.copyPass.material.blending=cs,this.timer=new ao}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Mo!==void 0&&(a instanceof Mo?i=!0:a instanceof mu&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var vu,Ug=Oe(()=>{Us();yo();vu=class extends Pi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new lt}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}});var Og,kg=Oe(()=>{Us();Og={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var pa,Bg=Oe(()=>{Us();yo();Hh();kg();pa=class n extends Pi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new et(e.x,e.y):new et(256,256),this.clearColor=new lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new vn(r,a,{type:Sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new vn(r,a,{type:Sn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new vn(r,a,{type:Sn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Og;this.highPassUniforms=mr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ln({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=mr.clone(da.uniforms),this.blendMaterial=new ln({uniforms:this.copyUniforms,vertexShader:da.vertexShader,fragmentShader:da.fragmentShader,premultipliedAlpha:!0,blending:Ds,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new lt,this._oldClearAlpha=1,this._basic=new ea,this._fsQuad=new ha(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new et(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new ln({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ln({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};pa.BlurDirectionX=new et(1,0);pa.BlurDirectionY=new et(0,1)});var zg,qh,bu,Xh,Yh,Vg,Gg,Hg,KC,Wg=Oe(()=>{Bi();zg=`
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
`,qh=zg+`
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
`,bu=`
precision highp float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.12, d);
  if (a * vAlpha < 0.004) discard;
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`,Xh=zg+`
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
`,Yh=`
precision highp float;
varying vec3 vColor;
varying float vAlpha;
varying float vSide;
void main() {
  float a = vAlpha * (1.0 - vSide * vSide);
  if (a < 0.004) discard;
  gl_FragColor = vec4(vColor, a);
}
`,Vg=`
varying vec3 vPos;
void main() {
  vPos = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`,Gg=`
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
`,Hg=`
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
`,KC=Js.length});var qg={};Go(qg,{createStage:()=>W1});function W1(n,{reduced:e=!1,onFrame:t}={}){Mt.enabled=!1;let i=new du({canvas:n,antialias:!1,powerPreference:"high-performance"});i.setClearColor(328967,1),i.outputColorSpace=rr;let s=()=>window.innerWidth<760,r=Math.min(window.devicePixelRatio||1,s()?1.6:1.75),a=new ja,o=new zn(30,1,.1,60),l=new lt().setRGB(1,.27,.035),c=Gf(),u=new ta(c.data,c.width,c.height,ui,Zn);u.minFilter=u.magFilter=Kt,u.needsUpdate=!0;let h={uRig:{value:u},uPhase:{value:.93},uFromPhase:{value:0},uMix:{value:1},uTime:{value:0},uTrail:{value:.07},uMove:{value:0},uFrom:{value:0},uAccent:{value:l},uRes:{value:new et(1,1)},uSize:{value:3},uWidth:{value:2},uGain:{value:1}},d=Ks(s()?1e4:19e3),m=Ks(s()?2600:5600,91),f=Ae=>{let He=new Float32Array(Ae.length*4),ce=new Float32Array(Ae.length*4),$t=new Float32Array(Ae.length*2);return Ae.forEach((Fe,Ze)=>{He.set([Fe.bone,Fe.u,Fe.theta,Fe.frac],Ze*4),ce.set([Fe.r[0],Fe.r[1],Fe.r[2],Fe.depth],Ze*4),$t.set([Fe.cap,Fe.seed],Ze*2)}),{data:He,shape:ce,extra:$t}},x=new Gn,p=f(d);x.setAttribute("position",new yn(new Float32Array(d.length*3),3)),x.setAttribute("aData",new yn(p.data,4)),x.setAttribute("aShape",new yn(p.shape,4)),x.setAttribute("aExtra",new yn(p.extra,2));let v=10,w=new ro,$=[],_=[];for(let Ae=0;Ae<=v;Ae++)if($.push(Ae/v,-1,0,Ae/v,1,0),Ae<v){let He=Ae*2;_.push(He,He+1,He+2,He+1,He+3,He+2)}w.setAttribute("position",new Mn($,3)),w.setIndex(_);let S=f(m);w.setAttribute("aData",new or(S.data,4)),w.setAttribute("aShape",new or(S.shape,4)),w.setAttribute("aExtra",new or(S.extra,2)),w.instanceCount=m.length;let A=(Ae,He,ce)=>new ln({vertexShader:Ae,fragmentShader:He,uniforms:{...h,uMirror:{value:ce}},transparent:!0,depthWrite:!1,depthTest:!1,blending:Ds,side:gi}),g=new ln({vertexShader:Vg,fragmentShader:Gg,uniforms:{uPhase:h.uPhase,uScroll:{value:0},uRun:{value:1},uAccent:h.uAccent},depthWrite:!1,depthTest:!1}),y=new Dn(new ur(30,30),g);y.rotation.x=-Math.PI/2,y.renderOrder=0,a.add(y);let I=(Ae,He,ce,$t,Fe,Ze)=>{let L=new He(Ae,A(ce,$t,Fe));L.frustumCulled=!1,L.renderOrder=Ze,a.add(L)};I(w,Dn,Xh,Yh,-1,1),I(x,cr,qh,bu,-1,1),I(w,Dn,Xh,Yh,1,2),I(x,cr,qh,bu,1,3);let M=s()?600:1500,P=new Float32Array(M*3),E=new Float32Array(M);for(let Ae=0;Ae<M;Ae++){let He=Math.random;P.set([(He()-.5)*7,He()*3.4,(He()-.6)*3.6],Ae*3),E[Ae]=He()}let T=new Gn;T.setAttribute("position",new yn(P,3)),T.setAttribute("aSeed",new yn(E,1));let F=new ln({vertexShader:Hg,fragmentShader:bu,uniforms:{uTime:h.uTime,uSize:{value:3},uFlow:{value:0},uAccent:h.uAccent},transparent:!0,depthWrite:!1,depthTest:!1,blending:Ds}),k=new cr(T,F);k.frustumCulled=!1,k.renderOrder=4,a.add(k);let B=new gu(i);B.addPass(new vu(a,o));let W=new pa(new et(256,256),.5,.4,.42);B.addPass(W);let Z="run",q=.93,G=.45,te=!1,me=!0,le=0,D=0,U=0,K=0,ge=0,oe={x:0,y:0,zoom:1,az:.42},De=un.run.frame[0],Ke=un.run.frame[1],$e={...oe,x:0},qe=1,at=1;function ot(){qe=n.clientWidth||window.innerWidth,at=n.clientHeight||window.innerHeight,i.setPixelRatio(r),i.setSize(qe,at,!1),B.setPixelRatio(r),B.setSize(qe,at),h.uRes.value.set(qe*r,at*r),h.uSize.value=r*(s(),2.6)*Math.max(.66,Math.min(1.25,at/850)),h.uWidth.value=r*(s()?1.3:1.35),F.uniforms.uSize.value=r*3.4,o.aspect=qe/at,h.uGain.value=at<240?.5:s()&&at>500?1.4:1,W.strength=at<240?.16:.5,at<240&&(h.uSize.value*=.62,h.uWidth.value*=.7),(e||!le)&&Ft(0)}function nn(Ae){let He=e||Ae===0?1:1-Math.exp(-Ae*3.2);for(let X of["x","y","zoom","az"])$e[X]+=(oe[X]-$e[X])*He;let ce=$e.az+U+K*.12,$t=Math.tan(o.fov*Math.PI/360),[Fe,Ze]=un[Z].frame;De+=(Fe-De)*He,Ke+=(Ze-Ke)*He;let L=Math.max(0,(De-.9)/.3),C=Math.max(2.45/(2*$t),1.9/(2*$t*o.aspect))*$e.zoom*Ke;o.position.set(Math.sin(ce)*C,.32+De-ge*.15,Math.cos(ce)*C),o.lookAt(0,De,0),o.setViewOffset(qe,at,-$e.x*qe,-$e.y*at*($e.y<0?1-Math.min(1,L)*.55:1),qe,at),o.updateProjectionMatrix(),o.updateMatrixWorld()}let Ht=new J,An=Ae=>(Ht.set(Ae[0],Ae[1],Ae[2]).project(o),[(Ht.x*.5+.5)*qe,(-Ht.y*.5+.5)*at]);function Ft(Ae){if(nn(Ae),h.uPhase.value=q,B.render(),!t)return;let He=ki(Z,q),ce={};for(let[$t,Fe]of Object.entries(He.joints))ce[$t]=Fe&&An(Fe);t({move:Z,phase:q,joints:ce,kneeAngle:He.kneeAngle,...Oa(Z,q),tempo:te?.08:G,settled:h.uMix.value>=1})}let Fn=0,cn=0;function En(Ae){le=requestAnimationFrame(En);let He=(Ae-(D||Ae))/1e3,ce=Math.min(.05,He);D=Ae;let $t=te?.08:G;q=(q+ce*$t/un[Z].seconds)%1,h.uTime.value+=ce,h.uTrail.value=un[Z].trail*(.7+Math.min(1,$t)*.55),h.uMix.value<1&&(h.uMix.value=Math.min(1,h.uMix.value+ce/.85),h.uFromPhase.value=(h.uFromPhase.value+ce*$t/un[Dr[h.uFrom.value]].seconds)%1);let Fe=Z==="run"?1:0;g.uniforms.uRun.value+=(Fe-g.uniforms.uRun.value)*Math.min(1,ce*3),g.uniforms.uScroll.value+=ce*$t*3.4*Fe,F.uniforms.uFlow.value+=ce*$t*.55*Fe,Ft(ce),cn++,He>.024&&He<.25&&Fn++,cn>=90&&(Fn>45&&r>.8&&(r=Math.max(.8,r-.3),ot()),cn=Fn=0)}function Cn(){!e&&!le&&me&&!document.hidden&&(D=0,le=requestAnimationFrame(En))}function $n(){cancelAnimationFrame(le),le=0}let H=()=>document.hidden?$n():Cn();document.addEventListener("visibilitychange",H);let Un=new ResizeObserver(ot);return Un.observe(n),ot(),Cn(),{setMove(Ae,{instant:He=!1}={}){Ae!==Z&&(h.uFrom.value=Dr.indexOf(Z),h.uFromPhase.value=q,h.uMove.value=Dr.indexOf(Ae),Z=Ae,q=He||e?un[Ae].rest:Ae==="run"?.93:.05,h.uMix.value=e||He?1:0,e&&Ft(0))},setTempo(Ae){G=Ae},scrub(Ae){q=Ae,(e||!le)&&Ft(0)},hold(Ae){te=Ae},rotate(Ae){U=Math.max(-1.6,Math.min(1.6,U+Ae)),e&&Ft(0)},parallax(Ae,He){K=Ae,ge=He},setView(Ae){Object.assign(oe,Ae),e&&Ft(0)},setVisible(Ae){me=Ae,Ae?(Cn(),e&&Ft(0)):$n()},get move(){return Z},get phase(){return q},destroy(){$n(),Un.disconnect(),document.removeEventListener("visibilitychange",H),i.dispose()}}}var Xg=Oe(()=>{Us();Fg();Ug();Bg();Bi();Wg()});var Yg={};Go(Yg,{createFallback:()=>q1});function q1(n,{onFrame:e}={}){let t=n.getContext("2d"),i=Ks(5200),s="run",r=.93,a=0,o=0;function l(){let u=n.clientWidth,h=n.clientHeight;if(!t||!u)return;let d=Math.min(window.devicePixelRatio||1,2);n.width=u*d,n.height=h*d,t.setTransform(d,0,0,d,0,0),t.fillStyle="#050507",t.fillRect(0,0,u,h);let m=Math.min(h/2.55,u/2.1),f=.42,x=Math.cos(f),p=Math.sin(f),v=g=>[u*(.5+a)+(g[0]*x-g[2]*p)*m,h*(.5+o)-(g[1]-.92)*m],[w,$]=v([0,0,0]);t.lineWidth=1,t.strokeStyle="rgba(255,106,36,.7)",t.beginPath(),t.ellipse(w,$,1.4*m,.28*m,0,0,Math.PI*2),t.stroke(),t.globalCompositeOperation="lighter";let _=ki(s,r),S=[.02,.045].map(g=>ki(s,r-g));for(let g of i){let y=Nr(g,_.bones);if(!y.vis)continue;let I=Nr(g,S[g.seed>.5?1:0].bones),[M,P]=v(y.pos),[E,T]=v(I.pos),F=y.n[0]*p+y.n[2]*x,k=Math.max(0,y.n[0]*.55+y.n[1]*.75+y.n[2]*.45),B=Math.hypot(M-E,P-T)>14||y.n[0]<-.55,W=F>0?.25+k*.55:.1;t.strokeStyle=B?`rgba(255,106,36,${W})`:`rgba(215,226,255,${W})`,t.beginPath(),t.moveTo(M,P),t.lineTo(E+.8,T+.8),t.stroke()}t.globalCompositeOperation="source-over";let A={};for(let[g,y]of Object.entries(_.joints))A[g]=y&&v(y);e==null||e({move:s,phase:r,joints:A,kneeAngle:_.kneeAngle,...Oa(s,r),tempo:0,settled:!0})}let c=new ResizeObserver(l);return c.observe(n),l(),{setMove(u){s=u,r=un[u].rest,l()},setTempo(){},hold(){},rotate(){},parallax(){},setVisible(){},scrub(u){r=u,l()},setView({x:u=a,y:h=o}){a=u,o=h,l()},get move(){return s},get phase(){return r},destroy(){c.disconnect()}}}var jg=Oe(()=>{Bi()});function X1(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function _u(){if(xu)return xu;let n=document.getElementById("stage");return xu=(async()=>{try{if(!X1())throw new Error("webgl2 indisponible");let{createStage:e}=await Promise.resolve().then(()=>(Xg(),qg));fa=e(n,{reduced:Jg.matches,onFrame:Zg})}catch(e){console.warn("Repli sans WebGL :",e.message);let{createFallback:t}=await Promise.resolve().then(()=>(jg(),Yg)),i=n.cloneNode();n.replaceWith(i),fa=t(i,{onFrame:Zg})}return jh.forEach(e=>e(fa)),jh=[],document.documentElement.classList.add("stage-ready"),fa})(),xu}function wn(n){fa?n(fa):jh.push(n)}var Jg,fa,xu,jh,Zh,So,Zg,hs,yu=Oe(()=>{Bi();Jg=window.matchMedia("(prefers-reduced-motion: reduce)"),fa=null,xu=null,jh=[],Zh=new Set,So=n=>(Zh.add(n),()=>Zh.delete(n)),Zg=n=>Zh.forEach(e=>e(n)),hs=()=>Jg.matches});function Y1(n){let e={};return n.first.trim()||(e.first="Votre prénom, s’il vous plaît."),n.last.trim()||(e.last="Votre nom, s’il vous plaît."),/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(n.email.trim())||(e.email="Adresse e-mail incomplète."),n.phone.replace(/\D/g,"").length<10&&(e.phone="Numéro à dix chiffres."),n.sessionId||(e.sessionId="Choisissez une séance."),e}function r0({state:n,sessionId:e,onSession:t}){let[i,s]=z(s0),[r,a]=z({}),[o,l]=z(null),c=Eo(n),u=c.some(m=>m.id===e)?e:"",h=m=>({value:i[m],onInput:f=>s({...i,[m]:f.target.value}),autocomplete:"off"}),d=m=>{var p;m.preventDefault();let f=Y1({...i,sessionId:u});if(a(f),Object.keys(f).length){let v=Object.keys(f)[0];(p=m.target.elements[v==="sessionId"?"session":v])==null||p.focus();return}let x=be(v=>{let w={id:Ce(v,"q"),at:en(),status:"new",memberId:null,sessionId:u,first:Qe(i.first.trim()),last:Qe(i.last.trim()),email:i.email.trim(),phone:i.phone.trim(),goal:i.goal,message:i.message.trim()};return v.requests.push(w),w.id});l(x),s(s0),t("")};if(o){let m=N(n.requests,o),f=m&&N(n.sessions,m.sessionId);if(m&&f)return b`<div class="sent" role="status">
      <h3>C’est noté, ${m.first}.</h3>
      <p>Votre demande pour <b>${N(n.types,f.typeId).name}</b>, ${Pt(f.date)} à ${Ve(f.time)}, attend la confirmation de ${N(n.coaches,f.coachId).first}.</p>
      <p class="dim">Démonstration : aucun message n’est envoyé. Suivez la demande des deux côtés.</p>
      <div class="actions">
        <button class="btn" onClick=${()=>Te("/gestion/demandes/"+m.id)}>La traiter en gestion</button>
        <button class="btn ghost" onClick=${()=>Te("/client/accueil/"+m.id)}>La voir côté client</button>
        <button class="btn link" onClick=${()=>l(null)}>Nouvelle demande</button>
      </div>
    </div>`}return b`<form class="trial" onSubmit=${d} noValidate>
    <div class="row2">
      <${fe} label="Prénom" error=${r.first}><input name="first" ...${h("first")} maxlength="40" /><//>
      <${fe} label="Nom" error=${r.last}><input name="last" ...${h("last")} maxlength="40" /><//>
    </div>
    <div class="row2">
      <${fe} label="E-mail" error=${r.email}><input name="email" type="email" ...${h("email")} maxlength="80" /><//>
      <${fe} label="Téléphone" error=${r.phone}><input name="phone" type="tel" ...${h("phone")} maxlength="20" /><//>
    </div>
    <${fe} label="Séance d’essai" error=${r.sessionId} hint="Seules les séances avec une place libre sont proposées.">
      <select name="session" value=${u} onChange=${m=>t(m.target.value)}>
        <option value="">Choisir un créneau</option>
        ${c.map(m=>b`<option value=${m.id}>${Qe(Wn(m.date))}, ${Ve(m.time)} · ${N(n.types,m.typeId).name} avec ${N(n.coaches,m.coachId).first}</option>`)}
      </select>
    <//>
    <${fe} label="Votre objectif"><select name="goal" value=${i.goal} onChange=${m=>s({...i,goal:m.target.value})}>
      ${Ao.map(m=>b`<option value=${m}>${m}</option>`)}</select><//>
    <${fe} label="À savoir avant la séance (facultatif)"><textarea name="message" rows="3" maxlength="400" ...${h("message")}></textarea><//>
    <button class="btn big" type="submit">Demander ma séance d’essai</button>
    <p class="dim">La première séance est offerte. Annulation possible jusqu’à 12 h avant.</p>
  </form>`}var Ao,Eo,s0,Jh=Oe(()=>{gt();Dt();Xt();xt();ct();Ao=["Me remettre au sport","Gagner en force","Courir plus loin","Sauter plus haut","Perdre du poids","Reprendre après une blessure"],Eo=(n,e=14)=>Bt(n.sessions.filter(t=>kn(t)-Date.now()>2*36e5&&t.date<=re(ne(),e)&&on(n,t)>0)),s0={first:"",last:"",email:"",phone:"",goal:Ao[0],message:""}});function nS(n){let e=ki(n,un[n].rest),t=Math.cos(.42),i=Math.sin(.42),s=9,r=-9,a=9,o=-9;for(let[l,c,,u]of e.bones)if(u)for(let h of[l,c]){let d=h[0]*t-h[2]*i;s=Math.min(s,d),r=Math.max(r,d),a=Math.min(a,h[1]),o=Math.max(o,h[1])}return{x0:s-.12,x1:r+.12,y0:Math.min(0,a-.08),y1:o+.18}}function o0(n,e,{phase:t=un[e].rest,width:i,height:s,density:r=1,muscles:a=[]}={}){let o=new Set(a.flatMap(y=>iS[y]||[]).map(y=>Js.findIndex(I=>I.id===y))),l=Math.min(window.devicePixelRatio||1,2),c=i||n.clientWidth,u=s||n.clientHeight;if(!c||!u)return;n.width=c*l,n.height=u*l;let h=n.getContext("2d");if(!h)return;h.setTransform(l,0,0,l,0,0),Mu||(Mu=Ks(2600)),Kh.has(e)||Kh.set(e,nS(e));let d=Kh.get(e),m=Math.min(c/(d.x1-d.x0),u/(d.y1-d.y0)),f=Math.cos(.42),x=Math.sin(.42),p=c/2-(d.x0+d.x1)/2*m,v=u/2+(d.y0+d.y1)/2*m,w=y=>[p+(y[0]*f-y[2]*x)*m,v-y[1]*m],[,$]=w([0,0,0]);h.strokeStyle="rgba(255,106,36,.45)",h.lineWidth=1,h.beginPath(),h.moveTo(c*.12,$),h.lineTo(c*.88,$),h.stroke(),h.globalCompositeOperation="lighter";let _=ki(e,t),S=ki(e,t-.035),A=c<110,g=A?3:r>=1?1:Math.round(1/r);for(let y=0;y<Mu.length;y+=g){let I=Mu[y],M=Nr(I,_.bones);if(!M.vis)continue;let P=Nr(I,S.bones),[E,T]=w(M.pos),[F,k]=w(P.pos),B=M.n[0]*x+M.n[2]*f,W=Math.max(0,M.n[0]*.55+M.n[1]*.75+M.n[2]*.45),Z=o.has(I.bone),q=Z||M.n[0]<-.55||Math.hypot(E-F,T-k)>m*.07,G=(B>0?.42+W*.58:.12)*(A?.55:1);h.strokeStyle=q?`rgba(255,${Z?128:106},36,${Z?Math.min(1,G+.2):G})`:`rgba(214,224,255,${G})`,h.lineWidth=Math.max(.8,m/230),h.beginPath(),h.moveTo(E,T),h.lineTo(F+.9,k+.9),h.stroke()}h.globalCompositeOperation="source-over"}var Kh,Mu,iS,l0=Oe(()=>{Bi();Kh=new Map;iS={quads:["thighR","thighL"],ischios:["thighR","thighL"],fessiers:["pelvis"],mollets:["shinR","shinL"],dos:["ribs","abdo"],lombaires:["abdo"],pecs:["ribs"],epaules:["shoulders","armR","armL"],biceps:["armR","armL"],triceps:["armR","armL"],abdos:["abdo"]}});function vi({move:n,tempo:e=.5,cue:t=!0,className:i="",children:s}){let r=jt(null),a=jt(null),o=jt(n);return o.current=n,mt(()=>{let l=!0;_u().then(()=>{!l||!r.current||(r.current.prepend(document.getElementById("stage")),wn(h=>{h.setView({x:0,y:0,zoom:1,az:.42}),h.setMove(o.current,{instant:!0}),h.setTempo(e),h.setVisible(!0)}))});let c="",u=So(h=>{!a.current||c===h.name+h.cue||(c=h.name+h.cue,a.current.firstChild.textContent=h.name,a.current.lastChild.textContent=h.cue)});return()=>{var d;l=!1,u();let h=document.getElementById("stage");h&&((d=r.current)!=null&&d.contains(h))&&(document.body.insertBefore(h,document.getElementById("veil-scene")),wn(m=>m.setVisible(!1)))}},[]),mt(()=>{wn(l=>l.setMove(n))},[n]),mt(()=>{wn(l=>l.setTempo(e))},[e]),b`<div class=${"athlete "+i} ref=${r} role="img" aria-label=${`Démonstration : ${un[n].label}${hs()?", image fixe":""}`}>
    ${t&&b`<p class="athlete-cue" ref=${a}><b></b><span></span></p>`}
    ${s}
  </div>`}function bi({move:n,muscles:e,className:t=""}){let i=jt(null),[s,r]=z(!1);return mt(()=>{let a=new IntersectionObserver(o=>o[0].isIntersecting&&r(!0),{rootMargin:"600px"});return a.observe(i.current),()=>a.disconnect()},[]),mt(()=>{s&&o0(i.current,n,{muscles:e})},[s,n,e==null?void 0:e.join()]),b`<canvas class=${"thumb "+t} ref=${i} aria-hidden="true"></canvas>`}var Ki=Oe(()=>{gt();yu();Bi();l0()});function br({points:n,label:e,unit:t="kg",range:i}){if(!n.length)return null;let u=n.map(v=>v.y),h=Math.min(...u),d=Math.max(...u);i?[h,d]=i:d-h<4&&(h-=2,d+=2);let m=v=>40+(n.length===1?468/2:v*468/(n.length-1)),f=v=>14+(1-(v-h)/(d-h))*150,x=n.map((v,w)=>`${w?"L":"M"}${m(w)} ${f(v.y)}`).join(""),p=[h,(h+d)/2,d];return b`<svg class="chart" viewBox=${"0 0 520 190"} role="img" aria-label=${e}>
    ${p.map(v=>b`<line x1=${40} x2=${508} y1=${f(v)} y2=${f(v)} class="grid" /><text x=${32} y=${f(v)+4} text-anchor="end">${Ye(v)}</text>`)}
    <path d=${`${x}L${m(n.length-1)} 164L${m(0)} 164Z`} class="area" />
    <path d=${x} class="line" />
    ${n.map((v,w)=>b`<circle cx=${m(w)} cy=${f(v.y)} r="3.5"><title>${v.title}</title></circle>`)}
    <text x=${40} y=${184}>${n[0].x}</text>
    ${n.length>1&&b`<text x=${508} y=${184} text-anchor="end">${n.at(-1).x}</text>`}
    <text x=${508} y=${11} text-anchor="end">${t}</text>
  </svg>`}function c0({items:n,format:e=Ye,label:t,onPick:i,picked:s,top:r}){let a=r||Math.max(1,...n.map(o=>o.value));return b`<div class="bars" role=${i?"group":"img"} aria-label=${t}>
    ${n.map(o=>b`<${i?"button":"div"} class=${"bar"+(s===o.id?" picked":"")} onClick=${i&&(()=>i(o.id))} aria-label=${`${o.label} : ${e(o.value)}`}>
      <b>${o.value?e(o.value):"–"}</b>
      <span><i style=${`height:${o.value/a*100}%`}></i></span>
      <small>${o.label}</small>
    <//>`)}
  </div>`}function u0({value:n,total:e,size:t=112,children:i,label:s}){let a=2*Math.PI*46,o=e?Math.min(1,n/e):0;return b`<div class="ring" style=${`width:${t}px;height:${t}px`} role="img" aria-label=${s}>
    <svg viewBox="0 0 108 108" aria-hidden="true">
      <circle cx="54" cy="54" r=${46} class="back" />
      <circle cx="54" cy="54" r=${46} class="front" stroke-dasharray=${`${a*o} ${a}`} transform="rotate(-90 54 54)" />
      <circle cx="54" cy="54" r="36" class="ticks" />
    </svg>
    <div>${i}</div>
  </div>`}function Su({items:n,format:e=Ye,label:t,picked:i,onPick:s,height:r=190}){let a=Math.max(1,...n.flatMap(o=>[o.value,o.ghost||0]));return b`<div class="columns" role="group" aria-label=${t} style=${`height:${r}px`}>
    ${n.map(o=>b`<button class=${i===o.id?"picked":""} onClick=${()=>s==null?void 0:s(o.id)} aria-label=${`${o.title||o.label} : ${e(o.value)}${o.ghost!=null?`, ${e(o.ghost)} un an plus tôt`:""}`}>
      <span class="col-plot">
        ${o.ghost!=null&&b`<i class="ghost" style=${`height:${o.ghost/a*100}%`}></i>`}
        <i class="now" style=${`height:${o.value/a*100}%`}></i>
        <em>${e(o.value)}${o.ghost!=null?b`<small>${e(o.ghost)} l’an passé</small>`:""}</em>
      </span>
      <small>${o.label}</small>
    </button>`)}
  </div>`}function wu({visits:n,from:e,to:t,label:i}){let s=new Map;for(let c of n)c.status==="present"&&s.set(c.date,(s.get(c.date)||0)+1);let r=[],a=new Date(e+"T12:00:00"),o=new Date(t+"T12:00:00"),l=-1;for(;a<=o;){let c=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`;((a.getDay()+6)%7===0||!r.length)&&r.push({month:a.getMonth()!==l?a.toLocaleDateString("fr-FR",{month:"short"}):"",days:[]}),l=a.getMonth(),r.at(-1).days.push({iso:c,n:s.get(c)||0}),a.setDate(a.getDate()+1)}return b`<div class="year-grid" role="img" aria-label=${i}>
    ${r.map(c=>b`<div><small>${c.month}</small>${c.days.map(u=>b`<i class=${u.n?u.n>1?"n2":"n1":""} title=${`${u.iso.split("-").reverse().join("/")}${u.n?` : ${u.n} séance${u.n>1?"s":""}`:""}`}></i>`)}</div>`)}
  </div>`}var Co,ps=Oe(()=>{gt();ct();Co=({value:n,max:e=1,label:t,tone:i})=>b`<span class=${"meter"+(i?" "+i:"")} role="img" aria-label=${t}><i style=${`width:${Math.max(0,Math.min(100,n/e*100))}%`}></i></span>`});function Qh(n){if((ga==null?void 0:ga.key)===n.seededOn)return ga;let e=1987,t=()=>((e=e*16807%2147483647)-1)/2147483646,i=bt(re(n.seededOn,-21)),s=bt(re(n.seededOn,-760)),r=[],a=new Map,o=n.members.map(l=>({m:l,f:sS[l.planId]||0,keen:.7+t()*.6}));for(let l=s;l<i;l=re(l,7)){let c=[];for(let[h,d,m,f]of cl){let x=re(l,h-1);if(ul.includes(x.slice(5)))continue;let p=Na.find(v=>v.id===m);c.push({date:x,time:d,typeId:m,coachId:f,dur:p.dur,capacity:p.capacity,present:[],absent:[]})}let u=rS[Number(l.slice(5,7))-1];for(let{m:h,f:d,keen:m}of o){if(!d||h.since>re(l,6)||h.former&&h.former.on<l)continue;let f=Math.floor(d*u*m+t());if(h.planId==="a2"&&(f=Math.min(2,f)),!f)continue;let x=Number(h.id.slice(1))%3,p=c.filter(w=>w.date>=h.since&&w.present.length<w.capacity).map(w=>[t()*(w.coachId===h.coachId?.35:1)*((w.time<"10"?0:w.time<"15"?1:2)===x?.5:1),w]).sort((w,$)=>w[0]-$[0]),v=new Set;for(let[,w]of p){if(v.size>=f)break;if(v.has(w.date))continue;v.add(w.date);let $=t()<.06;($?w.absent:w.present).push(h.id),a.has(h.id)||a.set(h.id,[]),a.get(h.id).push({date:w.date,time:w.time,typeId:w.typeId,coachId:w.coachId,status:$?"absent":"present"})}}for(let h of c)h.guests=Math.min(h.capacity-h.present.length-h.absent.length,Math.floor(t()*2.6*u));r.push(...c)}for(let l of a.values())l.sort((c,u)=>(c.date+c.time).localeCompare(u.date+u.time));return ga={key:n.seededOn,sessions:r,byMember:a,end:i},ga}function Tn(n,e){let t=Qh(n).byMember.get(e)||[],i=new Map(n.sessions.map(r=>[r.id,r])),s=[];for(let r of n.bookings){if(r.memberId!==e||!["present","absent","late"].includes(r.status))continue;let a=i.get(r.sessionId);a&&s.push({date:a.date,time:a.time,typeId:a.typeId,coachId:a.coachId,status:r.status})}return[...t,...s].sort((r,a)=>(a.date+a.time).localeCompare(r.date+r.time))}var sS,rS,ga,Jn,xr,fs=Oe(()=>{ct();dl();sS={ax:3.3,a2:1.95,c10:1.3,c20:1.6},rS=[1.14,1.02,1,.94,.96,.92,.76,.55,1.16,1.06,1,.86],ga=null;Jn=(n,e,t)=>n.filter(i=>i.status==="present"&&i.date>=e&&i.date<=t).length,xr=n=>{var e;return((e=n.find(t=>t.status==="present"))==null?void 0:e.date)||null}});function Tu({state:n,invoice:e,member:t}){let i=_s(e.amount);return b`<div class="sheet">
    <${$o} state=${n} title=${`Facture ${e.number}`} sub=${b`du ${Xe(e.issued)}<br />échéance ${Xe(e.due)}`} />
    <p>${Pe(t)}<br />${t==null?void 0:t.email}</p>
    <table><tbody>
      <tr><th scope="row">${e.label}</th><td>${Ue(i.ht)} HT</td></tr>
      <tr class="sub"><th scope="row">Total hors taxes</th><td>${Ue(i.ht)}</td></tr>
      <tr class="sub"><th scope="row">TVA ${Ar} %</th><td>${Ue(i.tva)}</td></tr>
      <tr class="total"><th scope="row">Total TTC</th><td>${Ue(i.ttc)}</td></tr>
    </tbody></table>
    <p class=${e.paidAt?"receipt":""}>${e.paidAt?`Reçu : ${Ue(i.ttc)} réglés le ${Xe(e.paidAt)} par ${e.method.toLowerCase()}. Reste dû : 0 €.`:`Reste dû : ${Ue(i.ttc)}.`}</p>
    ${e.reminders.length>0&&b`<p class="fine">Relances : ${e.reminders.map(Xe).join(", ")}.</p>`}
    <p class="fine">Document de démonstration, sans valeur comptable.</p>
  </div>`}function Li({state:n,review:e,member:t}){let i=N(n.coaches,e.coachId),s=re(Rt(e.month,1),-1),r=Tn(n,t.id).filter(c=>c.date>=e.month&&c.date<=s),a=r.filter(c=>c.status==="present"),o=Bn(n,t.id).filter(c=>c.bestDate>=e.month&&c.bestDate<=s),l=n.types.map(c=>[c.name,a.filter(u=>u.typeId===c.id).length]).filter(c=>c[1]);return b`<div class="sheet">
    <${$o} state=${n} title=${e.title} sub=${`rédigé le ${Xe(e.date)} par ${i.first} ${i.last}`} />
    <p>${Pe(t)} · objectif : ${t.goal.toLowerCase()}</p>
    ${a.length>0&&b`<table><tbody>
      <tr><th scope="row">Séances suivies</th><td>${a.length}</td></tr>
      ${l.map(([c,u])=>b`<tr class="sub"><th scope="row">dont ${c.toLowerCase()}</th><td>${u}</td></tr>`)}
      ${r.length>a.length&&b`<tr class="sub"><th scope="row">Absences</th><td>${r.length-a.length}</td></tr>`}
      ${o.map(c=>b`<tr><th scope="row">Record, ${St(c.exId).name.toLowerCase()}</th><td>${Ye(c.best,1)} kg × ${c.bestReps}</td></tr>`)}
    </tbody></table>`}
    <h4>Le mot du coach</h4>
    <p>${e.text}</p>
    <h4>Pour la suite</h4>
    <ul class="ticked">${e.next.map(c=>b`<li>${c}</li>`)}</ul>
  </div>`}function ks({state:n,program:e,member:t}){let i=Si(e);return b`<div class="sheet">
    <${$o} state=${n} title=${e.name} sub=${`semaine ${i} sur ${e.weeks}, à partir du ${Xe(e.start)}`} />
    <p>${Pe(t)} · coach ${N(n.coaches,e.coachId).first}</p>
    ${e.days.map(s=>b`<div><h4>${s.name}</h4><table><tbody>
      ${s.items.map(r=>{let a=Mi(e,r,i);return b`<tr><th scope="row">${St(r.exId).name}</th><td>${ii(e,r,i)} × ${r.reps}${a?` · ${Ye(a,1)} kg`:""} · repos ${r.rest} s</td></tr>`})}
    </tbody></table></div>`)}
    <p class="fine">Charges de la semaine en cours. Progression prévue : ${Ye(e.progression,1)} % par semaine${e.deload?", décharge en semaine 4":""}.</p>
  </div>`}function Au({state:n,member:e}){let t=N(n.plans,e.planId);return b`<div class="sheet">
    <${$o} state=${n} title="Contrat d’inscription" sub=${`signé le ${Pt(e.since)}`} />
    <p>Entre le Studio Kadran et ${Pe(e)}, ${e.email}, ${e.phone}.</p>
    <table><tbody>
      <tr><th scope="row">Formule</th><td>${t==null?void 0:t.name}</td></tr>
      <tr><th scope="row">Tarif TTC</th><td>${t!=null&&t.price?Ue(t.price):"offerte"}${(t==null?void 0:t.kind)==="abo"?" par mois":""}</td></tr>
      <tr><th scope="row">Validité</th><td>${(t==null?void 0:t.kind)==="abo"?"Sans engagement, résiliable à chaque échéance":`${t==null?void 0:t.validity} jours à compter de l’achat`}</td></tr>
    </tbody></table>
    <h4>Conditions</h4>
    <ul class="ticked">
      <li>Une réservation annulée plus de ${n.settings.cancelHours} h avant le début est rendue. Passé ce délai, la séance est décomptée.</li>
      <li>Le membre signale toute douleur, blessure ou traitement avant la séance.</li>
      <li>Les carnets ne sont ni cessibles ni remboursables ; les abonnements se résilient par simple message.</li>
    </ul>
    <p class="fine">Document de démonstration, sans valeur contractuelle.</p>
  </div>`}function Cu({state:n,member:e}){var i;let t=(i=e.health)==null?void 0:i.some(s=>s.active);return b`<div class="sheet">
    <${$o} state=${n} title="Questionnaire de santé" sub=${e.questionnaire?`rempli le ${Xe(e.questionnaire)}`:"à remplir"} />
    <p>${Pe(e)}</p>
    <table><tbody>${Eu.map((s,r)=>b`<tr><th scope="row">${s}</th><td>${e.questionnaire?r===4&&t?"Oui":"Non":"—"}</td></tr>`)}</tbody></table>
    ${t&&b`<div><h4>Précautions signalées</h4><ul class="ticked">${e.health.filter(s=>s.active).map(s=>b`<li>${s.zone} : ${s.title}. ${s.precaution}</li>`)}</ul></div>`}
  </div>`}var $o,Eu,ms=Oe(()=>{gt();xt();ti();fs();ct();$o=({state:n,title:e,sub:t})=>b`<header class="sheet-head">
  <div><strong>Studio Kadran</strong><p>${n.settings.address}<br />${n.settings.phone}<br />${n.settings.email}</p></div>
  <div class="right"><strong>${e}</strong><p>${t}</p></div>
</header>`;Eu=["Un médecin vous a-t-il déconseillé une activité physique ?","Ressentez-vous une douleur dans la poitrine à l’effort ?","Avez-vous eu un malaise ou un vertige ces douze derniers mois ?","Suivez-vous un traitement pour le cœur ou la tension ?","Avez-vous une blessure ou une opération de moins d’un an ?"]});function Ru(n,e){let t=n.programs.find(a=>a.memberId===e);if(!t)return null;let i=Si(t),s=new Map(n.logs.filter(a=>a.programId===t.id&&bt(a.date)===bt(ne())).map(a=>[a.dayId,a])),r=t.days.find(a=>!s.has(a.id))||t.days[0];return{program:t,week:i,done:s,next:r}}var $u,d0,Iu,Ro=Oe(()=>{xt();ct();ti();$u=(n,e)=>Bt(n.bookings.filter(t=>t.memberId===e&&(t.status==="booked"||t.status==="wait")).map(t=>({...N(n.sessions,t.sessionId),booking:t})).filter(t=>t.id&&!kt(t)));d0=n=>n!=null&&n.items.length?St(n.items[0].exId).move:"run",Iu=(n,e)=>n.cycles.filter(t=>t.memberId===e).sort((t,i)=>t.start.localeCompare(i.start))});async function Pu(n,e){let t=N(n.sessions,e.sessionId),i=e.status==="wait",s=!i&&id(n,t);if(!await gn({title:i?"Quitter la liste d’attente":"Annuler ma place",text:i?"Vous ne serez plus prévenu si une place se libère.":s?`La séance commence dans moins de ${Ys(n)} h : elle sera tout de même décomptée de votre formule.`:"La séance vous est rendue et la place profite à la liste d’attente.",ok:i?"Quitter la liste":"Annuler ma place"}))return;let a=be(o=>il(o,e.id));_e(i?"Vous avez quitté la liste d’attente.":a.late?"Place libérée. La séance est décomptée.":"Place libérée, séance rendue.")}function aS(n,e){let t=be(i=>yi(i,n,e.id));if(!t.ok)return _e(t.reason,{error:!0});_e(t.wait?"Cours complet : vous êtes sur la liste d’attente.":"Place réservée.")}function h0({state:n,member:e}){let t=ne(),i=Array.from({length:21},(_,S)=>re(t,S)),s=(_,S)=>n.sessions.filter(A=>A.date===_&&!kt(A)&&(!S||A.typeId===S)),[r,a]=z(""),[o,l]=z(""),[c,u]=z(()=>i.find(_=>s(_).length>=2)||t),[h,d]=z(null),m=ni(n,e.id).map(_=>Ni(n,_)),f=Bt(s(c,r).filter(_=>!o||_.coachId===o)),x=new Map(n.bookings.filter(_=>_.memberId===e.id&&(_.status==="booked"||_.status==="wait")).map(_=>[_.sessionId,_])),p=f.find(_=>_.id===h)||f.find(_=>x.has(_.id))||f[0],v=$u(n,e.id),w=Tn(n,e.id).slice(0,6),$=()=>{if(!p)return null;let _=N(n.types,p.typeId),S=N(n.coaches,p.coachId),A=x.get(p.id),g=on(n,p),y=!A&&Xs(n,e.id,p),I=(A==null?void 0:A.status)==="wait"&&mn(n,p.id).findIndex(M=>M.id===A.id)+1;return b`<section class="panel class-card">
      <div class="class-visual"><${bi} move=${_.move} /><div><h2>${_.name}</h2><p>${Qe(rn(p.date))} à ${Ve(p.time)} · ${p.dur} min</p></div></div>
      <p>${_.text}</p>
      <dl class="facts2">
        <div><dt>Niveau</dt><dd>${_.level}</dd></div>
        <div><dt>Salle</dt><dd>${N(n.rooms,p.roomId).name}</dd></div>
        <div><dt>Places</dt><dd>${an(n,p.id).length} prises sur ${p.capacity}${mn(n,p.id).length?`, ${mn(n,p.id).length} en attente`:""}</dd></div>
        <div><dt>À prévoir</dt><dd>${_.bring}</dd></div>
      </dl>
      <div class="person-line"><${Lt} who=${S} /><p><b>${S.first} ${S.last}</b><small>${S.bio}</small></p></div>
      ${A?b`<div class="actions start"><${_t} tone=${I?"warn":"ok"}>${I?`Attente n° ${I}`:"Votre place est réservée"}<//><button class="btn ghost" onClick=${()=>Pu(n,A)}>Annuler</button></div>`:b`<button class="btn big" disabled=${!y.ok} onClick=${()=>aS(e.id,p)}>${g?"Réserver ma place":"Rejoindre la liste d’attente"}</button>
        ${!y.ok&&b`<p class="why">${y.reason}</p>`}`}
      <p class="rule">Annulation sans frais jusqu’à ${Ys(n)} h avant le début. Après ce délai, la séance est décomptée.</p>
    </section>`};return b`<div class="page">
    <header class="page-head with-tools"><div><h1>Réserver</h1>
      <p class="dim">${m.length?m.map(_=>`${_.plan.name} : ${_.unlimited?"illimité":_.label}`).join(" · "):"Aucune formule active"}</p></div>
      <div class="tools">
        <select class="input auto" aria-label="Filtrer par coach" value=${o} onChange=${_=>l(_.target.value)}>
          <option value="">Tous les coachs</option>${n.coaches.map(_=>b`<option value=${_.id}>${_.first} ${_.last}</option>`)}
        </select>
      </div>
    </header>
    <div class="strip" role="group" aria-label="Jour">
      ${i.map(_=>b`<button aria-pressed=${_===c} onClick=${()=>{u(_),d(null)}}>
        <small>${Qe(hi(_))}</small><b>${Number(_.slice(8))}</b>${[...x.keys()].some(S=>{var A;return((A=N(n.sessions,S))==null?void 0:A.date)===_})?b`<i aria-label="séance réservée"></i>`:""}</button>`)}
    </div>
    <div class="chips" role="group" aria-label="Type de cours">
      <button aria-pressed=${!r} onClick=${()=>a("")}>Tous</button>
      ${n.types.map(_=>b`<button aria-pressed=${r===_.id} onClick=${()=>a(_.id)}>${_.name}</button>`)}
    </div>
    <div class="book-grid">
      <div class="stack">
        <h2 class="day-title">${Qe(rn(c))}</h2>
        ${f.length===0?b`<${yt} title="Aucun cours">Choisissez un autre jour, un autre type de cours ou un autre coach.<//>`:b`<ul class="slots-list">${f.map(_=>{let S=x.get(_.id),A=on(n,_),g=N(n.coaches,_.coachId),y=N(n.types,_.typeId);return b`<li><button class=${((p==null?void 0:p.id)===_.id?"on":"")+(S?" mine":"")} aria-pressed=${(p==null?void 0:p.id)===_.id} onClick=${()=>d(_.id)}>
              <b class="time">${Ve(_.time)}</b>
              <span class="grow"><b>${y.name}</b><small>${g.first} ${g.last} · ${y.level.toLowerCase()}</small></span>
              <span class="pips" aria-hidden="true">${Array.from({length:_.capacity},(I,M)=>b`<i class=${M<_.capacity-A?"on":""}></i>`)}</span>
              <em>${S?S.status==="wait"?"en attente":"réservé":A?`${A} libre${A>1?"s":""}`:"complet"}</em>
            </button></li>`})}</ul>`}
        <section class="panel">
          <h3>Mes places à venir</h3>
          ${v.length?b`<ul class="rows">${v.slice(0,6).map(_=>b`<li>
            <button onClick=${()=>{u(_.date),d(_.id),a(""),l("")}}><span class="grow"><b>${N(n.types,_.typeId).name}</b><small>${Qe(rn(_.date))} à ${Ve(_.time)} · ${N(n.coaches,_.coachId).first}</small></span></button>
            ${_.booking.status==="wait"&&b`<${_t} tone="warn">attente<//>`}
            <button class="btn ghost small" onClick=${()=>Pu(n,_.booking)}>Annuler</button></li>`)}</ul>`:b`<p class="dim">Aucune réservation. Choisissez un cours dans la liste.</p>`}
        </section>
      </div>
      <div class="stack">
        ${$()}
        <section class="panel">
          <h3>Dernières séances</h3>
          ${w.length?b`<ul class="rows plain">${w.map(_=>b`<li><span class="grow"><b>${N(n.types,_.typeId).name}</b><small>${Wn(_.date)} à ${Ve(_.time)} · ${N(n.coaches,_.coachId).first}</small></span>
            <${_t} tone=${_.status==="present"?"ok":"bad"}>${_.status==="present"?"présent":_.status==="late"?"annulée hors délai":"absent"}<//></li>`)}</ul>`:b`<p class="dim">Votre première séance apparaîtra ici.</p>`}
        </section>
      </div>
    </div>
  </div>`}var ep=Oe(()=>{gt();Dt();Ki();Xt();xt();fs();ct();Ro()});function oS(n,e,t){if(t.done)return{share:1,text:`Atteint le ${Je(t.done)}`,current:t.target};if(t.kind==="attendance"){let r=Jn(Tn(n,e.id),re(ne(),-28),ne());return{share:Math.min(1,r/t.target),text:`${r} sur ${t.target} en quatre semaines`,current:r}}let i=t.current??t.start;if(t.exId){let r=Bn(n,e.id).find(a=>a.exId===t.exId);i=r?Math.max(...r.points.slice(-6).map(a=>a.load)):t.start}return{share:Math.max(0,Math.min(1,(i-t.start)/(t.target-t.start||1))),text:`${Ye(i,1)} ${t.unit} sur ${Ye(t.target,1)} ${t.unit}`,current:i}}function p0({state:n,member:e,to:t}){var k;let[i,s]=z(null),r=ne(),a=$u(n,e.id),o=a.find(B=>B.booking.status==="booked")||a[0],l=Ru(n,e.id),c=Tn(n,e.id),u=N(n.coaches,e.coachId),h=ni(n,e.id).map(B=>Ni(n,B)),d=n.invoices.filter(B=>B.memberId===e.id&&qt(B)!=="paid"),m=[...n.messages].filter(B=>B.memberId===e.id&&B.from!=="member").sort((B,W)=>W.at.localeCompare(B.at))[0],f=n.reviews.filter(B=>B.memberId===e.id).sort((B,W)=>W.date.localeCompare(B.date))[0],p=[...Iu(n,e.id)].reverse().find(B=>B.start<=r),v=n.checkins.some(B=>B.memberId===e.id&&zt(B.date,r)<3),w=o&&zt(r,o.date)<=1,$=w?N(n.types,o.typeId).move:l?d0(l.next):o?N(n.types,o.typeId).move:(u==null?void 0:u.move)||"run",_=w?`comme au cours de ${N(n.types,o.typeId).name.toLowerCase()}`:l?`${St(((k=l.next.items[0])==null?void 0:k.exId)||"squat").name.toLowerCase()}, ${l.next.name.toLowerCase()}`:"la spécialité de votre coach",S=[!e.questionnaire&&{label:"Remplir votre questionnaire de santé",icon:"file",go:"profil",hot:!0},d.length&&{label:`Régler ${Ue(dt(d,B=>B.amount))}`,icon:"card",go:"abonnement",hot:!0},m&&!m.read&&{label:`Lire la réponse : ${m.topic||"message"}`,icon:"message",go:"messages",hot:!0},l&&!l.done.has(l.next.id)&&{label:`${l.next.name} à faire, environ ${ys(l.next)} min`,icon:"program",go:"seance"},!v&&{label:"Dire comment vous récupérez",icon:"heart",go:"recuperation"},!a.length&&{label:"Réserver votre prochaine séance",icon:"calendar",go:"reserver"}].filter(Boolean),A=o&&new Date(kn(o)-Ys(n)*36e5),g=(o==null?void 0:o.booking.status)==="wait"&&mn(n,o.id).findIndex(B=>B.id===o.booking.id)+1,y=o&&Math.max(0,Math.round((kn(o)-new Date)/36e5)),I=bt(r),M=Array.from({length:7},(B,W)=>re(I,W)),P=p?Math.min(p.weeks,Math.floor(zt(p.start,r)/7)+1):0,E=c.filter(B=>B.status==="present"),T=Jn(c,re(r,-28),r),F=Bn(n,e.id).slice(0,3);return b`<div class="page home">
    <section class="stagecard">
      <div class="stage-text">
        <h1>Bonjour ${e.first}</h1>
        ${o?b`
          <p class="when">${g?`Liste d’attente, n° ${g}`:y<1?"Dans moins d’une heure":y<48?`Dans ${y} h`:`Dans ${Math.round(y/24)} jours`}</p>
          <h2>${N(n.types,o.typeId).name}</h2>
          <p class="next-when">${Qe(rn(o.date))} à <b>${Ve(o.time)}</b></p>
          <p>${o.dur} min avec ${N(n.coaches,o.coachId).first} · ${N(n.rooms,o.roomId).name}</p>
          <p class="bring">${N(n.types,o.typeId).bring}</p>
          <div class="actions start">
            <button class="btn" onClick=${()=>t("reserver")}>Voir le planning</button>
            <button class="btn ghost" onClick=${()=>Pu(n,o.booking)}>${g?"Quitter la liste":"Annuler ma place"}</button>
          </div>
          <p class="rule">${g?"Inscription automatique si une place se libère.":A>new Date?`Annulation sans frais jusqu’au ${Pt(Ea(A))} à ${Ve($a(A.getHours()*60+A.getMinutes()))}.`:`Moins de ${Ys(n)} h avant : une annulation consomme la séance.`}</p>`:b`<h2>Rien de réservé</h2><p>Le planning de la semaine est ouvert.</p>
          <div class="actions start"><button class="btn" onClick=${()=>t("reserver")}>Réserver une séance</button></div>`}
      </div>
      <${vi} move=${$} tempo=${.45} className="in-card" />
      <p class="stage-note">${un[$].label} : ${_}</p>
    </section>

    <aside class="home-side">
      <section class="panel">
        <h3>De votre côté</h3>
        ${S.length?b`<ul class="rows">${S.map(B=>b`<li><button onClick=${()=>t(B.go)}>
          <span class=${"mark"+(B.hot?" hot":"")}><${pe} name=${B.icon} size=${17} /></span><span class="grow">${B.label}</span><${pe} name="right" size=${16} /></button></li>`)}</ul>`:b`<p class="dim">Rien ne vous attend : profitez de la semaine.</p>`}
      </section>
      <section class="panel coach-card">
        <header><${Lt} who=${u} size="large" /><div><b>${u.first} ${u.last}</b><small>votre coach, ${u.field.toLowerCase()}</small></div></header>
        ${m&&b`<blockquote>${m.text}<small>${Qe(rn(m.at.slice(0,10)))}</small></blockquote>`}
        <button class="btn ghost" onClick=${()=>t("messages")}>Écrire à ${u.first}</button>
      </section>
    </aside>

    <section class="panel wide-8 cycle">
      <header class="panel-head"><h3>${p?p.name:"Votre semaine"}</h3>${p&&b`<span class="dim">semaine ${P} sur ${p.weeks} · ${p.focus.toLowerCase()}</span>`}</header>
      ${p&&b`<div class="track">${Array.from({length:p.weeks},(B,W)=>b`<i class=${W+1<P?"done":W+1===P?"now":""}></i>`)}</div>`}
      <ol class="week-strip">${M.map(B=>{let W=a.filter(te=>te.date===B),Z=E.filter(te=>te.date===B),q=l?[...l.done.values()].filter(te=>te.date===B).map(te=>l.program.days.find(me=>me.id===te.dayId)).filter(Boolean):[],G=B>=r?l==null?void 0:l.program.days.find(te=>te.dow===M.indexOf(B)+1&&!l.done.has(te.id)):null;return b`<li class=${B===r?"today":B<r?"past":""}>
          <span>${Qe(hi(B))} ${Number(B.slice(8))}</span>
          ${Z.map(te=>b`<b class="ok">${N(n.types,te.typeId).name}</b><small>${Ve(te.time)}, fait</small>`)}
          ${W.map(te=>b`<b class="hot">${N(n.types,te.typeId).name}</b><small>${Ve(te.time)}</small>`)}
          ${q.map(te=>b`<b class="ok">${te.name}</b><small>faite</small>`)}
          ${!Z.length&&!W.length&&!q.length&&(G?b`<b>${G.name}</b><small>en autonomie</small>`:b`<small>repos</small>`)}
        </li>`})}</ol>
    </section>

    <section class="panel wide-4">
      <header class="panel-head"><h3>Vos objectifs</h3><button class="btn link" onClick=${()=>t("progres")}>Détail</button></header>
      <ul class="goals">${(e.goals||[]).slice(0,3).map(B=>b`<${va} state=${n} member=${e} goal=${B} />`)}</ul>
    </section>

    <section class="panel wide-8">
      <header class="panel-head"><h3>Six mois de présence</h3><span class="dim">${E.length} séances depuis votre arrivée, ${T} ces quatre dernières semaines</span></header>
      <${wu} visits=${c} from=${re(bt(r),-175)} to=${r} label=${`${E.length} séances suivies au studio`} />
      ${F.length>0&&b`<ul class="bests">${F.map(B=>b`<li><span>${St(B.exId).name}</span><b>${Ye(B.best,1)} kg × ${B.bestReps}</b><small>estimé ${Ye(Xn(B.best,B.bestReps),1)} kg sur une répétition</small></li>`)}</ul>`}
    </section>

    <section class="panel wide-4">
      <header class="panel-head"><h3>${f?f.title:"Votre premier bilan"}</h3></header>
      ${f?b`<p class="quote">${f.text}</p><button class="btn ghost" onClick=${()=>s(f)}>Lire le bilan</button>`:b`<p class="dim">${u.first} le rédige après votre premier mois.</p>`}
      <div class="mine-formula">
        ${h.map(B=>b`<p><b>${B.plan.name}</b><span>${B.unlimited?"séances illimitées":B.label}</span></p>`)}
        ${!h.length&&b`<p><b>Aucune formule active</b></p>`}
        <button class="btn link" onClick=${()=>t("abonnement")}>Mon abonnement</button>
      </div>
    </section>

    <p class="news wide-12"><${pe} name="alert" size=${16} /><span>Le studio ferme le 25 décembre et le 1<sup>er</sup> janvier. Tous les autres cours sont maintenus.</span></p>
    ${i&&b`<${Yn} title=${i.title} onClose=${()=>s(null)}><${Li} state=${n} review=${i} member=${e} /><//>`}
  </div>`}var va,Lu=Oe(()=>{gt();Dt();Ki();ps();ms();xt();fs();ct();Bi();ti();ep();Ro();va=({state:n,member:e,goal:t})=>{let i=oS(n,e,t);return b`<li class="goal">
    <div><b>${t.label}</b><span>${i.text}</span></div>
    <span class=${"meter"+(i.share>=1?" ok":"")} role="img" aria-label=${`${Math.round(i.share*100)} %`}><i style=${`width:${i.share*100}%`}></i></span>
  </li>`}});function lS({timer:n,onDone:e}){let[t,i]=z(n.seconds);return mt(()=>{let s=Date.now()+n.seconds*1e3,r=setInterval(()=>{let a=Math.max(0,Math.round((s-Date.now())/1e3));i(a),a||(clearInterval(r),_e("Repos terminé : série suivante."),e())},250);return()=>clearInterval(r)},[n.key]),b`<div class="rest-timer" role="timer" aria-label="Temps de repos">
    <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" /><circle class="run" cx="20" cy="20" r="17" stroke-dasharray=${`${t/n.seconds*106.8} 106.8`} /></svg>
    <div><b>${f0(t)}</b><small>repos</small></div>
    <button class="btn ghost small" onClick=${e}>Passer</button>
  </div>`}function m0({state:n,member:e,to:t}){var q;let i=Ru(n,e.id),[s,r]=z(i==null?void 0:i.next.id),[a,o]=z(0),[l,c]=z({}),[u,h]=z(null),[d,m]=z(!1),[f,x]=z({rpe:7,note:""});if(!i)return b`<div class="page narrow"><h1>Ma séance</h1>
    <${yt} title="Pas encore de programme">Votre coach le construit après la première séance. Il apparaîtra ici, geste par geste.<//></div>`;let{program:p,week:v,done:w}=i,$=p.days.find(G=>G.id===s)||i.next,_=w.get($.id),S=$.items[Math.min(a,$.items.length-1)],A=S&&St(S.exId),g=S?ii(p,S,v):0,y=S?Mi(p,S,v):0,I=G=>l[G.id]||{sets:[],load:Mi(p,G,v),reps:G.reps},M=(G,te)=>c({...l,[G.id]:{...I(G),...te}}),P=$.items.reduce((G,te)=>G+ii(p,te,v),0),E=$.items.reduce((G,te)=>G+I(te).sets.length,0),T=S&&cS(n,e.id,S.exId),F=S?(((q=Bn(n,e.id).find(G=>G.exId===S.exId))==null?void 0:q.points)||[]).slice(-10):[],k=G=>{let te=I(S),me=te.sets.includes(G);M(S,{sets:me?te.sets.filter(le=>le!==G):[...te.sets,G]}),!me&&te.sets.length+1<g?h({seconds:S.rest,key:`${S.id}-${G}-${Date.now()}`}):h(null)},B=()=>{let G=$.items.filter(le=>I(le).sets.length).map(le=>({exId:le.exId,sets:I(le).sets.length,reps:Math.max(0,Number(I(le).reps)||0),load:Math.max(0,Number(I(le).load)||0)})),te=new Map(Bn(n,e.id).map(le=>[le.exId,Xn(le.best,le.bestReps)])),me=G.filter(le=>le.load&&te.has(le.exId)&&Xn(le.load,le.reps)>te.get(le.exId));be(le=>{le.logs.push({id:Ce(le,"l"),memberId:e.id,programId:p.id,dayId:$.id,date:ne(),week:v,items:G,rpe:Number(f.rpe),note:f.note.trim()}),si(le,"log",`${Pe(e)} a terminé sa ${$.name.toLowerCase()} (effort ${f.rpe}/10)`,e.id)}),c({}),h(null),_e(me.length?`Séance enregistrée, ${me.length} record${me.length>1?"s":""} battu${me.length>1?"s":""} : ${me.map(le=>Ut(St(le.exId)).toLowerCase()).join(", ")}.`:"Séance enregistrée.")},W=()=>{be(G=>{G.logs=G.logs.filter(te=>te.id!==_.id)}),_e("Séance rouverte.")},Z=G=>{r(G),o(0),c({}),h(null)};return b`<div class="page wide session-page">
    <header class="page-head with-tools"><div><h1>Ma séance</h1><p class="dim">${p.name} · semaine ${v} sur ${p.weeks}${p.deload&&v===4?", décharge":""} · environ ${ys($)} min</p></div>
      <${Fi} label="Séance" value=${$.id} onChange=${Z} tabs=${p.days.map(G=>[G.id,G.name+(w.has(G.id)?" ✓":"")])} />
    </header>
    <div class="guided">
      <ol class="steps" aria-label="Exercices">${$.items.map((G,te)=>{var D;let me=St(G.exId),le=_?((D=_.items.find(U=>U.exId===G.exId))==null?void 0:D.sets)||0:I(G).sets.length;return b`<li><button aria-current=${te===a?"step":null} onClick=${()=>{o(te),h(null)}}>
          <${bi} move=${me.move} muscles=${me.primary} />
          <span><b>${Ut(me)}</b><small>${tp(p,G,v)}</small></span>
          <i class=${le>=ii(p,G,v)?"full":""}>${le}/${ii(p,G,v)}</i>
        </button></li>`})}</ol>

      <div class="demo">
        <${vi} move=${A.move} tempo=${d?.3:.75} />
        <div class="demo-tools">
          <p>${A.primary.map(G=>Qn[G]).join(", ")}</p>
          <button class="btn ghost small" aria-pressed=${d} onClick=${()=>m(!d)}>${d?"Vitesse réelle":"Au ralenti"}</button>
        </div>
      </div>

      <div class="doing">
        <h2>${Ut(A)}</h2>
        ${_?b`<section class="panel">
            <${_t} tone="ok">Faite le ${Je(_.date)}<//>
            <ul class="rows plain">${_.items.map(G=>b`<li><span class="grow"><b>${Ut(St(G.exId))}</b></span><span class="num">${G.sets} × ${G.reps}${G.load?` · ${Ye(G.load,1)} kg`:""}</span></li>`)}</ul>
            ${_.note&&b`<blockquote>${_.note}</blockquote>`}
            <div class="actions start"><button class="btn ghost" onClick=${W}>Modifier cette séance</button><button class="btn" onClick=${()=>t("progres")}>Voir mes records</button></div>
          </section>`:b`<div class="advice">
            ${y>0?b`<p><b>${Ye(y,1)} kg</b><span>charge conseillée cette semaine${T!=null&&T.load?`, ${y>T.load?"+":""}${Ye(y-T.load,1)} kg depuis le ${Je(T.date)}`:""}</span></p>`:b`<p><b>${S.reps} ${_r(A)}</b><span>au poids du corps${T?`, ${T.reps} le ${Je(T.date)}`:""}</span></p>`}
          </div>
          <div class="actual">
            ${S.load>0&&b`<label><span>Charge (kg)</span><input class="input" type="number" inputmode="decimal" min="0" step="0.5" value=${I(S).load} onInput=${G=>M(S,{load:G.target.value})} /></label>`}
            <label><span>Par série (${_r(A)})</span><input class="input" type="number" inputmode="numeric" min="0" value=${I(S).reps} onInput=${G=>M(S,{reps:G.target.value})} /></label>
          </div>
          <ul class="sets">${Array.from({length:g},(G,te)=>{let me=I(S).sets.includes(te);return b`<li><button role="checkbox" aria-checked=${me} onClick=${()=>k(te)}><span class="box"><${pe} name="check" size=${18} /></span>Série ${te+1}<em>${I(S).reps} ${_r(A)}${S.load>0?` × ${Ye(Number(I(S).load),1)} kg`:""}</em></button></li>`})}</ul>
          ${u?b`<${lS} timer=${u} onDone=${()=>h(null)} key=${u.key} />`:b`<p class="dim">Repos de ${f0(S.rest)} entre les séries, lancé dès qu’une série est cochée.</p>`}`}
        <div class="pager-ex">
          <button class="btn ghost" disabled=${a===0} onClick=${()=>{o(a-1),h(null)}}><${pe} name="left" size=${16} />Précédent</button>
          <span>${a+1} sur ${$.items.length}</span>
          <button class="btn ghost" disabled=${a>=$.items.length-1} onClick=${()=>{o(a+1),h(null)}}>Suivant<${pe} name="right" size=${16} /></button>
        </div>
      </div>
    </div>

    <div class="guided-foot">
      <section class="panel">
        <h3>Les trois repères</h3>
        <ol class="cues">${A.cues.map(G=>b`<li>${G}</li>`)}</ol>
        <p><b>À éviter.</b> ${A.error}</p>
        <p><b>Respiration.</b> ${A.breath}</p>
      </section>
      <section class="panel">
        <h3>${F.length>1?"Vos dernières charges":"Votre historique sur ce geste"}</h3>
        ${F.length>1?b`<${br} points=${F.map(G=>({x:Je(G.date),y:G.load,title:`${Xe(G.date)} : ${Ye(G.load,1)} kg × ${G.reps}`}))} label=${`Charges, ${Ut(A)}`} />`:b`<p class="dim">${T?`Dernière fois le ${Je(T.date)} : ${T.sets} × ${T.reps}.`:"Première fois : allez-y léger et notez vos sensations."}</p>`}
      </section>
      ${!_&&b`<section class="panel finish-card">
        <h3>Terminer la séance</h3>
        <div class="progress"><i style=${`width:${E/P*100}%`}></i></div>
        <p class="dim">${E} série${E>1?"s":""} sur ${P} cochée${E>1?"s":""}</p>
        <label class="range"><span>Effort ressenti <b>${f.rpe}/10</b></span><input type="range" min="1" max="10" value=${f.rpe} onInput=${G=>x({...f,rpe:G.target.value})} /></label>
        <label class="field"><span>Un mot pour le coach (facultatif)</span><textarea rows="2" maxlength="200" value=${f.note} onInput=${G=>x({...f,note:G.target.value})}></textarea></label>
        <button class="btn big" disabled=${!E} onClick=${B}>Terminer la séance</button>
      </section>`}
    </div>
  </div>`}var _r,Ut,tp,f0,cS,yr=Oe(()=>{gt();Dt();Ki();ps();Xt();xt();ti();ct();Ro();_r=n=>n.name.endsWith("(s)")?"s":n.name.endsWith("(m)")?"m":n.name.endsWith("(min)")?"min":"rép.",Ut=n=>n.name.replace(/ \((s|m|min)\)$/,""),tp=(n,e,t)=>{let i=St(e.exId),s=Mi(n,e,t);return`${ii(n,e,t)} × ${e.reps} ${_r(i)}${s?` à ${Ye(s,1)} kg`:""}`},f0=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;cS=(n,e,t)=>{for(let i of n.logs.filter(s=>s.memberId===e).sort((s,r)=>r.date.localeCompare(s.date))){let s=i.items.find(r=>r.exId===t);if(s)return{...s,date:i.date}}return null}});function ip(n){let e=ne(),t=Qh(n).sessions.map(s=>({...s,taken:s.present.length+s.absent.length+s.guests,came:s.present.length+s.guests})),i=new Map;for(let s of n.bookings)nl.has(s.status)&&i.set(s.sessionId,[...i.get(s.sessionId)||[],s]);for(let s of n.sessions){if(s.date>=e)continue;let r=i.get(s.id)||[];t.push({...s,taken:r.length,came:r.filter(a=>a.status!=="absent").length})}return t}function g0(n,e=12){let t=ip(n),i=new Map,s=r=>i.get(r)||i.set(r,{month:r,revenue:0,visits:0,seats:0,taken:0,classes:0,joined:0,left:0}).get(r);for(let r of n.invoices)r.paidAt&&(s(Io(r.paidAt)).revenue+=r.amount);for(let r of t){let a=s(Io(r.date));a.visits+=r.came,a.seats+=r.capacity,a.taken+=r.taken,a.classes++}for(let r of n.members)s(Io(r.since)).joined++,r.former&&s(Io(r.former.on)).left++;return np(e).map(r=>{let a=`${Number(r.slice(0,4))-1}${r.slice(4)}`,o=s(r),l=i.get(a);return{...o,fill:o.seats?o.taken/o.seats:0,last:l?{...l,fill:l.seats?l.taken/l.seats:0}:null}})}function v0(n,e,t=ne()){let i=new Map;for(let s of n.invoices)s.paidAt&&s.paidAt>=e&&s.paidAt<=t&&i.set(s.label,(i.get(s.label)||0)+s.amount);return[...i].map(([s,r])=>({label:s,value:r})).sort((s,r)=>r.value-s.value)}function b0(n,e=12){let t=re(bt(ne()),-7*e),i=Po.map(()=>Array.from({length:7},()=>({taken:0,seats:0,n:0})));for(let s of ip(n)){if(s.date<t)continue;let r=Po.findIndex(o=>It(s.time)>=o[1]&&It(s.time)<o[2]),a=i[r][Ca(s.date)-1];a.taken+=s.taken,a.seats+=s.capacity,a.n++}return i}function Du(n,e,t){let i=ip(n).filter(s=>s.date>=e&&s.date<=t);return n.coaches.map(s=>{let r=i.filter(l=>l.coachId===s.id),a=dt(r,l=>l.capacity),o=dt(r,l=>l.taken);return{coach:s,classes:r.length,hours:dt(r,l=>l.dur||60)/60,taken:o,fill:a?o/a:0,referents:n.members.filter(l=>l.coachId===s.id&&!l.former).length}})}function Bs(n){let e=ne(),t=[];for(let s of n.members){if(s.former)continue;let r=pi(n,s.id),a=n.invoices.filter(h=>h.memberId===s.id&&qt(h)==="late");if(a.length&&t.push({m:s,kind:"late",label:"Facture en retard",detail:`${a.length>1?a.length+" factures":a[0].number}, échue depuis ${al(a[0])} jours`,weight:1}),!r)continue;if(r.plan.id==="essai"){t.push({m:s,kind:"trial",label:"Essai sans formule",detail:"Venu essayer, pas encore de proposition.",weight:2});continue}let o=Tn(n,s.id),l=xr(o),c=l?zt(l,e):zt(s.since,e),u=n.bookings.some(h=>{var d;return h.memberId===s.id&&h.status==="booked"&&((d=N(n.sessions,h.sessionId))==null?void 0:d.date)>=e});c>n.settings.inactiveDays&&!u?t.push({m:s,kind:"away",label:"Ne vient plus",detail:l?`Dernière séance il y a ${c} jours`:`Aucune séance en ${c} jours`,weight:3,away:c}):r.plan.perWeek===2&&zt(s.since,e)>30&&Jn(o,re(e,-28),e)<=3&&t.push({m:s,kind:"slow",label:"Sous son rythme",detail:`${Jn(o,re(e,-28),e)} séances en quatre semaines sur un abonnement de 8`,weight:5}),!r.unlimited&&!r.weekly&&r.left<=n.settings.lowCredits&&t.push({m:s,kind:"low",label:"Carnet bientôt fini",detail:`${r.left} séance${r.left>1?"s":""} sur ${r.total}`,weight:4,left:r.left})}let i=new Set;return t.sort((s,r)=>s.weight-r.weight||s.m.last.localeCompare(r.m.last)).filter(s=>!i.has(s.m.id)&&i.add(s.m.id))}function _0(n,e=12){let t=r=>Pe(N(n.members,r)),i=re(ne(),-10);return[...n.journal,...n.invoices.filter(r=>r.paidAt&&r.paidAt>=i).map(r=>({at:`${r.paidAt} 09:00`,kind:"money",text:`${t(r.memberId)} : ${r.number} réglée`,memberId:r.memberId,amount:r.amount})),...n.messages.filter(r=>r.from==="member"&&r.at.slice(0,10)>=i).map(r=>({at:r.at,kind:"message",text:`${t(r.memberId)} a écrit : « ${r.topic||"message"} »`,memberId:r.memberId})),...n.requests.filter(r=>r.at.slice(0,10)>=i).map(r=>({at:r.at,kind:"request",text:`${r.first} ${r.last} a demandé un essai`,path:"/gestion/demandes/"+r.id}))].sort((r,a)=>a.at.localeCompare(r.at)).slice(0,e)}var Io,np,Po,x0,Mr=Oe(()=>{ct();xt();fs();Io=n=>n.slice(0,7),np=(n,e=ne())=>Array.from({length:n},(t,i)=>Io(Rt(e.slice(0,8)+"01",i-n+1)));Po=[["7 h",0,600],["9 h – 11 h",600,720],["Midi",720,900],["17 h – 18 h",900,1110],["18 h 30",1110,1155],["19 h et après",1155,1440]];x0=(n,e)=>n.base+e*n.rate});function sp({state:n,memberId:e}){let t=Bn(n,e),[i,s]=z(null),r=t.find(u=>u.exId===i)||t[0];if(!r)return b`<${yt} title="Pas encore de record">Terminez une première séance avec des charges pour suivre la progression.<//>`;let a=St(r.exId),o=zt(r.points[0].date,ne())>300,l=r.points.map(u=>({x:o?Xe(u.date):Je(u.date),y:u.est,title:`${Xe(u.date)} : ${Ye(u.load,1)} kg × ${u.reps}`})),c=l.length>1?l.at(-1).y-l[0].y:0;return b`<div class="records">
    <ul class="record-list">${t.map(u=>b`<li><button aria-pressed=${u.exId===r.exId} onClick=${()=>s(u.exId)}>
      <${bi} move=${St(u.exId).move} muscles=${St(u.exId).primary} />
      <span class="grow"><b>${Ut(St(u.exId))}</b><small>${Je(u.bestDate)} · ${Ye(u.best,1)} kg × ${u.bestReps}</small></span>
      <b class="big-num">${Ye(Xn(u.best,u.bestReps),1)}<small> kg</small></b></button></li>`)}</ul>
    <section class="panel">
      <header class="panel-head"><h3>${Ut(a)}</h3><span class=${c>=0?"gain":"dim"}>${c>=0?"+":""}${Ye(c,1)} kg depuis le ${Xe(r.points[0].date)}</span></header>
      <${br} points=${l} label=${`Progression du maximum estimé, ${Ut(a)}`} />
      <p class="dim">Maximum estimé sur une répétition, calculé à partir de vos séries (formule d’Epley).</p>
      <table class="data"><thead><tr><th>Date</th><th>Charge</th><th>Répétitions</th><th>Estimé</th></tr></thead>
        <tbody>${[...r.points].reverse().slice(0,6).map(u=>b`<tr><td>${Xe(u.date)}</td><td>${Ye(u.load,1)} kg</td><td>${u.reps}</td><td>${Ye(u.est,1)} kg</td></tr>`)}</tbody></table>
    </section>
  </div>`}function Lo({state:n,memberId:e}){let t=Iu(n,e),i=ne();return t.length?b`<ol class="cycles">${t.map(s=>{let a=re(s.start,s.weeks*7-1)<i?"done":s.start>i?"next":"now";return b`<li class=${a}><span>${a==="now"?"En cours":a==="next"?"À venir":"Terminé"}</span><b>${s.name}</b><p>${s.focus}</p><small>${Je(s.start)} ${s.start.slice(0,4)} · ${s.weeks} semaines</small></li>`})}</ol>`:b`<p class="dim">Aucun cycle planifié pour l’instant.</p>`}function rp({state:n,member:e}){let t=e.measures||[],[i,s]=z({weight:"",waist:"",test:""}),[r,a]=z(""),o=e.test||{label:"Test",unit:""},l=u=>{u.preventDefault();let h={weight:Number(String(i.weight).replace(",",".")),waist:Number(String(i.waist).replace(",",".")),test:Number(String(i.test).replace(",","."))};if(!(h.weight>30&&h.weight<250))return a("Indiquez un poids entre 30 et 250 kg.");if(!(h.waist>40&&h.waist<200))return a("Indiquez un tour de taille entre 40 et 200 cm.");if(i.test===""||!Number.isFinite(h.test))return a(`Indiquez le résultat : ${o.label.toLowerCase()}.`);be(d=>{let m=N(d.members,e.id);m.measures=[...(m.measures||[]).filter(f=>f.date!==ne()),{date:ne(),...h}]}),s({weight:"",waist:"",test:""}),a(""),_e("Mesures enregistrées.")},c=[["weight","Poids","kg"],["waist","Tour de taille","cm"],["test",o.label,o.unit]];return b`<div class="measures">
    ${t.length>0&&c.map(([u,h,d])=>{let m=t.at(-1)[u]-t[0][u];return b`<section class="panel"><header class="panel-head"><h3>${h}</h3><span class="num">${Ye(t.at(-1)[u],1)} ${d} <small class="dim">${m>0?"+":""}${Ye(m,1)}</small></span></header>
        <${br} points=${t.map(f=>({x:Je(f.date),y:f[u],title:`${Xe(f.date)} : ${Ye(f[u],1)} ${d}`}))} unit=${d} label=${h} /></section>`})}
    <form class="panel" onSubmit=${l} noValidate>
      <h3>Ajouter les mesures du jour</h3>
      ${[["weight","Poids (kg)"],["waist","Tour de taille (cm)"],["test",`${o.label} (${o.unit})`]].map(([u,h])=>b`<label class="field"><span>${h}</span><input type="text" inputmode="decimal" value=${i[u]} onInput=${d=>s({...i,[u]:d.target.value})} /></label>`)}
      ${r&&b`<p class="form-error" role="alert">${r}</p>`}
      <button class="btn" type="submit">Enregistrer</button>
      <p class="dim">Visibles par vous et votre coach seulement.</p>
    </form>
  </div>`}function ap({state:n,member:e}){let t=n.reviews.filter(l=>l.memberId===e.id).sort((l,c)=>c.month.localeCompare(l.month)),[i,s]=z(null),[r,a]=z(!1),o=t.find(l=>l.id===i)||t[0];return o?b`<div class="split">
    <ul class="picker">${t.map(l=>b`<li><button aria-pressed=${l.id===o.id} onClick=${()=>s(l.id)}><b>${l.title}</b><small>${l.text.slice(0,70)}…</small></button></li>`)}</ul>
    <section class="panel paper"><${Li} state=${n} review=${o} member=${e} />
      <div class="actions start"><button class="btn ghost" onClick=${()=>a(!0)}>Ouvrir pour imprimer</button></div>
    </section>
    ${r&&b`<${Yn} title=${o.title} onClose=${()=>a(!1)}><${Li} state=${n} review=${o} member=${e} /><//>`}
  </div>`:b`<${yt} title="Pas encore de bilan">Le premier arrive après un mois d’entraînement.<//>`}function op({state:n,member:e}){let t=Tn(n,e.id),[i,s]=z(""),[r,a]=z(""),[o,l]=z(12),c=ne(),u=np(12),h=t.filter(f=>(!i||f.typeId===i)&&(!r||f.date.startsWith(r))),d=t.filter(f=>f.status==="present"),m=Jn(t,re(c,-365),c);return b`<div class="history">
    <section class="panel span">
      <header class="panel-head"><h3>Un an au studio</h3><span class="dim">${qn(m,"séance")} sur douze mois, ${d.length} depuis le ${Xe(e.since)}</span></header>
      <${wu} visits=${t} from=${re(bt(c),-364)} to=${c} label=${`${m} séances sur douze mois`} />
    </section>
    <section class="panel">
      <header class="panel-head"><h3>Par mois</h3>${r&&b`<button class="btn link" onClick=${()=>a("")}>Tous les mois</button>`}</header>
      <${Su} label="Séances suivies par mois" picked=${r} onPick=${f=>a(f===r?"":f)} items=${u.map(f=>({id:f,label:Tr(f+"-15"),title:Kn(f+"-15"),value:d.filter(x=>x.date.startsWith(f)).length}))} />
      <ul class="rows plain">${n.types.map(f=>b`<li><span class="grow">${f.name}</span><span class="num">${d.filter(x=>x.typeId===f.id).length}</span></li>`)}</ul>
    </section>
    <section class="panel">
      <header class="panel-head"><h3>${r?Qe(Kn(r+"-15")):"Toutes les séances"}</h3><span class="dim">${h.length}</span></header>
      <div class="chips small" role="group" aria-label="Type de cours"><button aria-pressed=${!i} onClick=${()=>s("")}>Tous</button>${n.types.map(f=>b`<button aria-pressed=${i===f.id} onClick=${()=>s(f.id)}>${f.name}</button>`)}</div>
      <ul class="rows plain">${h.slice(0,o).map(f=>b`<li><span class="grow"><b>${N(n.types,f.typeId).name}</b><small>${Qe(Wn(f.date))} ${f.date.slice(0,4)} à ${Ve(f.time)} · ${N(n.coaches,f.coachId).first}</small></span>
        <${_t} tone=${f.status==="present"?"ok":"bad"}>${f.status==="present"?"présent":f.status==="late"?"hors délai":"absent"}<//></li>`)}</ul>
      ${!h.length&&b`<p class="dim">Aucune séance avec ces filtres.</p>`}
      ${h.length>o&&b`<button class="btn ghost" onClick=${()=>l(o+20)}>Voir plus</button>`}
    </section>
  </div>`}function y0({state:n,member:e}){var s;let[t,i]=z(Bn(n,e.id).length?"records":"objectifs");return b`<div class="page">
    <header class="page-head with-tools"><div><h1>Mes progrès</h1><p class="dim">Objectif : ${e.goal.toLowerCase()}</p></div>
      <${Fi} label="Progrès" value=${t} onChange=${i} tabs=${[["records","Records"],["objectifs","Objectifs et cycles"],["mesures","Mesures"],["bilans","Bilans"],["historique","Historique"]]} />
    </header>
    ${t==="records"&&b`<${sp} state=${n} memberId=${e.id} />`}
    ${t==="objectifs"&&b`<div class="stack">
      <section class="panel"><h3>Objectifs</h3><ul class="goals big">${(e.goals||[]).map(r=>b`<${va} state=${n} member=${e} goal=${r} />`)}</ul>
        ${!((s=e.goals)!=null&&s.length)&&b`<p class="dim">Vos objectifs seront fixés avec votre coach au premier bilan.</p>`}</section>
      <section class="panel"><h3>Cycles d’entraînement</h3><${Lo} state=${n} memberId=${e.id} /></section></div>`}
    ${t==="mesures"&&b`<${rp} state=${n} member=${e} />`}
    ${t==="bilans"&&b`<${ap} state=${n} member=${e} />`}
    ${t==="historique"&&b`<${op} state=${n} member=${e} />`}
  </div>`}var Do=Oe(()=>{gt();Dt();Ki();ps();ms();Xt();xt();ti();fs();Mr();ct();yr();Lu();Ro()});function pS({routine:n,onClose:e}){let[t,i]=z(0),[s,r]=z(n.steps[0][2]),[a,o]=z(!0),l=n.steps[t];return mt(()=>{r(l[2])},[t,n.id]),mt(()=>{if(!a)return;let c=setInterval(()=>r(u=>Math.max(0,u-1)),1e3);return()=>clearInterval(c)},[a,t]),mt(()=>{s>0||(t<n.steps.length-1?i(t+1):(o(!1),_e("Routine terminée.")))},[s]),b`<section class="player">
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
  </section>`}function M0({state:n,member:e}){let t=n.checkins.filter(d=>d.memberId===e.id).sort((d,m)=>d.date.localeCompare(m.date)),i=t.find(d=>d.date===ne()),[s,r]=z(i||{sleep:3,sore:2,energy:3,note:""}),[a,o]=z(null),l=N(n.coaches,e.coachId),c=d=>{d.preventDefault(),be(m=>{m.checkins=m.checkins.filter(f=>!(f.memberId===e.id&&f.date===ne())),m.checkins.push({id:Ce(m,"k"),memberId:e.id,date:ne(),sleep:Number(s.sleep),sore:Number(s.sore),energy:Number(s.energy),note:s.note.trim()})}),_e(`Envoyé à ${l.first}.`)},u=i&&(i.sore>=4||i.sleep<=2),h=(e.health||[]).filter(d=>d.active);return b`<div class="page">
    <header class="page-head"><h1>Récupération</h1><p class="dim">Trente secondes pour dire où vous en êtes : ${l.first} ajuste la séance.</p></header>
    ${a&&b`<${pS} routine=${a} onClose=${()=>o(null)} key=${a.id} />`}
    <div class="recover-grid">
      <form class="panel" onSubmit=${c}>
        <h3>Comment ça va aujourd’hui ?</h3>
        ${dS.map(([d,m,f,x])=>b`<label class="range"><span>${m} <b>${s[d]}/5</b></span><input type="range" min="1" max="5" value=${s[d]} onInput=${p=>r({...s,[d]:p.target.value})} /><small><i>${f}</i><i>${x}</i></small></label>`)}
        <label class="field"><span>Une douleur, une remarque</span><textarea rows="2" maxlength="200" value=${s.note} onInput=${d=>r({...s,note:d.target.value})}></textarea></label>
        <button class="btn" type="submit">${i?"Mettre à jour":"Envoyer au coach"}</button>
        ${u&&b`<p class="why">Nuit courte ou grosses courbatures : gardez dix pour cent de marge sur les charges aujourd’hui.</p>`}
      </form>
      <section class="panel">
        <h3>Vos dernières réponses</h3>
        ${t.length>1?b`<p class="dim">Énergie</p><${br} points=${t.map(d=>({x:Je(d.date),y:d.energy,title:`${Qe(Pt(d.date))} : énergie ${d.energy}/5`}))} unit="sur 5" range=${[1,5]} label="Énergie ressentie" />`:""}
        <ul class="rows plain">${[...t].reverse().slice(0,5).map(d=>b`<li><span class="grow"><b>${Qe(Pt(d.date))}</b><small>sommeil ${d.sleep} · courbatures ${d.sore} · énergie ${d.energy}${d.note?` · ${d.note}`:""}</small></span></li>`)}</ul>
        ${!t.length&&b`<p class="dim">Aucune réponse pour l’instant.</p>`}
      </section>
      <section class="panel">
        <h3>Ce que ${l.first} prend en compte</h3>
        ${h.length?b`<ul class="care">${h.map(d=>b`<li><b>${d.zone}</b><p>${d.title}</p><small>${d.precaution}</small></li>`)}</ul>`:b`<p class="dim">Aucune précaution particulière. Signalez toute douleur depuis votre profil ou le champ ci-contre.</p>`}
      </section>
    </div>

    <h2 class="section-title">Routines de mobilité</h2>
    <ul class="routines">${uS.map(d=>b`<li class=${(a==null?void 0:a.id)===d.id?"on":""}>
      <div class="routine-figs">${d.steps.slice(0,3).map(m=>b`<${bi} move=${m[0]} />`)}</div>
      <h3>${d.name}</h3><p>${d.when}</p>
      <ul>${d.steps.map(m=>b`<li><span>${m[1]}</span><em>${m[2]} s</em></li>`)}</ul>
      <button class="btn ghost" onClick=${()=>{o(d),window.scrollTo(0,0)}}><${pe} name="play" size=${15} />Suivre, ${Math.round(d.steps.reduce((m,f)=>m+f[2],0)/60)} min</button>
    </li>`)}</ul>

    <h2 class="section-title">Les conseils du moment</h2>
    <ul class="tips">${hS.map(([d,m])=>b`<li><b>${d}</b><p>${m}</p></li>`)}</ul>
  </div>`}var uS,dS,hS,S0=Oe(()=>{gt();Dt();Ki();ps();Xt();xt();ct();uS=[{id:"hips",name:"Hanches et bas du dos",when:"Avant un soulevé, ou après une journée assise",steps:[["squat","Squat profond tenu",45,"Talons au sol, coudes qui écartent les genoux."],["lunge","Fente longue",40,"Bassin vers l’avant, fessier arrière serré. Changez de côté à mi-temps."],["thrust","Pont fessier lent",40,"Montez vertèbre après vertèbre."],["plank","Gainage respiré",30,"Expirations longues."]]},{id:"run",name:"Après la course",when:"Dans l’heure qui suit une sortie",steps:[["calf","Mollets en descente lente",40,"Trois secondes pour redescendre."],["lunge","Fléchisseurs de hanche",40,"Sans cambrer."],["squat","Accroupi relâché",30,"Laissez le poids descendre."]]},{id:"desk",name:"Épaules et nuque",when:"Au milieu d’une journée d’écran",steps:[["row","Omoplates qui se rapprochent",40,"Coudes vers l’arrière, nuque longue."],["press","Bras vers le plafond",30,"Côtes rentrées."],["pull","Suspension passive",20,"Ou les mains posées en haut d’une porte."]]},{id:"sleep",name:"Avant de dormir",when:"Les soirs de grosse séance",steps:[["squat","Accroupi et respiration",40,"Quatre temps à l’inspiration, six à l’expiration."],["thrust","Pont relâché",40,"Sans forcer en haut."],["plank","Dos rond, dos creux",40,"Au rythme du souffle."]]}],dS=[["sleep","Sommeil","très mauvais","excellent"],["sore","Courbatures","aucune","très fortes"],["energy","Énergie","à plat","en forme"]],hS=[["Courir par temps froid","Couvrez mains et oreilles, allongez l’échauffement de cinq minutes et commencez lentement."],["Repas de fête et entraînement","Une séance tranquille le lendemain vaut mieux qu’une séance punitive. Buvez, dormez, reprenez."],["Courbatures","Elles culminent à quarante-huit heures. Marcher ou pédaler doucement les fait passer plus vite que le repos complet."]]});function mS({state:n,id:e,onClose:t}){let[i,s]=z("Carte"),r=N(n.invoices,e),a=()=>{be(o=>{Cr(o,e,i),si(o,"money",`${Pe(N(o.members,r.memberId))} a réglé ${r.number}`,r.memberId)}),t(),_e("Paiement simulé enregistré. Aucune somme n’a été prélevée.")};return b`<${Tt} title="Régler la facture" onClose=${t}>
    <p class="pay-amount">${Ue(r.amount)}</p>
    <p>${r.label} · ${r.number}</p>
    <${fe} label="Moyen de paiement"><select value=${i} onChange=${o=>s(o.target.value)}>${["Carte","Virement","Prélèvement"].map(o=>b`<option value=${o}>${o}</option>`)}</select><//>
    <p class="simulated"><${pe} name="alert" size=${18} /> Paiement simulé : aucune carte n’est demandée et aucune somme n’est prélevée.</p>
    <div class="actions"><button class="btn ghost" onClick=${t}>Plus tard</button><button class="btn" onClick=${a}>Simuler le paiement</button></div>
  <//>`}function w0({state:n,member:e,to:t}){let[i,s]=z(null),[r,a]=z(null),[o,l]=z(null),[c,u]=z(""),[h,d]=z(!1),m=ne(),f=n.invoices.filter(M=>M.memberId===e.id).sort((M,P)=>P.issued.localeCompare(M.issued)),x=f.filter(M=>!M.paidAt),p=ni(n,e.id).map(M=>Ni(n,M)),v=p.find(M=>M.plan.kind==="abo")||p[0],w=Jn(Tn(n,e.id),re(m,-28),m)/4,$=n.programs.find(M=>M.memberId===e.id),_=n.reviews.filter(M=>M.memberId===e.id).sort((M,P)=>P.month.localeCompare(M.month)),S=dt(f.filter(M=>M.paidAt&&M.paidAt>=re(m,-365)),M=>M.amount),A=(v==null?void 0:v.plan.kind)==="abo"?[1,2,3].map(M=>{let P=Rt(v.ms.start,M);for(;P<=m;)P=Rt(P,1);return P}):[],g=async()=>{let M=N(n.plans,c);M&&await gn({title:"Changer de formule",text:`Demander « ${M.name} » à ${Ue(M.price)}${M.kind==="abo"?" par mois":""} ? Le studio vous confirme le changement, rien n’est prélevé maintenant.`,ok:"Envoyer la demande"})&&(be(P=>{P.messages.push({id:Ce(P,"x"),memberId:e.id,topic:"Abonnement",from:"member",text:`Je souhaite passer à la formule « ${M.name} ».`,at:en(),read:!1})}),u(""),_e("Demande envoyée. La réponse arrivera dans vos messages."))},y=[["contract","Contrat d’inscription",`signé le ${Xe(e.since)}`],e.questionnaire&&["health","Questionnaire de santé",`rempli le ${Xe(e.questionnaire)}`],$&&["program",$.name,"programme en cours"],..._.slice(0,3).map(M=>["review:"+M.id,M.title,`du ${Xe(M.date)}`])].filter(Boolean),I=()=>{if(o==="contract")return["Contrat d’inscription",b`<${Au} state=${n} member=${e} />`];if(o==="health")return["Questionnaire de santé",b`<${Cu} state=${n} member=${e} />`];if(o==="program")return[$.name,b`<${ks} state=${n} program=${$} member=${e} />`];let M=N(n.reviews,o.slice(7));return[M.title,b`<${Li} state=${n} review=${M} member=${e} />`]};return b`<div class="page">
    <header class="page-head"><h1>Abonnement et factures</h1><p class="dim">${Ue(S)} réglés sur douze mois${x.length?` · ${Ue(dt(x,M=>M.amount))} à régler`:" · rien à régler"}</p></header>
    <div class="bill-grid">
      <section class="panel formula-big">
        ${v?b`
          <${u0} value=${v.unlimited?1:v.left} total=${v.unlimited?1:v.total} label=${v.label} size=${150}><b>${v.unlimited?"∞":v.left}</b><small>${v.unlimited?"illimité":v.weekly?"cette semaine":v.left>1?"restantes":"restante"}</small><//>
          <div><h2>${v.plan.name}</h2><p>${Ue(v.plan.price)}${v.plan.kind==="abo"?" par mois":""}</p>
            <p class="dim">${v.plan.note}</p>
            <p>${v.plan.kind==="abo"?`Prochaine reconduction le ${Pt(A[0])}.`:v.left&&w>0?`À votre rythme de ${w.toFixed(1).replace(".",",")} séance par semaine, le carnet durera jusqu’au ${Pt(re(m,Math.min(zt(m,v.ms.end),Math.round(v.left/w*7))))}.`:`Valable jusqu’au ${Pt(v.ms.end)}.`}</p>
          </div>`:b`<div><h2>Aucune formule active</h2><p class="dim">Choisissez-en une ci-contre : le studio l’ouvre et vous envoie la facture.</p></div>`}
      </section>

      <section class="panel">
        <h3>${A.length?"Prochaines échéances":"Changer de formule"}</h3>
        ${A.length>0&&b`<ol class="schedule">${A.map(M=>b`<li><span>${Qe(Pt(M))}</span><b>${Ue(v.plan.price)}</b><small>prélèvement simulé</small></li>`)}</ol>`}
        <div class="add-row"><${fe} label="Demander une autre formule"><select value=${c} onChange=${M=>u(M.target.value)}><option value="">Choisir…</option>${n.plans.filter(M=>M.price>0&&!M.hidden&&M.id!==(v==null?void 0:v.plan.id)).map(M=>b`<option value=${M.id}>${M.name} · ${Ue(M.price)}</option>`)}</select><//>
          <button class="btn ghost" disabled=${!c} onClick=${g}>Demander</button></div>
      </section>

      <section class="panel invoices-panel">
        <header class="panel-head"><h3>Factures et reçus</h3><span class="dim">${f.length}</span></header>
        ${f.length?b`<table class="data"><thead><tr><th>Date</th><th>Numéro</th><th>Objet</th><th class="r">Total TTC</th><th>Statut</th><th><span class="sr">Actions</span></th></tr></thead>
          <tbody>${f.slice(0,h?99:10).map(M=>b`<tr>
            <td data-l="Date">${Xe(M.issued)}</td><td data-l="Numéro">${M.number}</td><td data-l="Objet">${M.label}</td><td class="r" data-l="Total">${Ue(M.amount)}</td>
            <td data-l="Statut"><${No} invoice=${M} /></td>
            <td class="r"><button class="btn ghost small" aria-label=${`Voir la facture ${M.number}`} onClick=${()=>s(M.id)}>${M.paidAt?"Reçu":"Voir"}</button>${M.paidAt?"":b`<button class="btn small" onClick=${()=>a(M.id)}>Payer</button>`}</td></tr>`)}</tbody></table>
          ${f.length>10&&b`<button class="btn link" onClick=${()=>d(!h)}>${h?"Réduire":`Voir les ${f.length-10} plus anciennes`}</button>`}`:b`<${yt} title="Aucune facture">La séance d’essai est offerte.<//>`}
      </section>

      <section class="panel">
        <h3>Mes documents</h3>
        <ul class="rows">${y.map(([M,P,E])=>b`<li><button onClick=${()=>l(M)}><span class="mark"><${pe} name="file" size=${17} /></span><span class="grow"><b>${P}</b><small>${E}</small></span><${pe} name="right" size=${16} /></button></li>`)}</ul>
        <button class="btn link" onClick=${()=>t("profil")}>Questions sur la facturation</button>
      </section>
    </div>
    ${i&&b`<${Yn} title=${"Facture "+N(n.invoices,i).number} onClose=${()=>s(null)}><${Tu} state=${n} invoice=${N(n.invoices,i)} member=${e} /><//>`}
    ${r&&b`<${mS} state=${n} id=${r} onClose=${()=>a(null)} />`}
    ${o&&b`<${Yn} title=${I()[0]} onClose=${()=>l(null)}>${I()[1]}<//>`}
  </div>`}var fS,No,Nu=Oe(()=>{gt();Dt();ps();ms();Xt();xt();fs();ct();fS={paid:"ok",open:"warn",late:"bad"},No=({invoice:n})=>{let e=qt(n);return b`<${_t} tone=${fS[e]}>${Er[e]}<//>`}});function Uu(n,e){let t=new Map;for(let i of n.messages){if(i.memberId!==e)continue;let s=i.topic||"Studio";t.has(s)||t.set(s,[]),t.get(s).push(i)}return[...t].map(([i,s])=>({topic:i,list:s.sort((r,a)=>r.at.localeCompare(a.at))})).sort((i,s)=>s.list.at(-1).at.localeCompare(i.list.at(-1).at))}function ba({state:n,memberId:e,topic:t,side:i,author:s}){let[r,a]=z(""),[o,l]=z(null),c=jt(null),u=n.messages.filter(p=>p.memberId===e&&(p.topic||"Studio")===t).sort((p,v)=>p.at.localeCompare(v.at)),h=u.filter(p=>!p.read&&Fu(i,p)).length,d=N(n.members,e);mt(()=>{h&&be(p=>p.messages.forEach(v=>{v.memberId===e&&(v.topic||"Studio")===t&&Fu(i,v)&&(v.read=!0)}))},[h,e,t]),mt(()=>{c.current&&(c.current.scrollTop=c.current.scrollHeight)},[u.length,t]);let m=p=>{p.preventDefault(),r.trim()&&(be(v=>{v.messages.push({id:Ce(v,"x"),memberId:e,topic:t,from:i==="member"?"member":"coach",coachId:s||d.coachId,text:r.trim(),at:en(),read:!1})}),a(""))},f=p=>{var v;return p.from==="member"?d.first:p.from==="studio"?"Le studio":(v=N(n.coaches,p.coachId||d.coachId))==null?void 0:v.first},x=p=>p.kind==="bilan"?n.reviews.filter(v=>v.memberId===e).sort((v,w)=>w.month.localeCompare(v.month))[0]:n.programs.find(v=>v.memberId===e);return b`<div class="thread">
    <div class="bubbles" ref=${c}>
      ${u.map((p,v)=>b`<div class=${"bubble"+(Fu(i,p)?"":" mine")}>
        <b>${f(p)}</b><p>${p.text}</p>
        ${p.file&&x(p.file)&&b`<button class="attach" onClick=${()=>l(p.file)}><${pe} name="file" size=${16} />${p.file.label}</button>`}
        <small>${Je(p.at.slice(0,10))} à ${Ve(p.at.slice(11))}${!Fu(i,p)&&v===u.length-1?p.read?" · lu":" · envoyé":""}</small></div>`)}
    </div>
    <form class="composer" onSubmit=${m}>
      <input class="input" value=${r} onInput=${p=>a(p.target.value)} placeholder="Votre message" aria-label="Votre message" maxlength="500" />
      <button class="btn" type="submit" aria-label="Envoyer" disabled=${!r.trim()}><${pe} name="send" size=${18} /><span>Envoyer</span></button>
    </form>
    ${o&&b`<${Yn} title=${o.label} onClose=${()=>l(null)}>
      ${o.kind==="bilan"?b`<${Li} state=${n} review=${x(o)} member=${d} />`:b`<${ks} state=${n} program=${x(o)} member=${d} />`}<//>`}
  </div>`}var Fu,Ou=Oe(()=>{gt();Dt();Xt();xt();ms();ct();Fu=(n,e)=>n==="member"?e.from!=="member":e.from==="member"});function vS({member:n,onClose:e}){let[t,i]=z(""),[s,r]=z(""),[a,o]=z("");return b`<${Tt} title="Nouveau sujet" onClose=${()=>e()}>
    <form class="stack" onSubmit=${c=>{if(c.preventDefault(),!t.trim()||!s.trim())return o("Indiquez un sujet et un message.");be(u=>{u.messages.push({id:Ce(u,"x"),memberId:n.id,topic:t.trim(),from:"member",text:s.trim(),at:en(),read:!1})}),_e("Message envoyé."),e(t.trim())}} noValidate>
      <${fe} label="Sujet"><input value=${t} maxlength="60" onInput=${c=>i(c.target.value)} /><//>
      <${fe} label="Message"><textarea rows="4" maxlength="500" value=${s} onInput=${c=>r(c.target.value)}></textarea><//>
      ${a&&b`<p class="form-error" role="alert">${a}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${()=>e()}>Annuler</button><button class="btn" type="submit">Envoyer</button></div>
    </form>
  <//>`}function T0({state:n,member:e}){let t=Uu(n,e.id),[i,s]=z(()=>{var f;return(f=t.find(x=>x.list.some(p=>!p.read&&p.from!=="member"))||t[0])==null?void 0:f.topic}),[r,a]=z(!1),o=N(n.coaches,e.coachId),l=t.find(f=>f.topic===i)||t[0],[c,u]=z(null),h=n.programs.find(f=>f.memberId===e.id),d=n.reviews.filter(f=>f.memberId===e.id).sort((f,x)=>x.month.localeCompare(f.month))[0],m=Bt(n.sessions.filter(f=>f.coachId===o.id&&!kt(f))).slice(0,4);return b`<div class="page">
    <header class="page-head with-tools"><div><h1>Messages</h1><p class="dim">${o.first} répond en général dans la journée.</p></div>
      <button class="btn" onClick=${()=>a(!0)}><${pe} name="plus" size=${17} />Nouveau sujet</button></header>
    <div class="mail">
      <ul class="thread-list">${t.map(f=>{let x=f.list.at(-1),p=f.list.filter(v=>!v.read&&v.from!=="member").length;return b`<li><button aria-pressed=${(l==null?void 0:l.topic)===f.topic} onClick=${()=>s(f.topic)}>
          <b>${f.topic}${p?b` <i class="count">${p}</i>`:""}</b><small>${x.from==="member"?"Vous : ":""}${x.text}</small><time>${Je(x.at.slice(0,10))}</time></button></li>`})}</ul>
      <section class="panel">
        ${l?b`<header class="panel-head"><h3>${l.topic}</h3><span class="person-inline"><${Lt} who=${o} size="small" />${o.first} ${o.last}</span></header>
          <${ba} state=${n} memberId=${e.id} topic=${l.topic} side="member" key=${l.topic} />`:b`<p class="dim">Aucun échange pour l’instant. Ouvrez un sujet : une question sur un exercice, un horaire, une facture.</p>`}
      </section>
      <aside class="stack">
        <section class="panel">
          <div class="person-line top"><${Lt} who=${o} size="large" /><p><b>${o.first} ${o.last}</b><small>${o.field}</small></p></div>
          <p class="dim">${o.bio}</p>
          <p class="dim">Au studio : ${o.avail.map(f=>gS[f[0]-1]).join(" ")}</p>
          <h4>Ses prochains cours</h4>
          <ul class="rows plain">${m.map(f=>b`<li><span class="grow">${N(n.types,f.typeId).name}</span><span class="dim num">${Qe(Wn(f.date))}, ${Ve(f.time)}</span></li>`)}</ul>
        </section>
        ${(h||d)&&b`<section class="panel">
          <h3>Pièces partagées</h3>
          <ul class="rows">
            ${h&&b`<li><button onClick=${()=>u("program")}><span class="mark"><${pe} name="file" size=${17} /></span><span class="grow"><b>${h.name}</b><small>programme en cours</small></span></button></li>`}
            ${d&&b`<li><button onClick=${()=>u("review")}><span class="mark"><${pe} name="file" size=${17} /></span><span class="grow"><b>${d.title}</b><small>du ${Je(d.date)}</small></span></button></li>`}
          </ul>
        </section>`}
      </aside>
    </div>
    ${c&&b`<${Yn} title=${c==="program"?h.name:d.title} onClose=${()=>u(null)}>
      ${c==="program"?b`<${ks} state=${n} program=${h} member=${e} />`:b`<${Li} state=${n} review=${d} member=${e} />`}<//>`}
    ${r&&b`<${vS} member=${e} onClose=${f=>{a(!1),f&&s(f)}} />`}
  </div>`}var gS,A0=Oe(()=>{gt();Dt();ms();Ou();Xt();xt();ct();gS=["lun.","mar.","mer.","jeu.","ven.","sam.","dim."]});function _S({state:n,member:e}){let[t,i]=z({}),[s,r]=z("");return b`<form class="panel questionnaire" onSubmit=${o=>{if(o.preventDefault(),Eu.some((l,c)=>!t[c]))return r("Répondez aux cinq questions.");be(l=>{N(l.members,e.id).questionnaire=ne(),si(l,"health",`${Pe(e)} a rempli son questionnaire de santé`,e.id)}),_e("Questionnaire enregistré.")}} noValidate>
    <header class="panel-head"><h3>Questionnaire de santé</h3><${_t} tone="warn">à remplir<//></header>
    ${Eu.map((o,l)=>b`<fieldset><legend>${o}</legend>${["Non","Oui"].map(c=>b`<label><input type="radio" name=${"q"+l} checked=${t[l]===c} onChange=${()=>i({...t,[l]:c})} />${c}</label>`)}</fieldset>`)}
    ${Object.values(t).includes("Oui")&&b`<p class="why">Une réponse positive : votre coach vous demandera un avis médical avant les séances intenses.</p>`}
    ${s&&b`<p class="form-error" role="alert">${s}</p>`}
    <button class="btn" type="submit">Signer et envoyer</button>
  </form>`}function E0({state:n,member:e}){let[t,i]=z({email:e.email,phone:e.phone,job:e.job||""}),[s,r]=z(""),[a,o]=z({zone:"",title:""}),l=m=>{if(m.preventDefault(),!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t.email.trim()))return r("Adresse e-mail incomplète.");if(t.phone.replace(/\D/g,"").length<10)return r("Numéro à dix chiffres.");be(f=>Object.assign(N(f.members,e.id),{email:t.email.trim(),phone:t.phone.trim(),job:t.job.trim()})),r(""),_e("Coordonnées mises à jour.")},c=m=>{var f;return((f=e.prefs)==null?void 0:f[m])??m!=="news"},u=m=>{be(f=>{let x=N(f.members,e.id);x.prefs={...x.prefs,[m]:!c(m)}}),_e("Préférence enregistrée.")},h=m=>{if(m.preventDefault(),!a.zone.trim()||!a.title.trim())return _e("Indiquez la zone et ce que vous ressentez.",{error:!0});be(f=>{N(f.members,e.id).health=[...e.health||[],{id:Ce(f,"h"),zone:a.zone.trim(),title:a.title.trim(),precaution:"Signalé par le membre : à voir avant la prochaine séance.",since:ne(),active:!0}],f.tasks.push({id:Ce(f,"o"),title:`Voir ${e.first} : ${a.zone.trim().toLowerCase()}`,coachId:e.coachId,memberId:e.id,due:ne(),done:null}),f.messages.push({id:Ce(f,"x"),memberId:e.id,topic:"Santé",from:"member",text:`${a.zone.trim()} : ${a.title.trim()}`,at:en(),read:!1})}),o({zone:"",title:""}),_e("Votre coach est prévenu.")},d=(e.health||[]).filter(m=>m.active);return b`<div class="page">
    <header class="page-head"><h1>Profil et aide</h1><p class="dim">Membre depuis le ${Xe(e.since)}</p></header>
    <div class="profile-grid">
      ${!e.questionnaire&&b`<${_S} state=${n} member=${e} />`}
      <form class="panel" onSubmit=${l} noValidate>
        <h3>Mes coordonnées</h3>
        <${fe} label="E-mail"><input type="email" value=${t.email} onInput=${m=>i({...t,email:m.target.value})} /><//>
        <${fe} label="Téléphone"><input type="tel" value=${t.phone} onInput=${m=>i({...t,phone:m.target.value})} /><//>
        <${fe} label="Métier" hint="Utile au coach : assis, debout, de nuit…"><input value=${t.job} maxlength="60" onInput=${m=>i({...t,job:m.target.value})} /><//>
        ${s&&b`<p class="form-error" role="alert">${s}</p>`}
        <button class="btn" type="submit">Enregistrer</button>
      </form>
      <section class="panel">
        <h3>Mes rappels</h3>
        <ul class="toggles">${bS.map(([m,f])=>b`<li><label><span>${f}</span><input type="checkbox" role="switch" checked=${c(m)} onChange=${()=>u(m)} /></label></li>`)}</ul>
        <p class="dim">Les envois sont simulés dans cette démonstration.</p>
      </section>
      <form class="panel" onSubmit=${h} noValidate>
        <h3>Ma santé</h3>
        ${d.length?b`<ul class="care">${d.map(m=>b`<li><b>${m.zone}</b><p>${m.title}</p><small>${m.precaution} Depuis le ${Xe(m.since)}.</small></li>`)}</ul>`:b`<p class="dim">Rien de signalé.</p>`}
        <${fe} label="Zone"><input value=${a.zone} maxlength="40" placeholder="Genou droit" onInput=${m=>o({...a,zone:m.target.value})} /><//>
        <${fe} label="Ce que vous ressentez"><input value=${a.title} maxlength="120" placeholder="Douleur en descendant les marches" onInput=${m=>o({...a,title:m.target.value})} /><//>
        <button class="btn ghost" type="submit">Signaler au coach</button>
      </form>
      <section class="panel faq">
        <h3>Questions fréquentes</h3>
        ${xS(n).map(([m,f])=>b`<details><summary>${m}</summary><p>${f}</p></details>`)}
      </section>
      <section class="panel">
        <h3>Le studio</h3>
        <p>${n.settings.address}</p>
        <p><a href=${"tel:"+n.settings.phone.replace(/\s/g,"")}>${n.settings.phone}</a> · <a href=${"mailto:"+n.settings.email}>${n.settings.email}</a></p>
        <table class="data"><tbody>${[["Lundi à vendredi","7 h à 21 h"],["Samedi","9 h à 13 h"],["Dimanche","10 h à 12 h"],["25 décembre et 1er janvier","fermé"]].map(([m,f])=>b`<tr><th scope="row">${m}</th><td class="r">${f}</td></tr>`)}</tbody></table>
      </section>
    </div>
  </div>`}var bS,xS,C0=Oe(()=>{gt();Dt();ms();Xt();xt();ct();bS=[["reminder","Rappel la veille d’un cours"],["waitlist","Alerte quand une place se libère"],["review","Bilan mensuel par e-mail"],["news","Nouvelles du studio"]],xS=n=>[["Jusqu’à quand puis-je annuler ?",`Jusqu’à ${n.settings.cancelHours} h avant le début : la séance vous est rendue. Après, elle est décomptée.`],["Comment fonctionne la liste d’attente ?","La première personne inscrite en attente prend la place dès qu’elle se libère, si sa formule le permet. Vous recevez un message."],["Mon abonnement peut-il être mis en pause ?","Oui, deux semaines par an, sur simple message au studio au moins sept jours avant."],["Puis-je venir avec une blessure ?","Signalez-la ici avant la séance. Votre coach adapte, ou vous demande un avis médical."],["Y a-t-il des vestiaires ?","Oui, avec deux douches. Apportez une serviette ; les casiers ferment à code."],["Comment payer ?","Carte, virement ou prélèvement. Dans cette démonstration, tous les paiements sont simulés."]]});var P0={};Go(P0,{Client:()=>TS});function wS({state:n,request:e}){let t=N(n.sessions,e.sessionId),i=t&&N(n.coaches,t.coachId),s=e.status==="declined";return b`<div class="page narrow">
    <h1>Bonjour ${e.first}</h1>
    <section class="panel pending">
      <${_t} tone=${s?"bad":"warn"}>${s?"Demande non retenue":"En attente de confirmation"}<//>
      <h2>${t?N(n.types,t.typeId).name:"Séance d’essai"}</h2>
      ${t&&b`<p>${Pt(t.date)} à ${Ve(t.time)} avec ${i.first} ${i.last}</p>`}
      ${e.reply&&b`<blockquote>${e.reply}</blockquote>`}
      ${!s&&b`<p class="dim">Dès que le coach confirme, la séance apparaît ici avec de quoi vous préparer.</p>`}
      <div class="actions start">
        ${s?b`<button class="btn" onClick=${()=>Te("/")}>Choisir un autre créneau</button>`:b`<button class="btn" onClick=${()=>Te("/gestion/demandes/"+e.id)}>La confirmer en gestion</button>`}
      </div>
    </section>
  </div>`}function TS({view:n="accueil",id:e}){var $;let t=Ir(),[i,s]=z(!1),r=t.requests.filter(_=>_.status==="new"||_.status==="declined"),a=_=>{if(!_)return null;let S=N(t.requests,_);return S!=null&&S.memberId&&N(t.members,S.memberId)?S.memberId:N(t.members,_)||S&&S.status!=="converted"?_:null},o=a(e)||a(yS())||(N(t.members,"m1")?"m1":($=t.members[0])==null?void 0:$.id),l=N(t.members,o),c=!l&&N(t.requests,o),u=SS[n]||n,h=R0[u]?u:"accueil";mt(()=>{o&&$0(o)},[o]),mt(()=>{document.title=`${Fo.find(_=>_[0]===h)[1]} · Espace client Studio Kadran`},[h]),mt(()=>{s(!1),window.scrollTo(0,0)},[h,o]);let d=l?{messages:ll(t,"member",o),abonnement:t.invoices.filter(_=>_.memberId===o&&qt(_)!=="paid").length,profil:l.questionnaire?0:1}:{},m=_=>{$0(_),Te(`/client/${h}/${_}`)},f=_=>Te(`/client/${_}/${o}`),x=R0[h],p=MS.filter(([_])=>N(t.members,_)),v=([_,S,A])=>b`<button aria-current=${h===_?"page":null} onClick=${()=>f(_)}>
    <${pe} name=${A} /><span>${S}</span>${d[_]?b`<i class="count">${d[_]}</i>`:null}
  </button>`,w=Fo.filter(_=>!ku.includes(_[0])).reduce((_,[S])=>_+(d[S]||0),0);return b`<div class="app client">
    <header class="app-top">
      <button class="brand" onClick=${()=>Te("/")} aria-label="Retour au site"><${Ms} /></button>
      <label class="who"><span>Compte affiché</span>
        <select value=${o} onChange=${_=>m(_.target.value)}>
          ${r.length>0&&b`<optgroup label="Demandes du site">${r.map(_=>b`<option value=${_.id}>${_.first} ${_.last}</option>`)}</optgroup>`}
          <optgroup label="Trois parcours à essayer">${p.map(([_,S])=>b`<option value=${_}>${Pe(N(t.members,_))}, ${S}</option>`)}</optgroup>
          <optgroup label="Tous les membres">${t.members.filter(_=>!_.former&&!p.some(S=>S[0]===_.id)).sort((_,S)=>_.first.localeCompare(S.first)).map(_=>b`<option value=${_.id}>${Pe(_)}</option>`)}</optgroup>
        </select>
      </label>
      <${Pr} />
    </header>
    ${l&&b`<nav class="tabs" aria-label="Mon espace">${Fo.map(v)}</nav>`}
    ${l&&b`<nav class="dock" aria-label="Mon espace">
      ${Fo.filter(_=>ku.includes(_[0])).map(v)}
      <button aria-current=${ku.includes(h)?null:"page"} onClick=${()=>s(!0)}><${pe} name="more" /><span>Plus</span>${w?b`<i class="count">${w}</i>`:null}</button>
    </nav>`}
    <main>
      ${l?b`<${x} state=${t} member=${l} to=${f} key=${h+l.id} />`:c?b`<${wS} state=${t} request=${c} />`:b`<div class="page"><h1>Espace client</h1><${yt} title="Aucun compte à afficher">Ajoutez un membre depuis la gestion.<//></div>`}
    </main>
    <footer class="app-foot"><p>Projet de démonstration conçu par Venio. Entreprise et données fictives.</p><${Lr} /></footer>
    ${i&&b`<${Tt} title="Mon espace" onClose=${()=>s(!1)}><nav class="more-nav">${Fo.filter(_=>!ku.includes(_[0])).map(v)}</nav><//>`}
  </div>`}var I0,$0,yS,MS,Fo,ku,SS,R0,L0=Oe(()=>{gt();Dt();Fa();xt();ct();Lu();ep();yr();Do();S0();Nu();A0();C0();I0="venio-demo-09-coach-sportif-qui",$0=n=>{try{sessionStorage.setItem(I0,n)}catch{}},yS=()=>{try{return sessionStorage.getItem(I0)}catch{return null}},MS=[["m1","en plein cycle, depuis un an"],["m5","vient d’arriver"],["m2","fidèle depuis plus de deux ans"]],Fo=[["accueil","Accueil","home"],["reserver","Réserver","calendar"],["seance","Ma séance","program"],["progres","Progrès","chart"],["recuperation","Récupération","heart"],["abonnement","Abonnement","card"],["messages","Messages","message"],["profil","Profil","user"]],ku=["accueil","reserver","seance","progres"],SS={records:"progres",factures:"abonnement"},R0={accueil:p0,reserver:h0,seance:m0,progres:y0,recuperation:M0,abonnement:w0,messages:T0,profil:E0}});function N0({state:n,onClose:e}){var h;let[t,i]=z(""),[s,r]=z(0),a=D0(t.trim()),o=[],l=(d,m,f,x,p)=>o.length<40&&D0(p||m).includes(a)&&o.push({kind:d,label:m,detail:f,path:x});if(a){for(let d of n.members)l("Membre",Pe(d),d.former?"ancien membre":((h=pi(n,d.id))==null?void 0:h.plan.name)||"sans formule","/gestion/membres/"+d.id,`${Pe(d)} ${d.email} ${d.phone}`);for(let[,d]of Uo)for(let[m,f]of d)l("Écran",f,"","/gestion/"+m);for(let d of ei)l("Mouvement",d.name,d.family,"/gestion/mouvements/"+d.id);for(let d of n.requests)l("Demande",`${d.first} ${d.last}`,d.goal,"/gestion/demandes/"+d.id);for(let d of n.invoices)l("Facture",d.number,`${Pe(N(n.members,d.memberId))} · ${Ue(d.amount)} · ${Xe(d.issued)}`,"/gestion/paiements/"+d.id,`${d.number} ${Pe(N(n.members,d.memberId))}`)}let c=d=>{e(),Te(d.path)};return b`<${Tt} title="Recherche" onClose=${e}>
    <input class="input" type="search" autofocus placeholder="Un nom, un numéro de facture, un mouvement" aria-label="Recherche" value=${t} onInput=${d=>{i(d.target.value),r(0)}} onKeyDown=${d=>{d.key==="ArrowDown"&&(d.preventDefault(),r(Math.min(o.length-1,s+1))),d.key==="ArrowUp"&&(d.preventDefault(),r(Math.max(0,s-1))),d.key==="Enter"&&o[s]&&(d.preventDefault(),c(o[s]))}} />
    ${a?o.length?b`<ul class="found">${o.map((d,m)=>b`<li><button class=${m===s?"on":""} onClick=${()=>c(d)}><span>${d.kind}</span><b>${d.label}</b><small>${d.detail}</small><${pe} name="right" size=${14} /></button></li>`)}</ul>`:b`<p class="dim">Rien ne correspond à « ${t} ».</p>`:b`<p class="dim">Tapez quelques lettres. Flèches pour choisir, Entrée pour ouvrir.</p>`}
  <//>`}var D0,F0=Oe(()=>{gt();Dt();xt();ti();ct();lp();D0=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")});function O0(n,e,t){let i=N(n.sessions,t);if(!i)return{ok:!1,reason:"Choisissez une séance."};if(kt(i))return{ok:!1,reason:"La séance a déjà commencé."};let s=n.members.find(r=>r.email.toLowerCase()===e.email.toLowerCase());return s&&Ia(n,t).some(r=>r.memberId===s.id)?{ok:!1,reason:"Cette personne est déjà inscrite à la séance."}:s&&Pa(n,s.id,i)?{ok:!1,reason:"Cette personne a déjà une séance à cette heure."}:be(r=>{let a=N(r.requests,e.id),o=r.members.find(u=>u.email.toLowerCase()===a.email.toLowerCase());o||(o={id:Ce(r,"m"),first:a.first,last:a.last,email:a.email,phone:a.phone,since:ne(),goal:a.goal,coachId:i.coachId,note:a.message,planId:"essai",job:"",health:[],measures:[],goals:[]},r.members.push(o)),qs(r,o.id,i.date)||Da(r,o.id,"essai",ne());let l=yi(r,o.id,t);if(a.memberId=o.id,a.sessionId=t,!l.ok)return l;a.status="confirmed";let c=N(r.coaches,i.coachId);return l.wait?U0(r,o.id,`Bonjour ${a.first}, le cours est complet : vous êtes sur la liste d’attente pour la séance ${Bu(r,i)}.`,"Séance d’essai"):$r(r,o.id,"welcome",{seance:Bu(r,i),coach:c.first}),si(r,"request",`Essai confirmé : ${Pe(o)}`,o.id),l})}function k0(n,e){Vt("Demande refusée.",()=>be(t=>Object.assign(N(t.requests,n.id),{status:"declined",reply:e})))}function zu(n,e,t){let i=be(s=>{let{inv:r}=Da(s,n,e),a=N(s.plans,e);t&&(N(s.requests,t).status="converted");let o=N(s.members,n);return o.planId=e,delete o.former,r&&$r(s,n,"plan",{formule:a.name,facture:r.number,montant:Ue(r.amount)}),si(s,"plan",`${Pe(o)} : ${a.name} ouverte`,n),r});_e(i?`Formule ouverte, facture ${i.number} créée.`:"Formule ouverte.")}function B0(n,e,t){let i=N(n.sessions,t),s=Xs(n,e,i);if(!s.ok)return _e(s.reason,{error:!0});let r=be(a=>yi(a,e,t));_e(r.wait?"Cours complet : ajouté à la liste d’attente.":"Inscription enregistrée.")}function Oo(n){Vt("Inscription retirée, séance rendue.",()=>be(t=>il(t,n.id,{force:!0}).promoted)).length&&_e("La première personne en attente prend la place.")}function xa(n,e){be(t=>{let i=N(t.bookings,n);i.status=i.status===e?"booked":e})}function z0(n,e){let t=N(n.sessions,e.sessionId);if(on(n,t)===0)return _e("Le cours est complet : libérez d’abord une place.",{error:!0});let i=qs(n,e.memberId,t.date);if(!i)return _e("Plus de séance disponible sur sa formule.",{error:!0});be(s=>{Object.assign(N(s.bookings,e.id),{status:"booked",membershipId:i.ms.id}),U0(s,e.memberId,`Une place s’est libérée : votre ${Bu(s,t)} est confirmé.`)}),_e("Place attribuée.")}async function V0(n,e){let t=n.bookings.filter(s=>s.sessionId===e.id&&(s.status==="booked"||s.status==="wait"));return await gn({title:"Supprimer ce cours",text:t.length?`${t.length} personne${t.length>1?"s seront prévenues":" sera prévenue"} et leur séance rendue.`:"Personne n’est inscrit à ce cours."})?(Vt("Cours supprimé.",()=>be(s=>{for(let r of s.bookings.filter(a=>a.sessionId===e.id))(r.status==="booked"||r.status==="wait")&&$r(s,r.memberId,"cancel",{seance:Bu(s,e)});s.bookings=s.bookings.filter(r=>r.sessionId!==e.id),s.sessions=s.sessions.filter(r=>r.id!==e.id)})),!0):!1}function _a(n){Vt("Relance envoyée (simulation).",()=>be(e=>{let t=N(e.invoices,n.id);t.reminders.push(ne()),$r(e,t.memberId,"remind",{facture:t.number,montant:Ue(t.amount)}),si(e,"money",`Relance envoyée pour ${t.number}`,t.memberId)}))}function Vu(n,e,t){Vt(`Message envoyé à ${e.length} membre${e.length>1?"s":""} (simulation).`,()=>be(i=>{for(let s of e){let r=pi(i,s);$r(i,s,t,{reste:r&&Number.isFinite(r.left)?`${r.left} séance${r.left>1?"s":""}`:"quelques séances"})}si(i,"message",`Message « ${N(i.templates,t).name} » envoyé à ${e.length} membre${e.length>1?"s":""}`)}))}var U0,Bu,ya,Qi=Oe(()=>{Xt();xt();ct();Dt();U0=(n,e,t,i="Planning")=>n.messages.push({id:Ce(n,"x"),memberId:e,from:"studio",topic:i,text:t,at:en(),read:!1}),Bu=(n,e)=>`${N(n.types,e.typeId).name} du ${Pt(e.date)} à ${Ve(e.time)}`;ya=n=>be(e=>{let t=N(e.tasks,n);t.done=t.done?null:ne()})});function AS({state:n,session:e}){let t=an(n,e.id),i=e.date<=ne();return t.length?b`<ul class="rows people">${t.map(s=>{let r=N(n.members,s.memberId);return b`<li>
      <button class="person" onClick=${()=>Te("/gestion/membres/"+r.id)}><${Lt} who=${r} size="small" /><span>${Pe(r)}</span></button>
      ${i?b`<span class="presence" role="group" aria-label=${`Présence de ${Pe(r)}`}>
        <button aria-pressed=${s.status==="present"} onClick=${()=>xa(s.id,"present")}>Présent</button>
        <button aria-pressed=${s.status==="absent"} class="no" onClick=${()=>xa(s.id,"absent")}>Absent</button>
      </span>`:b`<${_t}>inscrit<//>`}
      ${s.status==="booked"&&b`<button class="icon-btn" aria-label=${`Retirer ${Pe(r)}`} onClick=${()=>Oo(s)}><${pe} name="close" size=${16} /></button>`}
    </li>`})}</ul>`:b`<p class="dim">Personne pour l’instant.</p>`}function Ma({state:n,id:e,onClose:t,onEdit:i}){let s=N(n.sessions,e),[r,a]=z("");if(!s)return null;let o=N(n.types,s.typeId),l=N(n.coaches,s.coachId),c=mn(n,e),u=an(n,e).length,h=new Set(Ia(n,e).map(x=>x.memberId)),d=n.members.filter(x=>!h.has(x.id)).sort((x,p)=>x.last.localeCompare(p.last)),m=kt(s),f=r&&!m&&Xs(n,r,s);return b`<${Tt} title=${`${o.name}, ${Ve(s.time)}`} onClose=${t} side>
    <p>${Qe(Pt(s.date))} · ${s.dur} min<br />${l.first} ${l.last} · ${N(n.rooms,s.roomId).name}</p>
    <div class="fill"><div class="fill-bar"><i style=${`width:${u/s.capacity*100}%`}></i></div><span>${u} / ${s.capacity} places${c.length?` · ${c.length} en attente`:""}</span></div>
    <h3>Inscrits</h3>
    <${AS} state=${n} session=${s} />
    ${c.length>0&&b`<h3>Liste d’attente</h3><ol class="rows people">${c.map((x,p)=>{let v=N(n.members,x.memberId);return b`<li><span class="rank">${p+1}</span><button class="person" onClick=${()=>Te("/gestion/membres/"+v.id)}>${Pe(v)}</button>
        <button class="btn ghost small" onClick=${()=>z0(n,x)}>Inscrire</button>
        <button class="icon-btn" aria-label=${`Retirer ${Pe(v)} de l’attente`} onClick=${()=>Oo(x)}><${pe} name="close" size=${16} /></button></li>`})}</ol>`}
    ${!m&&b`<div class="add-row">
      <${fe} label="Inscrire un membre" error=${f&&!f.ok?f.reason:null}><select value=${r} onChange=${x=>a(x.target.value)}>
        <option value="">Choisir…</option>${d.map(x=>b`<option value=${x.id}>${x.last} ${x.first}</option>`)}</select><//>
      <button class="btn" disabled=${!r||f&&!f.ok} onClick=${()=>{B0(n,r,e),a("")}}>${u>=s.capacity?"Mettre en attente":"Inscrire"}</button>
    </div>`}
    ${m?b`<p class="dim">Cours commencé ou passé : seule la présence se modifie.</p>`:b`<div class="actions">
      <button class="btn link danger-link" onClick=${async()=>await V0(n,s)&&t()}>Supprimer le cours</button>
      <button class="btn ghost" onClick=${()=>i(s)}>Modifier</button>
    </div>`}
  <//>`}function Sa({state:n,session:e,onClose:t}){let i=e.id?e:{typeId:n.types[0].id,coachId:n.coaches[0].id,roomId:n.types[0].roomId,date:e.date||ne(),time:e.time||"12:00",dur:n.types[0].dur,capacity:n.types[0].capacity},[s,r]=z({...i}),[a,o]=z(""),l=h=>d=>r({...s,[h]:d.target.value}),c=h=>{let d=N(n.types,h.target.value);r({...s,typeId:d.id,dur:d.dur,capacity:d.capacity,roomId:d.roomId})},u=h=>{h.preventDefault();let d={...s,dur:Number(s.dur),capacity:Number(s.capacity)},m=sl(n,d)||(kt(d)?"Ce créneau est déjà passé.":null);if(m)return o(m);if(d.id){let f=d.date!==e.date||d.time!==e.time;Vt("Cours modifié.",()=>be(x=>{if(Object.assign(N(x.sessions,d.id),d),f)for(let p of x.bookings.filter(v=>v.sessionId===d.id&&(v.status==="booked"||v.status==="wait")))x.messages.push({id:Ce(x,"x"),memberId:p.memberId,from:"studio",at:`${ne()} 09:00`,read:!1,text:`Votre cours est déplacé au ${Pt(d.date)} à ${Ve(d.time)}.`})}))}else be(f=>{f.sessions.push({...d,id:Ce(f,"s")})}),_e("Cours ajouté au planning.");t()};return b`<${Tt} title=${e.id?"Modifier le cours":"Nouveau cours"} onClose=${t}>
    <form class="stack" onSubmit=${u} noValidate>
      <div class="row2">
        <${fe} label="Type de cours"><select value=${s.typeId} onChange=${c}>${n.types.map(h=>b`<option value=${h.id}>${h.name}</option>`)}</select><//>
        <${fe} label="Coach"><select value=${s.coachId} onChange=${l("coachId")}>${n.coaches.map(h=>b`<option value=${h.id}>${h.first} ${h.last}</option>`)}</select><//>
      </div>
      <div class="row2">
        <${fe} label="Date"><input type="date" value=${s.date} onInput=${l("date")} /><//>
        <${fe} label="Heure"><input type="time" step="900" value=${s.time} onInput=${l("time")} /><//>
      </div>
      <div class="row3">
        <${fe} label="Salle"><select value=${s.roomId} onChange=${l("roomId")}>${n.rooms.map(h=>b`<option value=${h.id}>${h.name}</option>`)}</select><//>
        <${fe} label="Durée (min)"><input type="number" min="30" max="120" step="5" value=${s.dur} onInput=${l("dur")} /><//>
        <${fe} label="Capacité"><input type="number" min="1" max="12" value=${s.capacity} onInput=${l("capacity")} /><//>
      </div>
      ${a&&b`<p class="form-error" role="alert">${a}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${t}>Annuler</button><button class="btn" type="submit">${e.id?"Enregistrer":"Ajouter le cours"}</button></div>
    </form>
  <//>`}var Gu=Oe(()=>{gt();Dt();Xt();xt();ct();Qi()});function CS(n){let e=[];for(let t of n.requests.filter(i=>i.status==="new")){let i=N(n.sessions,t.sessionId);e.push({key:t.id,tone:"hot",icon:"inbox",title:`${t.first} ${t.last} demande une séance d’essai`,detail:i?`${N(n.types,i.typeId).name}, ${rn(i.date)} à ${Ve(i.time)}`:t.goal,action:"Répondre",run:()=>Te("/gestion/demandes/"+t.id)})}for(let t of n.requests.filter(i=>i.status==="confirmed")){let i=N(n.sessions,t.sessionId);i&&es(i)&&e.push({key:"conv"+t.id,tone:"warn",icon:"plans",title:`${t.first} a fait sa séance d’essai`,detail:"Proposez une formule tant que l’envie est là.",action:"Proposer",run:()=>Te("/gestion/demandes/"+t.id)})}for(let t of n.messages.filter(i=>!i.read&&i.from==="member")){let i=N(n.members,t.memberId);e.push({key:t.id,tone:"hot",icon:"message",title:`${Pe(i)} attend une réponse`,detail:t.text,action:"Lire",run:()=>Te(`/gestion/messages/${t.memberId}`)})}for(let t of n.invoices.filter(i=>qt(i)==="late")){let i=N(n.members,t.memberId),s=t.reminders.at(-1);e.push({key:t.id,tone:"bad",icon:"money",title:`${Pe(i)} : ${Ue(t.amount)} en retard`,detail:`${t.number}, échue depuis ${qn(al(t),"jour")}${s?`, relancée ${rn(s)}`:""}`,action:s===ne()?"Relancée":"Relancer",disabled:s===ne(),run:()=>_a(t)})}for(let t of n.sessions.filter(i=>i.date>=ne()&&i.date<=re(ne(),3)&&!kt(i))){let i=mn(n,t.id).length;i&&e.push({key:"w"+t.id,tone:"warn",icon:"clock",title:`${qn(i,"personne")} en attente`,detail:`${N(n.types,t.typeId).name} ${rn(t.date)} à ${Ve(t.time)}`,action:"Voir",session:t.id})}for(let t of n.equipment.filter(i=>i.status==="out"))e.push({key:t.id,tone:"warn",icon:"gear",title:`${t.name} hors service`,detail:t.note,action:"Voir",run:()=>Te("/gestion/materiel/"+t.id)});for(let{m:t,f:i}of ES(n))e.push({key:"c"+t.id,tone:"warn",icon:"plans",title:`${Pe(t)} : ${i.left?qn(i.left,"séance restante","séances restantes"):"carnet épuisé"}`,detail:i.plan.name,action:"Renouveler",run:()=>Te(`/gestion/membres/${t.id}`)});return e}function $S({state:n,date:e,onPick:t}){let i=Bt(n.sessions.filter(a=>a.date===e)),s=[...new Set(i.map(a=>a.time))].sort(),r=e===ne()?new Date().getHours()*60+new Date().getMinutes():-1;return b`<div class="floor" style=${`--n:${s.length}`}>
    <span></span>${s.map(a=>b`<b class="floor-time">${Ve(a)}</b>`)}
    ${n.rooms.map(a=>b`<b class="floor-room">${a.name}</b>${s.map(o=>{let l=i.find(d=>d.roomId===a.id&&d.time===o);if(!l)return b`<span class="floor-empty"></span>`;let c=an(n,l.id).length,u=mn(n,l.id).length,h=r>=It(l.time)&&r<It(l.time)+l.dur;return b`<button class=${(es(l)?"past":"")+(c>=l.capacity?" full":"")+(h?" live":"")} onClick=${()=>t(l.id)}
        aria-label=${`${N(n.types,l.typeId).name} à ${Ve(l.time)}, ${c} sur ${l.capacity}`}>
        <b>${N(n.types,l.typeId).name}</b><small>${N(n.coaches,l.coachId).first} · ${l.dur} min</small>
        <span class="pips" aria-hidden="true">${Array.from({length:l.capacity},(d,m)=>b`<i class=${m<c?"on":""}></i>`)}</span>
        <em>${h?"en cours · ":es(l)?"terminé · ":""}${c}/${l.capacity}${u?` +${u}`:""}</em></button>`})}`)}
  </div>`}function G0({state:n}){let[e,t]=z(null),[i,s]=z(null),[r,a]=z(!1),[o,l]=z(0),c=ne(),u=re(c,o),h=CS(n),d=Bt(n.sessions.filter(S=>S.date===u)),m=c.slice(0,7),f=dt(n.invoices.filter(S=>{var A;return(A=S.paidAt)==null?void 0:A.startsWith(m)}),S=>S.amount),x=dt(n.invoices.filter(S=>!S.paidAt),S=>S.amount),p=n.settings.monthlyGoal,v=n.tasks.filter(S=>!S.done||S.done===c).sort((S,A)=>S.due.localeCompare(A.due)),w=n.coaches.map(S=>({c:S,mine:d.filter(A=>A.coachId===S.id)})),$=d.find(S=>!es(S)),_=Bs(n).filter(S=>S.kind==="away");return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>${Qe(Pt(u))}</h1>
      <p class="dim">${d.length?`${qn(d.length,"cours","cours")}, ${qn(dt(d,S=>an(n,S.id).length),"inscrit")} sur ${dt(d,S=>S.capacity)} places`:"Studio fermé"} · ${qn(h.length,"chose")} à traiter</p></div>
      <div class="tools"><div class="pager">
        <button class="icon-btn" aria-label="Jour précédent" onClick=${()=>l(o-1)}><${pe} name="left" /></button>
        <button class="btn ghost small" onClick=${()=>l(0)}>Aujourd’hui</button>
        <button class="icon-btn" aria-label="Jour suivant" onClick=${()=>l(o+1)}><${pe} name="right" /></button></div>
        ${$&&o===0&&b`<button class="btn" onClick=${()=>Te("/gestion/direct/"+$.id)}><${pe} name="live" size=${17} />Ouvrir le cours de ${Ve($.time)}</button>`}
      </div></header>

    <section class="panel">
      ${d.length?b`<${$S} state=${n} date=${u} onPick=${t} />`:b`<${yt} title="Pas de cours ce jour-là">Le studio est fermé.<//>`}
    </section>

    <div class="today-grid">
      <section class="panel todo">
        <header class="panel-head"><h3>À faire</h3><span class="dim">${h.length}</span></header>
        ${h.length?b`<ul class="rows">${(r?h:h.slice(0,9)).map(S=>b`<li key=${S.key}>
          <span class=${"mark "+S.tone}><${pe} name=${S.icon} size=${17} /></span>
          <span class="grow"><b>${S.title}</b><small>${S.detail}</small></span>
          <button class="btn ghost small" disabled=${S.disabled} onClick=${S.session?()=>t(S.session):S.run}>${S.action}</button></li>`)}</ul>
          ${h.length>9&&b`<button class="btn link" onClick=${()=>a(!r)}>${r?"Réduire":`Voir les ${h.length-9} autres`}</button>`}`:b`<${yt} title="Tout est à jour">Aucune demande, aucun retard, aucune attente.<//>`}
      </section>

      <div class="stack">
        <section class="panel">
          <header class="panel-head"><h3>L’argent du mois</h3><button class="btn link" onClick=${()=>Te("/gestion/pilotage")}>Pilotage</button></header>
          <p class="big-money"><b>${Ue(f)}</b><span>encaissés sur ${Ue(p)} visés</span></p>
          <span class="meter tall" role="img" aria-label=${`${Math.round(f/p*100)} % de l’objectif`}><i style=${`width:${Math.min(100,f/p*100)}%`}></i></span>
          <ul class="rows plain">
            <li><span class="grow">Reste à encaisser</span><span class="num">${Ue(x)}</span></li>
            <li><span class="grow">dont en retard</span><span class="num">${Ue(dt(n.invoices.filter(S=>qt(S)==="late"),S=>S.amount))}</span></li>
          </ul>
        </section>
        <section class="panel">
          <header class="panel-head"><h3>Sur le plancher</h3><button class="btn link" onClick=${()=>Te("/gestion/equipe")}>Équipe</button></header>
          <ul class="rows">${w.map(({c:S,mine:A})=>b`<li><button onClick=${()=>Te("/gestion/equipe/"+S.id)}><${Lt} who=${S} size="small" />
            <span class="grow"><b>${S.first}</b><small>${A.length?A.map(g=>Ve(g.time)).join(" · "):"pas de cours ce jour"}</small></span>
            <span class="dim num">${A.length?qn(dt(A,g=>an(n,g.id).length),"personne"):""}</span></button></li>`)}</ul>
        </section>
        <section class="panel">
          <header class="panel-head"><h3>On ne les voit plus</h3><button class="btn link" onClick=${()=>Te("/gestion/pilotage")}>Relances</button></header>
          <ul class="rows">${_.slice(0,4).map(S=>b`<li><button onClick=${()=>Te("/gestion/membres/"+S.m.id)}><${Lt} who=${S.m} size="small" /><span class="grow"><b>${Pe(S.m)}</b><small>${S.detail}</small></span></button></li>`)}</ul>
          ${!_.length&&b`<p class="dim">Tout le monde est venu récemment.</p>`}
        </section>
      </div>

      <div class="stack">
        <section class="panel">
          <header class="panel-head"><h3>Tâches de l’équipe</h3><button class="btn link" onClick=${()=>Te("/gestion/equipe")}>Toutes</button></header>
          <ul class="tasks">${v.slice(0,7).map(S=>b`<li key=${S.id} class=${S.done?"done":""}><label>
            <input type="checkbox" checked=${!!S.done} onChange=${()=>ya(S.id)} />
            <span><b>${S.title}</b><small class=${!S.done&&S.due<c?"late":""}>${N(n.coaches,S.coachId).first} · ${S.done?"fait":rn(S.due)}</small></span></label></li>`)}</ul>
        </section>
        <section class="panel">
          <h3>Ce qui vient de se passer</h3>
          <ol class="feed">${_0(n,9).map(S=>b`<li><button onClick=${()=>Te(S.path||(S.memberId?"/gestion/membres/"+S.memberId:"/gestion"))}>
            <time>${S.at.slice(0,10)===c?S.at.slice(11):Je(S.at.slice(0,10))}</time><span>${S.text}</span></button></li>`)}</ol>
        </section>
      </div>
    </div>
    ${e&&!i&&b`<${Ma} state=${n} id=${e} onClose=${()=>t(null)} onEdit=${s} />`}
    ${i&&b`<${Sa} state=${n} session=${i} onClose=${()=>s(null)} />`}
  </div>`}var ES,H0=Oe(()=>{gt();Dt();xt();Mr();ct();Gu();Qi();ES=n=>n.members.filter(e=>!e.former).map(e=>({m:e,f:pi(n,e.id)})).filter(e=>e.f&&!e.f.unlimited&&!e.f.weekly&&e.f.plan.id!=="essai"&&e.f.left<=n.settings.lowCredits)});function RS(n){let e=[],t=[],i=0,s=()=>{let r=[];for(let a of t){let o=r.findIndex(l=>l<=It(a.time));o<0&&(o=r.length),r[o]=It(a.time)+a.dur,e.push({s:a,lane:o})}for(let a of e.slice(e.length-t.length))a.of=r.length;t=[]};for(let r of n)t.length&&It(r.time)>=i&&s(),t.push(r),i=Math.max(i,It(r.time)+r.dur);return s(),e}function W0({state:n}){let[e,t]=z(bt(ne())),[i,s]=z(ne()),[r,a]=z(""),[o,l]=z(null),[c,u]=z(null),[h,d]=z(null),m=jt(null),f=jt(null),x=Array.from({length:7},(g,y)=>re(e,y)),p=g=>Bt(n.sessions.filter(y=>y.date===g&&(!r||y.coachId===r))),v=g=>{let y=re(e,g*7);t(y),s(g===0?ne():re(i,g*7))},w=(g,y)=>{if(g.button>0)return;let I=g.currentTarget.getBoundingClientRect();f.current={s:y,x:g.clientX,y:g.clientY,grab:g.clientY-I.top,moved:!1},g.currentTarget.setPointerCapture(g.pointerId)},$=g=>{let y=f.current,I=[...m.current.querySelectorAll(".col")],M=I.findIndex(F=>g.clientX>=F.getBoundingClientRect().left&&g.clientX<F.getBoundingClientRect().right);if(M<0)return null;let P=I[M].getBoundingClientRect().top,E=Sr+(g.clientY-y.grab-P)/wa*60,T=Math.max(Sr,Math.min(cp-y.s.dur,Math.round(E/15)*15));return{date:x[M],time:$a(T)}},_=g=>{let y=f.current;if(!y||!y.moved&&Math.hypot(g.clientX-y.x,g.clientY-y.y)<6||kt(y.s))return;y.moved=!0;let I=$(g);I&&d({...y.s,...I,problem:sl(n,{...y.s,...I})})},S=g=>{let y=f.current;if(f.current=null,!y)return;if(!y.moved){d(null),g.type==="pointerup"&&l(y.s.id);return}let I=h;if(d(null),!(g.type!=="pointerup"||!I||I.date===y.s.date&&I.time===y.s.time)){if(I.problem)return _e(I.problem,{error:!0});if(kt(I))return _e("Ce créneau est déjà passé.",{error:!0});Vt(`Cours déplacé au ${Pt(I.date)} à ${Ve(I.time)}.`,()=>be(M=>{Object.assign(N(M.sessions,y.s.id),{date:I.date,time:I.time});for(let P of M.bookings.filter(E=>E.sessionId===y.s.id&&(E.status==="booked"||E.status==="wait")))M.messages.push({id:`x${M.seq+=1}`,memberId:P.memberId,from:"studio",at:`${ne()} 09:00`,read:!1,text:`Votre cours est déplacé au ${Pt(I.date)} à ${Ve(I.time)}.`})}))}},A=({s:g,lane:y,of:I},M="")=>{let P=N(n.types,g.typeId),E=N(n.coaches,g.coachId),T=an(n,g.id).length,F=mn(n,g.id).length;return b`<button class=${`block ${M}${T>=g.capacity?" full":""}${kt(g)?" past":""}`} data-id=${g.id}
      style=${`top:${(It(g.time)-Sr)/60*wa}px;height:${g.dur/60*wa-3}px;left:${y/I*100}%;width:${100/I}%`}
      aria-label=${`${P.name}, ${Pt(g.date)} à ${Ve(g.time)}, ${E.first}, ${T} sur ${g.capacity}`}
      onPointerDown=${k=>w(k,g)} onPointerMove=${_} onPointerUp=${S} onPointerCancel=${S}
      onKeyDown=${k=>(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),l(g.id))}>
      <b>${P.name}</b><span>${Ve(g.time)}${I>1?"":" · "+E.first}</span><em>${T}/${g.capacity}${F?` +${F}`:""}</em>
    </button>`};return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Planning</h1><p class="dim">Semaine du ${Je(e)} au ${Je(re(e,6))}</p></div>
      <div class="tools">
        <div class="pager">
          <button class="icon-btn" aria-label="Semaine précédente" onClick=${()=>v(-1)}><${pe} name="left" /></button>
          <button class="btn ghost small" onClick=${()=>{t(bt(ne())),s(ne())}}>Cette semaine</button>
          <button class="icon-btn" aria-label="Semaine suivante" onClick=${()=>v(1)}><${pe} name="right" /></button>
        </div>
        <select class="input auto" aria-label="Filtrer par coach" value=${r} onChange=${g=>a(g.target.value)}>
          <option value="">Tous les coachs</option>${n.coaches.map(g=>b`<option value=${g.id}>${g.first} ${g.last}</option>`)}
        </select>
        <button class="btn" onClick=${()=>u({date:i>=ne()?i:ne()})}><${pe} name="plus" size=${17} />Nouveau cours</button>
      </div>
    </header>

    <div class="grid-week" ref=${m}>
      <div class="hours" aria-hidden="true">${Array.from({length:(cp-Sr)/60},(g,y)=>b`<span style=${`top:${y*wa}px`}>${Sr/60+y} h</span>`)}</div>
      ${x.map(g=>b`<div class=${"day-col"+(g===ne()?" today":"")}>
        <h3>${Qe(hi(g))} <b>${Number(g.slice(8))}</b></h3>
        <div class="col" style=${`height:${(cp-Sr)/60*wa}px`} onDblClick=${y=>{if(y.target!==y.currentTarget)return;let I=Math.floor((Sr+y.offsetY/wa*60)/30)*30;u({date:g,time:$a(I)})}}>
          ${RS(p(g)).map(y=>A(y))}
          ${(h==null?void 0:h.date)===g&&A({s:h,lane:0,of:1},"ghost"+(h.problem?" refused":""))}
        </div>
      </div>`)}
    </div>
    <p class="dim hint">Glissez un cours pour le déplacer, touchez-le pour voir les inscrits.</p>

    <div class="day-list">
      <div class="strip" role="group" aria-label="Jour">${x.map(g=>b`<button aria-pressed=${g===i} onClick=${()=>s(g)}><small>${Qe(hi(g))}</small><b>${Number(g.slice(8))}</b></button>`)}</div>
      ${p(i).length?b`<ul class="rows">${p(i).map(g=>{let y=an(n,g.id).length,I=mn(n,g.id).length;return b`<li><button class="class-row" onClick=${()=>l(g.id)}>
          <b class="time">${Ve(g.time)}</b>
          <span class="grow"><b>${N(n.types,g.typeId).name}</b><small>${N(n.coaches,g.coachId).first} · ${N(n.rooms,g.roomId).name}</small></span>
          <em>${y}/${g.capacity}${I?` +${I}`:""}</em><${pe} name="right" size=${16} /></button></li>`})}</ul>`:b`<${yt} title="Aucun cours">Ajoutez un cours à cette journée.<//>`}
    </div>

    <div class="planning-extra">
      <section class="panel"><h3>À remplir sous sept jours</h3>
        <ul class="rows">${Bt(n.sessions.filter(g=>g.date>ne()&&g.date<=re(ne(),7))).map(g=>({s:g,share:an(n,g.id).length/g.capacity})).sort((g,y)=>g.share-y.share).slice(0,6).map(({s:g})=>b`<li><button onClick=${()=>l(g.id)}>
          <span class="grow"><b>${N(n.types,g.typeId).name}</b><small>${Qe(Pt(g.date))} à ${Ve(g.time)} · ${N(n.coaches,g.coachId).first}</small></span><span class="num">${an(n,g.id).length}/${g.capacity}</span></button></li>`)}</ul></section>
      <section class="panel"><h3>Listes d’attente</h3>
        ${(()=>{let g=Bt(n.sessions.filter(y=>!kt(y)&&mn(n,y.id).length));return g.length?b`<ul class="rows">${g.slice(0,6).map(y=>b`<li><button onClick=${()=>l(y.id)}>
          <span class="grow"><b>${N(n.types,y.typeId).name}, ${Qe(Pt(y.date))} à ${Ve(y.time)}</b><small>${mn(n,y.id).map(I=>Pe(N(n.members,I.memberId))).join(", ")}</small></span><span class="num">+${mn(n,y.id).length}</span></button></li>`)}</ul>`:b`<p class="dim">Aucune attente.</p>`})()}</section>
      <section class="panel"><h3>La semaine affichée</h3>
        ${n.coaches.map(g=>{let y=n.sessions.filter(P=>P.coachId===g.id&&P.date>=e&&P.date<=re(e,6)),I=dt(y,P=>P.capacity),M=dt(y,P=>an(n,P.id).length);return b`<div class="week-coach"><span><b>${g.first}</b> ${y.length} cours</span><${Co} value=${M} max=${I||1} label=${`${g.first} : ${M} places prises sur ${I}`} /><em>${M}/${I}</em></div>`})}</section>
    </div>
    ${o&&!c&&b`<${Ma} state=${n} id=${o} onClose=${()=>l(null)} onEdit=${u} />`}
    ${c&&b`<${Sa} state=${n} session=${c} onClose=${()=>u(null)} />`}
  </div>`}var wa,Sr,cp,q0=Oe(()=>{gt();Dt();ps();Xt();xt();ct();Gu();wa=52,Sr=It(ed),cp=It(td)});function PS(){let[n,e]=z({work:40,rest:20,rounds:8}),[t,i]=z(!1),[s,r]=z(0),a=jt(0);mt(()=>{if(!t)return;a.current=Date.now()-s*1e3;let f=setInterval(()=>r(Math.floor((Date.now()-a.current)/1e3)),200);return()=>clearInterval(f)},[t]);let o=n.work+n.rest,l=o*n.rounds,c=s>=l;mt(()=>{c&&t&&(i(!1),_e("Série d’intervalles terminée."))},[c]);let u=s%o,h=u<n.work,d=c?0:h?n.work-u:o-u,m=f=>x=>{e({...n,[f]:Math.max(1,Math.min(600,Number(x.target.value)||1))}),r(0),i(!1)};return b`<section class=${"panel chrono"+(t&&h?" working":"")}>
    <h3>Chrono d’intervalles</h3>
    <p class="chrono-num" role="timer">${String(Math.floor(d/60))}:${String(d%60).padStart(2,"0")}</p>
    <p class="chrono-state">${c?"Terminé":`${h?"Effort":"Repos"} · tour ${Math.min(n.rounds,Math.floor(s/o)+1)} sur ${n.rounds}`}</p>
    <div class="chrono-set">${[["work","Effort (s)"],["rest","Repos (s)"],["rounds","Tours"]].map(([f,x])=>b`<label><span>${x}</span><input class="input" type="number" min="1" value=${n[f]} onChange=${m(f)} /></label>`)}</div>
    <div class="actions start"><button class="btn" onClick=${()=>{c&&r(0),i(!t)}}><${pe} name=${t?"pause":"play"} size=${16} />${t?"Pause":"Lancer"}</button>
      <button class="btn ghost" onClick=${()=>{i(!1),r(0)}}>Remettre à zéro</button></div>
  </section>`}function LS({state:n,booking:e,session:t}){let i=N(n.members,e.memberId),[s,r]=z(null),a=n.programs.find(f=>f.memberId===i.id),o=a?a.days.flatMap(f=>f.items):[],c={force:["deadlift","squat","front","bench","thrust"],puissance:["boxjump","kbswing","squat"],course:["sprint","tempo","calf"],mobilite:["plank","pallof","facepull"]}[t.typeId].map(f=>o.find(x=>x.exId===f)).find(Boolean),u=c&&Mi(a,c,Si(a)),h=(i.health||[]).filter(f=>f.active),d=n.checkins.filter(f=>f.memberId===i.id).sort((f,x)=>x.date.localeCompare(f.date))[0],m=f=>{f.preventDefault(),s.trim()&&(be(x=>{let p=N(x.members,i.id);p.notes=[...p.notes||[],{id:Ce(x,"z"),at:en(),by:t.coachId,text:s.trim()}]}),_e(`Note ajoutée à la fiche de ${i.first}.`)),r(null)};return b`<li class=${"athlete-row "+e.status}>
    <button class="who-cell" onClick=${()=>Te("/gestion/membres/"+i.id)}><${Lt} who=${i} /><span><b>${Pe(i)}</b><small>${i.goal}</small></span></button>
    <div class="athlete-load">${c?b`<b>${Ut(St(c.exId))}</b><span>${c.sets} × ${c.reps}${u?` à ${Ye(u,1)} kg`:""}</span>`:b`<b>Sans programme</b><span>Charge à la sensation</span>`}</div>
    <div class="athlete-care">
      ${h.map(f=>b`<p class="warn"><${pe} name="alert" size=${14} /><span><b>${f.zone}.</b> ${f.precaution}</span></p>`)}
      ${d&&d.date>=DS(3)&&(d.sore>=4||d.sleep<=2)&&b`<p class="warn"><${pe} name="heart" size=${14} /><span>Fatigue signalée le ${Je(d.date).replace(/\.$/,"")}.</span></p>`}
      ${!h.length&&b`<p class="dim">${i.note||"Rien de particulier."}</p>`}
    </div>
    <span class="presence" role="group" aria-label=${`Présence de ${Pe(i)}`}>
      <button aria-pressed=${e.status==="present"} onClick=${()=>xa(e.id,"present")}>Présent</button>
      <button class="no" aria-pressed=${e.status==="absent"} onClick=${()=>xa(e.id,"absent")}>Absent</button>
    </span>
    <button class="btn ghost small" onClick=${()=>r(s===null?"":null)}>Noter</button>
    ${s!==null&&b`<form class="athlete-note" onSubmit=${m}><input class="input" autofocus maxlength="200" placeholder="Ressenti, charge, correction…" aria-label=${`Note sur ${Pe(i)}`} value=${s} onInput=${f=>r(f.target.value)} /><button class="btn small" type="submit">Ajouter</button></form>`}
  </li>`}function X0({state:n,id:e}){let t=ne(),i=Bt(n.sessions.filter(x=>x.date===t)),s=i.find(x=>!es(x))||i.at(-1)||Bt(n.sessions.filter(x=>x.date>t))[0],r=N(n.sessions,e)||s,[a,o]=z(0);if(!r)return b`<div class="page"><h1>Séance en direct</h1><${yt} title="Aucun cours à venir">Ajoutez un cours au planning.<//></div>`;let l=N(n.types,r.typeId),c=N(n.coaches,r.coachId),u=IS[r.typeId],h=u[Math.min(a,u.length-1)],d=an(n,r.id),m=r.date<=t,f=Bt(n.sessions.filter(x=>x.date===r.date));return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Séance en direct</h1><p class="dim">${l.name} · ${Qe(Wn(r.date))} à ${Ve(r.time)} · ${c.first} · ${N(n.rooms,r.roomId).name}</p></div>
      <div class="seg" role="group" aria-label="Cours du jour">${f.map(x=>b`<button aria-selected=${x.id===r.id} onClick=${()=>{o(0),Te("/gestion/direct/"+x.id)}}>${Ve(x.time)}</button>`)}</div></header>
    <div class="live-grid">
      <div class="live-demo">
        <${vi} move=${h[2]} tempo=${.55} />
        <ol class="live-plan">${u.map((x,p)=>b`<li><button aria-current=${p===a?"step":null} onClick=${()=>o(p)}><span>${x[1]} min</span><b>${x[0]}</b><small>${x[3]}</small></button></li>`)}</ol>
      </div>
      <section class="panel roster">
        <header class="panel-head"><h3>Sur le tapis</h3><span class="dim">${d.filter(x=>x.status==="present").length} présent${d.filter(x=>x.status==="present").length>1?"s":""} sur ${d.length} inscrits</span></header>
        ${!m&&b`<p class="dim">Le cours n’a pas encore eu lieu : vous pouvez préparer les charges et les notes.</p>`}
        ${d.length?b`<ul>${d.map(x=>b`<${LS} state=${n} booking=${x} session=${r} key=${x.id} />`)}</ul>`:b`<${yt} title="Personne d’inscrit">Les inscriptions apparaissent ici.<//>`}
      </section>
      <${PS} />
    </div>
  </div>`}var IS,DS,Y0=Oe(()=>{gt();Dt();Ki();Xt();xt();ti();ct();yr();Qi();IS={force:[["Échauffement",12,"squat","Mobilité de hanches et d’épaules, puis barre à vide."],["Mouvement lourd",24,"lift","Quatre séries montantes, une correction par personne et par série."],["Complément",18,"row","Tirage et gainage en binôme."],["Retour au calme",6,"plank","Respiration et notes de charges."]],puissance:[["Échauffement",10,"run","Corde, montées de genoux, sauts de faible amplitude."],["Sauts",14,"jump","Peu de répétitions, qualité de réception."],["Lancers et sprints",16,"swing","Effort court, récupération complète."],["Retour au calme",5,"squat","Mobilité de cheville."]],course:[["Footing",12,"run","En aisance, on parle."],["Éducatifs",8,"lunge","Foulées bondissantes et talons-fesses."],["Bloc principal",22,"run","Fractionné à l’allure de chacun."],["Retour au calme",8,"calf","Marche puis mollets."]],mobilite:[["Respiration",5,"plank","Allongé puis à quatre pattes."],["Hanches",14,"squat","Accroupi tenu et fentes longues."],["Épaules",14,"press","Amplitude sans douleur."],["Chaîne arrière",12,"thrust","Ponts lents."]]};DS=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10)});function NS({state:n,request:e}){let t=N(n.sessions,e.sessionId),i=Bt(n.sessions.filter(v=>!kt(v)&&v.date<=re(ne(),21))),[s,r]=z(t&&!kt(t)?t.id:""),[a,o]=z(()=>{var v;return(v=n.plans.find(w=>w.price>0&&!w.hidden))==null?void 0:v.id}),[l,c]=z(!1),[u,h]=z("Le créneau n’est plus disponible. Proposons un autre horaire : répondez à ce message."),d=N(n.sessions,s),m=e.memberId&&N(n.members,e.memberId),f=d&&N(n.coaches,d.coachId),x=()=>{let v=O0(n,e,s);if(!v.ok)return _e(v.reason,{error:!0});Te("/gestion/demandes/"+e.id),_e(v.wait?"Cours complet : inscription sur liste d’attente.":`Essai confirmé. ${e.first} le voit dans son espace.`)},p=async()=>{await gn({title:"Supprimer la demande",text:`La demande de ${e.first} ${e.last} disparaît de la liste.`})&&(Vt("Demande supprimée.",()=>be(v=>{v.requests=v.requests.filter(w=>w.id!==e.id)})),Te("/gestion/demandes"))};return b`<section class="panel detail">
    <button class="btn link back" onClick=${()=>Te("/gestion/demandes")}><${pe} name="left" size=${16} />Toutes les demandes</button>
    <header class="panel-head"><h2>${e.first} ${e.last}</h2><${_t} tone=${Hu[e.status][0]}>${Hu[e.status][1]}<//></header>
    <p class="dim">Reçue ${Z0(e)} depuis le site</p>
    <dl class="facts">
      <div><dt>E-mail</dt><dd>${e.email}</dd></div>
      <div><dt>Téléphone</dt><dd>${e.phone}</dd></div>
      <div><dt>Objectif</dt><dd>${e.goal}</dd></div>
      <div><dt>Créneau demandé</dt><dd>${t?`${N(n.types,t.typeId).name}, ${Pt(t.date)} à ${Ve(t.time)}`:"non précisé"}</dd></div>
    </dl>
    ${e.message&&b`<blockquote>${e.message}</blockquote>`}

    ${e.status==="new"&&b`<div class="stack">
      <${fe} label="Séance d’essai à confirmer" hint=${d?`${f.first} ${f.last} · ${on(n,d)||"aucune"} place${on(n,d)>1?"s":""} libre${on(n,d)>1?"s":""}${on(n,d)?"":" : liste d’attente"}`:null}>
        <select value=${s} onChange=${v=>r(v.target.value)}><option value="">Choisir</option>
          ${i.map(v=>b`<option value=${v.id}>${Qe(Wn(v.date))}, ${Ve(v.time)} · ${N(n.types,v.typeId).name} (${on(n,v)||"complet"})</option>`)}</select><//>
      <div class="actions">
        <button class="btn ghost" onClick=${()=>c(!0)}>Refuser</button>
        <button class="btn" disabled=${!s} onClick=${x}>Confirmer la séance d’essai</button>
      </div>
    </div>`}

    ${e.status==="confirmed"&&b`<div class="stack">
      <p>Séance d’essai inscrite au planning. Après le cours, ouvrez la formule choisie : la facture est créée aussitôt.</p>
      <${fe} label="Formule à proposer"><select value=${a} onChange=${v=>o(v.target.value)}>
        ${n.plans.filter(v=>v.price>0&&!v.hidden).map(v=>b`<option value=${v.id}>${v.name} · ${(v.price/100).toLocaleString("fr-FR")} €${v.kind==="abo"?" / mois":""}</option>`)}</select><//>
      <div class="actions">
        <button class="btn ghost" onClick=${()=>Te("/gestion/programmes/"+m.id)}>Préparer le programme</button>
        <button class="btn" onClick=${()=>zu(m.id,a,e.id)}>Ouvrir la formule et facturer</button>
      </div>
    </div>`}

    ${e.reply&&b`<p>Réponse envoyée : « ${e.reply} »</p>`}
    <div class="actions start">
      ${m&&b`<button class="btn ghost small" onClick=${()=>Te("/gestion/membres/"+m.id)}>Fiche membre</button>`}
      <button class="btn ghost small" onClick=${()=>Te("/client/accueil/"+e.id)}>Voir son espace</button>
      <button class="btn link danger-link" onClick=${p}>Supprimer</button>
    </div>
    ${l&&b`<${Tt} title="Refuser la demande" onClose=${()=>c(!1)}>
      <${fe} label="Message à la personne"><textarea rows="4" value=${u} onInput=${v=>h(v.target.value)}></textarea><//>
      <div class="actions"><button class="btn ghost" onClick=${()=>c(!1)}>Annuler</button><button class="btn danger" disabled=${!u.trim()} onClick=${()=>{k0(e,u.trim()),c(!1)}}>Refuser la demande</button></div>
    <//>`}
  </section>`}function FS({state:n}){let e=re(ne(),-365),t=n.requests.filter(s=>s.at.slice(0,10)>=e),i=[["Demandes reçues",t.length],["Essais confirmés",t.filter(s=>s.status==="confirmed"||s.status==="converted").length],["Devenus membres",t.filter(s=>s.status==="converted").length]];return b`<dl class="funnel">${i.map(([s,r])=>b`<div style=${`--w:${t.length?Math.round(r/t.length*100):0}%`}><dt>${s}</dt><dd>${r}<small>${t.length?Math.round(r/t.length*100):0} %</small></dd></div>`)}</dl>`}function J0({state:n,id:e}){let[t,i]=z("open"),[s,r]=z(""),a=j0.find(c=>c[0]===t)[2],o=n.requests.filter(c=>a(c)&&`${c.first} ${c.last} ${c.email} ${c.goal}`.toLowerCase().includes(s.trim().toLowerCase())).sort((c,u)=>u.at.localeCompare(c.at)),l=N(n.requests,e)||(window.innerWidth>1e3?o[0]:null);return b`<div class=${"page"+(e?" has-detail":"")}>
    <header class="page-head"><h1>Demandes</h1><p class="dim">Les séances d’essai réservées sur le site.</p></header>
    <${FS} state=${n} />
    <div class="split">
      <div class="split-list">
        <input class="input" type="search" placeholder="Chercher un nom, un objectif" aria-label="Chercher une demande" value=${s} onInput=${c=>r(c.target.value)} />
        <div class="chips" role="group" aria-label="Filtre">${j0.map(([c,u,h])=>b`<button aria-pressed=${t===c} onClick=${()=>i(c)}>${u} <small>${n.requests.filter(h).length}</small></button>`)}</div>
        ${o.length?b`<ul class="rows">${o.map(c=>b`<li><button class=${"pick"+((l==null?void 0:l.id)===c.id?" on":"")} onClick=${()=>Te("/gestion/demandes/"+c.id)}>
          <span class="grow"><b>${c.first} ${c.last}</b><small>${c.goal} · ${Z0(c)}</small></span><${_t} tone=${Hu[c.status][0]}>${Hu[c.status][1]}<//></button></li>`)}</ul>`:b`<${yt} title="Aucune demande ici">${t==="open"?"Tout est traité. Les nouvelles demandes du site arrivent dans cette liste.":"Changez de filtre ou de recherche."}<//>`}
      </div>
      ${l?b`<${NS} state=${n} request=${l} key=${l.id} />`:b`<div class="panel detail empty-detail"><p class="dim">Choisissez une demande.</p></div>`}
    </div>
  </div>`}var Hu,j0,Z0,K0=Oe(()=>{gt();Dt();Xt();xt();ct();Qi();Hu={new:["hot","Nouvelle"],confirmed:["ok","Essai confirmé"],converted:["mute","Devenu membre"],declined:["bad","Refusée"]},j0=[["open","À traiter",n=>n.status==="new"],["confirmed","Essais confirmés",n=>n.status==="confirmed"],["done","Terminées",n=>n.status==="converted"||n.status==="declined"],["all","Toutes",()=>!0]],Z0=n=>`${rn(n.at.slice(0,10))} à ${Ve(n.at.slice(11))}`});function US(n){let e=new Map;for(let t of n.messages){let i=t.memberId+"|"+(t.topic||"Studio");e.has(i)||e.set(i,{key:i,memberId:t.memberId,topic:t.topic||"Studio",list:[]}),e.get(i).list.push(t)}return[...e.values()].map(t=>(t.list.sort((i,s)=>i.at.localeCompare(s.at)),t.last=t.list.at(-1),t.unread=t.list.filter(i=>!i.read&&i.from==="member").length,t.waiting=t.last.from==="member",t)).filter(t=>N(n.members,t.memberId)).sort((t,i)=>i.last.at.localeCompare(t.last.at))}function OS({state:n,onClose:e}){let[t,i]=z({memberId:"",template:"",topic:"",text:""}),[s,r]=z(""),a=l=>{if(!l)return i({...t,template:""});let c=N(n.members,t.memberId),u=ad(n,l,{prenom:(c==null?void 0:c.first)||"…",reste:"quelques séances"});i({...t,template:l,topic:u.topic,text:u.text})};return b`<${Tt} title="Nouveau message" onClose=${()=>e()}>
    <form class="stack" onSubmit=${l=>{if(l.preventDefault(),!t.memberId||!t.topic.trim()||!t.text.trim())return r("Choisissez un membre, un sujet et écrivez le message.");if(/\{\w+\}/.test(t.text))return r("Complétez les champs entre accolades avant d’envoyer.");be(c=>{c.messages.push({id:Ce(c,"x"),memberId:t.memberId,topic:t.topic.trim(),from:"studio",text:t.text.trim(),at:en(),read:!1})}),_e("Message envoyé (simulation)."),Te("/gestion/messages/"+t.memberId),e(t.memberId+"|"+t.topic.trim())}} noValidate>
      <${fe} label="Membre"><select value=${t.memberId} onChange=${l=>i({...t,memberId:l.target.value})}><option value="">Choisir…</option>${n.members.filter(l=>!l.former).sort((l,c)=>l.last.localeCompare(c.last)).map(l=>b`<option value=${l.id}>${l.last} ${l.first}</option>`)}</select><//>
      <${fe} label="Modèle"><select value=${t.template} onChange=${l=>a(l.target.value)}><option value="">Sans modèle</option>${n.templates.map(l=>b`<option value=${l.id}>${l.name}</option>`)}</select><//>
      <${fe} label="Sujet"><input value=${t.topic} maxlength="60" onInput=${l=>i({...t,topic:l.target.value})} /><//>
      <${fe} label="Message"><textarea rows="5" maxlength="600" value=${t.text} onInput=${l=>i({...t,text:l.target.value})}></textarea><//>
      ${s&&b`<p class="form-error" role="alert">${s}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${()=>e()}>Annuler</button><button class="btn" type="submit">Envoyer</button></div>
    </form>
  <//>`}function Q0({state:n,id:e}){var x;let t=US(n),[i,s]=z("all"),[r,a]=z(""),[o,l]=z(null),[c,u]=z(!1),h=t.filter(p=>(i==="all"||(i==="wait"?p.waiting:p.memberId&&N(n.members,p.memberId).coachId===i))&&`${Pe(N(n.members,p.memberId))} ${p.topic} ${p.list.map(v=>v.text).join(" ")}`.toLowerCase().includes(r.trim().toLowerCase())),d=t.find(p=>p.key===o)||(e?t.find(p=>p.memberId===e&&p.unread)||t.find(p=>p.memberId===e):null)||h.find(p=>p.unread)||h[0],m=d&&N(n.members,d.memberId),f=m&&n.bookings.filter(p=>p.memberId===m.id&&p.status==="booked").map(p=>N(n.sessions,p.sessionId)).filter(p=>p&&p.date>=d.last.at.slice(0,10)).sort((p,v)=>p.date.localeCompare(v.date))[0];return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Messages</h1><p class="dim">${t.filter(p=>p.waiting).length} fils attendent une réponse du studio.</p></div>
      <div class="tools"><button class="btn" onClick=${()=>u(!0)}><${pe} name="plus" size=${17} />Nouveau message</button></div></header>
    <div class="inbox">
      <div class="stack">
        <input class="input" type="search" placeholder="Chercher un nom, un sujet, un mot" aria-label="Chercher dans les messages" value=${r} onInput=${p=>a(p.target.value)} />
        <div class="chips small" role="group" aria-label="Filtre">
          <button aria-pressed=${i==="all"} onClick=${()=>s("all")}>Tous</button>
          <button aria-pressed=${i==="wait"} onClick=${()=>s("wait")}>À répondre</button>
          ${n.coaches.map(p=>b`<button aria-pressed=${i===p.id} onClick=${()=>s(p.id)}>Suivis de ${p.first}</button>`)}
        </div>
        <ul class="thread-list scroll">${h.map(p=>b`<li key=${p.key}><button aria-pressed=${(d==null?void 0:d.key)===p.key} onClick=${()=>l(p.key)}>
          <b>${Pe(N(n.members,p.memberId))}${p.unread?b` <i class="count">${p.unread}</i>`:""}</b>
          <time>${Je(p.last.at.slice(0,10))}</time>
          <small>${p.topic} · ${p.last.text}</small></button></li>`)}</ul>
        ${!h.length&&b`<p class="dim">Aucun fil avec ce filtre.</p>`}
      </div>
      <section class="panel">
        ${d?b`<header class="panel-head"><h3>${d.topic}</h3>${d.waiting?b`<${_t} tone="warn">à répondre<//>`:b`<${_t}>répondu<//>`}</header>
          <${ba} state=${n} memberId=${d.memberId} topic=${d.topic} side="studio" key=${d.key} />`:b`<${yt} title="Aucun message">Les échanges avec les membres arrivent ici.<//>`}
      </section>
      ${m&&b`<aside class="panel context">
        <div class="person-line top"><${Lt} who=${m} size="large" /><p><b>${Pe(m)}</b><small>${m.goal}</small></p></div>
        <dl class="facts2 one">
          <div><dt>Formule</dt><dd>${((x=pi(n,m.id))==null?void 0:x.plan.name)||"aucune"}</dd></div>
          <div><dt>Coach référent</dt><dd>${N(n.coaches,m.coachId).first}</dd></div>
          <div><dt>Prochaine séance</dt><dd>${f?`${Je(f.date)}, ${N(n.types,f.typeId).name}`:"aucune"}</dd></div>
          ${(m.health||[]).map(p=>b`<div><dt>${p.zone}</dt><dd>${p.precaution}</dd></div>`)}
        </dl>
        <button class="btn ghost" onClick=${()=>Te("/gestion/membres/"+m.id)}>Ouvrir la fiche</button>
      </aside>`}
    </div>
    ${c&&b`<${OS} state=${n} onClose=${p=>{u(!1),p&&l(p)}} />`}
  </div>`}var ev=Oe(()=>{gt();Dt();Ou();Xt();xt();ct()});function up({state:n,member:e,onClose:t}){let[i,s]=z(e||{first:"",last:"",email:"",phone:"",goal:Ao[0],coachId:n.coaches[0].id,note:""}),[r,a]=z({}),o=c=>u=>s({...i,[c]:u.target.value});return b`<${Tt} title=${e?"Modifier la fiche":"Nouveau membre"} onClose=${t}>
    <form class="stack" onSubmit=${c=>{c.preventDefault();let u={};if(i.first.trim()||(u.first="Prénom obligatoire."),i.last.trim()||(u.last="Nom obligatoire."),/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.email.trim())?n.members.some(m=>m.id!==i.id&&m.email.toLowerCase()===i.email.trim().toLowerCase())&&(u.email="Cette adresse est déjà utilisée."):u.email="Adresse incomplète.",i.phone.replace(/\D/g,"").length<10&&(u.phone="Numéro à dix chiffres."),a(u),Object.keys(u).length)return;let h={...i,first:i.first.trim(),last:i.last.trim(),email:i.email.trim(),phone:i.phone.trim()},d=be(m=>{if(h.id)return Object.assign(N(m.members,h.id),h),h.id;let f={...h,id:Ce(m,"m"),since:ne(),planId:"essai",job:"",health:[],measures:[],goals:[]};return m.members.push(f),f.id});_e(e?"Fiche enregistrée.":`${h.first} ajouté au studio.`),t(),e||Te("/gestion/membres/"+d)}} noValidate>
      <div class="row2"><${fe} label="Prénom" error=${r.first}><input value=${i.first} onInput=${o("first")} maxlength="40" /><//><${fe} label="Nom" error=${r.last}><input value=${i.last} onInput=${o("last")} maxlength="40" /><//></div>
      <div class="row2"><${fe} label="E-mail" error=${r.email}><input type="email" value=${i.email} onInput=${o("email")} maxlength="80" /><//><${fe} label="Téléphone" error=${r.phone}><input type="tel" value=${i.phone} onInput=${o("phone")} maxlength="20" /><//></div>
      <${fe} label="Objectif"><input value=${i.goal} onInput=${o("goal")} maxlength="120" list="goals" /><datalist id="goals">${Ao.map(c=>b`<option value=${c}></option>`)}</datalist><//>
      <${fe} label="Coach référent"><select value=${i.coachId} onChange=${o("coachId")}>${n.coaches.map(c=>b`<option value=${c.id}>${c.first} ${c.last}</option>`)}</select><//>
      <${fe} label="Notes (blessures, contraintes)"><textarea rows="3" value=${i.note} onInput=${o("note")} maxlength="400"></textarea><//>
      <div class="actions"><button type="button" class="btn ghost" onClick=${t}>Annuler</button><button class="btn" type="submit">${e?"Enregistrer":"Créer la fiche"}</button></div>
    </form>
  <//>`}function kS(n){let e=ne();return n.members.map(t=>{let i=t.former?null:pi(n,t.id),s=n.invoices.filter(o=>o.memberId===t.id&&qt(o)!=="paid"),r=Bt(n.bookings.filter(o=>o.memberId===t.id&&o.status==="booked").map(o=>N(n.sessions,o.sessionId)).filter(o=>o&&!kt(o)))[0],a=Tn(n,t.id);return{m:t,f:i,owed:s,late:s.some(o=>qt(o)==="late"),low:i&&!i.unlimited&&!i.weekly&&i.left<=n.settings.lowCredits&&i.plan.id!=="essai",next:r,last:xr(a),month:Jn(a,re(e,-28),e)}})}function nv({state:n}){let[e,t]=z(""),[i,s]=z("all"),[r,a]=z(""),[o,l]=z(["name",1]),[c,u]=z(new Set),[h,d]=z("absent"),[m,f]=z(!1),[x,p]=z(25),v=kS(n),w=new Set(Bs(n).map(T=>T.m.id)),$=T=>T.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),_=$(e.trim()),S=tv.find(T=>T[0]===i)[2],A={name:T=>T.m.last,coach:T=>{var F;return((F=N(n.coaches,T.m.coachId))==null?void 0:F.first)||""},formula:T=>{var F;return((F=T.f)==null?void 0:F.plan.name)||"zz"},month:T=>T.month,last:T=>T.last||"",since:T=>T.m.since}[o[0]],g=v.filter(T=>S(T,w)&&(!r||T.m.coachId===r)&&$(`${Pe(T.m)} ${T.m.email} ${T.m.phone} ${T.m.goal}`).includes(_)).sort((T,F)=>{let k=A(T),B=A(F);return(typeof k=="number"?k-B:String(k).localeCompare(String(B)))*o[1]||T.m.last.localeCompare(F.m.last)}),y=g.filter(T=>c.has(T.m.id)),I=T=>u(F=>{let k=new Set(F);return k.has(T)?k.delete(T):k.add(T),k}),M=g.length>0&&y.length===g.length,P=()=>Ui("membres-kadran.csv",["Nom","Prénom","E-mail","Téléphone","Formule","Coach","Arrivée","Dernière venue","Séances sur 4 semaines"],(y.length?y:g).map(T=>{var F,k;return[T.m.last,T.m.first,T.m.email,T.m.phone,((F=T.f)==null?void 0:F.plan.name)||"",((k=N(n.coaches,T.m.coachId))==null?void 0:k.first)||"",Xe(T.m.since),T.last?Xe(T.last):"",T.month]})),E=([T,F])=>b`<th scope="col" aria-sort=${o[0]===T?o[1]>0?"ascending":"descending":"none"}><button onClick=${()=>l([T,o[0]===T?-o[1]:["month","last","since"].includes(T)?-1:1])}>${F}${o[0]===T?o[1]>0?" ↑":" ↓":""}</button></th>`;return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Membres</h1><p class="dim">${n.members.filter(T=>!T.former).length} actifs, ${n.members.filter(T=>T.former).length} anciens</p></div>
      <div class="tools"><button class="btn ghost" onClick=${P}><${pe} name="download" size=${17} />Exporter en CSV</button><button class="btn" onClick=${()=>f(!0)}><${pe} name="plus" size=${17} />Nouveau membre</button></div></header>
    <div class="filters">
      <input class="input" type="search" placeholder="Nom, téléphone, objectif" aria-label="Chercher un membre" value=${e} onInput=${T=>t(T.target.value)} />
      <select class="input auto" aria-label="Filtrer par coach" value=${r} onChange=${T=>a(T.target.value)}><option value="">Tous les coachs</option>${n.coaches.map(T=>b`<option value=${T.id}>${T.first} ${T.last}</option>`)}</select>
    </div>
    <div class="chips" role="group" aria-label="Filtre">${tv.map(([T,F,k])=>b`<button aria-pressed=${i===T} onClick=${()=>{s(T),u(new Set)}}>${F} <small>${v.filter(B=>k(B,w)).length}</small></button>`)}</div>
    ${y.length>0&&b`<div class="bulk" role="region" aria-label="Actions groupées">
      <b>${y.length} sélectionné${y.length>1?"s":""}</b>
      <select class="input auto" aria-label="Modèle de message" value=${h} onChange=${T=>d(T.target.value)}>${n.templates.filter(T=>["absent","low"].includes(T.id)||T.id.startsWith("tp")).map(T=>b`<option value=${T.id}>${T.name}</option>`)}</select>
      <button class="btn small" onClick=${()=>{Vu(n,y.map(T=>T.m.id),h),u(new Set)}}>Envoyer le message</button>
      <button class="btn ghost small" onClick=${P}>Exporter la sélection</button>
      <button class="btn link" onClick=${()=>u(new Set)}>Tout désélectionner</button>
    </div>`}
    ${g.length===0?b`<${yt} title="Aucun membre trouvé">Essayez un autre nom ou retirez un filtre.<//>`:b`<table class="grid-table">
      <thead><tr><th class="pick-col"><input type="checkbox" aria-label="Tout sélectionner" checked=${M} onChange=${()=>u(M?new Set:new Set(g.map(T=>T.m.id)))} /></th>
        ${E(ko[0])}${E(ko[2])}${E(ko[1])}${E(ko[3])}${E(ko[4])}<th scope="col">Prochaine</th><th scope="col">Suivi</th></tr></thead>
      <tbody>${g.slice(0,x).map(T=>{var F;return b`<tr key=${T.m.id} class=${c.has(T.m.id)?"on":""}>
        <td class="pick-col"><input type="checkbox" aria-label=${`Sélectionner ${Pe(T.m)}`} checked=${c.has(T.m.id)} onChange=${()=>I(T.m.id)} /></td>
        <td class="name-col"><button class="who-cell" onClick=${()=>Te("/gestion/membres/"+T.m.id)}><${Lt} who=${T.m} size="small" /><span><b>${Pe(T.m)}</b><small>${T.m.former?T.m.former.reason:T.m.goal}</small></span></button></td>
        <td class="formula-col">${T.f?b`<b>${T.f.plan.name.replace("Abonnement","Abo").replace(" séances","")}</b><small>${T.f.unlimited?"sans limite":T.f.label}</small>`:b`<small>${T.m.former?"parti le "+Xe(T.m.former.on):"aucune"}</small>`}</td>
        <td class="opt">${(F=N(n.coaches,T.m.coachId))==null?void 0:F.first}</td>
        <td class="opt num" title="Séances sur quatre semaines">${T.month}</td>
        <td class="opt num">${T.last?Je(T.last):"–"}</td>
        <td class="opt">${T.next?b`${Je(T.next.date)}, ${Ve(T.next.time)}`:b`<span class="dim">–</span>`}</td>
        <td class="flags">${T.late&&b`<${_t} tone="bad">impayé<//>`}${T.low&&b`<${_t} tone="warn">carnet bas<//>`}${w.has(T.m.id)&&!T.late&&!T.low&&b`<${_t} tone="warn">à relancer<//>`}</td>
      </tr>`})}</tbody></table>`}
    ${g.length>x&&b`<button class="btn ghost" onClick=${()=>p(x+40)}>Afficher les ${g.length-x} suivants</button>`}
    ${m&&b`<${up} state=${n} onClose=${()=>f(!1)} />`}
  </div>`}var tv,ko,dp=Oe(()=>{gt();Dt();Xt();xt();ct();fs();Mr();Jh();Qi();tv=[["all","Actifs",n=>!n.m.former],["abo","Abonnés",n=>{var e;return((e=n.f)==null?void 0:e.plan.kind)==="abo"}],["carnet","Carnets",n=>{var e;return((e=n.f)==null?void 0:e.plan.kind)==="carnet"&&n.f.plan.id!=="essai"}],["essai","En essai",n=>{var e;return((e=n.f)==null?void 0:e.plan.id)==="essai"}],["watch","À relancer",(n,e)=>e.has(n.m.id)],["low","Bientôt à court",n=>n.low],["late","Impayés",n=>n.late],["none","Sans formule",n=>!n.f&&!n.m.former],["former","Anciens",n=>n.m.former]],ko=[["name","Nom"],["coach","Coach"],["formula","Formule"],["month","Séances"],["last","Dernière venue"],["since","Arrivée"]]});function hp({state:n,id:e,onClose:t}){let i=N(n.invoices,e);return i?b`<${Tt} title=${"Facture "+i.number} onClose=${t}><${Tu} state=${n} invoice=${i} member=${N(n.members,i.memberId)} /><//>`:null}function pp({state:n,id:e,onClose:t}){let i=N(n.invoices,e),[s,r]=z("Carte"),[a,o]=z(ne());if(!i)return null;let l=a&&a<=ne()&&a>=i.issued,c=u=>{u.preventDefault(),l&&(Vt(`${Ue(i.amount)} encaissés (simulation).`,()=>be(h=>Cr(h,e,s,a))),t())};return b`<${Tt} title="Enregistrer un paiement" onClose=${t}>
    <p class="pay-amount">${Ue(i.amount)}</p>
    <p class="dim">${i.number} · ${i.label} · ${Pe(N(n.members,i.memberId))}</p>
    <form class="stack" onSubmit=${c}>
      <div class="row2">
        <${fe} label="Moyen"><select value=${s} onChange=${u=>r(u.target.value)}>${["Carte","Virement","Prélèvement","Espèces"].map(u=>b`<option value=${u}>${u}</option>`)}</select><//>
        <${fe} label="Date" error=${l?null:"Entre l’émission et aujourd’hui."}><input type="date" value=${a} min=${i.issued} max=${ne()} onInput=${u=>o(u.target.value)} /><//>
      </div>
      <p class="simulated"><${pe} name="alert" size=${18} /> Démonstration : aucun paiement réel n’est effectué.</p>
      <div class="actions"><button type="button" class="btn ghost" onClick=${t}>Annuler</button><button class="btn" type="submit" disabled=${!l}>Enregistrer</button></div>
    </form>
  <//>`}function BS({state:n,onClose:e}){let[t,i]=z({memberId:"",label:"",amount:""}),[s,r]=z({}),a=l=>{l.preventDefault();let c=Math.round(Number(String(t.amount).replace(",","."))*100),u={};if(t.memberId||(u.memberId="Choisissez un membre."),t.label.trim()||(u.label="Décrivez la prestation."),c>0&&c<=1e6||(u.amount="Montant entre 0,01 € et 10 000 €."),r(u),Object.keys(u).length)return;let h=be(d=>La(d,{memberId:t.memberId,label:t.label.trim(),amount:c}));_e(`Facture ${h.number} créée.`),e()},o=Math.round(Number(String(t.amount).replace(",","."))*100)||0;return b`<${Tt} title="Nouvelle facture" onClose=${e}>
    <form class="stack" onSubmit=${a} noValidate>
      <${fe} label="Membre" error=${s.memberId}><select value=${t.memberId} onChange=${l=>i({...t,memberId:l.target.value})}><option value="">Choisir…</option>${[...n.members].sort((l,c)=>l.last.localeCompare(c.last)).map(l=>b`<option value=${l.id}>${l.last} ${l.first}</option>`)}</select><//>
      <${fe} label="Prestation" error=${s.label}><input value=${t.label} onInput=${l=>i({...t,label:l.target.value})} maxlength="80" placeholder="Coaching individuel, 1 heure" /><//>
      <${fe} label="Montant TTC (€)" error=${s.amount} hint=${o>0?`Dont TVA ${Ar} % : ${Ue(_s(o).tva)}`:null}><input inputmode="decimal" value=${t.amount} onInput=${l=>i({...t,amount:l.target.value})} /><//>
      <div class="actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Créer la facture</button></div>
    </form>
  <//>`}function VS(n,e=30){let t=ne(),i=re(t,e),s=[];for(let r of n.members){if(r.former)continue;let a=n.memberships.filter(c=>c.memberId===r.id&&N(n.plans,c.planId).kind==="abo").sort((c,u)=>u.start.localeCompare(c.start))[0];if(!a)continue;let o=1,l=Rt(a.start,1);for(;l<=t;)l=Rt(a.start,++o);l<=i&&s.push({m:r,date:l,plan:N(n.plans,a.planId)})}return s.sort((r,a)=>r.date.localeCompare(a.date))}function iv({state:n,id:e}){let[t,i]=z("all"),[s,r]=z(""),[a,o]=z(ne().slice(0,7)),[l,c]=z(!1),[u,h]=z(null),[d,m]=z(e||null),[f,x]=z(20),[p,v]=z(""),w=VS(n),_=Array.from({length:6},(M,P)=>Rt(ne(),P-5).slice(0,7)).map(M=>({id:M,label:Qe(Tr(M+"-01")),value:dt(n.invoices.filter(P=>{var E;return(E=P.paidAt)==null?void 0:E.startsWith(M)}),P=>P.amount)})),S=n.invoices.filter(M=>{var P;return(P=M.paidAt)==null?void 0:P.startsWith(a)}),A=n.invoices.filter(M=>qt(M)==="open"),g=n.invoices.filter(M=>qt(M)==="late"),y=n.invoices.filter(M=>(t==="all"||qt(M)===t)&&(!p||M.issued.startsWith(p))&&`${M.number} ${M.label} ${Pe(N(n.members,M.memberId))}`.toLowerCase().includes(s.trim().toLowerCase())).sort((M,P)=>P.issued.localeCompare(M.issued)||P.number.localeCompare(M.number)),I=async M=>{await gn({title:`Supprimer ${M.number}`,text:"La facture est retirée. Utilisez ceci pour une erreur de saisie."})&&Vt("Facture supprimée.",()=>be(P=>{P.invoices=P.invoices.filter(E=>E.id!==M.id)}))};return b`<div class="page">
    <header class="page-head with-tools"><div><h1>Paiements</h1><p class="dim">Montants toutes taxes comprises, TVA ${Ar} %.</p></div>
      <div class="tools"><button class="btn ghost" onClick=${()=>Ui("factures-kadran.csv",["Numéro","Émise","Membre","Objet","TTC (€)","TVA (€)","Statut","Réglée le"],y.map(M=>[M.number,Xe(M.issued),Pe(N(n.members,M.memberId)),M.label,(M.amount/100).toFixed(2).replace(".",","),(_s(M.amount).tva/100).toFixed(2).replace(".",","),Er[qt(M)],M.paidAt?Xe(M.paidAt):""]))}><${pe} name="download" size=${17} />Exporter</button>
        <button class="btn" onClick=${()=>c(!0)}><${pe} name="plus" size=${17} />Nouvelle facture</button></div></header>
    <div class="money-top">
      <section class="panel stats">
        <div><small>Encaissé en ${Kn(a+"-01")}</small><b>${Ue(dt(S,M=>M.amount))}</b><small>dont TVA ${Ue(dt(S,M=>_s(M.amount).tva))}</small></div>
        <div><small>À régler</small><b>${Ue(dt(A,M=>M.amount))}</b><small>${A.length} facture${A.length>1?"s":""}</small></div>
        <div class=${g.length?"alert":""}><small>En retard</small><b>${Ue(dt(g,M=>M.amount))}</b><small>${g.length} facture${g.length>1?"s":""}</small></div>
      </section>
      <section class="panel"><h3>Encaissements, six derniers mois</h3><${c0} items=${_} format=${M=>Ye(M/100)+" €"} label="Encaissements par mois" onPick=${o} picked=${a} /></section>
    </div>
    <div class="pay-grid">
    <div class="stack">
    <div class="filters">
      <select class="input auto" aria-label="Mois d’émission" value=${p} onChange=${M=>v(M.target.value)}><option value="">Tous les mois</option>${Array.from({length:12},(M,P)=>Rt(ne(),-P).slice(0,7)).map(M=>b`<option value=${M}>${Qe(Kn(M+"-15"))}</option>`)}</select>
      <input class="input" type="search" placeholder="Numéro, membre, formule" aria-label="Chercher une facture" value=${s} onInput=${M=>r(M.target.value)} />
    </div>
    <div class="chips" role="group" aria-label="Statut">${zS.map(([M,P])=>b`<button aria-pressed=${t===M} onClick=${()=>i(M)}>${P} <small>${M==="all"?n.invoices.length:n.invoices.filter(E=>qt(E)===M).length}</small></button>`)}</div>
    ${y.length?b`<ul class="rows invoices">${y.slice(0,f).map(M=>{let P=N(n.members,M.memberId),E=qt(M);return b`<li key=${M.id}>
        <span class="grow"><b>${Pe(P)}</b><small>${M.number} · ${M.label} · émise ${Je(M.issued)}${M.paidAt?` · réglée ${Je(M.paidAt)} (${M.method.toLowerCase()})`:` · échéance ${Xe(M.due)}`}${M.reminders.length?` · relancée ${M.reminders.length} fois`:""}</small></span>
        <b class="amount">${Ue(M.amount)}</b><${No} invoice=${M} />
        <span class="row-actions">
          <button class="btn ghost small" onClick=${()=>m(M.id)}>Voir</button>
          ${E==="late"&&b`<button class="btn ghost small" disabled=${M.reminders.at(-1)===ne()} onClick=${()=>_a(M)}>${M.reminders.at(-1)===ne()?"Relancée":"Relancer"}</button>`}
          ${!M.paidAt&&b`<button class="btn small" onClick=${()=>h(M.id)}>Encaisser</button>`}
          ${!M.paidAt&&b`<button class="icon-btn" aria-label=${"Supprimer "+M.number} onClick=${()=>I(M)}><${pe} name="trash" size=${16} /></button>`}
        </span></li>`})}</ul>
    ${y.length>f&&b`<button class="btn ghost" onClick=${()=>x(f+30)}>Afficher ${y.length-f} de plus</button>`}`:b`<${yt} title="Aucune facture">Aucune ne correspond à cette recherche.<//>`}
    </div>
    <aside class="panel">
      <header class="panel-head"><h3>Prélèvements à venir</h3><span class="dim">30 jours</span></header>
      <p class="big-money"><b>${Ue(dt(w,M=>M.plan.price))}</b><span>${w.length} abonnements, simulés</span></p>
      <ul class="rows">${w.slice(0,14).map(M=>b`<li><button onClick=${()=>Te("/gestion/membres/"+M.m.id)}><${Lt} who=${M.m} size="small" /><span class="grow"><b>${Pe(M.m)}</b><small>${Je(M.date)} · ${M.plan.perWeek?"2 par semaine":"illimité"}</small></span><span class="num">${Ue(M.plan.price)}</span></button></li>`)}</ul>
      ${w.length>14&&b`<p class="dim">et ${w.length-14} autres.</p>`}
    </aside>
    </div>
    ${l&&b`<${BS} state=${n} onClose=${()=>c(!1)} />`}
    ${u&&b`<${pp} state=${n} id=${u} onClose=${()=>h(null)} />`}
    ${d&&b`<${hp} state=${n} id=${d} onClose=${()=>m(null)} />`}
  </div>`}var zS,fp=Oe(()=>{gt();Dt();ps();Xt();xt();ct();Nu();ms();Qi();zS=[["all","Toutes"],["open","À régler"],["late","En retard"],["paid","Réglées"]]});function GS({member:n,onClose:e}){let[t,i]=z({label:"",unit:"kg",start:"",target:"",months:3}),[s,r]=z(""),a=l=>{l.preventDefault();let c=Number(String(t.start).replace(",",".")),u=Number(String(t.target).replace(",","."));if(!t.label.trim()||t.start===""||t.target===""||!Number.isFinite(c)||!Number.isFinite(u)||c===u)return r("Intitulé, valeur de départ et valeur visée (différentes) sont nécessaires.");be(h=>{N(h.members,n.id).goals=[...n.goals||[],{id:Ce(h,"g"),label:t.label.trim(),unit:t.unit.trim(),start:c,current:c,target:u,due:Rt(ne(),Number(t.months))}]}),_e("Objectif ajouté. Le membre le voit dans son espace."),e()},o=l=>c=>i({...t,[l]:c.target.value});return b`<${Tt} title="Nouvel objectif" onClose=${e}>
    <form class="stack" onSubmit=${a} noValidate>
      <${fe} label="Intitulé"><input value=${t.label} onInput=${o("label")} maxlength="80" placeholder="Courir 5 km sans pause" /><//>
      <div class="row3"><${fe} label="Départ"><input inputmode="decimal" value=${t.start} onInput=${o("start")} /><//><${fe} label="Visé"><input inputmode="decimal" value=${t.target} onInput=${o("target")} /><//><${fe} label="Unité"><input value=${t.unit} onInput=${o("unit")} maxlength="8" /><//></div>
      <${fe} label="Échéance"><select value=${t.months} onChange=${o("months")}>${[1,3,6,12].map(l=>b`<option value=${l}>dans ${l} mois</option>`)}</select><//>
      ${s&&b`<p class="form-error" role="alert">${s}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Ajouter</button></div>
    </form>
  <//>`}function HS({state:n,member:e}){var c;let[t,i]=z({zone:"",title:"",precaution:""}),[s,r]=z(!1),a=u=>{if(u.preventDefault(),!t.zone.trim()||!t.title.trim()||!t.precaution.trim())return _e("Indiquez la zone, le constat et la précaution.",{error:!0});be(h=>{N(h.members,e.id).health=[...e.health||[],{id:Ce(h,"h"),zone:t.zone.trim(),title:t.title.trim(),precaution:t.precaution.trim(),since:ne(),active:!0}]}),i({zone:"",title:"",precaution:""}),_e("Précaution ajoutée : elle s’affiche en séance.")},o=u=>Vt(u.active?"Précaution levée.":"Précaution réactivée.",()=>be(h=>{let d=N(N(h.members,e.id).health,u.id);d.active=!d.active})),l=n.checkins.filter(u=>u.memberId===e.id).sort((u,h)=>h.date.localeCompare(u.date)).slice(0,8);return b`<div class="two">
    <section class="panel"><h3>Blessures et précautions</h3>
      ${(c=e.health)!=null&&c.length?b`<ul class="care">${e.health.map(u=>b`<li class=${u.active?"":"closed"}><b>${u.zone}</b><p>${u.title}</p><small>${u.precaution} Depuis le ${Xe(u.since)}.</small>
        <button class="btn link" onClick=${()=>o(u)}>${u.active?"Lever la précaution":"Réactiver"}</button></li>`)}</ul>`:b`<p class="dim">Rien au dossier.</p>`}
      <form class="stack" onSubmit=${a} noValidate>
        <div class="row2"><${fe} label="Zone"><input value=${t.zone} maxlength="40" onInput=${u=>i({...t,zone:u.target.value})} /><//><${fe} label="Constat"><input value=${t.title} maxlength="100" onInput=${u=>i({...t,title:u.target.value})} /><//></div>
        <${fe} label="Précaution en séance"><input value=${t.precaution} maxlength="160" onInput=${u=>i({...t,precaution:u.target.value})} /><//>
        <button class="btn ghost" type="submit">Ajouter au dossier</button>
      </form>
    </section>
    <div class="stack">
      <section class="panel"><header class="panel-head"><h3>Questionnaire de santé</h3>${e.questionnaire?b`<${_t} tone="ok">signé le ${Xe(e.questionnaire)}<//>`:b`<${_t} tone="warn">non rempli<//>`}</header>
        <button class="btn ghost" onClick=${()=>r(!0)}>Lire le questionnaire</button></section>
      <section class="panel"><h3>Récupération signalée</h3>
        ${l.length?b`<table class="data"><thead><tr><th>Jour</th><th>Sommeil</th><th>Courbatures</th><th>Énergie</th></tr></thead><tbody>
          ${l.map(u=>b`<tr><td>${Je(u.date)}${u.note?b`<small class="block-note">${u.note}</small>`:""}</td><td>${u.sleep}/5</td><td>${u.sore}/5</td><td>${u.energy}/5</td></tr>`)}</tbody></table>`:b`<p class="dim">Aucune réponse depuis l’espace membre.</p>`}
      </section>
    </div>
    ${s&&b`<${Yn} title="Questionnaire de santé" onClose=${()=>r(!1)}><${Cu} state=${n} member=${e} /><//>`}
  </div>`}function WS({state:n,member:e}){var u;let[t,i]=z(""),[s,r]=z({title:"",coachId:e.coachId,due:re(ne(),7)}),a=[...e.notes||[]].sort((h,d)=>d.at.localeCompare(h.at)),o=n.tasks.filter(h=>h.memberId===e.id).sort((h,d)=>(h.done?1:0)-(d.done?1:0)||h.due.localeCompare(d.due)),l=h=>{h.preventDefault(),t.trim()&&(be(d=>{let m=N(d.members,e.id);m.notes=[...m.notes||[],{id:Ce(d,"z"),at:en(),by:e.coachId,text:t.trim()}]}),i(""),_e("Note enregistrée."))},c=h=>{if(h.preventDefault(),!s.title.trim()||!s.due)return _e("Intitulé et échéance sont nécessaires.",{error:!0});be(d=>{d.tasks.push({id:Ce(d,"o"),title:s.title.trim(),coachId:s.coachId,memberId:e.id,due:s.due,done:null})}),r({...s,title:""}),_e("Tâche assignée.")};return b`<div class="two">
    <section class="panel"><h3>Notes de l’équipe</h3>
      <form class="composer" onSubmit=${l}><input class="input" maxlength="300" placeholder="Ce que le prochain coach doit savoir" aria-label="Nouvelle note" value=${t} onInput=${h=>i(h.target.value)} /><button class="btn" type="submit" disabled=${!t.trim()}>Noter</button></form>
      <ul class="notes">${a.map(h=>{var d;return b`<li><p>${h.text}</p><small>${(d=N(n.coaches,h.by))==null?void 0:d.first}, ${rn(h.at.slice(0,10))}</small></li>`})}
        ${e.note&&b`<li><p>${e.note}</p><small>${(u=N(n.coaches,e.coachId))==null?void 0:u.first}, note du dossier</small></li>`}</ul>
      <p class="dim">Invisibles pour le membre.</p>
    </section>
    <section class="panel"><h3>Tâches liées</h3>
      <ul class="tasks">${o.map(h=>b`<li class=${h.done?"done":""}><label><input type="checkbox" checked=${!!h.done} onChange=${()=>ya(h.id)} /><span><b>${h.title}</b><small>${N(n.coaches,h.coachId).first} · ${h.done?"fait":rn(h.due)}</small></span></label></li>`)}</ul>
      ${!o.length&&b`<p class="dim">Aucune tâche en cours.</p>`}
      <form class="stack" onSubmit=${c} noValidate>
        <${fe} label="Nouvelle tâche"><input value=${s.title} maxlength="100" onInput=${h=>r({...s,title:h.target.value})} /><//>
        <div class="row2"><${fe} label="Pour"><select value=${s.coachId} onChange=${h=>r({...s,coachId:h.target.value})}>${n.coaches.map(h=>b`<option value=${h.id}>${h.first}</option>`)}</select><//><${fe} label="Échéance"><input type="date" value=${s.due} onInput=${h=>r({...s,due:h.target.value})} /><//></div>
        <button class="btn ghost" type="submit">Assigner</button>
      </form>
    </section>
  </div>`}function qS(n,e,t,i){return[...i.map(r=>({at:r.issued,icon:"money",text:`${r.label} facturé, ${Ue(r.amount)}`,sub:r.paidAt?`${r.number}, réglée le ${Xe(r.paidAt)}`:`${r.number}, à régler`})),...n.reviews.filter(r=>r.memberId===e.id).map(r=>({at:r.date,icon:"file",text:r.title,sub:r.text})),...n.messages.filter(r=>r.memberId===e.id).map(r=>({at:r.at.slice(0,10),icon:"message",text:r.from==="member"?`${e.first} a écrit`:"Le studio a écrit",sub:r.text})),...Bn(n,e.id).slice(0,5).map(r=>({at:r.bestDate,icon:"chart",text:`Record : ${Ut(St(r.exId)).toLowerCase()}`,sub:`${Ye(r.best,1)} kg × ${r.bestReps}`})),...t.slice(0,12).map(r=>({at:r.date,icon:"check",text:`${N(n.types,r.typeId).name} avec ${N(n.coaches,r.coachId).first}`,sub:r.status==="present"?`présent, ${Ve(r.time)}`:"absent"})),{at:e.since,icon:"user",text:"Arrivée au studio",sub:e.goal}].sort((r,a)=>a.at.localeCompare(r.at))}function sv({state:n,id:e}){var me,le;let t=N(n.members,e),[i,s]=z("resume"),[r,a]=z(!1),[o,l]=z(!1),[c,u]=z(()=>(n.plans.find(D=>D.price>0&&!D.hidden)||n.plans[0]).id),[h,d]=z(null),[m,f]=z(null),[x,p]=z(!1),[v,w]=z(null),[$,_]=z(14),[S,A]=z(null);if(!t)return b`<div class="page"><h1>Membre introuvable</h1><button class="btn" onClick=${()=>Te("/gestion/membres")}>Retour aux membres</button></div>`;let g=ne(),y=N(n.coaches,t.coachId),I=ni(n,e).map(D=>Ni(n,D)),M=n.bookings.filter(D=>D.memberId===e&&(D.status==="booked"||D.status==="wait")).map(D=>({b:D,s:N(n.sessions,D.sessionId)})).filter(D=>D.s&&!kt(D.s)).sort((D,U)=>(D.s.date+D.s.time).localeCompare(U.s.date+U.s.time)),P=Tn(n,e),E=n.invoices.filter(D=>D.memberId===e).sort((D,U)=>U.issued.localeCompare(D.issued)),T=E.filter(D=>!D.paidAt),F=n.programs.find(D=>D.memberId===e),k=Uu(n,e),B=n.messages.filter(D=>D.memberId===e&&!D.read&&D.from==="member").length,W=Bs(n).filter(D=>D.m.id===e),Z=k.find(D=>D.topic===S)||k[0],q=qS(n,t,P,E),G=async()=>{await gn({title:`Supprimer ${Pe(t)}`,text:`Ses inscriptions à venir, son programme et ses messages seront effacés${T.length?`, ainsi que ${qn(T.length,"facture non réglée","factures non réglées")}`:""}. Les factures réglées restent en comptabilité.`})&&(Vt("Membre supprimé.",()=>be(D=>{let U=D.bookings.filter(K=>K.memberId===e).map(K=>K.sessionId);D.members=D.members.filter(K=>K.id!==e);for(let K of["memberships","bookings","programs","logs","messages","requests","tasks","reviews","cycles","checkins"])D[K]=D[K].filter(ge=>ge.memberId!==e);D.invoices=D.invoices.filter(K=>K.memberId!==e||K.paidAt),new Set(U).forEach(K=>sd(D,K))})),Te("/gestion/membres"))},te=[["resume","Résumé"],["programme","Programme"],["assiduite","Assiduité"],["objectifs","Objectifs"],["sante","Santé"],["mesures","Mesures"],["echanges","Échanges",B||null],["paiements","Paiements",T.length||null],["notes","Notes et tâches"]];return b`<div class="page wide member">
    <button class="btn link back" onClick=${()=>Te("/gestion/membres")}><${pe} name="left" size=${16} />Membres</button>
    <header class="member-head">
      <${Lt} who=${t} size="large" />
      <div class="grow"><h1>${Pe(t)}</h1><p class="dim">${[t.born&&`${mf(t.born)} ans`,t.job,`membre depuis le ${Xe(t.since)}`,`suivi par ${y==null?void 0:y.first}`].filter(Boolean).join(" · ")}</p>
        <p class="contact"><a href=${"mailto:"+t.email}>${t.email}</a> · <a href=${"tel:"+t.phone.replace(/\s/g,"")}>${t.phone}</a></p></div>
      <div class="tools">
        <button class="btn" onClick=${()=>Te("/gestion/programmes/"+e)}><${pe} name="program" size=${17} />${F?"Programme":"Créer un programme"}</button>
        <button class="btn ghost" onClick=${()=>a(!0)}><${pe} name="edit" size=${17} />Modifier</button>
        <button class="btn ghost" onClick=${()=>Te("/client/accueil/"+e)}>Voir son espace</button>
        <button class="icon-btn" aria-label="Supprimer le membre" onClick=${G}><${pe} name="trash" size=${18} /></button>
      </div>
    </header>
    <${Fi} label="Fiche" tabs=${te} value=${i} onChange=${s} />

    ${i==="resume"&&b`<div class="summary">
      <div class="stack">
        <section class="panel">
          <h3>Objectif</h3>
          <p class="lead">${t.goal}</p>
          <ul class="goals">${(t.goals||[]).slice(0,2).map(D=>b`<${va} state=${n} member=${t} goal=${D} />`)}</ul>
        </section>
        ${(t.health||[]).some(D=>D.active)&&b`<section class="panel"><h3>À savoir avant la séance</h3><ul class="care">${t.health.filter(D=>D.active).map(D=>b`<li><b>${D.zone}</b><p>${D.precaution}</p></li>`)}</ul></section>`}
        <section class="panel"><h3>Note du coach</h3><p>${((me=[...t.notes||[]].sort((D,U)=>U.at.localeCompare(D.at))[0])==null?void 0:me.text)||t.note||"Rien de noté."}</p>
          <button class="btn link" onClick=${()=>s("notes")}>Notes et tâches</button></section>
      </div>
      <section class="panel">
        <h3>Chronologie</h3>
        <ol class="timeline-list">${q.slice(0,$).map(D=>b`<li><span class="mark"><${pe} name=${D.icon} size=${15} /></span><div><b>${D.text}</b><p>${D.sub}</p></div><time>${Je(D.at)}${D.at.slice(0,4)!==g.slice(0,4)?" "+D.at.slice(0,4):""}</time></li>`)}</ol>
        ${q.length>$&&b`<button class="btn ghost" onClick=${()=>_($+20)}>Voir plus</button>`}
      </section>
      <div class="stack">
        <section class="panel">
          <h3>Formule</h3>
          ${I.map(D=>b`<div><p class="lead">${D.plan.name}</p><p class="hot-text">${D.unlimited?"illimité":D.label}</p><p class="dim">${D.plan.kind==="abo"?`reconduit le ${Je(re(D.ms.end,1))}`:`jusqu’au ${Xe(D.ms.end)}`}</p></div>`)}
          ${!I.length&&b`<p>${t.former?`Parti le ${Xe(t.former.on)} : ${t.former.reason.toLowerCase()}.`:"Aucune formule active : impossible de réserver."}</p>`}
          <button class="btn ghost" onClick=${()=>l(!0)}>Ouvrir une formule</button>
        </section>
        <section class="panel">
          <h3>Prochaines séances</h3>
          ${M.length?b`<ul class="rows">${M.slice(0,5).map(({b:D,s:U})=>b`<li><span class="grow"><b>${N(n.types,U.typeId).name}</b><small>${Qe(rn(U.date))} à ${Ve(U.time)}${D.status==="wait"?", en attente":""}</small></span><button class="btn ghost small" onClick=${()=>Oo(D)}>Retirer</button></li>`)}</ul>`:b`<p class="dim">Rien de réservé.</p>`}
        </section>
        <section class="panel">
          <h3>En chiffres</h3>
          <ul class="rows plain">
            <li><span class="grow">Séances sur quatre semaines</span><b class="num">${Jn(P,re(g,-28),g)}</b></li>
            <li><span class="grow">Séances depuis l’arrivée</span><b class="num">${P.filter(D=>D.status==="present").length}</b></li>
            <li><span class="grow">Dernière venue</span><b class="num">${xr(P)?Je(xr(P)):"–"}</b></li>
            <li><span class="grow">Réglé au total</span><b class="num">${Ue(dt(E.filter(D=>D.paidAt),D=>D.amount))}</b></li>
          </ul>
          ${W.map(D=>b`<p class="why">${D.label} : ${D.detail.toLowerCase()}.</p>`)}
        </section>
      </div>
    </div>`}

    ${i==="programme"&&b`<div class="stack">
      ${F?b`<section class="panel"><header class="panel-head"><h3>${F.name}</h3><span class="dim">semaine ${Si(F)} sur ${F.weeks}</span></header>
        <div class="program-days">${F.days.map(D=>b`<div><h4>${D.name} · ${ys(D)} min</h4><ul>${D.items.map(U=>b`<li><${bi} move=${St(U.exId).move} muscles=${St(U.exId).primary} /><span><b>${Ut(St(U.exId))}</b><small>${tp(F,U,Si(F))}</small></span></li>`)}</ul></div>`)}</div>
        <div class="actions start"><button class="btn" onClick=${()=>Te("/gestion/programmes/"+e)}>Modifier le programme</button><button class="btn ghost" onClick=${()=>w("program")}>Imprimer la feuille</button></div></section>`:b`<${yt} title="Pas encore de programme">Créez-le depuis le constructeur.<//>`}
      <section class="panel"><h3>Cycles</h3><${Lo} state=${n} memberId=${e} /></section>
      <${sp} state=${n} memberId=${e} />
    </div>`}

    ${i==="assiduite"&&b`<${op} state=${n} member=${t} />`}
    ${i==="objectifs"&&b`<div class="stack"><section class="panel">
      <header class="panel-head"><h3>Objectifs</h3><button class="btn small" onClick=${()=>p(!0)}>Ajouter un objectif</button></header>
      <ul class="goals big">${(t.goals||[]).map(D=>b`<li class="goal-wrap"><ul><${va} state=${n} member=${t} goal=${D} /></ul>
        <button class="btn link" onClick=${()=>Vt("Objectif retiré.",()=>be(U=>{let K=N(U.members,e);K.goals=K.goals.filter(ge=>ge.id!==D.id)}))}>Retirer</button></li>`)}</ul>
      ${!((le=t.goals)!=null&&le.length)&&b`<p class="dim">Aucun objectif fixé.</p>`}</section>
      <${ap} state=${n} member=${t} /></div>`}
    ${i==="sante"&&b`<${HS} state=${n} member=${t} />`}
    ${i==="mesures"&&b`<${rp} state=${n} member=${t} />`}
    ${i==="echanges"&&b`<div class="mail">
      <ul class="thread-list">${k.map(D=>b`<li><button aria-pressed=${(Z==null?void 0:Z.topic)===D.topic} onClick=${()=>A(D.topic)}><b>${D.topic}</b><small>${D.list.at(-1).text}</small><time>${Je(D.list.at(-1).at.slice(0,10))}</time></button></li>`)}</ul>
      <section class="panel">${Z?b`<h3>${Z.topic}</h3><${ba} state=${n} memberId=${e} topic=${Z.topic} side="studio" key=${Z.topic} />`:b`<p class="dim">Aucun échange pour l’instant.</p><button class="btn" onClick=${()=>Te("/gestion/messages")}>Écrire un message</button>`}</section>
    </div>`}
    ${i==="paiements"&&b`<div class="two">
      <section class="panel span"><header class="panel-head"><h3>Factures</h3><span class="dim">${Ue(dt(T,D=>D.amount))} à régler</span></header>
        ${E.length?b`<div class="scroll-x"><table class="data"><thead><tr><th>Émise</th><th>Numéro</th><th>Objet</th><th class="r">TTC</th><th>Statut</th><th><span class="sr">Actions</span></th></tr></thead><tbody>
          ${E.map(D=>b`<tr><td>${Xe(D.issued)}</td><td>${D.number}</td><td>${D.label}</td><td class="r">${Ue(D.amount)}</td><td><${No} invoice=${D} /></td>
            <td class="r"><button class="btn ghost small" onClick=${()=>f(D.id)}>Voir</button>${D.paidAt?"":b`<button class="btn small" onClick=${()=>d(D.id)}>Encaisser</button>`}${qt(D)==="late"&&D.reminders.at(-1)!==g?b`<button class="btn ghost small" onClick=${()=>_a(D)}>Relancer</button>`:""}</td></tr>`)}</tbody></table></div>`:b`<${yt} title="Aucune facture">Ouvrez une formule payante pour en créer une.<//>`}
        <div class="actions start"><button class="btn ghost" onClick=${()=>w("contract")}>Contrat d’inscription</button></div>
      </section></div>`}
    ${i==="notes"&&b`<${WS} state=${n} member=${t} />`}

    ${r&&b`<${up} state=${n} member=${t} onClose=${()=>a(!1)} />`}
    ${o&&b`<${Tt} title="Ouvrir une formule" onClose=${()=>l(!1)}>
      <${fe} label="Formule" hint=${`Démarre le ${Xe(g)}. La facture est créée automatiquement.`}><select value=${c} onChange=${D=>u(D.target.value)}>
        ${n.plans.filter(D=>!D.hidden).map(D=>b`<option value=${D.id}>${D.name} · ${D.price?Ue(D.price):"offerte"}${D.kind==="abo"?" / mois":""}</option>`)}</select><//>
      <div class="actions"><button class="btn ghost" onClick=${()=>l(!1)}>Annuler</button><button class="btn" onClick=${()=>{var D;zu(e,c,(D=n.requests.find(U=>U.memberId===e&&U.status==="confirmed"))==null?void 0:D.id),l(!1)}}>Ouvrir la formule</button></div>
    <//>`}
    ${x&&b`<${GS} member=${t} onClose=${()=>p(!1)} />`}
    ${v&&b`<${Yn} title=${v==="program"?F.name:"Contrat d’inscription"} onClose=${()=>w(null)}>${v==="program"?b`<${ks} state=${n} program=${F} member=${t} />`:b`<${Au} state=${n} member=${t} />`}<//>`}
    ${h&&b`<${pp} state=${n} id=${h} onClose=${()=>d(null)} />`}
    ${m&&b`<${hp} state=${n} id=${m} onClose=${()=>f(null)} />`}
  </div>`}var rv=Oe(()=>{gt();Dt();Xt();xt();fs();Mr();ti();ct();Ki();Ou();ms();dp();Qi();Nu();Do();Do();Lu();yr();fp()});function av({map:n,volume:e,label:t,focus:i,onFocus:s}){return b`<figure>
    <svg viewBox="0 0 120 258" role="img" aria-label=${`Vue de ${t.toLowerCase()} : muscles sollicités`}>
      <path d=${XS} class="skin" />
      ${Object.entries(n).map(([r,a])=>b`<g class=${"muscle"+(i===r?" focus":"")} style=${`fill:${mp(e[r])}`} onPointerEnter=${()=>s(r)} onPointerLeave=${()=>s(null)} onClick=${()=>s(r)}>
        <title>${Qn[r]} : ${Ye(e[r],1)} séries</title>
        ${a.map(o=>b`<path d=${o} /><path d=${o} transform="matrix(-1 0 0 1 120 0)" />`)}
      </g>`)}
    </svg>
    <figcaption>${t}</figcaption>
  </figure>`}var XS,YS,jS,mp,ov,lv=Oe(()=>{gt();ti();ct();XS="M60 4C52 4 48 10 48 19S52 36 60 36 72 28 72 19 68 4 60 4ZM55 35V42C50 45 42 45 37 48 31 51 29 58 28 68L23 100 17 132C15 137 17 144 21 143S26 136 26 132L34 103 41 76 45 100 44 118C41 126 41 134 42 146L45 180 47 192 46 212 48 238 45 250C45 254 56 254 56 250L56 238 58 210 57 192 59 160 60 134 61 160 63 192 62 210 64 238V250C64 254 75 254 75 250L72 238 74 212 73 192 75 180 78 146C79 134 79 126 76 118L75 100 79 76 86 103 94 132C94 136 95 142 99 143S105 137 103 132L97 100 92 68C91 58 89 51 83 48 78 45 70 45 65 42V35Z",YS={epaules:["M36 49C31 52 30 58 30 66C35 66 40 61 43 52C41 49 39 49 36 49Z"],pecs:["M44 52C42 58 41 66 43 70C48 74 55 73 59 69V51C54 49 48 49 44 52Z"],biceps:["M30 70C28 78 26 88 27 94C31 94 35 90 37 82C39 76 39 70 38 66C35 67 32 68 30 70Z"],abdos:["M51 77H58.5V89H51ZM51 91H58.5V103H51ZM52 105H58.5V122C55 120 53 116 52 105Z","M45 82L49 80 50 108 46 112Z"],quads:["M45 132C43 148 45 166 48 182C51 186 55 185 56 180C59 166 59 150 58 138C54 134 49 132 45 132Z"],mollets:["M49 198C47 208 48 222 51 232C54 224 55 210 55 198C53 196 51 196 49 198Z"]},jS={dos:["M59 42C54 46 47 47 43 51C44 60 48 68 59 82ZM43 64C43 74 46 86 51 96L59 100V86C52 78 47 72 43 64Z"],epaules:["M36 49C31 52 30 58 30 66C35 66 40 61 43 51C41 49 39 49 36 49Z"],triceps:["M30 70C27 80 26 90 27 96C31 96 36 90 38 80C39 75 39 70 38 66C35 67 32 68 30 70Z"],lombaires:["M51 100L59 103V118L49 116C49 110 50 104 51 100Z"],fessiers:["M46 119C43 126 43 134 45 140C50 144 56 143 59 138V121C55 119 50 118 46 119Z"],ischios:["M45 145C44 158 46 172 48 184L53 182 55 160 58 145C54 147 49 147 45 145Z"],mollets:["M48 194C45 202 45 212 49 222C52 224 55 221 57 214C58 206 57 198 56 194C53 192 50 192 48 194Z"]},mp=n=>n<=0?"var(--muscle-off)":`color-mix(in srgb, ${n>20?"#ffd08a":"var(--accent)"} ${Math.round(28+Math.min(1,n/14)*72)}%, var(--muscle-off))`;ov=({volume:n,focus:e,onFocus:t})=>b`<div class="bodymap">
  <${av} map=${YS} volume=${n} label="Face" focus=${e} onFocus=${t} />
  <${av} map=${jS} volume=${n} label="Dos" focus=${e} onFocus=${t} />
</div>`});function uv({onPick:n,onDrag:e,target:t}){let[i,s]=z(""),[r,a]=z(""),o=i.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),l=ei.filter(c=>(!r||c.family===r)&&(c.name+" "+c.primary.map(u=>Qn[u]).join(" ")).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(o));return b`<div class="library">
    <input class="input" type="search" placeholder="Exercice ou muscle" aria-label="Chercher un exercice" value=${i} onInput=${c=>s(c.target.value)} />
    <div class="chips small" role="group" aria-label="Famille"><button aria-pressed=${!r} onClick=${()=>a("")}>Tous</button>
      ${ZS.map(c=>b`<button aria-pressed=${r===c} onClick=${()=>a(c)}>${c}</button>`)}</div>
    <ul>${l.map(c=>b`<li key=${c.id}>
      <div class="lib-drag" onPointerDown=${e&&(u=>e(u,{exId:c.id},Ut(c)))}>
        ${e&&b`<${pe} name="grip" size=${15} />`}
        <span><b>${Ut(c)}</b><small>${c.primary.map(u=>Qn[u]).join(", ")}</small></span>
      </div>
      <button class="icon-btn" aria-label=${`Ajouter ${Ut(c)} à ${t}`} onClick=${()=>n(c.id)}><${pe} name="plus" size=${17} /></button>
    </li>`)}</ul>
    ${!l.length&&b`<p class="dim">Aucun exercice ne correspond.</p>`}
  </div>`}function KS({program:n,day:e,item:t,index:i,week:s,onDrag:r,onShow:a,shown:o}){let l=St(t.exId),c=x=>p=>{let[v,w]=gp[x],$=Number(p.target.value);Number.isFinite($)||($=t[x]),$=Math.max(v,Math.min(w,x==="load"?Math.round($*2)/2:Math.round($))),p.target.value=$,gs(n.id,_=>{N(N(_.days,e.id).items,t.id)[x]=$})},u=x=>gs(n.id,p=>{let v=N(p.days,e.id).items,w=i+x;w<0||w>=v.length||([v[i],v[w]]=[v[w],v[i]])}),h=()=>Vt(`${Ut(l)} retiré.`,()=>gs(n.id,x=>{let p=N(x.days,e.id);p.items=p.items.filter(v=>v.id!==t.id)})),d=Mi(n,t,s),m=ii(n,t,s),f=(x,p)=>b`<label><span>${p}</span><input type="number" inputmode=${x==="load"?"decimal":"numeric"} min=${gp[x][0]} max=${gp[x][1]} step=${x==="load"?.5:x==="rest"?15:1} value=${t[x]} onChange=${c(x)} aria-label=${`${p}, ${Ut(l)}`} /></label>`;return b`<li class="item" data-item=${t.id}>
    <header>
      <span class="grip" onPointerDown=${x=>r(x,{itemId:t.id,dayId:e.id},Ut(l))} title="Glisser pour déplacer"><${pe} name="grip" size=${15} /></span>
      <button class="item-name" aria-pressed=${o} onClick=${a} title="Voir le geste">${Ut(l)}</button>
      <span class="item-tools">
        <button aria-label=${`Monter ${Ut(l)}`} disabled=${i===0} onClick=${()=>u(-1)}><${pe} name="up" size=${14} /></button>
        <button aria-label=${`Descendre ${Ut(l)}`} disabled=${i===e.items.length-1} onClick=${()=>u(1)}><${pe} name="down" size=${14} /></button>
        <button aria-label=${`Retirer ${Ut(l)}`} onClick=${h}><${pe} name="close" size=${14} /></button>
      </span>
    </header>
    <div class="item-fields">${f("sets","Séries")}${f("reps",_r(l)==="rép."?"Rép.":_r(l))}${f("load","kg")}${f("rest","Repos s")}</div>
    ${s>1&&b`<p class="item-week">Semaine ${s} : <b>${m} × ${t.reps}${d?` à ${Ye(d,1)} kg`:""}</b></p>`}
  </li>`}function dv({state:n,id:e}){var G,te,me,le,D;let t=((G=n.programs[0])==null?void 0:G.memberId)||((te=n.members[0])==null?void 0:te.id),i=N(n.members,e)||N(n.members,t),s=i&&n.programs.find(U=>U.memberId===i.id),[r,a]=z(()=>s?Si(s):1),[o,l]=z(null),[c,u]=z(null),[h,d]=z(null),[m,f]=z(null),[x,p]=z(null),v=jt(null),w=jt(null);if(!i)return b`<div class="page"><h1>Programmes</h1><${yt} title="Aucun membre">Créez un membre pour lui écrire un programme.<//></div>`;let $=b`<select class="input auto" aria-label="Membre" value=${i.id} onChange=${U=>Te("/gestion/programmes/"+U.target.value)}>
    ${[...n.members].sort((U,K)=>U.last.localeCompare(K.last)).map(U=>b`<option value=${U.id}>${U.last} ${U.first}${n.programs.some(K=>K.memberId===U.id)?"":" (sans programme)"}</option>`)}
  </select>`,_=U=>{be(K=>{K.programs.push({id:Ce(K,"p"),memberId:i.id,coachId:i.coachId,name:U?U[0]:"Nouveau programme",start:bt(ne()),weeks:6,progression:2.5,deload:!0,days:(U?U[1]:[[],[]]).map((ge,oe)=>({id:Ce(K,"d"),name:`Séance ${"ABCDE"[oe]}`,dow:[1,3,5][oe],items:ge.map(De=>cv(K,De))}))})}),a(1)};if(!s)return b`<div class="page">
    <header class="page-head with-tools"><div><h1>Programmes</h1><p class="dim">${Pe(i)} · ${i.goal}</p></div><div class="tools">${$}</div></header>
    <section class="panel start-program"><h2>Écrire le programme de ${i.first}</h2><p class="dim">Partez d’un modèle puis ajustez, ou d’une semaine vide.</p>
      <ul class="rows">${JS.map(U=>b`<li><button onClick=${()=>_(U)}><span class="grow"><b>${U[0]}</b><small>${U[1].flat().slice(0,5).map(K=>Ut(St(K))).join(", ")}…</small></span><${pe} name="arrow" size=${17} /></button></li>`)}</ul>
      <button class="btn ghost" onClick=${()=>_(null)}><${pe} name="plus" size=${17} />Semaine vide</button></section>
  </div>`;let S=Math.min(r,s.weeks),A=s.days.find(U=>U.id===o)||s.days[0],g=pf(s,S),y=St(x||((me=A==null?void 0:A.items[0])==null?void 0:me.exId)||"squat"),I=Array.from({length:s.weeks},(U,K)=>rd(s,K+1)),M=Math.max(1,...I),P=(U,K,ge)=>{gs(s.id,(oe,De)=>{let Ke=N(oe.days,K);Ke.items.splice(ge??Ke.items.length,0,cv(De,U))})},E=U=>{if(!A)return _e("Ajoutez d’abord une séance.",{error:!0});P(U,A.id),_e(`${Ut(St(U))} ajouté à ${A.name}.`)},T=(U,K)=>{var Ke;let ge=(Ke=document.elementFromPoint(U,K))==null?void 0:Ke.closest("[data-day]");if(!ge)return null;let oe=[...ge.querySelectorAll(".item")],De=oe.findIndex($e=>{let qe=$e.getBoundingClientRect();return K<qe.top+qe.height/2});return{dayId:ge.dataset.day,index:De<0?oe.length:De}},F=(U,K,ge)=>{if(U.button>0||U.pointerType==="touch"&&K.exId)return;U.preventDefault(),document.documentElement.classList.add("dragging"),w.current={payload:K,label:ge,over:null};let oe=Ke=>{var qe;w.current.over=T(Ke.clientX,Ke.clientY),f({label:ge,x:Ke.clientX,y:Ke.clientY,over:w.current.over});let $e=(qe=v.current)==null?void 0:qe.getBoundingClientRect();$e&&Ke.clientX>$e.right-50&&(v.current.scrollLeft+=14),$e&&Ke.clientX<$e.left+50&&(v.current.scrollLeft-=14),Ke.clientY>window.innerHeight-90&&window.scrollBy(0,14),Ke.clientY<90&&window.scrollBy(0,-14)},De=Ke=>{window.removeEventListener("pointermove",oe),window.removeEventListener("pointerup",De),window.removeEventListener("pointercancel",De),document.documentElement.classList.remove("dragging");let{over:$e}=w.current;if(f(null),!(Ke.type!=="pointerup"||!$e)){if(K.exId)return P(K.exId,$e.dayId,$e.index);gs(s.id,qe=>{let at=N(qe.days,K.dayId),ot=N(qe.days,$e.dayId),nn=at.items.findIndex(An=>An.id===K.itemId),[Ht]=at.items.splice(nn,1);ot.items.splice(at===ot&&$e.index>nn?$e.index-1:$e.index,0,Ht)})}};window.addEventListener("pointermove",oe),window.addEventListener("pointerup",De),window.addEventListener("pointercancel",De)},k=U=>K=>{let ge=K.target.value;gs(s.id,oe=>{U==="name"?oe.name=ge.trim()||oe.name:U==="coachId"?oe.coachId=ge:U==="weeks"?oe.weeks=Math.max(1,Math.min(12,Math.round(Number(ge))||oe.weeks)):U==="progression"?oe.progression=Math.max(0,Math.min(10,Number(ge)||0)):oe.deload=K.target.checked})},B=()=>gs(s.id,(U,K)=>{let ge={id:Ce(K,"d"),name:`Séance ${"ABCDE"[U.days.length]}`,dow:U.days.length+1,items:[]};U.days.push(ge)}),W=async U=>{U.items.length&&!await gn({title:`Supprimer ${U.name}`,text:`Les ${U.items.length} exercices de cette séance sont retirés du programme.`})||Vt(`${U.name} supprimée.`,()=>gs(s.id,K=>{K.days=K.days.filter(ge=>ge.id!==U.id)}))},Z=()=>{be(U=>{U.messages.push({id:Ce(U,"x"),memberId:i.id,from:"coach",topic:"Programme",coachId:s.coachId,at:en(),read:!1,text:`Votre programme « ${s.name} » est à jour : ${s.days.length} séances, à retrouver dans « Ma séance ».`})}),_e(`${i.first} est prévenu dans son espace.`)},q=async()=>{await gn({title:"Supprimer le programme",text:`Le programme de ${i.first} est effacé. Les séances déjà cochées restent dans ses records.`})&&Vt("Programme supprimé.",()=>be(U=>{U.programs=U.programs.filter(K=>K.id!==s.id)}))};return b`<div class="page wide builder">
    <header class="page-head with-tools">
      <div><h1>Programme</h1><p class="dim">${i.goal}</p></div>
      <div class="tools">${$}
        <button class="btn" onClick=${Z}><${pe} name="send" size=${16} />Envoyer à ${i.first}</button>
        <button class="icon-btn" aria-label="Supprimer le programme" onClick=${q}><${pe} name="trash" size=${18} /></button>
      </div>
    </header>

    <div class="program-meta">
      <label class="wide-field"><span>Nom du programme</span><input class="input" value=${s.name} onChange=${k("name")} maxlength="60" /></label>
      <label><span>Coach</span><select class="input" value=${s.coachId} onChange=${k("coachId")}>${n.coaches.map(U=>b`<option value=${U.id}>${U.first} ${U.last}</option>`)}</select></label>
      <label><span>Semaines</span><input class="input" type="number" min="1" max="12" value=${s.weeks} onChange=${k("weeks")} /></label>
      <label><span>+ charge / sem. (%)</span><input class="input" type="number" min="0" max="10" step="0.5" value=${s.progression} onChange=${k("progression")} /></label>
      <label class="check-field"><input type="checkbox" checked=${s.deload} onChange=${k("deload")} /><span>Décharge en semaine 4</span></label>
    </div>

    ${n.cycles.some(U=>U.memberId===i.id)&&b`<section class="panel cycle-strip"><h3>Cycles de ${i.first}</h3><${Lo} state=${n} memberId=${i.id} /></section>`}

    <section class="weeks panel" aria-label="Progression semaine par semaine">
      <header class="panel-head"><h3>Progression</h3><span class="dim">Tonnage de la semaine ${S} : <b>${Ye(rd(s,S))} kg</b> · ${ff(s,S)} séries</span></header>
      <div class="week-bars" role="group" aria-label="Choisir la semaine">${I.map((U,K)=>b`<button aria-pressed=${S===K+1} class=${s.deload&&K===3?"deload":""} onClick=${()=>a(K+1)} aria-label=${`Semaine ${K+1}, ${Ye(U)} kg soulevés${s.deload&&K===3?", décharge":""}`}>
        <span><i style=${`height:${U/M*100}%`}></i></span><b>S${K+1}</b><small>${Ye(U/1e3,1)} t</small></button>`)}</div>
    </section>

    <div class="builder-grid">
      <aside class="panel lib-panel"><h3>Exercices</h3><p class="dim">Glissez vers une séance, ou <b>+</b> pour ${(A==null?void 0:A.name)||"la séance"}.</p>
        <${uv} onPick=${E} onDrag=${F} target=${A==null?void 0:A.name} /></aside>

      <div class="board-wrap">
        <div class="day-switch chips" role="group" aria-label="Séance affichée">${s.days.map(U=>b`<button aria-pressed=${U.id===(A==null?void 0:A.id)} onClick=${()=>l(U.id)}>${U.name} <small>${U.items.length}</small></button>`)}
          ${s.days.length<5&&b`<button class="add-day" onClick=${B} aria-label="Ajouter une séance">+</button>`}</div>
        <div class="board" ref=${v}>
          ${s.days.map(U=>{var K,ge;return b`<section class=${"day-card"+(U.id===(A==null?void 0:A.id)?" selected":"")+(((K=m==null?void 0:m.over)==null?void 0:K.dayId)===U.id?" over":"")} data-day=${U.id} key=${U.id} onPointerDown=${()=>l(U.id)}>
            <header>
              <input aria-label="Nom de la séance" value=${U.name} maxlength="24" onChange=${oe=>gs(s.id,De=>{N(De.days,U.id).name=oe.target.value.trim()||U.name})} />
              <small>≈ ${ys(U)} min</small>
              <button class="icon-btn" aria-label=${"Supprimer "+U.name} onClick=${()=>W(U)}><${pe} name="trash" size=${15} /></button>
            </header>
            <ol>
              ${U.items.map((oe,De)=>{var Ke;return b`${((Ke=m==null?void 0:m.over)==null?void 0:Ke.dayId)===U.id&&m.over.index===De&&b`<li class="drop-line" aria-hidden="true"></li>`}
                <${KS} key=${oe.id} program=${s} day=${U} item=${oe} index=${De} week=${S} onDrag=${F} shown=${x===oe.exId} onShow=${()=>p(oe.exId)} />`})}
              ${((ge=m==null?void 0:m.over)==null?void 0:ge.dayId)===U.id&&m.over.index===U.items.length&&b`<li class="drop-line" aria-hidden="true"></li>`}
            </ol>
            ${!U.items.length&&b`<p class="drop-hint">Déposez un exercice ici</p>`}
            <button class="btn ghost add-ex" onClick=${()=>u(U.id)}><${pe} name="plus" size=${16} />Ajouter un exercice</button>
          </section>`})}
          ${s.days.length<5&&b`<button class="day-add" onClick=${B}><${pe} name="plus" /><span>Ajouter une séance</span></button>`}
        </div>
      </div>

      <aside class="panel volume-panel">
        <div class="builder-demo"><${vi} move=${y.move} tempo=${.55} cue=${!1} />
          <p><b>${Ut(y)}</b><span>${y.cues[0]}</span></p></div>
        <h3>Volume, semaine ${S}</h3>
        <${ov} volume=${g} focus=${h} onFocus=${d} />
        <ul class="volume">${Object.entries(Qn).sort((U,K)=>g[K[0]]-g[U[0]]).map(([U,K])=>b`<li class=${h===U?"focus":""} onPointerEnter=${()=>d(U)} onPointerLeave=${()=>d(null)}>
          <span>${K}</span><span class="vbar"><i style=${`width:${Math.min(100,g[U]/24*100)}%;background:${mp(g[U])}`}></i></span><b>${Ye(g[U],1)}</b></li>`)}</ul>
        <p class="dim">Séries par semaine (muscle secondaire compté pour moitié). La zone marquée va de 10 à 20 séries, repère courant en renforcement.</p>
        ${Object.entries(g).some(([,U])=>U>20)&&b`<p><${_t} tone="warn">Plus de 20 séries : surveillez la récupération<//></p>`}
      </aside>
    </div>

    ${m&&b`<div class="drag-ghost" style=${`transform:translate(${m.x+12}px,${m.y+8}px)`}>${m.label}</div>`}
    ${c&&b`<${Tt} title=${"Ajouter à "+((le=N(s.days,c))==null?void 0:le.name)} onClose=${()=>u(null)}>
      <${uv} target=${(D=N(s.days,c))==null?void 0:D.name} onPick=${U=>{P(U,c),_e(`${Ut(St(U))} ajouté.`)}} />
      <div class="actions"><button class="btn" onClick=${()=>u(null)}>Terminé</button></div>
    <//>`}
  </div>`}var ZS,gp,JS,cv,gs,hv=Oe(()=>{gt();Dt();Xt();xt();ti();ct();yr();lv();Ki();Do();ZS=[...new Set(ei.map(n=>n.family))],gp={sets:[1,10],reps:[1,100],load:[0,400],rest:[0,600]},JS=[["Force, trois séances",[["squat","bench","row","plank"],["deadlift","ohp","pulldown","lunge"],["thrust","front","pushup","kbswing"]]],["Coureur, deux séances",[["sprint","bulgare","nordic","plank"],["tempo","calf","rdl","pallof"]]],["Reprise en douceur, deux séances",[["lunge","pushup","pulldown","pallof"],["thrust","facepull","calf","plank"]]]],cv=(n,e)=>{let t=St(e);return{id:Ce(n,"i"),exId:e,sets:t.sets,reps:t.reps,load:t.load,rest:t.rest}},gs=(n,e)=>be(t=>e(N(t.programs,n),t))});function pv({state:n,id:e}){var w;let[t,i]=z(""),[s,r]=z(""),[a,o]=z(""),[l,c]=z(.7),[u,h]=z(null),d=ei.filter($=>(!t||$.family===t)&&(!s||$.primary.includes(s)||$.secondary.includes(s))&&$.name.toLowerCase().includes(a.trim().toLowerCase())),m=St(e)||d[0]||ei[0],f=((w=n.exerciseNotes)==null?void 0:w[m.id])||"",x=n.programs.map($=>({p:$,m:N(n.members,$.memberId),item:$.days.flatMap(_=>_.items).find(_=>_.exId===m.id)})).filter($=>$.item&&$.m),p=n.members.map($=>({m:$,r:n.logs.some(_=>_.memberId===$.id)&&Bn(n,$.id).find(_=>_.exId===m.id)})).filter($=>$.r).sort(($,_)=>Xn(_.r.best,_.r.bestReps)-Xn($.r.best,$.r.bestReps)).slice(0,5),v=$=>{$.preventDefault(),be(_=>{_.exerciseNotes={..._.exerciseNotes,[m.id]:u.trim()}}),h(null)};return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Mouvements</h1><p class="dim">${ei.length} exercices du studio, démontrés et commentés.</p></div>
      <div class="tools"><input class="input auto" type="search" placeholder="Chercher un exercice" aria-label="Chercher un exercice" value=${a} onInput=${$=>o($.target.value)} />
        <select class="input auto" aria-label="Muscle" value=${s} onChange=${$=>r($.target.value)}><option value="">Tous les muscles</option>${Object.entries(Qn).map(([$,_])=>b`<option value=${$}>${_}</option>`)}</select></div></header>
    <div class="chips" role="group" aria-label="Famille"><button aria-pressed=${!t} onClick=${()=>i("")}>Toutes les familles</button>${QS.map($=>b`<button aria-pressed=${t===$} onClick=${()=>i($)}>${$} <small>${ei.filter(_=>_.family===$).length}</small></button>`)}</div>
    <div class="library-grid">
      <ul class="moves-grid">${d.map($=>b`<li key=${$.id}><button aria-pressed=${$.id===m.id} onClick=${()=>Te("/gestion/mouvements/"+$.id)}>
        <${bi} move=${$.move} muscles=${$.primary} /><b>${Ut($)}</b><small>${$.primary.map(_=>Qn[_]).join(", ")}</small></button></li>`)}
        ${!d.length&&b`<li class="span"><${yt} title="Aucun exercice">Retirez un filtre.<//></li>`}</ul>
      <section class="move-card">
        <${vi} move=${m.move} tempo=${l} />
        <div class="move-tools">
          <h2>${Ut(m)}</h2>
          <label class="range inline"><span>Vitesse <b>${Ye(l,1)}×</b></span><input type="range" min="0.1" max="1.2" step="0.1" value=${l} onInput=${$=>c(Number($.target.value))} /></label>
        </div>
        <div class="move-body">
          <div>
            <h4>Consignes</h4>
            <ol class="cues">${m.cues.map($=>b`<li>${$}</li>`)}</ol>
            <p><b>À éviter.</b> ${m.error}</p>
            <p><b>Respiration.</b> ${m.breath}</p>
            <h4>Mot du studio</h4>
            ${u===null?b`<p class=${f?"":"dim"}>${f||"Aucune remarque propre au studio."}</p><button class="btn link" onClick=${()=>h(f)}>${f?"Modifier":"Ajouter une remarque"}</button>`:b`<form class="stack" onSubmit=${v}><textarea class="input" rows="3" maxlength="300" aria-label="Remarque du studio" value=${u} onInput=${$=>h($.target.value)}></textarea><div class="actions start"><button class="btn small" type="submit">Enregistrer</button><button type="button" class="btn ghost small" onClick=${()=>h(null)}>Annuler</button></div></form>`}
          </div>
          <div>
            <h4>Au programme de ${x.length} membre${x.length>1?"s":""}</h4>
            <ul class="rows">${x.map(({m:$,item:_})=>b`<li><button onClick=${()=>Te("/gestion/programmes/"+$.id)}><${Lt} who=${$} size="small" /><span class="grow"><b>${Pe($)}</b><small>${_.sets} × ${_.reps}${_.load?` à ${Ye(_.load,1)} kg`:""}</small></span></button></li>`)}</ul>
            ${p.length>0&&b`<h4>Meilleures charges du studio</h4><ul class="rows plain">${p.map(({m:$,r:_})=>b`<li><span class="grow">${Pe($)}<small> · ${Je(_.bestDate)}</small></span><span class="num">${Ye(_.best,1)} kg × ${_.bestReps}</span></li>`)}</ul>`}
          </div>
        </div>
      </section>
    </div>
  </div>`}var QS,fv=Oe(()=>{gt();Dt();Ki();Xt();xt();ti();ct();yr();QS=[...new Set(ei.map(n=>n.family))]});function gv({state:n}){let[e,t]=z("revenue"),[i,s]=z(ne().slice(0,7)),[r,a]=z(null),o=ne(),l=g0(n,12),[,c,u]=mv.find(E=>E[0]===e),h=l.find(E=>E.month===i)||l.at(-1),d=l.slice(0,-1),m=dt(d,E=>E.revenue),f=dt(d,E=>{var T;return((T=E.last)==null?void 0:T.revenue)||0}),x=f?Math.round((m-f)/f*100):0,p=n.invoices.filter(E=>{var T;return(T=E.paidAt)==null?void 0:T.startsWith(i)}).sort((E,T)=>T.amount-E.amount),v=re(o,-365),w=v0(n,v),$=dt(w,E=>E.value)||1,_=Du(n,re(o,-90),o),S=b0(n),A=Bs(n),g=n.members.filter(E=>!E.former),y=n.members.filter(E=>E.former&&E.former.on>=v),I=g.filter(E=>E.since<v).length,M=I+y.filter(E=>E.since<v).length,P=()=>Ui("pilotage-kadran.csv",["Mois","Encaissé (€)","Même mois l’an passé (€)","Présences","Remplissage (%)","Arrivées","Départs"],l.map(E=>[E.month,(E.revenue/100).toFixed(2).replace(".",","),E.last?(E.last.revenue/100).toFixed(2).replace(".",","):"",E.visits,Math.round(E.fill*100),E.joined,E.left]));return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Pilotage</h1>
      <p class="lead-line">Sur les onze derniers mois pleins, <b>${Ue(m)}</b> encaissés, ${x>=0?"soit":"en recul de"} <b class=${x>=0?"up":"down"}>${x>=0?"+":""}${x} %</b> sur la même période un an plus tôt. ${g.length} membres actifs.</p></div>
      <div class="tools"><button class="btn ghost" onClick=${P}><${pe} name="download" size=${17} />Exporter</button></div></header>

    <section class="panel">
      <header class="panel-head"><h3>${c}, douze mois</h3><${Fi} label="Mesure" value=${e} onChange=${t} tabs=${mv.map(([E,T])=>[E,T])} /></header>
      <${Su} height=${250} label=${`${c} par mois`} picked=${i} onPick=${s} format=${u}
        items=${l.map(E=>({id:E.month,label:Tr(E.month+"-15"),title:Kn(E.month+"-15"),value:E[e],ghost:E.last?E.last[e]:0}))} />
      <p class="legend"><i class="now"></i> Cette année <i class="ghost"></i> L’an passé. Touchez un mois pour le détail${i===o.slice(0,7)?" ; le mois en cours n’est pas terminé":""}.</p>
    </section>

    <div class="pilot-grid">
      <section class="panel">
        <header class="panel-head"><h3>${Qe(Kn(h.month+"-15"))}</h3><button class="btn link" onClick=${()=>Te("/gestion/paiements")}>Toutes les factures</button></header>
        <dl class="facts2">
          <div><dt>Encaissé</dt><dd class="big">${Ue(h.revenue)}</dd></div><div><dt>Présences</dt><dd class="big">${h.visits}</dd></div>
          <div><dt>Cours tenus</dt><dd>${h.classes}</dd></div><div><dt>Remplissage</dt><dd>${Math.round(h.fill*100)} %</dd></div>
          <div><dt>Arrivées</dt><dd>${h.joined}</dd></div><div><dt>Départs</dt><dd>${h.left}</dd></div>
        </dl>
        <ul class="rows plain">${p.slice(0,6).map(E=>b`<li><button onClick=${()=>Te("/gestion/membres/"+E.memberId)}><span class="grow"><b>${Pe(N(n.members,E.memberId))}</b><small>${E.label}</small></span><span class="num">${Ue(E.amount)}</span></button></li>`)}</ul>
        ${p.length>6&&b`<p class="dim">et ${qn(p.length-6,"autre facture","autres factures")}.</p>`}
      </section>

      <section class="panel">
        <header class="panel-head"><h3>Remplissage par créneau</h3><span class="dim">douze semaines</span></header>
        <table class="heat"><thead><tr><th></th>${["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"].map(E=>b`<th>${E}</th>`)}</tr></thead>
          <tbody>${Po.map(([E],T)=>b`<tr><th scope="row">${E}</th>${S[T].map((F,k)=>{let B=F.seats?F.taken/F.seats:null;return b`<td>${B===null?"":b`<button style=${`--v:${Math.round(B*100)}%`} aria-label=${`${E}, ${["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"][k]} : ${Math.round(B*100)} % sur ${F.n} cours`} onClick=${()=>a([T,k])}>${Math.round(B*100)}</button>`}</td>`})}</tr>`)}</tbody></table>
        <p class="dim">${r?`${Po[r[0]][0]}, ${["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"][r[1]]} : ${S[r[0]][r[1]].taken} places prises sur ${S[r[0]][r[1]].seats}, ${S[r[0]][r[1]].n} cours.`:"En pourcentage des places. Touchez une case pour le détail."}</p>
      </section>

      <section class="panel">
        <header class="panel-head"><h3>Recettes par offre</h3><span class="dim">douze mois</span></header>
        <ul class="bars-h">${w.map(E=>b`<li><span>${E.label}</span><b class="num">${Ue(E.value)}</b><${Co} value=${E.value} max=${w[0].value} label=${`${Math.round(E.value/$*100)} %`} /><small>${Math.round(E.value/$*100)} %</small></li>`)}</ul>
        <h4>Fidélité</h4>
        <p><b class="big">${M?Math.round(I/M*100):100} %</b> des membres présents il y a un an sont toujours là.</p>
        <ul class="rows plain">${y.sort((E,T)=>T.former.on.localeCompare(E.former.on)).slice(0,4).map(E=>b`<li><button onClick=${()=>Te("/gestion/membres/"+E.id)}><span class="grow"><b>${Pe(E)}</b><small>${E.former.reason}</small></span><span class="dim num">${Xe(E.former.on)}</span></button></li>`)}</ul>
      </section>
    </div>

    <section class="panel">
      <header class="panel-head"><h3>Par coach, trois mois</h3><button class="btn link" onClick=${()=>Te("/gestion/equipe")}>Équipe et paie</button></header>
      <div class="scroll-x"><table class="data"><thead><tr><th>Coach</th><th class="r">Cours</th><th class="r">Heures</th><th class="r">Places prises</th><th>Remplissage</th><th class="r">Membres suivis</th></tr></thead>
        <tbody>${_.map(E=>b`<tr><th scope="row"><button class="who-cell" onClick=${()=>Te("/gestion/equipe/"+E.coach.id)}><${Lt} who=${E.coach} size="small" /><span>${E.coach.first} ${E.coach.last}</span></button></th>
          <td class="r">${E.classes}</td><td class="r">${Ye(E.hours)}</td><td class="r">${E.taken}</td><td><span class="meter-line"><${Co} value=${E.fill} label=${`${Math.round(E.fill*100)} %`} /><em>${Math.round(E.fill*100)} %</em></span></td><td class="r">${E.referents}</td></tr>`)}</tbody></table></div>
    </section>

    <section class="panel">
      <header class="panel-head"><h3>À relancer</h3><span class="dim">${A.length} situations</span></header>
      ${A.length?b`<table class="data stack-mobile"><thead><tr><th>Membre</th><th>Situation</th><th>Détail</th><th><span class="sr">Actions</span></th></tr></thead>
        <tbody>${A.slice(0,16).map(E=>{let T=ew[E.kind],F=n.messages.some(k=>k.memberId===E.m.id&&k.from==="studio"&&k.at.startsWith(o));return b`<tr key=${E.m.id+E.kind}><th scope="row"><button class="who-cell" onClick=${()=>Te("/gestion/membres/"+E.m.id)}><${Lt} who=${E.m} size="small" /><span>${Pe(E.m)}</span></button></th>
            <td><${_t} tone=${E.kind==="late"?"bad":E.kind==="slow"?"mute":"warn"}>${E.label}<//></td><td>${E.detail}</td>
            <td class="r">${E.kind==="late"||E.kind==="trial"?b`<button class="btn ghost small" onClick=${()=>Te("/gestion/membres/"+E.m.id)}>Ouvrir</button>`:b`<button class="btn ghost small" disabled=${F} onClick=${()=>Vu(n,[E.m.id],T)}>${F?"Message envoyé":"Envoyer un mot"}</button>`}</td></tr>`})}</tbody></table>`:b`<${yt} title="Personne à relancer">Tout le monde est venu et à jour.<//>`}
    </section>
  </div>`}var mv,ew,vv=Oe(()=>{gt();Dt();ps();xt();Mr();ct();Qi();mv=[["revenue","Encaissements",n=>Ye(n/100)+" €"],["visits","Présences",n=>Ye(n)],["fill","Remplissage",n=>Math.round(n*100)+" %"],["joined","Arrivées",n=>Ye(n)]],ew={away:"absent",slow:"absent",low:"low",trial:"welcome",late:"remind"}});function tw({plan:n,onClose:e}){let[t,i]=z(n?{...n,price:String(n.price/100).replace(".",",")}:{name:"",kind:"carnet",price:"",credits:10,validity:180,perWeek:2,note:""}),[s,r]=z(""),a=l=>c=>i({...t,[l]:c.target.value});return b`<${Tt} title=${n?"Modifier la formule":"Nouvelle formule"} onClose=${e}>
    <form class="stack" onSubmit=${l=>{l.preventDefault();let c=Math.round(Number(String(t.price).replace(",","."))*100),u={...t,name:t.name.trim(),price:c,credits:Number(t.credits),validity:Number(t.validity),perWeek:Number(t.perWeek)};if(!u.name)return r("Donnez un nom à la formule.");if(!(c>=0&&c<=2e5)||c===0&&t.id!=="essai")return r("Indiquez un prix entre 1 € et 2 000 €.");if(u.kind==="carnet"&&!(Number.isInteger(u.credits)&&u.credits>=1&&u.credits<=100&&u.validity>=7))return r("Un carnet a entre 1 et 100 séances et au moins 7 jours de validité.");if(u.kind==="abo"&&!(Number.isInteger(u.perWeek)&&u.perWeek>=0&&u.perWeek<=7))return r("Séances par semaine : de 0 (illimité) à 7.");be(h=>{u.id?Object.assign(N(h.plans,u.id),u):h.plans.push({...u,id:Ce(h,"pl")})}),_e("Formule enregistrée. Les factures déjà émises ne changent pas."),e()}} noValidate>
      <${fe} label="Nom"><input value=${t.name} onInput=${a("name")} maxlength="50" /><//>
      <div class="row2">
        <${fe} label="Type"><select value=${t.kind} disabled=${!!n} onChange=${a("kind")}><option value="carnet">Carnet de séances</option><option value="abo">Abonnement mensuel</option></select><//>
        <${fe} label="Prix TTC (€)"><input inputmode="decimal" value=${t.price} onInput=${a("price")} /><//>
      </div>
      ${t.kind==="carnet"?b`<div class="row2"><${fe} label="Nombre de séances"><input type="number" min="1" value=${t.credits} onInput=${a("credits")} /><//><${fe} label="Validité (jours)"><input type="number" min="7" value=${t.validity} onInput=${a("validity")} /><//></div>`:b`<${fe} label="Séances par semaine" hint="0 pour illimité."><input type="number" min="0" max="7" value=${t.perWeek} onInput=${a("perWeek")} /><//>`}
      <${fe} label="Phrase sur le site"><input value=${t.note} onInput=${a("note")} maxlength="90" /><//>
      ${s&&b`<p class="form-error" role="alert">${s}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  <//>`}function bv({state:n}){let[e,t]=z(void 0),[i,s]=z(null),r=f=>n.memberships.filter(x=>x.planId===f),a=f=>{Vt(f.hidden?"Formule remise en vente.":"Formule retirée de la vente.",()=>be(x=>{N(x.plans,f.id).hidden=!f.hidden}))},o=async f=>{await gn({title:`Supprimer « ${f.name} »`,text:"Aucun membre ne l’a jamais prise : elle disparaît définitivement."})&&Vt("Formule supprimée.",()=>be(x=>{x.plans=x.plans.filter(p=>p.id!==f.id)}))},l=ne(),c=n.invoices.filter(f=>f.paidAt&&f.paidAt>=re(l,-365)),u=n.plans.map(f=>{let x=n.members.filter(v=>!v.former&&ni(n,v.id).some(w=>w.planId===f.id)),p=dt(c.filter(v=>v.label===f.name),v=>v.amount);return{p:f,members:x,revenue:p,sold:r(f.id).filter(v=>v.start>=re(l,-365)).length}}),h=Math.max(1,...u.map(f=>f.revenue)),d=u.find(f=>f.p.id===i)||u.find(f=>f.p.id==="a2")||u[0],m=dt(u.filter(f=>f.p.kind==="abo"),f=>f.members.length*f.p.price);return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Formules</h1><p class="dim">Ce qui est en vente s’affiche sur le site. Les abonnements en cours représentent ${Ue(m)} par mois.</p></div>
      <div class="tools"><button class="btn" onClick=${()=>t(null)}><${pe} name="plus" size=${17} />Nouvelle formule</button></div></header>
    <div class="plans-grid">
      <ul class="plan-list">${u.map(({p:f,members:x,revenue:p,sold:v})=>b`<li class=${"panel"+(d.p.id===f.id?" on":"")} key=${f.id}>
        <header><button class="plan-name" aria-pressed=${d.p.id===f.id} onClick=${()=>s(f.id)}><h2>${f.name}</h2><p>${f.kind==="abo"?f.perWeek?`${f.perWeek} séances par semaine`:"séances illimitées":`${f.credits} séance${f.credits>1?"s":""}, valable ${f.validity} jours`}</p></button>
          ${f.hidden&&b`<${_t} tone="warn">hors vente<//>`}
          <b class="price">${f.price?Ue(f.price):"offerte"}${f.kind==="abo"?b`<small> / mois</small>`:""}</b></header>
        <p>${f.note}</p>
        <dl class="facts3"><div><dt>Membres en cours</dt><dd>${x.length}</dd></div><div><dt>Ventes sur un an</dt><dd>${v}</dd></div><div><dt>Encaissé sur un an</dt><dd>${Ue(p)}</dd></div></dl>
        <span class="meter" role="img" aria-label="Poids dans les recettes"><i style=${`width:${p/h*100}%`}></i></span>
        <span class="row-actions">
          <button class="btn ghost small" onClick=${()=>t(f)}>Modifier</button>
          ${f.id!=="essai"&&b`<button class="btn ghost small" onClick=${()=>a(f)}>${f.hidden?"Remettre en vente":"Retirer de la vente"}</button>`}
          ${f.id!=="essai"&&!r(f.id).length&&b`<button class="icon-btn" aria-label=${"Supprimer "+f.name} onClick=${()=>o(f)}><${pe} name="trash" size=${16} /></button>`}
        </span></li>`)}</ul>
      <aside class="panel">
        <header class="panel-head"><h3>${d.p.name}</h3><span class="dim">${d.members.length} en cours</span></header>
        ${d.p.price>0&&d.p.kind==="carnet"&&b`<p class="dim">Soit ${Ue(Math.round(d.p.price/d.p.credits))} la séance.</p>`}
        <ul class="rows scroll">${d.members.sort((f,x)=>f.last.localeCompare(x.last)).map(f=>b`<li><button onClick=${()=>Te("/gestion/membres/"+f.id)}><${Lt} who=${f} size="small" /><span class="grow"><b>${Pe(f)}</b><small>${f.goal}</small></span></button></li>`)}</ul>
        ${!d.members.length&&b`<p class="dim">Personne sur cette formule pour l’instant.</p>`}
      </aside>
    </div>
    ${e!==void 0&&b`<${tw} plan=${e} onClose=${()=>t(void 0)} />`}
  </div>`}var xv=Oe(()=>{gt();Dt();Xt();xt();ct()});function nw({coach:n,onClose:e}){let[t,i]=z({...n}),[s,r]=z(""),a=l=>c=>i({...t,[l]:c.target.value});return b`<${Tt} title="Modifier la fiche coach" onClose=${e}>
    <form class="stack" onSubmit=${l=>{if(l.preventDefault(),!t.first.trim()||!t.last.trim()||!t.field.trim())return r("Prénom, nom et spécialité sont obligatoires.");be(c=>Object.assign(N(c.coaches,t.id),t)),_e("Fiche enregistrée. Le site affiche la mise à jour."),e()}}>
      <div class="row2"><${fe} label="Prénom"><input value=${t.first} onInput=${a("first")} maxlength="40" /><//><${fe} label="Nom"><input value=${t.last} onInput=${a("last")} maxlength="40" /><//></div>
      <${fe} label="Spécialité"><input value=${t.field} onInput=${a("field")} maxlength="60" /><//>
      <${fe} label="Téléphone"><input value=${t.phone} onInput=${a("phone")} maxlength="20" /><//>
      <${fe} label="Présentation sur le site"><textarea rows="4" value=${t.bio} onInput=${a("bio")} maxlength="300"></textarea><//>
      ${s&&b`<p class="form-error" role="alert">${s}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  <//>`}function iw({coach:n}){let e=It("07:00"),t=It("21:00"),[i,s]=z({day:"1",from:"07:00",to:"12:00"}),r=a=>{if(a.preventDefault(),It(i.to)<=It(i.from))return _e("La fin doit suivre le début.",{error:!0});let o=Number(i.day);be(l=>{let c=N(l.coaches,n.id);c.avail=[...c.avail.filter(u=>u[0]!==o),[o,i.from,i.to]].sort((u,h)=>u[0]-h[0])}),_e("Disponibilité enregistrée.")};return b`<section class="panel">
    <h3>Disponibilités habituelles</h3>
    <ul class="avail">${_v.map((a,o)=>{let l=n.avail.find(c=>c[0]===o+1);return b`<li><span>${a}</span><div>${l&&b`<i style=${`left:${(It(l[1])-e)/(t-e)*100}%;width:${(It(l[2])-It(l[1]))/(t-e)*100}%`}></i>`}</div>
        <em>${l?`${Ve(l[1])} – ${Ve(l[2])}`:"repos"}</em>${l?b`<button class="icon-btn" aria-label=${`Retirer ${a}`} onClick=${()=>be(c=>{let u=N(c.coaches,n.id);u.avail=u.avail.filter(h=>h[0]!==o+1)})}><${pe} name="close" size=${14} /></button>`:b`<span></span>`}</li>`})}</ul>
    <form class="avail-form" onSubmit=${r}>
      <label class="field"><span>Jour</span><select value=${i.day} onChange=${a=>s({...i,day:a.target.value})}>${_v.map((a,o)=>b`<option value=${String(o+1)}>${a}</option>`)}</select></label>
      <label class="field"><span>De</span><input type="time" step="900" value=${i.from} onInput=${a=>s({...i,from:a.target.value})} /></label>
      <label class="field"><span>À</span><input type="time" step="900" value=${i.to} onInput=${a=>s({...i,to:a.target.value})} /></label>
      <button class="btn ghost" type="submit">Enregistrer</button>
    </form>
  </section>`}function vp({state:n,id:e}){let t=N(n.coaches,e)||n.coaches[0],[i,s]=z(bt(ne())),[r,a]=z(ne().slice(0,7)),[o,l]=z(!1),[c,u]=z(null),[h,d]=z(null),[m,f]=z({from:"",to:"",reason:""}),x=ne(),p=Array.from({length:7},(E,T)=>re(i,T)),v=Bt(n.sessions.filter(E=>E.coachId===t.id&&E.date>=i&&E.date<=p[6])),w=[-2,-1,0,1].map(E=>Rt(x.slice(0,8)+"01",E).slice(0,7)),$=re(Rt(r+"-01",1),-1),_=Du(n,r+"-01",r>=x.slice(0,7)?re(x,-1):$).find(E=>E.coach.id===t.id).classes,S=n.sessions.filter(E=>E.coachId===t.id&&E.date>=x&&E.date.startsWith(r)).length,A=[...(t.leaves||[]).map(([E,T,F])=>({from:re(n.seededOn,E),to:re(n.seededOn,T),reason:F})),...t.away||[]].sort((E,T)=>E.from.localeCompare(T.from)),g=n.tasks.filter(E=>E.coachId===t.id).sort((E,T)=>(E.done?1:0)-(T.done?1:0)||E.due.localeCompare(T.due)),y=n.members.filter(E=>E.coachId===t.id&&!E.former).sort((E,T)=>E.last.localeCompare(T.last)),I=E=>n.sessions.filter(T=>T.coachId===t.id&&T.date>=E.from&&T.date<=E.to&&T.date>=x),M=E=>{if(E.preventDefault(),!m.from||!m.to||m.to<m.from||m.from<x)return _e("Choisissez une période à venir, fin après le début.",{error:!0});be(T=>{let F=N(T.coaches,t.id);F.away=[...F.away||[],{...m,reason:m.reason.trim()||"Absence"}]}),f({from:"",to:"",reason:""}),_e("Absence posée.")},P=(E,T)=>{if(n.sessions.some(k=>k.id!==E.id&&k.coachId===T&&k.date===E.date&&It(k.time)<It(E.time)+E.dur&&It(E.time)<It(k.time)+k.dur))return _e(`${N(n.coaches,T).first} anime déjà un cours à cette heure.`,{error:!0});be(k=>{N(k.sessions,E.id).coachId=T}),_e(`Cours confié à ${N(n.coaches,T).first}.`)};return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Équipe</h1><p class="dim">Quatre coachs, ${n.sessions.filter(E=>bt(E.date)===bt(x)).length} cours cette semaine.</p></div>
      <${Fi} label="Coach" value=${t.id} onChange=${E=>Te("/gestion/equipe/"+E)} tabs=${n.coaches.map(E=>[E.id,E.first])} /></header>
    <section class="panel coach-banner">
      <${Lt} who=${t} size="large" />
      <div class="grow"><h2>${t.first} ${t.last}</h2><p>${t.field} · ${t.diploma}</p><p class="dim">${t.phone} · ${t.email} · au studio depuis le ${Pt(t.since).split(" ").slice(1).join(" ")} ${t.since.slice(0,4)}</p></div>
      <button class="btn ghost" onClick=${()=>l(!0)}><${pe} name="edit" size=${16} />Modifier la fiche</button>
    </section>

    <section class="panel">
      <header class="panel-head"><h3>Semaine du ${Je(i)}</h3><div class="pager">
        <button class="icon-btn" aria-label="Semaine précédente" onClick=${()=>s(re(i,-7))}><${pe} name="left" /></button>
        <button class="btn ghost small" onClick=${()=>s(bt(x))}>Cette semaine</button>
        <button class="icon-btn" aria-label="Semaine suivante" onClick=${()=>s(re(i,7))}><${pe} name="right" /></button></div></header>
      <div class="coach-week">${p.map(E=>b`<div class=${E===x?"today":""}><small>${Qe(hi(E))} ${Number(E.slice(8))}</small>
        ${v.filter(T=>T.date===E).map(T=>b`<button class=${kt(T)?"past":""} onClick=${()=>u(T.id)}><b>${Ve(T.time)}</b><em>${N(n.types,T.typeId).name} · ${an(n,T.id).length}/${T.capacity}</em></button>`)}
        ${!v.some(T=>T.date===E)&&b`<span class="rest-day">repos</span>`}</div>`)}</div>
    </section>

    <div class="team-grid">
      <section class="panel">
        <header class="panel-head"><h3>Paie</h3><select class="input auto" aria-label="Mois" value=${r} onChange=${E=>a(E.target.value)}>${w.map(E=>b`<option value=${E}>${Qe(Kn(E+"-15"))}</option>`)}</select></header>
        <table class="data keep"><tbody>
          <tr><th scope="row">Fixe mensuel</th><td class="r">${Ue(t.base)}</td></tr>
          <tr><th scope="row">${_} cours tenus × ${Ue(t.rate)}</th><td class="r">${Ue(_*t.rate)}</td></tr>
          ${S>0&&b`<tr><th scope="row">${S} cours encore prévus × ${Ue(t.rate)}</th><td class="r">${Ue(S*t.rate)}</td></tr>`}
          <tr class="total"><th scope="row">${S?"Prévision du mois":"Brut du mois"}</th><td class="r">${Ue(x0(t,_+S))}</td></tr>
        </tbody></table>
        <p class="dim">Montants bruts indicatifs, hors charges.</p>
      </section>
      <${iw} coach=${t} key=${t.id} />
      <section class="panel">
        <h3>Absences</h3>
        <ul class="leaves">${A.map(E=>{let T=I(E);return b`<li><b>${Je(E.from)} – ${Je(E.to)}</b><span>${E.reason}</span>
          ${T.length>0&&b`<details><summary>${T.length} cours à réaffecter</summary><ul>${T.slice(0,8).map(F=>b`<li><span>${Qe(Je(F.date))}, ${Ve(F.time)} ${N(n.types,F.typeId).name}</span>
            <select class="input auto" aria-label=${`Remplaçant le ${Je(F.date)} à ${Ve(F.time)}`} value="" onChange=${k=>k.target.value&&P(F,k.target.value)}><option value="">Confier à…</option>${n.coaches.filter(k=>k.id!==t.id).map(k=>b`<option value=${k.id}>${k.first}</option>`)}</select></li>`)}</ul></details>`}</li>`})}</ul>
        ${!A.length&&b`<p class="dim">Aucune absence posée.</p>`}
        <form class="stack" onSubmit=${M} noValidate>
          <div class="row2"><${fe} label="Du"><input type="date" min=${x} value=${m.from} onInput=${E=>f({...m,from:E.target.value})} /><//><${fe} label="Au"><input type="date" min=${x} value=${m.to} onInput=${E=>f({...m,to:E.target.value})} /><//></div>
          <${fe} label="Motif"><input value=${m.reason} maxlength="60" onInput=${E=>f({...m,reason:E.target.value})} /><//>
          <button class="btn ghost" type="submit">Poser l’absence</button>
        </form>
      </section>
      <section class="panel">
        <h3>Ses tâches</h3>
        <ul class="tasks">${g.map(E=>b`<li class=${E.done?"done":""}><label><input type="checkbox" checked=${!!E.done} onChange=${()=>ya(E.id)} /><span><b>${E.title}</b><small class=${!E.done&&E.due<x?"late":""}>${E.done?"fait":rn(E.due)}${E.memberId&&N(n.members,E.memberId)?" · "+Pe(N(n.members,E.memberId)):""}</small></span></label></li>`)}</ul>
        ${!g.length&&b`<p class="dim">Rien en attente.</p>`}
      </section>
      <section class="panel span">
        <header class="panel-head"><h3>Membres suivis</h3><span class="dim">${y.length}</span></header>
        <ul class="people-grid">${y.map(E=>b`<li><button onClick=${()=>Te("/gestion/membres/"+E.id)}><${Lt} who=${E} size="small" /><span><b>${Pe(E)}</b><small>${E.goal}</small></span></button></li>`)}</ul>
      </section>
    </div>
    ${o&&b`<${nw} coach=${t} onClose=${()=>l(!1)} />`}
    ${c&&!h&&b`<${Ma} state=${n} id=${c} onClose=${()=>u(null)} onEdit=${d} />`}
    ${h&&b`<${Sa} state=${n} session=${h} onClose=${()=>d(null)} />`}
  </div>`}var _v,yv=Oe(()=>{gt();Dt();Xt();xt();Mr();ct();Gu();Qi();_v=["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"]});function sw({onClose:n}){let[e,t]=z({name:"",zone:"Le plateau",qty:1,every:180}),[i,s]=z("");return b`<${Tt} title="Nouveau matériel" onClose=${n}>
    <form class="stack" onSubmit=${a=>{if(a.preventDefault(),!e.name.trim()||!(Number(e.qty)>=1))return s("Un nom et une quantité d’au moins 1 sont nécessaires.");be(o=>{o.equipment.push({id:Ce(o,"e"),name:e.name.trim(),zone:e.zone,qty:Number(e.qty),status:"ok",checked:ne(),next:re(ne(),Number(e.every)),note:"",history:[{date:ne(),text:"Mise en service."}]})}),_e("Matériel ajouté."),n()}} noValidate>
      <${fe} label="Désignation"><input value=${e.name} maxlength="60" onInput=${a=>t({...e,name:a.target.value})} /><//>
      <div class="row3"><${fe} label="Zone"><select value=${e.zone} onChange=${a=>t({...e,zone:a.target.value})}>${["Le plateau","La salle noire","La piste","Accueil"].map(a=>b`<option value=${a}>${a}</option>`)}</select><//>
        <${fe} label="Quantité"><input type="number" min="1" value=${e.qty} onInput=${a=>t({...e,qty:a.target.value})} /><//>
        <${fe} label="Contrôle"><select value=${e.every} onChange=${a=>t({...e,every:a.target.value})}><option value="90">tous les 3 mois</option><option value="180">tous les 6 mois</option><option value="365">chaque année</option></select><//></div>
      ${i&&b`<p class="form-error" role="alert">${i}</p>`}
      <div class="actions"><button type="button" class="btn ghost" onClick=${n}>Annuler</button><button class="btn" type="submit">Ajouter</button></div>
    </form>
  <//>`}function Mv({state:n,id:e}){let[t,i]=z(""),[s,r]=z(""),[a,o]=z(""),[l,c]=z(!1),u=ne(),h=p=>p.next<u,d=n.equipment.filter(p=>(!s||p.zone===s)&&(!t||(t==="due"?p.next<=re(u,14):p.status===t))).sort((p,v)=>({out:0,watch:1,ok:2})[p.status]-{out:0,watch:1,ok:2}[v.status]||p.next.localeCompare(v.next)),m=N(n.equipment,e)||d[0],f=(p,v,w)=>Vt(p,()=>be($=>{let _=N($.equipment,m.id);Object.assign(_,v),_.history=[{date:u,text:w},..._.history],si($,"gear",`${_.name} : ${w}`)})),x=p=>{if(!a.trim())return _e("Décrivez ce que vous avez constaté.",{error:!0});f(p==="out"?"Matériel mis hors service.":"Signalement enregistré.",{status:p,note:a.trim()},a.trim()),o("")};return b`<div class="page wide">
    <header class="page-head with-tools"><div><h1>Matériel</h1><p class="dim">${n.equipment.filter(p=>p.status==="out").length} hors service, ${n.equipment.filter(p=>p.next<=re(u,14)).length} contrôles à faire sous quinze jours.</p></div>
      <div class="tools"><button class="btn ghost" onClick=${()=>Ui("materiel-kadran.csv",["Désignation","Zone","Quantité","État","Dernier contrôle","Prochain contrôle","Remarque"],d.map(p=>[p.name,p.zone,p.qty,Bo[p.status][1],Xe(p.checked),Xe(p.next),p.note]))}><${pe} name="download" size=${17} />Exporter</button>
        <button class="btn" onClick=${()=>c(!0)}><${pe} name="plus" size=${17} />Ajouter</button></div></header>
    <div class="chips" role="group" aria-label="Filtre">
      ${[["","Tout"],["out","Hors service"],["watch","À surveiller"],["due","Contrôle proche"],["ok","En service"]].map(([p,v])=>b`<button aria-pressed=${t===p} onClick=${()=>i(p)}>${v}</button>`)}
      <select class="input auto" aria-label="Zone" value=${s} onChange=${p=>r(p.target.value)}><option value="">Toutes les zones</option>${[...new Set(n.equipment.map(p=>p.zone))].map(p=>b`<option value=${p}>${p}</option>`)}</select>
    </div>
    <div class="gear-grid">
      ${d.length?b`<table class="grid-table gear"><thead><tr><th>Désignation</th><th>Zone</th><th>Qté</th><th>Prochain contrôle</th><th>État</th></tr></thead>
        <tbody>${d.map(p=>b`<tr class=${(m==null?void 0:m.id)===p.id?"on":""} key=${p.id}><td class="name-col"><button onClick=${()=>Te("/gestion/materiel/"+p.id)}><b>${p.name}</b></button></td><td class="opt">${p.zone}</td><td class="opt num">${p.qty}</td>
          <td class=${"num opt"+(h(p)?" late":"")}>${Xe(p.next)}</td><td><${_t} tone=${Bo[p.status][0]}>${Bo[p.status][1]}<//></td></tr>`)}</tbody></table>`:b`<${yt} title="Rien à montrer">Retirez un filtre.<//>`}
      ${m&&b`<section class="panel">
        <header class="panel-head"><h3>${m.name}</h3><${_t} tone=${Bo[m.status][0]}>${Bo[m.status][1]}<//></header>
        <dl class="facts2"><div><dt>Zone</dt><dd>${m.zone}</dd></div><div><dt>Quantité</dt><dd>${m.qty}</dd></div><div><dt>Dernier contrôle</dt><dd>${Xe(m.checked)}</dd></div><div><dt>Prochain contrôle</dt><dd class=${h(m)?"late":""}>${Xe(m.next)}</dd></div></dl>
        ${m.note&&b`<blockquote>${m.note}</blockquote>`}
        <label class="field"><span>Constat</span><textarea rows="2" maxlength="200" value=${a} onInput=${p=>o(p.target.value)}></textarea></label>
        <div class="actions start">
          <button class="btn ghost small" onClick=${()=>x("watch")}>Signaler</button>
          <button class="btn ghost small" onClick=${()=>x("out")}>Mettre hors service</button>
          <button class="btn small" onClick=${()=>f("Contrôle enregistré.",{status:"ok",checked:u,next:re(u,180),note:""},a.trim()||"Contrôlé, remis en service.")}>Contrôle fait</button>
        </div>
        <h4>Historique</h4>
        <ul class="rows plain">${m.history.map(p=>b`<li><span class="grow">${p.text}</span><span class="dim num">${Xe(p.date)}</span></li>`)}</ul>
      </section>`}
    </div>
    ${l&&b`<${sw} onClose=${()=>c(!1)} />`}
  </div>`}var Bo,Sv=Oe(()=>{gt();Dt();Xt();xt();ct();Bo={ok:["ok","En service"],watch:["warn","À surveiller"],out:["bad","Hors service"]}});function rw({state:n}){let[e,t]=z(n.templates[0].id),i=N(n.templates,e)||n.templates[0],[s,r]=z(null),a=s&&s.id===i.id?s:i,o={prenom:"Léa",seance:"Force du jeudi à 18 h 30",coach:"Inès",formule:"Abonnement 2 par semaine",facture:"F-0000",montant:"139 €",reste:"2 séances"},l=a.body.replace(/\{(\w+)\}/g,(m,f)=>o[f]??m),c=[...a.body.matchAll(/\{(\w+)\}/g)].map(m=>m[1]).filter(m=>!(m in o)),u=m=>{if(m.preventDefault(),!a.name.trim()||!a.body.trim())return _e("Nom et texte sont nécessaires.",{error:!0});if(c.length)return _e(`Champ inconnu : {${c[0]}}.`,{error:!0});be(f=>Object.assign(N(f.templates,a.id),{name:a.name.trim(),topic:a.topic.trim()||"Studio",body:a.body.trim()})),r(null),_e("Modèle enregistré : les prochains messages l’utilisent.")},h=()=>{let m=be(f=>{let x=Ce(f,"tp");return f.templates.push({id:x,name:"Nouveau modèle",topic:"Studio",body:"Bonjour {prenom}, "}),x});t(m),r(null)},d=m=>f=>r({...a,[m]:f.target.value});return b`<section class="panel span">
    <header class="panel-head"><h3>Modèles de messages</h3><button class="btn ghost small" onClick=${h}><${pe} name="plus" size=${15} />Nouveau modèle</button></header>
    <div class="split-tpl">
      <ul class="picker">${n.templates.map(m=>b`<li><button aria-pressed=${m.id===i.id} onClick=${()=>{t(m.id),r(null)}}><b>${m.name}</b><small>${m.topic}</small></button></li>`)}</ul>
      <form class="stack" onSubmit=${u} noValidate>
        <div class="row2"><${fe} label="Nom du modèle"><input value=${a.name} maxlength="50" onInput=${d("name")} /><//><${fe} label="Sujet du fil"><input value=${a.topic} maxlength="50" onInput=${d("topic")} /><//></div>
        <${fe} label="Texte" hint=${"Champs disponibles : "+Object.keys(o).map(m=>`{${m}}`).join(" ")}><textarea rows="5" maxlength="600" value=${a.body} onInput=${d("body")}></textarea><//>
        <div class="preview"><span>Aperçu</span><p>${l}</p></div>
        <div class="actions start"><button class="btn" type="submit" disabled=${!s}>Enregistrer</button>
          ${i.id.startsWith("tp")&&b`<button type="button" class="btn link danger-link" onClick=${()=>{Vt("Modèle supprimé.",()=>be(m=>{m.templates=m.templates.filter(f=>f.id!==i.id)})),t(n.templates[0].id)}}>Supprimer</button>`}</div>
      </form>
    </div>
  </section>`}function wv({state:n}){let e=n.settings,[t,i]=z({...e,monthlyGoal:e.monthlyGoal/100}),[s,r]=z(""),a=l=>{l.preventDefault();for(let[c,u,,h,d]of bp){let m=Number(t[c]);if(!(Number.isInteger(m)&&m>=h&&m<=d))return r(`${u} : un entier entre ${h} et ${d}.`)}if(!t.address.trim()||t.phone.replace(/\D/g,"").length<10)return r("Adresse et téléphone du studio sont nécessaires.");r(""),be(c=>{c.settings={...c.settings,...Object.fromEntries(bp.map(([u])=>[u,Number(t[u])])),monthlyGoal:Number(t.monthlyGoal)*100,address:t.address.trim(),phone:t.phone.trim(),email:t.email.trim()}}),_e("Réglages enregistrés.")},o=()=>Ui("factures-kadran.csv",["Numéro","Émise","Échéance","Membre","Objet","HT (€)","TVA (€)","TTC (€)","Statut","Réglée le","Moyen"],n.invoices.map(l=>{let c=_s(l.amount),u=h=>(h/100).toFixed(2).replace(".",",");return[l.number,Xe(l.issued),Xe(l.due),Pe(N(n.members,l.memberId)),l.label,u(c.ht),u(c.tva),u(c.ttc),Er[qt(l)],l.paidAt?Xe(l.paidAt):"",l.method||""]}));return b`<div class="page">
    <header class="page-head"><h1>Réglages</h1><p class="dim">Chaque réglage a un effet visible ailleurs dans la démonstration.</p></header>
    <div class="settings-grid">
      <form class="panel" onSubmit=${a} noValidate>
        <h3>Règles du studio</h3>
        ${bp.map(([l,c,u,h,d,m])=>b`<label class="rule-row"><span><b>${c}</b><small>${m}</small></span><input class="input" type="number" min=${h} max=${d} value=${t[l]} onInput=${f=>i({...t,[l]:f.target.value})} /><em>${u}</em></label>`)}
        <h3>Coordonnées</h3>
        <${fe} label="Adresse"><input value=${t.address} maxlength="80" onInput=${l=>i({...t,address:l.target.value})} /><//>
        <div class="row2"><${fe} label="Téléphone"><input value=${t.phone} maxlength="20" onInput=${l=>i({...t,phone:l.target.value})} /><//><${fe} label="E-mail"><input type="email" value=${t.email} maxlength="60" onInput=${l=>i({...t,email:l.target.value})} /><//></div>
        ${s&&b`<p class="form-error" role="alert">${s}</p>`}
        <button class="btn" type="submit">Enregistrer les réglages</button>
      </form>
      <section class="panel">
        <h3>Données</h3>
        <p>Les factures s’exportent au format CSV pour le comptable.</p>
        <button class="btn ghost" onClick=${o}><${pe} name="download" size=${17} />Exporter les ${n.invoices.length} factures</button>
        <p class="dim">Tout est enregistré dans ce navigateur, rien n’est envoyé.</p>
        <button class="btn ghost" onClick=${vd}><${pe} name="reset" size=${17} />Réinitialiser la démonstration</button>
      </section>
      <${rw} state=${n} />
    </div>
  </div>`}var bp,Tv=Oe(()=>{gt();Dt();Xt();xt();ct();Fa();bp=[["cancelHours","Délai d’annulation sans frais","heures",0,72,"S’applique aux réservations de l’espace membre."],["inactiveDays","Membre « absent » après","jours sans venir",7,120,"Alimente les relances du pilotage et de l’accueil."],["lowCredits","Carnet « bientôt fini » à partir de","séances restantes",1,10,"Signalé à l’équipe et dans l’annuaire."],["monthlyGoal","Objectif d’encaissement mensuel","€",500,1e5,"Jauge de l’accueil."]]});var Ev={};Go(Ev,{Gestion:()=>aw,NAV:()=>Uo});function aw({view:n="jour",id:e}){let t=Ir(),[i,s]=z(!1),[r,a]=z(!1),o=n==="coachs"?"equipe":n,l=Av[o]?o:"jour",c={demandes:t.requests.filter(f=>f.status==="new").length,paiements:t.invoices.filter(f=>qt(f)==="late").length,messages:ll(t,"studio"),materiel:t.equipment.filter(f=>f.status==="out").length},u=Wu.find(f=>f[0]===l)[1];mt(()=>{document.title=`${u} · Gestion Studio Kadran`},[l]),mt(()=>{s(!1),a(!1),window.scrollTo(0,0)},[l,e]),mt(()=>{let f=x=>{var p;((x.metaKey||x.ctrlKey)&&x.key.toLowerCase()==="k"||x.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test((p=document.activeElement)==null?void 0:p.tagName)&&!document.querySelector(".modal"))&&(x.preventDefault(),a(!0))};return document.addEventListener("keydown",f),()=>document.removeEventListener("keydown",f)},[]);let h=([f,x,p])=>b`<button aria-current=${l===f?"page":null} onClick=${()=>Te("/gestion/"+f)}>
    <${pe} name=${p} /><span>${x}</span>${c[f]?b`<i class="count" aria-label=${`${c[f]} à traiter`}>${c[f]}</i>`:null}
  </button>`,d=l==="membres"&&e?sv:Av[l],m=Wu.filter(f=>!qu.includes(f[0])).reduce((f,[x])=>f+(c[x]||0),0);return b`<div class="app gestion">
    <aside class="sidebar">
      <button class="brand" onClick=${()=>Te("/")} aria-label="Retour au site"><${Ms} /></button>
      <button class="search-open" onClick=${()=>a(!0)}><${pe} name="search" size=${16} /><span>Chercher</span><kbd>/</kbd></button>
      <nav aria-label="Gestion">${Uo.map(([f,x])=>b`<p>${f}</p>${x.map(h)}`)}</nav>
      <${Lr} />
    </aside>
    <header class="app-top">
      <button class="brand" onClick=${()=>Te("/")} aria-label="Retour au site"><${Ms} /></button>
      <button class="icon-btn top-search" aria-label="Chercher" onClick=${()=>a(!0)}><${pe} name="search" /></button>
      <${Pr} />
    </header>
    <main><${d} state=${t} id=${e} key=${l+(l==="membres"&&e||"")} />
      <footer class="app-foot"><p>Projet de démonstration conçu par Venio. Entreprise et données fictives.</p><${Lr} /></footer>
    </main>
    <nav class="dock" aria-label="Gestion">
      ${Wu.filter(f=>qu.includes(f[0])).map(([f,x,p])=>h([f,f==="direct"?"Direct":x,p]))}
      <button aria-current=${qu.includes(l)?null:"page"} onClick=${()=>s(!0)}><${pe} name="more" /><span>Plus</span>${m?b`<i class="count">${m}</i>`:null}</button>
    </nav>
    ${i&&b`<${Tt} title="Gestion" onClose=${()=>s(!1)}><nav class="more-nav">${Wu.filter(f=>!qu.includes(f[0])).map(h)}</nav><${Lr} /><//>`}
    ${r&&b`<${N0} state=${t} onClose=${()=>a(!1)} />`}
  </div>`}var Uo,Wu,qu,Av,lp=Oe(()=>{gt();Dt();Fa();xt();F0();H0();q0();Y0();K0();ev();dp();rv();hv();fv();vv();fp();xv();yv();Sv();Tv();Uo=[["Au quotidien",[["jour","Aujourd’hui","today"],["planning","Planning","calendar"],["direct","Séance en direct","live"],["demandes","Demandes","inbox"],["messages","Messages","message"]]],["Entraînement",[["membres","Membres","people"],["programmes","Programmes","program"],["mouvements","Mouvements","moves"]]],["Le studio",[["pilotage","Pilotage","chart"],["paiements","Paiements","money"],["formules","Formules","plans"],["equipe","Équipe","team"],["materiel","Matériel","gear"],["reglages","Réglages","settings"]]]],Wu=Uo.flatMap(n=>n[1]),qu=["jour","planning","direct","membres"],Av={jour:G0,planning:W0,direct:X0,demandes:J0,messages:Q0,membres:nv,programmes:dv,mouvements:pv,pilotage:gv,paiements:iv,formules:bv,equipe:vp,coachs:vp,materiel:Mv,reglages:wv}});var bs=(n,e,t)=>{n[e]||Object.defineProperty(n,e,{value:t,writable:!0,configurable:!0})};bs(globalThis,"structuredClone",n=>n===void 0?n:JSON.parse(JSON.stringify(n)));function Nv(n){let e=Math.trunc(n)||0,t=e<0?this.length+e:e;return t<0?void 0:this[t]}var Fv=Object.getPrototypeOf(Int8Array);for(let n of[Array,String,Fv])bs(n.prototype,"at",Nv);bs(Array.prototype,"findLast",function(n,e){for(let t=this.length-1;t>=0;t--)if(n.call(e,this[t],t,this))return this[t]});bs(Array.prototype,"findLastIndex",function(n,e){for(let t=this.length-1;t>=0;t--)if(n.call(e,this[t],t,this))return t;return-1});bs(Object,"hasOwn",(n,e)=>Object.prototype.hasOwnProperty.call(n,e));if(!("showModal"in document.createElement("dialog"))){let n=document.createElement("style");n.textContent="dialog{display:none}dialog[open]{display:block;position:fixed;top:0;right:0;bottom:0;left:0;margin:auto;height:fit-content;height:-moz-fit-content;max-height:100vh;overflow:auto;z-index:9999;color:#111;background:#fff;box-shadow:0 0 0 100vmax rgba(0,0,0,.45)}",document.head.prepend(n);let e=Object.getPrototypeOf(document.createElement("dialog"));Object.defineProperty(e,"open",{configurable:!0,get(){return this.hasAttribute("open")}}),bs(e,"showModal",function(){this.setAttribute("open","")}),bs(e,"close",function(){this.removeAttribute("open")}),addEventListener("keydown",t=>{let i=t.key==="Escape"&&[...document.querySelectorAll("dialog[open]")].pop();if(!i)return;["cancel","Cancel"].map(r=>!i.dispatchEvent(new Event(r,{cancelable:!0}))).includes(!0)||i.close()})}bs(CanvasRenderingContext2D.prototype,"roundRect",function(n,e,t,i,s=0){let r=Math.min(Number(s)||0,Math.abs(t)/2,Math.abs(i)/2);this.moveTo(n+r,e),this.arcTo(n+t,e,n+t,e+i,r),this.arcTo(n+t,e+i,n,e+i,r),this.arcTo(n,e+i,n,e,r),this.arcTo(n,e,n+t,e,r),this.closePath()});var Dp="venio-demo-",Ip="venio-demos-ouvertes",Pp=Dp+"09-coach-sportif",Uv=3e6,Lp=n=>n.startsWith(Dp),ju=n=>n===Pp||n.startsWith(`${Pp}-`),Ho=n=>n.length*(/[^\0-\xff]/.test(n)?2:1);try{let n=()=>Object.keys(localStorage).filter(Lp),e=Storage.prototype.setItem,t=()=>{try{return JSON.parse(localStorage.getItem(Ip))||{}}catch{return{}}},i=a=>{try{e.call(localStorage,Ip,JSON.stringify(a))}catch{}},s=a=>{let o=t();i(Object.fromEntries(n().map(l=>[l,a.includes(l)?Date.now():o[l]??0])))},r=(a,o,l)=>{let c=t(),u=new Map(n().filter(m=>m!==a).map(m=>[m,Ho(m)+Ho(localStorage.getItem(m)??"")])),h=[...u.values()].reduce((m,f)=>m+f,Ho(a)+Ho(o)),d=[];for(let m of[...u.keys()].filter(f=>!ju(f)).sort((f,x)=>(c[f]??0)-(c[x]??0))){if(h<=l)break;h-=u.get(m),d.push(m),delete c[m]}if(d.length){i(c);for(let m of d)localStorage.removeItem(m)}};s(n().filter(ju)),Storage.prototype.setItem=function(a,o){let l=String(a);if(!Lp(l)||this!==localStorage)return e.call(this,a,o);let c=String(o);r(l,c,Uv);try{e.call(this,l,c)}catch{r(l,c,0),e.call(this,l,c)}s([l])},addEventListener("storage",a=>{a.key&&ju(a.key)&&a.newValue===null&&!(a.key in t())&&a.stopImmediatePropagation()},!0)}catch{}gt();Dt();gt();Dt();Fa();yu();gt();yu();Bi();ct();function Qg({move:n,onPick:e}){return b`<div class="moves" role="group" aria-label="Geste affiché">
    ${Bf.map(t=>b`<button aria-pressed=${n===t} onClick=${()=>e(t)}>${un[t].label}</button>`)}
  </div>`}var gr=.1,wo=1.5,vr=135,Os=270,To=(n,e)=>[80+e*Math.cos(n*Math.PI/180),80+e*Math.sin(n*Math.PI/180)],Kg=(n,e,t)=>{let[i,s]=To(n,t),[r,a]=To(e,t);return`M${i} ${s}A${t} ${t} 0 ${e-n>180?1:0} 1 ${r} ${a}`};function e0({tempo:n,onChange:e}){let t=jt(null),i=hs(),s=(n-gr)/(wo-gr),r=f=>e(Math.round(Math.max(gr,Math.min(wo,f))*20)/20),a=f=>{let x=t.current.getBoundingClientRect(),p=Math.atan2(f.clientY-x.top-x.height/2,f.clientX-x.left-x.width/2)*180/Math.PI;p=(p-vr+360)%360,p>Os&&(p=p>Os+(360-Os)/2?0:Os),r(gr+p/Os*(wo-gr))},o=f=>{f.currentTarget.setPointerCapture(f.pointerId),a(f)},l=f=>f.currentTarget.hasPointerCapture(f.pointerId)&&a(f),c=f=>{let x={ArrowRight:.05,ArrowUp:.05,ArrowLeft:-.05,ArrowDown:-.05,PageUp:.25,PageDown:-.25}[f.key];x&&(f.preventDefault(),r(n+x)),f.key==="Home"&&(f.preventDefault(),r(gr)),f.key==="End"&&(f.preventDefault(),r(wo))},u=vr+Os*s,[h,d]=To(u,62),m=i?"Image du geste":"Tempo";return b`<div class="dial" ref=${t} role="slider" tabindex="0" aria-label=${m}
    aria-valuemin=${gr} aria-valuemax=${wo} aria-valuenow=${n} aria-valuetext=${`${Ye(n,2)} fois la vitesse réelle`}
    onPointerDown=${o} onPointerMove=${l} onKeyDown=${c}>
    <svg viewBox="0 0 160 160" aria-hidden="true">
      ${Array.from({length:28},(f,x)=>{let p=vr+Os*x/27,[v,w]=To(p,x%9===0?67:70),[$,_]=To(p,76);return b`<line x1=${v} y1=${w} x2=${$} y2=${_} class=${x/27<=s?"on":""} />`})}
      <path d=${Kg(vr,vr+Os,62)} class="track" />
      <path d=${Kg(vr,Math.max(vr+.5,u),62)} class="value" />
      <circle cx=${h} cy=${d} r="7" class="knob" />
    </svg>
    <span class="dial-num">${i?Math.round(s*100)+" %":Ye(n,2)+"×"}</span>
    <span class="dial-label">${m}</span>
  </div>`}function t0(){let n=jt(null);return mt(()=>{let[e,t,i]=[".r-name",".r-cue",".r-angle"].map(r=>n.current.querySelector(r)),s="";return So(r=>{s!==r.name+r.cue&&(e.textContent=r.name,t.textContent=r.cue,s=r.name+r.cue),i.textContent=r.kneeAngle+"°"})},[]),b`<div class="readout" ref=${n}>
    <strong class="r-name">Appui</strong>
    <span class="r-cue">Le pied se pose sous le bassin</span>
    <span class="r-knee">Angle du genou <b class="r-angle">160°</b></span>
  </div>`}function n0(){let n=jt(null);return mt(()=>{let e=n.current,[t,i,s,r,a]=[".arc",".legs",".lead",".dot","text"].map(o=>e.querySelector(o));return So(o=>{let{hip:l,knee:c,ankle:u}=o.joints;e.classList.toggle("off",!o.settled);let h=S=>Math.atan2(S[1]-c[1],S[0]-c[0]),d=Math.hypot(l[0]-c[0],l[1]-c[1]),m=Math.max(16,Math.min(34,d*.26)),f=h(l),x=h(u),p=x-f;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;let v=(S,A)=>`${(c[0]+Math.cos(S)*A).toFixed(1)} ${(c[1]+Math.sin(S)*A).toFixed(1)}`;t.setAttribute("d",`M${v(f,m)}A${m} ${m} 0 0 ${p>0?1:0} ${v(x,m)}`),i.setAttribute("d",`M${v(f,m*1.45)}L${c[0]} ${c[1]}L${v(x,m*1.45)}`);let w=c[0]<o.joints.pelvis[0]-6?-1:1,$=c[0]+w*Math.max(64,d*.95),_=c[1]-26;s.setAttribute("d",`M${c[0]} ${c[1]}L${$-w*34} ${_}L${$} ${_}`),r.setAttribute("cx",c[0]),r.setAttribute("cy",c[1]),a.setAttribute("x",$+w*7),a.setAttribute("y",_+5),a.setAttribute("text-anchor",w>0?"start":"end"),a.textContent=o.kneeAngle+"°"})},[]),b`<svg class="knee" ref=${n} aria-hidden="true">
    <path class="legs" /><path class="arc" /><path class="lead" /><circle class="dot" r="3" /><text></text>
  </svg>`}function i0(){let n=jt(null),[e,t]=z(!1),i=a=>{a.button>0||(n.current={x:a.clientX,id:a.pointerId},a.currentTarget.setPointerCapture(a.pointerId),t(!0),wn(o=>o.hold(!0)))},s=a=>{if(wn(l=>l.parallax(a.clientX/window.innerWidth-.5,a.clientY/window.innerHeight-.5)),!n.current)return;let o=a.clientX-n.current.x;n.current.x=a.clientX,wn(l=>l.rotate(-o*.007))},r=()=>{n.current=null,t(!1),wn(a=>a.hold(!1))};return b`<div class=${"touch"+(e?" held":"")} onPointerDown=${i} onPointerMove=${s} onPointerUp=${r} onPointerCancel=${r}></div>`}Jh();xt();ct();Bi();function j1(n,e){let[t,i]=n.split(":");return e?t==="hero"?{x:0,y:-.04,zoom:1.04,az:.42,dim:0}:t==="chapter"?{x:0,y:-.2,zoom:1.3,az:.42,dim:0}:{x:0,y:-.1,zoom:1.2,az:.6,dim:.78}:t==="hero"?{x:0,y:-.012,zoom:1.14,az:.42,dim:0}:t==="chapter"?{x:i==="left"?.22:-.22,y:-.01,zoom:1.02,az:i==="left"?.55:.2,dim:0}:t==="planning"?{x:.34,y:0,zoom:1.25,az:.75,dim:.8}:t==="coachs"?{x:.27,y:-.01,zoom:1.1,az:.35,dim:.12}:t==="tarifs"?{x:-.3,y:0,zoom:1.35,az:-.1,dim:.72}:{x:-.25,y:-.02,zoom:1.05,az:.75,dim:.15}}function Z1(n,e,t){let[i,s]=z("hero"),r=jt("");return mt(()=>{let a=0,o=()=>{a=0;let c=window.innerHeight*.55,u=null;for(let p of document.querySelectorAll("[data-scene]")){let v=p.getBoundingClientRect();v.top<=c&&v.bottom>c&&(u=p)}if(!u)return;let{scene:h,move:d}=u.dataset,m=window.innerWidth<860,f=j1(h,m),x=h+d+m;x!==r.current&&(r.current=x,s(h),document.documentElement.style.setProperty("--dim",f.dim),wn(p=>{p.setView(f),d&&p.setMove(d)}),d&&n(d),wn(p=>p.setTempo(h==="essai"?Math.min(.2,t.current):t.current)))},l=()=>{a||(a=requestAnimationFrame(o))};return window.addEventListener("scroll",l,{passive:!0}),window.addEventListener("resize",l),o(),()=>{cancelAnimationFrame(a),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),r.current=""}},[]),i}var ma=n=>{var e;return(e=document.getElementById(n))==null?void 0:e.scrollIntoView({behavior:hs()?"auto":"smooth"})},J1=[{type:"force",move:"lift",side:"right",title:"Force",line:"La barre ne monte que quand le dos est prêt."},{type:"puissance",move:"jump",side:"left",title:"Puissance",line:"Sauter haut, c’est d’abord bien retomber."},{type:"course",move:"run",side:"right",title:"Course",line:"La foulée se travaille comme un mouvement de barre."}];function K1({state:n,chapter:e,onPick:t}){let i=N(n.types,e.type),s=Eo(n).filter(r=>r.typeId===e.type).slice(0,3);return b`<section class=${"chapter "+e.side} data-scene=${"chapter:"+e.side} data-move=${e.move}>
    <div class="chapter-text">
      <h2>${e.title}</h2>
      <p class="lead">${e.line}</p>
      <p>${i.text}</p>
      <p class="facts">${i.dur} min · ${i.capacity} personnes au plus</p>
      <ul class="slots">
        ${s.map(r=>b`<li><button onClick=${()=>t(r.id)}>
          <span><b>${Qe(rn(r.date))}</b> à ${Ve(r.time)}</span>
          <span>${on(n,r)} place${on(n,r)>1?"s":""}</span>
        </button></li>`)}
      </ul>
    </div>
  </section>`}function Q1({state:n,onPick:e}){let t=ne(),i=Array.from({length:7},(c,u)=>re(t,u)),[s,r]=z(()=>i.find(c=>Eo(n).some(u=>u.date===c))||t),a=c=>Bt(n.sessions.filter(u=>u.date===c)),o=new Set(Eo(n).map(c=>c.id)),l=c=>{let u=on(n,c),h=kt(c),d=!h&&u>0&&!o.has(c.id),m=N(n.types,c.typeId);return b`<li><button disabled=${h||!u||d} onClick=${()=>e(c.id)} aria-label=${`${m.name} ${Wn(c.date)} à ${Ve(c.time)}, ${h?"commencé":u?u+" places":"complet"}`}>
      <b>${Ve(c.time)}</b>
      <span class="w-type">${m.name}<small>${N(n.coaches,c.coachId).first}</small></span>
      <span class="pips" aria-hidden="true">${Array.from({length:c.capacity},(f,x)=>b`<i class=${x<c.capacity-u?"on":""}></i>`)}</span>
      <em>${h?"Commencé":d?"Bientôt":u?`${u} libre${u>1?"s":""}`:"Complet"}</em>
    </button></li>`};return b`<section class="band planning" id="planning" data-scene="planning">
    <div class="wrap">
      <div class="band-head"><h2>La semaine au studio</h2><p>Touchez un créneau pour le demander en séance d’essai.</p></div>
      <div class="day-tabs" role="group" aria-label="Jour">
        ${i.map(c=>b`<button aria-pressed=${s===c} onClick=${()=>r(c)}><span>${hi(c)}</span><b>${Number(c.slice(8))}</b></button>`)}
      </div>
      <div class="week">
        ${i.map(c=>b`<div class=${"week-day"+(c===s?" current":"")}>
          <h3>${Qe(hi(c))} <span>${Je(c)}</span></h3>
          <ul>${a(c).map(l)}</ul>
          ${!a(c).length&&b`<p class="closed">Studio fermé</p>`}
        </div>`)}
      </div>
    </div>
  </section>`}function eS({state:n}){let[e,t]=z(n.coaches[0].id),i=bt(ne()),s=a=>n.sessions.filter(o=>o.coachId===a&&bt(o.date)===i).length,r=N(n.coaches,e);return b`<section class="coaches" id="coachs" data-scene="coachs" data-move=${r.move}>
    <div class="coach-list">
      <h2>Quatre coachs, quatre façons de regarder un corps</h2>
      <ul>${n.coaches.map(a=>b`<li class=${e===a.id?"open":""}>
        <button aria-expanded=${e===a.id} onClick=${()=>t(a.id)} onMouseEnter=${()=>t(a.id)}>
          <${Lt} who=${a} /><span><b>${a.first} ${a.last}</b><small>${a.field}</small></span>
        </button>
        <div class="coach-more"><p>${a.bio}</p><p class="dim">${s(a.id)} cours cette semaine · geste affiché : ${un[a.move].label.toLowerCase()}</p></div>
      </li>`)}</ul>
    </div>
  </section>`}function tS({state:n}){return b`<section class="band prices" id="tarifs" data-scene="tarifs">
    <div class="wrap narrow">
      <div class="band-head"><h2>Tarifs</h2><p>TVA comprise. Un carnet se partage sur tous les cours.</p></div>
      <ul class="price-list">
        ${n.plans.filter(e=>e.price>0&&!e.hidden).map(e=>b`<li>
          <div><h3>${e.name}</h3><p>${e.note}</p></div>
          <p class="amount">${Ue(e.price)}<small>${e.kind==="abo"?"par mois":`soit ${Ue(Math.round(e.price/e.credits))} la séance`}</small></p>
        </li>`)}
      </ul>
      <p class="dim">La séance d’essai est offerte : on fait connaissance avant de parler formule.</p>
    </div>
  </section>`}function a0(){let n=Ir(),[e,t]=z("run"),[i,s]=z(hs()?.9:.45),[r,a]=z(""),[o,l]=z(!1),c=jt(i);mt(()=>{document.documentElement.classList.add("on-site"),document.title="Studio Kadran · coaching sportif en petits groupes à Paris",_u(),wn(p=>{p.setVisible(!0),p.setTempo(c.current)});let x=()=>l(window.scrollY>40);return window.addEventListener("scroll",x,{passive:!0}),()=>{document.documentElement.classList.remove("on-site"),window.removeEventListener("scroll",x),wn(p=>p.setVisible(!1))}},[]);let u=Z1(t,s,c),h=x=>{t(x),wn(p=>p.setMove(x))},d=x=>{c.current=x,s(x),wn(p=>hs()?p.scrub((x-.1)/1.4*.999):p.setTempo(x))},m=x=>{a(x),ma("essai")},f=u==="hero";return b`<div class="site">
    <header class=${"topbar"+(o?" solid":"")}>
      <button class="brand" onClick=${()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Studio Kadran, haut de page"><${Ms} /></button>
      <nav aria-label="Sections">
        <button onClick=${()=>ma("cours")}>Les cours</button>
        <button onClick=${()=>ma("planning")}>Planning</button>
        <button onClick=${()=>ma("coachs")}>Coachs</button>
        <button onClick=${()=>ma("tarifs")}>Tarifs</button>
      </nav>
      <${Pr} />
    </header>

    <div class=${"instruments"+(f||u.startsWith("chapter")?"":" hidden")} data-scene-active=${u}>
      <${n0} />
    </div>

    <main>
      <section class="hero" data-scene="hero">
        <${i0} />
        <${Qg} move=${e} onPick=${h} />
        <${t0} />
        <div class="dial-box">
          <${e0} tempo=${i} onChange=${d} />
          <p>${hs()?"Tournez le cadran pour parcourir le geste.":"Maintenez sur la scène pour ralentir, glissez pour tourner."}</p>
        </div>
        <div class="hero-title">
          <h1>Le geste d’abord.</h1>
          <p>Coaching en petits groupes à Paris. On corrige chaque répétition avant d’ajouter du poids.</p>
          <button class="btn big" onClick=${()=>ma("essai")}>Réserver une séance d’essai</button>
        </div>
      </section>

      <div id="cours">
        ${J1.map(x=>b`<${K1} state=${n} chapter=${x} onPick=${m} />`)}
      </div>
      <${Q1} state=${n} onPick=${m} />
      <${eS} state=${n} />
      <${tS} state=${n} />

      <section class="essai" id="essai" data-scene="essai" data-move="jump">
        <div class="essai-box">
          <h2>Venez essayer</h2>
          <p>Choisissez un créneau : le coach vous confirme la place et vous retrouve dix minutes avant.</p>
          <${r0} state=${n} sessionId=${r} onSession=${a} />
        </div>
      </section>
    </main>

    <footer class="foot">
      <${Ms} />
      <p>Projet de démonstration conçu par Venio. Entreprise et données fictives.</p>
      <p><button class="btn link" onClick=${()=>Te("/gestion")}>Accès gestion</button></p>
    </footer>
  </div>`}var xp=()=>window.location.hash.replace(/^#\/?/,"").split("/").filter(Boolean),Cv=(n,e)=>{let t=null,i=!1;return function(r){let[,a]=z(0);return mt(()=>{t||n().then(o=>{t=o[e],a(1)},()=>{i=!0,a(2)})},[]),t?b`<${t} ...${r} />`:b`<div class="boot" role="status">${i?"Cet écran n’a pas pu être chargé. Rechargez la page.":"Ouverture du studio…"}</div>`}},ow=Cv(()=>Promise.resolve().then(()=>(L0(),P0)),"Client"),lw=Cv(()=>Promise.resolve().then(()=>(lp(),Ev)),"Gestion");function cw(){let[n,e]=z(xp);mt(()=>{let r=xp()[0]||"",a=()=>{let o=xp();(o[0]||"")!==r&&(r=o[0]||"",window.scrollTo(0,0)),e(o)};return window.addEventListener("hashchange",a),()=>window.removeEventListener("hashchange",a)},[]);let[t,i,s]=n;return b`
    ${t==="client"?b`<${ow} view=${i} id=${s} />`:t==="gestion"?b`<${lw} view=${i} id=${s} />`:b`<${a0} />`}
    <${Ff} />`}of(b`<${cw} />`,document.getElementById("app"));
