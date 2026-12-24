var ds=Object.defineProperty;var te=(t,e,a)=>()=>{if(a)throw a[0];try{return t&&(e=t(t=0)),e}catch(o){throw a=[o],o}};var jn=(t,e)=>{for(var a in e)ds(t,a,{get:e[a],enumerable:!0})};function Wt(t,e){for(var a in e)t[a]=e[a];return t}function Wn(t){var e=t.parentNode;e&&e.removeChild(t)}function Jn(t,e,a){var o,r,n,i={};for(n in e)n=="key"?o=e[n]:n=="ref"?r=e[n]:i[n]=e[n];if(arguments.length>2&&(i.children=arguments.length>3?no.call(arguments,2):a),typeof t=="function"&&t.defaultProps!=null)for(n in t.defaultProps)i[n]===void 0&&(i[n]=t.defaultProps[n]);return Xa(t,i,o,r,null)}function Xa(t,e,a,o,r){var n={type:t,props:e,key:a,ref:o,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:r??++Vn};return se.vnode!=null&&se.vnode(n),n}function ro(t){return t.children}function Ya(t,e){this.props=t,this.context=e}function ua(t,e){if(e==null)return t.__?ua(t.__,t.__.__k.indexOf(t)+1):null;for(var a;e<t.__k.length;e++)if((a=t.__k[e])!=null&&a.__e!=null)return a.__e;return typeof t.type=="function"?ua(t):null}function Kn(t){var e,a;if((t=t.__)!=null&&t.__c!=null){for(t.__e=t.__c.base=null,e=0;e<t.__k.length;e++)if((a=t.__k[e])!=null&&a.__e!=null){t.__e=t.__c.base=a.__e;break}return Kn(t)}}function En(t){(!t.__d&&(t.__d=!0)&&Ca.push(t)&&!ao.__r++||In!==se.debounceRendering)&&((In=se.debounceRendering)||Un)(ao)}function ao(){for(var t;ao.__r=Ca.length;)t=Ca.sort(function(e,a){return e.__v.__b-a.__v.__b}),Ca=[],t.some(function(e){var a,o,r,n,i,l;e.__d&&(i=(n=(a=e).__v).__e,(l=a.__P)&&(o=[],(r=Wt({},n)).__v=n.__v+1,zo(l,n,r,a.__n,l.ownerSVGElement!==void 0,n.__h!=null?[i]:null,o,i??ua(n),n.__h),Yn(o,n),n.__e!=i&&Kn(n)))})}function Zn(t,e,a,o,r,n,i,l,c,h){var p,v,f,u,$,y,C,d=o&&o.__k||Gn,m=d.length;for(a.__k=[],p=0;p<e.length;p++)if((u=a.__k[p]=(u=e[p])==null||typeof u=="boolean"?null:typeof u=="string"||typeof u=="number"||typeof u=="bigint"?Xa(null,u,null,null,u):Array.isArray(u)?Xa(ro,{children:u},null,null,null):u.__b>0?Xa(u.type,u.props,u.key,null,u.__v):u)!=null){if(u.__=a,u.__b=a.__b+1,(f=d[p])===null||f&&u.key==f.key&&u.type===f.type)d[p]=void 0;else for(v=0;v<m;v++){if((f=d[v])&&u.key==f.key&&u.type===f.type){d[v]=void 0;break}f=null}zo(t,u,f=f||to,r,n,i,l,c,h),$=u.__e,(v=u.ref)&&f.ref!=v&&(C||(C=[]),f.ref&&C.push(f.ref,null,u),C.push(v,u.__c||$,u)),$!=null?(y==null&&(y=$),typeof u.type=="function"&&u.__k!=null&&u.__k===f.__k?u.__d=c=Qn(u,c,t):c=Xn(t,u,f,d,$,c),h||a.type!=="option"?typeof a.type=="function"&&(a.__d=c):t.value=""):c&&f.__e==c&&c.parentNode!=t&&(c=ua(f))}for(a.__e=y,p=m;p--;)d[p]!=null&&(typeof a.type=="function"&&d[p].__e!=null&&d[p].__e==a.__d&&(a.__d=ua(o,p+1)),tr(d[p],d[p]));if(C)for(p=0;p<C.length;p++)er(C[p],C[++p],C[++p])}function Qn(t,e,a){var o,r;for(o=0;o<t.__k.length;o++)(r=t.__k[o])&&(r.__=t,e=typeof r.type=="function"?Qn(r,e,a):Xn(a,r,r,t.__k,r.__e,e));return e}function Xn(t,e,a,o,r,n){var i,l,c;if(e.__d!==void 0)i=e.__d,e.__d=void 0;else if(a==null||r!=n||r.parentNode==null)e:if(n==null||n.parentNode!==t)t.appendChild(r),i=null;else{for(l=n,c=0;(l=l.nextSibling)&&c<o.length;c+=2)if(l==r)break e;t.insertBefore(r,n),i=n}return i!==void 0?i:r.nextSibling}function Tn(t,e,a){e[0]==="-"?t.setProperty(e,a):t[e]=a==null?"":typeof a!="number"||fs.test(e)?a:a+"px"}function Qa(t,e,a,o,r){var n;e:if(e==="style")if(typeof a=="string")t.style.cssText=a;else{if(typeof o=="string"&&(t.style.cssText=o=""),o)for(e in o)a&&e in a||Tn(t.style,e,"");if(a)for(e in a)o&&a[e]===o[e]||Tn(t.style,e,a[e])}else if(e[0]==="o"&&e[1]==="n")n=e!==(e=e.replace(/Capture$/,"")),e=e.toLowerCase()in t?e.toLowerCase().slice(2):e.slice(2),t.l||(t.l={}),t.l[e+n]=a,a?o||t.addEventListener(e,n?Pn:Rn,n):t.removeEventListener(e,n?Pn:Rn,n);else if(e!=="dangerouslySetInnerHTML"){if(r)e=e.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(e!=="href"&&e!=="list"&&e!=="form"&&e!=="tabIndex"&&e!=="download"&&e in t)try{t[e]=a??"";break e}catch{}typeof a=="function"||(a!=null&&(a!==!1||e[0]==="a"&&e[1]==="r")?t.setAttribute(e,a):t.removeAttribute(e))}}function Rn(t){this.l[t.type+!1](se.event?se.event(t):t)}function Pn(t){this.l[t.type+!0](se.event?se.event(t):t)}function zo(t,e,a,o,r,n,i,l,c){var h,p,v,f,u,$,y,C,d,m,b,x=e.type;if(e.constructor!==void 0)return null;a.__h!=null&&(c=a.__h,l=e.__e=a.__e,e.__h=null,n=[l]),(h=se.__b)&&h(e);try{e:if(typeof x=="function"){if(C=e.props,d=(h=x.contextType)&&o[h.__c],m=h?d?d.props.value:h.__:o,a.__c?y=(p=e.__c=a.__c).__=p.__E:("prototype"in x&&x.prototype.render?e.__c=p=new x(C,m):(e.__c=p=new Ya(C,m),p.constructor=x,p.render=hs),d&&d.sub(p),p.props=C,p.state||(p.state={}),p.context=m,p.__n=o,v=p.__d=!0,p.__h=[]),p.__s==null&&(p.__s=p.state),x.getDerivedStateFromProps!=null&&(p.__s==p.state&&(p.__s=Wt({},p.__s)),Wt(p.__s,x.getDerivedStateFromProps(C,p.__s))),f=p.props,u=p.state,v)x.getDerivedStateFromProps==null&&p.componentWillMount!=null&&p.componentWillMount(),p.componentDidMount!=null&&p.__h.push(p.componentDidMount);else{if(x.getDerivedStateFromProps==null&&C!==f&&p.componentWillReceiveProps!=null&&p.componentWillReceiveProps(C,m),!p.__e&&p.shouldComponentUpdate!=null&&p.shouldComponentUpdate(C,p.__s,m)===!1||e.__v===a.__v){p.props=C,p.state=p.__s,e.__v!==a.__v&&(p.__d=!1),p.__v=e,e.__e=a.__e,e.__k=a.__k,e.__k.forEach(function(g){g&&(g.__=e)}),p.__h.length&&i.push(p);break e}p.componentWillUpdate!=null&&p.componentWillUpdate(C,p.__s,m),p.componentDidUpdate!=null&&p.__h.push(function(){p.componentDidUpdate(f,u,$)})}p.context=m,p.props=C,p.state=p.__s,(h=se.__r)&&h(e),p.__d=!1,p.__v=e,p.__P=t,h=p.render(p.props,p.state,p.context),p.state=p.__s,p.getChildContext!=null&&(o=Wt(Wt({},o),p.getChildContext())),v||p.getSnapshotBeforeUpdate==null||($=p.getSnapshotBeforeUpdate(f,u)),b=h!=null&&h.type===ro&&h.key==null?h.props.children:h,Zn(t,Array.isArray(b)?b:[b],e,a,o,r,n,i,l,c),p.base=e.__e,e.__h=null,p.__h.length&&i.push(p),y&&(p.__E=p.__=null),p.__e=!1}else n==null&&e.__v===a.__v?(e.__k=a.__k,e.__e=a.__e):e.__e=vs(a.__e,e,a,o,r,n,i,c);(h=se.diffed)&&h(e)}catch(g){e.__v=null,(c||n!=null)&&(e.__e=l,e.__h=!!c,n[n.indexOf(l)]=null),se.__e(g,e,a)}}function Yn(t,e){se.__c&&se.__c(e,t),t.some(function(a){try{t=a.__h,a.__h=[],t.some(function(o){o.call(a)})}catch(o){se.__e(o,a.__v)}})}function vs(t,e,a,o,r,n,i,l){var c,h,p,v=a.props,f=e.props,u=e.type,$=0;if(u==="svg"&&(r=!0),n!=null){for(;$<n.length;$++)if((c=n[$])&&(c===t||(u?c.localName==u:c.nodeType==3))){t=c,n[$]=null;break}}if(t==null){if(u===null)return document.createTextNode(f);t=r?document.createElementNS("http://www.w3.org/2000/svg",u):document.createElement(u,f.is&&f),n=null,l=!1}if(u===null)v===f||l&&t.data===f||(t.data=f);else{if(n=n&&no.call(t.childNodes),h=(v=a.props||to).dangerouslySetInnerHTML,p=f.dangerouslySetInnerHTML,!l){if(n!=null)for(v={},$=0;$<t.attributes.length;$++)v[t.attributes[$].name]=t.attributes[$].value;(p||h)&&(p&&(h&&p.__html==h.__html||p.__html===t.innerHTML)||(t.innerHTML=p&&p.__html||""))}if((function(y,C,d,m,b){var x;for(x in d)x==="children"||x==="key"||x in C||Qa(y,x,null,d[x],m);for(x in C)b&&typeof C[x]!="function"||x==="children"||x==="key"||x==="value"||x==="checked"||d[x]===C[x]||Qa(y,x,C[x],d[x],m)})(t,f,v,r,l),p)e.__k=[];else if($=e.props.children,Zn(t,Array.isArray($)?$:[$],e,a,o,r&&u!=="foreignObject",n,i,n?n[0]:a.__k&&ua(a,0),l),n!=null)for($=n.length;$--;)n[$]!=null&&Wn(n[$]);l||("value"in f&&($=f.value)!==void 0&&($!==t.value||u==="progress"&&!$)&&Qa(t,"value",$,v.value,!1),"checked"in f&&($=f.checked)!==void 0&&$!==t.checked&&Qa(t,"checked",$,v.checked,!1))}return t}function er(t,e,a){try{typeof t=="function"?t(e):t.current=e}catch(o){se.__e(o,a)}}function tr(t,e,a){var o,r;if(se.unmount&&se.unmount(t),(o=t.ref)&&(o.current&&o.current!==t.__e||er(o,null,e)),(o=t.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(n){se.__e(n,e)}o.base=o.__P=null}if(o=t.__k)for(r=0;r<o.length;r++)o[r]&&tr(o[r],e,typeof t.type!="function");a||t.__e==null||Wn(t.__e),t.__e=t.__d=void 0}function hs(t,e,a){return this.constructor(t,a)}function ar(t,e,a){var o,r,n;se.__&&se.__(t,e),r=(o=typeof a=="function")?null:a&&a.__k||e.__k,n=[],zo(e,t=(!o&&a||e).__k=Jn(ro,null,[t]),r||to,to,e.ownerSVGElement!==void 0,!o&&a?[a]:r?null:e.firstChild?no.call(e.childNodes):null,n,!o&&a?a:r?r.__e:e.firstChild,o),Yn(n,t)}function io(t,e){se.__h&&se.__h(ht,t,oo||e),oo=0;var a=ht.__H||(ht.__H={__:[],__h:[]});return t>=a.__.length&&a.__.push({}),a.__[t]}function L(t){return oo=1,$s(nr,t)}function $s(t,e,a){var o=io(wa++,2);return o.t=t,o.__c||(o.__=[a?a(e):nr(void 0,e),function(r){var n=o.t(o.__[0],r);o.__[0]!==n&&(o.__=[n,o.__[1]],o.__c.setState({}))}],o.__c=ht),o.__}function pe(t,e){var a=io(wa++,3);!se.__s&&Do(a.__H,e)&&(a.__=t,a.__H=e,ht.__H.__h.push(a))}function or(t,e){var a=io(wa++,4);!se.__s&&Do(a.__H,e)&&(a.__=t,a.__H=e,ht.__h.push(a))}function Le(t){return oo=5,bs(function(){return{current:t}},[])}function bs(t,e){var a=io(wa++,7);return Do(a.__H,e)&&(a.__=t(),a.__H=e,a.__h=t),a.__}function gs(){Po.forEach(function(t){if(t.__P)try{t.__H.__h.forEach(eo),t.__H.__h.forEach(qo),t.__H.__h=[]}catch(e){t.__H.__h=[],se.__e(e,t.__v)}}),Po=[]}function eo(t){var e=ht;typeof t.__c=="function"&&t.__c(),ht=e}function qo(t){var e=ht;t.__c=t.__(),ht=e}function Do(t,e){return!t||t.length!==e.length||e.some(function(a,o){return a!==t[o]})}function nr(t,e){return typeof e=="function"?e(t):e}var no,se,Vn,Ca,Un,In,ms,to,Gn,fs,wa,ht,qn,oo,Po,zn,Dn,Nn,On,Bn,Hn,rr,Fn,s,ve=te(()=>{to={},Gn=[],fs=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;no=Gn.slice,se={__e:function(t,e){for(var a,o,r;e=e.__;)if((a=e.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(t)),r=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(t),r=a.__d),r)return a.__E=a}catch(n){t=n}throw t}},Vn=0,Ya.prototype.setState=function(t,e){var a;a=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=Wt({},this.state),typeof t=="function"&&(t=t(Wt({},a),this.props)),t&&Wt(a,t),t!=null&&this.__v&&(e&&this.__h.push(e),En(this))},Ya.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),En(this))},Ya.prototype.render=ro,Ca=[],Un=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ao.__r=0,ms=0;oo=0,Po=[],zn=se.__b,Dn=se.__r,Nn=se.diffed,On=se.__c,Bn=se.unmount;se.__b=function(t){ht=null,zn&&zn(t)},se.__r=function(t){Dn&&Dn(t),wa=0;var e=(ht=t.__c).__H;e&&(e.__h.forEach(eo),e.__h.forEach(qo),e.__h=[])},se.diffed=function(t){Nn&&Nn(t);var e=t.__c;e&&e.__H&&e.__H.__h.length&&(Po.push(e)!==1&&qn===se.requestAnimationFrame||((qn=se.requestAnimationFrame)||function(a){var o,r=function(){clearTimeout(n),Hn&&cancelAnimationFrame(o),setTimeout(a)},n=setTimeout(r,100);Hn&&(o=requestAnimationFrame(r))})(gs)),ht=void 0},se.__c=function(t,e){e.some(function(a){try{a.__h.forEach(eo),a.__h=a.__h.filter(function(o){return!o.__||qo(o)})}catch(o){e.some(function(r){r.__h&&(r.__h=[])}),e=[],se.__e(o,a.__v)}}),On&&On(t,e)},se.unmount=function(t){Bn&&Bn(t);var e=t.__c;if(e&&e.__H)try{e.__H.__.forEach(eo)}catch(a){se.__e(a,e.__v)}};Hn=typeof requestAnimationFrame=="function";rr=function(t,e,a,o){var r;e[0]=0;for(var n=1;n<e.length;n++){var i=e[n++],l=e[n]?(e[0]|=i?1:2,a[e[n++]]):e[++n];i===3?o[0]=l:i===4?o[1]=Object.assign(o[1]||{},l):i===5?(o[1]=o[1]||{})[e[++n]]=l:i===6?o[1][e[++n]]+=l+"":i?(r=t.apply(l,rr(t,l,a,["",null])),o.push(r),l[0]?e[0]|=2:(e[n-2]=0,e[n]=r)):o.push(l)}return o},Fn=new Map,s=function(t){var e=Fn.get(this);return e||(e=new Map,Fn.set(this,e)),(e=rr(this,e.get(t)||(e.set(t,e=(function(a){for(var o,r,n=1,i="",l="",c=[0],h=function(f){n===1&&(f||(i=i.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,f,i):n===3&&(f||i)?(c.push(3,f,i),n=2):n===2&&i==="..."&&f?c.push(4,f,0):n===2&&i&&!f?c.push(5,0,!0,i):n>=5&&((i||!f&&n===5)&&(c.push(n,0,i,r),n=6),f&&(c.push(n,f,0,r),n=6)),i=""},p=0;p<a.length;p++){p&&(n===1&&h(),h(p));for(var v=0;v<a[p].length;v++)o=a[p][v],n===1?o==="<"?(h(),c=[c],n=3):i+=o:n===4?i==="--"&&o===">"?(n=1,i=""):i=o+i[0]:l?o===l?l="":i+=o:o==='"'||o==="'"?l=o:o===">"?(h(),n=1):n&&(o==="="?(n=5,r=i,i=""):o==="/"&&(n<5||a[p][v+1]===">")?(h(),n===3&&(c=c[0]),n=c,(c=c[0]).push(2,0,n),n=0):o===" "||o==="	"||o===`
`||o==="\r"?(h(),n=2):i+=o),n===3&&i==="!--"&&(n=4,c=c[0])}return h(),c})(t)),e),arguments,[])).length>1?e:e[0]}.bind(Jn)});var ir,sr,lr=te(()=>{ir=`
float hash13(vec3 p3){ p3 = fract(p3 * .1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec3 hash33(vec3 p3){ p3 = fract(p3 * vec3(.1031,.1030,.0973)); p3 += dot(p3, p3.yxz+33.33); return fract((p3.xxy+p3.yxx)*p3.zyx); }
float vnoise(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash13(i), hash13(i+vec3(1,0,0)), f.x), mix(hash13(i+vec3(0,1,0)), hash13(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(hash13(i+vec3(0,0,1)), hash13(i+vec3(1,0,1)), f.x), mix(hash13(i+vec3(0,1,1)), hash13(i+vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float a = .5, s = 0.0; for(int i=0;i<4;i++){ s += a*vnoise(p); p = p*2.03+1.7; a *= .5; } return s/0.9375; }
`,sr=`
// Bois : veines étirées le long du fil
vec3 woodGrain(vec3 base, vec2 uv, float seed){
  float g = fbm(vec3(uv.x*3.2, uv.y*58.0, seed*7.0));
  float rings = sin(uv.y*190.0 + g*14.0 + fbm(vec3(uv*vec2(1.2,6.0), seed))*9.0);
  float t = (g-.5)*.62 + rings*.055;
  return base * (1.0 + t);
}

// Sols : 0 chêne naturel, 1 chêne fumé point de Hongrie, 2 travertin, 3 béton ciré, 4 terrazzo
vec3 floorMat(int id, vec2 p, out float gloss){
  gloss = 0.3;
  if (id == 0) {
    float w = .19; float c = floor(p.x/w);
    float off = hash13(vec3(c, 3.0, 1.0))*1.7;
    float len = 1.55; float k = floor((p.y+off)/len);
    float s = hash13(vec3(c, k, 5.0));
    vec3 col = mix(vec3(.46,.29,.155), vec3(.62,.43,.25), s);
    col = woodGrain(col, vec2(p.y+off, p.x), s*9.0+c);
    float ex = abs(fract(p.x/w)-.5)*w, ey = abs(fract((p.y+off)/len)-.5)*len;
    float joint = max(step(w*.5-.0022, ex), step(len*.5-.0022, ey));
    gloss = 0.34;
    return col * (1.0 - joint*.62);
  }
  if (id == 1) {
    float cw = .52; float c = floor(p.x/cw); float lx = p.x - c*cw;
    float d = mod(c,2.0) < .5 ? 1.0 : -1.0;
    float v = p.y + d*lx; float pw = .098; float k = floor(v/pw);
    float s = hash13(vec3(c, k, 2.0));
    vec3 col = mix(vec3(.17,.095,.052), vec3(.31,.185,.10), s);
    col = woodGrain(col, vec2(lx*1.4142, (v - k*pw)*.707 + s), s*11.0);
    float joint = max(step(pw*.5-.0028, abs(fract(v/pw)-.5)*pw), step(cw*.5-.0022, abs(lx-cw*.5)));
    gloss = 0.42;
    return col * (1.0 - joint*.55);
  }
  if (id == 2) {
    vec2 t = p/vec2(1.2,.6); t.x += mod(floor(t.y), 2.0)*.5;
    float s = hash13(vec3(floor(t), 9.0));
    float band = fbm(vec3(p.x*1.1, p.y*13.0 + fbm(vec3(p*3.0, s))*2.4, s*13.0));
    vec3 col = mix(vec3(.56,.46,.34), vec3(.74,.66,.54), band);
    float pores = step(.74, vnoise(vec3(p.x*34.0, p.y*90.0, s)));
    col *= 1.0 - pores*.16;
    float joint = max(step(.497, abs(fract(t.x)-.5)), step(.4945, abs(fract(t.y)-.5)));
    gloss = 0.3;
    return col * (1.0 - joint*.34);
  }
  if (id == 3) {
    float m = fbm(vec3(p*1.5, 1.0)), n = fbm(vec3(p*7.0, 4.0));
    gloss = 0.55;
    return mix(vec3(.30,.285,.26), vec3(.45,.43,.395), m) * (.92 + n*.16);
  }
  // terrazzo
  vec2 q = p*16.0; vec2 i = floor(q), f = fract(q);
  float best = 8.0; float kind = 0.0;
  for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) {
    vec3 h = hash33(vec3(i+vec2(x,y), 4.0));
    vec2 d = vec2(x,y) + h.xy - f;
    float dd = length(d) * (.8 + h.z*.6);
    if (dd < best) { best = dd; kind = h.z; }
  }
  vec3 col = vec3(.68,.64,.58) * (.95 + .1*vnoise(vec3(p*60.0,0.0)));
  if (best < .46) col = kind < .34 ? vec3(.22,.20,.18) : kind < .62 ? vec3(.55,.30,.19) : kind < .8 ? vec3(.34,.38,.30) : vec3(.88,.85,.80);
  gloss = 0.45;
  return col;
}

// Enduit à la chaux : nuances douces et grain
vec3 plaster(vec3 base, vec3 p){
  float m = fbm(p*1.7), g = vnoise(p*46.0);
  return base * (.93 + m*.12 + (g-.5)*.035);
}

// Tissus : 0 lin, 1 bouclette, 2 velours, 3 laine chinée, 4 cuir
vec3 fabric(int kind, vec3 col, vec3 p, vec3 n, vec3 v){
  if (kind == 0) {
    float wx = vnoise(p*vec3(260.0, 40.0, 260.0)), wy = vnoise(p*vec3(40.0, 300.0, 40.0));
    return col * (.86 + .14*wx + .14*wy);
  }
  if (kind == 1) {
    float b = vnoise(p*85.0), c = vnoise(p*170.0);
    return col * (.72 + .42*b + .14*c);
  }
  if (kind == 2) {
    float sheen = pow(1.0 - clamp(abs(dot(n, v)), 0.0, 1.0), 2.4);
    float pile = fbm(p*7.0);
    return col * (.78 + pile*.3) + col*sheen*1.6 + sheen*.06;
  }
  if (kind == 3) {
    float a = vnoise(p*120.0), b = vnoise(p*240.0);
    return mix(col*.72, col*1.5, smoothstep(.55,.8, a*.6+b*.4));
  }
  if (kind == 5) return col * (.97 + .06*vnoise(p*30.0));
  if (kind == 6) return woodGrain(col, vec2(p.y*1.3, p.x + p.z), 4.0);
  float wr = fbm(p*24.0);
  return col * (.86 + wr*.26);
}

// Crédence en zellige : petits carreaux émaillés, teintés
vec3 zellige(vec3 tint, vec3 p){
  vec2 q = p.xy*9.5; vec2 i = floor(q), f = fract(q);
  float t = hash13(vec3(i, 3.0));
  vec3 c = mix(tint*.7, tint*1.5 + .03, t*.7 + .3*fbm(vec3(q*1.6, 2.0)));
  float joint = step(min(min(f.x,1.0-f.x), min(f.y,1.0-f.y)), .045);
  return mix(c, vec3(.55,.51,.43), joint);
}

// Plateaux : 0 travertin, 1 marbre vert, 2 noyer
vec3 stoneTop(int id, vec3 p, out float gloss){
  if (id == 0) { float band = fbm(vec3(p.x*2.0, p.y*40.0 + p.z*18.0 + fbm(p*5.0)*3.0, 1.0)); gloss = .35; return mix(vec3(.55,.45,.33), vec3(.77,.69,.57), band); }
  if (id == 1) {
    float w = fbm(p*4.0 + fbm(p*9.0)*1.8);
    float vein = smoothstep(.05, 0.0, abs(w - .5));
    gloss = .9;
    return mix(vec3(.035,.11,.075), vec3(.09,.21,.15), fbm(p*11.0)) + vein*vec3(.45,.55,.46);
  }
  gloss = .6;
  return woodGrain(vec3(.20,.105,.052), p.xz*vec2(1.0,1.0), 3.0);
}

// Tapis : 0 laine écrue, 1 jute, 2 motif losanges
vec3 rugMat(int id, vec2 p){
  float pile = vnoise(vec3(p*110.0, 2.0))*.5 + vnoise(vec3(p*38.0, 5.0))*.5;
  if (id == 0) return vec3(.72,.67,.58) * (.78 + pile*.4) * (.95 + fbm(vec3(p*3.0,1.0))*.1);
  if (id == 1) { float r = sin(p.y*230.0 + vnoise(vec3(p*24.0,0.0))*5.0); return vec3(.47,.33,.17) * (.8 + pile*.35 + r*.12); }
  vec3 base = vec3(.76,.71,.61) * (.8 + pile*.36);
  vec2 q = p*1.9; q += (vnoise(vec3(p*14.0,3.0))-.5)*.05;
  float a = abs(fract(q.x + q.y)-.5), b = abs(fract(q.x - q.y)-.5);
  float line = smoothstep(.04,.015, min(a,b));
  return mix(base, vec3(.11,.09,.07), line*.9);
}

// Tableaux, coordonnées 0..1
vec3 painting(int id, vec2 u){
  float n = fbm(vec3(u*9.0, float(id)));
  float grain = .93 + .14*vnoise(vec3(u*220.0, 1.0));
  vec2 w = u + (vec2(fbm(vec3(u*5.0,2.0)), fbm(vec3(u*5.0,7.0))) - .5)*.05;
  vec3 c;
  if (id == 0) {
    c = vec3(.79,.72,.61);
    c = mix(c, vec3(.13,.19,.14), step(w.y, .42 + .1*sin(w.x*3.4)) );
    c = mix(c, vec3(.62,.34,.10), smoothstep(.012,.0, length((w-vec2(.34,.62))*vec2(1.6,1.0))-.21));
    c = mix(c, vec3(.06,.05,.045), smoothstep(.01,.0, abs(w.y - (.30 + .42*(w.x-.1)*(w.x-.1)))-.009) * step(.12,w.x)*step(w.x,.88));
  } else if (id == 1) {
    c = vec3(.085,.09,.085);
    c = mix(c, vec3(.55,.20,.09), step(abs(w.x-.33),.17)*step(abs(w.y-.56),.3));
    c = mix(c, vec3(.77,.66,.45), step(abs(w.x-.69),.13)*step(abs(w.y-.42),.33));
    c = mix(c, vec3(.20,.29,.30), step(abs(w.x-.55),.3)*step(abs(w.y-.2),.06));
  } else {
    c = vec3(.83,.80,.74);
    for (int i=0;i<5;i++){ float fi=float(i); float y = .2 + fi*.14; float d = abs(w.y - y - .09*sin(w.x*4.0+fi*1.3)); c = mix(c, mix(vec3(.10,.13,.17), vec3(.48,.36,.20), fi/4.0), smoothstep(.034,.018,d)*step(.08,w.x)*step(w.x,.92)); }
  }
  return c * (.9 + n*.2) * grain;
}
`});var cr,ur=te(()=>{cr=`
struct Hit { float t; vec3 n; vec3 p; int m; };

const vec3 RMIN = vec3(-2.9, 0.0, -2.6);
const vec3 RMAX = vec3(2.9, 3.05, 5.4);
const vec4 WIN = vec4(-1.90, 1.75, 0.10, 2.76); // zmin, zmax, ymin, ymax sur le mur gauche
const vec3 NICHE = vec3(1.46, 0.56, 1.90);      // centre x, demi-largeur, naissance de l'arc
const float NY0 = 0.72, NDEPTH = 0.34;
#if ROOM == 0
const vec3 GLOBE = vec3(2.45, 1.50, -2.02);  const float GLOBE_R = .205;
const vec3 MUSH = vec3(-2.36, .72, -2.12);
const vec3 NLAMP = vec3(1.46, 2.33, -2.77);
const vec2 ARTC = vec2(-.62, 1.80), ARTH = vec2(.755, .53);
#elif ROOM == 1
const vec3 GLOBE = vec3(1.30, 1.42, -2.16);  const float GLOBE_R = .17;
const vec3 MUSH = vec3(-1.62, .80, -2.22);
const vec3 NLAMP = vec3(-.2, 2.55, -2.45);
const vec2 ARTC = vec2(-.2, 1.93), ARTH = vec2(.62, .40);
#elif ROOM == 2
const vec3 GLOBE = vec3(-.85, 1.80, -.50);   const float GLOBE_R = .15;
const vec3 MUSH = vec3(1.42, 1.19, -2.28);
const vec3 NLAMP = vec3(-.55, 1.50, -2.42);
const vec2 ARTC = vec2(1.0, 2.3), ARTH = vec2(.3, .2);
#else
const vec3 GLOBE = vec3(.55, 2.22, -1.20);   const float GLOBE_R = .19;
const vec3 MUSH = vec3(-1.12, 1.07, -2.34);
const vec3 NLAMP = vec3(1.46, 2.33, -2.77);
const vec2 ARTC = vec2(2.35, 1.75), ARTH = vec2(.3, .42);
#endif
const float MUSH_R = .075, NLAMP_R = .055;

bool inBounds(vec3 ro, vec3 iv, vec3 lo, vec3 hi, float tmax){
  vec3 a = (lo-ro)*iv, b = (hi-ro)*iv; vec3 mn = min(a,b), mx = max(a,b);
  float tn = max(max(mn.x,mn.y),mn.z), tf = min(min(mx.x,mx.y),mx.z);
  return tn <= tf && tf > 0.0 && tn < tmax;
}

void hitBox(vec3 ro, vec3 rd, vec3 c, vec3 b, int m, inout Hit h){
  vec3 o = ro-c; vec3 iv = 1.0/rd; vec3 n = iv*o; vec3 k = abs(iv)*b;
  vec3 t1 = -n-k, t2 = -n+k;
  float tN = max(max(t1.x,t1.y),t1.z), tF = min(min(t2.x,t2.y),t2.z);
  if (tN > tF || tN < 1e-4 || tN >= h.t) return;
  h.t = tN; h.n = -sign(rd)*step(t1.yzx,t1.xyz)*step(t1.zxy,t1.xyz); h.p = ro+rd*tN; h.m = m;
}

// Boîte à arêtes arrondies (méthode analytique d'Inigo Quilez). b = demi-dimensions totales.
void hitRound(vec3 ro, vec3 rd, vec3 b, float rad, int m, inout Hit h){
  vec3 size = b - rad;
  vec3 iv = 1.0/rd; vec3 n = iv*ro; vec3 k = abs(iv)*b;
  vec3 t1 = -n-k, t2 = -n+k;
  float tN = max(max(t1.x,t1.y),t1.z), tF = min(min(t2.x,t2.y),t2.z);
  if (tN > tF || tF < 0.0 || tN >= h.t) return;
  float t = tN;
  vec3 pos = ro+t*rd; vec3 s = sign(pos);
  vec3 o = ro*s, d = rd*s; pos *= s;
  pos -= size; pos = max(pos.xyz, pos.yzx);
  if (min(min(pos.x,pos.y),pos.z) >= 0.0) {
    vec3 oc = o - size, dd = d*d, oo = oc*oc, od = oc*d; float ra2 = rad*rad;
    t = 1e20;
    { float B = od.x+od.y+od.z, C = oo.x+oo.y+oo.z-ra2, H = B*B-C; if (H > 0.0) t = -B-sqrt(H); }
    { float A = dd.y+dd.z, B = od.y+od.z, C = oo.y+oo.z-ra2, H = B*B-A*C; if (H > 0.0){ H = (-B-sqrt(H))/A; if (H > 0.0 && H < t && abs(o.x+d.x*H) < size.x) t = H; } }
    { float A = dd.z+dd.x, B = od.z+od.x, C = oo.z+oo.x-ra2, H = B*B-A*C; if (H > 0.0){ H = (-B-sqrt(H))/A; if (H > 0.0 && H < t && abs(o.y+d.y*H) < size.y) t = H; } }
    { float A = dd.x+dd.y, B = od.x+od.y, C = oo.x+oo.y-ra2, H = B*B-A*C; if (H > 0.0){ H = (-B-sqrt(H))/A; if (H > 0.0 && H < t && abs(o.z+d.z*H) < size.z) t = H; } }
    if (t > 1e19) return;
  }
  if (t < 1e-4 || t >= h.t) return;
  vec3 p = ro+rd*t;
  h.t = t; h.n = sign(p)*normalize(max(abs(p)-size, 0.0) + 1e-6); h.p = p; h.m = m;
}
void rbox(vec3 ro, vec3 rd, vec3 c, vec3 b, float r, int m, inout Hit h){
  float before = h.t; hitRound(ro-c, rd, b, r, m, h); if (h.t < before) h.p += c;
}
// Boîte arrondie tournée autour de y puis inclinée autour de x
void rboxR(vec3 ro, vec3 rd, vec3 c, float yaw, float tilt, vec3 b, float r, int m, inout Hit h){
  float cy = cos(yaw), sy = sin(yaw), ct = cos(tilt), st = sin(tilt);
  mat3 R = mat3(cy,0,-sy, 0,1,0, sy,0,cy) * mat3(1,0,0, 0,ct,st, 0,-st,ct);
  mat3 Ri = transpose(R);
  float before = h.t;
  hitRound(Ri*(ro-c), Ri*rd, b, r, m, h);
  if (h.t < before) { h.n = R*h.n; h.p = h.p + c; }
}

void hitCyl(vec3 ro, vec3 rd, vec3 c, float r, float y0, float y1, int m, inout Hit h){
  vec3 o = ro-c;
  float a = dot(rd.xz,rd.xz), b = dot(o.xz,rd.xz), cc = dot(o.xz,o.xz)-r*r;
  float d = b*b-a*cc;
  if (d < 0.0) return;
  if (a > 1e-7) {
    float t = (-b-sqrt(d))/a; float y = o.y+rd.y*t;
    if (t > 1e-4 && t < h.t && y > y0 && y < y1) { h.t = t; h.n = vec3(o.x+rd.x*t, 0.0, o.z+rd.z*t)/r; h.p = ro+rd*t; h.m = m; }
  }
  if (abs(rd.y) > 1e-6) {
    float yc = rd.y < 0.0 ? y1 : y0; float t = (yc-o.y)/rd.y; vec2 q = o.xz+rd.xz*t;
    if (t > 1e-4 && t < h.t && dot(q,q) < r*r) { h.t = t; h.n = vec3(0.0, -sign(rd.y), 0.0); h.p = ro+rd*t; h.m = m; }
  }
}

void hitEll(vec3 ro, vec3 rd, vec3 c, vec3 r, int m, inout Hit h){
  vec3 o = (ro-c)/r, d = rd/r;
  float a = dot(d,d), b = dot(o,d), cc = dot(o,o)-1.0, k = b*b-a*cc;
  if (k < 0.0) return;
  float t = (-b-sqrt(k))/a;
  if (t < 1e-4 || t >= h.t) return;
  h.t = t; h.p = ro+rd*t; h.n = normalize((h.p-c)/(r*r)); h.m = m;
}

// Dossier cintré du fauteuil : secteur d'anneau, arrondi aux deux bouts
void hitArc(vec3 ro, vec3 rd, vec3 c, float yaw, float rin, float rout, float y0, float y1, float cosA, int m, inout Hit h){
  vec3 o = ro-c; vec2 back = vec2(sin(yaw), cos(yaw));
  float a = dot(rd.xz,rd.xz), b = dot(o.xz,rd.xz);
  for (int i=0;i<2;i++){
    float r = i==0 ? rout : rin;
    float cc = dot(o.xz,o.xz)-r*r, d = b*b-a*cc;
    if (d < 0.0) continue;
    for (int j=0;j<2;j++){
      float t = (-b + (j==0 ? -sqrt(d) : sqrt(d)))/a;
      if (t < 1e-4 || t >= h.t) continue;
      vec3 p = o+rd*t; vec2 q = p.xz/r;
      if (p.y < y0 || p.y > y1 || dot(q,back) < cosA) continue;
      vec3 n = vec3(q.x, 0.0, q.y) * (i==0 ? 1.0 : -1.0);
      h.t = t; h.n = dot(n,rd) > 0.0 ? -n : n; h.p = ro+rd*t; h.m = m;
    }
  }
  if (rd.y < -1e-5) {
    float t = (y1-o.y)/rd.y; vec3 p = o+rd*t; float l = length(p.xz);
    if (t > 1e-4 && t < h.t && l > rin && l < rout && dot(p.xz/l,back) > cosA) { h.t = t; h.n = vec3(0,1,0); h.p = ro+rd*t; h.m = m; }
  }
  float A = acos(cosA), rm = (rin+rout)*.5, rr = (rout-rin)*.5;
  for (int i=0;i<2;i++){
    float an = yaw + (i==0 ? A : -A);
    vec3 e = c + vec3(sin(an)*rm, 0.0, cos(an)*rm);
    hitCyl(ro, rd, e, rr, y0, y1, m, h);
    hitEll(ro, rd, e + vec3(0,y1,0), vec3(rr, rr*.55, rr), m, h);
  }
}

// Niche en arc dans le mur du fond
bool inNiche(vec2 q){
  if (q.y < NY0) return false;
  if (q.y <= NICHE.z) return abs(q.x-NICHE.x) < NICHE.y;
  vec2 d = q - vec2(NICHE.x, NICHE.z); return dot(d,d) < NICHE.y*NICHE.y;
}
void hitNiche(vec3 ro, vec3 rd, float t0, inout Hit h){
  float best = 1e9; vec3 nn = vec3(0,0,1);
  float t = (RMIN.z-NDEPTH-ro.z)/rd.z;
  if (t > t0) { best = t; nn = vec3(0,0,1); }
  if (abs(rd.x) > 1e-6) {
    float sx = NICHE.x + (rd.x > 0.0 ? NICHE.y : -NICHE.y);
    t = (sx-ro.x)/rd.x; float y = ro.y+rd.y*t;
    if (t > t0-1e-4 && t < best && y >= NY0 && y <= NICHE.z) { best = t; nn = vec3(-sign(rd.x),0,0); }
  }
  if (rd.y < 0.0) { t = (NY0-ro.y)/rd.y; if (t > t0-1e-4 && t < best) { best = t; nn = vec3(0,1,0); } }
  vec2 o = ro.xy - vec2(NICHE.x, NICHE.z);
  float a = dot(rd.xy,rd.xy), b = dot(o,rd.xy), c = dot(o,o)-NICHE.y*NICHE.y, d = b*b-a*c;
  if (d > 0.0 && a > 1e-7) { t = (-b+sqrt(d))/a; vec2 q = o+rd.xy*t; if (t > t0 && t < best && q.y > 0.0) { best = t; nn = vec3(-normalize(q),0); } }
  if (best < h.t) { h.t = best; h.n = nn; h.p = ro+rd*best; h.m = 22; }
}

uniform float uHasChair, uHasTable, uHasRug, uHasFloorLamp, uHasTableLamp, uHasPlant, uHasArt, uHasCurtain, uNicheDeco;
uniform vec4 uLeafP[34];
uniform vec4 uLeafN[34];

bool nichePrimsNear(vec3 ro, vec3 iv, float tmax){
  return inBounds(ro, iv, vec3(.86,.7,-2.95), vec3(2.06,2.52,-2.58), tmax);
}

Hit trace(vec3 ro, vec3 rd, float tmax){
  Hit h; h.t = tmax; h.m = 0; h.n = vec3(0); h.p = vec3(0);
  vec3 iv = 1.0/rd;

  // enveloppe de la pièce
  vec3 tp = (mix(RMIN, RMAX, step(0.0, rd)) - ro)*iv;
  float t = min(min(tp.x,tp.y),tp.z);
  if (t > 1e-4 && t < h.t) {
    vec3 p = ro+rd*t;
    if (t == tp.y) {
      h.t = t; h.p = p; h.n = vec3(0, -sign(rd.y), 0); h.m = rd.y < 0.0 ? 1 : 3;
    } else if (t == tp.x) {
      bool open = rd.x < 0.0 && p.z > WIN.x && p.z < WIN.y && p.y > WIN.z && p.y < WIN.w;
      if (!open) { h.t = t; h.p = p; h.n = vec3(-sign(rd.x),0,0); h.m = 2; }
    } else {
      if ((ROOM == 0 || ROOM == 3) && rd.z < 0.0 && inNiche(p.xy)) hitNiche(ro, rd, t, h);
      else { h.t = t; h.p = p; h.n = vec3(0,0,-sign(rd.z)); h.m = 2; }
    }
  }

  // huisseries, plinthes, corniche
  if (inBounds(ro, iv, vec3(-2.95,0.0,-1.95), vec3(-2.82,2.85,1.8), h.t)) {
    for (int i=0;i<4;i++) hitBox(ro, rd, vec3(-2.89, 1.43, -1.90 + float(i)*1.2167), vec3(.035,1.34,.022), 11, h);
    hitBox(ro, rd, vec3(-2.89, 2.19, -.07), vec3(.03,.018,1.84), 11, h);
    hitBox(ro, rd, vec3(-2.87, .10, -.07), vec3(.07,.035,1.90), 23, h);
    hitBox(ro, rd, vec3(-2.89, 2.76, -.07), vec3(.035,.025,1.84), 11, h);
  }
  hitBox(ro, rd, vec3(0.0,.05,-2.59), vec3(2.9,.05,.014), 23, h);
  hitBox(ro, rd, vec3(0.0,2.98,-2.565), vec3(2.9,.07,.035), 23, h);
  hitBox(ro, rd, vec3(-2.865,2.98,1.4), vec3(.035,.07,4.0), 23, h);
  hitBox(ro, rd, vec3(-2.888,.05,2.9), vec3(.012,.05,1.1), 23, h);

#if ROOM == 0
  // canapé
  if (inBounds(ro, iv, vec3(-2.02,0.0,-2.55), vec3(.86,1.0,-1.38), h.t)) {
    rbox(ro, rd, vec3(-.58,.19,-1.96), vec3(1.38,.13,.50), .05, 4, h);
    for (int i=0;i<3;i++){
      float x = -1.38 + float(i)*.80;
      rbox(ro, rd, vec3(x,.385,-1.88), vec3(.398,.093,.45), .07, 4, h);
      rboxR(ro, rd, vec3(x,.64,-2.27), 0.0, -.16, vec3(.396,.23,.125), .11, 4, h);
    }
    rbox(ro, rd, vec3(-1.87,.36,-1.96), vec3(.115,.24,.52), .09, 4, h);
    rbox(ro, rd, vec3(.71,.36,-1.96), vec3(.115,.24,.52), .09, 4, h);
    for (int i=0;i<2;i++) hitBox(ro, rd, vec3(-.58 + (i==0?-1.3:1.3), .03, -1.55), vec3(.03,.03,.03), 11, h);
    rboxR(ro, rd, vec3(-1.53,.65,-2.04), .36, -.30, vec3(.22,.20,.07), .068, 5, h);
    rboxR(ro, rd, vec3(.38,.64,-2.05), -.42, -.26, vec3(.21,.19,.065), .063, 5, h);
  }

  // tapis
  if (uHasRug > .5) rbox(ro, rd, vec3(-.35,.006,-.85), vec3(1.72,.008,1.25), .006, 9, h);

  // table basse
  if (uHasTable > .5 && inBounds(ro, iv, vec3(-.98,0.0,-1.22), vec3(.28,.82,.04), h.t)) {
    vec3 c = vec3(-.35,0.0,-.60);
    hitCyl(ro, rd, c, .54, .29, .352, 7, h);
    hitCyl(ro, rd, c, .25, 0.012, .29, 8, h);
    hitEll(ro, rd, vec3(-.50,.462,-.70), vec3(.108,.115,.108), 21, h);
    hitCyl(ro, rd, vec3(-.50,0.0,-.70), .036, .55, .635, 21, h);
    hitBox(ro, rd, vec3(-.16,.368,-.46), vec3(.15,.016,.11), 20, h);
    hitBox(ro, rd, vec3(-.15,.396,-.47), vec3(.125,.012,.092), 20, h);
    hitEll(ro, rd, vec3(-.15,.432,-.47), vec3(.052,.026,.052), 12, h);
  }

  // fauteuil
  if (uHasChair > .5 && inBounds(ro, iv, vec3(.98,0.0,-1.25), vec3(2.14,.95,-.09), h.t)) {
    vec3 c = vec3(1.56,0.0,-.67);
    hitArc(ro, rd, c, 2.42, .38, .50, .14, .74, -.05, 6, h);
    hitCyl(ro, rd, c, .385, .22, .34, 6, h);
    hitEll(ro, rd, c+vec3(0,.345,0), vec3(.375,.10,.375), 6, h);
    hitCyl(ro, rd, c, .30, .19, .22, 11, h);
    for (int i=0;i<4;i++){ float a = 2.42 + .785 + float(i)*1.5708; hitCyl(ro, rd, c + vec3(sin(a)*.30, 0.0, cos(a)*.30), .018, 0.0, .20, 12, h); }
  }

  // lampadaire
  if (uHasFloorLamp > .5) {
    if (inBounds(ro, iv, vec3(2.2,0.0,-2.3), vec3(2.7,1.75,-1.75), h.t)) {
      hitCyl(ro, rd, vec3(GLOBE.x,0.0,GLOBE.z), .012, 0.0, GLOBE.y-GLOBE_R+.02, 11, h);
      hitCyl(ro, rd, vec3(GLOBE.x,0.0,GLOBE.z), .17, 0.0, .022, 11, h);
      hitEll(ro, rd, GLOBE, vec3(GLOBE_R, GLOBE_R*.92, GLOBE_R), 15, h);
    }
  }

  // bout de canapé et lampe champignon
  if (uHasTableLamp > .5 && inBounds(ro, iv, vec3(-2.62,0.0,-2.38), vec3(-2.1,.96,-1.86), h.t)) {
    vec3 c = vec3(MUSH.x,0.0,MUSH.z);
    hitCyl(ro, rd, c, .24, .46, .50, 23, h);
    hitCyl(ro, rd, c, .07, 0.0, .46, 23, h);
    hitCyl(ro, rd, c, .016, .50, .77, 12, h);
    hitCyl(ro, rd, c, .085, .50, .515, 12, h);
    // coupole : demi-ellipsoïde ouvert vers le bas
    vec3 dc = vec3(MUSH.x, .77, MUSH.z); vec3 r = vec3(.19,.14,.19);
    vec3 o = (ro-dc)/r, d = rd/r;
    float a = dot(d,d), b = dot(o,d), cc = dot(o,o)-1.0, k = b*b-a*cc;
    if (k > 0.0) {
      for (int j=0;j<2;j++){
        float tt = (-b + (j==0 ? -sqrt(k) : sqrt(k)))/a;
        if (tt < 1e-4 || tt >= h.t) continue;
        vec3 p = ro+rd*tt; if (p.y < dc.y) continue;
        vec3 n = normalize((p-dc)/(r*r)); bool inside = dot(n,rd) > 0.0;
        h.t = tt; h.p = p; h.n = inside ? -n : n; h.m = 16; break;
      }
    }
  }

#elif ROOM == 1
  // chambre : lit, tête de lit, chevets, banc
  if (inBounds(ro, iv, vec3(-2.0,0.0,-2.65), vec3(1.6,1.5,.15), h.t)) {
    for (int i=0;i<7;i++){
      float x = -1.16 + float(i)*.32;
      rbox(ro, rd, vec3(x,.80,-2.50), vec3(.157,.50,.075), .07, 4, h);
    }
    rbox(ro, rd, vec3(-.2,.19,-1.45), vec3(1.0,.11,1.04), .02, 7, h);
    rbox(ro, rd, vec3(-.2,.38,-1.47), vec3(.92,.10,.99), .07, 25, h);
    rbox(ro, rd, vec3(-.2,.47,-1.22), vec3(.955,.055,.76), .045, 26, h);
    rbox(ro, rd, vec3(-.2,.515,-.72), vec3(.97,.03,.24), .028, 5, h);
    for (int i=0;i<2;i++){
      float x = -.66 + float(i)*.92;
      rboxR(ro, rd, vec3(x,.62,-2.28), 0.0, -.42, vec3(.40,.20,.085), .082, 25, h);
      rboxR(ro, rd, vec3(x*.62-.08,.60,-2.06), (i==0?.14:-.11), -.36, vec3(.23,.165,.07), .068, 5, h);
    }
    for (int i=0;i<2;i++){
      float x = i==0 ? -1.62 : 1.22;
      hitCyl(ro, rd, vec3(x,0.0,-2.22), .26, .50, .55, 7, h);
      hitCyl(ro, rd, vec3(x,0.0,-2.22), .075, 0.0, .50, 7, h);
    }
    hitEll(ro, rd, vec3(1.28,.64,-2.22), vec3(.075,.09,.075), 21, h);
    hitBox(ro, rd, vec3(1.11,.567,-2.15), vec3(.11,.017,.09), 20, h);
  }
  if (uHasRug > .5) rbox(ro, rd, vec3(-.2,.006,-.75), vec3(1.55,.008,1.20), .006, 9, h);
  if (uHasChair > .5 && inBounds(ro, iv, vec3(-.9,0.0,-.45), vec3(.5,.45,.05), h.t)) {
    rbox(ro, rd, vec3(-.2,.33,-.18), vec3(.62,.075,.19), .06, 6, h);
    for (int i=0;i<4;i++) hitCyl(ro, rd, vec3(-.2 + ((i<2)?-.54:.54), 0.0, -.18 + ((i==1||i==3)?.13:-.13)), .016, 0.0, .26, 12, h);
  }
  if (uHasFloorLamp > .5 && inBounds(ro, iv, vec3(1.08,1.2,-2.4), vec3(1.55,3.05,-1.9), h.t)) {
    hitCyl(ro, rd, vec3(GLOBE.x,0.0,GLOBE.z), .006, GLOBE.y, 3.05, 11, h);
    hitEll(ro, rd, GLOBE, vec3(GLOBE_R, GLOBE_R*.9, GLOBE_R), 15, h);
  }
  if (uHasTableLamp > .5 && inBounds(ro, iv, vec3(-1.85,.5,-2.45), vec3(-1.38,1.05,-2.0), h.t)) {
    hitCyl(ro, rd, vec3(MUSH.x,0.0,MUSH.z), .014, .55, .85, 12, h);
    hitCyl(ro, rd, vec3(MUSH.x,0.0,MUSH.z), .08, .55, .565, 12, h);
    // coupole : demi-ellipsoïde ouvert vers le bas
    vec3 dc = vec3(MUSH.x, .84, MUSH.z); vec3 r = vec3(.19,.14,.19);
    vec3 o = (ro-dc)/r, d = rd/r;
    float a = dot(d,d), b = dot(o,d), cc = dot(o,o)-1.0, k = b*b-a*cc;
    if (k > 0.0) {
      for (int j=0;j<2;j++){
        float tt = (-b + (j==0 ? -sqrt(k) : sqrt(k)))/a;
        if (tt < 1e-4 || tt >= h.t) continue;
        vec3 p = ro+rd*tt; if (p.y < dc.y) continue;
        vec3 n = normalize((p-dc)/(r*r)); bool inside = dot(n,rd) > 0.0;
        h.t = tt; h.p = p; h.n = inside ? -n : n; h.m = 16; break;
      }
    }
  }
#elif ROOM == 2
  // cuisine : meubles bas, plan de travail, crédence, îlot
  if (inBounds(ro, iv, vec3(-2.25,0.0,-2.65), vec3(2.75,2.65,-1.9), h.t)) {
    hitBox(ro, rd, vec3(-.12,.47,-2.31), vec3(1.93,.40,.27), 11, h);
    for (int i=0;i<6;i++){
      float x = -1.73 + float(i)*.645;
      rbox(ro, rd, vec3(x,.49,-2.025), vec3(.318,.385,.014), .006, 4, h);
      hitBox(ro, rd, vec3(x,.83,-1.995), vec3(.12,.007,.012), 12, h);
    }
    rbox(ro, rd, vec3(-.12,.91,-2.29), vec3(1.99,.03,.33), .006, 7, h);
    hitBox(ro, rd, vec3(-.12,1.23,-2.585), vec3(1.93,.29,.012), 27, h);
    hitBox(ro, rd, vec3(-.6,1.60,-2.46), vec3(1.25,.022,.14), 14, h);
    hitBox(ro, rd, vec3(-.6,2.05,-2.46), vec3(1.25,.022,.14), 14, h);
    for (int i=0;i<7;i++){
      float fi = float(i);
      hitCyl(ro, rd, vec3(-1.68+fi*.16,0.0,-2.47), .058, 1.622, 1.70+.05*sin(fi*4.0), 21, h);
      hitEll(ro, rd, vec3(-1.6+fi*.31,2.17,-2.46), vec3(.07,.10+.025*sin(fi*7.0),.07), (i==2||i==5)?17:21, h);
    }
    hitBox(ro, rd, vec3(.2,1.76,-2.50), vec3(.13,.14,.018), 14, h);
    hitBox(ro, rd, vec3(.47,1.73,-2.50), vec3(.09,.11,.018), 20, h);
    // évier et robinet, plaque de cuisson
    hitCyl(ro, rd, vec3(-.95,0.0,-2.42), .018, .94, 1.20, 12, h);
    hitBox(ro, rd, vec3(-.95,1.20,-2.33), vec3(.014,.014,.10), 12, h);
    hitBox(ro, rd, vec3(.42,.944,-2.27), vec3(.30,.006,.22), 11, h);
    hitCyl(ro, rd, vec3(.42,0.0,-2.3), .12, .95, 1.06, 12, h);
    // planche, pots
    hitBox(ro, rd, vec3(-1.72,1.12,-2.54), vec3(.13,.18,.016), 14, h);
    hitCyl(ro, rd, vec3(1.02,0.0,-2.36), .07, .94, 1.12, 17, h);
    // colonne haute
    rbox(ro, rd, vec3(2.22,1.22,-2.31), vec3(.36,1.21,.29), .008, 4, h);
    hitBox(ro, rd, vec3(1.93,1.22,-2.015), vec3(.008,.34,.012), 12, h);
  }
  if (uHasTable > .5 && inBounds(ro, iv, vec3(-1.45,0.0,-1.0), vec3(.75,1.1,.0), h.t)) {
    rbox(ro, rd, vec3(-.35,.45,-.55), vec3(.93,.43,.34), .008, 4, h);
    for (int i=0;i<12;i++) hitCyl(ro, rd, vec3(-1.21+float(i)*.156,0.0,-.21), .026, .06, .86, 4, h);
    rbox(ro, rd, vec3(-.35,.91,-.52), vec3(1.05,.032,.43), .008, 7, h);
    hitEll(ro, rd, vec3(.12,.985,-.55), vec3(.17,.05,.17), 21, h);
    hitEll(ro, rd, vec3(.09,1.03,-.55), vec3(.055,.055,.055), 5, h);
    hitEll(ro, rd, vec3(.19,1.025,-.51), vec3(.048,.048,.048), 17, h);
    hitCyl(ro, rd, vec3(-.82,0.0,-.58), .045, .94, 1.16, 21, h);
  }
  if (uHasChair > .5 && inBounds(ro, iv, vec3(-1.1,0.0,-.1), vec3(.55,.75,.45), h.t)) {
    for (int k=0;k<2;k++){
      vec3 c = vec3(-.78 + float(k)*.95, 0.0, .15);
      hitCyl(ro, rd, c, .165, .62, .665, 6, h);
      hitEll(ro, rd, c+vec3(0,.665,0), vec3(.162,.035,.162), 6, h);
      for (int i=0;i<4;i++){ float a = .785 + float(i)*1.5708; hitCyl(ro, rd, c + vec3(sin(a)*.12, 0.0, cos(a)*.12), .012, 0.0, .62, 11, h); }
      hitCyl(ro, rd, c, .14, .22, .235, 12, h);
    }
  }
  if (uHasRug > .5) rbox(ro, rd, vec3(-.2,.006,-1.45), vec3(1.6,.008,.36), .006, 9, h);
  if (uHasFloorLamp > .5 && inBounds(ro, iv, vec3(-1.05,1.6,-.7), vec3(.35,3.05,-.3), h.t)) {
    for (int k=0;k<2;k++){
      vec3 c = GLOBE + vec3(float(k)*1.0, 0.0, 0.0);
      hitCyl(ro, rd, vec3(c.x,0.0,c.z), .005, c.y, 3.05, 11, h);
      hitEll(ro, rd, c, vec3(GLOBE_R, GLOBE_R*.82, GLOBE_R), 15, h);
    }
  }
  if (uHasTableLamp > .5 && inBounds(ro, iv, vec3(1.2,.9,-2.5), vec3(1.65,1.4,-2.05), h.t)) {
    hitCyl(ro, rd, vec3(MUSH.x,0.0,MUSH.z), .014, .94, 1.22, 12, h);
    hitCyl(ro, rd, vec3(MUSH.x,0.0,MUSH.z), .08, .94, .955, 12, h);
    // coupole : demi-ellipsoïde ouvert vers le bas
    vec3 dc = vec3(MUSH.x, 1.21, MUSH.z); vec3 r = vec3(.19,.14,.19);
    vec3 o = (ro-dc)/r, d = rd/r;
    float a = dot(d,d), b = dot(o,d), cc = dot(o,o)-1.0, k = b*b-a*cc;
    if (k > 0.0) {
      for (int j=0;j<2;j++){
        float tt = (-b + (j==0 ? -sqrt(k) : sqrt(k)))/a;
        if (tt < 1e-4 || tt >= h.t) continue;
        vec3 p = ro+rd*tt; if (p.y < dc.y) continue;
        vec3 n = normalize((p-dc)/(r*r)); bool inside = dot(n,rd) > 0.0;
        h.t = tt; h.p = p; h.n = inside ? -n : n; h.m = 16; break;
      }
    }
  }
#else
  // entrée : console, miroir rond, banc sous la niche, patères
  if (inBounds(ro, iv, vec3(-1.45,0.0,-2.65), vec3(.2,2.3,-2.1), h.t)) {
    hitEll(ro, rd, vec3(-.62,1.62,-2.585), vec3(.50,.50,.022), 12, h);
    hitEll(ro, rd, vec3(-.62,1.62,-2.562), vec3(.462,.462,.022), 28, h);
    if (uHasTable > .5) {
      rbox(ro, rd, vec3(-.62,.82,-2.37), vec3(.74,.028,.20), .01, 7, h);
      for (int i=0;i<2;i++) rbox(ro, rd, vec3(-.62 + (i==0?-.62:.62), .40, -2.37), vec3(.035,.40,.17), .01, 7, h);
      hitEll(ro, rd, vec3(-.30,.98,-2.38), vec3(.085,.13,.085), 21, h);
      hitCyl(ro, rd, vec3(-.30,0.0,-2.38), .026, 1.09, 1.20, 21, h);
      hitCyl(ro, rd, vec3(-.62,0.0,-2.34), .12, .848, .875, 12, h);
      hitBox(ro, rd, vec3(.0,.865,-2.36), vec3(.09,.017,.12), 20, h);
    }
  }
  if (uHasTableLamp > .5 && inBounds(ro, iv, vec3(-1.35,.8,-2.55), vec3(-.9,1.3,-2.1), h.t)) {
    hitCyl(ro, rd, vec3(MUSH.x,0.0,MUSH.z), .012, .848, 1.10, 12, h);
    hitCyl(ro, rd, vec3(MUSH.x,0.0,MUSH.z), .07, .848, .862, 12, h);
    // coupole : demi-ellipsoïde ouvert vers le bas
    vec3 dc = vec3(MUSH.x, 1.09, MUSH.z); vec3 r = vec3(.15,.11,.15);
    vec3 o = (ro-dc)/r, d = rd/r;
    float a = dot(d,d), b = dot(o,d), cc = dot(o,o)-1.0, k = b*b-a*cc;
    if (k > 0.0) {
      for (int j=0;j<2;j++){
        float tt = (-b + (j==0 ? -sqrt(k) : sqrt(k)))/a;
        if (tt < 1e-4 || tt >= h.t) continue;
        vec3 p = ro+rd*tt; if (p.y < dc.y) continue;
        vec3 n = normalize((p-dc)/(r*r)); bool inside = dot(n,rd) > 0.0;
        h.t = tt; h.p = p; h.n = inside ? -n : n; h.m = 16; break;
      }
    }
  }
  if (uHasChair > .5 && inBounds(ro, iv, vec3(.6,0.0,-2.6), vec3(2.35,.8,-2.0), h.t)) {
    rbox(ro, rd, vec3(1.46,.45,-2.33), vec3(.78,.065,.24), .055, 6, h);
    for (int i=0;i<4;i++) rbox(ro, rd, vec3(1.46 + ((i<2)?-.70:.70), .19, -2.33 + ((i==1||i==3)?.17:-.17)), vec3(.028,.19,.028), .008, 7, h);
    rboxR(ro, rd, vec3(1.02,.66,-2.47), .12, -.18, vec3(.21,.18,.065), .062, 5, h);
  }
  if (inBounds(ro, iv, vec3(1.9,0.0,-2.62), vec3(2.85,2.1,-2.2), h.t)) {
    hitBox(ro, rd, vec3(2.38,1.90,-2.565), vec3(.42,.045,.022), 14, h);
    for (int i=0;i<3;i++) hitEll(ro, rd, vec3(2.08+float(i)*.30,1.87,-2.52), vec3(.028,.028,.06), 12, h);
    rbox(ro, rd, vec3(2.38,1.34,-2.50), vec3(.16,.52,.07), .065, 30, h);
    hitCyl(ro, rd, vec3(2.45,0.0,-2.36), .11, 0.0, .46, 21, h);
  }
  if (uHasPlant > .5) hitCyl(ro, rd, vec3(.45,0.0,-2.3), .17, 0.0, .34, 29, h);
  if (uHasRug > .5) rbox(ro, rd, vec3(-.1,.006,-.55), vec3(.62,.008,1.7), .006, 9, h);
  if (uHasFloorLamp > .5 && inBounds(ro, iv, vec3(.3,2.0,-1.45), vec3(.8,3.05,-.95), h.t)) {
    hitCyl(ro, rd, vec3(GLOBE.x,0.0,GLOBE.z), .006, GLOBE.y, 3.05, 11, h);
    hitEll(ro, rd, GLOBE, vec3(GLOBE_R, GLOBE_R*.72, GLOBE_R), 15, h);
  }
#endif

  // arbre en pot près de la fenêtre
  if (uHasPlant > .5 && inBounds(ro, iv, vec3(-2.88,0.0,-.98), vec3(-1.6,2.32,.3), h.t)) {
    vec3 c = vec3(-2.28,0.0,-.36);
    hitCyl(ro, rd, c, .235, 0.0, .44, 17, h);
    hitCyl(ro, rd, c, .022, .44, 1.34, 19, h);
    hitCyl(ro, rd, c+vec3(.07,0,.03), .012, .9, 1.55, 19, h);
    if (inBounds(ro, iv, vec3(-2.85,1.02,-.95), vec3(-1.66,2.3,.24), h.t)) {
      for (int i=0;i<34;i++){
        vec3 lc = uLeafP[i].xyz; vec3 ln = uLeafN[i].xyz;
        float dn = dot(rd,ln); if (abs(dn) < 1e-4) continue;
        float tt = dot(lc-ro,ln)/dn; if (tt < 1e-4 || tt >= h.t) continue;
        vec3 q = ro+rd*tt-lc;
        if (dot(q,q) > .022) continue;
        vec3 u = normalize(cross(ln, vec3(.3,1.0,.2))), v = cross(ln,u);
        vec2 e = vec2(dot(q,u), dot(q,v));
        vec2 s = vec2(uLeafP[i].w, uLeafN[i].w);
        bool leaf = false;
        for (int k=0;k<3;k++){
          vec2 d = k==0 ? vec2(.96,.28) : k==1 ? vec2(-.72,.69) : vec2(-.17,-.98);
          vec2 w = e - d*s.x*1.05;
          vec2 l = vec2(dot(w,d)/s.x, dot(w,vec2(-d.y,d.x))/s.y);
          if (dot(l,l) < 1.0) { leaf = true; break; }
        }
        if (!leaf) continue;
        h.t = tt; h.p = q+lc; h.n = dn > 0.0 ? -ln : ln; h.m = 18;
      }
    }
  }

  // rideau : plis verticaux
  if (uHasCurtain > .5 && inBounds(ro, iv, vec3(-2.9,0.0,-2.58), vec3(-2.68,2.9,-1.72), h.t)) {
    for (int i=0;i<8;i++){
      float fi = float(i);
      hitCyl(ro, rd, vec3(-2.80 + .022*sin(fi*2.3), 0.0, -2.50 + fi*.094), .058 + .008*sin(fi*5.1), .012, 2.86, 10, h);
    }
    hitBox(ro, rd, vec3(-2.82,2.88,-.3), vec3(.012,.012,2.3), 11, h);
  }

  // tableau
  if (uHasArt > .5) {
    hitBox(ro, rd, vec3(ARTC,-2.575), vec3(ARTH+.045,.028), 14, h);
    hitBox(ro, rd, vec3(ARTC,-2.56), vec3(ARTH,.022), 13, h);
  }

#if ROOM == 0 || ROOM == 3
  // étagère et objets de la niche
  if (nichePrimsNear(ro, iv, h.t)) {
    hitBox(ro, rd, vec3(1.46,1.40,-2.77), vec3(.56,.018,.165), 23, h);
    hitBox(ro, rd, vec3(1.46,1.94,-2.77), vec3(.56,.018,.165), 23, h);
    hitEll(ro, rd, vec3(1.18,.95,-2.77), vec3(.14,.23,.14), 21, h);
    hitCyl(ro, rd, vec3(1.18,0.0,-2.77), .042, 1.14, 1.24, 21, h);
    hitBox(ro, rd, vec3(1.68,.76,-2.77), vec3(.21,.04,.13), 20, h);
    hitBox(ro, rd, vec3(1.71,.835,-2.77), vec3(.17,.034,.12), 20, h);
    hitEll(ro, rd, vec3(1.72,.955,-2.77), vec3(.085,.085,.085), 12, h);
    for (int i=0;i<5;i++){
      float fi = float(i);
      hitBox(ro, rd, vec3(1.0+fi*.062, 1.56 + .012*sin(fi*7.0), -2.78), vec3(.026, .145 + .012*sin(fi*7.0), .10), 20, h);
    }
    hitCyl(ro, rd, vec3(1.72,0.0,-2.77), .085, 1.418, 1.66, 17, h);
    hitEll(ro, rd, vec3(1.30,2.12,-2.77), vec3(.11,.16,.11), 8, h);
    hitEll(ro, rd, vec3(1.60,2.05,-2.77), vec3(.085,.09,.085), 21, h);
  }
#endif
  return h;
}
`});var dr,pr,mr,fr,vr,hr=te(()=>{lr();ur();dr=`#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.0-1.0, 0.0, 1.0); }`,pr=t=>`#version 300 es
#define ROOM ${t}
precision highp float;
precision highp int;
layout(location=0) out vec4 oIrr;
layout(location=1) out vec4 oAlb;
layout(location=2) out vec4 oNd;
uniform sampler2D tIrr, tAlb, tNd;
uniform vec2 uRes;
uniform uint uFrame;
uniform float uAlpha;
uniform int uBounces;
uniform vec3 uCamPos, uCamF, uCamR, uCamU;
uniform float uTan, uShift;
uniform vec3 uSunDir, uSunCol, uSkyZen, uSkyHor, uLampG, uLampM, uLampN;
uniform float uNight;
uniform int uFloor, uSofaKind, uCushKind, uChairKind, uTable, uRug, uArt;
uniform vec3 uWall, uSofa, uCush, uChair, uCurtain;

${ir}
${sr}
${cr}

uint seed;
float rnd(){ seed = seed*747796405u + 2891336453u; uint w = ((seed >> ((seed >> 28u) + 4u)) ^ seed)*277803737u; return float((w >> 22u) ^ w) / 4294967296.0; }

vec3 cosineDir(vec3 n){
  float a = 6.2831853*rnd(), z = rnd()*2.0-1.0;
  vec3 s = vec3(sqrt(1.0-z*z)*vec2(cos(a), sin(a)), z);
  return normalize(n + s*.999);
}
vec3 ball(){ float a = 6.2831853*rnd(), z = rnd()*2.0-1.0; return vec3(sqrt(1.0-z*z)*vec2(cos(a), sin(a)), z); }

// Dehors : ciel et toits de Paris vus par la fenêtre
vec3 outside(vec3 ro, vec3 rd){
  float len = max(length(rd.xz), 1e-4);
  float el = rd.y/len, az = atan(rd.z, -rd.x);
  vec3 sky = mix(uSkyHor, uSkyZen, pow(clamp(el*1.7, 0.0, 1.0), .7));
  float sd = max(dot(rd, uSunDir), 0.0);
  sky += uSunCol*(pow(sd, 300.0)*2.0 + pow(sd, 12.0)*.08);
  sky *= .93 + .14*fbm(vec3(az*3.0, el*9.0, 2.0));
  // deux rangées d'immeubles : corniche, brisis d'ardoise en pente, cheminées
  for (int k=0;k<2;k++){
    float far = float(1-k);
    float u = az*(k==0 ? 7.0 : 12.0) + far*3.7; float i = floor(u), x = fract(u);
    float eave = (k==0 ? -.13 : -.055) + .075*hash13(vec3(i,1.0+far,3.0));
    float mans = .034*smoothstep(0.0,.11,x)*smoothstep(1.0,.89,x);
    float chim = step(.6, hash13(vec3(floor(u*6.0),2.0,8.0+far)))*.026*step(abs(fract(u*6.0)-.5),.2);
    float top = eave + mans + chim*step(.001,mans);
    if (el >= top) continue;
    vec3 stone = mix(uSkyHor*vec3(.30,.25,.20), uSkyZen*.20, .3) + .006;
    vec3 zinc = mix(uSkyZen*.34, uSkyHor*.16, .5) + .006;
    vec3 city = el > eave ? zinc*(.9+.2*step(.92,fract(u*22.0))) : stone*(.7+.6*hash13(vec3(i,4.0,far)));
    if (el < eave - .014) {
      vec2 w = vec2(az*(k==0?78.0:120.0), el*(k==0?46.0:74.0)); vec2 f = fract(w);
      float pane = step(.28,f.x)*step(f.x,.68)*step(.18,f.y)*step(f.y,.78);
      float lit = step(.80, hash13(vec3(floor(w), 6.0+far))) * pane;
      city *= 1.0 - pane*.45;
      city += lit*uNight*vec3(1.5,.92,.4);
    } else if (el < eave) city *= 1.35;
    return mix(city*mix(.62, 1.0, uNight), mix(uSkyHor, uSkyZen, .3), far*.3);
  }
  return sky;
}

struct Mat { vec3 alb; float rough; float f0; vec3 emit; float metal; };

Mat material(Hit h, vec3 v){
  Mat m = Mat(vec3(.5), 1.0, 0.0, vec3(0), 0.0);
  vec3 p = h.p; int id = h.m;
  if (id == 1) { float g; m.alb = floorMat(uFloor, p.xz, g); m.rough = 1.0 - g*1.05; m.f0 = .03 + g*.03; }
  else if (id == 2) {
    m.alb = plaster(uWall, p);
  }
  else if (id == 3) m.alb = plaster(vec3(.78,.76,.72), p);
  else if (id == 4) { m.alb = fabric(uSofaKind, uSofa, p, h.n, v); if (uSofaKind >= 5) { m.rough = .38; m.f0 = .035; } }
  else if (id == 5) m.alb = fabric(uCushKind, uCush, p, h.n, v);
  else if (id == 6) { m.alb = fabric(uChairKind, uChair, p, h.n, v); if (uChairKind == 4) { m.rough = .3; m.f0 = .04; } }
  else if (id == 7) { float g; m.alb = stoneTop(uTable, p, g); m.rough = 1.0 - g; m.f0 = .05; }
  else if (id == 8) { float g; m.alb = stoneTop(uTable, p*.999+.31, g)*.9; }
  else if (id == 9) m.alb = rugMat(uRug, p.xz);
  else if (id == 10) m.alb = fabric(0, uCurtain, p, h.n, v);
  else if (id == 11) { m.alb = vec3(.035,.032,.03); m.rough = .35; m.f0 = .06; }
  else if (id == 12) { m.alb = vec3(.75,.55,.28); m.rough = .25; m.f0 = .7; m.metal = 1.0; }
  else if (id == 13) m.alb = painting(uArt, (p.xy - ARTC + ARTH)/(ARTH*2.0));
  else if (id == 14) { m.alb = woodGrain(vec3(.20,.12,.065), p.xy, 2.0); }
  else if (id == 15) { float rib = .9 + .1*sin(p.y*190.0); m.alb = vec3(.86,.82,.74)*rib; m.emit = uLampG*.095*rib*(.75+.35*abs(dot(h.n,v))); }
  else if (id == 16) { m.alb = vec3(.80,.74,.64); m.rough = .22; m.f0 = .05; m.emit = (p.y < .80 ? uLampM*.03 : vec3(0)) + uLampM*.006; }
  else if (id == 17) { m.alb = vec3(.36,.30,.24)*(.85+.3*fbm(p*14.0)); }
  else if (id == 18) m.alb = vec3(.13,.18,.075)*(.7+.7*hash13(floor(p*11.0)));
  else if (id == 19) m.alb = vec3(.11,.075,.05);
  else if (id == 20) {
    float k = hash13(floor(p*vec3(16.0,9.0,3.0)));
    m.alb = k < .3 ? vec3(.62,.55,.42) : k < .55 ? vec3(.12,.17,.15) : k < .75 ? vec3(.42,.17,.09) : vec3(.72,.70,.64);
  }
  else if (id == 21) { m.alb = vec3(.62,.57,.48)*(.9+.2*vnoise(p*60.0)); m.rough = .35; m.f0 = .04; }
  else if (id == 22) m.alb = plaster(uWall*1.04, p);
  else if (id == 23) m.alb = plaster(mix(uWall, vec3(.72,.69,.63), .55), p);
  else if (id == 25) m.alb = fabric(0, vec3(.80,.77,.70), p, h.n, v);
  else if (id == 26) m.alb = fabric(0, vec3(.74,.70,.61), p*.7 + .4, h.n, v);
  else if (id == 27) { m.alb = zellige(uCush, p); m.rough = .16; m.f0 = .05; }
  else if (id == 28) { float g = smoothstep(1.1, 2.1, p.y + .35*p.x); m.alb = vec3(.62,.66,.66); m.rough = .04; m.f0 = .5; m.metal = 1.0; m.emit = (uSkyHor*.16 + uLampG*.004 + .012) * (.35 + g) * (1.0 + .5*step(.5, fract((p.x*1.4 + p.y)*1.3))*.3); }
  else if (id == 29) m.alb = rugMat(1, p.xy*vec2(1.0,1.6));
  else if (id == 30) m.alb = fabric(0, uCurtain*.45, p, h.n, v);
  return m;
}

// Moulures en plâtre du mur du fond, simulées par la normale
vec3 moulding(vec3 p, vec3 n){
  if (n.z < .5 || p.y > 2.8 || p.y < .14) return n;
  vec4 r[3] = vec4[3](vec4(-2.19,1.58,.50,1.03), vec4(-.62,1.55,.98,1.06), vec4(.65,1.58,.19,1.03));
  for (int i=0;i<3;i++){
    vec2 q = p.xy - r[i].xy, a = abs(q) - r[i].zw;
    float d = max(a.x, a.y);
    float w = .034;
    if (abs(d) < w) {
      float s = sin(d/w*3.14159);
      vec2 dir = a.x > a.y ? vec2(sign(q.x),0) : vec2(0,sign(q.y));
      return normalize(n + vec3(dir*s*.95, 0.0));
    }
  }
  return n;
}

bool visible(vec3 p, vec3 d, float dist){ return trace(p, d, dist).m == 0; }

float lum(vec3 c){ return dot(c, vec3(.2126,.7152,.0722)); }

vec3 sphereLight(vec3 p, vec3 n, vec3 c, float R, vec3 Le){
  vec3 to = c - p; float d2 = dot(to,to); float d = sqrt(d2);
  float cmax = sqrt(max(1.0 - R*R/d2, 0.0));
  vec3 w = to/d; vec3 u = normalize(cross(abs(w.y)<.9 ? vec3(0,1,0) : vec3(1,0,0), w)); vec3 v = cross(w,u);
  float ct = 1.0 - rnd()*(1.0-cmax), st = sqrt(1.0-ct*ct), a = 6.2831853*rnd();
  vec3 dir = u*cos(a)*st + v*sin(a)*st + w*ct;
  float c0 = dot(n, dir);
  if (c0 <= 0.0 || !visible(p, dir, d - R - .012)) return vec3(0);
  return min(Le * c0 * 2.0*(1.0-cmax), vec3(7.0));
}

// Éclairement direct (déjà divisé par pi)
vec3 direct(vec3 p, vec3 n){
  vec3 sum = vec3(0);
  if (lum(uSunCol) > .001) {
    vec3 d = normalize(uSunDir + ball()*.014);
    float c = dot(n, d);
    if (c > 0.0 && p.x < 2.9 && visible(p, d, 30.0)) sum += uSunCol*c;
  }
  float wSky = lum(uSkyHor + uSkyZen)*.9 + .003;
  float wG = lum(uLampG)*.035*uHasFloorLamp, wM = lum(uLampM)*.010*uHasTableLamp, wN = lum(uLampN)*.004;
  float tot = wSky + wG + wM + wN;
  float r = rnd()*tot;
  if (r < wSky) {
    vec3 q = vec3(RMIN.x, mix(WIN.z, WIN.w, rnd()), mix(WIN.x, WIN.y, rnd()));
    vec3 to = q - p; float d2 = dot(to,to); vec3 d = to*inversesqrt(d2);
    float c = dot(n, d), cl = -d.x;
    if (c > 0.0 && cl > 0.0 && visible(p, d, sqrt(d2) + .2)) {
      float area = (WIN.y-WIN.x)*(WIN.w-WIN.z);
      vec3 L = mix(uSkyHor, uSkyZen, clamp(d.y*1.4+.25, 0.0, 1.0));
      if (d.y < 0.0) L = mix(L*.45, L, clamp(1.0 + d.y*3.0, 0.0, 1.0));
      sum += L * c * min(cl*area/(3.14159*d2), 1.6) * (tot/wSky);
    }
  } else if (r < wSky + wG) sum += sphereLight(p, n, GLOBE, GLOBE_R+.004, uLampG) * (tot/wG);
  else if (r < wSky + wG + wM) sum += sphereLight(p, n, MUSH, MUSH_R, uLampM) * (tot/wM);
  else sum += sphereLight(p, n, NLAMP, NLAMP_R, uLampN) * (tot/wN);
  return sum;
}

void main(){
  ivec2 px = ivec2(gl_FragCoord.xy);
  seed = uint(px.x)*1973u ^ uint(px.y)*9277u ^ uFrame*26699u;
  rnd(); rnd();
  vec2 jit = vec2(rnd(), rnd()) - .5;
  vec2 uv = (gl_FragCoord.xy + jit)/uRes*2.0 - 1.0;
  float aspect = uRes.x/uRes.y;
  vec3 ro = uCamPos;
  vec3 rd = normalize(uCamF + uCamR*uv.x*aspect*uTan + uCamU*(uv.y + uShift)*uTan);

  vec3 thr = vec3(1), irr = vec3(0), alb0 = vec3(1), n0 = -rd;
  float d0 = 60.0; float mat0 = 0.0;
  bool sharp = true;

  for (int b=0;b<uBounces;b++){
    Hit h = trace(ro, rd, 60.0);
    if (h.m == 0) {
      if (sharp) irr += thr * min(outside(ro, rd), vec3(12.0));
      break;
    }
    if (h.m == 2) h.n = moulding(h.p, h.n);
    Mat m = material(h, -rd);
    if (b == 0) { alb0 = max(m.alb, vec3(.015)); n0 = h.n; d0 = h.t; mat0 = float(h.m); }
    if (sharp) irr += thr * m.emit / (b==0 ? alb0 : vec3(1));
    vec3 p = ro + rd*h.t + h.n*.0012;

    float fres = m.f0 + (1.0-m.f0)*pow(1.0 - clamp(dot(-rd, h.n), 0.0, 1.0), 5.0);
    float ps = m.metal > .5 ? 1.0 : fres;
    if (m.f0 > 0.0 && b < uBounces-1 && rnd() < ps) {
      if (m.metal > .5) thr *= b==0 ? vec3(1.0) : m.alb;
      else if (b == 0) thr /= alb0;
      rd = normalize(reflect(rd, h.n) + ball()*m.rough*m.rough*.9);
      if (dot(rd, h.n) < 0.0) rd = reflect(rd, h.n);
      ro = p; sharp = true;
      continue;
    }
    thr *= b == 0 ? vec3(1.0) : m.alb;
    vec3 dl = direct(p, h.n);
    irr += min(thr * dl, vec3(b==0 ? 30.0 : 6.0));
    if (b == uBounces-1) break;
    rd = cosineDir(h.n); ro = p; sharp = false;
  }

  if (any(isnan(irr)) || any(isinf(irr))) irr = vec3(0);
  vec4 pI = texelFetch(tIrr, px, 0), pA = texelFetch(tAlb, px, 0), pN = texelFetch(tNd, px, 0);
  oIrr = vec4(mix(pI.rgb, irr, uAlpha), 1.0);
  oAlb = vec4(mix(pA.rgb, alb0, uAlpha), mat0);
  oNd = vec4(mix(pN.rgb, n0, uAlpha), mix(pN.a, d0, uAlpha));
}
`,mr=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D tSrc, tAlb, tNd;
uniform int uStep;
uniform float uSigma;
float lum(vec3 c){ return dot(c, vec3(.2126,.7152,.0722)); }
void main(){
  ivec2 px = ivec2(gl_FragCoord.xy), size = textureSize(tSrc, 0) - 1;
  vec3 c = texelFetch(tSrc, px, 0).rgb;
  float id = texelFetch(tAlb, px, 0).a;
  if (id < .5) { o = vec4(c, 1.0); return; } // le dehors n'est pas bruité : on ne le floute pas
  vec4 nd = texelFetch(tNd, px, 0);
  // La référence est la moyenne du voisinage : sinon un pixel noir isolé se protège lui-même.
  float l = 0.0, m = 0.0;
  for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++){
    ivec2 q = clamp(px + ivec2(x,y)*uStep, ivec2(0), size);
    if (abs(texelFetch(tAlb, q, 0).a - id) > .5) continue;
    l += lum(texelFetch(tSrc, q, 0).rgb); m += 1.0;
  }
  l = m > 0.0 ? l/m : lum(c);
  float k[2] = float[2](.5, .25);
  float w0 = k[0]*k[0]*max(exp(-abs(l - lum(c))/(uSigma*(l + .06))), .06);
  vec3 sum = c*w0; float w = w0;
  for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++){
    if (x==0 && y==0) continue;
    ivec2 q = clamp(px + ivec2(x,y)*uStep, ivec2(0), size);
    if (abs(texelFetch(tAlb, q, 0).a - id) > .5) continue;
    vec4 n2 = texelFetch(tNd, q, 0);
    vec3 c2 = texelFetch(tSrc, q, 0).rgb;
    float wn = pow(max(dot(normalize(nd.xyz), normalize(n2.xyz)), 0.0), 48.0);
    float wz = exp(-abs(nd.a - n2.a)/(.012*nd.a*float(uStep) + .01));
    float wl = exp(-abs(l - lum(c2))/(uSigma*(l + .06)));
    float ww = k[abs(x)]*k[abs(y)]*wn*wz*wl;
    sum += c2*ww; w += ww;
  }
  o = vec4(sum/w, 1.0);
}
`,fr=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D tSrc, tAlb;
void main(){
  ivec2 px = ivec2(gl_FragCoord.xy);
  o = vec4(texelFetch(tSrc, px, 0).rgb * texelFetch(tAlb, px, 0).rgb, 1.0);
}
`,vr=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D tHdr;
uniform vec2 uRes;
uniform float uExposure, uWarm;
// Courbe filmique ACES (ajustement de S. Hill) : les hautes lumières perdent en saturation sans virer.
vec3 aces(vec3 v){
  v = mat3(.59719,.07600,.02840, .35458,.90834,.13383, .04823,.01566,.83777) * v;
  v = (v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);
  return clamp(mat3(1.60475,-.10208,-.00327, -.53108,1.10813,-.07276, -.07367,-.00605,1.07602) * v, 0.0, 1.0);
}
void main(){
  vec2 uv = gl_FragCoord.xy/uRes;
  vec3 c = texture(tHdr, uv).rgb;
  vec3 bloom = vec3(0);
  for (int i=0;i<3;i++){
    float lod = 3.0 + float(i)*1.4;
    vec2 e = 1.6*exp2(lod)/uRes;
    vec3 b = textureLod(tHdr, uv+vec2(e.x,e.y)*.5, lod).rgb + textureLod(tHdr, uv+vec2(-e.x,e.y)*.5, lod).rgb
           + textureLod(tHdr, uv+vec2(e.x,-e.y)*.5, lod).rgb + textureLod(tHdr, uv-e*.5, lod).rgb;
    bloom += max(b*.25*uExposure - .75, vec3(0));
  }
  c = c*uExposure + bloom*.055;
  c *= mix(vec3(1), vec3(1.05,1.0,.93), uWarm);
  c = aces(c*1.25);
  c = pow(c, vec3(1.0/2.2));
  c = mix(c, c*c*(3.0-2.0*c), .16);
  float v = length((uv - .5)*vec2(1.05,1.0));
  c *= 1.0 - .30*smoothstep(.34, .82, v);
  float g = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))));
  o = vec4(c + (g-.5)/190.0, 1.0);
}
`});function Fo(t,e){let a=Math.min(Ho,Math.max(Bo,t)),o=0;for(;o<lo.length-2&&a>lo[o+1][0];)o++;let r=lo[o],n=lo[o+1],i=(a-r[0])/(n[0]-r[0]),l=Qt(r[1],n[1],i)*Math.PI/180,c=Qt(r[2],n[2],i),h=so(No(r[3],n[3],i),Qt(r[4],n[4],i)*da(-.01,.07,l)),p=da(17.4,19.8,a)+.6*(1-da(7,7.8,a)),v=e===!0?1:e===!1?0:br(p);return{sunDir:[-Math.cos(l)*Math.cos(c),Math.sin(l),Math.cos(l)*Math.sin(c)],sun:h,zen:No(r[5],n[5],i),hor:No(r[6],n[6],i),exposure:Qt(r[7],n[7],i),lamps:v,lampG:so([1,.66,.38],30*v),lampM:so([1,.6,.3],56*v),lampN:so([1,.64,.36],80*v),night:da(19.4,21.4,a),warm:da(15.5,19.2,a)*(1-da(20.4,22,a))*.8}}function Dt(t){let e=Math.floor(t),a=Math.round((t-e)*60);return a===60?`${e+1} h 00`:`${e} h ${String(a).padStart(2,"0")}`}function gr(t){return t<10?"Matin":t<15.5?"Plein jour":t<18?"Après-midi":t<20.3?"Heure dorée":t<21.4?"Crépuscule":"Nuit"}function Sa(t,e,a=0){let o=(a?$r[a][t]||$r[a].salon:Oo[t])||Oo.salon;!a&&t==="salon"&&e<1.05&&(o=Oo.salonHaut);let r=Math.max(o.tan,o.tanH/e),n=Math.cos(o.yaw),i=Math.sin(o.yaw);return{pos:o.pos,fwd:[-i,0,-n],right:[n,0,-i],up:[0,1,0],tan:r,shift:o.shift,exposure:o.exposure||1}}var Qt,No,br,da,so,lo,Bo,Ho,Oo,$r,Xt=te(()=>{Qt=(t,e,a)=>t+(e-t)*a,No=(t,e,a)=>[Qt(t[0],e[0],a),Qt(t[1],e[1],a),Qt(t[2],e[2],a)],br=t=>Math.min(1,Math.max(0,t)),da=(t,e,a)=>{let o=br((a-t)/(e-t));return o*o*(3-2*o)},so=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],lo=[[7,6,-.3,[1,.56,.36],5.2,[.4,.56,1],[1.3,.86,.72],1.45],[9,21,-.12,[1,.84,.66],6.2,[.6,.88,1.65],[1.8,1.8,1.86],1.12],[13,44,.2,[1,.95,.88],6,[.9,1.35,2.4],[2.7,2.85,3.05],1.36],[16.5,30,.42,[1,.86,.66],5.8,[.45,.68,1.3],[1.55,1.45,1.35],.8],[18.4,15.5,.56,[1,.65,.37],6.4,[.42,.62,1.3],[1.45,1.05,.76],1.04],[19.6,6,.64,[1,.44,.18],5.4,[.2,.3,.78],[1.2,.55,.32],1.12],[20.4,0,.7,[1,.3,.1],0,[.08,.11,.3],[.55,.27,.22],1.45],[21.4,-6,.75,[0,0,0],0,[.03,.052,.15],[.13,.13,.22],1.75],[23,-10,.78,[0,0,0],0,[.012,.018,.05],[.04,.045,.08],1.75]],Bo=7,Ho=23;Oo={salon:{pos:[.92,1.18,3.9],yaw:.215,tan:.356,shift:-.13,tanH:.5},salonHaut:{pos:[.8,1.2,4],yaw:.21,tan:.352,shift:-.09,tanH:.45},canape:{pos:[.6,1.2,2.25],yaw:.27,tan:.33,shift:-.34,tanH:.36,exposure:1.28},fauteuil:{pos:[-.3,1.28,2.9],yaw:-.36,tan:.34,shift:-.3,tanH:.34,exposure:1.15},niche:{pos:[.55,1.42,2.1],yaw:-.18,tan:.27,shift:-.04,tanH:.26,exposure:.52},table:{pos:[.75,1.36,2.2],yaw:.3,tan:.3,shift:-.6,tanH:.34},large:{pos:[1.55,1.3,4.7],yaw:.3,tan:.36,shift:-.02,tanH:.56}},$r={1:{salon:{pos:[.95,1.3,3.7],yaw:.27,tan:.34,shift:-.22,tanH:.46},a:{pos:[.5,1.45,1.9],yaw:.3,tan:.34,shift:-.38,tanH:.36},b:{pos:[-.35,1.25,.9],yaw:.4,tan:.28,shift:-.3,tanH:.3}},2:{salon:{pos:[1.05,1.52,3.8],yaw:.27,tan:.34,shift:-.22,tanH:.52},a:{pos:[.1,1.62,.9],yaw:.2,tan:.34,shift:-.22,tanH:.4},b:{pos:[1.4,1.45,2.3],yaw:.55,tan:.32,shift:-.36,tanH:.36}},3:{salon:{pos:[.55,1.45,3.4],yaw:.06,tan:.38,shift:-.12,tanH:.5},a:{pos:[-.2,1.45,.2],yaw:.14,tan:.34,shift:-.14,tanH:.34},b:{pos:[.5,1.35,.4],yaw:-.36,tan:.34,shift:-.3,tanH:.36}}}});function yr(t){let e=v=>t[v]?ot[v][t[v]]:null,a=e("sol")||ot.sol.beton,o=e("mur")||ot.mur.craie,r=e("canape")||ot.canape.linEcru,n=e("coussin")||r,i=e("fauteuil"),l=e("table"),c=e("tapis"),h=e("rideau"),p=e("tableau");return{floor:a.id,wall:ja(o.hex),sofaKind:r.kind,sofa:ja(r.hex),cushKind:n.kind,cush:ja(n.hex),chairKind:i?i.kind:0,chair:ja(i?i.hex:"#888888"),table:l?l.id:0,rug:c?c.id:0,curtain:ja(h?h.hex:"#888888"),art:p?p.id:0,has:{chair:!!i,table:!!l,rug:!!c,floorLamp:!!t.lampadaire,tableLamp:!!t.lampe,plant:!!t.plante,art:!!p,curtain:!!h}}}var ja,ot,La,nt,xt,kt=te(()=>{ja=t=>[1,3,5].map(e=>Math.pow(parseInt(t.slice(e,e+2),16)/255,2.2)),ot={sol:{chene:{id:0,name:"Chêne massif",hex:"#b08455"},hongrie:{id:1,name:"Point de Hongrie fumé",hex:"#6b4629"},travertin:{id:2,name:"Travertin",hex:"#c9b596"},beton:{id:3,name:"Béton ciré",hex:"#9c968b"},terrazzo:{id:4,name:"Terrazzo",hex:"#cfc7ba"}},mur:{craie:{hex:"#e8e2d6",name:"Craie"},sable:{hex:"#cdb597",name:"Sable"},argile:{hex:"#b4836a",name:"Argile"},olive:{hex:"#77785a",name:"Olive"},encre:{hex:"#33494b",name:"Encre"}},canape:{linEcru:{kind:0,hex:"#d8cbb3",name:"Lin écru"},bouclette:{kind:1,hex:"#e6ddcd",name:"Bouclette ivoire"},veloursOlive:{kind:2,hex:"#5a5a32",name:"Velours olive"},veloursRouille:{kind:2,hex:"#8d3f20",name:"Velours rouille"},laine:{kind:3,hex:"#585550",name:"Laine chinée"},facadeChene:{kind:6,hex:"#a87b4f",name:"Façades chêne"},facadeSauge:{kind:5,hex:"#8a917a",name:"Façades laquées sauge"},facadeEncre:{kind:5,hex:"#2e4245",name:"Façades laquées encre"},facadeCraie:{kind:5,hex:"#e3ddd0",name:"Façades laquées craie"},facadeNoyer:{kind:6,hex:"#5a3620",name:"Façades noyer"}},coussin:{ocre:{kind:2,hex:"#a9702c",name:"Velours ocre"},foret:{kind:2,hex:"#243a2b",name:"Velours forêt"},linRouille:{kind:0,hex:"#a4553a",name:"Lin brique"},linNuit:{kind:0,hex:"#2f3a45",name:"Lin ardoise"}},fauteuil:{boucle:{kind:1,hex:"#d9cbb2",name:"Bouclette sable"},cuir:{kind:4,hex:"#7c4221",name:"Cuir cognac"},velours:{kind:2,hex:"#20403a",name:"Velours sapin"},linBrun:{kind:0,hex:"#6c5542",name:"Lin tabac"}},table:{travertin:{id:0,name:"Travertin",hex:"#c9b08c"},marbre:{id:1,name:"Marbre vert",hex:"#2f5a43"},noyer:{id:2,name:"Noyer",hex:"#6c4022"}},tapis:{laine:{id:0,name:"Laine écrue",hex:"#d9d2c1"},jute:{id:1,name:"Jute tressé",hex:"#b3955f"},berbere:{id:2,name:"Losanges noués",hex:"#cfc6b0"}},rideau:{linBlanc:{hex:"#e4ddcd",name:"Lin blanc"},linOcre:{hex:"#b9853f",name:"Lin ocre"},linFumee:{hex:"#6d675c",name:"Lin fumée"}},tableau:{colline:{id:0,name:"« Colline, fin de jour »",hex:"#a0682f"},nocturne:{id:1,name:"« Deux portes »",hex:"#7a3a1c"},lignes:{id:2,name:"« Marées »",hex:"#c9c2b2"}},lampadaire:{globe:{name:"Globe en papier",hex:"#e9dfc8"}},lampe:{champignon:{name:"Lampe champignon",hex:"#b9955a"}},plante:{olivier:{name:"Olivier en pot",hex:"#66764a"}}},La=["sol","mur","canape","coussin","fauteuil","table","tapis","rideau","tableau","lampadaire","lampe","plante"],nt={sol:"Sol",mur:"Murs",canape:"Canapé",coussin:"Coussins",fauteuil:"Fauteuil",table:"Table basse",tapis:"Tapis",rideau:"Rideaux",tableau:"Œuvre",lampadaire:"Lampadaire",lampe:"Lampe à poser",plante:"Végétal"},xt={sol:"hongrie",mur:"sable",canape:"linEcru",coussin:"ocre",fauteuil:"cuir",table:"travertin",tapis:"laine",rideau:"linBlanc",tableau:"colline",lampadaire:"globe",lampe:"champignon",plante:"olivier"}});function ys(){let t=41,e=()=>(t=t*16807%2147483647)/2147483647,a=new Float32Array(136),o=new Float32Array(136);for(let r=0;r<34;r++){let n=e()*Math.PI*2,i=e()*2-1,l=.35+.65*Math.cbrt(e()),c=Math.sqrt(1-i*i),h=-2.24+Math.cos(n)*c*.46*l,p=1.62+i*.56*l,v=-.36+Math.sin(n)*c*.46*l,f=[e()-.3,e()*.9+.15,e()-.5],u=Math.hypot(...f);a.set([h,p,v,.058+e()*.022],r*4),o.set([f[0]/u,f[1]/u,f[2]/u,.02+e()*.007],r*4)}return{P:a,N:o}}async function kr(t){let e=t.getContext("webgl2",{antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});if(!e||!e.getExtension("EXT_color_buffer_float"))return null;let a=e.getExtension("KHR_parallel_shader_compile"),o=async F=>{let w=e.createProgram(),M=[[e.VERTEX_SHADER,dr],[e.FRAGMENT_SHADER,F]].map(([me,ge])=>{let He=e.createShader(me);return e.shaderSource(He,ge),e.compileShader(He),e.attachShader(w,He),He});if(e.linkProgram(w),a)for(;!e.getProgramParameter(w,a.COMPLETION_STATUS_KHR);)await new Promise(me=>setTimeout(me,30));if(!e.getProgramParameter(w,e.LINK_STATUS))return console.error("Shader",e.getProgramInfoLog(w),...M.map(me=>e.getShaderInfoLog(me))),null;let R=new Map;return{prog:w,u:me=>(R.has(me)||R.set(me,e.getUniformLocation(w,me)),R.get(me))}},r={},n={},i=F=>n[F]||=o(pr(F)).then(w=>r[F]=w);await i(0);let l=await o(mr),c=await o(fr),h=await o(vr);if(!r[0]||!l||!c||!h)return null;let p=(F,w,M,R=1)=>{let K=e.createTexture();return e.bindTexture(e.TEXTURE_2D,K),e.texStorage2D(e.TEXTURE_2D,R,M,F,w),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,R>1?e.LINEAR_MIPMAP_LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,R>1?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),K},v=(...F)=>{let w=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,w),F.forEach((M,R)=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+R,e.TEXTURE_2D,M,0)),e.drawBuffers(F.map((M,R)=>e.COLOR_ATTACHMENT0+R)),w},f=null,u=(F,w)=>{if(f&&f.w===F&&f.h===w)return!1;f&&(f.textures.forEach(A=>e.deleteTexture(A)),f.fbos.forEach(A=>e.deleteFramebuffer(A)));let M=[0,1].map(()=>[p(F,w,e.RGBA32F),p(F,w,e.RGBA32F),p(F,w,e.RGBA32F)]),R=[p(F,w,e.RGBA16F),p(F,w,e.RGBA16F)],K=p(F,w,e.RGBA16F,1+Math.floor(Math.log2(Math.max(F,w)))),me=M.map(A=>v(...A)),ge=R.map(A=>v(A)),He=v(K);return f={w:F,h:w,acc:M,den:R,hdr:K,accF:me,denF:ge,hdrF:He,textures:[...M.flat(),...R,K],fbos:[...me,...ge,He]},t.width=F,t.height=w,!0},$=(F,w)=>{e.activeTexture(e.TEXTURE0+F),e.bindTexture(e.TEXTURE_2D,w)},y=ys(),C={look:{},hour:18.4,lamps:"auto",view:"salon",room:0},d=0,m=1,b=0,x=0,g=()=>{let{w:F,h:w}=f,M=Fo(C.hour,C.lamps),R=yr(C.look),K=Sa(C.view,F/w,C.room),me=f.acc[b],ge=1-b,He=r[C.room],A=He.u;e.useProgram(He.prog),e.viewport(0,0,F,w),e.bindFramebuffer(e.FRAMEBUFFER,f.accF[ge]),me.forEach((Y,J)=>$(J,Y)),e.uniform1i(A("tIrr"),0),e.uniform1i(A("tAlb"),1),e.uniform1i(A("tNd"),2),e.uniform2f(A("uRes"),F,w),e.uniform1ui(A("uFrame"),m++),e.uniform1f(A("uAlpha"),Math.max(1/(d+1),x)),e.uniform3fv(A("uCamPos"),K.pos),e.uniform3fv(A("uCamF"),K.fwd),e.uniform3fv(A("uCamR"),K.right),e.uniform3fv(A("uCamU"),K.up),e.uniform1f(A("uTan"),K.tan),e.uniform1f(A("uShift"),K.shift),e.uniform3fv(A("uSunDir"),M.sunDir),e.uniform3fv(A("uSunCol"),M.sun),e.uniform3fv(A("uSkyZen"),M.zen),e.uniform3fv(A("uSkyHor"),M.hor),e.uniform3fv(A("uLampG"),M.lampG),e.uniform3fv(A("uLampM"),M.lampM),e.uniform3fv(A("uLampN"),M.lampN),e.uniform1f(A("uNight"),M.night),e.uniform1i(A("uBounces"),x?2:3),e.uniform1i(A("uFloor"),R.floor),e.uniform3fv(A("uWall"),R.wall),e.uniform1i(A("uSofaKind"),R.sofaKind),e.uniform3fv(A("uSofa"),R.sofa),e.uniform1i(A("uCushKind"),R.cushKind),e.uniform3fv(A("uCush"),R.cush),e.uniform1i(A("uChairKind"),R.chairKind),e.uniform3fv(A("uChair"),R.chair),e.uniform1i(A("uTable"),R.table),e.uniform1i(A("uRug"),R.rug),e.uniform1i(A("uArt"),R.art),e.uniform3fv(A("uCurtain"),R.curtain);let T=Y=>Y?1:0;e.uniform1f(A("uHasChair"),T(R.has.chair)),e.uniform1f(A("uHasTable"),T(R.has.table)),e.uniform1f(A("uHasRug"),T(R.has.rug)),e.uniform1f(A("uHasFloorLamp"),T(R.has.floorLamp)),e.uniform1f(A("uHasTableLamp"),T(R.has.tableLamp)),e.uniform1f(A("uHasPlant"),T(R.has.plant)),e.uniform1f(A("uHasArt"),T(R.has.art)),e.uniform1f(A("uHasCurtain"),T(R.has.curtain)),e.uniform4fv(A("uLeafP"),y.P),e.uniform4fv(A("uLeafN"),y.N);let X=Math.max(1,Math.ceil(F*w/4e5));e.enable(e.SCISSOR_TEST);for(let Y=0;Y<X;Y++){let J=Math.floor(w*Y/X);e.scissor(0,J,F,Math.floor(w*(Y+1)/X)-J),e.drawArrays(e.TRIANGLES,0,3),e.flush()}e.disable(e.SCISSOR_TEST),b=ge,d++},I=()=>{let{w:F,h:w}=f,M=Fo(C.hour,C.lamps),[R,K,me]=f.acc[b],ge=x?Math.min(d,1/x*1.5):d,He=ge<12?[1,2,4,8,1]:ge<48?[1,2,4,8]:ge<160?[1,2,4]:ge<330?[1,2]:[1],A=Math.max(.05,1.5/Math.sqrt(ge*.6+1));e.useProgram(l.prog),$(1,K),$(2,me),e.uniform1i(l.u("tSrc"),0),e.uniform1i(l.u("tAlb"),1),e.uniform1i(l.u("tNd"),2),e.uniform1f(l.u("uSigma"),A);let T=R;He.forEach((X,Y)=>{e.bindFramebuffer(e.FRAMEBUFFER,f.denF[Y%2]),$(0,T),e.uniform1i(l.u("uStep"),X),e.drawArrays(e.TRIANGLES,0,3),T=f.den[Y%2]}),e.useProgram(c.prog),e.bindFramebuffer(e.FRAMEBUFFER,f.hdrF),$(0,T),$(1,K),e.uniform1i(c.u("tSrc"),0),e.uniform1i(c.u("tAlb"),1),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),$(0,f.hdr),e.generateMipmap(e.TEXTURE_2D),e.useProgram(h.prog),e.viewport(0,0,F,w),e.uniform1i(h.u("tHdr"),0),e.uniform2f(h.u("uRes"),F,w),e.uniform1f(h.u("uExposure"),M.exposure*Sa(C.view,F/w,C.room).exposure),e.uniform1f(h.u("uWarm"),M.warm),e.drawArrays(e.TRIANGLES,0,3)},S=0,k=!1,z=!0,G=!1,Z=!1,fe=800,E=500,_=1,W=0,j=0,B=null,Q=()=>{let F=Math.min(window.devicePixelRatio||1,2),w=115e4*_*(x?.45:1),M=fe*F,R=E*F,K=Math.min(1,Math.sqrt(w/(M*R)));return[Math.max(2,Math.round(M*K)),Math.max(2,Math.round(R*K))]},ee=F=>{if(S=0,!(!k||!z||G||Z||document.hidden)){if(W&&d>3&&d<60&&(j+=F-W>34?1:F-W<19?-.3:0,j=Math.max(0,j),j>14&&_>.35&&(_*=.72,j=0)),W=F,!r[C.room]){i(C.room).then(()=>{d=0,ne()});return}u(...Q())&&(d=0),d<xr&&(g(),(d<40||d%4===0||d===xr)&&(I(),B?.(t,d)),S=requestAnimationFrame(ee))}},ne=()=>{!S&&k&&z&&!G&&(W=0,S=requestAnimationFrame(ee))};document.addEventListener("visibilitychange",ne),t.addEventListener("webglcontextlost",F=>{F.preventDefault(),Z=!0});let Ne=Promise.resolve();return{canvas:t,get samples(){return d},get state(){return C},set(F,{smoothing:w=0}={}){let M=C;C={...C,...F},x=w;let R=JSON.stringify(M.look)===JSON.stringify(C.look);M.view!==C.view||M.room!==C.room||!R||M.lamps!==C.lamps||Math.abs(M.hour-C.hour)>.8?d=0:M.hour!==C.hour&&(d=Math.min(d,3)),ne()},settle(){x=0,d=Math.min(d,2),ne()},resize(F,w){fe=F,E=w,ne()},start(){k=!0,ne()},stop(){k=!1,cancelAnimationFrame(S),S=0},visible(F){z=F,F&&ne()},onDraw(F){B=F},snapshot(F,w,M,R=64,K="image/jpeg",me=.9){let ge=Ne.then(async()=>{G=!0,cancelAnimationFrame(S),S=0;let He=C;C={...C,room:0,...F},await i(C.room),x=0,u(w,M),d=0;let A=null;try{for(;d<R&&!Z;){for(let T=0;T<2&&d<R;T++)g();e.finish(),await new Promise(T=>setTimeout(T,0))}I(),A=t.toDataURL(K,me)}finally{C=He,d=0,G=!1,ne()}return A});return Ne=ge.catch(()=>{}),ge}}}var xr,Cr=te(()=>{hr();Xt();kt();xr=420});function ws(){if(Qe||Vo)return!!Qe;Ct=document.createElement("canvas");let t=Ct.getContext("webgl2",{antialias:!1,preserveDrawingBuffer:!0});if(!t)return Vo=!0,!1;let e=t.createProgram();for(let[a,o]of[[t.VERTEX_SHADER,xs],[t.FRAGMENT_SHADER,ks]]){let r=t.createShader(a);t.shaderSource(r,o),t.compileShader(r),t.attachShader(e,r),t.getShaderParameter(r,t.COMPILE_STATUS)||console.error(t.getShaderInfoLog(r))}return t.linkProgram(e),t.getProgramParameter(e,t.LINK_STATUS)?(t.useProgram(e),Ct.addEventListener("webglcontextlost",a=>{a.preventDefault(),Qe=null}),At=Object.fromEntries(["uRes","uOff","uScale","uSeed","uKind","uA","uB","uL","uLcol","uAmb"].map(a=>[a,t.getUniformLocation(e,a)])),Qe=t,!0):(Vo=!0,!1)}function _a(t,e,a,o,{dir:r,mood:n="jour",scale:i,seed:l=1,dx:c=0,dy:h=0}={}){let p=co[n],[v,f,u]=e;if(a=Math.max(2,Math.round(a)),o=Math.max(2,Math.round(o)),!ws())return Ss(t,e,a,o,n,c,h);(Ct.width<a||Ct.height<o)&&(Ct.width=Math.max(Ct.width,a),Ct.height=Math.max(Ct.height,o)),Qe.viewport(0,Ct.height-o,a,o),Qe.uniform2f(At.uRes,a,Ct.height),Qe.uniform2f(At.uOff,l*37,l*53),Qe.uniform1f(At.uScale,i||Math.max(a,o)*1.05),Qe.uniform1f(At.uSeed,l),Qe.uniform1i(At.uKind,v),Qe.uniform3fv(At.uA,Go(f)),Qe.uniform3fv(At.uB,u?Go(u):Cs(f,1.35)),Qe.uniform3fv(At.uL,r||p.dir),Qe.uniform3fv(At.uLcol,p.light),Qe.uniform3fv(At.uAmb,p.amb),Qe.drawArrays(Qe.TRIANGLES,0,3),t.drawImage(Ct,0,0,a,o,c,h,a,o)}function Ss(t,[e,a],o,r,n,i,l){t.save(),t.translate(i,l),t.fillStyle=a,t.fillRect(0,0,o,r),t.globalAlpha=.14;let c=[0,1,13].includes(e)?r/7:r/16;for(let h=0;h<r;h+=c)t.fillStyle=h%(c*2)<c?"#000":"#fff",t.fillRect(0,h,o,c/2);n==="soir"&&(t.globalAlpha=.45,t.fillStyle="#1b1208",t.fillRect(0,0,o,r)),t.restore()}function Aa(t,e,a,o=1,r="jour"){let n=[t,e,a,o,r].join("|");if(!Uo.has(n)){let i=document.createElement("canvas");i.width=e,i.height=a,_a(i.getContext("2d"),t,e,a,{seed:o,mood:r,scale:Math.max(e,a)*(e<160?1.7:1.1)}),Uo.set(n,i.toDataURL("image/jpeg",.88))}return Uo.get(n)}var xs,ks,Go,Cs,Qe,At,Ct,Vo,co,Yt,Uo,uo=te(()=>{xs=`#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.0-1.0, 0.0, 1.0); }`,ks=`#version 300 es
precision highp float;
precision highp int;
out vec4 o;
uniform vec2 uRes, uOff;
uniform float uScale, uSeed;
uniform int uKind;
uniform vec3 uA, uB, uL, uLcol, uAmb;

float h13(vec3 p){ p = fract(p*.1031); p += dot(p, p.zyx+31.32); return fract((p.x+p.y)*p.z); }
vec2 h22(vec2 p){ vec3 q = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q += dot(q, q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h13(vec3(i,uSeed)), h13(vec3(i+vec2(1,0),uSeed)), f.x), mix(h13(vec3(i+vec2(0,1),uSeed)), h13(vec3(i+1.0,uSeed)), f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.0; for(int i=0;i<5;i++){ s+=a*vn(p); p = p*2.03+vec2(1.7,9.2); a*=.5; } return s/.969; }
vec3 vor(vec2 p){ vec2 i=floor(p), f=fract(p); float d1=8.0, d2=8.0, id=0.0;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y), h=h22(i+g+uSeed); float d=length(g+h-f);
    if(d<d1){d2=d1; d1=d; id=h13(vec3(i+g, 3.0+uSeed));} else if(d<d2) d2=d; }
  return vec3(d1, d2, id); }

struct S { vec3 c; float h; float r; float metal; float sheen; };

S wood(vec2 p, vec3 a, vec3 b, float seed){
  float warp = fbm(p*vec2(1.3,3.0)+seed*11.0);
  float ring = fract(p.y*11.0 + warp*5.0 + fbm(p*vec2(.7,6.0)+seed)*2.0);
  float line = smoothstep(.0,.16,ring)*smoothstep(1.0,.55,ring);
  float fibre = fbm(vec2(p.x*9.0, p.y*190.0)+seed);
  float pore = smoothstep(.66,.8, vn(vec2(p.x*46.0, p.y*230.0)+seed));
  vec3 c = mix(a, b, line*.62 + fibre*.38) * (1.0 - pore*.14);
  return S(c, line*.35 + fibre*.22 - pore*.28, .5, 0.0, 0.0);
}

// p est exprimé en « largeurs d'échantillon » : 1 correspond à environ 40 cm.
S mat(vec2 p){
  S s = S(uA, 0.0, .8, 0.0, 0.0);
  int k = uKind;
  if (k==0 || k==13) { // lames de chêne, ou bois massif (13)
    float w = k==0 ? .26 : 9.0; float i = floor(p.y/w);
    s = wood(vec2(p.x + h13(vec3(i,1,2))*3.0, p.y), uA, uB, h13(vec3(i,5,uSeed)));
    s.c *= .88 + .24*h13(vec3(i,9,uSeed));
    if (k==0) { float e = min(fract(p.y/w), 1.0-fract(p.y/w))*w; float j = smoothstep(.006,.0,e); s.c *= 1.0-j*.6; s.h -= j*2.0; }
    s.r = k==13 ? .28 : .46;
  } else if (k==1) { // point de Hongrie
    float cw=.34, pw=.12; float c=floor(p.x/cw), lx=p.x-c*cw; float d = mod(c,2.0)<.5 ? 1.0 : -1.0;
    float v = p.y + d*lx; float i = floor(v/pw);
    s = wood(vec2((lx - d*(v-i*pw))*1.4 + h13(vec3(c,i,3))*2.0, (v-i*pw)*.7), uA, uB, h13(vec3(c,i,uSeed)));
    s.c *= .84 + .32*h13(vec3(c,i,7));
    float j = max(smoothstep(.005,.0, min(fract(v/pw),1.0-fract(v/pw))*pw), smoothstep(.005,.0, min(lx,cw-lx)));
    s.c *= 1.0-j*.55; s.h -= j*2.0; s.r=.4;
  } else if (k==2) { // travertin : strates et cavités
    float band = fbm(vec2(p.x*1.4, p.y*9.0 + fbm(p*3.0)*2.2));
    float band2 = fbm(vec2(p.x*3.0, p.y*34.0 + band*4.0));
    vec3 c = mix(uA, uB, smoothstep(.25,.75, band*.7+band2*.3));
    float pore = smoothstep(.62,.72, fbm(vec2(p.x*16.0, p.y*55.0))) + smoothstep(.75,.82, vn(p*vec2(60.0,120.0)))*.6;
    s = S(c*(1.0-pore*.34), band*.6 - pore*1.6, .42, 0.0, 0.0);
  } else if (k==3) { // béton ciré
    float m = fbm(p*2.6), n = fbm(p*11.0+4.0);
    float pin = smoothstep(.83,.9, vn(p*95.0));
    s = S(mix(uA,uB,smoothstep(.25,.75,m*.75+n*.25))*(1.0-pin*.3), m*.5+n*.12-pin*.6, .3, 0.0, 0.0);
  } else if (k==4) { // terrazzo
    vec3 v = vor(p*13.0), w = vor(p*30.0+7.0);
    s = S(uA*(.95+.1*vn(p*80.0)), 0.0, .24, 0.0, 0.0);
    float chip = step(v.x, .2 + .28*fract(v.z*7.0));
    if (chip>0.0) s.c = v.z<.28 ? vec3(.16,.15,.14) : v.z<.55 ? uB : v.z<.72 ? vec3(.34,.39,.31) : v.z<.86 ? vec3(.93,.90,.84) : vec3(.62,.55,.45);
    else if (w.x<.28) s.c = mix(s.c, w.z<.5 ? uB : vec3(.3,.28,.26), .75);
  } else if (k==5) { // enduit à la chaux taloché
    float m = fbm(p*3.0 + fbm(p*2.0)*2.0);
    float t = fbm(vec2(p.x*9.0 + fbm(p*5.0)*5.0, p.y*3.0 + fbm(p*4.0+3.0)*5.0));
    s = S(uA*(.9+.2*m) , t*2.6 + vn(p*130.0)*.35, .9, 0.0, 0.0);
  } else if (k==6) { // peinture minérale mate, ou laque (rouleau très fin)
    float g = vn(p*150.0)*.5 + vn(p*70.0)*.5;
    s = S(uA*(.97+.06*fbm(p*2.0)), g*.55, .85, 0.0, 0.0);
  } else if (k==7 || k==21) { // toile de lin, rideau plissé (21)
    vec2 q = p*vec2(74.0); vec2 i=floor(q), f=fract(q);
    float over = mod(i.x+i.y,2.0);
    float tx = sin(f.x*3.14159), ty = sin(f.y*3.14159);
    float slubx = vn(vec2(i.x*.9, p.y*9.0)), sluby = vn(vec2(p.x*9.0, i.y*.9));
    float th = over>.5 ? tx*(.6+.8*slubx) : ty*(.6+.8*sluby);
    s = S(uA*(.74 + .3*th + .1*(over>.5?slubx:sluby) - .06), th*.9, .92, 0.0, .25);
    if (k==21) { float fold = sin(p.x*17.0 + sin(p.y*2.0)*.8); s.h += fold*11.0; s.c *= .93+.07*fold; }
  } else if (k==8) { // bouclette
    vec3 v = vor(p*30.0 + vec2(fbm(p*20.0), fbm(p*20.0+5.0))*1.3);
    float ring = smoothstep(.55,.0, abs(v.x-.3));
    float fine = vn(p*150.0);
    s = S(uA*(.72 + .34*ring + .12*v.z), ring*2.4 + fine*.5 + v.z*.8, .95, 0.0, .3);
  } else if (k==9) { // velours : poil couché, reflets mouvants
    float fold = sin(p.x*6.2 + fbm(p*1.6)*5.0 + p.y*2.0);
    float nap = fbm(p*4.5 + fbm(p*2.0)*3.0);
    float fine = vn(p*220.0);
    s = S(uA*(.7 + .36*nap + .1*fine), fold*5.5 + fine*.25, .6, 0.0, 1.0 + nap);
  } else if (k==10) { // laine chinée
    float a = vn(p*vec2(46.0,22.0) + fbm(p*9.0)*2.0), b = vn(p*vec2(95.0,115.0)+9.0);
    float heather = smoothstep(.56,.72, a*.6+b*.4), dark = smoothstep(.34,.2, a*.5+b*.5);
    vec3 c = mix(uA, uB, heather); c *= 1.0-dark*.45;
    s = S(c, a*1.4 + b*.8, .95, 0.0, .5);
  } else if (k==11) { // cuir pleine fleur
    vec3 v = vor(p*27.0 + fbm(p*8.0)*1.4);
    float crease = smoothstep(.12,.0, v.y-v.x);
    float fold = smoothstep(.05,.0, abs(fbm(p*3.2)-.5));
    float patina = fbm(p*2.3+3.0);
    s = S(uA*(.82+.38*patina)*(1.0-crease*.3-fold*.18), v.x*1.1 - crease*.8 - fold*1.5, .34, 0.0, 0.0);
  } else if (k==12) { // marbre veiné
    vec2 w = p + vec2(fbm(p*2.4), fbm(p*2.4+7.0))*.75;
    float n = fbm(w*3.0);
    float v1 = smoothstep(.035,.0, abs(n-.5)), v2 = smoothstep(.016,.0, abs(fbm(w*7.5+2.0)-.52));
    float cloud = fbm(p*5.0 + w*2.0);
    vec3 c = mix(uA, uB, cloud*.6);
    c = mix(c, vec3(.82,.85,.79), clamp(v1*(.55+cloud*.6) + v2*.4, 0.0, 1.0));
    s = S(c, v1*.08, .1, 0.0, 0.0);
  } else if (k==14) { // jute tressé
    vec2 q = p*19.0; float row = floor(q.y); q.x += mod(row,2.0)*.5; vec2 f = fract(q);
    float braid = sin(clamp(f.x + (f.y-.5)*.7, 0.0, 1.0)*3.14159) * sin(f.y*3.14159);
    float hair = vn(vec2(p.x*170.0, p.y*420.0));
    s = S(mix(uB, uA, braid*.85 + hair*.25)*(.86+.24*h13(vec3(floor(q),uSeed))), braid*3.0 + hair*.5, .95, 0.0, .1);
  } else if (k==15 || k==16) { // tapis à velours ras, berbère (16)
    vec3 v = vor(p*52.0);
    float tuft = 1.0 - v.x;
    s = S(uA*(.8+.22*tuft+.12*v.z), tuft*1.6 + fbm(p*12.0)*1.2, .97, 0.0, .35);
    if (k==16) {
      vec2 q = p*2.3 + (fbm(p*14.0)-.5)*.12;
      float a = abs(fract(q.x+q.y)-.5), b = abs(fract(q.x-q.y)-.5);
      float l = smoothstep(.075,.045, min(a,b));
      s.c = mix(s.c, uB*(.8+.3*v.z), l); s.h += l*.8;
    }
  } else if (k==17) { // métal brossé
    float br = fbm(vec2(p.x*3.0, p.y*330.0)) ;
    s = S(uA*(.86+.28*br)*(.95+.1*fbm(p*3.0)), br*.22, .26, 1.0, 0.0);
  } else if (k==18) { // papier japonais, rotin clair
    float f = fbm(p*vec2(60.0,14.0)) , rib = sin(p.y*95.0);
    s = S(uA*(.9+.16*f+.03*rib), rib*.9 + f*.6, .9, 0.0, .2);
  } else if (k==19) { // zellige : carreaux émaillés irréguliers
    vec2 q = p*5.2; vec2 i = floor(q), f = fract(q);
    float t = h13(vec3(i,uSeed)), e = min(min(f.x,1.0-f.x), min(f.y,1.0-f.y));
    float joint = smoothstep(.04,.015,e);
    float wob = fbm(q*1.7 + t*9.0);
    s = S(mix(uA,uB, t*.75 + wob*.45), wob*3.5 + smoothstep(.0,.16,e)*2.0 + (f.x-.5)*(t-.5)*7.0, .09, 0.0, 0.0);
    if (joint>0.0) { s.c = mix(s.c, vec3(.79,.76,.69), joint); s.r = mix(s.r,.95,joint); }
  } else if (k==20) { // grès, céramique mouchetée
    float spot = smoothstep(.72,.8, vn(p*75.0)), m = fbm(p*4.0);
    s = S(mix(uA,uB,m)*(1.0-spot*.55), m*.8 - spot*.3, .22, 0.0, 0.0);
  }
  return s;
}

vec3 tone(vec3 c){ return pow(clamp(c*(1.0+c*.08)/(1.0+c*.16), 0.0, 1.0), vec3(1.0/2.2)); }

void main(){
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float unit = uScale;
  vec2 p = (px + uOff)/unit;
  S s = mat(p);
  float e = 1.0/unit;
  float hx = mat(p+vec2(e,0)).h - s.h, hy = mat(p+vec2(0,e)).h - s.h;
  float rel = unit/260.0;
  vec3 n = normalize(vec3(-hx*rel*.9, -hy*rel*.9, 1.0));
  vec3 L = normalize(uL), V = vec3(0,0,1), H = normalize(L+V);
  vec3 alb = pow(s.c, vec3(2.2));
  float nl = max(dot(n,L), 0.0);
  float wrap = max((dot(n,L)+.25)/1.25, 0.0);
  vec3 col = alb*(uAmb + uLcol*mix(nl, wrap, min(s.sheen,1.0))*.92);
  float spec = pow(max(dot(n,H),0.0), mix(160.0, 6.0, s.r)) * mix(.75, .03, s.r);
  col += uLcol*spec*mix(vec3(1.0), alb*2.6, s.metal);
  if (s.metal > .5) col += alb*uLcol*pow(max(dot(n,normalize(vec3(L.xy*.4,1.0))),0.0), 30.0)*.5;
  // velours et tissus : la couleur s'allume à contre-poil
  if (s.sheen > 0.0) col += alb*uLcol*s.sheen*pow(clamp(1.0-dot(n, H),0.0,1.0), 1.4)*1.7;
  // reflet large qui balaie la surface avec la lumière
  vec2 c = px/uRes - .5;
  float glow = exp(-dot(c - L.xy*.55, c - L.xy*.55)*3.2);
  col *= .84 + .3*glow;
  col += uLcol*glow*(1.0-s.r)*(1.0-s.r)*.055;
  o = vec4(tone(col*1.18), 1.0);
}`,Go=t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255),Cs=(t,e)=>Go(t).map(a=>Math.min(1,a*e)),Qe=null,At=null,Ct=null,Vo=!1;co={jour:{name:"Jour",light:[1.25,1.19,1.08],amb:[.3,.32,.36],dir:[-.55,-.6,.58]},soir:{name:"Soir",light:[1.35,.82,.45],amb:[.085,.088,.135],dir:[-.78,-.3,.42]}},Yt=t=>{let e=7;for(let a of String(t))e=(e*31+a.charCodeAt(0))%9973;return e%97};Uo=new Map});var ea,Jt,Ve,Ma=te(()=>{ea={"sol:chene":[0,"#a5784c","#c9a273"],"sol:hongrie":[1,"#4e321f","#8a603c"],"sol:travertin":[2,"#b7a283","#ded0b4"],"sol:beton":[3,"#8d877d","#b0a99c"],"sol:terrazzo":[4,"#d6cec0","#a65f42"],"mur:craie":[5,"#e4ded1"],"mur:sable":[5,"#cbb391"],"mur:argile":[5,"#b37d63"],"mur:olive":[6,"#74765a"],"mur:encre":[6,"#33494b"],"canape:linEcru":[7,"#d5c7ac"],"canape:bouclette":[8,"#e4dac8"],"canape:veloursOlive":[9,"#5c5c33"],"canape:veloursRouille":[9,"#8f401f"],"canape:laine":[10,"#57534d","#b7b1a5"],"canape:facadeChene":[13,"#a87b4f","#c9a375"],"canape:facadeSauge":[6,"#8a917a"],"canape:facadeEncre":[6,"#2e4245"],"canape:facadeCraie":[6,"#e3ddd0"],"canape:facadeNoyer":[13,"#4a2c1a","#7a4b2c"],"coussin:ocre":[9,"#ab712b"],"coussin:foret":[9,"#243c2c"],"coussin:linRouille":[7,"#a4553a"],"coussin:linNuit":[7,"#33404d"],"fauteuil:boucle":[8,"#d6c6ab"],"fauteuil:cuir":[11,"#834522"],"fauteuil:velours":[9,"#20423b"],"fauteuil:linBrun":[7,"#6f5743"],"table:travertin":[2,"#b49d7c","#dbcbac"],"table:marbre":[12,"#173f2d","#3f6d52"],"table:noyer":[13,"#46291a","#7d4e2e"],"tapis:laine":[15,"#d8d0bf"],"tapis:jute":[14,"#b99a62","#7c6236"],"tapis:berbere":[16,"#d6ccb4","#2b231b"],"rideau:linBlanc":[21,"#e2dbca"],"rideau:linOcre":[21,"#b8843e"],"rideau:linFumee":[21,"#6c665b"],"lampadaire:globe":[18,"#e7dcc2"],"lampe:champignon":[17,"#bb9557"],"plante:olivier":[20,"#a8603f","#c4845c"],"x:zelligeVert":[19,"#1f4a38","#47785c"],"x:zelligeBlanc":[19,"#cfc8b6","#efe9da"],"x:zelligeTerre":[19,"#8d4a2d","#bd7550"],"x:zelligeBleu":[19,"#233f5e","#4f7390"],"x:carraraBlanc":[12,"#e4e1da","#c9c6c0"],"x:marbreRouge":[12,"#5c2320","#8a453a"],"x:ardoise":[3,"#3d4244","#5b6162"],"x:quartzite":[2,"#8f8a7e","#c6c1b4"],"x:laiton":[17,"#c29b5b"],"x:inox":[17,"#b9bab8"],"x:bronze":[17,"#76553a"],"x:acierNoir":[17,"#3a3835"],"x:cheneBlanchi":[0,"#c4ab8b","#ddcbb0"],"x:frene":[13,"#c2a076","#dcc29c"],"x:cannage":[14,"#d3b177","#9a7740"],"x:papierRiz":[18,"#ece4d2"],"x:grisRose":[5,"#c4a597"],"x:badigeonVert":[5,"#a2a58c"],"x:laqueLait":[6,"#e8e3d6"],"x:laqueSang":[6,"#6e2a20"],"x:linBleu":[7,"#5a6f86"],"x:linLait":[7,"#e6dfd0"],"x:drapOcre":[7,"#b07a3c"],"x:laineGrise":[10,"#8c8880","#d3cfc6"],"x:gresIvoire":[20,"#d8cfbd","#c2b59d"],"x:gresNoir":[20,"#2e2b27","#4a453e"],"x:veloursPrune":[9,"#4c2434"],"x:cuirNaturel":[11,"#b57b4a"]},Jt=(t,e)=>ea[`${t}:${e}`]||ea[`x:${e}`]||ea[`canape:${e}`]||ea["mur:craie"],Ve={0:{name:"Parquet huilé",daily:"Aspirateur brosse douce ; serpillière à peine humide, jamais trempée.",weekly:"Savon noir très dilué, une fois par semaine au plus.",yearly:"Une couche d’huile d’entretien dans les passages, chaque printemps.",never:"Vapeur, vinaigre pur, produits ammoniaqués.",stain:"Tache grasse : terre de Sommières douze heures, puis brosser."},2:{name:"Pierre calcaire et travertin",daily:"Chiffon humide à l’eau claire.",weekly:"Savon neutre pour pierre, rinçage, séchage.",yearly:"Hydrofuge à renouveler tous les douze à dix-huit mois.",never:"Citron, vinaigre, anticalcaire : la pierre se creuse.",stain:"Vin ou café : absorber sans frotter, eau tiède immédiatement."},3:{name:"Béton ciré",daily:"Balai microfibre, eau et savon neutre.",weekly:"Nettoyant à pH neutre.",yearly:"Cire ou vernis de protection selon l’usure, à notre initiative.",never:"Éponge abrasive, produits acides.",stain:"Essuyer vite : les premières minutes comptent."},5:{name:"Enduit à la chaux ou à l’argile",daily:"Dépoussiérage au plumeau.",weekly:"Rien de plus : la chaux respire et s’autorégule.",yearly:"Retouche possible avec le pot que nous vous laissons.",never:"Éponge mouillée sur l’argile, peinture par-dessus.",stain:"Trace sèche : gomme blanche, sans appuyer."},6:{name:"Peinture et laque mates",daily:"Chiffon doux sec.",weekly:"Éponge à peine humide, savon neutre, sans frotter.",yearly:"Retouche avec la teinte archivée à votre nom.",never:"Éponge magique : elle lustre la matité.",stain:"Traces de doigts : eau tiède, mouvement vertical."},7:{name:"Lin",daily:"Tapoter et retourner les coussins.",weekly:"Aspirateur, embout textile, faible puissance.",yearly:"Nettoyage à sec des housses une fois par an.",never:"Sèche-linge, javel, détachant sur un seul point.",stain:"Tamponner à l’eau froide, du bord vers le centre."},8:{name:"Bouclette",daily:"Lisser à la main.",weekly:"Aspirateur à faible puissance, sans brosse rotative.",yearly:"Shampoing textile par un professionnel.",never:"Frotter : les boucles se défont. Un fil tiré se coupe, ne se tire pas.",stain:"Absorber, puis mousse sèche."},9:{name:"Velours",daily:"Brosser dans le sens du poil.",weekly:"Aspirateur, embout doux, dans le sens du poil.",yearly:"Vapeur à distance pour relever le poil écrasé.",never:"Fer en contact, frottement en rond.",stain:"Tamponner avec un linge blanc, sécher à l’air, brosser."},10:{name:"Laine",daily:"Rien.",weekly:"Aspirateur sans brosse rotative.",yearly:"Battage ou nettoyage à sec. Le boulochage des premiers mois est normal.",never:"Eau chaude : la laine feutre.",stain:"Eau froide et quelques gouttes de savon à la laine."},11:{name:"Cuir pleine fleur",daily:"Chiffon sec.",weekly:"Dépoussiérer les coutures.",yearly:"Lait nourrissant deux fois par an.",never:"Plein soleil prolongé, chauffage à moins de 50 cm.",stain:"La patine fait partie du cuir. Pour le gras, talc."},12:{name:"Marbre",daily:"Dessous de verre systématiques.",weekly:"Savon neutre, essuyer à sec.",yearly:"Polissage léger si des auréoles apparaissent : nous envoyons le marbrier.",never:"Agrumes, vin laissé sur place, anticalcaire.",stain:"Auréole mate : ne pas insister, appelez-nous."},13:{name:"Bois massif",daily:"Chiffon doux.",weekly:"Chiffon à peine humide, puis sec.",yearly:"Huile de finition une fois par an.",never:"Poser un plat chaud, laisser de l’eau stagner.",stain:"Rayure fine : grain 240 dans le fil, puis huile."},14:{name:"Fibres végétales",daily:"Rien.",weekly:"Aspirateur des deux côtés.",yearly:"Retourner le tapis pour égaliser la lumière.",never:"Lavage à l’eau : le jute rétrécit et tache.",stain:"Saupoudrer de bicarbonate, aspirer."},15:{name:"Tapis de laine",daily:"Rien.",weekly:"Aspirateur dans le sens du poil.",yearly:"Tourner d’un demi-tour tous les six mois.",never:"Brosse rotative sur les franges.",stain:"Éponger, eau froide, sécher à plat."},17:{name:"Laiton et métaux brossés",daily:"Chiffon microfibre.",weekly:"Eau savonneuse, sécher.",yearly:"Le laiton brut se patine : à laisser vivre.",never:"Poudre à récurer.",stain:"Traces d’eau : chiffon et une goutte d’huile."},19:{name:"Zellige",daily:"Éponge douce.",weekly:"Savon noir.",yearly:"Vérifier les joints, hydrofuge.",never:"Acides : les joints à la chaux fondent.",stain:"Calcaire : savon noir et patience."}};Ve[1]=Ve[0];Ve[4]={...Ve[2],name:"Terrazzo"};Ve[16]=Ve[15];Ve[21]={...Ve[7],name:"Rideaux en lin"};Ve[18]={...Ve[17],name:"Papier japonais",daily:"Plumeau.",weekly:"Rien.",yearly:"L’abat-jour se remplace : référence conservée.",never:"Eau.",stain:"Ne pas tenter."};Ve[20]={...Ve[19],name:"Grès et céramique",never:"Chocs thermiques."}});function Jo(t,e=240,a=170){let o=t+e;if(Wo.has(o))return Wo.get(o);let r=document.createElement("canvas");r.width=e,r.height=a;let n=r.getContext("2d"),i=(c,h,p,v,f)=>{n.fillStyle=c,n.fillRect(h*e,p*a,v*e,f*a)};if(t==="nocturne")i("#2b2e2c",0,0,1,1),i("#a34a22",.16,.14,.34,.6),i("#d8bf8f",.56,.26,.26,.66),i("#3f5558",.25,.74,.6,.12);else if(t==="lignes"){i("#e2ddd0",0,0,1,1);for(let c=0;c<5;c++){n.strokeStyle=["#1d232b","#2f3440","#554c3d","#7a6238","#8d7040"][c],n.lineWidth=a*.032,n.beginPath();for(let h=.08;h<=.92;h+=.02)n.lineTo(h*e,a*(.8-c*.14-.08*Math.sin(h*4+c*1.3)));n.stroke()}}else{i("#ddd0b6",0,0,1,1),n.fillStyle="#c4813a",n.beginPath(),n.arc(.34*e,.38*a,.15*e,0,7),n.fill(),n.fillStyle="#414d3a",n.beginPath(),n.moveTo(0,a);for(let c=0;c<=1;c+=.03)n.lineTo(c*e,a*(.58-.1*Math.sin(c*3.4)));n.lineTo(e,a),n.fill(),n.strokeStyle="#141210",n.lineWidth=a*.018,n.beginPath();for(let c=.12;c<=.88;c+=.02)n.lineTo(c*e,a*(.7-.42*(c-.1)**2));n.stroke()}for(let c=0;c<e*a/14;c++)n.fillStyle=c%2?"rgba(255,250,240,.10)":"rgba(30,20,10,.10)",n.fillRect(c*61.7%e,(c*37.3+c/e)%a,1.4,1.4);let l=r.toDataURL("image/jpeg",.9);return Wo.set(o,l),l}function Ea({slot:t="x",look:e,size:a=44,mood:o="jour",round:r}){let n=a<=60?112:a<=140?240:420;return s`<span class=${"swatch"+(r?" round":"")} style=${`width:${a}px;height:${a}px;background-image:url(${ta(t,e,n,o)})`} aria-hidden="true"></span>`}var Wo,ta,Ia,_e,rt=te(()=>{ve();uo();Ma();Wo=new Map;ta=(t,e,a=120,o="jour")=>t==="tableau"?Jo(e):Aa(Jt(t,e),a,a,Yt(e),o),Ia=(t,e=240)=>t.matter?ta("x",t.matter.slice(2),e):ta(t.slot,t.look,e),_e=({item:t,size:e=44,round:a})=>s`<span class=${"swatch"+(a?" round":"")} style=${`width:${e}px;height:${e}px;background-image:url(${Ia(t,e<=60?112:e<=140?240:420)})`} aria-hidden="true"></span>`});function wr(){return Ko||(Ko=kr(document.createElement("canvas")).then(t=>(t||document.documentElement.classList.add("sans-webgl"),t)).catch(t=>(console.error(t),document.documentElement.classList.add("sans-webgl"),null))),Ko}function po(t,e){let a=t.getContext("2d"),o=null,r=!1,n=0,i=[],l={room:0,...e},c=(u,$)=>{if(!(r||pa()&&$<32)){if(t.width!==u.width||t.height!==u.height){let y=null;t.dataset.spp&&(y=document.createElement("canvas"),y.width=t.width,y.height=t.height,y.getContext("2d").drawImage(t,0,0)),t.width=u.width,t.height=u.height,y?(a.globalAlpha=1,a.drawImage(y,0,0,u.width,u.height)):n=0}a.globalAlpha=n>0?Math.min(1,.1+$/18):1,a.drawImage(u,0,0),a.globalAlpha>=1&&(n=0),t.dataset.spp=$,i.forEach(y=>y($))}},h=()=>o?.resize(t.clientWidth||800,t.clientHeight||500),p=new ResizeObserver(h),v=new IntersectionObserver(([u])=>{aa===f&&o?.visible(u.isIntersecting)});p.observe(t),v.observe(t);let f={set(u,$={}){Object.assign(l,u),!(!o||aa!==f)&&((u.view&&u.view!==o.state.view||$.fade)&&(n=pa()?0:1),o.set(u,$))},settle(){o?.settle()},onFrame(u){i.push(u)},destroy(){r=!0,p.disconnect(),v.disconnect(),aa===f&&(aa=null,o?.stop(),o?.onDraw(null))}};return aa?.destroy(),aa=f,wr().then(u=>{!u||r||aa!==f||(o=u,u.onDraw(c),h(),u.visible(!0),u.set(l),u.start())}),f}function js(t,e=960,a=640,o=48){let r=JSON.stringify([t,e,a,o]);return Zo.has(r)||Zo.set(r,wr().then(n=>n?n.snapshot({view:"salon",lamps:"auto",hour:18.4,...t},e,a,o):null)),Zo.get(r)}function Qo({look:t,w:e,h:a,alt:o}){return s`<div class="shot mood" style=${`aspect-ratio:${e}/${a}`} role="img" aria-label=${o||"Planche des matières choisies"}>
    ${La.filter(r=>t[r]&&!["lampadaire","lampe","plante"].includes(r)).map(r=>s`<span key=${r} style=${`background-color:${ot[r][t[r]].hex};background-image:url(${ta(r,t[r],240)})`}><i>${nt[r]}</i></span>`)}
  </div>`}function Ue({look:t,hour:e,view:a="salon",room:o=0,w:r=960,h:n=640,spp:i=48,alt:l}){let[c,h]=L(null),[p,v]=L(!1),f=Le(null),u=JSON.stringify([t,e,a,o,r,n]);return pe(()=>{if(p||!f.current)return;let $=new IntersectionObserver(([y])=>y.isIntersecting&&v(!0),{rootMargin:"300px"});return $.observe(f.current),()=>$.disconnect()},[p,c]),pe(()=>{if(!p)return;let $=!0;return h(null),js({look:t,hour:e,view:a,room:o},r,n,i).then(y=>$&&h(y||"echantillons")),()=>{$=!1}},[u,p]),c==="echantillons"?s`<${Qo} look=${t} w=${r} h=${n} alt=${l} />`:c?s`<img class="shot" src=${c} alt=${l||""} width=${r} height=${n} />`:s`<div ref=${f} class=${"shot shot-wait"+(o?" other":"")} style=${`aspect-ratio:${r}/${n}`} role="img" aria-label="Rendu en cours"><span>La lumière se pose…</span></div>`}var Ko,pa,aa,Zo,wt=te(()=>{ve();Cr();kt();rt();rt();Ko=null;pa=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,aa=null;Zo=new Map});var Se,Sr,ce,jr,Lr,_r,Ar,Mr,Mt=te(()=>{Se=[{id:"ar",name:"Ariane Vesperal",role:"Architecte d’intérieur, fondatrice",cost:6200,color:"#7a4c24",days:[1,2,3,4,5],email:"ariane@studio-vesperal.example",phone:"01 99 00 08 31"},{id:"jf",name:"Jules Ferrand",role:"Designer, dessin et planches",cost:3900,color:"#33494b",days:[1,2,3,4,5],email:"jules@studio-vesperal.example",phone:"01 99 00 08 32"},{id:"nb",name:"Nora Bensaïd",role:"Cheffe de chantier",cost:4300,color:"#5a5a32",days:[1,2,3,4],email:"nora@studio-vesperal.example",phone:"01 99 00 08 33"}],Sr=[{id:"ar-marin",name:"Sébastien Marin",trade:"Parqueteur",phone:"01 99 00 72 01",email:"marin.parquet@courrier.example",rate:5200,insurance:210,note:"Très propre. Refuse de poser sur une chape de moins de quatre semaines, et il a raison."},{id:"ar-duval",name:"Atelier Duval",trade:"Peinture et enduits",phone:"01 99 00 72 02",email:"duval.enduits@courrier.example",rate:4800,insurance:25,note:"La chaux est leur spécialité. Demander Irène pour les teintes sur place."},{id:"ar-kone",name:"Moussa Koné",trade:"Électricien",phone:"01 99 00 72 03",email:"kone.elec@courrier.example",rate:5500,insurance:160,note:"Fait le plan d’appareillage avec nous avant de percer."},{id:"ar-leroux",name:"Plomberie Leroux",trade:"Plombier",phone:"01 99 00 72 04",email:"leroux@courrier.example",rate:5800,insurance:340,note:"Délais tenus. Facture les déplacements hors Paris."},{id:"ar-sorel",name:"Antoine Sorel",trade:"Menuisier poseur",phone:"01 99 00 72 05",email:"pose@sorel.example",rate:5600,insurance:95,note:"Relevé au laser avant toute fabrication. Indisponible le mercredi après-midi."},{id:"ar-ferri",name:"Lina Ferri",trade:"Carreleuse",phone:"01 99 00 72 06",email:"ferri.pose@courrier.example",rate:5e3,insurance:-12,note:"Calepinage impeccable sur le zellige. Attestation décennale à réclamer."},{id:"ar-petit",name:"Frères Petit",trade:"Maçonnerie",phone:"01 99 00 72 07",email:"petit.macons@courrier.example",rate:4600,insurance:280,note:"Ouvertures et chapes. Prévoir la protection des parties communes dans le devis."},{id:"ar-borde",name:"Lucie Borde",trade:"Tapissière, pose rideaux",phone:"01 99 00 47 05",email:"bonjour@borde.example",rate:4400,insurance:190,note:"Prend les mesures des rideaux après peinture, jamais avant."}],ce=(t,e,a,o,r,n,i={})=>({name:t,kind:e,floor:a,wall:o,window:r,run:n,look:i}),jr=[{id:"p1",stage:"validation",s:-46,offer:"complet",lead:"ar",client:["c1","Camille et Noé Lavigne","lavigne@courrier.example","01 99 00 14 22","18 rue des Trois-Bornes, 75011 Paris"],title:"Séjour des Trois-Bornes",type:"Appartement de 1896, 3e étage",brief:"Lumière d’ouest. Garder la bibliothèque existante, pas de table en verre. On reçoit souvent, à six ou huit.",notes:[["ar",-38,"Noé mesure 1,94 m : vérifier la profondeur d’assise du canapé avant commande."],["jf",-12,"Camille hésite sur le mur encre. Prévoir un grand échantillon peint à voir chez eux, à 18 h."],["ar",-2,"S’ils réunissent le cuir de la A et le mur de la B, préparer une version C avec tapis laine."]],rooms:[ce("Séjour","salon",27,36,3.4,0,{}),ce("Entrée","entree",7,19,1.2,0,{mur:"argile",sol:"hongrie",table:"noyer",fauteuil:"cuir",coussin:"ocre",tableau:"nocturne"})],visit:"Plancher sain, légère pente vers la fenêtre (1,5 cm). Cheminée condamnée à conserver. La bibliothèque fait 2,40 m : elle impose le mur du fond. Lumière directe à partir de 16 h.",presentation:"Deux versions présentées. La A, chaude et calme, les rassure. La B les attire pour son mur. Ils veulent voir les deux chez eux, en fin de journée, avant de trancher.",journal:[[-39,"Relevé du séjour","Cotes prises, murs sondés. Le doublage côté cour sonne creux : on pourra encastrer les câbles de la suspension.",0,"plan"],[-24,"Essais d’enduit","Trois teintes posées sur plaque : craie, sable, argile. Le sable l’emporte au soleil couchant.",0,"mur:sable"],[-9,"Passage à l’atelier Borde","Le lin écru de la version A est disponible en stock. Le velours rouille demande deux semaines de plus.",0,"canape:linEcru"]],threads:[["Vos deux versions",[["studio",-5,"Nous avons fini les deux versions. Je les mets en ligne après une dernière vérification des délais."],["studio",-3,"Vos deux versions sont en ligne. Faites glisser la séparation pour les comparer, puis validez ou commentez poste par poste."],["client",-1,"Merci ! On hésite entre le cuir de la A et le mur encre de la B. Peut-on les réunir ?"]]],["La bibliothèque",[["client",-30,"La bibliothèque vient de la grand-mère de Camille. Elle reste, quoi qu’il arrive."],["studio",-29,"C’est noté et dessiné. Nous la reprendrons à l’huile, sans la poncer, pour garder sa couleur."],["client",-29,"Parfait, merci."]]]]},{id:"p2",stage:"chantier",s:-96,offer:"complet",lead:"ar",unpaid:"mid",client:["c2","Hélène Marceau","h.marceau@courrier.example","01 99 00 27 80","4 villa Sisley, 92310 Sèvres"],title:"Maison de Sèvres",type:"Maison des années trente, rez-de-chaussée et une chambre",brief:"Deux enfants : tissus déhoussables. Une cuisine où l’on peut s’asseoir à quatre, et une chambre enfin calme.",notes:[["nb",-20,"La voisine du 6 signale du bruit avant 8 h : artisans pas avant 8 h 30."],["ar",-14,"Hélène voyage du 3 au 9 du mois : lui envoyer les photos chaque soir."],["nb",-3,"Chercher un créneau avec Antoine pour les façades : la colonne haute touche la moulure."]],rooms:[ce("Salon","salon",34,44,4.2,0,{sol:"chene",mur:"craie",canape:"bouclette",coussin:"foret",fauteuil:"velours",table:"noyer",tapis:"jute",tableau:"nocturne"}),ce("Cuisine","cuisine",14,22,1.8,4.2,{sol:"travertin",mur:"craie",canape:"facadeSauge",table:"travertin",coussin:"foret",fauteuil:"cuir",tapis:"jute",tableau:null}),ce("Chambre","chambre",17,31,2.2,0,{sol:"chene",mur:"argile",canape:"bouclette",coussin:"linRouille",fauteuil:"boucle",table:"noyer",tapis:"laine",rideau:"linBlanc",tableau:"lignes"})],extras:[[1,"x-mitigeur"],[1,"x-evier"],[1,"x-poignees"],[2,"x-matelas"],[2,"x-linge"],[0,"x-bibliotheque"]],visit:"Parquet d’origine irrécupérable au salon (remontées d’humidité traitées en 2019, lames voilées). Cuisine à ouvrir sur le jardin. La chambre du fond reçoit le soleil du matin : à préserver.",presentation:"Accord immédiat sur le salon. La cuisine passe du blanc au sauge après essai sur place. La chambre en argile est validée sans retouche.",journal:[[-42,"Dépose de l’ancien parquet","Lames déposées en deux jours. La chape est saine, un ragréage suffit côté jardin.",0,"plan"],[-33,"Électricité encastrée","Onze points créés, dont deux au sol pour les lampes à poser. Plan d’appareillage joint.",0,"plan"],[-26,"Chape et ragréage","Séchage lancé, contrôle d’humidité prévu dans trois semaines.",1,"sol:beton"],[-17,"Pose du travertin en cuisine","Calepinage centré sur la porte du jardin. Deux dalles écartées pour un veinage trop marqué.",1,"sol:travertin"],[-10,"Enduit à la chaux","Première passe au salon et dans la chambre. L’argile fonce de deux tons en séchant puis revient : ne vous inquiétez pas.",2,"mur:argile"],[-6,"Parquet du salon posé","Chêne massif, lames larges, posé cloué. Huile appliquée hier : on marche en chaussettes jusqu’à vendredi.",0,"sol:chene"],[-2,"Zellige livré","Les carreaux vert forêt sont arrivés. Nuances superbes, pose lundi par Lina Ferri.",1,"x:zelligeVert"]],threads:[["Le fauteuil Coquille",[["studio",-40,"Le velours sapin du fauteuil vient d’une coupe que l’atelier reçoit toutes les six semaines. Nous l’avons réservé à votre nom."],["client",-39,"Six semaines, ça tombe avant les fêtes ?"],["studio",-39,"En principe oui. L’atelier annonce la livraison la semaine du 21, je vous préviens au moindre décalage."],["studio",-2,"Petit retard : la coupe est arrivée avec un défaut de teinte, l’atelier la renvoie. Nouvelle date sous quelques jours, et nous vous prêtons un fauteuil d’atelier si vous le souhaitez."],["client",-1,"Le parquet est posé, il est superbe. Une idée pour la date du fauteuil ?"]]],["La table basse",[["studio",-4,"La table basse part demain de l’atelier. Je vous confirme le créneau de livraison."],["client",-4,"Le matin m’arrange, je dépose les enfants à 8 h 20."],["studio",-3,"Noté : entre 9 h et 11 h. Nora sera sur place pour ouvrir le colis avec vous."]]],["La cuisine",[["studio",-55,"Nous avons posé l’échantillon sauge contre votre mur : venez le voir à la lumière du matin."],["client",-54,"Vu. Le sauge, sans hésiter. Le blanc faisait hôpital."],["studio",-54,"Je mets le chiffrage à jour, l’écart est de zéro euro."],["client",-53,"Et les poignées ? J’aimerais éviter le doré trop brillant."],["studio",-52,"Bronze patiné, alors. Je vous en laisse une en main propre à la prochaine visite."]]],["Photos du chantier",[["studio",-10,"Première passe d’enduit ce matin, les photos sont dans votre carnet."],["client",-10,"On dirait déjà une autre maison."],["studio",-6,"Parquet posé au salon. Ne marchez dessus qu’en chaussettes jusqu’à vendredi, le temps que l’huile durcisse."],["client",-5,"Les enfants prennent ça très au sérieux."],["studio",-2,"Le zellige est livré. Pose lundi, je vous envoie les photos le soir même."]]]]},{id:"p3",stage:"conception",s:-22,offer:"complet",lead:"jf",client:["c3","Cabinet Rivoire","accueil@rivoire.example","01 99 00 39 51","52 boulevard Arago, 75013 Paris"],title:"Salle d’attente Rivoire",type:"Cabinet de trois praticiens, rez-de-chaussée",brief:"Passage fréquent : sol très résistant. Rien de sombre au mur. Les patients attendent parfois avec une poussette.",notes:[["jf",-15,"Norme accessibilité : garder 1,50 m de giration devant l’accueil."],["ar",-5,"Dr Rivoire veut valider avec ses deux associés : prévoir une version imprimable."]],rooms:[ce("Salle d’attente","bureau",21,29,2.4,0,{sol:"beton",mur:"craie",canape:"laine",coussin:"linNuit",fauteuil:"linBrun",table:"noyer",tapis:null,tableau:"lignes"})],visit:"Sol existant en dalles vinyles à déposer (diagnostic amiante négatif, rapport joint). Deux fenêtres sur rue, vis-à-vis direct : voilage nécessaire.",journal:[[-14,"Relevé du cabinet","Cotes et réseaux relevés un samedi, sans patients. Le tableau électrique est derrière la future banquette : trappe à prévoir.",0,"plan"]],threads:[["Calendrier des travaux",[["client",-6,"Peut-on faire les travaux pendant notre fermeture d’août ?"],["studio",-5,"Oui pour la pose. Il faut commander avant fin mai, les tissus ferment trois semaines."]]]]},{id:"p4",stage:"livre",s:-402,offer:"complet",lead:"ar",client:["c4","Yanis Belkacem","y.belkacem@courrier.example","01 99 00 44 06","9 quai de Jemmapes, 75010 Paris"],title:"Loft de Jemmapes",type:"Ancienne imprimerie, plateau sur canal",brief:"Une seule pièce de vie, béton et verrière. Je veux que ça reste un atelier, mais qu’on y soit bien le soir.",notes:[["ar",-300,"Client très attaché aux détails d’assemblage. Lui montrer les chants avant toute fabrication."],["nb",-255,"Réception sans réserve. Une rayure sur le plan de travail reprise le jour même."]],rooms:[ce("Pièce de vie","salon",24,30,3,0,{sol:"beton",mur:"olive",canape:"linEcru",fauteuil:"cuir",table:"noyer",tapis:"berbere",tableau:"nocturne",rideau:null}),ce("Cuisine","cuisine",12,17,1.6,3.6,{sol:"beton",mur:"craie",canape:"facadeChene",table:"marbre",coussin:"linNuit",fauteuil:"cuir",tapis:null,rideau:null})],extras:[[1,"x-mitigeur"],[1,"x-evier"],[0,"x-claustra"]],visit:"Dalle béton saine, à poncer et vitrifier. Verrière simple vitrage : prévoir un rideau lourd plus tard.",presentation:"Version unique acceptée à la seconde séance, avec la claustra ajoutée à la demande du client.",reception:"Réception sans réserve. Garantie de parfait achèvement ouverte pour un an.",journal:[[-330,"Dalle poncée","Le béton d’origine révèle ses agrégats. Vitrification mate, deux couches.",0,"sol:beton"],[-300,"Cuisine en chêne","Façades posées, veinage continu d’un meuble à l’autre comme demandé.",1,"canape:facadeChene"],[-270,"Claustra","Cannage tendu à l’atelier, posé en une matinée.",0,"x:cannage"],[-255,"Remise des clés","Les photos du matin seront faites au printemps.",0,"plan"]],threads:[["Un an après",[["studio",-20,"Voilà un an que vous vivez avec le béton. Souhaitez-vous que nous passions renouveler la protection ?"],["client",-18,"Avec plaisir. Et profitons-en pour parler de la chambre."]]]]},{id:"p6",stage:"conception",s:-26,offer:"complet",lead:"jf",client:["c4"],title:"Chambre sous les toits",type:"Mezzanine du loft, sous verrière",brief:"Dormir sous la charpente sans avoir l’impression d’être dans un grenier. Du rangement sous la pente.",notes:[["jf",-10,"Hauteur sous faîtage 2,30 m : pas de suspension au-dessus du lit, des appliques."]],rooms:[ce("Chambre","chambre",15,24,1.8,0,{sol:"chene",mur:"sable",canape:"veloursOlive",coussin:"ocre",fauteuil:"cuir",table:"noyer",tapis:"berbere",rideau:"linFumee",tableau:"colline"})],extras:[[0,"x-appliques"]],visit:"Charpente apparente en bon état. Isolation sous rampants à refaire avant tout aménagement.",journal:[[-19,"Relevé sous pente","Trois hauteurs utiles repérées : lit sous 2,30 m, rangements sous 1,10 m.",0,"plan"]],threads:[["La mezzanine",[["client",-8,"On monte le lit par l’escalier ou par la fenêtre ?"],["studio",-8,"Par l’escalier, en trois éléments. Je l’ai vérifié avec l’atelier Vial."]]]]},{id:"p5",stage:"visite",s:-8,offer:"complet",lead:"ar",client:["c5","Famille Oudin","oudin@courrier.example","01 99 00 51 73","27 avenue des Charmes, 94300 Vincennes"],title:"Rez-de-jardin Oudin",type:"Pavillon, séjour et cuisine ouverts sur le jardin",brief:"Trois enfants, un chien, et un jardin qui entre par la porte. Il nous faut du solide qui ne fasse pas cantine.",notes:[["ar",-4,"Budget serré pour deux pièces : proposer le jute et le chêne, garder le travertin pour la table."]],rooms:[ce("Salon","salon",30,40,3.6,0,{sol:"chene",mur:"argile",canape:"veloursOlive",fauteuil:"linBrun",tapis:"jute"}),ce("Cuisine","cuisine",13,21,1.6,3.8,{canape:"facadeChene",mur:"argile",sol:"chene",table:"travertin",coussin:"linRouille",fauteuil:"boucle"})],journal:[],threads:[["Première visite",[["client",-5,"Le chien s’appelle Basile et il monte sur les canapés. Vous êtes prévenus."],["studio",-5,"Nous viendrons avec des échantillons qu’il a le droit d’essayer."]]]]}],Lr=[["p7","livre",-712,"complet","ar",["Agathe et Rémi Fontaine","31 rue Lepic, 75018 Paris"],"Appartement Lepic","Deux pièces sous les toits de Montmartre",[ce("Salon","salon",22,31,2.6,0,{sol:"hongrie",mur:"craie",canape:"veloursRouille",fauteuil:"boucle"}),ce("Chambre","chambre",11,22,1.4,0,{mur:"sable",canape:"linEcru"})],"Tout est petit et biscornu. On veut cesser de se cogner.","Escalier en colimaçon : tout meuble de plus de 90 cm passe par la fenêtre.","Le monte-meubles est confirmé par la mairie.","Parfait, nous prévenons l’atelier pour 8 h."],["p8","livre",-668,"complet","jf",["Salomé Haddad","14 rue Monge, 75005 Paris"],"Cabinet de la rue Monge","Cabinet libéral, attente et consultation",[ce("Accueil","bureau",18,27,2,0,{sol:"chene",mur:"olive",canape:"linEcru",fauteuil:"velours",tapis:null})],"Mes patients sont anxieux. Je voudrais qu’ils aient envie d’arriver en avance.","Choisir des assises avec accoudoirs : patientèle âgée.","Trois patients m’ont demandé qui avait fait la pièce.","C’est le plus beau retour qu’on puisse nous faire."],["p9","livre",-622,"complet","ar",["Bertrand Aumont","7 rue de Romainville, 93100 Montreuil"],"Cuisine de Montreuil","Cuisine ouverte dans un ancien atelier",[ce("Cuisine","cuisine",19,24,2.8,5.2,{canape:"facadeNoyer",table:"travertin",coussin:"linRouille",sol:"beton",mur:"craie",fauteuil:"cuir"})],"Je cuisine beaucoup, pour beaucoup de monde. Il me faut de la longueur.","Hotte à évacuation extérieure : accord de copropriété obtenu le 12.","Le plan en travertin a une auréole de vin, c’est grave ?","Non : terre de Sommières cette nuit, et nous passons renouveler l’hydrofuge."],["p10","livre",-571,"complet","jf",["Inès et Paul Carvalho","52 rue des Moines, 75017 Paris"],"Batignolles, entrée et salon","Haussmannien, entrée traversante",[ce("Entrée","entree",9,23,1,0,{mur:"encre",table:"marbre",fauteuil:"velours",sol:"terrazzo"}),ce("Salon","salon",28,38,3.2,0,{sol:"hongrie",mur:"craie",canape:"veloursOlive",table:"marbre"})],"L’entrée sert de débarras depuis dix ans. On veut qu’elle annonce la maison.","Moulures classées par la copropriété : aucune fixation dans la corniche.","La console est là, elle est magnifique.","Attention aux vases mouillés sur le marbre : les dessous de verre sont dans le tiroir."],["p11","livre",-534,"conseil","jf",["Maud Lecerf","3 rue de Silly, 92100 Boulogne-Billancourt"],"Chambre de Boulogne","Chambre parentale sur cour",[ce("Chambre","chambre",16,28,2,0,{mur:"encre",canape:"bouclette",coussin:"ocre",sol:"chene"})],"Je dors mal. La pièce est blanche, froide et bruyante.","Conseil seul : la cliente commande elle-même, avec notre liste.","J’ai posé les rideaux doublés, je n’entends plus la cour.","La doublure acoustique fait presque tout. Bonnes nuits !"],["p12","livre",-497,"complet","ar",["Maison Oriol","28 rue Charlot, 75003 Paris"],"Salon de présentation Oriol","Showroom d’un créateur de maroquinerie",[ce("Showroom","bureau",32,41,3.8,0,{sol:"travertin",mur:"sable",canape:"laine",fauteuil:"cuir",table:"travertin"})],"Les sacs doivent être la seule couleur de la pièce.","Facturation à l’entreprise, bon de commande obligatoire sur chaque devis.","Le vernissage a été un succès, merci pour la table.","Ravis. Pensez à la tourner d’un quart à la fin de l’été."],["p13","livre",-468,"conseil","jf",["Julien Prat","112 rue Oberkampf, 75011 Paris"],"Studio Oberkampf","Studio de 24 m² sur rue",[ce("Pièce de vie","salon",24,29,2.2,0,{sol:"chene",mur:"olive",canape:"linEcru",fauteuil:null,table:"noyer",tapis:"jute",tableau:null})],"Premier achat. Petit budget, grandes idées.","Priorité au couchage : le canapé doit se convertir, à préciser à l’atelier.","J’ai tout monté moi-même sauf le tapis, qui n’avait rien à monter.","Bravo. Les photos sont bienvenues."],["p14","livre",-441,"complet","ar",["Famille Nguyen","19 rue Gabriel-Péri, 92120 Montrouge"],"Maison de Montrouge","Maison de ville, trois niveaux",[ce("Salon","salon",31,42,3.4,0,{sol:"chene",mur:"craie",canape:"bouclette",fauteuil:"velours",tapis:"berbere"}),ce("Cuisine","cuisine",15,20,1.8,4.4,{canape:"facadeCraie",table:"noyer",coussin:"foret",sol:"chene"}),ce("Chambre","chambre",14,26,1.6,0,{mur:"argile",canape:"linEcru"})],"Une maison où trois générations déjeunent le dimanche.","La grand-mère monte peu : tout ce qui sert chaque jour reste au rez-de-chaussée.","On a été quatorze à table dimanche, tout a tenu.","La rallonge aussi ? Elle a été dessinée pour ça."],["p15","livre",-384,"complet","jf",["Clotilde Arnaud","64 rue Daguerre, 75014 Paris"],"Cuisine Daguerre","Cuisine étroite en longueur",[ce("Cuisine","cuisine",8,16,1.1,3.4,{canape:"facadeSauge",table:"noyer",coussin:"ocre",sol:"terrazzo",mur:"craie",fauteuil:"linBrun"})],"Deux mètres de large. J’aimerais ne plus manger debout.","Tablette rabattable côté fenêtre : charnières renforcées.","La tablette est devenue mon bureau.","On n’avait pas prévu, mais ça lui va bien."],["p16","livre",-352,"complet","ar",["Émile Vasseur","40 rue du Commerce, 75015 Paris"],"Salon Commerce","Salon double, années cinquante",[ce("Salon","salon",29,37,3,0,{sol:"hongrie",mur:"sable",canape:"laine",fauteuil:"cuir",table:"marbre"})],"Mes meubles de famille et rien qui jure avec eux.","Litige résolu : marbre fissuré à la livraison, remplacé sous trois semaines aux frais du transporteur.","La nouvelle table est arrivée intacte, cette fois.","Merci de votre patience. Le remplacement a été contrôlé à l’atelier avant départ.",{litige:"Plateau en marbre fissuré à la livraison, constat fait sur le bon du transporteur."}],["p17","livre",-309,"complet","jf",["Sarah Benhamou","8 avenue du Trône, 75012 Paris"],"Chambre et entrée Nation","Deux pièces à reprendre avant une naissance",[ce("Chambre","chambre",13,25,1.6,0,{mur:"sable",canape:"veloursRouille",coussin:"linNuit"}),ce("Entrée","entree",6,17,1,0,{mur:"craie",table:"noyer",sol:"chene"})],"Tout doit être fini et aéré avant le mois de juin.","Peintures sans solvant exigées, fiches de données transmises à la cliente.","Elle est née ! La chambre sent bon le bois.","Félicitations à vous trois."],["p18","livre",-293,"complet","ar",["Hôtel des Marronniers","6 rue des Marronniers, 75016 Paris"],"Salon des Marronniers","Salon d’accueil d’un hôtel de neuf chambres",[ce("Salon d’accueil","bureau",36,46,4,0,{sol:"terrazzo",mur:"argile",canape:"veloursRouille",fauteuil:"velours",table:"marbre",tapis:"berbere"})],"On doit avoir envie d’y prendre un verre sans être client.","Tissus classés M1 obligatoires : certificats au dossier.","La commission de sécurité est passée sans remarque.","Les certificats M1 étaient au bon endroit, tant mieux."],["p19","livre",-256,"complet","jf",["Philippe Roussel","11 rue de Fourcy, 75004 Paris"],"Pied-à-terre Saint-Paul","Une pièce sous poutres",[ce("Salon","salon",20,28,2.2,0,{sol:"travertin",mur:"craie",canape:"linEcru",fauteuil:"boucle",table:"travertin"})],"J’y viens quatre jours par mois. Il doit s’ouvrir comme une boîte.","Clés chez le gardien, M. Aubry. Ne jamais livrer le lundi.","Arrivé hier soir, la lampe était allumée. Très belle attention.","Nora avait programmé la prise. Bon séjour."],["p20","livre",-231,"conseil","jf",["Léa Marchand","93 rue de Charonne, 75011 Paris"],"Entrée Charonne","Entrée sans fenêtre",[ce("Entrée","entree",5,15,.9,0,{mur:"olive",table:"travertin",fauteuil:"cuir",sol:"terrazzo"})],"Noire, étroite, et les chaussures partout.","Miroir face à la porte du salon pour récupérer sa lumière.","Le miroir a tout changé.","C’est le meilleur luminaire qui soit sans électricité."],["p21","livre",-211,"complet","ar",["Gaspard Meunier","27 rue des Couronnes, 75020 Paris"],"Cuisine Belleville","Cuisine ouverte avec îlot",[ce("Cuisine","cuisine",16,21,2,4.6,{canape:"facadeEncre",table:"marbre",coussin:"linNuit",sol:"hongrie",mur:"sable",fauteuil:"cuir"})],"Une cuisine sombre et assumée, comme un bar.","Façades encre : livrer une retouche avec la teinte archivée.","Un tiroir ferme mal depuis lundi.","Antoine passe jeudi régler la coulisse, sans frais."],["p22","livre",-188,"complet","jf",["Nadia Ferhat","45 rue d’Alésia, 75014 Paris"],"Salon Alésia","Séjour avec coin lecture",[ce("Salon","salon",26,34,2.8,0,{sol:"chene",mur:"argile",canape:"veloursOlive",fauteuil:"cuir",tapis:"laine",tableau:"lignes"})],"Quatre mille livres et nulle part où les lire.","Charge au sol vérifiée par le syndic pour la bibliothèque.","Tous les livres sont rangés. Il reste même une étagère.","Elle ne restera pas vide longtemps."],["p23","chantier",-106,"complet","ar",["Olivier Chastel","2 allée des Tilleuls, 94160 Saint-Mandé"],"Maison de Saint-Mandé","Salon et chambre côté bois",[ce("Salon","salon",33,43,3.8,0,{sol:"travertin",mur:"craie",canape:"veloursOlive",fauteuil:"cuir",table:"marbre",tapis:"berbere"}),ce("Chambre","chambre",15,27,1.8,0,{mur:"encre",canape:"linEcru",table:"noyer"})],"Des matières franches. Je préfère trois belles choses à vingt moyennes.","Litige en cours sur le plateau de la table : répondre par écrit uniquement.","Le plateau présente un éclat sur le chant. Je ne le garde pas.","Réserve portée au bon de livraison, photo transmise à Saint-Aubin. Nous vous tenons au courant vendredi.",{litige:"Éclat sur le chant du plateau en marbre, 4 cm. Réserve écrite à la livraison, remplacement demandé.",open:!0}],["p24","chantier",-86,"complet","jf",["Aurore et Sami Khelifi","15 rue Manin, 75019 Paris"],"Cuisine des Buttes","Cuisine et coin repas sur le parc",[ce("Cuisine","cuisine",12,19,2.4,3.9,{canape:"facadeChene",table:"travertin",coussin:"foret",sol:"terrazzo",mur:"craie",fauteuil:"boucle"})],"On veut voir le parc en épluchant les légumes.","Arrivée d’eau à déplacer de 60 cm : devis Leroux validé.","La crédence peut-elle monter jusqu’à l’étagère ?","Oui, 1,4 m² de plus. L’avenant est dans vos documents."],["p25","validation",-44,"complet","ar",["Margot Delaunay","22 boulevard Bineau, 92200 Neuilly-sur-Seine"],"Chambre Bineau","Suite parentale",[ce("Chambre","chambre",22,36,2.6,0,{sol:"hongrie",mur:"sable",canape:"veloursRouille",coussin:"ocre",fauteuil:"velours",table:"noyer"})],"Une chambre d’hôtel, mais qui soit à moi.","Cliente très réactive par écrit, ne répond pas au téléphone en journée.","Je regarde la proposition ce week-end.","Prenez votre temps, les prix sont tenus trente jours."],["p26","conception",-24,"conseil","jf",["Victor Ibanez","4 rue Greuze, 75116 Paris"],"Entrée Trocadéro","Entrée d’apparat",[ce("Entrée","entree",11,26,1.2,0,{mur:"encre",table:"marbre",fauteuil:"velours",sol:"travertin"})],"Elle doit impressionner un peu, mais pas trop.","Le client veut deux versions très différentes, pas des nuances.","Osez, je dirai non s’il le faut.","Vous aurez une version claire et une version de nuit."],["p27","conception",-92,"complet","ar",["Solène Pasquier","10 avenue Foch, 78400 Chatou"],"Maison de Chatou","Rez-de-chaussée, projet suspendu",[ce("Salon","salon",38,49,4.4,0,{sol:"chene",mur:"craie",canape:"bouclette",fauteuil:"linBrun"})],"Tout revoir après les travaux de toiture.","En pause jusqu’à la fin de la toiture (assurance en cours). Rappeler le mois prochain.","Le couvreur a encore décalé. On met en pause ?","Oui. Vos planches et les prix sont conservés, nous les actualiserons à la reprise.",{pause:!0}],["p28","annule",-148,"complet","jf",["Charlotte Besson","33 rue de Passy, 75016 Paris"],"Salon Passy","Salon de réception",[ce("Salon","salon",35,45,3.6,0,{canape:"linEcru"})],"Un salon pour recevoir, à refaire avant l’été.","Devis refusé : budget revu à la baisse. Rester en contact.","Nous renonçons pour cette année, à regret.","Nous comprenons. Le relevé reste à votre disposition."],["p29","annule",-268,"complet","ar",["Marc-Antoine Gil","58 boulevard Jean-Jaurès, 92110 Clichy"],"Cuisine Clichy","Cuisine à ouvrir",[ce("Cuisine","cuisine",11,18,1.4,3.2,{})],"Ouvrir la cuisine sur le séjour.","Mutation à Lyon : acompte conservé pour le travail réalisé, solde du dossier.","Je suis muté à Lyon, je dois arrêter.","Bonne installation. Voici le plan relevé, il vous servira à la vente."]],_r=[[-1,"Margaux Teissier","Paris 18e","Salon et entrée","salon",32,16e3,9,"Un salon traversant qui ne prend la lumière que le matin. Nous emménageons au printemps.","nouvelle","",{sol:"chene",mur:"argile",canape:"veloursOlive",fauteuil:"boucle",table:"noyer"}],[-2,"Benoît Sarrazin","Vincennes","Cuisine","cuisine",13,22e3,12,"La cuisine date de 1984. Nous voulons garder le carrelage au sol s’il est récupérable.","nouvelle","",{mur:"craie",canape:"facadeSauge",table:"travertin",coussin:"foret",sol:"terrazzo"}],[-3,"Ysé Caron","Paris 3e","Chambre","chambre",14,9e3,21,"Une chambre sur cour très sombre. Je préfère l’assumer que la blanchir.","nouvelle","",{mur:"encre",canape:"veloursRouille",coussin:"ocre",sol:"hongrie"}],[-5,"Cabinet Ostrowski","Paris 8e","Salle d’attente","bureau",25,18e3,14,"Cabinet d’avocats : attente et salle de réunion, sans effet de mode.","nouvelle","",{sol:"travertin",mur:"sable",canape:"laine",fauteuil:"cuir"}],[-14,"Romane Vidal","Bordeaux","Salon","salon",40,3e4,17,"Maison à Bordeaux, chantier à l’automne.","ecartee","Hors zone d’intervention : orientée vers une consœur à Bordeaux.",{}],[-33,"Kevin Moreau","Pantin","Salon","salon",18,2500,18,"Refaire le salon avec 2 500 €, fournitures et honoraires.","ecartee","Budget incompatible avec un projet complet : proposé une séance de conseil, sans suite.",{}],[-71,"Hélia Restaurant","Paris 10e","Salle de restaurant","salon",85,6e4,20,"Salle de soixante couverts à refaire en trois semaines.","ecartee","Délai intenable avec nos fournisseurs.",{}],[-120,"Adèle Roux","Ivry","Cuisine","cuisine",9,7e3,12,"Seulement changer les façades.","ecartee","Façades seules : renvoyée vers la menuiserie Sorel en direct.",{}]],Ar=[{id:"t1",kind:"message",name:"Confirmation de rendez-vous",body:`Bonjour {prénom},
notre rendez-vous est confirmé. Prévoyez une heure ; des photos de la pièce à différents moments de la journée nous aident beaucoup.
À bientôt,
le studio`},{id:"t2",kind:"message",name:"Planche à valider",body:`Bonjour {prénom},
votre planche est en ligne. Regardez-la de jour puis de soir, et commentez poste par poste : rien n’est commandé sans votre accord.`},{id:"t3",kind:"message",name:"Livraison prévue",body:`Bonjour {prénom},
une livraison est prévue prochainement. Merci de vérifier que l’accès est libre et que quelqu’un peut signer le bon, après avoir ouvert les colis.`},{id:"t4",kind:"message",name:"Relance d’une facture",body:`Bonjour {prénom},
sauf erreur de notre part, une facture reste ouverte sur votre dossier. Vous pouvez la régler depuis votre espace ; dites-nous s’il y a un point à vérifier.`},{id:"t5",kind:"cr",name:"Compte rendu de chantier",body:`Présents :
Fait depuis la dernière visite :
Points à décider :
À faire, par qui, pour quand :`}],Mr=[["Puis-je changer d’avis après avoir validé une planche ?","Tant que la commande n’est pas passée, oui, sans frais. Après commande, les pièces sur mesure ne sont ni reprises ni échangées : nous vous prévenons avant ce point."],["Qui réceptionne les livraisons ?","Vous, ou Nora si elle est sur place. Ouvrez toujours les colis avant de signer, et écrivez la réserve sur le bon : une signature sans réserve vaut acceptation."],["Pourquoi le mur a-t-il changé de couleur en séchant ?","La chaux et l’argile foncent à la pose puis s’éclaircissent pendant trois à quatre semaines. La teinte définitive se juge au bout d’un mois."],["Les prix peuvent-ils bouger ?","Ils sont tenus trente jours après l’envoi d’une planche. Au-delà, nous actualisons et vous revalidez."],["Que faire si quelque chose se dégrade dans l’année ?","Écrivez-nous dans la rubrique Messages avec une photo. La garantie de parfait achèvement couvre un an après la réception."]]});var Xe,Ir,O,it,St,ie,It,Ye=te(()=>{Xe=[{id:"delorme",name:"Parqueterie Delorme",contact:"Paul Delorme",email:"atelier@delorme.example",phone:"01 99 00 21 40"},{id:"aubin",name:"Carrières Saint-Aubin",contact:"Inès Roux",email:"commandes@saint-aubin.example",phone:"01 99 00 33 12"},{id:"borde",name:"Atelier Borde, tapissiers",contact:"Lucie Borde",email:"bonjour@borde.example",phone:"01 99 00 47 05"},{id:"vial",name:"Ébénisterie Vial",contact:"Hugo Vial",email:"atelier@vial.example",phone:"01 99 00 58 91"},{id:"nour",name:"Atelier Nour, luminaires",contact:"Salma Nour",email:"studio@nour.example",phone:"01 99 00 62 18"},{id:"auvray",name:"Tissage Auvray",contact:"Marc Auvray",email:"ventes@auvray.example",phone:"01 99 00 70 33"},{id:"fonteneau",name:"Galerie Fonteneau",contact:"Ada Fonteneau",email:"galerie@fonteneau.example",phone:"01 99 00 85 46"},{id:"clos",name:"Pépinière du Clos",contact:"Théo Lemaire",email:"contact@duclos.example",phone:"01 99 00 91 27"},{id:"lacour",name:"Émaux Lacour",contact:"Sophie Lacour",email:"atelier@lacour.example",phone:"01 99 00 18 63"},{id:"perrin",name:"Maison Perrin, robinetterie",contact:"Romain Perrin",email:"pro@perrin.example",phone:"01 99 00 26 74"},{id:"sorel",name:"Menuiserie Sorel",contact:"Jeanne Sorel",email:"devis@sorel.example",phone:"01 99 00 37 88"},{id:"meril",name:"Literie Méril",contact:"Karim Méril",email:"contact@meril.example",phone:"01 99 00 49 15"}],Ir={delorme:{discount:18,payment:"Acompte 30 %, solde à la livraison",note:"Livre le mardi et le jeudi. Prévenir 48 h avant."},aubin:{discount:22,payment:"45 jours fin de mois",note:"Calepinage à valider par écrit avant découpe."},borde:{discount:25,payment:"Acompte 40 %",note:"Ferme trois semaines en août. Tissus gardés six mois."},vial:{discount:20,payment:"Acompte 40 %",note:"Visite d’atelier possible le vendredi après-midi."},nour:{discount:25,payment:"30 jours",note:"Ampoules fournies, 2 700 K par défaut."},auvray:{discount:28,payment:"30 jours",note:"Tapis sur mesure : ni repris ni échangés."},fonteneau:{discount:15,payment:"Comptant à l’enlèvement",note:"Essai à domicile possible sept jours."},clos:{discount:12,payment:"Comptant",note:"Reprise des végétaux sous un mois."},lacour:{discount:20,payment:"Acompte 50 %",note:"Prévoir 10 % de chutes : teintes non reproductibles."},perrin:{discount:30,payment:"45 jours",note:"Finitions laiton brut sur commande uniquement."},sorel:{discount:15,payment:"Trois échéances",note:"Relevé contradictoire obligatoire avant fabrication."},meril:{discount:24,payment:"30 jours",note:"Reprise de l’ancienne literie comprise."}},O=(t,e,a,o,r,n,i,l,c,h=["salon","bureau"],p)=>({id:t,slot:e,look:a,name:o,supplier:r,unit:n,buy:i,sale:l,lead:c,kinds:h,matter:p}),it=["salon","bureau","chambre","cuisine","entree"],St=[O("sol-chene","sol","chene","Parquet chêne massif huilé, lames larges","delorme","m²",7400,11800,21,it),O("sol-hongrie","sol","hongrie","Parquet chêne fumé en point de Hongrie","delorme","m²",10900,16800,35,it),O("sol-travertin","sol","travertin","Dalles de travertin adouci 60 × 120","aubin","m²",12200,18900,42,it),O("sol-beton","sol","beton","Béton ciré coulé sur place","aubin","m²",8600,13500,14,it),O("sol-terrazzo","sol","terrazzo","Terrazzo à éclats de marbre","aubin","m²",11400,17600,49,it),O("mur-craie","mur","craie","Enduit à la chaux, teinte craie","delorme","m²",2600,4800,7,it),O("mur-sable","mur","sable","Enduit à la chaux, teinte sable","delorme","m²",2800,5200,7,it),O("mur-argile","mur","argile","Enduit d’argile, teinte brique claire","delorme","m²",3400,6200,10,it),O("mur-olive","mur","olive","Peinture minérale olive, finition mate","delorme","m²",1900,3900,5,it),O("mur-encre","mur","encre","Peinture minérale bleu encre, mate","delorme","m²",1900,3900,5,it),O("can-lin","canape","linEcru","Canapé Arsène 3 places, lin écru","borde","pièce",214e3,324e3,56),O("can-boucle","canape","bouclette","Canapé Arsène 3 places, bouclette ivoire","borde","pièce",251e3,378e3,63),O("can-olive","canape","veloursOlive","Canapé Arsène 3 places, velours olive","borde","pièce",238e3,359e3,56),O("can-rouille","canape","veloursRouille","Canapé Arsène 3 places, velours rouille","borde","pièce",238e3,359e3,56),O("can-laine","canape","laine","Canapé Arsène 3 places, laine chinée","borde","pièce",229e3,345e3,63),O("cou-ocre","coussin","ocre","Coussin velours ocre 55 × 55","borde","pièce",6200,11500,14,["salon","bureau","chambre","entree"]),O("cou-foret","coussin","foret","Coussin velours forêt 55 × 55","borde","pièce",6200,11500,14,["salon","bureau","chambre","entree"]),O("cou-brique","coussin","linRouille","Coussin lin brique 55 × 55","borde","pièce",4800,8900,14,["salon","bureau","chambre","entree"]),O("cou-ardoise","coussin","linNuit","Coussin lin ardoise 55 × 55","borde","pièce",4800,8900,14,["salon","bureau","chambre","entree"]),O("fau-boucle","fauteuil","boucle","Fauteuil Coquille, bouclette sable","borde","pièce",86e3,134e3,42),O("fau-cuir","fauteuil","cuir","Fauteuil Coquille, cuir cognac","borde","pièce",118e3,178e3,49),O("fau-velours","fauteuil","velours","Fauteuil Coquille, velours sapin","borde","pièce",92e3,142e3,42),O("fau-lin","fauteuil","linBrun","Fauteuil Coquille, lin tabac","borde","pièce",81e3,127e3,42),O("tab-travertin","table","travertin","Table basse ronde Colonne, travertin","aubin","pièce",74e3,118e3,35),O("tab-marbre","table","marbre","Table basse ronde Colonne, marbre vert","aubin","pièce",109e3,169e3,49),O("tab-noyer","table","noyer","Table basse ronde Colonne, noyer","vial","pièce",62e3,98e3,28),O("tap-laine","tapis","laine","Tapis laine écrue 250 × 340","auvray","pièce",68e3,108e3,28,["salon","bureau","chambre"]),O("tap-jute","tapis","jute","Tapis jute tressé 250 × 340","auvray","pièce",31e3,56e3,14,["salon","bureau","chambre"]),O("tap-berbere","tapis","berbere","Tapis noué à losanges 250 × 340","auvray","pièce",132e3,198e3,70,["salon","bureau","chambre"]),O("rid-blanc","rideau","linBlanc","Rideaux lin lavé blanc, sur mesure","borde","ml",7800,12500,28,it),O("rid-ocre","rideau","linOcre","Rideaux lin ocre, sur mesure","borde","ml",8400,13500,28,it),O("rid-fumee","rideau","linFumee","Rideaux lin fumée, sur mesure","borde","ml",8400,13500,28,it),O("art-colline","tableau","colline","Toile « Colline, fin de jour » 150 × 105","fonteneau","pièce",92e3,138e3,10,["salon","bureau","chambre","entree"]),O("art-portes","tableau","nocturne","Toile « Deux portes » 150 × 105","fonteneau","pièce",104e3,156e3,10,["salon","bureau","chambre","entree"]),O("art-marees","tableau","lignes","Toile « Marées » 150 × 105","fonteneau","pièce",68e3,102e3,10,["salon","bureau","chambre","entree"]),O("lam-globe","lampadaire","globe","Lampadaire Lune, globe en papier","nour","pièce",21e3,36e3,21,["salon","bureau"]),O("lpo-champi","lampe","champignon","Lampe Cèpe, laiton brossé","nour","pièce",17500,29500,21,it),O("pla-olivier","plante","olivier","Olivier en pot de terre cuite","clos","pièce",12e3,22e3,7,it),O("tet-lin","canape","linEcru","Tête de lit capitonnée, lin écru","borde","pièce",118e3,178e3,42,["chambre"]),O("tet-olive","canape","veloursOlive","Tête de lit capitonnée, velours olive","borde","pièce",132e3,196e3,42,["chambre"]),O("tet-rouille","canape","veloursRouille","Tête de lit capitonnée, velours rouille","borde","pièce",132e3,196e3,42,["chambre"]),O("tet-boucle","canape","bouclette","Tête de lit capitonnée, bouclette ivoire","borde","pièce",139e3,208e3,49,["chambre"]),O("ban-boucle","fauteuil","boucle","Banc de pied de lit, bouclette","borde","pièce",39e3,64e3,35,["chambre","entree"]),O("ban-velours","fauteuil","velours","Banc de pied de lit, velours sapin","borde","pièce",41e3,67e3,35,["chambre","entree"]),O("ban-cuir","fauteuil","cuir","Banc, cuir cognac","borde","pièce",58e3,89e3,42,["chambre","entree"]),O("lit-noyer","table","noyer","Lit sur socle et deux chevets, noyer","vial","pièce",196e3,296e3,56,["chambre"]),O("lit-travertin","table","travertin","Lit gainé et chevets en travertin","meril","pièce",228e3,342e3,49,["chambre"]),O("sus-boule","lampadaire","globe","Suspension Lune, papier japonais","nour","pièce",16e3,28e3,21,["chambre","entree","cuisine"]),O("tap-couloir","tapis","laine","Tapis de passage en laine 90 × 250","auvray","pièce",26e3,45e3,21,["entree","cuisine"]),O("tap-couloir-jute","tapis","jute","Tapis de passage en jute 90 × 250","auvray","pièce",14e3,26e3,14,["entree","cuisine"]),O("fac-chene","canape","facadeChene","Façades en chêne huilé","sorel","ml",78e3,118e3,63,["cuisine"]),O("fac-noyer","canape","facadeNoyer","Façades en noyer","sorel","ml",104e3,158e3,70,["cuisine"]),O("fac-sauge","canape","facadeSauge","Façades laquées sauge","sorel","ml",62e3,94e3,49,["cuisine"]),O("fac-encre","canape","facadeEncre","Façades laquées bleu encre","sorel","ml",62e3,94e3,49,["cuisine"]),O("fac-craie","canape","facadeCraie","Façades laquées craie","sorel","ml",58e3,89e3,49,["cuisine"]),O("pdt-travertin","table","travertin","Plan de travail en travertin, 3 cm","aubin","ml",41e3,64e3,35,["cuisine"]),O("pdt-marbre","table","marbre","Plan de travail en marbre vert","aubin","ml",62e3,96e3,49,["cuisine"]),O("pdt-noyer","table","noyer","Plan de travail en noyer huilé","vial","ml",33e3,52e3,28,["cuisine"]),O("cre-terre","coussin","linRouille","Crédence en zellige terre cuite","lacour","m²",11800,18600,42,["cuisine"],"x:zelligeTerre"),O("cre-vert","coussin","foret","Crédence en zellige vert forêt","lacour","m²",12400,19400,42,["cuisine"],"x:zelligeVert"),O("cre-bleu","coussin","linNuit","Crédence en zellige bleu nuit","lacour","m²",12400,19400,42,["cuisine"],"x:zelligeBleu"),O("cre-ocre","coussin","ocre","Crédence en zellige miel","lacour","m²",11800,18600,42,["cuisine"],"x:drapOcre"),O("tbr-cuir","fauteuil","cuir","Tabouret haut, assise cuir cognac","vial","pièce",21e3,34e3,28,["cuisine"]),O("tbr-boucle","fauteuil","boucle","Tabouret haut, assise bouclette","borde","pièce",18e3,29e3,28,["cuisine"]),O("tbr-lin","fauteuil","linBrun","Tabouret haut, assise lin tabac","borde","pièce",17e3,27500,28,["cuisine"]),O("con-noyer","table","noyer","Console suspendue en noyer","vial","pièce",52e3,84e3,35,["entree"]),O("con-travertin","table","travertin","Console en travertin massif","aubin","pièce",68e3,108e3,42,["entree"]),O("con-marbre","table","marbre","Console en marbre vert","aubin","pièce",88e3,138e3,49,["entree"]),O("x-miroir","extra","x:bronze","Miroir rond cerclé de laiton, 100 cm","vial","pièce",24e3,39e3,28,[]),O("x-mitigeur","extra","x:laiton","Mitigeur col de cygne en laiton brut","perrin","pièce",31e3,46e3,35,[]),O("x-evier","extra","x:gresIvoire","Évier en grès émaillé, une cuve","perrin","pièce",42e3,63e3,28,[]),O("x-appliques","extra","x:laiton","Appliques en laiton, la paire","nour","pièce",26e3,42e3,21,[]),O("x-matelas","extra","x:linLait","Matelas et sommier sur mesure 160","meril","pièce",118e3,169e3,28,[]),O("x-linge","extra","x:linBleu","Parure de lit en lin lavé","meril","pièce",18e3,31e3,14,[]),O("x-poignees","extra","x:bronze","Poignées en bronze patiné, lot de 14","perrin","pièce",16e3,27e3,21,[]),O("x-bibliotheque","extra","x:frene","Bibliothèque sur mesure en frêne","sorel","pièce",34e4,498e3,63,[]),O("x-claustra","extra","x:cannage","Claustra en cannage et chêne","sorel","pièce",86e3,132e3,49,[]),O("x-banquette","extra","x:veloursPrune","Banquette murale sur mesure","borde","pièce",164e3,249e3,56,[])],ie=Object.fromEntries(St.map(t=>[t.id,t])),It=Object.fromEntries(Xe.map(t=>[t.id,t]))});var Er,Nt,Ge,Ot,Pe,mt=te(()=>{kt();Er=["sol","mur","canape","coussin","fauteuil","table","tapis","rideau","tableau","lampadaire","lampe","plante"],Nt={salon:{r:0,label:"Salon",slots:Er,names:{},views:[["salon","Ensemble"],["canape","Canapé"],["fauteuil","Fauteuil"],["niche","Niche"],["table","Table"]]},chambre:{r:1,label:"Chambre",slots:Er,names:{canape:"Tête de lit",coussin:"Coussins et plaid",fauteuil:"Banc de pied",table:"Lit et chevets",lampadaire:"Suspension"},views:[["salon","Ensemble"],["a","Le lit"],["b","Chevet"]]},cuisine:{r:2,label:"Cuisine",slots:["sol","mur","canape","table","coussin","fauteuil","tapis","rideau","lampadaire","lampe","plante"],names:{canape:"Façades",table:"Plan de travail",coussin:"Crédence",fauteuil:"Tabourets",tapis:"Tapis de passage",lampadaire:"Suspensions"},views:[["salon","Ensemble"],["a","Îlot"],["b","Plan de travail"]]},entree:{r:3,label:"Entrée",slots:["sol","mur","table","fauteuil","coussin","tapis","rideau","tableau","lampadaire","lampe","plante"],names:{table:"Console",fauteuil:"Banc",coussin:"Coussin",tapis:"Tapis de passage",lampadaire:"Suspension",plante:"Panier"},views:[["salon","Ensemble"],["a","Console"],["b","Banc"]]}};Nt.bureau={...Nt.salon,label:"Salle d’accueil"};Ge=t=>Nt[t?.kind]||Nt.salon,Ot=t=>Ge(t).slots,Pe=(t,e)=>Ge(t).names[e]||nt[e]||"Fourniture"});var Ls,_s,V,q,ue,oa,jt,P,he,As,Tr,Bt,ma,st,Tt,Xo,Ms,Is,Es,D,Ee,Yo,et,xe,Lt,mo,je=te(()=>{Ls=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}),_s=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0}),V=t=>Ls.format(t/100),q=t=>_s.format(Math.round(t/100)),ue=t=>new Intl.NumberFormat("fr-FR",{maximumFractionDigits:1}).format(t),oa=t=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`,jt=t=>{let[e,a,o]=t.split("-").map(Number);return new Date(e,a-1,o)},P=()=>oa(new Date),he=(t,e)=>{let a=jt(t);return a.setDate(a.getDate()+e),oa(a)},As=["01-01","05-01","05-08","07-14","08-15","11-01","11-11","12-25"],Tr=t=>!(t.getDay()%6)||As.includes(oa(t).slice(5)),Bt=t=>Tr(jt(t)),ma=(t,e)=>{let a=jt(t),o=e<0?-1:1,r=Math.abs(e);for(;r;)a.setDate(a.getDate()+o),Tr(a)||r--;return oa(a)},st=(t,e)=>Math.round((jt(e)-jt(t))/864e5),Tt=t=>{let e=jt(t);return e.setDate(e.getDate()-(e.getDay()+6)%7),oa(e)},Xo=t=>new Intl.DateTimeFormat("fr-FR",t),Ms=Xo({weekday:"short",day:"numeric",month:"short"}),Is=Xo({weekday:"long",day:"numeric",month:"long"}),Es=Xo({day:"numeric",month:"long"}),D=t=>Ms.format(jt(t)),Ee=t=>Is.format(jt(t)),Yo=t=>Es.format(jt(t)),et=t=>{let e=st(P(),t);return e===0?"aujourd’hui":e===1?"demain":e===-1?"hier":e>0?`dans ${e} jours`:`il y a ${-e} jours`},xe=t=>`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")}`,Lt=(t,e,a=e+"s")=>`${t} ${t>1?a:e}`,mo=t=>t.replace(/^(Famille|Cabinet)\s+/i,"").split(/\s+(?:et\s+)?/).slice(0,2).map(e=>e[0]).join("").toUpperCase()});function fa(t,e,a){let o=e.kind||"salon",r=e.run||3.6;if(t==="sol")return en(e.floor*1.08);if(t==="mur")return e.wall;if(t==="rideau")return en(e.window*2.2);if(o==="cuisine"){if(t==="canape"||t==="table")return r;if(t==="coussin")return en(r*.62);if(t==="fauteuil")return r>4.5?3:2;if(t==="lampadaire")return 2}return t==="coussin"?o==="chambre"?4:o==="entree"?1:2:1}function Ht(t,e,a){return Ot(a).filter(o=>e.items[o]).map(o=>{let r=ft(t,e.items[o]),n=e.qty?.[o]??fa(o,a);return{slot:o,item:r,qty:n,sale:Math.round(r.sale*n),buy:Math.round(r.buy*n)}})}function Oe(t,e,a){let o=Ht(t,e,a),r=oe(o,i=>i.sale),n=oe(o,i=>i.buy);return{lines:o,ht:r,tva:tn(r),ttc:lt(r),buy:n,margin:r-n,rate:r?(r-n)/r:0,lead:Math.max(0,...o.map(i=>i.item.lead))}}function _t(t,e="salon"){let a=Ot({kind:e});return Object.fromEntries(La.map(o=>[o,t[o]&&a.includes(o)&&St.find(r=>r.slot===o&&r.look===t[o]&&r.kinds.includes(e))?.id||null]))}function Je(t,e){return t.rooms.find(a=>a.id===e)||t.rooms[0]}function bt(t,e){let a=t.orders.filter(l=>l.projectId===e.id),o=l=>lt(oe(l,c=>c.sale)),r=o(a),n=o(a.filter(l=>l.status!=="a_commander")),i=o(a.filter(l=>l.status==="livree"));return{planned:e.budget,validated:r,engaged:n,delivered:i,left:e.budget-r}}function na(t,e,a,o,r,n="ar"){return t.appointments.find(i=>i.id!==r&&i.status!=="annule"&&(i.who||"ar")===n&&i.date===e&&a<i.start+i.duration&&i.start<a+o)}function fo(t,e=12){let a=[],o=P();for(let r=0;r<60&&a.length<e;r++){if(o=ma(o,1),qs(t,"ar",o))continue;let n=Ps.filter(i=>!na(t,o,i,60));n.length&&a.push({date:o,times:n})}return a}function vo(t,e,a=P()){let o=he(a,ft(t,e).lead);return Bt(o)?ma(o,1):o}function ho(t,e){let a=t.projects.find(n=>n.id===e.projectId),o=Je(a,e.roomId);t.orders=t.orders.filter(n=>!(n.projectId===e.projectId&&n.roomId===e.roomId&&n.status==="a_commander"&&n.slot!=="extra"));let r=t.orders.filter(n=>n.projectId===e.projectId&&n.roomId===e.roomId);for(let n of Ht(t,e,o))r.some(i=>i.itemId===n.item.id)||t.orders.push({id:ye(t,"o"),projectId:e.projectId,roomId:e.roomId,boardId:e.id,slot:n.slot,itemId:n.item.id,qty:n.qty,sale:n.sale,buy:n.buy,status:"a_commander",orderedAt:null,eta:null,deliveredAt:null,po:null,log:[],issue:null})}function ye(t,e){return t.seq=(t.seq||100)+1,`${e}${t.seq}`}function ze(t,e,a,o="studio"){t.events.push({id:ye(t,"e"),projectId:e,text:a,who:o,at:new Date().toISOString()})}function Ft(t,e){let a=t.docs.filter(v=>v.projectId===e.id),o=oe(a.filter(v=>v.kind==="devis"&&v.status==="accepte"),v=>tt(v).ht),r=t.orders.filter(v=>v.projectId===e.id),n=oe(r,v=>v.sale-v.buy),i=t.time.filter(v=>v.projectId===e.id),l=oe(i,v=>v.hours),c=Math.round(oe(i,v=>v.hours*(t.settings.hourly[v.who]||0))),h=oe(a.filter(v=>v.kind==="facture"&&v.status!=="brouillon"&&v.status!=="annulee"),v=>tt(v).ttc),p=oe(a,Et);return{fees:o,goods:n,hours:l,cost:c,margin:o+n-c,rate:o+n?(o+n-c)/(o+n):0,invoiced:h,paid:p,due:oe(a,Ce)}}function $o(t,e=12){let a=new Date,o=(n,i)=>`${n}-${String(i+1).padStart(2,"0")}`,r={};for(let n of t.docs)for(let i of n.payments||[])r[i.date.slice(0,7)]=(r[i.date.slice(0,7)]||0)+i.amount;return Array.from({length:e},(n,i)=>{let l=new Date(a.getFullYear(),a.getMonth()-(e-1-i),1);return{month:o(l.getFullYear(),l.getMonth()),value:r[o(l.getFullYear(),l.getMonth())]||0,previous:r[o(l.getFullYear()-1,l.getMonth())]||0}})}var Ts,tn,lt,oe,ct,Rs,$t,en,ft,ut,tt,Et,Ce,Ke,Ta,vt,Ps,qs,Vt,Me=te(()=>{Ye();kt();mt();je();Ts=.2,tn=t=>Math.round(t*Ts),lt=t=>t+tn(t),oe=(t,e)=>t.reduce((a,o)=>a+e(o),0),ct=[{id:"demande",name:"Demande"},{id:"visite",name:"Visite"},{id:"conception",name:"Conception"},{id:"validation",name:"Validation"},{id:"chantier",name:"Chantier"},{id:"livre",name:"Livré"}],Rs={annule:"Annulé"},$t=t=>ct.find(e=>e.id===t)?.name||Rs[t]||t,en=t=>Math.ceil(t*2)/2;ft=(t,e)=>({...ie[e],...t.prices?.[e]||{}});ut=t=>Object.fromEntries(La.map(e=>[e,t.items[e]?ie[t.items[e]].look:null]));tt=t=>{let e=oe(t.lines,a=>a.amount);return{ht:e,tva:tn(e),ttc:lt(e)}},Et=t=>oe(t.payments||[],e=>e.amount),Ce=t=>t.kind==="facture"&&t.status!=="brouillon"&&t.status!=="annulee"?tt(t).ttc-Et(t):0,Ke=t=>Ce(t)>0&&t.due<P(),Ta=(t,e)=>{let a=e==="devis"?"D":"F",o=new Date().getFullYear(),r=Math.max(0,...t.docs.filter(n=>n.kind===e).map(n=>Number(n.number.split("-")[2])));return`${a}-${o}-${String(r+1).padStart(3,"0")}`},vt=t=>(t.status==="commandee"||t.status==="expediee")&&t.eta<P();Ps=[570,660,840,930,1020],qs=(t,e,a)=>(t.settings?.leaves||[]).find(o=>o.who===e&&a>=o.from&&a<=o.to);Vt=t=>!["livre","annule"].includes(t.stage)&&!t.pause});function an(){let t=P(),e=d=>{let m=he(t,d);return Bt(m)?ma(m,d<=0?-1:1):m},a=(d,m=10,b=12)=>`${d}T${String(m).padStart(2,"0")}:${String(b).padStart(2,"0")}:00`,o=0,r=d=>`${d}${++o}`,n={version:2,seq:5e3,prices:{},clients:[],projects:[],boards:[],orders:[],appointments:[],docs:[],threads:[],messages:[],requests:[],events:[],journal:[],lots:[],time:[],tasks:[],artisans:Sr.map(d=>({...d,insurance:he(t,d.insurance)})),templates:Ar.map(d=>({...d})),settings:{rates:{avantProjet:4500,complet:14500,conseil:6e3},deposit:30,paymentDays:15,validity:30,hourly:Object.fromEntries(Se.map(d=>[d.id,d.cost])),public:{piece:48e3,design:9500,follow:12},studio:{address:"6 passage Lemoine, 75002 Paris",phone:"01 99 00 08 30",email:"bonjour@studio-vesperal.example",siret:"000 000 000 00000"},leaves:[{who:"ar",from:e(24),to:e(28),label:"Salon de Milan"},{who:"jf",from:e(45),to:e(54),label:"Congés"},{who:"nb",from:e(-70),to:e(-63),label:"Congés"}]}},i=(d,m,b,x="studio")=>{b<=0&&n.events.push({id:r("e"),projectId:d,text:m,who:x,at:a(e(b),9+o%8,o*7%60)})},l=(d,m,b,x,g)=>{let I=Se.find(z=>z.id===d),S=e(m),k=m<0?-1:1;for(let z=0;z<25;z++){if(!n.settings.leaves.some(Z=>Z.who===d&&S>=Z.from&&S<=Z.to)&&I.days.includes(new Date(S+"T12:00").getDay())){let Z=[b,570,660,840,930,1020,480].find(fe=>fe+x<=1140&&!na(n,S,fe,x,null,d));if(Z!==void 0){let fe={id:r("a"),status:S<t?"fait":"confirme",title:"",projectId:null,report:"",place:"Studio, 6 passage Lemoine",...g,who:d,date:S,start:Z,duration:x};return n.appointments.push(fe),fe}}S=ma(S,k)}return null},c={},h=(d,m,b,x,g,I)=>{if(c[d])return c[d];let S=m.replace(/^(Famille|Cabinet|Maison|Hôtel des)\s+/i,"").split(/\s+et\s+/)[0].normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]+/g,".").replace(/^\.|\.$/g,""),k={id:d,name:m,address:b,email:x||`${S}@courrier.example`,phone:g||`01 99 00 ${String(10+I*7%89).padStart(2,"0")} ${String(10+I*13%89).padStart(2,"0")}`};return n.clients.push(k),c[d]=k},p=[...jr.map(d=>({...d,hero:!0})),...Lr.map(([d,m,b,x,g,[I,S],k,z,G,Z,fe,E,_,W={}])=>({id:d,stage:m,s:b,offer:x,lead:g,client:["c"+d.slice(1),I,null,null,S],title:k,type:z,rooms:G,brief:Z,notes:[[g,b+8,fe]],msg:E,reply:_,...W}))];p.forEach((d,m)=>{let b={...zs,...Ds[d.id]},x=A=>d.s+b[A],g=d.pause?2:Ns[d.stage],I=d.offer==="complet",S=d.id==="p29",[k,z,G,Z,fe]=d.client,E=z?h(k,z,fe,G,Z,m):c[k],_=d.id,W=d.rooms.map((A,T)=>({id:`${_}r${T}`,name:A.name,kind:A.kind,floor:A.floor,wall:A.wall,window:A.window,run:A.run})),j={id:_,clientId:E.id,title:d.title,type:d.type,stage:d.stage,pause:!!d.pause,offer:d.offer,lead:d.lead,rooms:W,createdAt:e(d.s),note:d.brief,budget:0,visit:d.visit||(g>=1?`Relevé des cotes et des réseaux fait sur place. ${d.notes?.[0]?.[2]||""}`:""),notes:(d.notes||[]).map(([A,T,X])=>({id:r("n"),who:A,at:a(e(Math.min(T,-1)),17,5),text:X}))};if(n.projects.push(j),i(_,`Demande de ${E.name} reçue`,d.s,"client"),d.rooms.forEach((A,T)=>{let X=W[T],Y={...xt,...A.look},J=_t(Y,A.kind),de=g>=4?"validee":g===3?"envoyee":d.stage==="annule"?"ecartee":"brouillon",Ae=g>=3?a(e(x("board")),11):null,we={projectId:_,roomId:X.id,qty:{},feedback:{},hour:[18.4,11,13,17,9.5][(m+T)%5],sentAt:Ae,decidedAt:g>=4?a(e(x("valid")),19):null};if(!(g<1)){if(n.boards.push({...we,id:_==="p1"&&T===0?"b1":`${_}b${T}a`,name:"A",items:J,status:_==="p1"&&T===1?"brouillon":de,note:_==="p1"&&T===0?"Chaude et calme : chêne fumé, lin et cuir.":""}),_==="p1"&&T===0){let Fe={...Y,sol:"chene",mur:"encre",canape:"veloursRouille",coussin:"linNuit",fauteuil:"boucle",table:"marbre",tapis:"berbere",tableau:"lignes",rideau:"linFumee"};n.boards.push({...we,id:"b2",name:"B",items:_t(Fe,A.kind),status:"envoyee",note:"Plus affirmée : mur encre, velours rouille, marbre vert."})}else if(g>=4&&(m+T)%3===0){let Fe={...Y,mur:Y.mur==="craie"?"argile":"craie",sol:Y.sol==="chene"?"beton":"chene"};n.boards.push({...we,id:`${_}b${T}b`,name:"B",items:_t(Fe,A.kind),status:"ecartee",decidedAt:null,note:"Variante présentée, non retenue."})}de==="envoyee"&&i(_,`Version A envoyée au client (${X.name})`,x("board")),de==="validee"&&i(_,`Version A validée par le client (${X.name})`,x("valid"),"client")}}),g>=4&&I){for(let T of n.boards.filter(X=>X.projectId===_&&X.status==="validee"))ho(n,T);for(let[T,X]of d.extras||[]){let Y=ie[X];n.orders.push({id:r("o"),projectId:_,roomId:W[T].id,boardId:null,slot:"extra",itemId:X,qty:1,sale:Y.sale,buy:Y.buy,status:"a_commander",orderedAt:null,eta:null,deliveredAt:null,po:null,log:[],issue:null})}let A=n.orders.filter(T=>T.projectId===_);if(A.forEach((T,X)=>{if(_==="p2"&&T.roomId===W[2].id&&["rideau","lampe","tableau","extra"].includes(T.slot))return;let J=e(Math.min(-1,x("order")+X%3)),de=vo(n,T.itemId,J),Ae=de<t?"livree":st(t,de)<=6?"expediee":"commandee";_==="p2"&&T.slot==="fauteuil"&&T.roomId===W[0].id&&(Ae="commandee",de=e(-2)),d.stage==="livre"&&(Ae="livree",de>=e(x("reception")-1)&&(de=e(x("reception")-3-X%5)));let we=Ae==="livree"?de<J?J:de:null;Object.assign(T,{status:Ae,orderedAt:J,eta:de,deliveredAt:we}),T.log=[{at:J,text:"Commande envoyée au fournisseur."},...Ae==="expediee"?[{at:e(-1),text:"Expédition confirmée par le fournisseur."}]:[],...we?[{at:we,text:"Livraison réceptionnée, colis contrôlés."}]:[]],_==="p2"&&T.slot==="fauteuil"&&Ae==="commandee"&&T.log.push({at:e(-2),text:"L’atelier annonce un retard : le velours sapin arrive avec la prochaine coupe."})}),d.litige){let T=A.find(X=>X.slot==="table"&&X.deliveredAt)||A.find(X=>X.deliveredAt);if(T){let X=T.deliveredAt;T.issue={openedAt:X,text:d.litige,status:d.open?"ouvert":"resolu",log:Os.slice(0,d.open?2:4).map((Y,J)=>({at:e(Math.min(0,st(t,X)+J*(d.open?1:6))),text:Y}))},i(_,`Litige ouvert : ${ie[T.itemId].name}`,st(t,X))}}}let Q=oe(W,A=>A.floor),ee=Math.round(Q*n.settings.rates[d.offer]/1e3)*1e3,ne=(A,T,X,Y,J,de={})=>{let Ae=e(Math.min(0,X)),we={id:r("d"),kind:A,number:"",projectId:_,title:T,date:Ae,due:he(Ae,A==="devis"?30:n.settings.paymentDays),lines:Y,status:J,payments:[],paidAt:null,...de};return n.docs.push(we),we},Ne=(A,T,X,Y,J)=>{if(T>0||X<=0)return;let de=ne("facture",A,T,[{label:A,amount:X}],"envoyee");if(i(_,`Facture envoyée : ${A}`,T),Y<=0&&!J){let Ae=e(Y)<de.date?de.date:e(Y),we=Rr[o%Rr.length],Fe=tt(de).ttc;de.payments=_==="p24"&&A.startsWith("Fournitures")?[{date:Ae,amount:Math.round(Fe/2),method:"virement"},{date:e(Math.min(0,Y+9)),amount:Fe-Math.round(Fe/2),method:"carte"}]:[{date:Ae,amount:Fe,method:we}],Object.assign(de,{status:"payee",paidAt:de.payments.at(-1).date,method:de.payments.at(-1).method}),i(_,`Facture réglée par ${de.method} : ${A}`,st(t,de.paidAt),"client")}};if(g>=1&&x("visit")<=0){let A=I?[{label:`Relevé et avant-projet, ${Q} m²`,amount:Math.round(ee*.3)},{label:"Conception, plans et planches de matières",amount:Math.round(ee*.4)},{label:"Suivi des commandes, chantier et réception",amount:ee-Math.round(ee*.3)-Math.round(ee*.4)}]:[{label:`Étude et conseil, ${Q} m²`,amount:ee}],T=g>=2&&x("accept")<=0||S,X=x("quote")<=0;if(ne("devis",I?"Honoraires : projet complet":"Honoraires : mission de conseil",Math.min(0,x("quote")),A,d.stage==="annule"&&!S?"refuse":T?"accepte":X?"envoye":"brouillon"),X&&i(_,"Devis envoyé",x("quote")),T){i(_,"Devis accepté",x("accept"),"client");let Y=Math.round(ee*(I?n.settings.deposit/100:.5));Ne("Honoraires : acompte",x("accept"),Y,x("paid")),S||(I&&g>=4?(Ne("Honoraires : mi-parcours",x("mid"),Math.round(ee*.4),x("midPaid"),d.unpaid==="mid"),g===5&&Ne("Honoraires : solde",x("solde"),ee-Y-Math.round(ee*.4),x("soldePaid"))):!I&&g>=4&&Ne("Honoraires : solde",x("valid"),ee-Y,x("valid")+9))}}let F=oe(n.orders.filter(A=>A.projectId===_),A=>A.sale);F&&(Ne("Fournitures : acompte 50 %",x("four"),Math.round(F/2),x("fourPaid")),g===5&&Ne("Fournitures : solde à la réception",x("solde"),F-Math.round(F/2),x("soldePaid")));let w=d.rooms.reduce((A,T,X)=>{let Y=n.boards.find(J=>J.projectId===_&&J.roomId===W[X].id);return A+(Y?lt(oe(Ht(n,Y,W[X]),J=>J.sale)):T.floor*8e4)},0),M=lt(oe(d.extras||[],([,A])=>ie[A].sale));j.budget=Math.ceil((w+M)*(_==="p24"||_==="p5"?.94:1.07)/5e4)*5e4,d.stage==="livre"&&(j.closedAt=e(x("reception")));let R=(A,T,X,Y)=>{T<=0&&T>=d.s&&n.time.push({id:r("h"),projectId:_,who:A,date:e(T),hours:X,phase:Y})},K=(A,T,X,Y,J,de,Ae,we={})=>{if(T>100)return null;let Fe=l(A,T,X,Y,{projectId:_,type:J,place:de,...we});return Fe?(Fe.status==="fait"&&(Fe.report=Ae,R(A,st(t,Fe.date),Y/60+.75,J==="visite"?"Relevé":J==="presentation"?"Conception":"Chantier")),Fe):null},me=E.address.split(",")[0];if(g>=1&&d.s+b.visit<=30&&K(d.lead,x("visit"),570,90,"visite",me,j.visit),x("accept")<=0&&g>=2){let A=I?Math.max(3,Math.round(Q/4)):2;for(let T=0;T<A;T++)R("jf",x("accept")+2+T*2,I?5+T%3:2.5,"Conception");if(I)for(let T=0;T<Math.ceil(A/2);T++)R("ar",x("accept")+4+T*4,3,"Conception");if(I&&g>=4)for(let T=0;T<9;T++)R("nb",x("order")+T*8,3.5,T<2?"Commandes":"Chantier")}if(g>=3&&K(d.lead,x("board"),600,90,"presentation","Studio, 6 passage Lemoine",d.presentation||`Planche présentée et commentée. ${d.note||""}Retours notés poste par poste.`),d.stage==="validation"&&K(d.lead,2+m%5,660,60,"presentation","Studio, 6 passage Lemoine","",{prep:"Sortir les échantillons de la version A et la lampe d’essai."}),d.stage==="conception"&&!d.pause&&K(d.lead,4+m%9,600,60,"presentation","Studio, 6 passage Lemoine","",{prep:"Première planche à présenter : deux ambiances de lumière."}),g>=4&&I){let A=W.some(J=>J.kind==="cuisine"),T=[A?["ar-petit","Dépose et préparation",0,8]:["ar-duval","Protection et préparation des murs",0,5],["ar-kone","Électricité et points lumineux",6,12],...A?[["ar-leroux","Plomberie de la cuisine",10,15],["ar-ferri","Crédence et sols carrelés",30,37]]:[],["ar-duval","Enduits et peintures",14,27],["ar-marin","Pose des sols",28,36],...A||(d.extras||[]).some(([,J])=>J==="x-bibliotheque")?[["ar-sorel","Pose de la menuiserie",38,46]]:[],["ar-borde","Rideaux et mise en place du mobilier",56,60]];for(let[J,de,Ae,we]of T){let Fe=x("works")+Ae,Ka=x("works")+we;for(let Cn=0;Cn<40;Cn++){let wn=n.lots.find(To=>To.artisanId===J&&e(Fe)<=To.end&&To.start<=e(Ka));if(!wn)break;let Sn=st(e(Fe),wn.end)+1;Fe+=Sn,Ka+=Sn}d.stage==="livre"&&Ka>x("reception")||n.lots.push({id:r("l"),projectId:_,artisanId:J,label:de,start:e(Fe),end:e(Ka)})}let X=0;for(let J=x("works")+1;J<=Math.min(x("end"),40);J+=9,X++){let de=n.lots.find(we=>we.projectId===_&&we.start<=e(J)&&we.end>=e(J))||n.lots.find(we=>we.projectId===_),Ae=n.artisans.find(we=>we.id===de.artisanId);K("nb",J,510+m%3*30,60,"chantier",me,`${Ae.name} sur place : ${de.label.toLowerCase()}. ${Pr[(m*3+X)%Pr.length]}`,{prep:`Point avec ${Ae.name} : ${de.label.toLowerCase()}.`})}[...new Set(n.orders.filter(J=>J.projectId===_&&J.eta).map(J=>J.eta))].sort().filter(J=>J>=e(-60)||d.stage==="livre").slice(d.stage==="livre"?-3:-8).forEach((J,de)=>{let Ae=n.orders.filter(we=>we.projectId===_&&we.eta===J).map(we=>ie[we.itemId].name);K("nb",st(t,J),840-de%2*180,60,"livraison",me,`Réception de : ${Ae.join(" ; ")}. Colis ouverts avant signature.`,{prep:`Attendu : ${Ae.join(" ; ")}. Vérifier l’accès.`})}),d.stage==="livre"&&K("ar",x("reception"),960,90,"reception",me,d.reception||`Réception faite pièce par pièce. ${["Aucune réserve.","Une retouche de peinture, levée sous huit jours.","Un réglage de porte à reprendre, fait le jour même."][m%3]} Livret d’entretien remis.`)}let ge=(A,T,X,Y,J)=>{A<=0&&n.journal.push({id:r("j"),projectId:_,roomId:W[Y]?.id||W[0].id,date:e(A),title:T,text:X,illus:J,by:T.includes("Relevé")?d.lead:"nb"})};if(d.journal)for(let[A,T,X,Y,J]of d.journal)ge(A,T,X,Y,J);else g>=1&&(ge(x("visit"),"Relevé sur place",`${W.map(A=>`${A.name.toLowerCase()} ${A.floor} m²`).join(", ")}. ${d.notes?.[0]?.[2]||""}`,0,"plan"),g>=4&&W.forEach((A,T)=>{let X=n.boards.find(de=>de.roomId===A.id&&de.status==="validee");if(!X)return;let Y=["mur","sol","canape","table"][(m+T)%4],J=ie[X.items[Y]]||ie[X.items.sol];J&&ge(x("works")+12+T*14,`${A.name} : ${Pe(A,J.slot).toLowerCase()}`,[`${J.name} en place. La lumière de la pièce a changé dans la journée.`,`Pose terminée : ${J.name.toLowerCase()}. Les raccords sont nets.`,`${J.name} : conforme à l’échantillon gardé à l’atelier.`][(m+T)%3],T,`${J.slot}:${J.look}`)}),g===5&&ge(x("reception"),"Remise des clés",`Visite de réception et remise du livret d’entretien à ${E.name}.`,0,"plan"));let He=(A,T)=>{let X={id:r("th"),projectId:_,subject:A};n.threads.push(X);for(let[Y,J,de]of T){if(J>0)continue;let Ae=Y==="client"&&J>=-1;n.messages.push({id:r("m"),projectId:_,threadId:X.id,from:Y,text:de,at:a(e(J),9+o%9,o*11%60),readStudio:!Ae,readClient:!(Y==="studio"&&J>=-4)})}};if(d.threads)for(let[A,T]of d.threads)He(A,T);else if(d.msg){let A=d.stage==="livre"?x("reception")+8+m%20:d.stage==="annule"?x("quote")+9:-3-m%6;He(d.stage==="livre"?"Après la livraison":d.litige?"La table en marbre":d.stage==="annule"?"Suite à donner":"Votre projet",[[d.stage==="validation"||d.stage==="conception"?"studio":"client",A,d.msg],[d.stage==="validation"||d.stage==="conception"?"client":"studio",Math.min(0,A+1),d.reply]])}}),p.filter(d=>d.s>-130&&d.stage!=="annule").forEach(d=>{let m=n.projects.find(x=>x.id===d.id),b=n.clients.find(x=>x.id===m.clientId);n.requests.push({id:r("q"),createdAt:a(e(d.s),18),name:b.name,email:b.email,phone:b.phone,city:b.address.split(", ").pop(),room:m.rooms.map(x=>x.name).join(" et "),kind:m.rooms[0].kind,surface:oe(m.rooms,x=>x.floor),budget:m.budget,message:m.note,look:{...xt,...d.rooms[0].look},hour:18.4,date:e(v(d)),start:570,status:"acceptee",projectId:m.id,reason:""})});function v(d){return d.s+6}let f=_r.map(([d,m,b,x,g,I,S,k,z,G,Z,fe],E)=>{let _={id:`q${E+1}`,createdAt:a(e(d),18),name:m,email:`${m.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]+/g,".")}@courrier.example`,phone:`01 99 00 ${66+E} ${14+E}`,city:b,room:x,kind:g,surface:I,budget:S*100,message:z,look:{...xt,...fe},hour:k,date:null,start:null,status:G,projectId:null,reason:Z};if(G==="nouvelle"){let W=l("ar",5+E*2,660,60,{type:"decouverte",requestId:_.id,title:m});Object.assign(W,{status:"a_confirmer"}),Object.assign(_,{date:W.date,start:W.start})}return _});n.requests=[...f,...n.requests.sort((d,m)=>m.createdAt.localeCompare(d.createdAt))],l("ar",0,600,90,{type:"presentation",projectId:"p1",prep:"Versions A et B sur table, grand échantillon encre à 18 h."}),l("nb",0,840,60,{type:"chantier",projectId:"p2",place:"4 villa Sisley",prep:"Zellige : vérifier le calepinage avec Lina Ferri."}),l("jf",0,660,120,{type:"autre",projectId:"p6",title:"Dessin des rangements sous pente"});for(let d=-12;d<12;d++)l("ar",d*7+2,930,90,{type:"autre",title:["Choix des tissus à l’atelier Borde","Visite de la carrière Saint-Aubin","Point d’équipe et revue des budgets","Atelier Vial : contrôle des assemblages","Galerie Fonteneau : accrochages"][(d+15)%5],place:["Atelier Borde","Saint-Aubin","Studio","Atelier Vial","Galerie Fonteneau"][(d+15)%5]}),l("jf",d*7+1,570,180,{type:"autre",title:["Mise au net des plans","Calcul des métrés","Préparation des planches","Recherche de références"][(d+16)%4]});let u={ar:["Esquisses et parti pris","Relecture des chiffrages","Rendez-vous comptable","Échantillons à recevoir","Courriers et devis"],jf:["Modélisation des pièces","Planches à composer","Plans d’exécution","Commandes à préparer","Carnet de détails"],nb:["Planning des artisans","Appels fournisseurs","Vérification des bons de livraison","Comptes rendus à envoyer","Devis artisans"]};for(let d=-6;d<8;d++)Object.entries(u).forEach(([m,b],x)=>[0,2,3].forEach((g,I)=>{let S=st(t,he(Tt(t),d*7+g+(x===1?1:0)));l(m,S,[570,840,660][(x+I)%3],[120,90,150][(x+I+d+9)%3],{type:"autre",title:b[(d+I+25)%5]})}));let $={};for(let d of[...n.docs].sort((m,b)=>m.date.localeCompare(b.date))){let m=d.kind==="devis"?"D":"F",b=d.date.slice(0,4);$[m+b]=($[m+b]||0)+1,d.number=`${m}-${b}-${String($[m+b]).padStart(3,"0")}`}let y={};for(let d of n.orders.filter(m=>m.orderedAt).sort((m,b)=>m.orderedAt.localeCompare(b.orderedAt))){let m=d.orderedAt+ie[d.itemId].supplier;y[m]||=`BC-${String(Object.keys(y).length+1).padStart(3,"0")}`,d.po=y[m]}let C=(d,m,b,x,g=!1)=>n.tasks.push({id:r("k"),projectId:d,title:m,who:b,due:e(x),done:g});return C("p1","Peindre le grand échantillon encre","jf",0),C("p1","Vérifier la profondeur d’assise du canapé","jf",3),C("p2","Relancer l’atelier Borde sur le fauteuil","nb",0),C("p2","Envoyer les photos du zellige à Hélène","nb",1),C("p2","Relancer la facture de mi-parcours","ar",-1),C("p23","Obtenir la date de remplacement du plateau","nb",-2),C("p3","Version imprimable pour les trois associés","jf",4),C("p5","Chiffrer l’avant-projet","ar",2),C(null,"Réclamer l’attestation décennale de Lina Ferri","nb",-3),C(null,"Mettre à jour les tarifs Delorme","ar",9),C("p6","Demander le devis d’isolation","nb",6),C("p24","Avenant crédence à faire signer","jf",2),C("p4","Planifier la reprise de la vitrification","nb",12),C("p25","Relancer Margot Delaunay","ar",5),C("p21","Réglage de la coulisse de tiroir","nb",-20,!0),C("p18","Classer les certificats M1","jf",-40,!0),n.events.sort((d,m)=>d.at.localeCompare(m.at)),n}var zs,Ds,Ns,Rr,Pr,Os,qr=te(()=>{Mt();Me();Ye();mt();je();kt();zs={visit:6,quote:10,accept:16,paid:22,board:38,valid:47,four:48,fourPaid:52,order:52,works:70,mid:92,midPaid:104,end:132,reception:136,solde:138,soldePaid:150},Ds={p1:{board:43},p2:{order:50,works:53,board:40,valid:47,mid:68,midPaid:80},p4:{reception:147,solde:148,soldePaid:160,end:140},p3:{accept:26,paid:32},p29:{}},Ns={demande:0,visite:1,conception:2,validation:3,chantier:4,livre:5,annule:1},Rr=["virement","carte","virement","virement"],Pr=["Accès et protections vérifiés, parties communes propres.","Un point d’électricité à déplacer de quelques centimètres : vu avec l’artisan.","Avancement conforme au planning.","Deux jours d’avance sur le lot en cours.","Prévoir un second passage pour les retouches.","Teinte comparée à l’échantillon validé : conforme.","Cotes reprises avant la pose : rien à corriger.","Gravats évacués, benne enlevée.","Le client est passé en fin de visite, satisfait.","Une plinthe à reprendre côté fenêtre.","Séchage à respecter avant la suite : quatre jours.","Photos prises pour le carnet."],Os=["Réserve écrite sur le bon de livraison.","Photos et constat envoyés au fournisseur.","Remplacement accepté par le fournisseur.","Pièce conforme livrée, ancienne reprise."]});function zr(){try{let t=JSON.parse(window.localStorage.getItem(nn));if(t&&t.version===Bs)return t}catch{}return an()}function Hs(){try{window.localStorage.setItem(nn,JSON.stringify(Kt))}catch{}}function on(){Hs(),bo.forEach(t=>t())}function H(t){let e=JSON.stringify(Kt),a=t(Kt);return on(),{result:a,undo:()=>{Kt=JSON.parse(e),on()}}}function Dr(){Kt=an(),on()}function $e(){let[,t]=L(0);return pe(()=>{let e=()=>t(a=>a+1);return bo.add(e),e(),()=>bo.delete(e)},[]),Kt}var nn,Bs,Kt,bo,Ra,Re=te(()=>{ve();qr();nn="venio-demo-11-architecte-interieur",Bs=2,Kt=zr(),bo=new Set;Ra=()=>Kt;window.addEventListener("storage",t=>{t.key===nn&&(Kt=zr(),bo.forEach(e=>e()))})});function Nr(){let[t,e]=L([]),a=o=>e(r=>r.filter(n=>n.id!==o));return pe(()=>(rn=o=>{e(r=>[...r.slice(-1),o]),setTimeout(()=>a(o.id),o.undo?7e3:3800)},()=>{rn=()=>{}}),[]),s`<div class="toasts" role="status" aria-live="polite">
    ${t.map(o=>s`<div class="toast" key=${o.id}><span>${o.text}</span>
      ${o.undo?s`<button onClick=${()=>{o.undo(),a(o.id),N("Action annulée")}}>Annuler</button>`:null}</div>`)}
  </div>`}function Te({title:t,onClose:e,children:a,wide:o}){let r=Le(null),n=Le(e);return n.current=e,pe(()=>{let i=document.activeElement,l=r.current,c=()=>[...l.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(p=>!p.disabled);(l.querySelector("[autofocus], input, select, textarea")||c()[0])?.focus();let h=p=>{if(p.key==="Escape"&&n.current(),p.key!=="Tab")return;let v=c();if(!v.length)return;let f=v[0],u=v[v.length-1];p.shiftKey&&document.activeElement===f?(p.preventDefault(),u.focus()):!p.shiftKey&&document.activeElement===u&&(p.preventDefault(),f.focus())};return document.addEventListener("keydown",h),document.body.classList.add("locked"),()=>{document.removeEventListener("keydown",h),document.body.classList.remove("locked"),i?.focus?.()}},[]),s`<div class="veil" onMouseDown=${i=>i.target===i.currentTarget&&e()}>
    <div class=${"modal"+(o?" modal-wide":"")} role="dialog" aria-modal="true" aria-label=${t} ref=${r}>
      <header><h2>${t}</h2><button class="icon-btn" aria-label="Fermer" onClick=${e}><${re} name="close" /></button></header>
      <div class="modal-body">${a}</div>
    </div>
  </div>`}function Br(){let[t,e]=L(null);if(pe(()=>{Or=o=>new Promise(r=>e({...o,ok:r}))},[]),!t)return null;let a=o=>{t.ok(o),e(null)};return s`<${Te} title=${t.title} onClose=${()=>a(!1)}>
    <p class="confirm-text">${t.text}</p>
    <div class="modal-actions">
      <button class="btn ghost" onClick=${()=>a(!1)}>Garder</button>
      <button class="btn danger" onClick=${()=>a(!0)}>${t.action||"Supprimer"}</button>
    </div>
  <//>`}function le({value:t,children:e,...a}){let o=Le(null);return or(()=>{o.current&&o.current.value!==String(t??"")&&(o.current.value=String(t??""))}),s`<select ref=${o} ...${a}>${e}</select>`}function U({label:t,error:e,hint:a,children:o,wide:r}){return s`<label class=${"field"+(r?" wide":"")+(e?" bad":"")}>
    <span class="field-label">${t}</span>${o}
    ${e?s`<span class="field-error" role="alert">${e}</span>`:a?s`<span class="field-hint">${a}</span>`:null}
  </label>`}function We(t,e={}){let[a,o]=L(t),[r,n]=L({});return{v:a,setV:o,errors:r,bind:(c,h)=>({name:c,value:a[c]??"",onInput:p=>{let v=p.target.value;o(f=>({...f,[c]:v})),r[c]&&n(f=>({...f,[c]:""}))}}),check:()=>{let c={};for(let[h,p]of Object.entries(e)){let v=p(a[h],a);v&&(c[h]=v)}return n(c),Object.keys(c).length&&setTimeout(()=>document.querySelector(".field.bad input, .field.bad select, .field.bad textarea")?.focus(),0),!Object.keys(c).length}}}var ae,rn,N,Or,dt,qe,va,ha,Fs,re,ke,Vs,Us,be,Ie=te(()=>{ve();ae=t=>{window.location.hash=t},rn=()=>{},N=(t,e)=>rn({id:Date.now()+Math.random(),text:t,undo:e});Or=()=>Promise.resolve(!1),dt=t=>Or(t);qe=t=>e=>String(e??"").trim()?"":`Indiquez ${t}.`,va=t=>/^\S+@\S+\.\S+$/.test(String(t||"").trim())?"":"Adresse électronique incomplète.",ha=t=>String(t||"").replace(/\D/g,"").length>=10?"":"Numéro à dix chiffres.",Fs={close:"M6 6l12 12M18 6 6 18",plus:"M12 5v14M5 12h14",search:"M10.5 17a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13Zm5-1.5L20 20",trash:"M5 7h14M9 7V4h6v3m-8 0 1 13h8l1-13",check:"m5 12 5 5L20 7",left:"m14 5-7 7 7 7",right:"m10 5 7 7-7 7",home:"m4 11 8-7 8 7v9h-5v-6H9v6H4Z",folder:"M3 7h6l2 2h10v10H3Z",board:"M4 4h7v10H4Zm9 0h7v6h-7Zm0 8h7v8h-7ZM4 16h7v4H4Z",truck:"M3 6h11v10H3Zm11 4h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",calendar:"M4 6h16v14H4Zm0 5h16M8 3v5m8-5v5",money:"M4 6h16v12H4Zm8 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM7 9v.01M17 15v.01",tag:"M4 4h8l8 8-8 8-8-8Zm4 4v.01",chat:"M4 5h16v11H10l-5 4v-4H4Z",more:"M5 12h.01M12 12h.01M19 12h.01",eye:"M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",send:"m4 12 16-8-6 16-3-6Z",copy:"M8 8h12v12H8ZM4 16V4h12"},re=({name:t})=>s`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d=${Fs[t]} /></svg>`,ke=({title:t,children:e})=>s`<div class="empty"><strong>${t}</strong>${e?s`<p>${e}</p>`:null}</div>`,Vs={nouvelle:"warm",brouillon:"mute",envoyee:"info",envoye:"info",validee:"good",accepte:"good",payee:"good",refuse:"bad",ecartee:"mute",a_commander:"warm",commandee:"info",expediee:"info",livree:"good",retard:"bad",a_confirmer:"warm",confirme:"good",demande:"warm",visite:"info",conception:"info",validation:"warm",chantier:"info",livre:"good"},Us={nouvelle:"Nouvelle",brouillon:"Brouillon",envoyee:"Envoyée",envoye:"Envoyé",validee:"Validée",accepte:"Accepté",payee:"Payée",refuse:"Refusé",ecartee:"Écartée",a_commander:"À commander",commandee:"Commandée",expediee:"Expédiée",livree:"Livrée",retard:"En retard",a_confirmer:"À confirmer",confirme:"Confirmé",demande:"Demande",visite:"Visite",conception:"Conception",validation:"Validation",chantier:"Chantier",livre:"Livré"},be=({value:t,label:e})=>s`<span class=${"status "+(Vs[t]||"mute")}>${e||Us[t]||t}</span>`});function Hr({hour:t,onHour:e,onRelease:a,playing:o,onPlay:r,lamps:n,onLamps:i}){return s`<div class="ruler">
    <div class="ruler-head">
      <output class="ruler-time">${Dt(t)}</output>
      <span class="ruler-moment">${gr(t)}</span>
      <button class="chip" aria-pressed=${o} onClick=${r}>${o?"Pause":"La journée"}</button>
      <button class="chip" aria-pressed=${n===!0} onClick=${i}>Lampes ${n==="auto"?"auto":n?"allumées":"éteintes"}</button>
    </div>
    <input class="ruler-range" type="range" min=${Bo} max=${Ho} step="0.1" value=${t}
      aria-label="Heure de la journée" aria-valuetext=${Dt(t)}
      onInput=${l=>e(Number(l.target.value))} onChange=${a} />
    <div class="ruler-marks" aria-hidden="true"><span>7 h</span><span>11 h</span><span>15 h</span><span>19 h</span><span>23 h</span></div>
  </div>`}function Fr({look:t,slot:e,onSlot:a,onPick:o}){let r=ot[e][t[e]];return s`<div class="materials">
    <div class="material-tabs" role="tablist" aria-label="Élément à changer">
      ${Gs.map(n=>s`<button role="tab" aria-selected=${n===e} onClick=${()=>a(n)}>${nt[n]}</button>`)}
    </div>
    <div class="material-row" role="group" aria-label=${nt[e]}>
      ${Object.entries(ot[e]).map(([n,i])=>s`<button class="material" key=${e+n} aria-pressed=${t[e]===n} aria-label=${i.name} title=${i.name} onClick=${()=>o(e,n)}>
        <${Ea} slot=${e} look=${n} size=${46} icon=${!1} />
        ${t[e]===n?s`<i><${re} name="check" /></i>`:null}
      </button>`)}
    </div>
    <p class="material-name">${r?r.name:"Sans"}</p>
  </div>`}var Gs,Vr=te(()=>{ve();kt();Xt();wt();Ie();Gs=["sol","mur","canape","fauteuil","table","tapis","coussin","rideau","tableau"]});function Ur(t,e,a,o){let r=Sa(t,e),n=[0,1,2].map(f=>r.fwd[f]+r.right[f]*a*e*r.tan+r.up[f]*(o+r.shift)*r.tan),i=1/0,l=null;for(let[f,u,$]of Ws){let y=-1/0,C=1/0;for(let d=0;d<3;d++){let m=(u[d]-r.pos[d])/n[d],b=($[d]-r.pos[d])/n[d];y=Math.max(y,Math.min(m,b)),C=Math.min(C,Math.max(m,b))}y<=C&&y>0&&y<i&&(i=y,l=f)}if(l)return l;let c=n[1]<0?-r.pos[1]/n[1]:1/0,h=n[2]<0?(-2.6-r.pos[2])/n[2]:1/0,p=n[0]<0?(-2.9-r.pos[0])/n[0]:1/0,v=Math.min(c,h,p);if(v===c)return"sol";if(v===p){let f=r.pos[2]+n[2]*v,u=r.pos[1]+n[1]*v;if(f>-1.9&&f<1.75&&u>.1&&u<2.76)return"fenetre"}return"mur"}var Ws,Gr=te(()=>{Xt();Ws=[["coussin",[-1.78,.46,-2.14],[-1.28,.87,-1.9]],["coussin",[.14,.46,-2.14],[.62,.86,-1.9]],["lampes",[2.24,1.28,-2.23],[2.66,1.72,-1.8]],["lampes",[-2.56,.5,-2.32],[-2.16,.95,-1.92]],["canape",[-1.98,.05,-2.5],[.84,.9,-1.45]],["fauteuil",[1.04,0,-1.19],[2.08,.8,-.15]],["table",[-.89,0,-1.14],[.19,.62,-.06]],["tableau",[-1.42,1.22,-2.62],[.18,2.38,-2.52]],["rideau",[-2.9,0,-2.6],[-2.68,2.9,-1.72]],["tapis",[-2.07,-.02,-2.1],[1.37,.03,.4]]]});function Js(){let t=window.matchMedia("(max-width: 900px)"),[e,a]=L(t.matches);return pe(()=>{let o=()=>a(t.matches);return t.addEventListener("change",o),()=>t.removeEventListener("change",o)},[]),e}function Jr({onBook:t}){let[e,a]=L(Rt.hour),[o,r]=L({...Rt.look}),[n,i]=L("sol"),[l,c]=L("auto"),[h,p]=L(!1),[v,f]=L(0),[u,$]=L(!1),y=Le(null),C=Le(null),d=Le(null),m=Le(!1),b=Js(),x=Le({hour:e,look:o,lamps:l,chapter:0,manual:!1,settle:0});pe(()=>{let _=Pa[0].view;return d.current=po(y.current,{look:x.current.look,hour:x.current.hour,lamps:"auto",view:_}),d.current.onFrame(W=>{m.current=!0,W>=32&&$(!0)}),()=>d.current.destroy()},[]);let g=(_,W)=>{m.current&&$(!0),Object.assign(x.current,_),d.current?.set(_,W)},I=_=>{g(_,{smoothing:.22}),clearTimeout(x.current.settle),x.current.settle=setTimeout(()=>d.current?.settle(),260)},S=_=>{Rt.hour=_,a(_),I({hour:_})},k=(_,W)=>{let j={...x.current.look,[_]:W};Rt.look=j,r(j),g({look:j},{fade:!0,smoothing:0})};pe(()=>{let _=0,W=()=>{_=0;let B=C.current.querySelectorAll("[data-chapter]"),Q=window.innerHeight*.55,ee=0;B.forEach((me,ge)=>{me.getBoundingClientRect().top<=Q&&(ee=ge)});let ne=B[ee].getBoundingClientRect(),Ne=Math.min(1,Math.max(0,(Q-ne.top)/ne.height)),F=Pa[ee],w=Pa[ee+1]||F,M=Math.max(0,(Ne-.6)/.4),R=F.hour+(w.hour-F.hour)*M*M*(3-2*M),K=x.current;ee!==K.chapter&&(K.chapter=ee,K.manual=!1,f(ee),p(!1),g({view:F.view},{fade:!0})),!K.manual&&!pa()&&Math.abs(R-K.hour)>.04&&window.scrollY>4&&S(Math.round(R*10)/10)},j=()=>{_||(_=requestAnimationFrame(W))};return window.addEventListener("scroll",j,{passive:!0}),()=>{window.removeEventListener("scroll",j),cancelAnimationFrame(_)}},[]),pe(()=>{if(!h)return;let _=0,W=performance.now(),j=x.current.hour>=22.5?7:x.current.hour,B=Q=>{if(j+=Math.min(.1,(Q-W)/1e3)*1.3,W=Q,j>=23){p(!1),S(23);return}x.current.manual=!0,S(j),_=requestAnimationFrame(B)};return _=requestAnimationFrame(B),()=>cancelAnimationFrame(_)},[h]);let z=_=>{i(_);let W=C.current.querySelector(".material-row");W?.classList.remove("flash"),W?.offsetWidth,W?.classList.add("flash")},G=_=>{let W=y.current.getBoundingClientRect(),j=(_.clientX-W.left)/W.width*2-1,B=1-(_.clientY-W.top)/W.height*2,Q=Ur(Pa[x.current.chapter].view,W.width/W.height,j,B);if(Q==="lampes")return Z();if(Q==="fenetre")return x.current.manual=!0,S(x.current.hour>=21?8.5:Math.min(22.5,x.current.hour+1.5));z(Q)},Z=()=>{let W={auto:!0,true:!1,false:"auto"}[x.current.lamps];c(W),g({lamps:W})},fe=sn(o),E=s`<div class="dock">
        <${Hr} hour=${e} lamps=${l} playing=${h}
          onHour=${_=>{x.current.manual=!0,p(!1),S(_)}}
          onRelease=${()=>d.current?.settle()}
          onPlay=${()=>p(_=>!_)} onLamps=${Z} />
        <${Fr} look=${o} slot=${n} onSlot=${i} onPick=${k} />
        <p class="dock-total"><span>Cette composition, pour un séjour de ${Wr.floor} m²</span><strong>${q(fe.ttc)} <small>TTC</small></strong></p>
      </div>`;return s`<div class="journey" ref=${C}>
    <div class="stage">
      <picture class=${"poster"+(u?" gone":"")}>
        <source media="(max-width: 900px)" srcset="img/salon-portrait.jpg" />
        <img src="img/salon-soir.jpg" alt="Un salon au soleil du soir : canapé en lin, fauteuil en cuir, table en travertin, niche éclairée" />
      </picture>
      <canvas ref=${y} class=${"live"+(u?" on":"")} onClick=${G} aria-label="La pièce en trois dimensions. Cliquez un élément pour changer sa matière." role="img"></canvas>
      <div class="stage-shade" aria-hidden="true"></div>
      ${b?null:E}
    </div>

    <div class="chapters">
      <section class="chapter chapter-hero" data-chapter="accueil">
        <div class="hero-text">
          <h1>La lumière <br />d’abord.</h1>
          <p>Architecture intérieure à Paris. Faites tourner la journée, touchez un mur ou le canapé : la pièce répond.</p>
          <button class="btn light" onClick=${t}>Prendre rendez-vous</button>
        </div>
        ${b?E:null}
      </section>
      ${Pa.slice(1,-1).map(_=>s`<section class="chapter" data-chapter=${_.id} key=${_.id}>
        <div class="chapter-text"><p class="chapter-hour">${_.at}</p><h2>${_.title}</h2><p>${_.text}</p></div>
      </section>`)}
      <section class="chapter chapter-matter" data-chapter="matieres">
        <div class="chapter-text">
          <h2>Ce qu’on pose chez vous.</h2>
          <ul class="matter-list">
            ${fe.lines.filter(_=>["sol","mur","canape","fauteuil","table","tapis","tableau"].includes(_.slot)).map(_=>s`<li key=${_.slot}>
              <button aria-pressed=${n===_.slot} onClick=${()=>z(_.slot)}>
                <span><b>${nt[_.slot]}</b>${_.item.name}</span>
                <em>${q(_.item.sale)}<small> HT${_.item.unit==="m²"?" le m²":""}</small></em>
              </button>
            </li>`)}
          </ul>
          <p class="fine">Prix fourni posé, hors honoraires. Délai le plus long de cette composition : ${fe.lead} jours.</p>
        </div>
      </section>
    </div>
  </div>`}var Rt,Wr,sn,Pa,ln=te(()=>{ve();wt();kt();Re();Me();je();Vr();Gr();Rt={look:{...xt},hour:18.4},Wr={id:"ref",name:"Séjour",floor:27,wall:36,window:3.4},sn=t=>Oe(Ra(),{items:_t(t),qty:{}},Wr),Pa=[{id:"accueil",view:"salon",hour:18.4},{id:"matin",view:"salon",hour:8.8,at:"8 h 45",title:"Le matin, la lumière rase le sol.",text:"Avant de choisir une teinte, nous relevons l’orientation de chaque fenêtre et l’heure à laquelle vous êtes chez vous."},{id:"midi",view:"canape",hour:13,at:"13 h",title:"À midi, les matières disent la vérité.",text:"Les échantillons se jugent chez vous, en plein jour puis le soir. Un cuir, un velours ou une laine n’y ont pas la même couleur."},{id:"soir",view:"niche",hour:19.5,at:"19 h 30",title:"Le soir, les ombres s’allongent.",text:"Une niche, une étagère, une lampe basse : ce sont les détails qui tiennent la pièce quand le soleil tombe."},{id:"nuit",view:"salon",hour:22.2,at:"22 h",title:"La nuit, trois lampes suffisent.",text:"Un globe, une lampe à poser, une lumière dans la niche. Nous dessinons l’éclairage en même temps que le mobilier."},{id:"matieres",view:"large",hour:16.6}]});function Kr({onTry:t}){let[e,a]=L(null);return s`<section class="works" id="realisations">
    <h2>Trois pièces, trois heures du jour.</h2>
    <div class="works-grid">
      ${Ks.map(o=>s`<figure class=${"work work-"+o.id} key=${o.id}>
        <button onClick=${()=>a(o)} aria-label=${"Voir "+o.name}><img src=${o.img} alt=${`${o.name} : ${o.text}`} loading="lazy" /></button>
        <figcaption><h3>${o.name}</h3><p>${o.place}. ${o.text}</p></figcaption>
      </figure>`)}
    </div>
    ${e?s`<${Te} title=${e.name} onClose=${()=>a(null)} wide>
      <img class="work-full" src=${e.img} alt="" />
      <p>${e.place}. ${e.text}</p>
      <ul class="work-list">
        ${["sol","mur","canape","fauteuil","table","tapis"].filter(o=>e.look[o]).map(o=>s`<li key=${o}><${Ea} slot=${o} look=${e.look[o]} size=${36} icon=${!1} /><span><b>${nt[o]}</b>${ot[o][e.look[o]].name}</span></li>`)}
      </ul>
      <div class="modal-actions"><button class="btn" onClick=${()=>{a(null),t(e)}}>Essayer ces matières dans la pièce</button></div>
    <//>`:null}
  </section>`}function Zr({onBook:t}){let[e,a]=L("complet"),o=$e().settings.public,[r,n]=L(40),[i,l]=L(2e4),c=o.design*r,h=Math.round(i*o.follow),p=e==="piece"?o.piece:c+h;return s`<section class="fees" id="honoraires">
    <div class="fees-intro">
      <h2>Des honoraires annoncés avant de commencer.</h2>
      <p>Aucune commission cachée sur les fournitures : le prix fournisseur, la marge du studio et la pose sont portés au devis.</p>
    </div>
    <div class="fees-calc">
      <div class="seg" role="radiogroup" aria-label="Formule">
        <button role="radio" aria-checked=${e==="piece"} onClick=${()=>a("piece")}>Conseil d’une pièce</button>
        <button role="radio" aria-checked=${e==="complet"} onClick=${()=>a("complet")}>Projet complet</button>
      </div>
      ${e==="complet"?s`
        <label class="fees-range"><span>Surface à traiter <b>${r} m²</b></span>
          <input type="range" min="10" max="150" step="5" value=${r} onInput=${v=>n(Number(v.target.value))} /></label>
        <label class="fees-range"><span>Fournitures envisagées <b>${q(i*100)} HT</b></span>
          <input type="range" min="5000" max="80000" step="1000" value=${i} onInput=${v=>l(Number(v.target.value))} /></label>
        <dl class="fees-lines">
          <div><dt>Conception, ${q(o.design)} HT le m²</dt><dd>${q(c)}</dd></div>
          <div><dt>Suivi des commandes et du chantier, ${o.follow} % des fournitures</dt><dd>${q(h)}</dd></div>
        </dl>`:s`<p class="fees-what">Une visite de deux heures, une planche de matières chiffrée et un plan d’implantation, remis sous quinze jours.</p>`}
      <p class="fees-total"><span>Honoraires estimés</span><strong>${q(lt(p))} <small>TTC</small></strong><em>${q(p)} HT, TVA 20 %</em></p>
      <button class="btn" onClick=${()=>t({surface:e==="complet"?r:20,budget:e==="complet"?i*100:0})}>Demander ce projet</button>
    </div>
  </section>`}var Ks,Qr=te(()=>{ve();kt();Ie();wt();je();Re();Me();Ks=[{id:"jemmapes",img:"img/realisation-jemmapes.jpg",name:"Loft de Jemmapes",place:"Paris 10e, 24 m²",hour:9.2,text:"Un atelier reconverti : béton au sol, olive au mur, noyer et laine nouée pour le réchauffer.",look:{...xt,sol:"beton",mur:"olive",canape:"linEcru",fauteuil:"cuir",table:"noyer",tapis:"berbere",tableau:"nocturne",rideau:null}},{id:"sevres",img:"img/realisation-sevres.jpg",name:"Maison de Sèvres",place:"Sèvres, 34 m²",hour:10.5,text:"Travertin et chaux craie pour un salon très clair ; bouclette et velours sapin, déhoussables.",look:{...xt,sol:"travertin",mur:"craie",canape:"bouclette",coussin:"foret",fauteuil:"velours",table:"noyer",tapis:"jute",tableau:"nocturne"}},{id:"bastille",img:"img/realisation-bastille.jpg",name:"Appartement rue Amelot",place:"Paris 11e, 29 m²",hour:21.4,text:"Une pièce du soir : murs bleu encre, marbre vert, velours rouille et lampes basses.",look:{...xt,sol:"chene",mur:"encre",canape:"veloursRouille",coussin:"linNuit",fauteuil:"boucle",table:"marbre",tapis:"berbere",tableau:"lignes",rideau:"linFumee"}}]});function Xr({preset:t}){let e=$e(),[a,o]=L(null),[r,n]=L(null),[i,l]=L(""),[c,h]=L(0),p=()=>({look:{...Rt.look},hour:Rt.hour}),[v,f]=L(p),u=Le(null);pe(()=>{let b=new IntersectionObserver(([x])=>{x.isIntersecting&&f(p())},{rootMargin:"200px"});return u.current&&b.observe(u.current),()=>b.disconnect()},[!!a]);let $=We({name:"",email:"",phone:"",city:"",room:"Salon",surface:String(t?.surface||27),budget:String(t?.budget?Math.round(t.budget/100):15e3),message:""},{name:qe("votre nom"),email:va,phone:ha,city:qe("la ville ou l’arrondissement"),surface:b=>Number(b)>=6&&Number(b)<=600?"":"Entre 6 et 600 m².",budget:b=>Number(b)>=1e3?"":"Au moins 1 000 €."}),y=fo(e,15),C=y.slice(c,c+5),d=b=>{b.preventDefault();let x=$.check();if(r||l("Choisissez un créneau."),!x||!r)return;if(na(e,r.date,r.time,60)){n(null),l("Ce créneau vient d’être pris. Choisissez-en un autre.");return}let g=$.v,I=p();f(I);let{result:S}=H(k=>{let z=ye(k,"q");return k.requests.unshift({id:z,createdAt:new Date().toISOString(),name:g.name.trim(),email:g.email.trim(),phone:g.phone.trim(),city:g.city.trim(),room:g.room,surface:Number(g.surface),budget:Math.round(Number(g.budget)*100),message:g.message.trim(),look:I.look,hour:I.hour,date:r.date,start:r.time,status:"nouvelle",projectId:null}),k.appointments.push({id:ye(k,"a"),projectId:null,requestId:z,type:"decouverte",title:g.name.trim(),date:r.date,start:r.time,duration:60,place:"Studio, 6 passage Lemoine",status:"a_confirmer",who:"ar"}),k.viewer=z,ze(k,null,`Nouvelle demande de ${g.name.trim()}`,"client"),z});o({id:S,date:r.date,time:r.time,name:g.name.trim()}),N("Demande envoyée au studio")};if(a)return s`<section class="booking booking-done" id="rendez-vous">
      <div>
        <h2>C’est noté, ${a.name.split(" ")[0]}.</h2>
        <p class="booking-when">${Ee(a.date)} à ${xe(a.time)}</p>
        <p>Le studio confirme sous un jour ouvré. Votre composition est jointe : elle servira de point de départ à la première planche.</p>
        <div class="row">
          <button class="btn light" onClick=${()=>ae("#/gestion")}>Voir la demande côté studio</button>
          <button class="btn ghost-light" onClick=${()=>ae("#/client")}>Voir mon espace client</button>
        </div>
      </div>
      <figure><${Ue} look=${v.look} hour=${v.hour} w=${880} h=${620} alt="Votre composition" /></figure>
    </section>`;let m=sn(v.look);return s`<section class="booking" id="rendez-vous" ref=${u}>
    <div class="booking-head">
      <h2>Parlons de votre pièce.</h2>
      <p>Une première rencontre d’une heure au studio, sans engagement.</p>
    </div>
    <form class="booking-form" onSubmit=${d} novalidate>
      <div class="fields">
        <${U} label="Nom et prénom" error=${$.errors.name}><input type="text" autocomplete="name" ...${$.bind("name")} /><//>
        <${U} label="Adresse électronique" error=${$.errors.email}><input type="email" autocomplete="email" ...${$.bind("email")} /><//>
        <${U} label="Téléphone" error=${$.errors.phone}><input type="tel" autocomplete="tel" ...${$.bind("phone")} /><//>
        <${U} label="Ville ou arrondissement" error=${$.errors.city}><input type="text" ...${$.bind("city")} /><//>
        <${U} label="Pièce concernée"><${le} ...${$.bind("room")}>
          ${["Salon","Salon et entrée","Salle à manger","Chambre","Bureau","Appartement entier"].map(b=>s`<option value=${b} key=${b}>${b}</option>`)}
        <//><//>
        <${U} label="Surface (m²)" error=${$.errors.surface}><input type="number" min="6" max="600" inputmode="numeric" ...${$.bind("surface")} /><//>
        <${U} label="Budget fournitures (€ TTC)" error=${$.errors.budget} wide><input type="number" min="1000" step="500" inputmode="numeric" ...${$.bind("budget")} /><//>
        <${U} label="Ce que vous aimeriez changer" wide><textarea rows="3" ...${$.bind("message")}></textarea><//>
      </div>

      <fieldset class="slots">
        <legend>Votre créneau</legend>
        <div class="slot-days">
          <button type="button" class="slot-nav" aria-label="Jours précédents" disabled=${c===0} onClick=${()=>h(Math.max(0,c-5))}>‹</button>
          ${C.map(b=>s`<div class="slot-day" key=${b.date}><b>${D(b.date)}</b>
            ${b.times.map(x=>s`<button type="button" key=${x} aria-pressed=${r?.date===b.date&&r?.time===x} onClick=${()=>{n({date:b.date,time:x}),l("")}}>${xe(x)}</button>`)}
          </div>`)}
          <button type="button" class="slot-nav" aria-label="Jours suivants" disabled=${c+5>=y.length} onClick=${()=>h(c+5)}>›</button>
        </div>
        ${i?s`<p class="field-error" role="alert">${i}</p>`:null}
      </fieldset>

      <aside class="joined">
        <${Ue} look=${v.look} hour=${v.hour} w=${720} h=${520} alt="La composition jointe à votre demande" />
        <h3>Votre composition, jointe</h3>
        <p>${["sol","mur","canape","fauteuil"].filter(b=>v.look[b]).map(b=>`${nt[b]} : ${ot[b][v.look[b]].name.toLowerCase()}`).join(" · ")}. Éclairée à ${Dt(v.hour)}.</p>
        <button type="button" class="chip dark" onClick=${()=>window.scrollTo({top:0,behavior:"smooth"})}>Revenir à la pièce pour la changer</button>
      </aside>

      <div class="booking-send">
        <button class="btn" type="submit">Envoyer la demande</button>
        <p class="fine">Démonstration : rien n’est envoyé hors de votre navigateur.</p>
      </div>
    </form>
  </section>`}var Yr=te(()=>{ve();Ie();wt();Re();Me();je();Xt();kt();ln()});async function ra(){await dt({title:"Réinitialiser la démonstration ?",text:"Toutes vos demandes, planches et paiements simulés seront effacés et les données d’exemple reviendront.",action:"Réinitialiser"})&&(Dr(),N("Démonstration réinitialisée"))}function ei(){let[t,e]=L({n:0}),[a,o]=L(0);pe(()=>{window.scrollTo(0,0)},[]);let r=i=>{i&&i.surface&&e(l=>({...i,n:l.n+1})),setTimeout(()=>go("rendez-vous"),30)};return s`<div class="site">
    <header class="site-nav">
      <button class="wordmark" onClick=${()=>window.scrollTo({top:0,behavior:"smooth"})}>Studio Vesperal</button>
      <nav aria-label="Sections">
        <button onClick=${()=>go("realisations")}>Réalisations</button>
        <button onClick=${()=>go("honoraires")}>Honoraires</button>
        <button onClick=${()=>go("rendez-vous")}>Rendez-vous</button>
      </nav>
    </header>
    <main>
      <${Jr} key=${a} onBook=${()=>r()} />
      <${Kr} onTry=${i=>{Rt.look={...i.look},Rt.hour=i.hour,o(l=>l+1),window.scrollTo(0,0),N(`Les matières de ${i.name} sont dans la pièce`)}} />
      <${Zr} onBook=${r} />
      <${Xr} key=${t.n} preset=${t} />
    </main>
    <footer class="site-foot">
      <div><strong>Studio Vesperal</strong><p>6 passage Lemoine, 75002 Paris<br />01 99 00 05 70 · bonjour@vesperal.example</p></div>
      <div><p>Projet de démonstration conçu par Venio. Entreprise et données fictives.</p><button class="chip" onClick=${ra}>Réinitialiser la démonstration</button></div>
    </footer>
  </div>`}var go,yo=te(()=>{ve();ln();Qr();Yr();Re();Ie();wt();go=t=>document.getElementById(t)?.scrollIntoView({behavior:pa()?"auto":"smooth",block:"start"})});function cn(t,e,a,o){if(t.beginPath(),e==="disc"||e==="pot")t.ellipse(a/2,o/2,a/2,o/2,0,0,7);else if(e==="fabric"||e==="strip"){let n=(i,l,c,h)=>{let p=Math.max(2,Math.round(Math.hypot(c-i,h-l)/7));for(let v=1;v<=p;v++){let f=v/p,u=(v-.5)/p,$=h-l,y=-(c-i),C=Math.hypot($,y);t.lineTo(i+(c-i)*u+$/C*3,l+(h-l)*u+y/C*3),t.lineTo(i+(c-i)*f,l+(h-l)*f)}};t.moveTo(0,0),n(0,0,a,0),n(a,0,a,o),n(a,o,0,o),n(0,o,0,0)}else t.roundRect(0,0,a,o,e==="bar"?o/2:3);t.closePath()}function Xs(t,e){let a=ai.get(t);return a||(a=new Image,a.src=t,ai.set(t,a)),a.complete||a.addEventListener("load",e,{once:!0}),a.complete?a:null}function Ys(t,e,a={}){return Ot(t).filter(o=>e[o]&&ie[e[o]]).map(o=>{let r=ie[e[o]],[n,i,l,c,h,p,v]=Qs[o],f=a[o]||[n,i];return{slot:o,item:r,x:f[0],y:f[1],w:l,h:c,rot:h,shape:p,depth:v,name:Pe(t,o)}})}function ia({room:t,items:e,layout:a,mood:o="jour",selected:r,onPick:n,onMove:i,onDrop:l,label:c}){let h=Le(null),p=Le(null),v=Le(null),f=Le(null),[,u]=L(0),$=Ys(t,e,a),y=Le({});y.current={list:$,mood:o,selected:r};let C=Le(0),d=()=>{C.current=0;let S=h.current;if(!S||!S.clientWidth)return;let k=Math.min(window.devicePixelRatio||1,1.6),z=Math.round(S.clientWidth*k),G=Math.round(S.clientHeight*k);(S.width!==z||S.height!==G)&&(S.width=z,S.height=G);let Z=S.getContext("2d"),{list:fe,mood:E,selected:_}=y.current,W=v.current||co[E].dir;_a(Z,[5,E==="jour"?"#c9c1b4":"#a99e8e"],z,G,{dir:W,mood:E,seed:11,scale:z*.55});let j=d.tile||(d.tile=document.createElement("canvas"));for(let B of fe){let Q=Math.round((B.drag?.w??B.w)*z),ee=Math.round(B.h*G);j.width=Q,j.height=ee;let ne=j.getContext("2d");ne.save(),cn(ne,B.shape,Q,ee),ne.clip();let Ne=Jt(B.slot,B.item.look);if(_a(ne,B.item.matter?Jt("x",B.item.matter.slice(2)):Ne,Q,ee,{dir:W,mood:E,seed:Yt(B.item.look),scale:z*(B.shape==="strip"?.2:.25)}),B.slot==="tableau"){let M=Xs(Jo(B.item.look,480,340),()=>m()),R=Math.min(Q,ee)*.07;_a(ne,[13,"#3d2616","#70482a"],Q,ee,{dir:W,mood:E,seed:5,scale:z*.3}),M&&ne.drawImage(M,R,R,Q-2*R,ee-2*R);let K=ne.createLinearGradient(0,0,Q,ee);K.addColorStop(0,`rgba(255,240,215,${E==="jour"?.16:.1})`),K.addColorStop(.55,"rgba(0,0,0,0)"),K.addColorStop(1,`rgba(20,10,0,${E==="jour"?.1:.4})`),ne.fillStyle=K,ne.fillRect(0,0,Q,ee)}if(B.slot==="plante"){ne.fillStyle=E==="jour"?"#2f2016":"#140c07",ne.beginPath(),ne.ellipse(Q/2,ee/2,Q*.34,ee*.34,0,0,7),ne.fill();for(let M=0;M<14;M++){let R=M*2.4,K=Q*(.08+M%5*.045);ne.fillStyle=`hsl(${86+M%3*8} 24% ${(E==="jour"?34:17)+M%4*5}%)`,ne.beginPath(),ne.ellipse(Q/2+Math.cos(R)*K,ee/2+Math.sin(R)*K,Q*.14,Q*.055,R,0,7),ne.fill()}}cn(ne,B.shape,Q,ee);let F=ne.createLinearGradient(Q/2+W[0]*Q/2,ee/2+W[1]*ee/2,Q/2-W[0]*Q/2,ee/2-W[1]*ee/2);F.addColorStop(0,"rgba(255,244,224,.55)"),F.addColorStop(.45,"rgba(255,244,224,0)"),F.addColorStop(1,"rgba(0,0,0,.45)"),ne.lineWidth=Math.max(2,B.depth*z*.0045),ne.strokeStyle=F,ne.stroke(),ne.restore();let w=B.depth*z*(B.drag?.016:.008)*(1.25-W[2])*1.6;Z.save(),Z.translate(B.x*z+Q/2,B.y*G+ee/2),Z.rotate(B.rot*Math.PI/180),Z.translate(-Q/2,-ee/2),Z.shadowColor=E==="jour"?"rgba(38,24,10,.42)":"rgba(10,5,2,.72)",Z.shadowBlur=z*.008+w*.9,Z.shadowOffsetX=-W[0]*w*2.2,Z.shadowOffsetY=-W[1]*w*2.2,Z.drawImage(j,0,0),Z.shadowColor="transparent",_===B.slot&&(cn(Z,B.shape==="fabric"||B.shape==="strip"?"card":B.shape,Q,ee),Z.lineWidth=2*k,Z.strokeStyle=E==="jour"?"#3a2410":"#f0c58f",Z.setLineDash([8*k,6*k]),Z.stroke()),Z.restore()}},m=()=>{C.current||(C.current=requestAnimationFrame(d))};pe(()=>{v.current=null,m()},[o]),pe(()=>{m()}),pe(()=>{let S=new ResizeObserver(m);return S.observe(p.current),()=>{S.disconnect(),cancelAnimationFrame(C.current),C.current=0}},[]);let b=S=>{let k=p.current.getBoundingClientRect(),z=(S.clientX-k.left)/k.width-.5,G=(S.clientY-k.top)/k.height-.5,Z=o==="jour"?.55:.38,fe=Math.hypot(z*1.8,G*1.8,Z);v.current=[z*1.8/fe,G*1.8/fe,Z/fe],m()},x=(S,k)=>{if(!i)return;let z=p.current.getBoundingClientRect();f.current={slot:k.slot,sx:S.clientX,sy:S.clientY,x:k.x,y:k.y,r:z,moved:!1,el:S.currentTarget},S.currentTarget.setPointerCapture(S.pointerId)},g=S=>{let k=f.current;if(!k)return;let z=(S.clientX-k.sx)/k.r.width,G=(S.clientY-k.sy)/k.r.height;if(Math.abs(z)+Math.abs(G)>.008&&(k.moved=!0),!k.moved)return;let Z=y.current.list.find(fe=>fe.slot===k.slot);Z.x=Math.min(.92,Math.max(0,k.x+z)),Z.y=Math.min(.9,Math.max(0,k.y+G)),Z.drag={w:Z.w},k.el.style.left=Z.x*100+"%",k.el.style.top=Z.y*100+"%",k.to=[Z.x,Z.y],m()},I=()=>{let S=f.current;f.current=null,S?.moved&&(i(S.slot,S.to),u(k=>k+1),S.el.dataset.moved="1")};return s`<div class=${"planche planche-"+o} ref=${p} onPointerMove=${b}
    onDragOver=${l?S=>S.preventDefault():null} onDrop=${l?S=>{S.preventDefault(),l(S.dataTransfer.getData("text/plain"))}:null}>
    <canvas ref=${h} role="img" aria-label=${c||"Planche de matières éclairée"}></canvas>
    ${$.map(S=>s`<button type="button" key=${S.slot} class=${"piece"+(S.shape==="disc"||S.shape==="pot"?" round":"")+(i?" movable":"")}
      style=${`left:${S.x*100}%;top:${S.y*100}%;width:${S.w*100}%;height:${S.h*100}%;rotate:${S.rot}deg`}
      aria-label=${`${S.name} : ${S.item.name}`} aria-pressed=${r===S.slot}
      onPointerDown=${k=>x(k,S)} onPointerMove=${g} onPointerUp=${I}
      onClick=${k=>{if(k.currentTarget.dataset.moved){delete k.currentTarget.dataset.moved;return}n?.(S.slot)}}>
      <span>${S.name}</span>
    </button>`)}
    ${$.length?null:s`<p class="planche-empty">Glissez une matière ici.</p>`}
  </div>`}function sa({mood:t,onMood:e}){return s`<div class="seg seg-small mood-switch" role="radiogroup" aria-label="Éclairage de la planche">
    ${Object.entries(co).map(([a,o])=>s`<button type="button" role="radio" key=${a} aria-checked=${t===a} onClick=${()=>e(a)}>${o.name}</button>`)}
  </div>`}var Qs,ai,qa=te(()=>{ve();uo();Ma();Ye();mt();rt();Qs={sol:[.035,.07,.3,.46,-2,"slab",1.3],mur:[.3,.04,.3,.4,1.5,"card",.5],canape:[.56,.09,.27,.38,-3,"fabric",.8],coussin:[.745,.3,.19,.27,6,"fabric",1.1],fauteuil:[.415,.38,.22,.31,-5,"fabric",1],table:[.2,.47,.23,.37,0,"disc",2],tapis:[.04,.6,.22,.34,4,"fabric",.9],rideau:[.855,.05,.11,.62,2,"strip",.6],tableau:[.6,.52,.24,.27,-2,"frame",1.5],lampadaire:[.455,.71,.12,.2,0,"disc",1.4],lampe:[.585,.82,.22,.1,-8,"bar",1.6],plante:[.855,.71,.11,.19,0,"pot",1.8]};ai=new Map});function Ut({room:t,title:e}){let{w:a,d:o}=el(t),r=100,n=a*r,i=o*r,l=70,c=Math.min(t.window*r,i-40),h=(i-c)/2,p=Math.min((t.run||3.6)*r,n-20),v=($,y,C,d,m="furn",b=6)=>s`<rect class=${m} x=${$} y=${y} width=${C} height=${d} rx=${b} />`,f=($,y,C)=>s`<text class="plan-name" x=${$} y=${y} text-anchor="middle">${C}</text>`,u=t.kind;return s`<svg class="plan" viewBox=${`${-l} ${-l} ${n+2*l} ${i+2*l}`} role="img" aria-label=${`Plan de ${e||t.name}, ${ue(a)} sur ${ue(o)} mètres`}>
    <rect class="floor" x="0" y="0" width=${n} height=${i} />
    <rect class="wall" x="-9" y="-9" width=${n+18} height=${i+18} />
    <line class="opening" x1="-9" y1=${h} x2="-9" y2=${h+c} />
    <line class="glass" x1="-9" y1=${h} x2="-9" y2=${h+c} />
    <line class="opening" x1=${n-110} y1=${i+9} x2=${n-30} y2=${i+9} />
    <path class="swing" d=${`M${n-110} ${i+4} V${i-76} A80 80 0 0 1 ${n-30} ${i+4}`} />
    ${u==="chambre"?s`${v(n/2-90,6,180,210)}${v(n/2-78,16,70,36)}${v(n/2+8,16,70,36)}${v(n/2-145,6,45,45,"furn",22)}${v(n/2+100,6,45,45,"furn",22)}${v(n/2-62,226,124,38)}${f(n/2,130,"Lit 180")}`:u==="cuisine"?s`${v(8,6,p,62,"furn",2)}${v(p*.62,14,60,44,"detail",4)}${v(p*.22,16,48,40,"detail",20)}${v(n/2-100,i/2-30,200,90,"furn",3)}${[0,1].map($=>s`<circle class="furn" cx=${n/2-45+$*90} cy=${i/2+88} r="18" />`)}${f(n/2,i/2+20,"Îlot")}`:u==="entree"?s`${v(n/2-70,6,140,38)}${v(n-52,i*.25,46,i*.4)}<line class="mirror" x1=${n/2-45} y1="3" x2=${n/2+45} y2="3" />${f(n/2,30,"Console")}${v(20,i*.3,60,i*.6-20,"rug")}`:s`${v(n*.18,i*.18,n*.62,i*.62,"rug")}${v(n/2-135,8,270,98,"furn",14)}${v(n/2-55,140,110,110,"furn",55)}${v(n-105,150,85,85,"furn",30)}${v(14,i*.5,46,46,"furn",23)}${f(n/2,62,u==="bureau"?"Banquette":"Canapé 3 places")}`}
    <g class="dim">
      <line x1="0" y1="-38" x2=${n} y2="-38" /><line x1="0" y1="-48" x2="0" y2="-28" /><line x1=${n} y1="-48" x2=${n} y2="-28" />
      <text x=${n/2} y="-46" text-anchor="middle">${ue(a)} m</text>
      <line x1=${n+38} y1="0" x2=${n+38} y2=${i} /><line x1=${n+28} y1="0" x2=${n+48} y2="0" /><line x1=${n+28} y1=${i} x2=${n+48} y2=${i} />
      <text transform=${`translate(${n+58} ${i/2}) rotate(90)`} text-anchor="middle">${ue(o)} m</text>
      <text x="-34" y=${h+c/2} transform=${`rotate(-90 -34 ${h+c/2})`} text-anchor="middle">baie ${ue(t.window)} m</text>
    </g>
  </svg>`}var el,za=te(()=>{ve();je();el=t=>{let e=Math.round(Math.sqrt(t.floor*(t.kind==="cuisine"?1.5:t.kind==="entree"?.62:1.3))*10)/10;return{w:e,d:Math.round(t.floor/e*10)/10}}});function oi(t,e){if(e.stage==="livre")return 100;let a=t.lots.filter(o=>o.projectId===e.id);if(e.stage==="chantier"&&a.length){let o=a.filter(r=>r.end<P()).length+.5*a.filter(r=>r.start<=P()&&r.end>=P()).length;return Math.round(55+o/a.length*40)}return{demande:5,visite:14,conception:28,validation:42,chantier:55}[e.stage]??0}function ii(t,e){let a=[],o=t.boards.filter(n=>n.projectId===e.id&&n.status==="envoyee");o.length&&a.push({text:`${o.length>1?`${o.length} versions attendent`:"Une version attend"} votre avis`,label:"Choisir",to:"#/client/propositions"});for(let n of t.docs.filter(i=>i.projectId===e.id&&i.status==="envoye"))a.push({text:`Devis ${n.number} à accepter`,label:"Lire",to:"#/client/documents"});for(let n of t.docs.filter(i=>i.projectId===e.id&&Ce(i)>0))a.push({text:`Facture ${n.number}${n.due<P()?", échéance dépassée":`, avant le ${D(n.due)}`}`,label:"Régler",to:"#/client/documents"});return t.appointments.find(n=>n.projectId===e.id&&n.status==="a_confirmer"&&n.date>=P())&&a.push({text:"Un rendez-vous attend la confirmation du studio",label:"Voir",to:"#/client/calendrier"}),a}var Da,Na,un,Pt,ko,Oa,ni,ri,si,Ba=te(()=>{Me();Ye();mt();je();Mt();Da=t=>ie[t.itemId],Na=(t,e,a)=>{let o=Je(e,a.roomId);return a.slot==="extra"?ie[a.itemId].name:`${Pe(o,a.slot)} · ${o.name.toLowerCase()}`},un=(t,e)=>t.boards.filter(a=>a.projectId===e.id&&(a.status==="envoyee"||a.status==="validee")),Pt=(t,e,a)=>{let o=t.boards.filter(r=>r.projectId===e.id&&r.roomId===a);return o.find(r=>r.status==="validee")||o.find(r=>r.status==="envoyee")},ko=t=>Se.find(e=>e.id===(t.stage==="chantier"&&t.offer==="complet"?"nb":t.lead||"ar")),Oa=t=>Se.find(e=>e.id===t)||Se[0];ni={visite:"Nous avons pris rendez-vous ou relevé les lieux : l’avant-projet se prépare.",conception:"Nous dessinons. Vos premières planches arrivent bientôt.",validation:"Vos planches sont prêtes : à vous de regarder, de jour comme de soir.",chantier:"Le chantier est en cours. Les matières arrivent et prennent leur place.",livre:"Votre projet est livré. Nous restons là pour l’entretenir.",annule:"Ce projet est arrêté. Vos documents restent disponibles."},ri=t=>ct.findIndex(e=>e.id===t.stage);si=t=>tt(t).ttc});function dn(t,e,a="Votre projet"){let o=t.threads.find(r=>r.projectId===e&&r.subject===a);return o||(o={id:ye(t,"th"),projectId:e,subject:a},t.threads.push(o)),o.id}function la(t,e,a,o,r,n){t.messages.push({id:ye(t,"m"),projectId:e,threadId:r||dn(t,e),from:a,text:o,attach:n,at:new Date().toISOString(),readStudio:a==="studio",readClient:a==="client"})}function $a(t,e,a,o,r,n){return H(i=>{let l=o||dn(i,t,r||"Votre projet");return la(i,t,e,a,l,n),l})}function Co(t){return H(e=>{let a=pt(e.requests,t),o=e.clients.find(c=>c.email.toLowerCase()===a.email.toLowerCase());o||(o={id:ye(e,"c"),name:a.name,email:a.email,phone:a.phone,address:a.city},e.clients.push(o));let r=ye(e,"p"),n=ye(e,"r"),i=a.kind||"salon";e.projects.push({id:r,clientId:o.id,title:`${a.room} ${o.name.split(" ").pop()}`,type:a.city,stage:"visite",offer:"complet",lead:"ar",budget:a.budget,createdAt:P(),note:a.message,visit:"",notes:[],rooms:[{id:n,name:a.room,kind:i,floor:a.surface,wall:Math.round(a.surface*1.3),window:3,run:i==="cuisine"?3.6:0}]}),e.boards.push({id:ye(e,"b"),projectId:r,roomId:n,name:"A",items:_t(a.look,i),qty:{},status:"brouillon",sentAt:null,decidedAt:null,note:"Nous partons de la composition que vous nous avez envoyée.",hour:a.hour,feedback:{}});let l=e.appointments.find(c=>c.requestId===t);return l&&Object.assign(l,{projectId:r,status:"confirme"}),e.docs.push({id:ye(e,"d"),kind:"devis",number:Ta(e,"devis"),projectId:r,title:"Honoraires : avant-projet",date:P(),due:he(P(),30),lines:[{label:`Relevé et avant-projet, ${a.surface} m²`,amount:a.surface*e.settings.rates.avantProjet}],status:"brouillon",paidAt:null,payments:[]}),Object.assign(a,{status:"acceptee",projectId:r}),la(e,r,"studio",`Bonjour ${o.name.split(" ")[0]}, votre rendez-vous est confirmé${l?` ${D(l.date)} à ${xe(l.start)}`:""}. Nous partirons de la composition que vous nous avez envoyée.`),ze(e,r,"Demande acceptée, rendez-vous confirmé"),r})}function li(t){return H(e=>{let a=pt(e.requests,t);a.status="ecartee",e.appointments=e.appointments.filter(o=>o.requestId!==t),ze(e,null,`Demande de ${a.name} écartée`)})}function ci(t){return H(e=>{let a=pt(e.boards,t),o=pt(e.projects,a.projectId);Object.assign(a,{status:"envoyee",sentAt:new Date().toISOString()}),["demande","visite","conception"].includes(o.stage)&&(o.stage="validation"),la(e,o.id,"studio",`La version ${a.name} (${Je(o,a.roomId).name}) est disponible dans votre espace.`),ze(e,o.id,`Version ${a.name} envoyée au client`)})}function ui(t){return H(e=>{let a=pt(e.boards,t),o=pt(e.projects,a.projectId);Object.assign(a,{status:"validee",decidedAt:new Date().toISOString()}),e.boards.filter(i=>i.projectId===a.projectId&&i.roomId===a.roomId&&i.id!==a.id&&["envoyee","validee"].includes(i.status)).forEach(i=>{i.status="ecartee"}),ho(e,a),o.stage="chantier";let r=Je(o,a.roomId),n=Oe(e,a,r).ttc;la(e,o.id,"client",`Nous validons la version ${a.name} (${r.name}), ${V(n)}.`),ze(e,o.id,`Version ${a.name} validée par le client : achats à commander`,"client")})}function di(t){return H(e=>{let a=`BC-${String(1+Math.max(0,...e.orders.map(o=>Number(o.po?.slice(3)||0)))).padStart(3,"0")}`;for(let o of e.orders.filter(r=>t.includes(r.id)&&r.status==="a_commander"))Object.assign(o,{status:"commandee",po:a,orderedAt:P(),eta:vo(e,o.itemId),log:[{at:P(),text:"Commande envoyée au fournisseur."}]});return a})}function pn(t,e){return H(a=>{let o=pt(a.orders,t),r={a_commander:"Commande annulée.",commandee:"Commande confirmée.",expediee:"Expédition confirmée par le fournisseur.",livree:"Livraison réceptionnée."};o.log=[...o.log||[],{at:P(),text:r[e]}],o.status=e,o.deliveredAt=e==="livree"?P():null,e==="a_commander"&&Object.assign(o,{po:null,orderedAt:null,eta:null});let n=pt(a.projects,o.projectId);n.stage==="chantier"&&a.orders.filter(i=>i.projectId===n.id).every(i=>i.status==="livree")&&ze(a,n.id,"Tous les achats sont livrés")})}function wo(t,e){return H(a=>{let o=pt(a.projects,t);o.stage=e,ze(a,t,`Projet passé à l’étape « ${$t(e)} »`)})}function So(t){let e=t.id?Ra().appointments.find(r=>r.id===t.id):null,a=na(Ra(),t.date,t.start,t.duration,t.id,t.who||e?.who||"ar");return a?{clash:a}:{undo:H(r=>{t.id?Object.assign(pt(r.appointments,t.id),t):r.appointments.push({status:"confirme",title:"",projectId:null,who:"ar",report:"",...t,id:ye(r,"a")})}).undo}}function jo(t,e){return H(a=>{let o=pt(a.docs,t);o.payments=[...o.payments||[],{date:P(),amount:Ce({...o,status:"envoyee"}),method:e}],Object.assign(o,{status:"payee",paidAt:P(),method:e}),ze(a,o.projectId,`Facture ${o.number} réglée (paiement simulé)`,"client")})}function Ha(t,e,a="client"){return H(o=>{let r=pt(o.docs,t);r.status=e?"accepte":"refuse",ze(o,r.projectId,`Devis ${r.number} ${e?"accepté":"refusé"}`,a)})}function pi(t,e){return H(a=>{let o=pt(a.orders,t);o.issue={openedAt:P(),text:e,status:"ouvert",log:[{at:P(),text:"Litige ouvert par le studio."}]},ze(a,o.projectId,"Litige de livraison ouvert")})}function mn(t,e,a){return H(o=>{let r=pt(o.orders,t);e&&r.issue.log.push({at:P(),text:e}),a&&(r.issue.status="resolu",r.issue.log.push({at:P(),text:"Litige clos."}),ze(o,r.projectId,"Litige de livraison clos"))})}function mi(t,e,a,o){let r=So({projectId:t,type:"presentation",date:e,start:a,duration:60,place:"Studio, 6 passage Lemoine",status:"a_confirmer",title:o,who:"ar",report:""});return r.clash||H(n=>{la(n,t,"client",`Je demande un rendez-vous le ${D(e)} à ${xe(a)} : ${o}.`,dn(n,t,"Rendez-vous"))}),r}function Fa(t,e,a){return H(o=>{let r=pt(o.boards,t);r.feedback[e]={...r.feedback[e]||{},...a,item:r.items[e]}})}var pt,gt=te(()=>{Re();Me();je();pt=(t,e)=>t.find(a=>a.id===e)});function Lo({a:t,b:e,hour:a,room:o=0,w:r=1e3,h:n=640}){let[i,l]=L(50);return s`<div class="compare" style=${`--x:${i}%`}>
    <div class="compare-under"><${Ue} look=${ut(e)} hour=${a} room=${o} w=${r} h=${n} alt=${"Version "+e.name} /></div>
    <div class="compare-over"><${Ue} look=${ut(t)} hour=${a} room=${o} w=${r} h=${n} alt=${"Version "+t.name} /></div>
    <span class="compare-tag left">Version ${t.name}</span>
    <span class="compare-tag right">Version ${e.name}</span>
    <i class="compare-bar" aria-hidden="true"></i>
    <input class="compare-range" type="range" min="0" max="100" value=${i} aria-label=${`Comparer les versions ${t.name} et ${e.name}`} onInput=${c=>l(Number(c.target.value))} />
  </div>`}function Va({hour:t,onHour:e}){return s`<div class="seg seg-small" role="radiogroup" aria-label="Moment de la journée">
    ${tl.map(a=>s`<button type="button" role="radio" key=${a.id} aria-checked=${Math.abs(t-a.id)<.05} onClick=${()=>e(a.id)}>${a.name}</button>`)}
  </div>`}var tl,fn=te(()=>{ve();wt();Me();tl=[{id:9.2,name:"Matin"},{id:16.5,name:"Après-midi"},{id:18.6,name:"Soir"},{id:21.6,name:"Nuit"}]});function ba(t,e,a){let o=[];for(let l of t.docs.filter(c=>c.projectId===e.id&&(!a||c.status!=="brouillon")))o.push({key:l.id,type:l.kind,name:`${l.kind==="devis"?"Devis":"Facture"} ${l.number}`,sub:l.title,date:l.date,doc:l,amount:tt(l).ttc});let r=t.docs.find(l=>l.projectId===e.id&&l.kind==="devis"&&l.status==="accepte");r&&o.push({key:"contrat-"+e.id,type:"contrat",name:"Contrat de mission",sub:e.title,date:r.date,doc:r});for(let l of t.appointments.filter(c=>c.projectId===e.id&&c.status==="fait"&&c.report&&(c.type==="visite"||c.type==="presentation"||c.type==="chantier")))o.push({key:l.id,type:"compte-rendu",name:`Compte rendu ${{visite:"du relevé",presentation:"de présentation",chantier:"de chantier"}[l.type]}`,sub:l.report.split(/[.:] /)[0].slice(0,70),date:l.date,visit:l});let n=t.appointments.find(l=>l.projectId===e.id&&l.type==="visite"&&l.status==="fait");if(n)for(let l of e.rooms)o.push({key:"plan-"+l.id,type:"plan",name:`Plan relevé : ${l.name.toLowerCase()}`,sub:`${ue(l.floor)} m²`,date:n.date,room:l});let i=t.appointments.find(l=>l.projectId===e.id&&l.type==="reception"&&l.status==="fait");return i&&o.push({key:"pv-"+e.id,type:"réception",name:"Procès-verbal de réception",sub:e.title,date:i.date,visit:i}),t.boards.some(l=>l.projectId===e.id&&l.status==="validee")&&o.push({key:"entretien-"+e.id,type:"entretien",name:"Livret d’entretien",sub:"Les matières de votre projet",date:i?.date||t.boards.find(l=>l.projectId===e.id&&l.status==="validee").decidedAt.slice(0,10)}),o.sort((l,c)=>c.date.localeCompare(l.date))}function ga({db:t,project:e,piece:a,onClose:o,children:r}){let n=t.clients.find(l=>l.id===e.clientId),i=t.settings.studio;return s`<${Te} title=${a.name} onClose=${o} wide>
    <article class="paper">
      <header>
        <div><strong>Studio Vesperal</strong><span>Architecture intérieure</span><span>${i.address}</span><span>${i.phone} · ${i.email}</span></div>
        <div class="paper-to"><b>${n.name}</b><span>${n.address}</span></div>
      </header>
      <h3>${a.name}</h3>
      <p class="paper-date">${e.title} · ${Ee(a.date)} ${a.date.slice(0,4)}</p>
      <${al} db=${t} project=${e} piece=${a} client=${n} />
      <footer>Document de démonstration. Studio, clients et montants fictifs.</footer>
    </article>
    <div class="modal-actions no-print">${r}<button type="button" class="btn ghost" onClick=${()=>window.print()}>Imprimer</button></div>
  <//>`}function al({db:t,project:e,piece:a,client:o}){let r=a.doc;if(a.type==="devis"||a.type==="facture"){let n=tt(r);return s`<table><thead><tr><th>Désignation</th><th class="num">Montant HT</th></tr></thead>
      <tbody>${r.lines.map((i,l)=>s`<tr key=${l}><td>${i.label}</td><td class="num">${V(i.amount)}</td></tr>`)}</tbody></table>
      <dl class="totals"><div><dt>Total HT</dt><dd>${V(n.ht)}</dd></div><div><dt>TVA 20 %</dt><dd>${V(n.tva)}</dd></div><div class="grand"><dt>Total TTC</dt><dd>${V(n.ttc)}</dd></div>
      ${r.kind==="facture"?s`<div><dt>Déjà réglé</dt><dd>${V(Et(r))}</dd></div><div><dt>Reste dû</dt><dd>${V(Ce(r))}</dd></div>`:null}</dl>
      ${r.payments?.length?s`<h4>Reçus</h4><ul>${r.payments.map((i,l)=>s`<li key=${l}>${V(i.amount)} reçus le ${Ee(i.date)} par ${i.method} (paiement simulé)</li>`)}</ul>`:null}
      <p>${r.kind==="devis"?`Valable trente jours. Échéancier : ${t.settings.deposit} % à l’acceptation, 40 % à mi-chantier, le solde à la réception.`:`À régler avant le ${Ee(r.due)}. Pénalités de retard au taux légal.`}</p>`}if(a.type==="contrat"){let n=e.rooms.reduce((i,l)=>i+l.floor,0);return s`<h4>1. Objet</h4><p>${o.name} confie au studio ${e.offer==="complet"?"une mission complète de conception et de suivi":"une mission de conseil"} pour ${e.rooms.map(i=>i.name.toLowerCase()).join(", ")} (${ue(n)} m²).</p>
      <h4>2. Étendue</h4><ul><li>Relevé des lieux et plans cotés</li><li>Planches de matières chiffrées, deux allers-retours inclus par pièce</li>${e.offer==="complet"?s`<li>Commandes, suivi des artisans, réception et livret d’entretien</li>`:s`<li>Liste d’achats détaillée, commandes à votre charge</li>`}</ul>
      <h4>3. Honoraires</h4><p>${V(tt(r).ttc)} TTC selon le devis ${r.number}, payables en ${e.offer==="complet"?"trois":"deux"} échéances.</p>
      <h4>4. Fournitures</h4><p>Elles sont commandées après validation écrite de chaque planche. Les pièces sur mesure ne sont ni reprises ni échangées.</p>
      <div class="signs"><span>Le studio<b>Ariane Vesperal</b></span><span>Le client<b>${o.name}</b></span></div>`}if(a.type==="compte-rendu"){let n=a.visit.who==="nb"?"Nora Bensaïd":a.visit.who==="jf"?"Jules Ferrand":"Ariane Vesperal";return s`<p><b>Lieu :</b> ${a.visit.place}. <b>Présents :</b> ${n}, ${o.name}.</p><h4>Constaté et décidé</h4><p>${a.visit.report}</p>
      <h4>Suite</h4><p>Toute remarque sur ce compte rendu est à nous écrire sous huit jours.</p>`}return a.type==="plan"?s`<${Ut} room=${a.room} /><p>Surface ${ue(a.room.floor)} m², ${ue(a.room.wall)} m² de murs. Cotes à reprendre par chaque artisan avant fabrication.</p>`:a.type==="réception"?s`<p>La réception des travaux a été prononcée le ${Ee(a.date)}.</p><h4>Observations</h4><p>${a.visit.report}</p><p>La garantie de parfait achèvement court pendant un an à compter de ce jour.</p><div class="signs"><span>Le studio<b>Ariane Vesperal</b></span><span>Le client<b>${o.name}</b></span></div>`:s`<${ol} db=${t} project=${e} />`}function _o(t,e){let a=[];for(let o of t.boards.filter(r=>r.projectId===e.id&&(r.status==="validee"||r.status==="envoyee"))){let r=Je(e,o.roomId);for(let n of Ht(t,o,r))a.some(i=>i.item.id===n.item.id)||a.push({item:n.item,slot:n.slot,room:r,where:`${r.name}, ${Pe(r,n.slot).toLowerCase()}`})}for(let o of t.orders.filter(r=>r.projectId===e.id&&r.slot==="extra"))a.push({item:ie[o.itemId],slot:"x",where:Je(e,o.roomId).name});return a}function ol({db:t,project:e}){return s`<div class="livret">${_o(t,e).filter(a=>Zt(a.item)).map(a=>{let o=Zt(a.item);return s`<section key=${a.item.id}>
    <${_e} item=${a.item} size=${52} />
    <div><h4>${a.item.name}</h4><p>${a.where} · ${o.name}</p><p>${o.daily} ${o.weekly} ${o.yearly}</p><p><b>À éviter :</b> ${o.never}</p></div>
  </section>`})}</div>`}var Zt,Ua=te(()=>{ve();je();Me();mt();Ma();Ye();za();Ie();rt();Zt=t=>Ve[(t.matter?Jt("x",t.matter.slice(2)):Jt(t.slot,t.look))[0]]});function vi({db:t,project:e,arg:a}){let o=e.rooms.find(u=>u.id===a)||e.rooms[0],r=Pt(t,e,o.id),n=Ge(o),[i,l]=L("salon"),[c,h]=L(r?.hour||18.4),p=t.orders.filter(u=>u.projectId===e.id&&u.roomId===o.id),v=p.filter(u=>u.status==="livree").length,f=t.lots.filter(u=>u.projectId===e.id).sort((u,$)=>u.start.localeCompare($.start));return s`
    <div class="client-bar"><h1>Mes pièces</h1></div>
    <ul class="room-strip">${e.rooms.map(u=>{let $=Pt(t,e,u.id),y=t.orders.filter(C=>C.projectId===e.id&&C.roomId===u.id);return s`<li key=${u.id}>
      <button type="button" aria-pressed=${u.id===o.id} onClick=${()=>ae("#/client/pieces/"+u.id)}>
        ${$?s`<${Ue} look=${ut($)} hour=${$.hour} room=${Ge(u).r} w=${420} h=${270} alt=${u.name} />`:s`<div class="illus plan-illus"><${Ut} room=${u} /></div>`}
        <b>${u.name}</b><span>${ue(u.floor)} m² · ${y.length?`${y.filter(C=>C.status==="livree").length} sur ${y.length} livrés`:$?"planche à valider":"en dessin"}</span>
      </button></li>`})}</ul>
    <section class="room-detail">
      <div class="room-stage">
        ${r?s`<${Ue} look=${ut(r)} hour=${c} view=${i} room=${n.r} w=${1100} h=${700} alt=${`${o.name}, ${i}`} />
          <div class="stage-tools"><${Va} hour=${c} onHour=${h} />
            <div class="seg seg-small" role="radiogroup" aria-label="Cadrage">${n.views.slice(0,3).map(([u,$])=>s`<button type="button" role="radio" key=${u} aria-checked=${i===u} onClick=${()=>l(u)}>${$}</button>`)}</div></div>`:s`<${ke} title="Ambiance en préparation">La planche de cette pièce n’est pas encore envoyée. Le plan relevé est déjà là.<//>`}
      </div>
      <div class="room-plan panel pad"><h2>Plan relevé</h2><${Ut} room=${o} /><p class="fine">${ue(o.floor)} m² au sol, ${ue(o.wall)} m² de murs, baie de ${ue(o.window)} m.</p></div>
    </section>
    <section class="room-more">
      <div>
        <h2>Ce qui compose la pièce</h2>
        ${r?s`<ul class="pick-list">${Ht(t,r,o).map(u=>{let $=p.find(y=>y.itemId===u.item.id);return s`<li key=${u.slot}>
          <${_e} item=${u.item} size=${52} />
          <div><b>${Pe(o,u.slot)}</b><span>${u.item.name}</span></div>
          ${$?s`<${be} value=${$.eta&&$.eta<P()&&$.status!=="livree"?"retard":$.status} />`:s`<${be} value="brouillon" label="Proposé" />`}
        </li>`})}</ul>`:s`<p class="muted">Rien d’arrêté pour l’instant.</p>`}
      </div>
      <div>
        <h2>Avancement du chantier</h2>
        ${f.length?s`<ol class="lots">${f.map(u=>{let $=u.end<P()?"done":u.start<=P()?"now":"",y=t.artisans.find(C=>C.id===u.artisanId);return s`<li key=${u.id} class=${$}>
          <b>${u.label}</b><span>${y.name} · ${$==="done"?`terminé le ${D(u.end)}`:$==="now"?`en cours, jusqu’au ${D(u.end)}`:`à partir du ${D(u.start)}`}</span></li>`})}</ol>`:s`<p class="muted">Le planning des artisans s’établit après la validation des planches.</p>`}
        ${p.length?s`<p class="fine">${v} fournitures livrées sur ${p.length} pour cette pièce.</p>`:null}
      </div>
    </section>`}function hi({db:t,project:e}){let a=e.rooms.filter(g=>Pt(t,e,g.id)),[o,r]=L(a[0]?.id),[n,i]=L(null),[l,c]=L("jour"),[h,p]=L(null),[v,f]=L(!1);if(!a.length)return s`<${ke} title="Votre planche se prépare">Dès la première version envoyée, vos matières seront posées ici.<//>`;let u=Je(e,o),$=un(t,e).filter(g=>g.roomId===u.id).sort((g,I)=>g.name.localeCompare(I.name)),y=$.find(g=>g.id===n)||Pt(t,e,u.id),C=Ht(t,y,u),d=C.find(g=>g.slot===h)||C[0],m=t.orders.find(g=>g.projectId===e.id&&g.roomId===u.id&&g.itemId===d?.item.id),b=d&&Zt(d.item),x=(g,I)=>H(S=>{let k=S.boards.find(z=>z.id===y.id);k.layout={...k.layout,[g]:I}});return s`
    <div class="client-bar">
      <h1>La planche de matières</h1>
      <${fi} project=${{rooms:a}} id=${u.id} onPick=${g=>{r(g),i(null),p(null)}} />
      ${$.length>1?s`<div class="seg seg-small" role="radiogroup" aria-label="Version">${$.map(g=>s`<button type="button" role="radio" key=${g.id} aria-checked=${g.id===y.id} onClick=${()=>i(g.id)}>Version ${g.name}</button>`)}</div>`:null}
      <${sa} mood=${l} onMood=${g=>{c(g),f(!1)}} />
      <button type="button" class="chip" aria-pressed=${v} onClick=${()=>f(!v)}>Jour et soir côte à côte</button>
    </div>
    <div class="matter-view">
      <div class=${v?"split":""}>
        ${v?["jour","soir"].map(g=>s`<${ia} key=${g} room=${u} items=${y.items} layout=${y.layout} mood=${g} selected=${d?.slot} onPick=${p} />`):s`<${ia} room=${u} items=${y.items} layout=${y.layout} mood=${l} selected=${d?.slot} onPick=${p} onMove=${x} />`}
        <p class="fine">Promenez la lumière avec la souris ou le doigt. Déplacez les échantillons pour les rapprocher.</p>
      </div>
      ${d?s`<aside class="sample panel">
        <div class="sample-big" style=${`background-image:url(${nl(d.item)})`} role="img" aria-label=${d.item.name}></div>
        <div class="sample-body">
          <p class="muted">${Pe(u,d.slot)}</p>
          <h2>${d.item.name}</h2>
          <dl class="facts">
            <div><dt>Maison</dt><dd>${It[d.item.supplier].name}</dd></div>
            <div><dt>Quantité</dt><dd>${ue(d.qty)} ${d.item.unit==="pièce"?d.qty>1?"pièces":"pièce":d.item.unit}</dd></div>
            <div><dt>Prix TTC</dt><dd>${V(Math.round(d.sale*1.2))}</dd></div>
            <div><dt>Délai</dt><dd>${m?.status==="livree"?`Livré ${D(m.deliveredAt)}`:m?.eta?`Attendu ${D(m.eta)}`:`${d.item.lead} jours`}</dd></div>
          </dl>
          ${b?s`<p><b>${b.name}.</b> ${b.daily} <span class="muted">À éviter : ${b.never.toLowerCase()}</span></p>`:null}
        </div>
      </aside>`:null}
    </div>`}function $i({db:t,project:e}){let a=un(t,e),o=e.rooms.filter(E=>a.some(_=>_.roomId===E.id)),[r,n]=L((a.find(E=>E.status==="envoyee")||a[0])?.roomId),i=a.filter(E=>E.roomId===r).sort((E,_)=>E.name.localeCompare(_.name)),[l,c]=L(null),h=i.find(E=>E.id===l)||i.find(E=>E.status==="validee")||i[0],[p,v]=L(h?.hour||18.6),[f,u]=L(null),[$,y]=L(null);if(!h)return s`<div class="client-bar"><h1>Vos choix</h1></div><${ke} title="Pas encore de version à comparer">Le studio prépare vos planches. Vous serez prévenu dès la première.<//>`;let C=Je(e,r),d=Oe(t,h,C),m=i.find(E=>E.id!==h.id),b=h.status==="validee",x=E=>{let _=h.feedback[E];return _&&_.item===h.items[E]?_:null},g=d.lines.filter(E=>x(E.slot)?.verdict==="non"),I=d.lines.filter(E=>x(E.slot)?.text||x(E.slot)?.verdict==="non"),S=()=>{H(E=>{E.boards.find(_=>_.id===h.id).remarked=new Date().toISOString(),la(E,e.id,"client",`Nos remarques sur la version ${h.name} (${C.name.toLowerCase()}) : ${I.map(_=>`${Pe(C,_.slot)} (${x(_.slot).text||"à revoir"})`).join(" ; ")}.`)}),N("Remarques transmises au studio")},k=()=>N(`Version ${h.name} validée`,ui(h.id).undo),z=E=>St.filter(_=>_.slot===E.slot&&_.kinds.includes(C.kind)&&_.id!==E.item.id).map(_=>ft(t,_.id)).slice(0,4),G=(E,_)=>Math.round((_.sale*fa(E.slot,C)-E.sale)*1.2),Z=E=>E===0?"même prix":`${E>0?"+":"−"} ${q(Math.abs(E))}`,fe={...ut(h),...$&&$.board===h.id?{[$.slot]:$.look}:{}};return s`
    <div class="client-bar">
      <h1>Vos choix</h1>
      ${o.length>1?s`<${fi} project=${{rooms:o}} id=${r} onPick=${E=>{n(E),c(null),y(null)}} />`:null}
      <${Va} hour=${p} onHour=${v} />
    </div>
    <div class="choice">
      <div class="choice-view">
        ${$&&$.board===h.id?s`<div class="compare single"><${Ue} look=${fe} hour=${p} room=${Ge(C).r} w=${1e3} h=${660} alt="Essai de variante" /></div>
          <p class="trial">Essai : ${$.name}. <button type="button" class="chip" onClick=${()=>y(null)}>Revenir aux versions</button></p>`:i.length>1?s`<${Lo} a=${i[0]} b=${i[1]} hour=${p} room=${Ge(C).r} />`:s`<div class="compare single"><${Ue} look=${ut(h)} hour=${p} room=${Ge(C).r} w=${1e3} h=${660} alt=${"Version "+h.name} /></div>`}
        <div class="version-tabs" role="tablist" aria-label="Version à relire">
          ${i.map(E=>s`<button role="tab" key=${E.id} aria-selected=${E.id===h.id} onClick=${()=>{c(E.id),y(null)}}>
            <b>Version ${E.name}</b><span>${q(Oe(t,E,C).ttc)} TTC</span>${E.status==="validee"?s`<${be} value="validee" />`:null}
          </button>`)}
        </div>
        ${h.note?s`<p class="studio-note">${h.note} <span>${Oa(e.lead).name}</span></p>`:null}
        <div class="decide">
          <dl><div><dt>Total hors taxes</dt><dd>${V(d.ht)}</dd></div><div><dt>TVA 20 %</dt><dd>${V(d.tva)}</dd></div><div class="grand"><dt>Total TTC</dt><dd>${V(d.ttc)}</dd></div></dl>
          ${b?s`<p><${be} value="validee" /> Version validée. Les achats sont entre les mains du studio.</p>`:s`<div class="row">
            <button class="btn ghost" disabled=${!I.length} onClick=${S}>Envoyer mes remarques</button>
            <button class="btn" disabled=${g.length>0} onClick=${k}>Valider la version ${h.name}</button>
          </div>`}
          ${!b&&g.length?s`<p class="fine">${Lt(g.length,"poste est marqué","postes sont marqués")} « à revoir » : envoyez vos remarques, ou retirez la marque pour valider.</p>`:null}
        </div>
      </div>
      <ul class="posts">
        ${d.lines.map(E=>{let _=x(E.slot),W=m&&m.items[E.slot]!==h.items[E.slot];return s`<li key=${E.slot} class=${_?.verdict==="non"?"refused":""}>
            <${_e} item=${E.item} size=${60} />
            <div class="post-name"><b>${Pe(C,E.slot)}</b><span>${E.item.name}${E.item.unit!=="pièce"||E.qty>1?`, ${ue(E.qty)} ${E.item.unit==="pièce"?"pièces":E.item.unit}`:""}</span>${W?s`<em>Différent dans la version ${m.name}</em>`:null}</div>
            <strong>${V(Math.round(E.sale*1.2))}</strong>
            ${b?null:s`<div class="post-actions">
              <button class="chip" aria-pressed=${_?.verdict==="oui"} onClick=${()=>Fa(h.id,E.slot,{verdict:_?.verdict==="oui"?null:"oui"})}>Me va</button>
              <button class="chip" aria-pressed=${_?.verdict==="non"} onClick=${()=>Fa(h.id,E.slot,{verdict:_?.verdict==="non"?null:"non"})}>À revoir</button>
              <button class="chip" aria-expanded=${f===E.slot} onClick=${()=>u(f===E.slot?null:E.slot)}>Variantes</button>
              <input type="text" aria-label=${"Commentaire sur "+Pe(C,E.slot)} placeholder="Un commentaire ?" value=${_?.text||""} onChange=${j=>Fa(h.id,E.slot,{text:j.target.value.trim()})} />
            </div>`}
            ${f===E.slot&&!b?s`<ul class="variants">${z(E).map(j=>s`<li key=${j.id}>
              <${_e} item=${j} size=${44} /><span>${j.name}<em>${Z(G(E,j))} TTC</em></span>
              <button class="chip" onClick=${()=>{y({board:h.id,slot:E.slot,look:j.look,name:j.name}),window.scrollTo({top:0,behavior:"smooth"})}}>Essayer</button>
              <button class="chip" onClick=${()=>{Fa(h.id,E.slot,{verdict:"non",text:`Je préfère : ${j.name} (${Z(G(E,j))})`}),u(null),N("Variante notée : envoyez vos remarques au studio")}}>Je préfère</button>
            </li>`)}</ul>`:null}
          </li>`})}
      </ul>
    </div>`}var fi,nl,bi=te(()=>{ve();Re();gt();Me();mt();Ye();je();wt();fn();qa();rt();Ua();za();Ie();Ba();fi=({project:t,id:e,onPick:a})=>t.rooms.length>1?s`<div class="seg seg-small" role="radiogroup" aria-label="Pièce">${t.rooms.map(o=>s`<button type="button" role="radio" key=${o.id} aria-checked=${o.id===e} onClick=${()=>a(o.id)}>${o.name}</button>`)}</div>`:null;nl=t=>Ia(t,420)});function Ao({data:t,onPick:e,selected:a}){let[o,r]=L(null),n=Math.max(1,...t.flatMap(l=>[l.value,l.previous])),i=t.find(l=>l.month===(o||a))||t[t.length-1];return s`<div class="months">
    <p class="months-read" aria-live="polite"><b>${Ga(i.month)}</b> ${q(i.value)} <span>contre ${q(i.previous)} un an plus tôt</span></p>
    <div class="months-plot">
      ${t.map(l=>s`<button type="button" key=${l.month} aria-pressed=${a===l.month} aria-label=${`${Ga(l.month)} : ${q(l.value)}, ${q(l.previous)} un an plus tôt`}
        onMouseEnter=${()=>r(l.month)} onMouseLeave=${()=>r(null)} onFocus=${()=>r(l.month)} onClick=${()=>e?.(l.month)}>
        <span class="bars-pair"><i class="prev" style=${`height:${l.previous/n*100}%`}></i><i class="now" style=${`height:${l.value/n*100}%`}></i></span>
        <em>${gi[Number(l.month.slice(5))-1]}</em>
      </button>`)}
    </div>
    <p class="legend"><span class="now">Cette année</span><span class="prev">L’an passé</span></p>
  </div>`}function qt({rows:t,onPick:e}){let a=Math.max(1,...t.map(o=>o[1]));return s`<ul class="hbars">${t.map(([o,r,n,i])=>s`<li key=${o}>
    <button type="button" disabled=${!i} onClick=${()=>i&&e?.(i)}>
      <span>${o}</span><i><b style=${`width:${Math.max(0,r/a)*100}%`}></b></i><strong>${n??q(r)}</strong>
    </button>
  </li>`)}</ul>`}var gi,Ga,Wa=te(()=>{ve();je();gi=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."],Ga=t=>`${gi[Number(t.slice(5))-1]} ${t.slice(2,4)}`});function xi({db:t,project:e}){let a=bt(t,e),o=t.orders.filter(f=>f.projectId===e.id),r=Math.max(a.planned,a.validated,1),n=[["Prévu",a.planned],["Validé",a.validated],["Commandé",a.engaged],["Livré",a.delivered]],i=e.rooms.map(f=>{let u=o.filter(C=>C.roomId===f.id),$=Pt(t,e,f.id),y=u.length?0:$?Oe(t,$,f).ttc:0;return{r:f,proposed:y,validated:lt(oe(u,C=>C.sale)),ordered:lt(oe(u.filter(C=>C.status!=="a_commander"),C=>C.sale)),delivered:lt(oe(u.filter(C=>C.status==="livree"),C=>C.sale))}}),l={};for(let f of o){let u=Je(e,f.roomId),$=f.slot==="extra"?"Sur mesure et équipements":["sol","mur"].includes(f.slot)?"Sols et murs":["rideau","tapis","coussin"].includes(f.slot)?"Textiles":["lampadaire","lampe"].includes(f.slot)?"Lumière":u.kind==="cuisine"?"Cuisine":["tableau","plante"].includes(f.slot)?"Œuvres et végétal":"Mobilier";l[$]=(l[$]||0)+lt(f.sale)}let c=t.docs.filter(f=>f.projectId===e.id&&f.kind==="facture"&&f.status!=="brouillon").sort((f,u)=>f.date.localeCompare(u.date)),h=oe(c,Et),p=oe(c,Ce),v=o.filter(f=>f.status!=="livree").sort((f,u)=>(f.eta||"9").localeCompare(u.eta||"9"));return s`
    <div class="client-bar"><h1>Budget</h1></div>
    <section class="budget-top">
      <div class="budget-left">
        <p class="budget-big">${a.left>=0?q(a.left):q(-a.left)}<span>${a.left>=0?"restent sur votre enveloppe de fournitures":"au-delà de votre enveloppe de fournitures"}</span></p>
        <ul class="bars">${n.map(([f,u])=>s`<li key=${f}><span>${f}</span><i><b style=${`width:${u/r*100}%`}></b></i><strong>${q(u)}</strong></li>`)}</ul>
        <p class="fine">Montants TTC, hors honoraires.</p>
      </div>
      <div class="panel pad">
        <h2>Par poste</h2>
        ${o.length?s`<${qt} rows=${Object.entries(l).sort((f,u)=>u[1]-f[1]).map(([f,u])=>[f,u])} />`:s`<p class="muted">Les postes apparaissent à la validation d’une planche.</p>`}
      </div>
    </section>
    <h2>Pièce par pièce</h2>
    <div class="table-wrap panel"><table class="table"><thead><tr><th>Pièce</th><th class="num">Proposé</th><th class="num">Validé</th><th class="num">Commandé</th><th class="num">Livré</th></tr></thead>
      <tbody>${i.map(({r:f,proposed:u,validated:$,ordered:y,delivered:C})=>s`<tr key=${f.id}><th><a href=${"#/client/pieces/"+f.id}>${f.name}</a></th><td class="num">${u?q(u):"·"}</td><td class="num">${q($)}</td><td class="num">${q(y)}</td><td class="num">${q(C)}</td></tr>`)}</tbody></table></div>
    <section class="two">
      <div>
        <h2>Échéancier</h2>
        <ul class="pick-list">${c.map(f=>s`<li key=${f.id}>
          <div><b>${f.title}</b><span>${f.number}, ${D(f.date)}${f.payments?.length?` · réglée ${D(f.paidAt||f.payments.at(-1).date)}`:` · à régler avant le ${D(f.due)}`}</span></div>
          <strong>${V(si(f))}</strong>
          ${Ce(f)>0?s`<button type="button" class="btn small" onClick=${()=>ae("#/client/documents")}>Voir</button>`:s`<${be} value="payee" />`}
        </li>`)}</ul>
        <p class="fine">Réglé ${V(h)} · reste dû ${V(p)}.</p>
      </div>
      <div>
        <h2>Ce qui reste à recevoir</h2>
        ${v.length?s`<ul class="deliveries">${v.map(f=>{let u=f.eta&&f.eta<P();return s`<li key=${f.id}>
          <${_e} item=${Da(f)} size=${48} />
          <div><b>${Na(t,e,f)}</b><span>${f.eta?u?`Attendu ${D(f.eta)}, en retard`:`Attendu ${D(f.eta)}, ${et(f.eta)}`:"Commande à passer par le studio"}</span></div>
          <${be} value=${u?"retard":f.status} /></li>`})}</ul>`:s`<p class="muted">${o.length?"Tout est arrivé.":"Rien à livrer avant la validation d’une planche."}</p>`}
      </div>
    </section>`}function rl(t,e){let a=[];for(let o of t.appointments.filter(r=>r.projectId===e.id&&r.status!=="annule"))a.push({date:o.date,kind:o.type==="livraison"?"livraison":"rdv",title:o.title||yi[o.type],sub:`${xe(o.start)} · ${o.place} · ${Oa(o.who).name}`,a:o});for(let o of t.orders.filter(r=>r.projectId===e.id&&r.eta&&r.status!=="livree"))a.push({date:o.eta,kind:"livraison",title:`Attendu : ${Na(t,e,o)}`,sub:It[Da(o).supplier].name,o});return a.sort((o,r)=>o.date.localeCompare(r.date))}function ki({db:t,project:e}){let[a,o]=L(P().slice(0,7)),[r,n]=L(null),[i,l]=L(!1),c=rl(t,e),h=t.lots.filter(m=>m.projectId===e.id),p=a+"-01",v=Tt(p),f=Array.from({length:42},(m,b)=>he(v,b)),u=m=>{let b=jt(p);b.setMonth(b.getMonth()+m),o(oa(b).slice(0,7)),n(null)},$=new Intl.DateTimeFormat("fr-FR",{month:"long",year:"numeric"}).format(jt(p)),y=r?c.filter(m=>m.date===r):c.filter(m=>m.date>=P()).slice(0,8),C=c.filter(m=>m.date<P()&&m.a?.report).slice(-4).reverse(),d=m=>Bt(m)?[]:h.filter(b=>b.start<=m&&b.end>=m);return s`
    <div class="client-bar"><h1>Calendrier</h1><button type="button" class="btn" onClick=${()=>l(!0)}>Demander un rendez-vous</button></div>
    <div class="cal">
      <section class="panel pad" aria-label="Mois">
        <header class="cal-head"><button type="button" class="chip" aria-label="Mois précédent" onClick=${()=>u(-1)}>‹</button><h2>${$}</h2><button type="button" class="chip" aria-label="Mois suivant" onClick=${()=>u(1)}>›</button></header>
        <div class="cal-grid">
          ${["lun","mar","mer","jeu","ven","sam","dim"].map(m=>s`<b key=${m}>${m}</b>`)}
          ${f.map(m=>{let b=c.filter(g=>g.date===m),x=d(m);return s`<button type="button" key=${m} class=${(m.slice(0,7)!==a?"out ":"")+(m===P()?"today ":"")+(x.length?"chantier-day":"")} aria-pressed=${r===m}
            aria-label=${`${Ee(m)}${b.length?`, ${b.length} événement(s)`:""}${x.length?", artisans sur place":""}`} onClick=${()=>n(r===m?null:m)}>
            <span>${Number(m.slice(8))}</span>${b.slice(0,2).map((g,I)=>s`<i key=${I} class=${g.kind}>${g.kind==="livraison"?"Livraison":g.a?yi[g.a.type].split(" ")[0]:""}</i>`)}
          </button>`})}
        </div>
        <p class="legend"><span class="rdv">Rendez-vous</span><span class="liv">Livraison</span><span class="artisans">Artisans sur place</span></p>
      </section>
      <section>
        <h2>${r?Ee(r):"À venir"}</h2>
        ${r&&d(r).length?s`<p class="muted">Sur place : ${d(r).map(m=>`${t.artisans.find(b=>b.id===m.artisanId).name} (${m.label.toLowerCase()})`).join(", ")}.</p>`:null}
        ${y.length?s`<ul class="agenda-list">${y.map((m,b)=>s`<li key=${b} class=${m.kind}>
          <time>${D(m.date)}</time><div><b>${m.title}</b><span>${m.sub}</span>
          ${m.a?.prep&&m.date>=P()?s`<span class="prep">À préparer : ${m.a.type==="chantier"?"laisser l’accès libre et noter vos questions.":m.a.type==="livraison"?"quelqu’un sur place pour signer, après ouverture des colis.":"vos remarques sur la planche, et une photo de la pièce en fin de journée."}</span>`:null}
          ${m.a?.report&&m.date<P()?s`<span class="prep">${m.a.report}</span>`:null}
          ${m.a?.status==="a_confirmer"?s`<${be} value="a_confirmer" />`:null}</div></li>`)}</ul>`:s`<p class="muted">Rien ce jour-là.</p>`}
        ${!r&&C.length?s`<h2>Derniers comptes rendus</h2><ul class="agenda-list">${C.map(m=>s`<li key=${m.a.id}><time>${D(m.date)}</time><div><b>${m.title}</b><span>${m.a.report}</span></div></li>`)}</ul>`:null}
      </section>
    </div>
    ${i?s`<${il} db=${t} project=${e} onClose=${()=>l(!1)} />`:null}`}function il({db:t,project:e,onClose:a}){let o=fo(t,8),[r,n]=L(o[0]?.date),[i,l]=L(o[0]?.times[0]),[c,h]=L("Faire un point sur le projet"),p=o.find(f=>f.date===r);return s`<${Te} title="Demander un rendez-vous" onClose=${a}>
    <form class="form-grid" onSubmit=${f=>{f.preventDefault();let u=mi(e.id,r,Number(i),c);if(u.clash)return N("Ce créneau vient d’être pris : choisissez-en un autre.");N("Demande envoyée au studio",u.undo),a()}}>
      <${U} label="Sujet" wide><${le} value=${c} onChange=${f=>h(f.target.value)}>${["Faire un point sur le projet","Voir des matières à l’atelier","Visite de chantier ensemble","Question sur une facture"].map(f=>s`<option key=${f} value=${f}>${f}</option>`)}<//><//>
      <${U} label="Jour"><${le} value=${r} onChange=${f=>{n(f.target.value),l(o.find(u=>u.date===f.target.value).times[0])}}>${o.map(f=>s`<option key=${f.date} value=${f.date}>${Ee(f.date)}</option>`)}<//><//>
      <${U} label="Heure"><${le} value=${i} onChange=${f=>l(Number(f.target.value))}>${(p?.times||[]).map(f=>s`<option key=${f} value=${f}>${xe(f)}</option>`)}<//><//>
      <div class="modal-actions wide"><button type="button" class="btn ghost" onClick=${a}>Annuler</button><button class="btn" type="submit">Envoyer la demande</button></div>
    </form>
  <//>`}function Ci({db:t,project:e}){let[a,o]=L("all"),r=t.journal.filter(n=>n.projectId===e.id&&(a==="all"||n.roomId===a)).sort((n,i)=>i.date.localeCompare(n.date));return s`
    <div class="client-bar"><h1>Carnet de chantier</h1>
      ${e.rooms.length>1?s`<div class="seg seg-small" role="radiogroup" aria-label="Pièce">${[{id:"all",name:"Tout"},...e.rooms].map(n=>s`<button type="button" role="radio" key=${n.id} aria-checked=${a===n.id} onClick=${()=>o(n.id)}>${n.name}</button>`)}</div>`:null}
    </div>
    ${r.length?s`<ol class="carnet">${r.map(n=>{let i=e.rooms.find(l=>l.id===n.roomId)||e.rooms[0];return s`<li key=${n.id}>
      <time>${D(n.date)}<span>${i.name}</span></time>
      <${Mo} illus=${n.illus} room=${i} w=${640} h=${400} />
      <div><h2>${n.title}</h2><p>${n.text}</p><p class="by">${Oa(n.by).name}</p></div>
    </li>`})}</ol>`:s`<${ke} title="Le carnet est encore vierge">La première page s’écrit le jour du relevé.<//>`}`}var yi,wi=te(()=>{ve();Me();mt();Ye();gt();je();rt();Wa();Ie();Ba();vn();yi={visite:"Visite",presentation:"Présentation au studio",chantier:"Visite de chantier",livraison:"Livraison",reception:"Réception",decouverte:"Rendez-vous découverte",autre:"Rendez-vous"}});function Si({db:t,project:e}){let[a,o]=L("all"),[r,n]=L(null),[i,l]=L(null),[c,h]=L("carte"),p=ba(t,e,!0),v=p.filter($=>ll($,a)),f=p.find($=>$.key===r),u=$=>{let y=$.doc;return $.type==="devis"&&y.status==="envoye"?s`<button class="btn small" onClick=${()=>N(`Devis ${y.number} accepté`,Ha(y.id,!0).undo)}>Accepter</button>
      <button class="btn small ghost" onClick=${()=>N(`Devis ${y.number} refusé`,Ha(y.id,!1).undo)}>Refuser</button>`:$.type==="facture"&&Ce(y)>0?s`<button class="btn small" onClick=${()=>{n(null),l(y)}}>Régler</button>`:null};return s`
    <div class="client-bar"><h1>Documents</h1>
      <div class="seg seg-small scroll" role="radiogroup" aria-label="Famille">${sl.map(([$,y])=>s`<button type="button" role="radio" key=${$} aria-checked=${a===$} onClick=${()=>o($)}>${y}</button>`)}</div>
    </div>
    ${v.length?s`<ul class="docs">
      ${v.map($=>s`<li key=${$.key}>
        <button type="button" class="doc-open" onClick=${()=>n($.key)}><span class=${"doc-leaf "+$.type} aria-hidden="true"></span><span><b>${$.name}</b><span>${$.sub} · ${D($.date)}</span></span></button>
        <strong>${$.amount?V($.amount):""}</strong>
        ${$.type==="devis"||$.type==="facture"?s`<${be} value=${Ke($.doc)?"retard":$.doc.status} />`:s`<span></span>`}
        <div class="doc-actions">${u($)}</div>
      </li>`)}
    </ul>`:s`<${ke} title="Rien dans cette famille">Les pièces arrivent au fil du projet.<//>`}
    ${f?s`<${ga} db=${t} project=${e} piece=${f} onClose=${()=>n(null)}>${u(f)}<//>`:null}
    ${i?s`<${Te} title=${"Régler "+i.number} onClose=${()=>l(null)}>
      <p class="simulated">Paiement simulé : aucun argent n’est débité et aucune coordonnée bancaire n’est demandée.</p>
      <p class="big">${V(Ce(i))}</p>
      <div class="seg" role="radiogroup" aria-label="Moyen de paiement">
        ${[["carte","Carte"],["virement","Virement"]].map(([$,y])=>s`<button role="radio" key=${$} aria-checked=${c===$} onClick=${()=>h($)}>${y}</button>`)}
      </div>
      <div class="modal-actions"><button class="btn ghost" onClick=${()=>l(null)}>Plus tard</button>
        <button class="btn" onClick=${()=>{let $=jo(i.id,c);l(null),N("Paiement simulé enregistré, reçu ajouté à la facture",$.undo)}}>Simuler le paiement</button></div>
    <//>`:null}`}function ji({db:t,project:e}){let a=t.threads.filter(m=>m.projectId===e.id).map(m=>({...m,list:t.messages.filter(b=>b.threadId===m.id).sort((b,x)=>b.at.localeCompare(x.at))})).sort((m,b)=>(b.list.at(-1)?.at||"").localeCompare(m.list.at(-1)?.at||"")),[o,r]=L(null),[n,i]=L(!1),[l,c]=L(""),[h,p]=L(""),[v,f]=L(""),u=Le(null),$=n?null:a.find(m=>m.id===o)||a[0],y=_o(t,e);pe(()=>{$?.list.some(m=>!m.readClient)&&H(m=>m.messages.filter(b=>b.threadId===$.id).forEach(b=>{b.readClient=!0})),u.current?.scrollIntoView({block:"nearest"})},[$?.id,$?.list.length]);let C=m=>{if(m.preventDefault(),!h.trim()||n&&!l.trim())return;let b=$a(e.id,"client",h.trim(),$?.id,l.trim(),v||null);p(""),f(""),c(""),i(!1),r(b.result)},d=ko(e);return s`
    <div class="client-bar"><h1>Messages</h1><button type="button" class="btn ghost" onClick=${()=>i(!0)}><${re} name="plus" /> Nouveau sujet</button></div>
    <div class="mail">
      <ul class="mail-list">${a.map(m=>{let b=m.list.at(-1),x=m.list.some(g=>!g.readClient);return s`<li key=${m.id}><button type="button" aria-current=${$?.id===m.id?"true":null} class=${x?"unread":""} onClick=${()=>{r(m.id),i(!1)}}>
        <b>${m.subject}</b><span>${b?b.text:"Sans message"}</span><time>${b?et(b.at.slice(0,10)):""}</time></button></li>`})}</ul>
      <section class="mail-thread panel">
        <header>${n?s`<${U} label="Sujet"><input type="text" value=${l} placeholder="Par exemple : la couleur du couloir" onInput=${m=>c(m.target.value)} /><//>`:s`<h2>${$?.subject||"Votre projet"}</h2><p class="muted">Avec ${d.name}. Réponse sous un jour ouvré.</p>`}</header>
        <ol class="thread">
          ${($?.list||[]).map(m=>{let b=m.attach&&y.find(x=>x.item.id===m.attach);return s`<li key=${m.id} class=${m.from==="client"?"mine":""}><p>${m.text}${b?s`<span class="attach"><${_e} item=${b.item} size=${40} />${b.item.name}</span>`:null}</p><time>${m.from==="client"?"Vous":"Le studio"}, ${new Date(m.at).toLocaleString("fr-FR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}${m.from==="client"?m.readStudio?" · lu":" · envoyé":""}</time></li>`})}
          <li ref=${u} class="end" aria-hidden="true"></li>
        </ol>
        <form class="compose" onSubmit=${C}>
          <input type="text" aria-label="Votre message" placeholder="Écrire au studio" value=${h} onInput=${m=>p(m.target.value)} />
          ${y.length?s`<${le} aria-label="Joindre une matière" value=${v} onChange=${m=>f(m.target.value)}><option value="">Joindre une matière</option>${y.map(m=>s`<option key=${m.item.id} value=${m.item.id}>${m.item.name}</option>`)}<//>`:null}
          <button class="btn" type="submit" disabled=${!h.trim()||n&&!l.trim()}><${re} name="send" /> Envoyer</button>
        </form>
      </section>
    </div>`}function Li({db:t,project:e}){let a=_o(t,e).filter(c=>Zt(c.item)),[o,r]=L(0),n=a[Math.min(o,a.length-1)],[i,l]=cl();return s`
    <div class="client-bar"><h1>Entretien</h1></div>
    <section class="season"><h2>${i}</h2><p>${l}</p></section>
    ${n?s`<div class="care">
      <ul class="care-list">${a.map((c,h)=>s`<li key=${c.item.id}><button type="button" aria-pressed=${c===n} onClick=${()=>r(h)}><${_e} item=${c.item} size=${48} /><span><b>${c.item.name}</b><span>${c.where}</span></span></button></li>`)}</ul>
      <article class="care-sheet panel">
        <${_e} item=${n.item} size=${150} />
        <div><h2>${Zt(n.item).name}</h2><p class="muted">${n.item.name}</p></div>
        <dl>${[["Au quotidien","daily"],["Chaque semaine","weekly"],["Chaque année","yearly"],["En cas de tache","stain"],["À ne jamais faire","never"]].map(([c,h])=>s`<div key=${h} class=${h}><dt>${c}</dt><dd>${Zt(n.item)[h]}</dd></div>`)}</dl>
      </article>
    </div>`:s`<${ke} title="Vos fiches arrivent">Elles se composent d’elles-mêmes à partir des matières que vous validez.<//>`}
    <h2>Questions fréquentes</h2>
    <div class="faq">${Mr.map(([c,h])=>s`<details key=${c}><summary>${c}</summary><p>${h}</p></details>`)}</div>`}function _i({db:t,project:e,client:a}){let o=We({email:a.email,phone:a.phone,address:a.address,contact:a.prefs?.contact||"message",moment:a.prefs?.moment||"soir",photos:a.prefs?.photos??!0,note:a.prefs?.note||""},{email:va,phone:ha});return s`
    <div class="client-bar"><h1>Profil et préférences</h1></div>
    <div class="profile">
      <form class="panel pad form-grid" onSubmit=${n=>{if(n.preventDefault(),!o.check())return;let i=o.v,l=H(c=>Object.assign(c.clients.find(h=>h.id===a.id),{email:i.email.trim(),phone:i.phone.trim(),address:i.address.trim(),prefs:{contact:i.contact,moment:i.moment,photos:i.photos,note:i.note.trim()}}));N("Profil enregistré, le studio le voit sur votre fiche",l.undo)}}>
        <h2 class="wide">${a.name}</h2>
        <${U} label="Adresse électronique" error=${o.errors.email}><input type="email" ...${o.bind("email")} /><//>
        <${U} label="Téléphone" error=${o.errors.phone}><input type="tel" ...${o.bind("phone")} /><//>
        <${U} label="Adresse" wide><input type="text" ...${o.bind("address")} /><//>
        <${U} label="Me contacter par"><${le} ...${o.bind("contact")}><option value="message">Message dans cet espace</option><option value="email">Courriel</option><option value="appel">Appel</option><//><//>
        <${U} label="De préférence"><${le} ...${o.bind("moment")}><option value="matin">Le matin</option><option value="midi">À l’heure du déjeuner</option><option value="soir">En fin de journée</option><//><//>
        <${U} label="À savoir pour les livraisons et l’accès" wide><textarea rows="3" placeholder="Code, étage, gardien, horaires" ...${o.bind("note")}></textarea><//>
        <label class="check wide"><input type="checkbox" checked=${o.v.photos} onChange=${n=>o.setV(i=>({...i,photos:n.target.checked}))} /> Recevoir les photos du chantier au fil de l’eau</label>
        <div class="row end wide"><button class="btn" type="submit">Enregistrer</button></div>
      </form>
      <aside class="panel pad">
        <h2>Votre dossier</h2>
        <dl class="facts"><div><dt>Ouvert le</dt><dd>${Ee(e.createdAt)} ${e.createdAt.slice(0,4)}</dd></div><div><dt>Mission</dt><dd>${e.offer==="complet"?"Projet complet":"Conseil"}</dd></div><div><dt>Surface</dt><dd>${e.rooms.reduce((n,i)=>n+i.floor,0)} m²</dd></div></dl>
        <h2>Vos demandes de départ</h2>
        <blockquote>${e.note}</blockquote>
      </aside>
    </div>`}var sl,ll,cl,Ai=te(()=>{ve();Re();gt();Me();je();Mt();Ua();rt();Ie();Ba();sl=[["all","Tout"],["facture","Factures"],["devis","Devis et contrat"],["compte-rendu","Comptes rendus"],["plan","Plans"],["entretien","Réception et entretien"]],ll=(t,e)=>e==="all"||t.type===e||e==="devis"&&t.type==="contrat"||e==="entretien"&&t.type==="réception";cl=()=>{let t=new Date().getMonth();return t<=1||t===11?["Le chauffage assèche","Entre novembre et mars, l’air intérieur descend sous 35 % d’humidité. Le parquet se rétracte et de fins jours apparaissent : c’est normal. Un bol d’eau près des radiateurs ou un humidificateur gardent le bois et les enduits confortables."]:t<=4?["Le printemps, c’est l’huile","Fenêtres ouvertes, c’est le bon moment pour passer l’huile d’entretien sur le parquet et le plan en bois, et pour retourner les tapis."]:t<=8?["Protéger du soleil","Le lin et le cuir pâlissent au soleil direct. Fermez les voilages aux heures chaudes et tournez les coussins."]:["Avant l’hiver","Aspirez les textiles à fond, brossez les velours et vérifiez les joints des zelliges."]}});var Ei={};jn(Ei,{Client:()=>dl,Illus:()=>Mo});function dl({path:t}){let e=$e(),[a,o]=L(!1),[r="",n]=t;pe(()=>{o(!1),window.scrollTo(0,0)},[r]);let i=["c2","c1","c4"],l=[...e.requests.filter(d=>d.status==="nouvelle").map(d=>({id:d.id,name:d.name})),...i.map(d=>e.clients.find(m=>m.id===d)).filter(Boolean),...e.clients.filter(d=>!i.includes(d.id)).sort((d,m)=>d.name.localeCompare(m.name))],c=e.viewer||"c2",h=e.requests.find(d=>d.id===c&&d.status==="acceptee");h&&(c=e.projects.find(d=>d.id===h.projectId)?.clientId||"c2"),l.some(d=>d.id===c)||(c="c2");let p=e.requests.find(d=>d.id===c),v=e.clients.find(d=>d.id===c),f=v?e.projects.filter(d=>d.clientId===v.id):[],u=f.find(d=>d.id===e.viewerProject)||f.find(d=>!["livre","annule"].includes(d.stage))||f[0],$=u?{propositions:e.boards.filter(d=>d.projectId===u.id&&d.status==="envoyee").length,documents:e.docs.filter(d=>d.projectId===u.id&&(d.status==="envoyee"||d.status==="envoye")).length,messages:e.messages.filter(d=>d.projectId===u.id&&!d.readClient).length}:{},y=ul[r]||Ii,C=([d,m,b])=>s`<a key=${d} href=${"#/client"+(d?"/"+d:"")} aria-current=${r===d?"page":null}><${re} name=${b} /><span>${m}</span>${$[d]?s`<i>${$[d]}</i>`:null}</a>`;return s`<div class="client">
    <aside class="c-side">
      <a class="wordmark" href="#/">Studio Vesperal</a>
      <label class="viewer"><span>Vous consultez en tant que</span>
        <${le} value=${c} onChange=${d=>H(m=>{m.viewer=d.target.value,m.viewerProject=null})}>
          ${l.map(d=>s`<option value=${d.id} key=${d.id}>${d.name}</option>`)}
        <//>
      </label>
      ${f.length>1?s`<label class="viewer"><span>Projet</span><${le} value=${u.id} onChange=${d=>H(m=>{m.viewerProject=d.target.value})}>${f.map(d=>s`<option value=${d.id} key=${d.id}>${d.title}</option>`)}<//></label>`:null}
      ${u?s`<nav aria-label="Sections de votre espace">${hn.map(C)}</nav>`:null}
      <p class="c-side-foot">Démonstration : studio et personnes fictifs. <button type="button" onClick=${ra}>Réinitialiser</button></p>
    </aside>
    <main class=${"client-main view-"+(r||"home")} key=${(u?.id||c)+r}>
      ${p?s`<${pl} q=${p} />`:u?s`<${y} db=${e} project=${u} client=${v} arg=${n} />`:s`<${ke} title="Aucun projet pour l’instant">Prenez rendez-vous depuis le site pour ouvrir votre dossier.<//>`}
    </main>
    ${u?s`<nav class="c-bottom" aria-label="Sections principales">
      ${hn.filter(([d])=>Mi.includes(d)).map(C)}
      <button type="button" aria-expanded=${a} onClick=${()=>o(!a)}><${re} name="more" /><span>Plus</span></button>
    </nav>`:null}
    ${a?s`<nav class="c-more" aria-label="Autres sections">${hn.filter(([d])=>!Mi.includes(d)).map(C)}<button type="button" onClick=${ra}>Réinitialiser la démonstration</button></nav>`:null}
  </div>`}function pl({q:t}){return s`<section class="c-pending">
    <figure><${Ue} look=${t.look} hour=${t.hour} room=${Ge({kind:t.kind}).r} w=${1100} h=${620} alt="Votre composition" /></figure>
    <div>
      <h1>Votre demande est arrivée.</h1>
      <p class="big">${Ee(t.date)} à ${xe(t.start)}</p>
      <p>Créneau réservé, en attente de confirmation par le studio. Vos versions apparaîtront ici dès qu’elles seront prêtes.</p>
      <dl class="facts">
        <div><dt>Pièce</dt><dd>${t.room}, ${t.surface} m²</dd></div>
        <div><dt>Budget fournitures</dt><dd>${q(t.budget)}</dd></div>
        <div><dt>Lumière choisie</dt><dd>${Dt(t.hour)}</dd></div>
      </dl>
    </div>
  </section>`}function Mo({illus:t,room:e,w:a=420,h:o=260}){if(t==="plan"||!t)return s`<div class="illus plan-illus"><${Ut} room=${e} /></div>`;let[r,n]=t.split(":");return s`<div class="illus" style=${`background-image:url(${ta(r,n,Math.max(a,o))})`} role="img" aria-label="Gros plan de la matière"></div>`}function Ii({db:t,project:e,client:a}){let o=ri(e),r=e.rooms.find(u=>Pt(t,e,u.id))||e.rooms[0],n=Pt(t,e,r.id),i=ii(t,e),l=t.appointments.filter(u=>u.projectId===e.id&&u.date>=P()&&u.status!=="annule").sort((u,$)=>u.date.localeCompare($.date)||u.start-$.start)[0],c=t.orders.filter(u=>u.projectId===e.id&&u.status!=="livree"&&u.eta).sort((u,$)=>u.eta.localeCompare($.eta))[0],h=t.journal.filter(u=>u.projectId===e.id).sort((u,$)=>$.date.localeCompare(u.date))[0],p=t.messages.filter(u=>u.projectId===e.id&&u.from==="studio").sort((u,$)=>$.at.localeCompare(u.at))[0],v=ko(e),f=oi(t,e);return s`
    <section class="c-hero">
      <figure>${n?s`<${Ue} look=${ut(n)} hour=${n.hour} room=${Ge(r).r} w=${1100} h=${660} alt=${`${r.name}, version ${n.name}`} />`:s`<img src="img/salon-portrait.jpg" alt="" />`}
        <figcaption><h1>${e.title}</h1><p>${n?`${r.name}, telle que nous la composons`:a.address}</p></figcaption>
      </figure>
      <div class="c-state">
        <p class="c-hello">Bonjour ${a.name.replace(/^(Cabinet|Famille|Maison)\s+/,"").split(" ")[0]}.</p>
        <p class="c-sentence">${ni[e.stage]}</p>
        <div class="c-progress" role="img" aria-label=${`Avancement ${f} %`}><b style=${`width:${f}%`}></b></div>
        <ol class="c-stages">${ct.map((u,$)=>s`<li key=${u.id} class=${$<o?"done":$===o?"now":""} aria-current=${$===o?"step":null}>${u.name}</li>`)}</ol>
        <h2>On attend de vous</h2>
        ${i.length?s`<ul class="c-todo">${i.slice(0,3).map(u=>s`<li key=${u.text}><span>${u.text}</span><button class="btn small" onClick=${()=>ae(u.to)}>${u.label}</button></li>`)}</ul>`:s`<p class="muted">Rien pour l’instant : nous avançons.</p>`}
      </div>
    </section>
    <section class="c-grid">
      <article class="c-next">
        <h2>La suite</h2>
        ${l?s`<button type="button" class="c-line" onClick=${()=>ae("#/client/calendrier")}><b>${Ee(l.date)}, ${xe(l.start)}</b><span>${l.title||{visite:"Visite",presentation:"Présentation au studio",chantier:"Visite de chantier",livraison:"Livraison",reception:"Réception",decouverte:"Rendez-vous découverte",autre:"Rendez-vous"}[l.type]} · ${l.place}</span></button>`:s`<p class="muted">Aucun rendez-vous prévu.</p>`}
        ${c?s`<button type="button" class="c-line" onClick=${()=>ae("#/client/calendrier")}><${_e} item=${Da(c)} size=${44} /><span><b>${c.eta<P()?"En retard":`Livraison ${et(c.eta)}`}</b><span>${Na(t,e,c)}</span></span></button>`:null}
        ${p?s`<button type="button" class="c-line" onClick=${()=>ae("#/client/messages")}><span><b>Le studio, ${D(p.at.slice(0,10))}</b><span class="clamp">${p.text}</span></span></button>`:null}
      </article>
      <article class="c-news">
        <h2>Dernière nouvelle du carnet</h2>
        ${h?s`<button type="button" onClick=${()=>ae("#/client/carnet")}>
          <${Mo} illus=${h.illus} room=${e.rooms.find(u=>u.id===h.roomId)||e.rooms[0]} />
          <b>${h.title}</b><span>${Ee(h.date)}. ${h.text}</span></button>`:s`<p class="muted">Le carnet s’ouvre avec le relevé.</p>`}
      </article>
      <article class="c-who">
        <h2>Votre interlocuteur</h2>
        <div class="avatar" style=${`background:${v.color}`}>${v.name.split(" ").map(u=>u[0]).join("")}</div>
        <b>${v.name}</b><span>${v.role}</span>
        <a href=${"tel:"+v.phone.replace(/\s/g,"")}>${v.phone}</a>
        <button class="btn small ghost" onClick=${()=>ae("#/client/messages")}>Écrire</button>
      </article>
    </section>
    ${n?s`<section class="c-board-strip">
      <header><h2>Vos matières</h2><button class="btn small ghost" onClick=${()=>ae("#/client/matieres")}>Ouvrir la planche</button></header>
      <${ia} room=${r} items=${n.items} layout=${n.layout} mood=${new Date().getHours()>=17||new Date().getHours()<8?"soir":"jour"} onPick=${()=>ae("#/client/matieres")} label="Vos matières, posées à plat" />
    </section>`:null}`}var hn,Mi,ul,vn=te(()=>{ve();Re();yo();Me();mt();je();Xt();wt();qa();rt();za();Ie();Ba();bi();wi();Ai();hn=[["","Accueil","home"],["pieces","Mes pièces","folder"],["matieres","Planche","board"],["propositions","Choix","check"],["budget","Budget","money"],["calendrier","Calendrier","calendar"],["carnet","Carnet","eye"],["documents","Documents","copy"],["messages","Messages","chat"],["entretien","Entretien","tag"],["profil","Profil","more"]],Mi=["","matieres","propositions","messages"],ul={"":Ii,pieces:vi,matieres:hi,propositions:$i,budget:xi,calendrier:ki,carnet:Ci,documents:Si,messages:ji,entretien:Li,profil:_i}});function zt(t,e,a){let o=i=>`"${String(i??"").replace(/"/g,'""')}"`,r=new Blob(["\uFEFF"+[e,...a].map(i=>i.map(o).join(";")).join(`
`)],{type:"text/csv;charset=utf-8"}),n=document.createElement("a");n.href=URL.createObjectURL(r),n.download=`vesperal-${t}-${P()}.csv`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}var Ze,at,ya,Io,Be,De,xa,yt=te(()=>{ve();Mt();je();Ze=(t,e)=>t.clients.find(a=>a.id===e?.clientId),at=(t,e)=>t.projects.find(a=>a.id===e),ya=t=>Se.find(e=>e.id===t)||Se[0],Io={decouverte:"Découverte",visite:"Visite",presentation:"Présentation",chantier:"Chantier",livraison:"Livraison",reception:"Réception",autre:"Atelier et studio"},Be=({id:t,name:e})=>{let a=ya(t);return s`<span class="who" style=${`--c:${a.color}`} title=${a.name}><i>${mo(a.name)}</i>${e?s`<span>${a.name.split(" ")[0]}</span>`:null}</span>`};De=t=>(t/100).toFixed(2).replace(".",","),xa=({tabs:t,tab:e,onTab:a,label:o})=>s`<div class="tabs" role="tablist" aria-label=${o}>
  ${t.map(([r,n,i])=>s`<button type="button" role="tab" key=${r} aria-selected=${e===r} onClick=${()=>a(r)}>${n}${i?s`<i>${i}</i>`:null}</button>`)}
</div>`});function ml(t){let e=[],a=P();for(let o of t.requests.filter(r=>r.status==="nouvelle"))e.push({key:o.id,urgency:0,kind:"Demande",title:`${o.name} : ${o.room.toLowerCase()} de ${o.surface} m²`,sub:`Rendez-vous demandé ${D(o.date)} à ${xe(o.start)}, budget ${q(o.budget)}`,to:"#/gestion/demandes/"+o.id,action:"Confirmer",run:()=>{let r=Co(o.id);N("Demande acceptée, projet ouvert",r.undo),ae("#/gestion/projets/"+r.result)}});for(let o of t.projects){let r=Ze(t,o),n=t.messages.filter(c=>c.projectId===o.id&&!c.readStudio);n.length&&e.push({key:"m"+o.id,urgency:1,kind:"Message",title:`${r.name} : ${n.at(-1).text}`,sub:o.title,to:`#/gestion/projets/${o.id}/echanges`,action:"Répondre"});let i=t.boards.find(c=>c.projectId===o.id&&c.status==="envoyee"&&c.remarked);i&&e.push({key:"r"+i.id,urgency:.5,kind:"Retour",title:`${r.name} a annoté la version ${i.name}`,sub:o.title,to:"#/gestion/planche/"+i.id,action:"Voir les remarques"});let l=t.orders.filter(c=>c.projectId===o.id&&c.status==="a_commander");l.length&&e.push({key:"o"+o.id,urgency:2,kind:"Achats",title:`${Lt(l.length,"ligne")} à commander, ${o.title}`,sub:`Achat ${q(oe(l,c=>c.buy))} HT`,to:"#/gestion/achats",action:"Commander"})}for(let o of t.orders.filter(vt))e.push({key:"l"+o.id,urgency:0,kind:"Retard",title:`${ie[o.itemId].name}, attendu depuis ${st(o.eta,a)} jours`,sub:`${It[ie[o.itemId].supplier].name} · ${at(t,o.projectId).title}`,to:"#/gestion/achats/"+o.id,action:"Suivre"});for(let o of t.orders.filter(r=>r.issue?.status==="ouvert"))e.push({key:"i"+o.id,urgency:0,kind:"Litige",title:o.issue.text,sub:`${It[ie[o.itemId].supplier].name} · ${at(t,o.projectId).title}`,to:"#/gestion/achats/"+o.id,action:"Ouvrir"});for(let o of t.docs.filter(Ke))e.push({key:o.id,urgency:1,kind:"Impayé",title:`Facture ${o.number}, ${V(Ce(o))}`,sub:`${Ze(t,at(t,o.projectId)).name}, échéance du ${D(o.due)}`,to:"#/gestion/honoraires/"+o.id,action:"Relancer"});for(let o of t.artisans.filter(r=>r.insurance<he(a,30)))e.push({key:o.id,urgency:2,kind:"Assurance",title:`${o.name} : décennale ${o.insurance<a?"expirée":"bientôt échue"}`,sub:`${o.trade}, échéance ${D(o.insurance)}`,to:"#/gestion/artisans/"+o.id,action:"Voir"});return e.sort((o,r)=>o.urgency-r.urgency)}function $n(){let t=$e(),e=ml(t),[a,o]=L(!1),r=P(),n=480,i=660,l=t.appointments.filter(m=>m.date===r&&m.status!=="annule"),c=t.appointments.filter(m=>m.date>r&&m.status!=="annule"&&m.type!=="autre").sort((m,b)=>m.date.localeCompare(b.date)||m.start-b.start).slice(0,6),h=r.slice(0,4),p=$o(t),v=oe(t.docs.flatMap(m=>m.payments||[]).filter(m=>m.date.startsWith(h)),m=>m.amount),f=t.docs.filter(m=>m.kind==="facture"),u=t.tasks.filter(m=>!m.done&&m.due<=he(r,2)).sort((m,b)=>m.due.localeCompare(b.due)),$=t.projects.filter(Vt),y=m=>m.title||Io[m.type],C=m=>Ze(t,at(t,m.projectId))?.name||m.place,d=m=>H(b=>{let x=b.tasks.find(g=>g.id===m.id);x.done=!x.done});return s`
    <div class="view-head"><div><h1>${Ee(r).replace(/^./,m=>m.toUpperCase())}</h1><p>${e.length?`${Lt(e.length,"chose")} à traiter, ${Lt(l.length,"rendez-vous","rendez-vous")} aujourd’hui`:"Tout est à jour."}</p></div>
      <button class="btn ghost" onClick=${()=>ae("#/gestion/agenda")}>Ouvrir l’agenda</button></div>

    <section class="panel day-board" aria-label="La journée de l’équipe">
      <div class="day-hours" aria-hidden="true">${Array.from({length:11},(m,b)=>s`<span key=${b} style=${`left:${b*60/i*100}%`}>${8+b} h</span>`)}</div>
      ${Se.map(m=>s`<div class="day-row" key=${m.id}>
        <${Be} id=${m.id} name />
        <div class="day-track">${l.filter(b=>b.who===m.id).sort((b,x)=>b.start-x.start).map(b=>s`<a key=${b.id} href=${b.projectId?"#/gestion/projets/"+b.projectId:"#/gestion/agenda"} style=${`left:${(b.start-n)/i*100}%;width:${b.duration/i*100}%;--c:${m.color}`} title=${`${xe(b.start)} ${y(b)}, ${C(b)}`}>
          <b>${xe(b.start)} ${y(b)}</b><span>${C(b)}</span></a>`)}
          ${l.some(b=>b.who===m.id)?null:s`<em>${m.days.includes(new Date().getDay())?"Au studio":"Absent"}</em>`}</div>
      </div>`)}
    </section>

    <div class="today">
      <section class="panel todo-panel" aria-label="À traiter">
        <h2>À traiter</h2>
        ${e.length?s`<ul class="tasks">
          ${(a?e:e.slice(0,10)).map(m=>s`<li key=${m.key}>
            <span class=${"task-kind k-"+Math.floor(m.urgency)}>${m.kind}</span>
            <a href=${m.to} class="task-text"><b>${m.title}</b><span>${m.sub}</span></a>
            <button class=${"btn small"+(m.urgency<1?"":" ghost")} onClick=${()=>m.run?m.run():ae(m.to)}>${m.action}</button>
          </li>`)}
        </ul>${e.length>10?s`<p class="pad"><button type="button" class="btn ghost small" onClick=${()=>o(!a)}>${a?"Réduire":`Voir les ${e.length-10} autres`}</button></p>`:null}`:s`<${ke} title="Rien à traiter">Les nouvelles demandes, les retours clients et les retards arrivent ici.<//>`}
      </section>

      <div class="today-side">
        <section class="panel pad">
          <h2>Cette semaine et après</h2>
          <ul class="day-list">${c.map(m=>s`<li key=${m.id}><time>${D(m.date)}<br />${xe(m.start)}</time><div><b>${y(m)}</b><span>${C(m)}</span></div><${Be} id=${m.who} /></li>`)}</ul>
        </section>
        <section class="panel pad">
          <h2>Tâches à échéance</h2>
          <ul class="checklist">${u.map(m=>s`<li key=${m.id}><label><input type="checkbox" checked=${m.done} onChange=${()=>d(m)} /><span>${m.title}<em class=${m.due<r?"bad":""}>${at(t,m.projectId)?.title||"Studio"} · ${et(m.due)}</em></span></label><${Be} id=${m.who} /></li>`)}</ul>
          ${u.length?null:s`<p class="muted">Aucune tâche urgente.</p>`}
        </section>
      </div>
    </div>

    <div class="today-bottom">
      <section class="panel pad">
        <header><h2>Encaissements</h2><a href="#/gestion/pilotage">Pilotage</a></header>
        <dl class="kv inline-kv">
          <div><dt>Encaissé en ${h}</dt><dd>${q(v)}</dd></div>
          <div><dt>À encaisser</dt><dd>${q(oe(f,Ce))}</dd></div>
          <div><dt>En retard</dt><dd class=${f.some(Ke)?"bad":""}>${q(oe(f.filter(Ke),Ce))}</dd></div>
        </dl>
        <${Ao} data=${p} onPick=${()=>ae("#/gestion/pilotage")} />
      </section>
      <section class="panel pad">
        <header><h2>Projets en cours</h2><a href="#/gestion/projets">Tous</a></header>
        <${qt} rows=${ct.slice(0,5).map(m=>{let b=$.filter(x=>x.stage===m.id).length;return[m.name,b,String(b),"#/gestion/projets"]})} onPick=${ae} />
      </section>
      <section class="panel pad">
        <header><h2>Dernières nouvelles</h2></header>
        <ul class="feed">${[...t.events].sort((m,b)=>b.at.localeCompare(m.at)).slice(0,7).map(m=>s`<li key=${m.id} class=${m.who}><time>${et(m.at.slice(0,10))}</time><a href=${m.projectId?"#/gestion/projets/"+m.projectId:"#/gestion/demandes"}>${m.text}<span>${at(t,m.projectId)?.title||""}</span></a></li>`)}</ul>
      </section>
    </div>`}var Ti=te(()=>{ve();Re();gt();Me();Ye();Mt();je();Ie();Wa();yt()});function Ri({id:t}){let e=$e(),[a,o]=L(t?"toutes":"nouvelle"),[r,n]=L(t),i=e.requests.filter(u=>a==="toutes"||u.status===a),l=i.find(u=>u.id===r)||i[0],c=()=>{let u=Co(l.id);N("Demande acceptée, projet ouvert",u.undo),ae("#/gestion/projets/"+u.result)},h=async()=>{await dt({title:"Écarter cette demande ?",text:`Le créneau du ${D(l.date)} sera libéré.`,action:"Écarter"})&&N("Demande écartée",li(l.id).undo)},p=l&&{kind:l.kind||"salon",floor:l.surface,wall:Math.round(l.surface*1.3),window:3,run:3.6},v=l&&Oe(e,{items:_t(l.look,p.kind),qty:{}},p),f=e.requests.filter(u=>u.createdAt>new Date(Date.now()-90*864e5).toISOString());return s`
    <div class="view-head"><div><h1>Demandes</h1><p>${f.length} reçues sur trois mois, ${f.filter(u=>u.status==="acceptee").length} devenues des projets</p></div>
      <div class="seg seg-small" role="radiogroup" aria-label="Demandes affichées">${fl.map(([u,$])=>s`<button role="radio" key=${u} aria-checked=${a===u} onClick=${()=>{o(u),n(null)}}>${$}</button>`)}</div></div>
    ${l?s`
    <div class="split-view">
      <ul class="split-list panel">${i.map(u=>s`<li key=${u.id}><button type="button" aria-current=${u.id===l.id?"true":null} onClick=${()=>n(u.id)}>
        <b>${u.name}</b><span>${u.room}, ${u.surface} m² · ${u.city}</span><em>${et(u.createdAt.slice(0,10))}</em><${be} value=${u.status} /></button></li>`)}</ul>
      <article class="split-detail panel">
        <figure class="req-shot"><${Ue} look=${l.look} hour=${l.hour} room=${Ge(p).r} w=${1100} h=${600} alt=${"Composition choisie par "+l.name} />
          <figcaption>Composition choisie sur le site, éclairée à ${Dt(l.hour)}</figcaption></figure>
        <div class="req-body">
          <div class="req-main">
            <h2>${l.name}</h2>
            <p><a href=${"mailto:"+l.email}>${l.email}</a> · <a href=${"tel:"+l.phone.replace(/\s/g,"")}>${l.phone}</a></p>
            <blockquote>${l.message||"Sans message."}</blockquote>
            <dl class="facts">
              <div><dt>Créneau demandé</dt><dd>${l.date?`${Ee(l.date)} à ${xe(l.start)}`:"Aucun"}</dd></div>
              <div><dt>Budget annoncé</dt><dd>${q(l.budget)}</dd></div>
              <div><dt>Coût de sa composition</dt><dd class=${v.ttc>l.budget?"bad":""}>${q(v.ttc)}</dd></div>
              <div><dt>Honoraires estimés</dt><dd>${q(lt(l.surface*e.settings.rates.complet))}</dd></div>
            </dl>
            ${l.status==="nouvelle"?s`<div class="row"><button class="btn" onClick=${c}>Accepter et ouvrir le projet</button><button class="btn ghost" onClick=${h}>Écarter</button></div>`:l.status==="acceptee"?s`<div class="row"><button class="btn ghost" onClick=${()=>ae("#/gestion/projets/"+l.projectId)}>Ouvrir le projet</button></div>`:s`<p class="banner">${l.reason||"Demande écartée."}</p>`}
          </div>
          <ul class="pick-list">${Ot(p).filter(u=>v.lines.some($=>$.slot===u)).map(u=>{let $=v.lines.find(y=>y.slot===u);return s`<li key=${u}><${_e} item=${$.item} size=${44} /><div><b>${Pe(p,u)}</b><span>${$.item.name}</span></div></li>`})}</ul>
        </div>
      </article>
    </div>`:s`<${ke} title="Aucune demande ici">Les formulaires envoyés depuis le site arrivent dans cette liste.<//>`}`}var fl,Pi=te(()=>{ve();Re();gt();Me();mt();Ye();je();Xt();wt();rt();Ie();fl=[["nouvelle","Nouvelles"],["acceptee","Acceptées"],["ecartee","Écartées"],["toutes","Toutes"]]});function qi(){let t=$e(),[e,a]=L(""),[o,r]=L("actifs"),[n,i]=L(""),[l,c]=L("liste"),[h,p]=L(["createdAt",-1]),[v,f]=L(!1),[u,$]=L(null),y=g=>(!n||g.lead===n)&&`${g.title} ${Ze(t,g).name} ${g.rooms.map(I=>I.name).join(" ")} ${Ze(t,g).address}`.toLowerCase().includes(e.trim().toLowerCase()),C={title:g=>g.title,stage:g=>ct.findIndex(I=>I.id===g.stage),budget:g=>g.budget,validated:g=>bt(t,g).validated,margin:g=>Ft(t,g).margin,createdAt:g=>g.createdAt},d=t.projects.filter(g=>hl[o](g)&&y(g)).sort((g,I)=>{let S=C[h[0]](g),k=C[h[0]](I);return(S>k?1:S<k?-1:0)*h[1]}),m=(g,I,S)=>s`<th class=${S?"r":""} aria-sort=${h[0]===g?h[1]>0?"ascending":"descending":"none"}><button type="button" onClick=${()=>p([g,h[0]===g?-h[1]:S?-1:1])}>${I}${h[0]===g?h[1]>0?" ↑":" ↓":""}</button></th>`,b=(g,I)=>{let S=t.projects.find(k=>k.id===g);!S||S.stage===I||N(`${S.title} : ${$t(I)}`,wo(g,I).undo)},x=()=>zt("projets",["Projet","Client","Étape","Ouvert le","Budget TTC","Validé TTC","Marge studio HT"],d.map(g=>[g.title,Ze(t,g).name,$t(g.stage),g.createdAt,De(g.budget),De(bt(t,g).validated),De(Ft(t,g).margin)]));return s`
    <div class="view-head"><div><h1>Projets</h1><p>${t.projects.filter(Vt).length} en cours, ${t.projects.filter(g=>g.stage==="livre").length} livrés</p></div>
      <div class="row"><button class="btn ghost" onClick=${x}>Exporter</button><button class="btn" onClick=${()=>f(!0)}><${re} name="plus" /> Nouveau projet</button></div></div>
    <div class="toolbar">
      <label class="search"><${re} name="search" /><input type="search" placeholder="Nom, client, pièce ou adresse" aria-label="Chercher dans les projets" value=${e} onInput=${g=>a(g.target.value)} /></label>
      <div class="seg seg-small" role="radiogroup" aria-label="Périmètre">${vl.map(([g,I])=>s`<button role="radio" key=${g} aria-checked=${o===g} onClick=${()=>r(g)}>${I}</button>`)}</div>
      <${le} aria-label="Responsable" value=${n} onChange=${g=>i(g.target.value)}><option value="">Toute l’équipe</option>${Se.slice(0,2).map(g=>s`<option value=${g.id} key=${g.id}>${g.name}</option>`)}<//>
      <div class="seg seg-small" role="radiogroup" aria-label="Présentation">
        <button role="radio" aria-checked=${l==="liste"} onClick=${()=>c("liste")}>Liste</button>
        <button role="radio" aria-checked=${l==="etapes"} onClick=${()=>{c("etapes"),r("tous")}}>Par étape</button>
      </div>
    </div>
    ${d.length?l==="liste"?s`<div class="panel table-wrap"><table class="grid projects">
      <thead><tr>${m("title","Projet")}${m("stage","Étape")}<th>Suivi par</th>${m("budget","Budget",!0)}${m("validated","Validé",!0)}${m("margin","Marge studio",!0)}<th>Prochain rendez-vous</th></tr></thead>
      <tbody>${d.map(g=>{let I=bt(t,g),S=t.appointments.filter(G=>G.projectId===g.id&&G.date>=P()).sort((G,Z)=>G.date.localeCompare(Z.date))[0],k=t.boards.find(G=>G.projectId===g.id&&G.status!=="ecartee"),z=Ft(t,g);return s`<tr key=${g.id} onClick=${()=>ae("#/gestion/projets/"+g.id)}>
          <td data-th="Projet"><a href=${"#/gestion/projets/"+g.id} onClick=${G=>G.stopPropagation()}>
            <span class="thumb">${k?["sol","mur","canape","fauteuil","table"].map(G=>k.items[G]).filter(Boolean).slice(0,3).map(G=>s`<i key=${G} style=${`background-image:url(${Ia(ie[G],112)})`}></i>`):null}</span>
            <span><b>${g.title}</b><em>${Ze(t,g).name} · ${g.rooms.map(G=>G.name).join(", ")}</em></span></a></td>
          <td data-th="Étape"><${be} value=${g.pause?"brouillon":g.stage} label=${g.pause?"En pause":$t(g.stage)} /></td>
          <td data-th="Suivi par"><${Be} id=${g.lead} name /></td>
          <td data-th="Budget" class="r">${q(g.budget)}</td>
          <td data-th="Validé" class=${"r"+(I.validated>g.budget?" bad":"")}>${I.validated?q(I.validated):"–"}</td>
          <td data-th="Marge" class="r">${z.fees||z.goods?q(z.margin):"–"}</td>
          <td data-th="Rendez-vous">${S?D(S.date):"–"}</td>
        </tr>`})}</tbody>
    </table></div>`:s`<div class="kanban">
      ${ct.map(g=>s`<section key=${g.id} class=${u===g.id?"over":""} aria-label=${g.name}
        onDragOver=${I=>{I.preventDefault(),$(g.id)}} onDragLeave=${()=>$(null)}
        onDrop=${I=>{I.preventDefault(),$(null),b(I.dataTransfer.getData("text/plain"),g.id)}}>
        <h2>${g.name}<span>${d.filter(I=>I.stage===g.id).length}</span></h2>
        ${d.filter(I=>I.stage===g.id).slice(0,6).map(I=>s`<article key=${I.id} draggable="true" onDragStart=${S=>S.dataTransfer.setData("text/plain",I.id)}>
          <a href=${"#/gestion/projets/"+I.id}><b>${I.title}</b><span>${Ze(t,I).name}</span></a>
          <${le} aria-label=${"Étape de "+I.title} value=${I.stage} onChange=${S=>b(I.id,S.target.value)}>${ct.map(S=>s`<option value=${S.id} key=${S.id}>${S.name}</option>`)}<//>
        </article>`)}
        ${d.filter(I=>I.stage===g.id).length>6?s`<button type="button" class="chip" onClick=${()=>{c("liste"),r(g.id==="livre"?"livre":"actifs")}}>${d.filter(I=>I.stage===g.id).length-6} autres</button>`:null}
      </section>`)}
    </div>`:s`<${ke} title="Aucun projet ne correspond">Modifiez la recherche ou le filtre.<//>`}
    ${v?s`<${$l} db=${t} onClose=${()=>f(!1)} />`:null}`}function $l({db:t,onClose:e}){let[a,o]=L(""),r=We({name:"",email:"",phone:"",title:"",kind:"salon",floor:"25",budget:"15000"},{name:i=>a||i.trim()?"":"Indiquez le nom du client.",email:i=>a?"":va(i),phone:i=>a?"":ha(i),title:qe("un titre"),floor:i=>Number(i)>=4&&Number(i)<=600?"":"Entre 4 et 600 m².",budget:i=>Number(i)>=1e3?"":"Au moins 1 000 €."});return s`<${Te} title="Nouveau projet" onClose=${e}>
    <form onSubmit=${i=>{if(i.preventDefault(),!r.check())return;let l=r.v,c=H(h=>{let p=a;p||(p=ye(h,"c"),h.clients.push({id:p,name:l.name.trim(),email:l.email.trim(),phone:l.phone.trim(),address:"Adresse à compléter"}));let v=ye(h,"p"),f=ye(h,"r");return h.projects.push({id:v,clientId:p,title:l.title.trim(),type:"",stage:"conception",offer:"complet",lead:"ar",budget:Math.round(Number(l.budget)*100),createdAt:P(),note:"",visit:"",notes:[],rooms:[{id:f,name:Nt[l.kind].label,kind:l.kind,floor:Number(l.floor),wall:Math.round(Number(l.floor)*1.3),window:3,run:l.kind==="cuisine"?3.6:0}]}),ze(h,v,"Projet créé"),v});N("Projet créé",c.undo),e(),ae("#/gestion/projets/"+c.result)}} novalidate>
      <div class="fields">
        <${U} label="Client" wide><${le} value=${a} onChange=${i=>o(i.target.value)}><option value="">Nouveau client</option>${t.clients.map(i=>s`<option value=${i.id} key=${i.id}>${i.name}</option>`)}<//><//>
        ${a?null:s`
          <${U} label="Nom du client" error=${r.errors.name} wide><input type="text" ...${r.bind("name")} /><//>
          <${U} label="Adresse électronique" error=${r.errors.email}><input type="email" ...${r.bind("email")} /><//>
          <${U} label="Téléphone" error=${r.errors.phone}><input type="tel" ...${r.bind("phone")} /><//>`}
        <${U} label="Titre du projet" error=${r.errors.title} wide><input type="text" ...${r.bind("title")} /><//>
        <${U} label="Première pièce"><${le} ...${r.bind("kind")}>${Object.entries(Nt).map(([i,l])=>s`<option key=${i} value=${i}>${l.label}</option>`)}<//><//>
        <${U} label="Surface (m²)" error=${r.errors.floor}><input type="number" ...${r.bind("floor")} /><//>
        <${U} label="Budget fournitures (€ TTC)" error=${r.errors.budget} wide><input type="number" step="500" ...${r.bind("budget")} /><//>
      </div>
      <div class="modal-actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Créer le projet</button></div>
    </form>
  <//>`}var vl,hl,zi=te(()=>{ve();Re();gt();Me();mt();Ye();Mt();je();rt();Ie();yt();vl=[["actifs","En cours"],["livre","Livrés"],["pause","En pause"],["annule","Annulés"],["tous","Tous"]],hl={actifs:Vt,livre:t=>t.stage==="livre",pause:t=>t.pause,annule:t=>t.stage==="annule",tous:()=>!0}});function Ni({id:t,tab:e}){let a=$e(),[o,r]=L(e||"resume");pe(()=>{e&&r(e)},[e]);let n=a.projects.find(y=>y.id===t);if(!n)return s`<${ke} title="Ce projet n’existe plus"><a href="#/gestion/projets">Retour aux projets</a><//>`;let i=Ze(a,n),l=bt(a,n),c=Ft(a,n),h=a.messages.filter(y=>y.projectId===t&&!y.readStudio).length,p=a.orders.filter(y=>y.projectId===t),v=a.boards.find(y=>y.projectId===t&&y.status==="validee")||a.boards.find(y=>y.projectId===t&&y.status!=="ecartee"),f=async()=>{if(!await dt({title:"Supprimer ce projet ?",text:`${n.title} : versions, achats, rendez-vous et documents liés seront retirés. Vous pourrez annuler juste après.`}))return;let y=H(C=>{C.projects=C.projects.filter(d=>d.id!==t);for(let d of["boards","orders","appointments","docs","messages","events","threads","journal","lots","time","tasks"])C[d]=C[d].filter(m=>m.projectId!==t)});N("Projet supprimé",y.undo),ae("#/gestion/projets")},u=[["resume","Résumé"],["releve","Relevé"],["chiffrage","Chiffrage"],["achats","Achats",p.filter(y=>y.status==="a_commander").length],["chantier","Chantier"],["echanges","Échanges",h],["honoraires","Honoraires",a.docs.filter(y=>y.projectId===t&&Ke(y)).length],["journal","Notes et journal"]],$={resume:Di,releve:bl,chiffrage:gl,achats:yl,chantier:xl,echanges:Cl,honoraires:wl,journal:Sl}[o]||Di;return s`
    <a class="back" href="#/gestion/projets"><${re} name="left" /> Projets</a>
    <header class="file-head">
      <div class="file-cover">${v?s`<${Ue} look=${ut(v)} hour=${v.hour} room=${Ge(n.rooms.find(y=>y.id===v.roomId)).r} w=${520} h=${340} alt="" />`:null}</div>
      <div class="file-title"><h1>${n.title}</h1><p><a href=${"#/gestion/clients/"+i.id}>${i.name}</a> · ${i.address}</p><p class="muted">${n.type||""}${n.pause?" · en pause":""}</p>
        <div class="row"><label class="inline">Étape<${le} value=${n.stage} onChange=${y=>N(`Étape : ${$t(y.target.value)}`,wo(t,y.target.value).undo)}>${[...ct,...n.stage==="annule"?[{id:"annule",name:"Annulé"}]:[]].map(y=>s`<option value=${y.id} key=${y.id}>${y.name}</option>`)}<//></label>
          <button class="btn ghost small" onClick=${()=>{H(y=>{y.viewer=i.id,y.viewerProject=t}),ae("#/client")}}><${re} name="eye" /> Voir comme le client</button>
          <button class="icon-btn" aria-label="Supprimer le projet" onClick=${f}><${re} name="trash" /></button></div></div>
      <dl class="file-figures">
        <div><dt>Budget client</dt><dd>${q(n.budget)}</dd></div>
        <div><dt>Validé</dt><dd class=${l.validated>n.budget?"bad":""}>${q(l.validated)}</dd></div>
        <div><dt>Marge du studio</dt><dd>${q(c.margin)}<small>${c.fees||c.goods?Math.round(c.rate*100)+" %":""}</small></dd></div>
        <div><dt>Temps passé</dt><dd>${ue(c.hours)} h</dd></div>
        <div><dt>Reste à encaisser</dt><dd>${q(c.due)}</dd></div>
      </dl>
    </header>
    <ol class="file-stages">${ct.map((y,C)=>{let d=ct.findIndex(m=>m.id===n.stage);return s`<li key=${y.id} class=${C<d?"done":C===d?"now":""}>${y.name}</li>`})}</ol>
    <${xa} label="Parties du dossier" tabs=${u} tab=${o} onTab=${r} />
    <${$} db=${a} p=${n} c=${i} />`}function Di({db:t,p:e,c:a}){let[o,r]=L(null),n=t.appointments.filter(c=>c.projectId===e.id&&c.date>=P()).sort((c,h)=>c.date.localeCompare(h.date)).slice(0,4),i=t.tasks.filter(c=>c.projectId===e.id&&!c.done),l=c=>{let h=H(p=>{let v=ye(p,"b"),f=String.fromCharCode(65+p.boards.filter(u=>u.roomId===c.id).length);return p.boards.push({id:v,projectId:e.id,roomId:c.id,name:f,items:_t(xt,c.kind),qty:{},status:"brouillon",sentAt:null,decidedAt:null,note:"",hour:17,feedback:{}}),v});N("Nouvelle planche",h.undo),ae("#/gestion/planche/"+h.result)};return s`<div class="file-grid">
    <div class="rooms">
      ${e.rooms.map(c=>{let h=t.boards.filter(v=>v.projectId===e.id&&v.roomId===c.id).sort((v,f)=>v.name.localeCompare(f.name)),p=h.find(v=>v.status==="validee")||h.find(v=>v.status==="envoyee")||h[0];return s`<article class="panel room" key=${c.id}>
          ${p?s`<a href=${"#/gestion/planche/"+p.id} class="room-shot"><${Ue} look=${ut(p)} hour=${p.hour} room=${Ge(c).r} w=${760} h=${480} alt=${`${c.name}, version ${p.name}`} /></a>`:null}
          <header><h2>${c.name}</h2><p>${ue(c.floor)} m² au sol, ${ue(c.wall)} m² de murs</p><button class="chip" onClick=${()=>r(c)}>Modifier</button></header>
          <ul class="versions">
            ${h.map(v=>s`<li key=${v.id}><a href=${"#/gestion/planche/"+v.id}><b>Version ${v.name}</b><span>${q(Oe(t,v,c).ttc)} TTC</span><${be} value=${v.status} /></a></li>`)}
          </ul>
          <button class="btn ghost small" onClick=${()=>l(c)}><${re} name="plus" /> Nouvelle version</button>
        </article>`})}
      <button class="room-add" onClick=${()=>r({})}><${re} name="plus" /> Ajouter une pièce</button>
    </div>
    <aside class="file-side">
      <section class="panel pad"><h2>La demande</h2><blockquote>${e.note||"Aucune consigne notée."}</blockquote>
        <p><${Be} id=${e.lead} name /> · mission ${e.offer==="complet"?"complète":"de conseil"} · ouvert le ${D(e.createdAt)} ${e.createdAt.slice(0,4)}</p>
        <p><a href=${"mailto:"+a.email}>${a.email}</a><br /><a href=${"tel:"+a.phone.replace(/\s/g,"")}>${a.phone}</a></p>
        ${a.prefs?s`<p class="banner">Préfère : ${a.prefs.contact}, ${a.prefs.moment==="soir"?"en fin de journée":a.prefs.moment==="midi"?"à midi":"le matin"}. ${a.prefs.note}</p>`:null}</section>
      <section class="panel pad"><h2>Prochaines étapes</h2>
        ${n.length?s`<ul class="day-list">${n.map(c=>s`<li key=${c.id}><time>${D(c.date)}<br />${xe(c.start)}</time><div><b>${c.title||Io[c.type]}</b><span>${c.place}</span></div><${Be} id=${c.who} /></li>`)}</ul>`:s`<p class="muted">Aucun rendez-vous à venir.</p>`}
        ${i.length?s`<ul class="checklist">${i.map(c=>s`<li key=${c.id}><label><input type="checkbox" onChange=${()=>H(h=>{h.tasks.find(p=>p.id===c.id).done=!0})} /><span>${c.title}<em class=${c.due<P()?"bad":""}>${et(c.due)}</em></span></label><${Be} id=${c.who} /></li>`)}</ul>`:null}
      </section>
    </aside>
    ${o?s`<${jl} p=${e} room=${o} onClose=${()=>r(null)} />`:null}
  </div>`}function bl({db:t,p:e}){return s`<section class="panel pad survey-note"><h2>Constats du relevé</h2><p>${e.visit||"Le relevé n’a pas encore été fait."}</p></section>
    <div class="survey">${e.rooms.map(a=>s`<article class="panel pad" key=${a.id}>
      <h2>${a.name}</h2><${Ut} room=${a} />
      <dl class="kv"><div><dt>Type</dt><dd>${Ge(a).label}</dd></div><div><dt>Sol</dt><dd>${ue(a.floor)} m²</dd></div><div><dt>Murs à traiter</dt><dd>${ue(a.wall)} m²</dd></div><div><dt>Baie</dt><dd>${ue(a.window)} m</dd></div>${a.kind==="cuisine"?s`<div><dt>Linéaire</dt><dd>${ue(a.run)} m</dd></div>`:null}</dl>
    </article>`)}</div>`}function gl({db:t,p:e}){let a=t.boards.filter(o=>o.projectId===e.id&&o.status!=="ecartee");return a.length?s`${a.map(o=>{let r=e.rooms.find(i=>i.id===o.roomId),n=Oe(t,o,r);return s`<section class="panel costing" key=${o.id}>
    <header><h2>${r.name}, version ${o.name}</h2><${be} value=${o.status} /><button class="chip" onClick=${()=>ae("#/gestion/planche/"+o.id)}>Ouvrir la planche</button></header>
    <div class="table-wrap"><table class="grid compact"><thead><tr><th>Poste</th><th>Référence</th><th>Maison</th><th class="r">Quantité</th><th class="r">Achat HT</th><th class="r">Vente HT</th><th class="r">Marge</th></tr></thead>
      <tbody>${n.lines.map(i=>s`<tr key=${i.slot}><td data-th="Poste">${Pe(r,i.slot)}</td><td data-th="Référence"><div class="ref-cell"><${_e} item=${i.item} size=${34} /><span><b>${i.item.name}</b></span></div></td><td data-th="Maison">${It[i.item.supplier].name}</td><td data-th="Quantité" class="r">${ue(i.qty)} ${i.item.unit==="pièce"?"u.":i.item.unit}</td><td data-th="Achat HT" class="r">${V(i.buy)}</td><td data-th="Vente HT" class="r">${V(i.sale)}</td><td data-th="Marge" class="r">${V(i.sale-i.buy)}</td></tr>`)}</tbody>
      <tfoot><tr><th colspan="4">Total HT · ${q(n.ttc)} TTC · délai le plus long ${n.lead} jours</th><td class="r">${V(n.buy)}</td><td class="r">${V(n.ht)}</td><td class="r">${V(n.margin)}</td></tr></tfoot></table></div>
  </section>`})}`:s`<${ke} title="Rien à chiffrer">Composez une première planche depuis le résumé.<//>`}function yl({db:t,p:e}){let a=t.orders.filter(n=>n.projectId===e.id),o=bt(t,e),r=Math.max(o.planned,o.validated,1);return s`<div class="file-grid">
    <section class="panel table-wrap">${a.length?s`<table class="grid compact"><thead><tr><th>Référence</th><th>Bon</th><th>État</th><th>Livraison</th><th class="r">Vente HT</th></tr></thead>
      <tbody>${a.map(n=>s`<tr key=${n.id} onClick=${()=>ae("#/gestion/achats/"+n.id)}><td data-th="Référence"><div class="ref-cell"><${_e} item=${ie[n.itemId]} size=${34} /><span><b><a href=${"#/gestion/achats/"+n.id}>${ie[n.itemId].name}</a></b><em>${e.rooms.find(i=>i.id===n.roomId)?.name}</em></span></div></td><td data-th="Bon">${n.po||"–"}</td><td data-th="État"><${be} value=${vt(n)?"retard":n.status} /></td><td data-th="Livraison">${n.deliveredAt?D(n.deliveredAt):n.eta?D(n.eta):"–"}</td><td data-th="Vente HT" class="r">${V(n.sale)}</td></tr>`)}</tbody></table>`:s`<p class="muted pad">Aucun achat : la liste se remplit quand le client valide une version.</p>`}</section>
    <aside class="file-side"><section class="panel pad"><h2>Budget fournitures TTC</h2>
      <ul class="bars">${[["Prévu",o.planned],["Validé",o.validated],["Engagé",o.engaged],["Livré",o.delivered]].map(([n,i])=>s`<li key=${n}><span>${n}</span><i><b style=${`width:${i/r*100}%`}></b></i><strong>${q(i)}</strong></li>`)}</ul>
      <p class=${o.left<0?"bad":"muted"}>${o.left>=0?`Reste ${q(o.left)} sur l’enveloppe.`:`Dépassement de ${q(-o.left)}.`}</p></section></aside>
  </div>`}function xl({db:t,p:e}){let a=t.lots.filter(u=>u.projectId===e.id).sort((u,$)=>u.start.localeCompare($.start)),[o,r]=L(!1),n=t.journal.filter(u=>u.projectId===e.id).sort((u,$)=>$.date.localeCompare(u.date)),[i,l]=L(""),c=u=>{if(u.preventDefault(),!i.trim())return;let $=H(y=>{y.journal.push({id:ye(y,"j"),projectId:e.id,roomId:e.rooms[0].id,date:P(),title:"Passage sur le chantier",text:i.trim(),illus:"plan",by:"nb"})});N("Publié dans le carnet du client",$.undo),l("")},h=a[0]?.start,p=a.reduce((u,$)=>$.end>u?$.end:u,h||""),v=h?Math.max(1,(new Date(p)-new Date(h))/864e5+1):1,f=u=>(new Date(u)-new Date(h))/864e5/v*100;return s`<section class="panel pad">
      <header class="pad-head"><h2>Planning des artisans</h2><button class="btn small ghost" onClick=${()=>r(!0)}><${re} name="plus" /> Intervention</button></header>
      ${a.length?s`<div class="gantt">${a.map(u=>{let $=t.artisans.find(y=>y.id===u.artisanId);return s`<div class="gantt-row" key=${u.id}>
        <a href=${"#/gestion/artisans/"+$.id}><b>${u.label}</b><span>${$.name}</span></a>
        <div class="gantt-track"><i class=${u.end<P()?"done":u.start<=P()?"now":""} style=${`left:${f(u.start)}%;width:${Math.max(1.5,f(u.end)-f(u.start)+100/v)}%`} title=${`${D(u.start)} au ${D(u.end)}`}></i>
          ${P()>=h&&P()<=p?s`<u style=${`left:${f(P())}%`} aria-hidden="true"></u>`:null}</div>
        <time>${D(u.start)} · ${D(u.end)}</time>
      </div>`})}</div>`:s`<p class="muted">Aucune intervention planifiée.</p>`}
    </section>
    <section class="panel pad">
      <h2>Carnet de chantier, visible par le client</h2>
      <form class="compose" onSubmit=${c}><input type="text" aria-label="Nouvelle note de chantier" placeholder="Ce qui s’est fait aujourd’hui" value=${i} onInput=${u=>l(u.target.value)} /><button class="btn" type="submit" disabled=${!i.trim()}>Publier</button></form>
      ${n.length?s`<ul class="log">${n.map(u=>s`<li key=${u.id}><time>${D(u.date)}</time><div><b>${u.title}</b><span>${u.text}</span></div><${Be} id=${u.by} /></li>`)}</ul>`:s`<p class="muted">Le carnet est vierge.</p>`}
    </section>
    ${o?s`<${kl} db=${t} p=${e} onClose=${()=>r(!1)} />`:null}`}function kl({db:t,p:e,onClose:a}){let[o,r]=L(""),n=We({artisanId:t.artisans[0].id,label:"",start:he(P(),7),end:he(P(),9)},{label:qe("l’intervention"),start:qe("le début"),end:(l,c)=>l>=c.start?"":"La fin précède le début."});return s`<${Te} title="Nouvelle intervention" onClose=${a}><form onSubmit=${l=>{if(l.preventDefault(),!n.check())return;let c=n.v,h=t.lots.find(v=>v.artisanId===c.artisanId&&c.start<=v.end&&v.start<=c.end);if(h)return r(`Déjà pris du ${D(h.start)} au ${D(h.end)} : ${t.projects.find(v=>v.id===h.projectId)?.title}.`);let p=H(v=>{v.lots.push({id:ye(v,"l"),projectId:e.id,...c,label:c.label.trim()})});N("Intervention planifiée",p.undo),a()}} onInput=${()=>r("")} novalidate><div class="fields">
    <${U} label="Artisan" wide><${le} ...${n.bind("artisanId")}>${t.artisans.map(l=>s`<option key=${l.id} value=${l.id}>${l.name}, ${l.trade.toLowerCase()}</option>`)}<//><//>
    <${U} label="Intervention" error=${n.errors.label} wide><input type="text" ...${n.bind("label")} /><//>
    <${U} label="Début" error=${n.errors.start}><input type="date" ...${n.bind("start")} /><//>
    <${U} label="Fin" error=${n.errors.end}><input type="date" ...${n.bind("end")} /><//>
  </div>${o?s`<p class="field-error" role="alert">${o}</p>`:null}
  <div class="modal-actions"><button type="button" class="btn ghost" onClick=${a}>Annuler</button><button class="btn" type="submit">Planifier</button></div></form><//>`}function Cl({db:t,p:e,c:a}){let o=t.threads.filter(u=>u.projectId===e.id),[r,n]=L(null),[i,l]=L(""),c=o.map(u=>({...u,list:t.messages.filter($=>$.threadId===u.id).sort(($,y)=>$.at.localeCompare(y.at))})).sort((u,$)=>($.list.at(-1)?.at||"").localeCompare(u.list.at(-1)?.at||"")),h=c.find(u=>u.id===r)||c.find(u=>u.list.some($=>!$.readStudio))||c[0],p=h?.list.some(u=>!u.readStudio);pe(()=>{if(!p)return;let u=setTimeout(()=>H($=>$.messages.filter(y=>y.threadId===h.id).forEach(y=>{y.readStudio=!0})),1500);return()=>clearTimeout(u)},[p,h?.id]);let v=u=>{if(u.preventDefault(),!i.trim())return;let $=$a(e.id,"studio",i.trim(),h?.id);l(""),N("Message envoyé dans l’espace client",$.undo)},f=a.name.replace(/^(Cabinet|Famille|Maison)\s+/,"").split(" ")[0];return s`<div class="mail">
    <ul class="mail-list">${c.map(u=>s`<li key=${u.id}><button type="button" aria-current=${h?.id===u.id?"true":null} class=${u.list.some($=>!$.readStudio)?"unread":""} onClick=${()=>n(u.id)}><b>${u.subject}</b><span>${u.list.at(-1)?.text||""}</span><time>${u.list.length?et(u.list.at(-1).at.slice(0,10)):""}</time></button></li>`)}
      ${c.length?null:s`<li class="muted pad">Aucun échange pour l’instant.</li>`}</ul>
    <section class="mail-thread panel">
      <header><h2>${h?.subject||"Nouvel échange"}</h2><p class="muted">Avec ${a.name}</p></header>
      <ol class="thread">${(h?.list||[]).map(u=>s`<li key=${u.id} class=${u.from==="studio"?"mine":""}><p>${u.text}${u.attach?s`<span class="attach"><${_e} item=${ie[u.attach]} size=${40} />${ie[u.attach].name}</span>`:null}</p><time>${u.from==="studio"?"Le studio":a.name}, ${new Date(u.at).toLocaleString("fr-FR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}${u.from==="studio"?u.readClient?" · lu":" · non lu":""}</time></li>`)}</ol>
      <form class="compose" onSubmit=${v}>
        <${le} aria-label="Insérer un modèle" value="" onChange=${u=>{let $=t.templates.find(y=>y.id===u.target.value);$&&l($.body.replace("{prénom}",f).replace(/\n/g," "))}}><option value="">Modèle…</option>${t.templates.filter(u=>u.kind==="message").map(u=>s`<option key=${u.id} value=${u.id}>${u.name}</option>`)}<//>
        <input type="text" aria-label="Réponse au client" placeholder="Répondre" value=${i} onInput=${u=>l(u.target.value)} />
        <button class="btn" type="submit" disabled=${!i.trim()}><${re} name="send" /> Envoyer</button>
      </form>
    </section>
  </div>`}function wl({db:t,p:e}){let[a,o]=L(null),r=ba(t,e,!1),n=Ft(t,e),i=r.find(c=>c.key===a),l=t.time.filter(c=>c.projectId===e.id);return s`<div class="file-grid">
    <section class="panel"><ul class="pick-list pieces">${r.map(c=>s`<li key=${c.key}><button type="button" class="doc-open" onClick=${()=>o(c.key)}><span class=${"doc-leaf "+c.type} aria-hidden="true"></span><span><b>${c.name}</b><span>${c.sub} · ${D(c.date)}</span></span></button>
      <strong>${c.amount?V(c.amount):""}</strong>${c.type==="devis"||c.type==="facture"?s`<${be} value=${Ke(c.doc)?"retard":c.doc.status} />`:s`<span></span>`}</li>`)}</ul></section>
    <aside class="file-side">
      <section class="panel pad"><h2>Ce que le dossier rapporte, HT</h2>
        <dl class="kv"><div><dt>Honoraires acceptés</dt><dd>${V(n.fees)}</dd></div><div><dt>Marge sur fournitures</dt><dd>${V(n.goods)}</dd></div><div><dt>Temps de l’équipe</dt><dd>− ${V(n.cost)}</dd></div><div class="grand"><dt>Marge du studio</dt><dd>${V(n.margin)}</dd></div></dl>
        <p class="fine">Facturé ${V(n.invoiced)} TTC, encaissé ${V(n.paid)}, reste dû ${V(n.due)}.</p></section>
      <section class="panel pad"><h2>Temps passé</h2><${qt} rows=${Se.map(c=>{let h=l.filter(p=>p.who===c.id).reduce((p,v)=>p+v.hours,0);return[c.name,h,`${ue(h)} h`]})} /></section>
    </aside>
    ${i?s`<${ga} db=${t} project=${e} piece=${i} onClose=${()=>o(null)} />`:null}
  </div>`}function Sl({db:t,p:e}){let[a,o]=L(""),[r,n]=L(""),[i,l]=L("ar"),c=t.events.filter(f=>f.projectId===e.id).sort((f,u)=>u.at.localeCompare(f.at)),h=t.tasks.filter(f=>f.projectId===e.id).sort((f,u)=>Number(f.done)-Number(u.done)||f.due.localeCompare(u.due)),p=f=>{if(f.preventDefault(),!a.trim())return;let u=H($=>{let y=$.projects.find(C=>C.id===e.id);y.notes=[...y.notes||[],{id:ye($,"n"),who:"ar",at:new Date().toISOString(),text:a.trim()}]});o(""),N("Note ajoutée",u.undo)},v=f=>{if(f.preventDefault(),!r.trim())return;let u=H($=>{$.tasks.push({id:ye($,"k"),projectId:e.id,title:r.trim(),who:i,due:he(P(),3),done:!1})});n(""),N("Tâche assignée",u.undo)};return s`<div class="notes-grid">
    <section class="panel pad"><h2>Notes internes</h2>
      <form class="compose" onSubmit=${p}><input type="text" aria-label="Nouvelle note interne" placeholder="Visible par l’équipe seulement" value=${a} onInput=${f=>o(f.target.value)} /><button class="btn small" type="submit" disabled=${!a.trim()}>Ajouter</button></form>
      <ul class="log">${[...e.notes||[]].reverse().map(f=>s`<li key=${f.id}><time>${D(f.at.slice(0,10))}</time><div><span>${f.text}</span></div><${Be} id=${f.who} /></li>`)}</ul></section>
    <section class="panel pad"><h2>Tâches</h2>
      <form class="compose" onSubmit=${v}><input type="text" aria-label="Nouvelle tâche" placeholder="À faire" value=${r} onInput=${f=>n(f.target.value)} /><${le} aria-label="Assignée à" value=${i} onChange=${f=>l(f.target.value)}>${Se.map(f=>s`<option key=${f.id} value=${f.id}>${f.name.split(" ")[0]}</option>`)}<//><button class="btn small" type="submit" disabled=${!r.trim()}>Assigner</button></form>
      <ul class="checklist">${h.map(f=>s`<li key=${f.id} class=${f.done?"done":""}><label><input type="checkbox" checked=${f.done} onChange=${()=>H(u=>{let $=u.tasks.find(y=>y.id===f.id);$.done=!$.done})} /><span>${f.title}<em>${f.done?"faite":et(f.due)}</em></span></label><${Be} id=${f.who} /></li>`)}</ul></section>
    <section class="panel pad"><h2>Journal du dossier</h2>
      <ul class="log">${c.map(f=>s`<li key=${f.id}><time>${D(f.at.slice(0,10))} ${f.at.slice(0,4)}</time><div><span>${f.text}</span></div><em>${f.who==="client"?"client":"studio"}</em></li>`)}</ul></section>
  </div>`}function jl({p:t,room:e,onClose:a}){let o=We({name:e.name||"",kind:e.kind||"salon",floor:e.floor||15,wall:e.wall||22,window:e.window||2},{name:qe("le nom de la pièce"),floor:i=>Number(i)>0?"":"Surface positive.",wall:i=>Number(i)>0?"":"Surface positive.",window:i=>Number(i)>=0?"":"Largeur positive ou nulle."}),r=i=>{if(i.preventDefault(),!o.check())return;let l={name:o.v.name.trim(),kind:o.v.kind,floor:Number(o.v.floor),wall:Number(o.v.wall),window:Number(o.v.window),run:o.v.kind==="cuisine"?e.run||3.6:0},c=H(h=>{let p=h.projects.find(v=>v.id===t.id);e.id?Object.assign(p.rooms.find(v=>v.id===e.id),l):p.rooms.push({id:ye(h,"r"),...l}),ze(h,t.id,e.id?`Mesures de « ${l.name} » mises à jour`:`Pièce « ${l.name} » ajoutée`)});N(e.id?"Pièce mise à jour, totaux recalculés":"Pièce ajoutée",c.undo),a()},n=async()=>{if(t.rooms.length===1)return N("Un projet garde au moins une pièce.");if(!await dt({title:"Supprimer cette pièce ?",text:`Les versions de « ${e.name} » seront retirées avec elle.`}))return;let i=H(l=>{let c=l.projects.find(h=>h.id===t.id);c.rooms=c.rooms.filter(h=>h.id!==e.id),l.boards=l.boards.filter(h=>h.roomId!==e.id),l.orders=l.orders.filter(h=>h.roomId!==e.id||h.status!=="a_commander")});N("Pièce supprimée",i.undo),a()};return s`<${Te} title=${e.id?"Modifier la pièce":"Ajouter une pièce"} onClose=${a}>
    <form onSubmit=${r} novalidate>
      <div class="fields">
        <${U} label="Nom" error=${o.errors.name}><input type="text" ...${o.bind("name")} /><//>
        <${U} label="Type"><${le} ...${o.bind("kind")}>${Object.entries(Nt).map(([i,l])=>s`<option key=${i} value=${i}>${l.label}</option>`)}<//><//>
        <${U} label="Sol (m²)" error=${o.errors.floor}><input type="number" step="0.5" ...${o.bind("floor")} /><//>
        <${U} label="Murs à traiter (m²)" error=${o.errors.wall}><input type="number" step="0.5" ...${o.bind("wall")} /><//>
        <${U} label="Largeur de fenêtres (m)" error=${o.errors.window}><input type="number" step="0.1" ...${o.bind("window")} /><//>
      </div>
      <p class="fine">Les quantités des planches (sol, enduit, rideaux) sont calculées depuis ces mesures.</p>
      <div class="modal-actions">${e.id?s`<button type="button" class="btn ghost danger-text" onClick=${n}>Supprimer</button>`:null}<button type="button" class="btn ghost" onClick=${a}>Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  <//>`}var Oi=te(()=>{ve();Re();gt();Me();mt();Ye();Mt();kt();je();wt();rt();za();Wa();Ua();Ie();yt()});function Bi({id:t}){let e=$e(),[a,o]=L(""),[r,n]=L("tous"),i=e.clients.map(p=>Ll(e,p)),l=i.filter(p=>(r==="tous"||(r==="actifs"?p.active:r==="fideles"?p.projects.length>1:p.due>0))&&`${p.c.name} ${p.c.address}`.toLowerCase().includes(a.trim().toLowerCase())).sort((p,v)=>p.c.name.localeCompare(v.c.name)),c=l.find(p=>p.c.id===t)||i.find(p=>p.c.id===t)||l[0],h=p=>H(v=>{v.clients.find(f=>f.id===c.c.id).memo=p});return s`
    <div class="view-head"><div><h1>Clients</h1><p>${e.clients.length} clients depuis l’ouverture, ${i.filter(p=>p.active).length} avec un dossier en cours</p></div>
      <button class="btn ghost" onClick=${()=>zt("clients",["Nom","Adresse","Courriel","Téléphone","Projets","Encaissé TTC","Reste dû TTC"],l.map(p=>[p.c.name,p.c.address,p.c.email,p.c.phone,p.projects.length,De(p.paid),De(p.due)]))}>Exporter</button></div>
    <div class="toolbar">
      <label class="search"><${re} name="search" /><input type="search" placeholder="Nom ou adresse" aria-label="Chercher un client" value=${a} onInput=${p=>o(p.target.value)} /></label>
      <div class="seg seg-small" role="radiogroup" aria-label="Filtre">${[["tous","Tous"],["actifs","En cours"],["fideles","Fidèles"],["dus","Avec solde dû"]].map(([p,v])=>s`<button role="radio" key=${p} aria-checked=${r===p} onClick=${()=>n(p)}>${v}</button>`)}</div>
    </div>
    ${c?s`<div class="split-view">
      <ul class="split-list panel">${l.map(p=>s`<li key=${p.c.id}><button type="button" aria-current=${p.c.id===c.c.id?"true":null} onClick=${()=>ae("#/gestion/clients/"+p.c.id)}>
        <b>${p.c.name}</b><span>${p.c.address.split(", ").pop()}</span><em>${p.projects.length>1?`${p.projects.length} dossiers`:$t(p.projects[0]?.stage)||"Sans dossier"}</em></button></li>`)}</ul>
      <article class="split-detail panel pad">
        <header class="person"><span class="avatar big">${mo(c.c.name)}</span><div><h2>${c.c.name}</h2><p>${c.c.address}</p><p><a href=${"mailto:"+c.c.email}>${c.c.email}</a> · <a href=${"tel:"+c.c.phone.replace(/\s/g,"")}>${c.c.phone}</a></p></div>
          <button class="btn ghost small" onClick=${()=>{H(p=>{p.viewer=c.c.id}),ae("#/client")}}><${re} name="eye" /> Voir son espace</button></header>
        <dl class="file-figures"><div><dt>Encaissé TTC</dt><dd>${q(c.paid)}</dd></div><div><dt>Reste dû</dt><dd class=${c.due?"bad":""}>${q(c.due)}</dd></div><div><dt>Dossiers</dt><dd>${c.projects.length}</dd></div><div><dt>Messages</dt><dd>${c.msgs.length}</dd></div></dl>
        <h3>Dossiers</h3>
        <ul class="versions">${c.projects.map(p=>s`<li key=${p.id}><a href=${"#/gestion/projets/"+p.id}><b>${p.title}</b><span>${D(p.createdAt)} ${p.createdAt.slice(0,4)}</span><${be} value=${p.stage} label=${p.pause?"En pause":$t(p.stage)} /></a></li>`)}</ul>
        <h3>Préférences déclarées dans son espace</h3>
        <p class=${c.c.prefs?"":"muted"}>${c.c.prefs?`Contact par ${c.c.prefs.contact}, de préférence ${c.c.prefs.moment==="soir"?"en fin de journée":c.c.prefs.moment==="midi"?"à midi":"le matin"}. ${c.c.prefs.note}`:"Aucune préférence enregistrée."}</p>
        <h3>Mémo du studio</h3>
        <textarea rows="3" aria-label="Mémo sur ce client" placeholder="Ce qu’il faut savoir avant d’appeler" value=${c.c.memo||""} onChange=${p=>h(p.target.value)}></textarea>
        <h3>Derniers échanges</h3>
        <ul class="log">${c.msgs.slice(0,6).map(p=>s`<li key=${p.id}><time>${et(p.at.slice(0,10))}</time><div><b>${p.from==="client"?c.c.name:"Le studio"}</b><span>${p.text}</span></div></li>`)}</ul>
        <h3>Pièces comptables</h3>
        <ul class="versions">${c.docs.slice().sort((p,v)=>v.date.localeCompare(p.date)).map(p=>s`<li key=${p.id}><a href=${"#/gestion/honoraires/"+p.id}><b>${p.number}</b><span>${p.title}</span><${be} value=${p.status} /></a></li>`)}</ul>
      </article>
    </div>`:s`<${ke} title="Aucun client ne correspond" />`}`}var Ll,Hi=te(()=>{ve();Re();Me();je();Ie();yt();Ll=(t,e)=>{let a=t.projects.filter(i=>i.clientId===e.id),o=new Set(a.map(i=>i.id)),r=t.docs.filter(i=>o.has(i.projectId)),n=t.messages.filter(i=>o.has(i.projectId)).sort((i,l)=>l.at.localeCompare(i.at));return{c:e,projects:a,docs:r,msgs:n,paid:oe(r,Et),due:oe(r,Ce),active:a.some(Vt)}}});function Fi({id:t}){let e=$e(),a=e.boards.find(r=>r.status==="envoyee")||e.boards.find(r=>r.status==="brouillon")||e.boards[0],o=e.boards.find(r=>r.id===t)||a;return o?s`<${Al} db=${e} board=${o} key=${o.id} />`:s`<div class="view-head"><h1>Planche de matières</h1></div><${ke} title="Aucune planche">Créez un projet : sa première planche se compose ici.<//>`}function Al({db:t,board:e}){let a=t.projects.find(w=>w.id===e.projectId),o=Je(a,e.roomId),r=t.boards.filter(w=>w.projectId===a.id&&w.roomId===o.id).sort((w,M)=>w.name.localeCompare(M.name)),n=Oe(t,e,o),i=e.status==="validee",l=Ge(o),c=w=>Pe(o,w),[h,p]=L("planche"),[v,f]=L("jour"),[u,$]=L("sol"),[y,C]=L("salon"),[d,m]=L(null),[b,x]=L(null),g=Le(null),I=Le(null),S=ut(e),k=JSON.stringify(S);pe(()=>{if(!(b||h!=="piece"))return I.current=po(g.current,{look:S,hour:e.hour,view:y,lamps:"auto",room:l.r}),()=>{I.current.destroy(),I.current=null}},[!!b,h]),pe(()=>{I.current?.set({look:S,hour:e.hour,view:y,room:l.r},{fade:!0})},[k,e.hour,y]);let z=(w,M)=>{if(i)return N("Version validée : dupliquez-la pour la modifier.");let R=e.status==="envoyee",K=H(me=>{let ge=me.boards.find(He=>He.id===e.id);w(ge),R&&(ge.status="brouillon",ze(me,a.id,`Version ${ge.name} modifiée, à renvoyer`))});N(R?`${M}. La version repasse en brouillon.`:M,K.undo)},G=w=>{let M=ft(t,w);if(!(!M.id||e.items[M.slot]===w)){if(!M.kinds.includes(o.kind))return N("Cette référence ne convient pas à ce type de pièce.");$(M.slot),z(R=>{R.items[M.slot]=w,delete R.qty[M.slot]},`${c(M.slot)} : ${M.name}`)}},Z=w=>z(M=>{M.items[w]=null,delete M.qty[w]},`${c(w)} retiré`),fe=(w,M)=>H(R=>{let K=R.boards.find(me=>me.id===e.id);K.layout={...K.layout,[w]:M}}),E=(w,M)=>{let R=Number(String(M).replace(",","."));if(!(R>0&&R<1e3))return N("Quantité entre 0 et 1 000.");z(K=>{K.qty[w]=R},`Quantité : ${ue(R)}`)},_=w=>H(M=>{M.boards.find(R=>R.id===e.id).hour=w}),W=()=>{let w=H(M=>{let R=ye(M,"b"),K=M.boards.filter(ge=>ge.projectId===a.id&&ge.roomId===o.id).map(ge=>ge.name.charCodeAt(0)),me=String.fromCharCode(Math.max(64,...K)+1);return M.boards.push({...JSON.parse(JSON.stringify(e)),id:R,name:me,status:"brouillon",sentAt:null,decidedAt:null,feedback:{},note:""}),R});N("Version dupliquée",w.undo),ae("#/gestion/planche/"+w.result)},j=async()=>{if(!await dt({title:`Supprimer la version ${e.name} ?`,text:`${a.title}, ${o.name}. Vous pourrez annuler juste après.`}))return;let w=r.find(R=>R.id!==e.id),M=H(R=>{R.boards=R.boards.filter(K=>K.id!==e.id)});N("Version supprimée",M.undo),ae(w?"#/gestion/planche/"+w.id:"#/gestion/projets/"+a.id)},B=()=>{if(!n.lines.length)return N("La planche est vide : placez au moins une référence.");let w=ci(e.id);N(`Version ${e.name} envoyée dans l’espace client`,w.undo)},Q=bt(t,a),ee=t.boards.filter(w=>w.projectId===a.id&&w.roomId!==o.id&&w.status!=="ecartee"),ne=a.rooms.filter(w=>w.id!==o.id).reduce((w,M)=>{let R=ee.find(K=>K.roomId===M.id&&K.status==="validee")||ee.find(K=>K.roomId===M.id);return w+(R?Oe(t,R,M).ttc:0)},0),Ne=ne+n.ttc,F=St.filter(w=>w.slot===u&&w.kinds.includes(o.kind)).map(w=>ft(t,w.id));return s`
    <div class="board-head">
      <div>
        <h1>Planche de matières</h1>
        <${le} aria-label="Projet et pièce" value=${r[0].projectId+":"+o.id} onChange=${w=>{let[M,R]=w.target.value.split(":"),K=t.boards.find(me=>me.projectId===M&&me.roomId===R);K&&ae("#/gestion/planche/"+K.id)}}>
          ${t.projects.flatMap(w=>w.rooms.filter(M=>t.boards.some(R=>R.projectId===w.id&&R.roomId===M.id)).map(M=>s`<option value=${w.id+":"+M.id} key=${w.id+M.id}>${w.title} · ${M.name}</option>`))}
        <//>
      </div>
      <div class="board-versions">
        <div class="seg seg-small" role="tablist" aria-label="Versions">
          ${r.map(w=>s`<button role="tab" key=${w.id} aria-selected=${w.id===e.id} onClick=${()=>ae("#/gestion/planche/"+w.id)}>Version ${w.name}</button>`)}
        </div>
        <${be} value=${e.status} />
      </div>
      <div class="seg board-mode" role="radiogroup" aria-label="Vue">
        <button type="button" role="radio" aria-checked=${h==="planche"} onClick=${()=>{x(null),p("planche")}}>Planche éclairée</button>
        <button type="button" role="radio" aria-checked=${h==="piece"} onClick=${()=>p("piece")}>Pièce en 3D</button>
      </div>
      <div class="board-actions">
        <button class="btn ghost" onClick=${W}><${re} name="copy" /> Dupliquer</button>
        <button class="btn ghost" disabled=${r.length<2} aria-pressed=${!!b} onClick=${()=>{p("piece"),x(b?null:r.find(w=>w.id!==e.id).id)}}>${b?"Fermer la comparaison":"Comparer"}</button>
        <button class="icon-btn" aria-label=${"Supprimer la version "+e.name} onClick=${j}><${re} name="trash" /></button>
        <button class="btn" disabled=${e.status==="envoyee"||i} onClick=${B}><${re} name="send" /> ${e.status==="envoyee"?"Envoyée":i?"Validée":"Envoyer au client"}</button>
      </div>
    </div>
    ${i?s`<p class="banner">Version validée par le client : elle est figée et ses achats sont dans la liste. Dupliquez-la pour proposer une variante.</p>`:null}
    ${e.status==="envoyee"&&Object.values(e.feedback).some(w=>w.verdict||w.text)?s`<p class="banner warm">Le client a annoté cette version : ses remarques sont sur les lignes, à droite.</p>`:null}

    <div class="board">
      <section class="catalogue panel" aria-label="Références">
        <div class="slot-chips" role="tablist" aria-label="Poste">
          ${Ot(o).map(w=>s`<button role="tab" key=${w} aria-selected=${w===u} class=${e.items[w]?"filled":""} onClick=${()=>$(w)}>${c(w)}</button>`)}
        </div>
        <ul class="refs">
          ${F.map(w=>s`<li key=${w.id}>
            <button class="ref" draggable=${!i} aria-pressed=${e.items[u]===w.id} onClick=${()=>G(w.id)}
              onDragStart=${M=>{M.dataTransfer.setData("text/plain",w.id),M.dataTransfer.effectAllowed="copy",m(w)}} onDragEnd=${()=>m(null)}>
              <${_e} item=${w} size=${58} />
              <span class="ref-name"><b>${w.name}</b><em>${It[w.supplier].name}, ${w.lead} j</em></span>
              <strong>${q(w.sale)}<small>${w.unit==="pièce"?"":" / "+w.unit}</small></strong>
            </button>
          </li>`)}
          ${e.items[u]?s`<li><button class="ref ref-none" onClick=${()=>Z(u)}><${re} name="close" /> Retirer ${c(u).toLowerCase()}</button></li>`:null}
        </ul>
      </section>

      <section class="board-stage" aria-label="Rendu de la pièce">
        ${b?s`
          <${Lo} a=${r.find(w=>w.id===e.id)} b=${r.find(w=>w.id===b)||e} hour=${e.hour} room=${l.r} w=${900} h=${620} />
          ${r.length>2?s`<label class="inline">Comparer avec<${le} value=${b} onChange=${w=>x(w.target.value)}>${r.filter(w=>w.id!==e.id).map(w=>s`<option value=${w.id} key=${w.id}>Version ${w.name}</option>`)}<//></label>`:null}
        `:h==="planche"?s`<div class=${"drop drop-planche"+(d?" armed":"")}>
          <${ia} room=${o} items=${e.items} layout=${e.layout} mood=${v} selected=${u} onPick=${$} onMove=${fe} onDrop=${w=>{m(null),G(w)}} label=${`Planche de la version ${e.name}`} />
          ${d?s`<p>Déposez pour placer<b>${d.name}</b></p>`:null}
        </div>`:s`<div class=${"drop"+(d?" armed":"")}
          onDragOver=${w=>{w.preventDefault(),w.dataTransfer.dropEffect="copy"}}
          onDrop=${w=>{w.preventDefault(),m(null),G(w.dataTransfer.getData("text/plain"))}}>
          <canvas ref=${g} class="live on" role="img" aria-label=${`Rendu de la version ${e.name}`}></canvas>
          <${Qo} look=${S} w=${4} h=${3} alt=${`Matières de la version ${e.name}`} />
          ${d?s`<p>Déposez pour placer<b>${d.name}</b></p>`:null}
        </div>`}
        ${h==="planche"&&!b?s`<div class="stage-tools"><${sa} mood=${v} onMood=${f} />
          <p class="fine">La lumière suit la souris. Déplacez les échantillons, ou glissez une référence sur la planche.</p></div>`:s`<div class="stage-tools">
          <${Va} hour=${e.hour} onHour=${_} />
          ${b?null:s`<div class="seg seg-small" role="radiogroup" aria-label="Point de vue">${l.views.map(([w,M])=>s`<button role="radio" key=${w} aria-checked=${y===w} onClick=${()=>C(w)}>${M}</button>`)}</div>`}
        </div>`}
      </section>

      <section class="lines panel" aria-label="Chiffrage"
        onDragOver=${w=>w.preventDefault()} onDrop=${w=>{w.preventDefault(),m(null),G(w.dataTransfer.getData("text/plain"))}}>
        <header><h2>Chiffrage</h2><span>${n.lines.length} postes</span></header>
        ${n.lines.length?s`<ul>
          ${n.lines.map(w=>{let M=e.feedback[w.slot]?.item===w.item.id?e.feedback[w.slot]:null;return s`<li key=${w.slot} class=${M?.verdict==="non"?"refused":""}>
              <button class="line-name" onClick=${()=>$(w.slot)}><b>${c(w.slot)}</b><span>${w.item.name}</span></button>
              ${_l.includes(w.item.unit)?s`<label class="line-qty"><input type="number" step="0.5" min="0.5" value=${w.qty} disabled=${i} aria-label=${"Quantité, "+c(w.slot)} onChange=${R=>E(w.slot,R.target.value)} /><em>${w.item.unit==="pièce"?"u.":w.item.unit}</em></label>`:s`<span class="line-qty fixed">${w.qty} u.</span>`}
              <strong>${q(w.sale)}</strong>
              <button class="line-x" aria-label=${"Retirer "+c(w.slot)} disabled=${i} onClick=${()=>Z(w.slot)}>×</button>
              ${e.qty[w.slot]&&e.qty[w.slot]!==fa(w.slot,o,w.item)?s`<small class="line-note">Calculé : ${ue(fa(w.slot,o,w.item))}</small>`:null}
              ${M&&(M.verdict||M.text)?s`<p class=${"line-fb "+(M.verdict==="non"?"non":"oui")}>${M.verdict==="non"?"À revoir":M.verdict==="oui"?"Validé":"Commentaire"}${M.text?" : "+M.text:""}</p>`:null}
            </li>`})}
        </ul>`:s`<${ke} title="Planche vide">Cliquez une référence, ou glissez-la sur la pièce.<//>`}
        <footer>
          <dl>
            <div><dt>Total HT</dt><dd>${V(n.ht)}</dd></div>
            <div><dt>TVA 20 %</dt><dd>${V(n.tva)}</dd></div>
            <div class="grand"><dt>Total TTC</dt><dd>${V(n.ttc)}</dd></div>
            <div><dt>Achat fournisseurs HT</dt><dd>${V(n.buy)}</dd></div>
            <div><dt>Marge du studio</dt><dd>${V(n.margin)} · ${Math.round(n.rate*100)} %</dd></div>
            <div><dt>Délai le plus long</dt><dd>${n.lead} jours</dd></div>
          </dl>
          <div class=${"budget-line"+(Ne>Q.planned?" over":"")}>
            <p><span>Budget du projet</span><b>${q(Ne)} sur ${q(Q.planned)}</b></p>
            <i><b style=${`width:${Math.min(100,Ne/Q.planned*100)}%`}></b></i>
            <p class="fine">${Ne>Q.planned?`Dépassement de ${q(Ne-Q.planned)}.`:`Reste ${q(Q.planned-Ne)}.`}${ne?" Autres pièces comprises.":""}</p>
          </div>
        </footer>
      </section>
    </div>`}var _l,Vi=te(()=>{ve();Re();gt();Me();Ye();je();mt();wt();rt();qa();fn();Ie();_l=["m²","ml"]});function Gi({id:t}){let e=$e(),[a,o]=L("ouvertes"),[r,n]=L(t||null),[i,l]=L([]),[c,h]=L(""),p=b=>e.projects.find(x=>x.id===b.projectId),v=e.orders.filter(b=>bn[a](b)&&`${ie[b.itemId].name} ${p(b).title} ${b.po||""} ${Ui(e,b)}`.toLowerCase().includes(c.trim().toLowerCase())),f=Xe.map(b=>({s:b,lines:v.filter(x=>ie[x.itemId].supplier===b.id)})).filter(b=>b.lines.length),u=async(b,x)=>{let g=x.filter(S=>S.status==="a_commander").map(S=>S.id);if(!await dt({title:`Commander chez ${b.name} ?`,text:`${Lt(g.length,"ligne")}, ${V(oe(x.filter(S=>g.includes(S.id)),S=>S.buy))} HT. La date prévue est calculée avec le délai de chaque référence. Démonstration : aucun message n’est envoyé.`,action:"Passer la commande"}))return;let I=di(g);N(`Bon de commande ${I.result} enregistré`,I.undo)},$=(b,x,g)=>N(g,pn(b.id,x).undo),y=v.filter(b=>i.includes(b.id)&&(b.status==="commandee"||b.status==="expediee")),C=()=>{let b=y.map(x=>pn(x.id,"livree"));N(`${Lt(b.length,"livraison enregistrée","livraisons enregistrées")}`,()=>b[0].undo()),l([])},d=()=>zt("commandes",["Bon","Fournisseur","Référence","Projet","Quantité","Achat HT","Vente HT","État","Commandé le","Prévu le","Livré le"],v.map(b=>[b.po,Xe.find(x=>x.id===ie[b.itemId].supplier).name,ie[b.itemId].name,p(b).title,ue(b.qty),De(b.buy),De(b.sale),b.status,b.orderedAt,b.eta,b.deliveredAt])),m=e.orders.find(b=>b.id===r);return s`
    <div class="view-head"><div><h1>Commandes et livraisons</h1><p>${Lt(e.orders.filter(b=>b.status==="a_commander").length,"ligne")} à commander, ${e.orders.filter(vt).length} en retard, ${e.orders.filter(b=>b.issue?.status==="ouvert").length} litige ouvert</p></div>
      <div class="row">${y.length?s`<button class="btn" onClick=${C}>Réceptionner ${Lt(y.length,"ligne")}</button>`:null}<button class="btn ghost" onClick=${d}>Exporter</button></div></div>
    <div class="order-sum">
      <p><b>${q(oe(e.orders.filter(bn.a_commander),b=>b.buy))}</b> à commander</p>
      <p><b>${q(oe(e.orders.filter(bn.en_cours),b=>b.buy))}</b> en route chez les fournisseurs</p>
      <p><b>${q(oe(v,b=>b.sale-b.buy))}</b> de marge sur les ${v.length} lignes affichées</p>
    </div>
    <div class="toolbar">
      <div class="seg seg-small" role="radiogroup" aria-label="État">${Ml.map(([b,x])=>s`<button role="radio" key=${b} aria-checked=${a===b} onClick=${()=>o(b)}>${x}</button>`)}</div>
      <label class="search"><${re} name="search" /><input type="search" placeholder="Référence, projet ou bon de commande" aria-label="Chercher un achat" value=${c} onInput=${b=>h(b.target.value)} /></label>
    </div>
    ${f.length?null:s`<${ke} title="Aucune ligne ici">La validation d’une version par le client ajoute ses références à la liste.<//>`}
    ${f.map(({s:b,lines:x})=>{let g=x.filter(S=>S.status==="a_commander"),I=[...x].sort((S,k)=>(k.orderedAt||"9").localeCompare(S.orderedAt||"9")).slice(0,a==="livree"||a==="toutes"?12:60);return s`<section class="panel supplier" key=${b.id}>
        <header><div><h2>${b.name}</h2><p>${b.contact} · <a href=${"mailto:"+b.email}>${b.email}</a> · ${b.phone}</p></div>
          ${g.length?s`<button class="btn small" onClick=${()=>u(b,x)}>Commander ${Lt(g.length,"ligne")}</button>`:null}</header>
        <table class="grid orders">
          <thead><tr><th>Référence</th><th>Projet</th><th class="r">Quantité</th><th class="r">Achat HT</th><th class="r">Marge</th><th>État</th><th>Livraison</th><th><span class="sr">Actions</span></th></tr></thead>
          <tbody>${I.map(S=>{let k=ft(e,S.itemId),z=vt(S);return s`<tr key=${S.id}>
              <td data-th="Référence"><div class="ref-cell">${S.status==="commandee"||S.status==="expediee"?s`<input type="checkbox" aria-label=${"Sélectionner "+k.name} checked=${i.includes(S.id)} onChange=${()=>l(i.includes(S.id)?i.filter(G=>G!==S.id):[...i,S.id])} />`:null}<${_e} item=${k} size=${42} /><span><b><button type="button" class="link" onClick=${()=>n(S.id)}>${k.name}</button></b><em>${Ui(e,S)}, délai ${k.lead} j${S.po?", "+S.po:""}</em>${S.issue?s`<em class=${S.issue.status==="ouvert"?"bad":""}>${S.issue.status==="ouvert"?"Litige ouvert":"Litige résolu"}</em>`:null}</span></div></td>
              <td data-th="Projet"><a href=${"#/gestion/projets/"+S.projectId}>${p(S).title}</a></td>
              <td data-th="Quantité" class="r">${ue(S.qty)} ${k.unit==="pièce"?"u.":k.unit}</td>
              <td data-th="Achat HT" class="r">${V(S.buy)}</td>
              <td data-th="Marge" class="r">${V(S.sale-S.buy)}</td>
              <td data-th="État"><${be} value=${z?"retard":S.status} /></td>
              <td data-th="Livraison">${S.status==="livree"?D(S.deliveredAt):S.eta?s`<span class=${z?"bad":""}>${D(S.eta)}</span>`:s`<span class="muted">après commande</span>`}</td>
              <td class="actions">
                ${S.status==="commandee"?s`<button class="chip dark" onClick=${()=>$(S,"expediee","Marquée expédiée")}>Expédiée</button>`:null}
                ${S.status==="commandee"||S.status==="expediee"?s`<button class="chip dark" onClick=${()=>$(S,"livree",`Livraison du ${D(P())} enregistrée`)}>Livrée</button>`:null}
                ${S.status==="commandee"?s`<button class="chip" onClick=${()=>$(S,"a_commander","Commande annulée")}>Annuler</button>`:null}
              </td>
            </tr>`})}</tbody>
        </table>
        ${I.length<x.length?s`<p class="fine pad">${x.length-I.length} lignes plus anciennes : affinez la recherche ou exportez.</p>`:null}
      </section>`})}
    ${m?s`<${Il} db=${e} o=${m} onClose=${()=>{n(null),t&&ae("#/gestion/achats")}} />`:null}`}function Il({db:t,o:e,onClose:a}){let o=ft(t,e.itemId),r=Xe.find(h=>h.id===o.supplier),n=t.projects.find(h=>h.id===e.projectId),[i,l]=L(""),c=e.issue;return s`<${Te} title=${o.name} onClose=${a} wide>
    <div class="order-detail">
      <div>
        <${_e} item=${o} size=${200} />
        <dl class="kv"><div><dt>Projet</dt><dd><a href=${"#/gestion/projets/"+n.id}>${n.title}</a></dd></div><div><dt>Maison</dt><dd>${r.name}</dd></div><div><dt>Contact</dt><dd><a href=${"mailto:"+r.email}>${r.contact}</a> ${r.phone}</dd></div><div><dt>Quantité</dt><dd>${ue(e.qty)} ${o.unit}</dd></div><div><dt>Achat HT</dt><dd>${V(e.buy)}</dd></div><div><dt>Vente HT</dt><dd>${V(e.sale)}</dd></div></dl>
      </div>
      <div>
        <h3>Suivi ${e.po||""}</h3>
        <ul class="log">${(e.log||[]).map((h,p)=>s`<li key=${p}><time>${D(h.at)}</time><div><span>${h.text}</span></div></li>`)}${e.log?.length?null:s`<li><div><span>Pas encore commandée.</span></div></li>`}</ul>
        ${c?s`<h3 class=${c.status==="ouvert"?"bad":""}>Litige ${c.status==="ouvert"?"en cours":"résolu"}</h3><p>${c.text}</p>
          <ul class="log">${c.log.map((h,p)=>s`<li key=${p}><time>${D(h.at)}</time><div><span>${h.text}</span></div></li>`)}</ul>`:null}
        ${c?.status==="ouvert"||!c&&e.deliveredAt?s`<label class="field"><span class="field-label">${c?"Ajouter au suivi du litige":"Signaler un problème à la livraison"}</span><textarea rows="2" value=${i} onInput=${h=>l(h.target.value)}></textarea></label>
          <div class="row">${c?s`<button class="btn small ghost" disabled=${!i.trim()} onClick=${()=>{N("Suivi ajouté",mn(e.id,i.trim()).undo),l("")}}>Ajouter</button><button class="btn small" onClick=${()=>{N("Litige clos",mn(e.id,i.trim(),!0).undo),l("")}}>Clore le litige</button>`:s`<button class="btn small" disabled=${!i.trim()} onClick=${()=>{N("Litige ouvert",pi(e.id,i.trim()).undo),l("")}}>Ouvrir un litige</button>`}</div>`:null}
      </div>
    </div>
  <//>`}var Ml,Ui,bn,Wi=te(()=>{ve();Re();gt();Me();Ye();je();mt();Ie();rt();yt();Ml=[["ouvertes","À traiter"],["a_commander","À commander"],["en_cours","En route"],["retard","En retard"],["litiges","Litiges"],["livree","Livrées"],["toutes","Toutes"]],Ui=(t,e)=>e.slot==="extra"?"Hors planche":Pe(t.projects.find(a=>a.id===e.projectId)?.rooms.find(a=>a.id===e.roomId),e.slot),bn={ouvertes:t=>t.status!=="livree",a_commander:t=>t.status==="a_commander",en_cours:t=>t.status==="commandee"||t.status==="expediee",retard:vt,litiges:t=>!!t.issue,livree:t=>t.status==="livree",toutes:()=>!0}});function Ji({id:t}){let e=$e(),a=he(Tt(P()),-14),o=84,r=v=>st(a,v)/o*100,n=e.lots.filter(v=>v.end>=a&&v.start<=he(a,o)),i=e.artisans.find(v=>v.id===t)||e.artisans[0],l=e.lots.filter(v=>v.artisanId===i.id).sort((v,f)=>f.start.localeCompare(v.start)),[c,h]=El(i),p=()=>{let v=H(f=>{f.artisans.find(u=>u.id===i.id).insurance=he(P(),365)});N("Attestation enregistrée, valable un an",v.undo)};return s`
    <div class="view-head"><div><h1>Artisans</h1><p>${e.artisans.length} partenaires, ${n.filter(v=>v.start<=P()&&v.end>=P()).length} interventions en cours</p></div></div>
    <section class="panel pad">
      <h2>Qui est où, sur douze semaines</h2>
      <div class="gantt wide">
        <div class="gantt-row head"><span></span><div class="gantt-track">${Array.from({length:12},(v,f)=>s`<b key=${f} style=${`left:${f*7/o*100}%`}>${D(he(a,f*7)).replace(/^\S+\s/,"")}</b>`)}</div></div>
        ${e.artisans.map(v=>s`<div class=${"gantt-row"+(v.id===i.id?" on":"")} key=${v.id}>
          <a href=${"#/gestion/artisans/"+v.id}><b>${v.name}</b><span>${v.trade}</span></a>
          <div class="gantt-track">${n.filter(f=>f.artisanId===v.id).map(f=>s`<i key=${f.id} class=${f.end<P()?"done":f.start<=P()?"now":""} style=${`left:${Math.max(0,r(f.start))}%;width:${Math.max(1.2,Math.min(100,r(he(f.end,1)))-Math.max(0,r(f.start)))}%`} title=${`${at(e,f.projectId)?.title} : ${f.label}, ${D(f.start)} au ${D(f.end)}`} onClick=${()=>ae(`#/gestion/projets/${f.projectId}/chantier`)}></i>`)}
            <u style=${`left:${r(P())}%`} aria-hidden="true"></u></div>
        </div>`)}
      </div>
    </section>
    <div class="file-grid">
      <section class="panel pad">
        <header class="pad-head"><h2>Interventions de ${i.name}</h2></header>
        <ul class="log">${l.map(v=>s`<li key=${v.id}><time>${D(v.start)} ${v.start.slice(0,4)}</time><div><b><a href=${`#/gestion/projets/${v.projectId}/chantier`}>${at(e,v.projectId)?.title}</a></b><span>${v.label}, jusqu’au ${D(v.end)}</span></div><${be} value=${v.end<P()?"livree":v.start<=P()?"commandee":"brouillon"} label=${v.end<P()?"Faite":v.start<=P()?"En cours":"Prévue"} /></li>`)}</ul>
      </section>
      <aside class="file-side"><section class="panel pad">
        <h2>${i.name}</h2><p class="muted">${i.trade}</p>
        <dl class="kv"><div><dt>Téléphone</dt><dd><a href=${"tel:"+i.phone.replace(/\s/g,"")}>${i.phone}</a></dd></div><div><dt>Courriel</dt><dd><a href=${"mailto:"+i.email}>${i.email}</a></dd></div><div><dt>Taux horaire</dt><dd>${q(i.rate)}</dd></div><div><dt>Décennale</dt><dd class=${c}>${D(i.insurance)} ${i.insurance.slice(0,4)}</dd></div></dl>
        <p class=${c}>${h}</p>
        ${c!=="good"?s`<button class="btn small" onClick=${p}>Attestation reçue</button>`:null}
        <h3>Ce qu’on sait</h3><p>${i.note}</p>
      </section></aside>
    </div>`}var El,Ki=te(()=>{ve();Re();je();Ie();yt();El=t=>t.insurance<P()?["bad","Décennale expirée"]:t.insurance<he(P(),45)?["warm","Décennale bientôt échue"]:["good","Assurance à jour"]});function Zi(){let t=$e(),[e,a]=L(Tt(P())),[o,r]=L(null),[n,i]=L(null),[l,c]=L(""),h=Array.from({length:6},(d,m)=>he(e,m)),p=d=>t.clients.find(m=>m.id===t.projects.find(b=>b.id===d.projectId)?.clientId)?.name||d.title||"",v=d=>t.appointments.filter(m=>m.date===d&&(!l||m.who===l)).sort((m,b)=>m.start-b.start),f=d=>`left:${l?0:Se.findIndex(m=>m.id===d.who)/Se.length*100}%;width:${l?100:100/Se.length}%;--c:${ya(d.who).color};`,u=d=>t.settings.leaves.filter(m=>d>=m.from&&d<=m.to),$=(d,m,b)=>{let x=t.appointments.find(I=>I.id===d),g=So({...x,date:m,start:b});if(g.clash)return N(`Créneau occupé : ${ka[g.clash.type].toLowerCase()} à ${xe(g.clash.start)}.`);N(`Déplacé au ${D(m)} à ${xe(b)}`,g.undo)},y=(d,m)=>{d.preventDefault(),i(null);let[b,x]=d.dataTransfer.getData("text/plain").split("|"),g=d.clientY-d.currentTarget.getBoundingClientRect().top-Number(x||0),I=Math.max(Gt,Math.min(Eo-30,Gt+Math.round(g/ca*2)*30));$(b,m,I)},C=(d,m=600)=>r({type:"visite",who:l||"ar",projectId:"",title:"",date:d,start:m,duration:60,place:"",report:""});return s`
    <div class="view-head"><h1>Agenda</h1>
      <div class="row">
        <button class="icon-btn" aria-label="Semaine précédente" onClick=${()=>a(he(e,-7))}><${re} name="left" /></button>
        <button class="btn ghost small" onClick=${()=>a(Tt(P()))}>Cette semaine</button>
        <button class="icon-btn" aria-label="Semaine suivante" onClick=${()=>a(he(e,7))}><${re} name="right" /></button>
        <button class="btn" onClick=${()=>C(h.find(d=>d>=P())||h[0])}><${re} name="plus" /> Rendez-vous</button>
      </div>
    </div>
    <div class="toolbar"><p class="week-label">Semaine du ${Yo(e)} au ${Yo(h[5])}</p>
      <div class="seg seg-small" role="radiogroup" aria-label="Personne"><button role="radio" aria-checked=${!l} onClick=${()=>c("")}>Toute l’équipe</button>${Se.map(d=>s`<button role="radio" key=${d.id} aria-checked=${l===d.id} onClick=${()=>c(d.id)}><${Be} id=${d.id} name /></button>`)}</div></div>

    <div class="week panel">
      <div class="week-hours" aria-hidden="true">${Array.from({length:(Eo-Gt)/60},(d,m)=>s`<span key=${m} style=${`height:${ca}px`}>${Gt/60+m} h</span>`)}</div>
      ${h.map(d=>s`<div class=${"week-day"+(d===P()?" is-today":"")+(Bt(d)&&new Date(d+"T12:00").getDay()!==6?" closed":"")} key=${d}>
        <h2>${D(d)}${Bt(d)&&new Date(d+"T12:00").getDay()!==6?s`<em>Férié</em>`:null}${u(d).map(m=>s`<em key=${m.who}>${ya(m.who).name.split(" ")[0]} : ${m.label.toLowerCase()}</em>`)}</h2>
        <div class=${"week-col"+(n===d?" over":"")} style=${`height:${(Eo-Gt)/60*ca}px;--px:${ca}px`}
          onDragOver=${m=>{m.preventDefault(),i(d)}} onDragLeave=${()=>i(null)} onDrop=${m=>y(m,d)}
          onClick=${m=>{if(m.target!==m.currentTarget)return;let b=m.clientY-m.currentTarget.getBoundingClientRect().top;C(d,Gt+Math.floor(b/ca*2)*30)}}>
          ${v(d).map(m=>s`<button key=${m.id} class=${"event t-"+m.type+(m.status==="a_confirmer"?" pending":"")} draggable="true"
            style=${`${f(m)}top:${(m.start-Gt)/60*ca}px;height:${m.duration/60*ca-2}px`}
            onDragStart=${b=>b.dataTransfer.setData("text/plain",`${m.id}|${b.offsetY}`)} onClick=${()=>r({...m,projectId:m.projectId||""})}>
            <b>${xe(m.start)} ${ka[m.type]}</b><span>${p(m)}</span></button>`)}
        </div>
      </div>`)}
    </div>

    <div class="week-list">
      ${h.map(d=>s`<section key=${d} class="panel">
        <header><h2>${Ee(d)}</h2><button class="icon-btn" aria-label=${"Ajouter le "+Ee(d)} onClick=${()=>C(d)}><${re} name="plus" /></button></header>
        ${v(d).length?s`<ul>${v(d).map(m=>s`<li key=${m.id}><button onClick=${()=>r({...m,projectId:m.projectId||""})}><time>${xe(m.start)}</time><div><b>${ka[m.type]}, ${p(m)}</b><span>${ya(m.who).name} · ${m.place}</span></div>${m.status==="a_confirmer"?s`<${be} value="a_confirmer" />`:null}</button></li>`)}</ul>`:s`<p class="muted">Libre.</p>`}
      </section>`)}
    </div>
    ${o?s`<${Tl} db=${t} value=${o} onClose=${()=>r(null)} onSaved=${d=>a(Tt(d))} />`:null}`}function Tl({db:t,value:e,onClose:a,onSaved:o}){let[r,n]=L(""),i=We({...e},{date:qe("la date"),title:(v,f)=>f.projectId||String(v||"").trim()?"":"Un titre, ou un projet lié.",place:qe("le lieu")}),l=v=>{if(v.preventDefault(),!i.check())return;let f=i.v,u=So({...f,start:Number(f.start),duration:Number(f.duration),projectId:f.projectId||null,title:f.title.trim(),place:f.place.trim()});if(u.clash)return n(`Chevauche « ${ka[u.clash.type]} » de ${ya(u.clash.who).name}, de ${xe(u.clash.start)} à ${xe(u.clash.start+u.clash.duration)}. Choisissez une autre heure.`);N(e.id?"Rendez-vous mis à jour":"Rendez-vous ajouté",u.undo),o(f.date),a()},c=async()=>{if(!await dt({title:"Supprimer ce rendez-vous ?",text:`${ka[e.type]} du ${D(e.date)} à ${xe(e.start)}.`}))return;let v=H(f=>{f.appointments=f.appointments.filter(u=>u.id!==e.id)});N("Rendez-vous supprimé",v.undo),a()},h=()=>{let v=H(f=>{f.appointments.find(u=>u.id===e.id).status="confirme"});N("Rendez-vous confirmé",v.undo),a()},p=Array.from({length:(Eo-Gt)/30},(v,f)=>Gt+f*30);return s`<${Te} title=${e.id?"Rendez-vous":"Nouveau rendez-vous"} onClose=${a}>
    <form onSubmit=${l} novalidate onInput=${()=>n("")}>
      <div class="fields">
        <${U} label="Avec" wide><${le} ...${i.bind("who")}>${Se.map(v=>s`<option value=${v.id} key=${v.id}>${v.name}</option>`)}<//><//>
        <${U} label="Nature"><${le} ...${i.bind("type")}>${Object.entries(ka).map(([v,f])=>s`<option value=${v} key=${v}>${f}</option>`)}<//><//>
        <${U} label="Projet"><${le} ...${i.bind("projectId")}><option value="">Aucun</option>${t.projects.map(v=>s`<option value=${v.id} key=${v.id}>${v.title}</option>`)}<//><//>
        <${U} label="Titre" error=${i.errors.title} wide><input type="text" ...${i.bind("title")} /><//>
        <${U} label="Date" error=${i.errors.date}><input type="date" ...${i.bind("date")} /><//>
        <${U} label="Début"><${le} ...${i.bind("start")}>${p.map(v=>s`<option value=${v} key=${v}>${xe(v)}</option>`)}<//><//>
        <${U} label="Durée"><${le} ...${i.bind("duration")}>${[30,60,90,120,180].map(v=>s`<option value=${v} key=${v}>${v<60?v+" min":xe(v)}</option>`)}<//><//>
        <${U} label="Lieu" error=${i.errors.place} wide><input type="text" ...${i.bind("place")} /><//>
        ${e.id?s`<${U} label=${e.date<=P()?"Compte rendu, lisible par le client":"Préparation"} wide><textarea rows="3" ...${i.bind(e.date<=P()?"report":"prep")}></textarea><//>`:null}
      </div>
      ${r?s`<p class="field-error" role="alert">${r}</p>`:null}
      <div class="modal-actions">
        ${e.id?s`<button type="button" class="btn ghost danger-text" onClick=${c}>Supprimer</button>`:null}
        ${e.status==="a_confirmer"?s`<button type="button" class="btn ghost" onClick=${h}>Confirmer</button>`:null}
        <button type="button" class="btn ghost" onClick=${a}>Annuler</button>
        <button class="btn" type="submit">Enregistrer</button>
      </div>
    </form>
  <//>`}var ka,Gt,Eo,ca,Qi=te(()=>{ve();Re();gt();je();Ie();Mt();yt();ka={decouverte:"Découverte",visite:"Visite",presentation:"Présentation",chantier:"Chantier",livraison:"Livraison",reception:"Réception",autre:"Studio"},Gt=480,Eo=1140,ca=56});function Xi({id:t}){let e=$e(),[a,o]=L(t||null),[r,n]=L(24),[i,l]=L(e.docs.find(j=>j.id===t)?.kind||"facture"),[c,h]=L(""),[p,v]=L(""),[f,u]=L(null),[$,y]=L(null),[C,d]=L("virement"),m=j=>e.projects.find(B=>B.id===j.projectId),b=j=>e.clients.find(B=>B.id===m(j)?.clientId)?.name||"",x=j=>Ke(j)?"retard":j.status,g=e.docs.filter(j=>j.kind===i&&(!c||x(j)===c)&&`${j.number} ${j.title} ${b(j)}`.toLowerCase().includes(p.trim().toLowerCase())).sort((j,B)=>B.date.localeCompare(j.date)||B.number.localeCompare(j.number)),I=P().slice(0,4),S=e.docs.find(j=>j.id===a),k=S&&ba(e,e.projects.find(j=>j.id===S.projectId),!1).find(j=>j.key===S.id),z=j=>{let B=e.clients.find(ne=>ne.id===m(j).clientId),Q=e.templates.find(ne=>ne.id==="t4").body.replace("{prénom}",B.name.replace(/^(Cabinet|Famille|Maison)\s+/,"").split(" ")[0]).replace("une facture",`la facture ${j.number}, ${V(Ce(j))},`).replace(/\n/g," "),ee=$a(j.projectId,"studio",Q,null,"Factures");N(`Relance envoyée dans l’espace de ${B.name}`,ee.undo)},G=()=>zt("honoraires",["Numéro","Type","Client","Objet","Date","Échéance","HT","TVA","TTC","Réglé","Reste dû","État"],g.map(j=>{let B=tt(j);return[j.number,j.kind,b(j),j.title,j.date,j.due,De(B.ht),De(B.tva),De(B.ttc),De(Et(j)),De(Ce(j)),x(j)]})),Z=j=>oe(j,B=>tt(B).ttc),fe=e.docs.filter(j=>j.kind==="facture"),E=j=>{let B=H(Q=>{let ee=Q.docs.find(ne=>ne.id===j.id);ee.status=j.kind==="devis"?"envoye":"envoyee",ze(Q,j.projectId,`${j.kind==="devis"?"Devis":"Facture"} ${j.number} mis à disposition du client`)});N(`${j.number} visible dans l’espace client`,B.undo)},_=j=>{let B=H(Q=>{let ee=Ta(Q,"facture");return Q.docs.push({id:ye(Q,"d"),kind:"facture",number:ee,projectId:j.projectId,title:`Acompte 40 % sur ${j.number}`,date:P(),due:he(P(),Q.settings.paymentDays),payments:[],lines:[{label:`Acompte sur ${j.title.toLowerCase()}`,amount:Math.round(tt(j).ht*.4)}],status:"brouillon",paidAt:null,from:j.id}),ee});N(`Facture ${B.result} préparée`,B.undo),l("facture"),h("")},W=async j=>{await dt({title:`Supprimer ${j.number} ?`,text:"Ce brouillon sera retiré. Vous pourrez annuler juste après."})&&N("Brouillon supprimé",H(B=>{B.docs=B.docs.filter(Q=>Q.id!==j.id)}).undo)};return s`
    <div class="view-head"><div><h1>Honoraires</h1><p>${q(oe(fe.flatMap(j=>j.payments||[]).filter(j=>j.date.startsWith(I)),j=>j.amount))} encaissés en ${I}</p></div>
      <div class="row"><button class="btn ghost" onClick=${G}>Exporter</button><button class="btn" onClick=${()=>u({})}><${re} name="plus" /> ${i==="devis"?"Nouveau devis":"Nouvelle facture"}</button></div></div>
    <div class="order-sum">
      <p><b>${q(oe(fe,Ce))}</b> à encaisser</p>
      <p class=${fe.some(Ke)?"bad":""}><b>${q(oe(fe.filter(Ke),Ce))}</b> en retard</p>
      <p><b>${q(Z(e.docs.filter(j=>j.status==="envoye")))}</b> de devis en attente d’accord</p>
    </div>
    <div class="toolbar">
      <div class="seg seg-small" role="radiogroup" aria-label="Type">${[["facture","Factures"],["devis","Devis"]].map(([j,B])=>s`<button role="radio" key=${j} aria-checked=${i===j} onClick=${()=>{l(j),h("")}}>${B}</button>`)}</div>
      <${le} aria-label="État" value=${c} onChange=${j=>h(j.target.value)}>
        <option value="">Tous les états</option>
        ${(i==="devis"?[["brouillon","Brouillon"],["envoye","Envoyé"],["accepte","Accepté"],["refuse","Refusé"]]:[["brouillon","Brouillon"],["envoyee","Envoyée"],["retard","En retard"],["payee","Payée"]]).map(([j,B])=>s`<option value=${j} key=${j}>${B}</option>`)}
      <//>
      <label class="search"><${re} name="search" /><input type="search" placeholder="Numéro, objet ou client" aria-label="Chercher un document" value=${p} onInput=${j=>v(j.target.value)} /></label>
    </div>
    ${g.length?s`<div class="panel table-wrap"><table class="grid">
      <thead><tr><th>Numéro</th><th>Client</th><th>Objet</th><th>Date</th><th>Échéance</th><th class="r">HT</th><th class="r">TTC</th><th>État</th><th><span class="sr">Actions</span></th></tr></thead>
      <tbody>${g.slice(0,r).map(j=>s`<tr key=${j.id}>
        <td data-th="Numéro"><button type="button" class="link" onClick=${()=>o(j.id)}>${j.number}</button></td>
        <td data-th="Client"><a href=${"#/gestion/projets/"+j.projectId}>${b(j)}</a></td>
        <td data-th="Objet">${j.title}</td>
        <td data-th="Date">${D(j.date)}</td>
        <td data-th="Échéance">${j.status==="payee"?`réglée ${D(j.paidAt)}`:D(j.due)}${j.kind==="facture"&&Et(j)&&Ce(j)?s`<br /><small>reste ${V(Ce(j))}</small>`:null}</td>
        <td data-th="HT" class="r">${V(tt(j).ht)}</td>
        <td data-th="TTC" class="r"><b>${V(tt(j).ttc)}</b></td>
        <td data-th="État"><${be} value=${x(j)} /></td>
        <td class="actions">
          ${j.status==="brouillon"?s`<button class="chip dark" onClick=${()=>E(j)}>Envoyer</button><button class="chip" onClick=${()=>u(j)}>Modifier</button><button class="chip" onClick=${()=>W(j)}>Supprimer</button>`:null}
          ${j.status==="envoye"?s`<button class="chip dark" onClick=${()=>N(`${j.number} accepté`,Ha(j.id,!0,"studio").undo)}>Accord reçu</button>`:null}
          ${j.status==="accepte"&&!e.docs.some(B=>B.from===j.id)&&!e.docs.some(B=>B.projectId===j.projectId&&B.kind==="facture")?s`<button class="chip dark" onClick=${()=>_(j)}>Facturer 40 %</button>`:null}
          ${j.status==="envoyee"?s`<button class="chip dark" onClick=${()=>y(j)}>Encaisser</button>`:null}
          ${Ke(j)?s`<button class="chip" onClick=${()=>z(j)}>Relancer</button>`:null}
        </td>
      </tr>`)}</tbody>
    </table>${g.length>r?s`<p class="pad"><button type="button" class="btn ghost small" onClick=${()=>n(r+24)}>Voir les ${g.length-r} plus anciens</button></p>`:null}</div>`:s`<${ke} title="Aucun document">Aucun ${i==="devis"?"devis":"document"} ne correspond à ce filtre.<//>`}
    ${f?s`<${Pl} db=${e} doc=${f} kind=${f.kind||i} onClose=${()=>u(null)} />`:null}
    ${k?s`<${ga} db=${e} project=${e.projects.find(j=>j.id===S.projectId)} piece=${k} onClose=${()=>o(null)} />`:null}
    ${$?s`<${Te} title=${"Encaisser "+$.number} onClose=${()=>y(null)}>
      <p class="big">${V(Ce($))}</p>
      <p class="simulated">Enregistrement d’un règlement de démonstration : aucun argent ne circule.</p>
      <${U} label="Moyen de paiement"><${le} value=${C} onChange=${j=>d(j.target.value)}>${Object.entries(Rl).map(([j,B])=>s`<option value=${j} key=${j}>${B}</option>`)}<//><//>
      <div class="modal-actions"><button class="btn ghost" onClick=${()=>y(null)}>Annuler</button><button class="btn" onClick=${()=>{let j=jo($.id,C);y(null),N("Règlement enregistré",j.undo)}}>Marquer comme payée</button></div>
    <//>`:null}`}function Pl({db:t,doc:e,kind:a,onClose:o}){let[r,n]=L(()=>(e.lines||[{label:"",amount:0}]).map(u=>({label:u.label,amount:u.amount?String(u.amount/100):""}))),[i,l]=L(""),c=We({projectId:e.projectId||t.projects[0]?.id,title:e.title||"",due:e.due||he(P(),a==="devis"?30:15)},{projectId:qe("le projet"),title:qe("l’objet"),due:qe("l’échéance")}),h=r.reduce((u,$)=>u+Math.round((Number($.amount)||0)*100),0),p=(u,$,y)=>{n(C=>C.map((d,m)=>m===u?{...d,[$]:y}:d)),l("")},v=()=>{let u=t.projects.find(C=>C.id===c.v.projectId),$=t.boards.find(C=>C.projectId===u.id&&C.status==="validee")||t.boards.find(C=>C.projectId===u.id&&C.status==="envoyee");if(!$)return N("Aucune version envoyée ou validée sur ce projet.");let y=Oe(t,$,Je(u,$.roomId)).ht;n([{label:`Acompte de 50 % sur la version ${$.name}`,amount:String(Math.round(y/2)/100)}]),c.v.title||c.setV(C=>({...C,title:"Acompte fournitures 50 %"}))},f=u=>{u.preventDefault();let $=c.check(),y=r.filter(d=>d.label.trim()||d.amount);if(!y.length||y.some(d=>!d.label.trim()||!(Number(d.amount)>0))){l("Chaque ligne a un libellé et un montant positif.");return}if(!$)return;let C=H(d=>{let m={projectId:c.v.projectId,title:c.v.title.trim(),due:c.v.due,lines:y.map(b=>({label:b.label.trim(),amount:Math.round(Number(b.amount)*100)}))};e.id?Object.assign(d.docs.find(b=>b.id===e.id),m):d.docs.push({id:ye(d,"d"),kind:a,number:Ta(d,a),date:P(),status:"brouillon",paidAt:null,payments:[],...m})});N(e.id?"Document mis à jour":"Brouillon créé",C.undo),o()};return s`<${Te} title=${e.id?e.number:a==="devis"?"Nouveau devis":"Nouvelle facture"} onClose=${o} wide>
    <form onSubmit=${f} novalidate>
      <div class="fields">
        <${U} label="Projet" error=${c.errors.projectId}><${le} ...${c.bind("projectId")}>${t.projects.map(u=>s`<option value=${u.id} key=${u.id}>${u.title}</option>`)}<//><//>
        <${U} label="Échéance" error=${c.errors.due}><input type="date" ...${c.bind("due")} /><//>
        <${U} label="Objet" error=${c.errors.title} wide><input type="text" ...${c.bind("title")} /><//>
      </div>
      <fieldset class="doc-lines"><legend>Lignes, hors taxes</legend>
        ${r.map((u,$)=>s`<div key=${$}>
          <input type="text" aria-label=${`Libellé de la ligne ${$+1}`} placeholder="Libellé" value=${u.label} onInput=${y=>p($,"label",y.target.value)} />
          <input type="number" step="0.01" min="0" aria-label=${`Montant HT de la ligne ${$+1}`} placeholder="€ HT" value=${u.amount} onInput=${y=>p($,"amount",y.target.value)} />
          <button type="button" class="icon-btn" aria-label=${`Retirer la ligne ${$+1}`} disabled=${r.length===1} onClick=${()=>n(r.filter((y,C)=>C!==$))}><${re} name="trash" /></button>
        </div>`)}
        <div class="row"><button type="button" class="chip dark" onClick=${()=>n([...r,{label:"",amount:""}])}>Ajouter une ligne</button>
          ${a==="facture"?s`<button type="button" class="chip" onClick=${v}>Acompte depuis la planche</button>`:null}</div>
        ${i?s`<p class="field-error" role="alert">${i}</p>`:null}
      </fieldset>
      <dl class="doc-total"><div><dt>Total HT</dt><dd>${V(h)}</dd></div><div><dt>TVA 20 %</dt><dd>${V(Math.round(h*.2))}</dd></div><div class="grand"><dt>Total TTC</dt><dd>${V(h+Math.round(h*.2))}</dd></div></dl>
      <div class="modal-actions"><button type="button" class="btn ghost" onClick=${o}>Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  <//>`}var Rl,Yi=te(()=>{ve();Re();gt();Me();gt();Ua();yt();je();Ie();Rl={virement:"virement",carte:"carte",chèque:"chèque"}});function ts({id:t}){let e=$e(),[a,o]=L(t?Xe.some(p=>p.id===t)?"maisons":"refs":"matieres"),[r,n]=L(""),[i,l]=L(ie[t]?.name||""),[c,h]=L(null);return s`
    <div class="view-head"><div><h1>Bibliothèque</h1><p>${Object.keys(ea).length} matières, ${St.length} références, ${Xe.length} maisons</p></div></div>
    <${xa} label="Bibliothèque" tab=${a} onTab=${o} tabs=${[["matieres","Matières"],["refs","Références et prix"],["maisons","Fournisseurs"]]} />
    ${a==="matieres"?s`<${zl} db=${e} />`:a==="maisons"?s`<${Dl} db=${e} id=${t} />`:s`<${Nl} db=${e} supplier=${r} setSupplier=${n} q=${i} setQ=${l} onEdit=${h} />`}
    ${c?s`<${Ol} item=${c} onClose=${()=>h(null)} />`:null}`}function zl({db:t}){let[e,a]=L("bois"),[o,r]=L("jour"),[n,i]=L(null),l=es.find(v=>v[0]===e)[2],c=Object.entries(ea).filter(([,v])=>l.includes(v[0])).map(([v,f])=>{let[u,$]=v.split(":"),y=St.filter(C=>C.matter?C.matter===v:u!=="x"&&C.slot===u&&C.look===$&&!C.matter);return{key:v,spec:f,items:y,name:u==="x"?ql[$]:ot[u]?.[$]?.name||$}}),h=v=>t.projects.filter(f=>t.boards.some(u=>u.projectId===f.id&&u.status!=="ecartee"&&v.some($=>Object.values(u.items).includes($.id)))),p=c.find(v=>v.key===n);return s`
    <div class="toolbar"><div class="seg seg-small" role="radiogroup" aria-label="Famille">${es.map(([v,f])=>s`<button role="radio" key=${v} aria-checked=${e===v} onClick=${()=>a(v)}>${f}</button>`)}</div><${sa} mood=${o} onMood=${r} /></div>
    <ul class=${"wall wall-"+o}>${c.map(v=>s`<li key=${v.key}><button type="button" onClick=${()=>i(v.key)}>
      <span style=${`background-image:url(${Aa(v.spec,420,320,Yt(v.key.split(":")[1]),o)})`}></span><b>${v.name}</b><em>${Ve[v.spec[0]]?.name||""}${v.items.length?` · ${v.items.length} réf.`:" · échantillon d’atelier"}</em></button></li>`)}</ul>
    ${p?s`<${Te} title=${p.name} onClose=${()=>i(null)} wide>
      <div class="order-detail">
        <div><span class="wall-big" style=${`background-image:url(${Aa(p.spec,560,420,Yt(p.key.split(":")[1]),o)})`}></span><${sa} mood=${o} onMood=${r} /></div>
        <div><h3>Entretien</h3><p>${Ve[p.spec[0]].daily} ${Ve[p.spec[0]].weekly}</p><p><b>À éviter :</b> ${Ve[p.spec[0]].never}</p>
          <h3>Références</h3>${p.items.length?s`<ul class="pick-list">${p.items.map(v=>{let f=ft(t,v.id);return s`<li key=${v.id}><div><b>${v.name}</b><span>${Xe.find(u=>u.id===v.supplier).name} · ${f.lead} j</span></div><strong>${q(f.sale)}${v.unit==="pièce"?"":" / "+v.unit}</strong></li>`})}</ul>`:s`<p class="muted">Pas encore au catalogue : échantillon conservé à l’atelier.</p>`}
          <h3>Dossiers qui l’emploient</h3>${h(p.items).length?s`<ul class="versions">${h(p.items).slice(0,6).map(v=>s`<li key=${v.id}><a href=${"#/gestion/projets/"+v.id}><b>${v.title}</b></a></li>`)}</ul>`:s`<p class="muted">Aucun pour l’instant.</p>`}</div>
      </div>
    <//>`:null}`}function Dl({db:t,id:e}){let[a,o]=L(Xe.some(p=>p.id===e)?e:Xe[0].id),r=Xe.find(p=>p.id===a),n=Ir[r.id],i=t.orders.filter(p=>ie[p.itemId].supplier===r.id),l=i.filter(p=>p.deliveredAt&&p.eta),c=l.length?Math.round(l.filter(p=>p.deliveredAt<=p.eta).length/l.length*100):100,h=St.filter(p=>p.supplier===r.id).map(p=>ft(t,p.id));return s`<div class="split-view">
    <ul class="split-list panel">${Xe.map(p=>{let v=t.orders.filter(f=>ie[f.itemId].supplier===p.id&&f.status!=="livree");return s`<li key=${p.id}><button type="button" aria-current=${p.id===r.id?"true":null} onClick=${()=>o(p.id)}><b>${p.name}</b><span>${p.contact}</span><em>${v.length?`${v.length} en cours`:""}${v.some(vt)?" · retard":""}</em></button></li>`})}</ul>
    <article class="split-detail panel pad">
      <header class="person"><div><h2>${r.name}</h2><p>${r.contact} · <a href=${"mailto:"+r.email}>${r.email}</a> · ${r.phone}</p></div></header>
      <dl class="file-figures"><div><dt>Remise professionnelle</dt><dd>${n.discount} %</dd></div><div><dt>Achats cumulés HT</dt><dd>${q(oe(i,p=>p.buy))}</dd></div><div><dt>Livré à l’heure</dt><dd>${c} %</dd></div><div><dt>Litiges</dt><dd>${i.filter(p=>p.issue).length}</dd></div></dl>
      <p><b>Règlement :</b> ${n.payment}. ${n.note}</p>
      <h3>Références</h3>
      <ul class="pick-list">${h.map(p=>s`<li key=${p.id}><${_e} item=${p} size=${40} /><div><b>${p.name}</b><span>${gn(p)} · ${p.lead} j</span></div><strong>${V(p.buy)}</strong></li>`)}</ul>
      <h3>Commandes ouvertes</h3>
      <ul class="versions">${i.filter(p=>p.status!=="livree").map(p=>s`<li key=${p.id}><a href=${"#/gestion/achats/"+p.id}><b>${ie[p.itemId].name}</b><span>${p.eta?D(p.eta):"à commander"}</span></a></li>`)}</ul>
    </article>
  </div>`}function Nl({db:t,supplier:e,setSupplier:a,q:o,setQ:r,onEdit:n}){let i=St.map(l=>ft(t,l.id)).filter(l=>(!e||l.supplier===e)&&`${l.name} ${gn(l)}`.toLowerCase().includes(o.trim().toLowerCase()));return s`
    <div class="toolbar">
      <${le} aria-label="Fournisseur" value=${e} onChange=${l=>a(l.target.value)}><option value="">Tous les fournisseurs</option>${Xe.map(l=>s`<option value=${l.id} key=${l.id}>${l.name}</option>`)}<//>
      <label class="search"><${re} name="search" /><input type="search" placeholder="Matière, meuble ou poste" aria-label="Chercher une référence" value=${o} onInput=${l=>r(l.target.value)} /></label>
    </div>
    ${i.length?s`<div class="panel table-wrap"><table class="grid">
      <thead><tr><th>Référence</th><th>Fournisseur</th><th class="r">Achat HT</th><th class="r">Vente HT</th><th class="r">Marge</th><th class="r">Délai</th><th><span class="sr">Actions</span></th></tr></thead>
      <tbody>${i.map(l=>s`<tr key=${l.id}>
        <td data-th="Référence"><div class="ref-cell"><${_e} item=${l} size=${42} /><span><b>${l.name}</b><em>${gn(l)}${l.unit==="pièce"?"":", au "+l.unit}</em></span></div></td>
        <td data-th="Fournisseur">${Xe.find(c=>c.id===l.supplier).name}</td>
        <td data-th="Achat HT" class="r">${V(l.buy)}</td>
        <td data-th="Vente HT" class="r">${V(l.sale)}</td>
        <td data-th="Marge" class="r">${Math.round((l.sale-l.buy)/l.sale*100)} %</td>
        <td data-th="Délai" class="r">${l.lead} j</td>
        <td class="actions"><button class="chip" onClick=${()=>n(l)}>Modifier</button></td>
      </tr>`)}</tbody>
    </table></div>`:s`<${ke} title="Aucune référence ne correspond" />`}`}function Ol({item:t,onClose:e}){let a=We({buy:t.buy/100,sale:t.sale/100,lead:t.lead},{buy:r=>Number(r)>0?"":"Montant positif.",sale:(r,n)=>Number(r)>=Number(n.buy)?"":"La vente ne peut pas être sous le prix d’achat.",lead:r=>Number.isInteger(Number(r))&&Number(r)>=0&&Number(r)<366?"":"Jours entiers, moins d’un an."}),o=r=>{if(r.preventDefault(),!a.check())return;let n=a.v,i=H(l=>{l.prices[t.id]={buy:Math.round(Number(n.buy)*100),sale:Math.round(Number(n.sale)*100),lead:Number(n.lead)}});N("Référence mise à jour, planches recalculées",i.undo),e()};return s`<${Te} title=${t.name} onClose=${e}>
    <form onSubmit=${o} novalidate>
      <div class="fields">
        <${U} label="Prix d’achat HT (€)" error=${a.errors.buy}><input type="number" step="0.01" ...${a.bind("buy")} /><//>
        <${U} label="Prix de vente HT (€)" error=${a.errors.sale}><input type="number" step="0.01" ...${a.bind("sale")} /><//>
        <${U} label="Délai de livraison (jours)" error=${a.errors.lead} wide><input type="number" ...${a.bind("lead")} /><//>
      </div>
      <p class="fine">Les achats déjà validés gardent leur montant.</p>
      <div class="modal-actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  <//>`}var gn,es,ql,as=te(()=>{ve();Re();Ye();Me();je();kt();Ma();uo();qa();rt();yt();Ie();gn=t=>nt[t.slot]||"Hors planche",es=[["bois","Bois",[0,1,13]],["pierre","Pierre et terre",[2,3,4,12,19,20]],["mur","Enduits et peintures",[5,6]],["textile","Textiles et cuirs",[7,8,9,10,11,14,15,16,21]],["metal","Métal et papier",[17,18]]],ql={zelligeVert:"Zellige vert",zelligeBlanc:"Zellige blanc",zelligeTerre:"Zellige terre cuite",zelligeBleu:"Zellige bleu",carraraBlanc:"Marbre blanc",marbreRouge:"Marbre rouge",ardoise:"Ardoise",quartzite:"Quartzite",laiton:"Laiton brossé",inox:"Inox",bronze:"Bronze patiné",acierNoir:"Acier noir",cheneBlanchi:"Chêne blanchi",frene:"Frêne",cannage:"Cannage",papierRiz:"Papier de riz",grisRose:"Enduit gris rosé",badigeonVert:"Badigeon vert d’eau",laqueLait:"Laque lait",laqueSang:"Laque sang-de-bœuf",linBleu:"Lin bleu",linLait:"Lin lait",drapOcre:"Drap ocre",laineGrise:"Laine grise",gresIvoire:"Grès ivoire",gresNoir:"Grès noir",veloursPrune:"Velours prune",cuirNaturel:"Cuir naturel"}});function os(){let t=$e(),e=$o(t),[a,o]=L(null),[r,n]=L("margin"),i=oe(e,k=>k.value),l=oe(e,k=>k.previous),c=t.projects.map(k=>({p:k,...Ft(t,k),b:bt(t,k)})).filter(k=>k.fees||k.goods),h=[...c].sort((k,z)=>r==="margin"?z.margin-k.margin:r==="rate"?k.rate-z.rate:z.hours-k.hours),p=e[0].month+"-01",v=t.docs.flatMap(k=>(k.payments||[]).map(z=>({...z,d:k}))).filter(k=>a?k.date.startsWith(a):k.date>=p),f=k=>k.d.title.startsWith("Fournitures")||k.d.title.includes("version")?"Fournitures":at(t,k.d.projectId).offer==="conseil"?"Honoraires de conseil":"Honoraires de projet complet",u=k=>Object.entries(v.reduce((z,G)=>(z[k(G)]=(z[k(G)]||0)+G.amount,z),{})).sort((z,G)=>G[1]-z[1]),$=t.time.filter(k=>a?k.date.startsWith(a):k.date>=p),y=c.filter(k=>k.b.validated>k.p.budget),C=t.orders.filter(vt),d=t.orders.filter(k=>k.issue?.status==="ouvert"),m=t.docs.filter(Ke),b=t.docs.filter(k=>k.kind==="devis"&&k.status==="envoye"&&k.date<he(P(),-10)),x=c.filter(k=>Vt(k.p)&&k.fees&&k.rate<.45),g=[...m.map(k=>["Impayé",`${k.number}, ${V(Ce(k))}, ${Ze(t,at(t,k.projectId)).name}`,"#/gestion/honoraires/"+k.id]),...y.map(k=>["Budget dépassé",`${k.p.title} : ${q(k.b.validated-k.p.budget)} au-delà de l’enveloppe`,"#/gestion/projets/"+k.p.id]),...C.map(k=>["Livraison en retard",`${ie[k.itemId].name}, ${at(t,k.projectId).title}`,"#/gestion/achats/"+k.id]),...d.map(k=>["Litige",`${ie[k.itemId].name}, ${at(t,k.projectId).title}`,"#/gestion/achats/"+k.id]),...b.map(k=>["Devis sans réponse",`${k.number} depuis le ${D(k.date)}, ${at(t,k.projectId).title}`,"#/gestion/honoraires/"+k.id]),...x.map(k=>["Marge faible",`${k.p.title} : ${Math.round(k.rate*100)} % après ${ue(k.hours)} h`,"#/gestion/projets/"+k.p.id])],I=()=>zt("marges",["Projet","Client","Étape","Honoraires HT","Marge fournitures HT","Heures","Coût du temps","Marge studio HT"],h.map(k=>[k.p.title,Ze(t,k.p).name,$t(k.p.stage),De(k.fees),De(k.goods),ue(k.hours),De(k.cost),De(k.margin)])),S=l?Math.round((i-l)/l*100):0;return s`
    <div class="view-head"><div><h1>Pilotage</h1><p>${q(i)} encaissés sur douze mois, ${l?`${S>=0?"+":""}${S} % sur l’année précédente`:"première année complète"}</p></div>
      <button class="btn ghost" onClick=${I}>Exporter les marges</button></div>
    <div class="pilot">
      <section class="panel pad pilot-main"><h2>Encaissements TTC</h2><${Ao} data=${e} selected=${a} onPick=${k=>o(a===k?null:k)} />
        <p class="fine">${a?`Les répartitions ci-contre portent sur ${Ga(a)}. Cliquez à nouveau pour revenir aux douze mois.`:"Cliquez un mois pour voir sa répartition."}</p></section>
      <section class="panel pad"><h2>Par nature${a?`, ${Ga(a)}`:""}</h2><${qt} rows=${u(f)} />
        <h2>Par responsable</h2><${qt} rows=${u(k=>Se.find(z=>z.id===at(t,k.d.projectId).lead).name)} />
        <h2>Heures passées</h2><${qt} rows=${Se.map(k=>{let z=oe($.filter(G=>G.who===k.id),G=>G.hours);return[k.name,z,`${ue(z)} h`]})} /></section>
      <section class="panel pad alerts"><h2>Ce qui dérape <span>${g.length}</span></h2>
        ${g.length?s`<ul>${g.map(([k,z,G],Z)=>s`<li key=${Z}><a href=${G}><em>${k}</em>${z}</a></li>`)}</ul>`:s`<p class="muted">Rien à signaler.</p>`}</section>
    </div>
    <section class="panel">
      <header class="pad-head pad"><h2>Ce que rapporte chaque dossier</h2>
        <div class="seg seg-small" role="radiogroup" aria-label="Trier par">${[["margin","Marge"],["rate","Les plus fragiles"],["hours","Temps passé"]].map(([k,z])=>s`<button role="radio" key=${k} aria-checked=${r===k} onClick=${()=>n(k)}>${z}</button>`)}</div></header>
      <div class="table-wrap"><table class="grid compact"><thead><tr><th>Projet</th><th>Suivi</th><th class="r">Honoraires HT</th><th class="r">Fournitures</th><th class="r">Temps</th><th class="r">Marge studio</th><th class="r">Taux</th></tr></thead>
        <tbody>${h.map(k=>s`<tr key=${k.p.id} onClick=${()=>ae("#/gestion/projets/"+k.p.id)}><td data-th="Projet"><a href=${"#/gestion/projets/"+k.p.id}>${k.p.title}</a></td><td data-th="Suivi"><${Be} id=${k.p.lead} /></td><td data-th="Honoraires HT" class="r">${q(k.fees)}</td><td data-th="Fournitures" class="r">${q(k.goods)}</td><td data-th="Temps" class="r">${ue(k.hours)} h</td><td data-th="Marge studio" class="r">${q(k.margin)}</td><td data-th="Taux" class=${"r"+(k.rate<.45?" bad":"")}>${Math.round(k.rate*100)} %</td></tr>`)}</tbody></table></div>
    </section>`}var ns=te(()=>{ve();Re();Me();Ye();Mt();je();Wa();Ie();yt()});function rs(){let[t,e]=L("tarifs"),a=$e();return s`
    <div class="view-head"><div><h1>Réglages</h1><p>${a.settings.studio.address} · SIRET fictif ${a.settings.studio.siret}</p></div></div>
    <${xa} label="Réglages" tab=${t} onTab=${e} tabs=${[["tarifs","Tarifs et échéances"],["equipe","Équipe et congés"],["modeles","Modèles"],["studio","Coordonnées"]]} />
    ${t==="equipe"?s`<${Hl} db=${a} />`:t==="modeles"?s`<${Fl} db=${a} />`:t==="studio"?s`<${Vl} db=${a} />`:s`<${Bl} db=${a} />`}`}function Bl({db:t}){let e=t.settings,a=We({avantProjet:Ja(e.rates.avantProjet),complet:Ja(e.rates.complet),conseil:Ja(e.rates.conseil),deposit:e.deposit,paymentDays:e.paymentDays,piece:Ja(e.public.piece),design:Ja(e.public.design),follow:e.public.follow},Object.fromEntries(["avantProjet","complet","conseil","paymentDays","piece","design","follow"].map(n=>[n,i=>Number(i)>=0&&i!==""?"":"Valeur positive."]).concat([["deposit",n=>Number(n)>=10&&Number(n)<=60?"":"Entre 10 et 60 %."]]))),o=n=>{if(n.preventDefault(),!a.check())return;let i=a.v,l=h=>Math.round(Number(h)*100),c=H(h=>Object.assign(h.settings,{rates:{avantProjet:l(i.avantProjet),complet:l(i.complet),conseil:l(i.conseil)},deposit:Number(i.deposit),paymentDays:Number(i.paymentDays),public:{piece:l(i.piece),design:l(i.design),follow:Number(i.follow)}}));N("Réglages enregistrés",c.undo)},r=(n,i,l)=>s`<${U} label=${i} hint=${l} error=${a.errors[n]}><input type="number" step="1" ...${a.bind(n)} /><//>`;return s`<form class="settings" onSubmit=${o} novalidate>
    <section class="panel pad form-grid"><h2 class="wide">Honoraires des nouveaux dossiers, HT par m²</h2>
      ${r("avantProjet","Avant-projet (€)","Devis créé à l’acceptation d’une demande.")}${r("complet","Projet complet (€)","Estimation affichée sur les demandes.")}${r("conseil","Mission de conseil (€)")}
      ${r("deposit","Acompte (%)","Mention des devis et des contrats.")}${r("paymentDays","Délai de règlement (jours)","Échéance des nouvelles factures.")}</section>
    <section class="panel pad form-grid"><h2 class="wide">Estimation affichée sur le site public</h2>
      ${r("piece","Forfait une pièce (€)")}${r("design","Conception (€ par m²)")}${r("follow","Suivi (% des fournitures)")}
      <p class="fine wide">Modifiez puis revenez sur le site : l’estimateur change aussitôt.</p></section>
    <div class="row end"><button class="btn" type="submit">Enregistrer les tarifs</button></div>
  </form>`}function Hl({db:t}){let[e,a]=L("ar"),o=We({from:"",to:"",label:"Congés"},{from:qe("le début"),to:(n,i)=>n&&n>=i.from?"":"La fin précède le début.",label:qe("un motif")}),r=n=>{if(n.preventDefault(),!o.check())return;let i=t.appointments.filter(c=>c.who===e&&c.date>=o.v.from&&c.date<=o.v.to&&c.status!=="annule"),l=H(c=>{c.settings.leaves.push({who:e,...o.v})});N(i.length?`Congés notés : ${i.length} rendez-vous à déplacer`:"Congés notés, créneaux fermés sur le site",l.undo)};return s`<div class="settings">
    <section class="panel table-wrap"><table class="grid"><thead><tr><th>Personne</th><th>Jours</th><th>Contact</th><th class="r">Coût horaire (€)</th></tr></thead>
      <tbody>${Se.map(n=>s`<tr key=${n.id}><td data-th="Personne"><${Be} id=${n.id} name /><em>${n.role}</em></td><td data-th="Jours">${n.days.length===4?"Lundi au jeudi":"Lundi au vendredi"}</td><td data-th="Contact">${n.email}<br />${n.phone}</td>
        <td data-th="Coût horaire" class="r"><input type="number" min="10" aria-label=${"Coût horaire de "+n.name} value=${t.settings.hourly[n.id]/100} onChange=${i=>{let l=Number(i.target.value);l>=10&&N("Coût mis à jour : les marges sont recalculées",H(c=>{c.settings.hourly[n.id]=Math.round(l*100)}).undo)}} /></td></tr>`)}</tbody></table></section>
    <section class="panel pad"><h2>Absences</h2>
      <ul class="log">${[...t.settings.leaves].sort((n,i)=>i.from.localeCompare(n.from)).map((n,i)=>s`<li key=${n.who+n.from}><${Be} id=${n.who} /><div><b>${n.label}</b><span>${D(n.from)} au ${D(n.to)}</span></div>${n.to>=P()?s`<button class="chip" onClick=${()=>N("Absence retirée",H(l=>{l.settings.leaves=l.settings.leaves.filter(c=>!(c.who===n.who&&c.from===n.from))}).undo)}>Retirer</button>`:null}</li>`)}</ul>
      <form class="form-grid" onSubmit=${r} novalidate>
        <${U} label="Personne"><${le} value=${e} onChange=${n=>a(n.target.value)}>${Se.map(n=>s`<option key=${n.id} value=${n.id}>${n.name}</option>`)}<//><//>
        <${U} label="Motif" error=${o.errors.label}><input type="text" ...${o.bind("label")} /><//>
        <${U} label="Du" error=${o.errors.from}><input type="date" ...${o.bind("from")} /><//>
        <${U} label="Au" error=${o.errors.to}><input type="date" ...${o.bind("to")} /><//>
        <div class="row end wide"><button class="btn small" type="submit">Ajouter l’absence</button></div>
      </form>
    </section>
  </div>`}function Fl({db:t}){let[e,a]=L(t.templates[0].id),o=t.templates.find(i=>i.id===e)||t.templates[0],r=i=>H(l=>Object.assign(l.templates.find(c=>c.id===o.id),i)),n=()=>{let i=H(l=>{let c=ye(l,"t");return l.templates.push({id:c,kind:"message",name:"Nouveau modèle",body:`Bonjour {prénom},
`}),c});a(i.result)};return s`<div class="split-view">
    <ul class="split-list panel">${t.templates.map(i=>s`<li key=${i.id}><button type="button" aria-current=${i.id===o.id?"true":null} onClick=${()=>a(i.id)}><b>${i.name}</b><span>${i.kind==="cr"?"Compte rendu":"Message"}</span></button></li>`)}
      <li><button type="button" onClick=${n}><b><${re} name="plus" /> Nouveau modèle</b></button></li></ul>
    <section class="split-detail panel pad">
      <label class="field"><span class="field-label">Nom</span><input type="text" value=${o.name} onChange=${i=>r({name:i.target.value.trim()||o.name})} /></label>
      <label class="field"><span class="field-label">Texte</span><textarea rows="10" value=${o.body} onChange=${i=>r({body:i.target.value})}></textarea></label>
      <p class="fine">{prénom} est remplacé à l’insertion. Les modèles de message apparaissent dans les échanges de chaque dossier, la relance sert aux factures en retard.</p>
    </section>
  </div>`}function Vl({db:t}){let e=We({...t.settings.studio},{address:qe("l’adresse"),phone:qe("le téléphone"),email:qe("le courriel")});return s`<form class="settings" onSubmit=${o=>{o.preventDefault(),e.check()&&N("Coordonnées mises à jour sur les documents",H(r=>{r.settings.studio={...e.v}}).undo)}} novalidate><section class="panel pad form-grid"><h2 class="wide">En-tête des devis, factures et comptes rendus</h2>
    <${U} label="Adresse" error=${e.errors.address} wide><input type="text" ...${e.bind("address")} /><//>
    <${U} label="Téléphone" error=${e.errors.phone}><input type="tel" ...${e.bind("phone")} /><//>
    <${U} label="Courriel" error=${e.errors.email}><input type="email" ...${e.bind("email")} /><//>
    <div class="row end wide"><button class="btn" type="submit">Enregistrer</button></div>
  </section></form>`}var Ja,is=te(()=>{ve();Re();Me();Mt();je();Ie();yt();Ja=t=>String(t/100)});var ss={};jn(ss,{Gestion:()=>Wl});function Gl(t,e){let a=o=>o.toLowerCase().includes(e);return[...t.projects.filter(o=>a(`${o.title} ${Ze(t,o).name}`)).slice(0,5).map(o=>({key:o.id,kind:"Projet",label:o.title,sub:Ze(t,o).name,to:"#/gestion/projets/"+o.id})),...t.clients.filter(o=>a(`${o.name} ${o.address} ${o.email}`)).slice(0,4).map(o=>({key:o.id,kind:"Client",label:o.name,sub:o.address,to:"#/gestion/clients/"+o.id})),...t.requests.filter(o=>o.status==="nouvelle"&&a(o.name)).map(o=>({key:o.id,kind:"Demande",label:o.name,sub:o.room,to:"#/gestion/demandes/"+o.id})),...t.docs.filter(o=>a(o.number)).slice(0,4).map(o=>({key:o.id,kind:"Document",label:o.number,sub:o.title,to:"#/gestion/honoraires/"+o.id})),...Object.values(ie).filter(o=>a(o.name)).slice(0,4).map(o=>({key:o.id,kind:"Référence",label:o.name,sub:Xe.find(r=>r.id===o.supplier).name,to:"#/gestion/references/"+o.id})),...t.artisans.filter(o=>a(`${o.name} ${o.trade}`)).map(o=>({key:o.id,kind:"Artisan",label:o.name,sub:o.trade,to:"#/gestion/artisans/"+o.id}))].slice(0,9)}function Wl({path:t}){let e=$e(),[a="",o]=t,[r,n]=L(!1),[i,l]=L(""),[c,h]=L(0),p=Le(null);pe(()=>{n(!1),l(""),window.scrollTo(0,0)},[a,o]),pe(()=>{let d=m=>{(m.metaKey||m.ctrlKey)&&m.key.toLowerCase()==="k"&&(m.preventDefault(),p.current?.focus())};return document.addEventListener("keydown",d),()=>document.removeEventListener("keydown",d)},[]);let v={demandes:e.requests.filter(d=>d.status==="nouvelle").length,achats:e.orders.filter(d=>d.status==="a_commander"||vt(d)||d.issue?.status==="ouvert").length,honoraires:e.docs.filter(Ke).length},f=i.trim().length>1?Gl(e,i.trim().toLowerCase()):[],u=d=>{l(""),p.current.blur(),ae(d.to)},$=d=>{d.key==="ArrowDown"&&(d.preventDefault(),h(m=>Math.min(f.length-1,m+1))),d.key==="ArrowUp"&&(d.preventDefault(),h(m=>Math.max(0,m-1))),d.key==="Enter"&&f[c]&&u(f[c]),d.key==="Escape"&&(l(""),p.current.blur())},y=([d,m,b])=>s`<a key=${d} href=${"#/gestion"+(d?"/"+d:"")} aria-current=${a===d?"page":null}>
    <${re} name=${b} /><span>${m}</span>${v[d]?s`<i>${v[d]}</i>`:null}
  </a>`,C=Ul[a]||$n;return s`<div class="app">
    <aside class="side">
      <a class="wordmark" href="#/">Vesperal</a>
      <nav aria-label="Gestion">${yn.map(d=>s`${d[3]?s`<p key=${d[3]}>${d[3]}</p>`:null}${y(d)}`)}</nav>
      <button class="side-reset" onClick=${ra}>Réinitialiser la démonstration</button>
    </aside>
    <div class="app-main">
      <header class="app-top">
        <div class="global-search">
          <${re} name="search" />
          <input ref=${p} type="search" placeholder="Chercher un projet, un client, une référence" aria-label="Recherche générale" value=${i} onInput=${d=>{l(d.target.value),h(0)}} onKeyDown=${$} />
          <kbd>⌘ K</kbd>
          ${i.trim().length>1?s`<ul class="search-results">${f.length?f.map((d,m)=>s`<li key=${d.kind+d.key}><a href=${d.to} class=${m===c?"on":""} onClick=${()=>l("")}><em>${d.kind}</em><b>${d.label}</b><span>${d.sub}</span></a></li>`):s`<li class="none">Rien ne correspond à « ${i} ».</li>`}</ul>`:null}
        </div>
      </header>
      <main key=${a+(a==="projets"&&o||"")}>
        ${a==="projets"?o?s`<${Ni} id=${o} tab=${t[2]} />`:s`<${qi} />`:s`<${C} id=${o} />`}
      </main>
    </div>
    <nav class="tabbar" aria-label="Gestion, accès rapide">
      ${yn.filter(([d])=>xn.includes(d)).map(([d,m,b])=>y([d,d===""?"Accueil":d==="planche"?"Planche":m,b]))}
      <button aria-expanded=${r} class=${xn.includes(a)?"":"on"} onClick=${()=>n(!r)}><${re} name="more" /><span>Plus</span></button>
    </nav>
    ${r?s`<div class="sheet-veil" onClick=${d=>d.target===d.currentTarget&&n(!1)}>
      <nav class="sheet" aria-label="Autres vues">${yn.filter(([d])=>!xn.includes(d)).map(y)}<button onClick=${ra}>Réinitialiser la démonstration</button></nav>
    </div>`:null}
  </div>`}var yn,xn,Ul,ls=te(()=>{ve();Re();Ie();yo();Me();Ye();yt();Ti();Pi();zi();Oi();Hi();Vi();Wi();Ki();Qi();Yi();as();ns();is();yn=[["","Aujourd’hui","home"],["demandes","Demandes","chat"],["agenda","Agenda","calendar"],["projets","Projets","folder","Dossiers"],["clients","Clients","eye"],["planche","Planche de matières","board"],["achats","Commandes","truck","Fabrication"],["artisans","Artisans","copy"],["references","Bibliothèque","tag"],["honoraires","Honoraires","money","Argent"],["pilotage","Pilotage","search"],["reglages","Réglages","more"]],xn=["","projets","planche","agenda"],Ul={"":$n,demandes:Ri,agenda:Zi,clients:Bi,planche:Fi,achats:Gi,artisans:Ji,references:ts,honoraires:Xi,pilotage:os,reglages:rs}});var Mn="venio-demo-",Ln="venio-demos-ouvertes",_n=Mn+"11-architecte-interieur",ps=3e6,An=t=>t.startsWith(Mn),Ro=t=>t===_n||t.startsWith(`${_n}-`),Za=t=>t.length*(/[^\0-\xff]/.test(t)?2:1);try{let t=()=>Object.keys(localStorage).filter(An),e=Storage.prototype.setItem,a=()=>{try{return JSON.parse(localStorage.getItem(Ln))||{}}catch{return{}}},o=i=>{try{e.call(localStorage,Ln,JSON.stringify(i))}catch{}},r=i=>{let l=a();o(Object.fromEntries(t().map(c=>[c,i.includes(c)?Date.now():l[c]??0])))},n=(i,l,c)=>{let h=a(),p=new Map(t().filter(u=>u!==i).map(u=>[u,Za(u)+Za(localStorage.getItem(u)??"")])),v=[...p.values()].reduce((u,$)=>u+$,Za(i)+Za(l)),f=[];for(let u of[...p.keys()].filter($=>!Ro($)).sort(($,y)=>(h[$]??0)-(h[y]??0))){if(v<=c)break;v-=p.get(u),f.push(u),delete h[u]}if(f.length){o(h);for(let u of f)localStorage.removeItem(u)}};r(t().filter(Ro)),Storage.prototype.setItem=function(i,l){let c=String(i);if(!An(c)||this!==localStorage)return e.call(this,i,l);let h=String(l);n(c,h,ps);try{e.call(this,c,h)}catch{n(c,h,0),e.call(this,c,h)}r([c])},addEventListener("storage",i=>{i.key&&Ro(i.key)&&i.newValue===null&&!(i.key in a())&&i.stopImmediatePropagation()},!0)}catch{}ve();yo();Ie();var Zs=t=>t.replace(/ ([:;?!»%€])/g," $1").replace(/« /g,"« ").replace(/(\d) (h|m²|ml|jours?)(?=\s|[.,;)]|$)/g,"$1 $2").replace(/(\d) h (\d)/g,"$1 h $2"),xo=t=>{if(t.nodeType===3){let e=Zs(t.data);e!==t.data&&(t.data=e);return}t.nodeType!==1||t.tagName==="TEXTAREA"||t.childNodes.forEach(xo)};function ti(t){xo(t),new MutationObserver(e=>{for(let a of e)a.type==="characterData"?xo(a.target):a.addedNodes.forEach(xo)}).observe(t,{subtree:!0,childList:!0,characterData:!0})}var cs=()=>{let[t="",...e]=window.location.hash.replace(/^#\/?/,"").split("/").filter(Boolean);return{face:t==="client"||t==="gestion"?t:"site",path:e}};function Jl({face:t}){return s`<nav class="switcher" aria-label="Faces de la démonstration">
    ${[["site","#/","Site"],["client","#/client","Espace client"],["gestion","#/gestion","Gestion"]].map(([e,a,o])=>s`<a key=${e} href=${a} aria-current=${t===e?"page":null}>${e==="client"?s`<span class="wide">Espace client</span><span class="narrow">Client</span>`:o}</a>`)}
  </nav>`}var Kl={client:()=>Promise.resolve().then(()=>(vn(),Ei)).then(t=>t.Client),gestion:()=>Promise.resolve().then(()=>(ls(),ss)).then(t=>t.Gestion)},kn={};function Zl({face:t,path:e}){let[,a]=L(0);pe(()=>{kn[t]||Kl[t]().then(r=>{kn[t]=r,a(n=>n+1)})},[t]);let o=kn[t];return o?s`<${o} path=${e} />`:s`<p class="loading" role="status">Ouverture de l’atelier…</p>`}function Ql(){let[t,e]=L(cs);return pe(()=>{let a=()=>e(cs());return window.addEventListener("hashchange",a),()=>window.removeEventListener("hashchange",a)},[]),pe(()=>{document.documentElement.dataset.face=t.face,document.title={site:"Studio Vesperal, architecture intérieure",client:"Espace client, Studio Vesperal",gestion:"Gestion, Studio Vesperal"}[t.face]},[t.face]),s`
    <${Jl} face=${t.face} />
    ${t.face==="site"?s`<${ei} />`:s`<${Zl} face=${t.face} path=${t.path} key=${t.face} />`}
    <${Nr} />
    <${Br} />`}var us=document.getElementById("app");us.textContent="";ar(s`<${Ql} />`,us);ti(document.body);
