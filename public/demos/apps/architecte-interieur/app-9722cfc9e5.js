var hs=Object.defineProperty;var Y=(t,e,a)=>()=>{if(a)throw a[0];try{return t&&(e=t(t=0)),e}catch(o){throw a=[o],o}};var In=(t,e)=>{for(var a in e)hs(t,a,{get:e[a],enumerable:!0})};function Yt(t,e){for(var a in e)t[a]=e[a];return t}function Xn(t){var e=t.parentNode;e&&e.removeChild(t)}function Yn(t,e,a){var o,r,n,i={};for(n in e)n=="key"?o=e[n]:n=="ref"?r=e[n]:i[n]=e[n];if(arguments.length>2&&(i.children=arguments.length>3?co.call(arguments,2):a),typeof t=="function"&&t.defaultProps!=null)for(n in t.defaultProps)i[n]===void 0&&(i[n]=t.defaultProps[n]);return oo(t,i,o,r,null)}function oo(t,e,a,o,r){var n={type:t,props:e,key:a,ref:o,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:r??++Kn};return ue.vnode!=null&&ue.vnode(n),n}function uo(t){return t.children}function no(t,e){this.props=t,this.context=e}function va(t,e){if(e==null)return t.__?va(t.__,t.__.__k.indexOf(t)+1):null;for(var a;e<t.__k.length;e++)if((a=t.__k[e])!=null&&a.__e!=null)return a.__e;return typeof t.type=="function"?va(t):null}function er(t){var e,a;if((t=t.__)!=null&&t.__c!=null){for(t.__e=t.__c.base=null,e=0;e<t.__k.length;e++)if((a=t.__k[e])!=null&&a.__e!=null){t.__e=t.__c.base=a.__e;break}return er(t)}}function zn(t){(!t.__d&&(t.__d=!0)&&Aa.push(t)&&!so.__r++||qn!==ue.debounceRendering)&&((qn=ue.debounceRendering)||Zn)(so)}function so(){for(var t;so.__r=Aa.length;)t=Aa.sort(function(e,a){return e.__v.__b-a.__v.__b}),Aa=[],t.some(function(e){var a,o,r,n,i,l;e.__d&&(i=(n=(a=e).__v).__e,(l=a.__P)&&(o=[],(r=Yt({},n)).__v=n.__v+1,Ho(l,n,r,a.__n,l.ownerSVGElement!==void 0,n.__h!=null?[i]:null,o,i??va(n),n.__h),nr(o,n),n.__e!=i&&er(n)))})}function tr(t,e,a,o,r,n,i,l,c,$){var d,v,f,p,h,g,k,m=o&&o.__k||Qn,u=m.length;for(a.__k=[],d=0;d<e.length;d++)if((p=a.__k[d]=(p=e[d])==null||typeof p=="boolean"?null:typeof p=="string"||typeof p=="number"||typeof p=="bigint"?oo(null,p,null,null,p):Array.isArray(p)?oo(uo,{children:p},null,null,null):p.__b>0?oo(p.type,p.props,p.key,null,p.__v):p)!=null){if(p.__=a,p.__b=a.__b+1,(f=m[d])===null||f&&p.key==f.key&&p.type===f.type)m[d]=void 0;else for(v=0;v<u;v++){if((f=m[v])&&p.key==f.key&&p.type===f.type){m[v]=void 0;break}f=null}Ho(t,p,f=f||io,r,n,i,l,c,$),h=p.__e,(v=p.ref)&&f.ref!=v&&(k||(k=[]),f.ref&&k.push(f.ref,null,p),k.push(v,p.__c||h,p)),h!=null?(g==null&&(g=h),typeof p.type=="function"&&p.__k!=null&&p.__k===f.__k?p.__d=c=ar(p,c,t):c=or(t,p,f,m,h,c),$||a.type!=="option"?typeof a.type=="function"&&(a.__d=c):t.value=""):c&&f.__e==c&&c.parentNode!=t&&(c=va(f))}for(a.__e=g,d=u;d--;)m[d]!=null&&(typeof a.type=="function"&&m[d].__e!=null&&m[d].__e==a.__d&&(a.__d=va(o,d+1)),ir(m[d],m[d]));if(k)for(d=0;d<k.length;d++)rr(k[d],k[++d],k[++d])}function ar(t,e,a){var o,r;for(o=0;o<t.__k.length;o++)(r=t.__k[o])&&(r.__=t,e=typeof r.type=="function"?ar(r,e,a):or(a,r,r,t.__k,r.__e,e));return e}function or(t,e,a,o,r,n){var i,l,c;if(e.__d!==void 0)i=e.__d,e.__d=void 0;else if(a==null||r!=n||r.parentNode==null)e:if(n==null||n.parentNode!==t)t.appendChild(r),i=null;else{for(l=n,c=0;(l=l.nextSibling)&&c<o.length;c+=2)if(l==r)break e;t.insertBefore(r,n),i=n}return i!==void 0?i:r.nextSibling}function Dn(t,e,a){e[0]==="-"?t.setProperty(e,a):t[e]=a==null?"":typeof a!="number"||xs.test(e)?a:a+"px"}function ao(t,e,a,o,r){var n;e:if(e==="style")if(typeof a=="string")t.style.cssText=a;else{if(typeof o=="string"&&(t.style.cssText=o=""),o)for(e in o)a&&e in a||Dn(t.style,e,"");if(a)for(e in a)o&&a[e]===o[e]||Dn(t.style,e,a[e])}else if(e[0]==="o"&&e[1]==="n")n=e!==(e=e.replace(/Capture$/,"")),e=e.toLowerCase()in t?e.toLowerCase().slice(2):e.slice(2),t.l||(t.l={}),t.l[e+n]=a,a?o||t.addEventListener(e,n?On:Nn,n):t.removeEventListener(e,n?On:Nn,n);else if(e!=="dangerouslySetInnerHTML"){if(r)e=e.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(e!=="href"&&e!=="list"&&e!=="form"&&e!=="tabIndex"&&e!=="download"&&e in t)try{t[e]=a??"";break e}catch{}typeof a=="function"||(a!=null&&(a!==!1||e[0]==="a"&&e[1]==="r")?t.setAttribute(e,a):t.removeAttribute(e))}}function Nn(t){this.l[t.type+!1](ue.event?ue.event(t):t)}function On(t){this.l[t.type+!0](ue.event?ue.event(t):t)}function Ho(t,e,a,o,r,n,i,l,c){var $,d,v,f,p,h,g,k,m,u,b,y=e.type;if(e.constructor!==void 0)return null;a.__h!=null&&(c=a.__h,l=e.__e=a.__e,e.__h=null,n=[l]),($=ue.__b)&&$(e);try{e:if(typeof y=="function"){if(k=e.props,m=($=y.contextType)&&o[$.__c],u=$?m?m.props.value:$.__:o,a.__c?g=(d=e.__c=a.__c).__=d.__E:("prototype"in y&&y.prototype.render?e.__c=d=new y(k,u):(e.__c=d=new no(k,u),d.constructor=y,d.render=Cs),m&&m.sub(d),d.props=k,d.state||(d.state={}),d.context=u,d.__n=o,v=d.__d=!0,d.__h=[]),d.__s==null&&(d.__s=d.state),y.getDerivedStateFromProps!=null&&(d.__s==d.state&&(d.__s=Yt({},d.__s)),Yt(d.__s,y.getDerivedStateFromProps(k,d.__s))),f=d.props,p=d.state,v)y.getDerivedStateFromProps==null&&d.componentWillMount!=null&&d.componentWillMount(),d.componentDidMount!=null&&d.__h.push(d.componentDidMount);else{if(y.getDerivedStateFromProps==null&&k!==f&&d.componentWillReceiveProps!=null&&d.componentWillReceiveProps(k,u),!d.__e&&d.shouldComponentUpdate!=null&&d.shouldComponentUpdate(k,d.__s,u)===!1||e.__v===a.__v){d.props=k,d.state=d.__s,e.__v!==a.__v&&(d.__d=!1),d.__v=e,e.__e=a.__e,e.__k=a.__k,e.__k.forEach(function(x){x&&(x.__=e)}),d.__h.length&&i.push(d);break e}d.componentWillUpdate!=null&&d.componentWillUpdate(k,d.__s,u),d.componentDidUpdate!=null&&d.__h.push(function(){d.componentDidUpdate(f,p,h)})}d.context=u,d.props=k,d.state=d.__s,($=ue.__r)&&$(e),d.__d=!1,d.__v=e,d.__P=t,$=d.render(d.props,d.state,d.context),d.state=d.__s,d.getChildContext!=null&&(o=Yt(Yt({},o),d.getChildContext())),v||d.getSnapshotBeforeUpdate==null||(h=d.getSnapshotBeforeUpdate(f,p)),b=$!=null&&$.type===uo&&$.key==null?$.props.children:$,tr(t,Array.isArray(b)?b:[b],e,a,o,r,n,i,l,c),d.base=e.__e,e.__h=null,d.__h.length&&i.push(d),g&&(d.__E=d.__=null),d.__e=!1}else n==null&&e.__v===a.__v?(e.__k=a.__k,e.__e=a.__e):e.__e=ks(a.__e,e,a,o,r,n,i,c);($=ue.diffed)&&$(e)}catch(x){e.__v=null,(c||n!=null)&&(e.__e=l,e.__h=!!c,n[n.indexOf(l)]=null),ue.__e(x,e,a)}}function nr(t,e){ue.__c&&ue.__c(e,t),t.some(function(a){try{t=a.__h,a.__h=[],t.some(function(o){o.call(a)})}catch(o){ue.__e(o,a.__v)}})}function ks(t,e,a,o,r,n,i,l){var c,$,d,v=a.props,f=e.props,p=e.type,h=0;if(p==="svg"&&(r=!0),n!=null){for(;h<n.length;h++)if((c=n[h])&&(c===t||(p?c.localName==p:c.nodeType==3))){t=c,n[h]=null;break}}if(t==null){if(p===null)return document.createTextNode(f);t=r?document.createElementNS("http://www.w3.org/2000/svg",p):document.createElement(p,f.is&&f),n=null,l=!1}if(p===null)v===f||l&&t.data===f||(t.data=f);else{if(n=n&&co.call(t.childNodes),$=(v=a.props||io).dangerouslySetInnerHTML,d=f.dangerouslySetInnerHTML,!l){if(n!=null)for(v={},h=0;h<t.attributes.length;h++)v[t.attributes[h].name]=t.attributes[h].value;(d||$)&&(d&&($&&d.__html==$.__html||d.__html===t.innerHTML)||(t.innerHTML=d&&d.__html||""))}if((function(g,k,m,u,b){var y;for(y in m)y==="children"||y==="key"||y in k||ao(g,y,null,m[y],u);for(y in k)b&&typeof k[y]!="function"||y==="children"||y==="key"||y==="value"||y==="checked"||m[y]===k[y]||ao(g,y,k[y],m[y],u)})(t,f,v,r,l),d)e.__k=[];else if(h=e.props.children,tr(t,Array.isArray(h)?h:[h],e,a,o,r&&p!=="foreignObject",n,i,n?n[0]:a.__k&&va(a,0),l),n!=null)for(h=n.length;h--;)n[h]!=null&&Xn(n[h]);l||("value"in f&&(h=f.value)!==void 0&&(h!==t.value||p==="progress"&&!h)&&ao(t,"value",h,v.value,!1),"checked"in f&&(h=f.checked)!==void 0&&h!==t.checked&&ao(t,"checked",h,v.checked,!1))}return t}function rr(t,e,a){try{typeof t=="function"?t(e):t.current=e}catch(o){ue.__e(o,a)}}function ir(t,e,a){var o,r;if(ue.unmount&&ue.unmount(t),(o=t.ref)&&(o.current&&o.current!==t.__e||rr(o,null,e)),(o=t.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(n){ue.__e(n,e)}o.base=o.__P=null}if(o=t.__k)for(r=0;r<o.length;r++)o[r]&&ir(o[r],e,typeof t.type!="function");a||t.__e==null||Xn(t.__e),t.__e=t.__d=void 0}function Cs(t,e,a){return this.constructor(t,a)}function sr(t,e,a){var o,r,n;ue.__&&ue.__(t,e),r=(o=typeof a=="function")?null:a&&a.__k||e.__k,n=[],Ho(e,t=(!o&&a||e).__k=Yn(uo,null,[t]),r||io,io,e.ownerSVGElement!==void 0,!o&&a?[a]:r?null:e.firstChild?co.call(e.childNodes):null,n,!o&&a?a:r?r.__e:e.firstChild,o),nr(n,t)}function po(t,e){ue.__h&&ue.__h(gt,t,lo||e),lo=0;var a=gt.__H||(gt.__H={__:[],__h:[]});return t>=a.__.length&&a.__.push({}),a.__[t]}function L(t){return lo=1,ws(cr,t)}function ws(t,e,a){var o=po(_a++,2);return o.t=t,o.__c||(o.__=[a?a(e):cr(void 0,e),function(r){var n=o.t(o.__[0],r);o.__[0]!==n&&(o.__=[n,o.__[1]],o.__c.setState({}))}],o.__c=gt),o.__}function fe(t,e){var a=po(_a++,3);!ue.__s&&Fo(a.__H,e)&&(a.__=t,a.__H=e,gt.__H.__h.push(a))}function lr(t,e){var a=po(_a++,4);!ue.__s&&Fo(a.__H,e)&&(a.__=t,a.__H=e,gt.__h.push(a))}function _e(t){return lo=5,Ss(function(){return{current:t}},[])}function Ss(t,e){var a=po(_a++,7);return Fo(a.__H,e)&&(a.__=t(),a.__H=e,a.__h=t),a.__}function js(){Oo.forEach(function(t){if(t.__P)try{t.__H.__h.forEach(ro),t.__H.__h.forEach(Bo),t.__H.__h=[]}catch(e){t.__H.__h=[],ue.__e(e,t.__v)}}),Oo=[]}function ro(t){var e=gt;typeof t.__c=="function"&&t.__c(),gt=e}function Bo(t){var e=gt;t.__c=t.__(),gt=e}function Fo(t,e){return!t||t.length!==e.length||e.some(function(a,o){return a!==t[o]})}function cr(t,e){return typeof e=="function"?e(t):e}var co,ue,Kn,Aa,Zn,qn,ys,io,Qn,xs,_a,gt,Bn,lo,Oo,Hn,Fn,Vn,Un,Gn,Wn,ur,Jn,s,$e=Y(()=>{io={},Qn=[],xs=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;co=Qn.slice,ue={__e:function(t,e){for(var a,o,r;e=e.__;)if((a=e.__c)&&!a.__)try{if((o=a.constructor)&&o.getDerivedStateFromError!=null&&(a.setState(o.getDerivedStateFromError(t)),r=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(t),r=a.__d),r)return a.__E=a}catch(n){t=n}throw t}},Kn=0,no.prototype.setState=function(t,e){var a;a=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=Yt({},this.state),typeof t=="function"&&(t=t(Yt({},a),this.props)),t&&Yt(a,t),t!=null&&this.__v&&(e&&this.__h.push(e),zn(this))},no.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),zn(this))},no.prototype.render=uo,Aa=[],Zn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,so.__r=0,ys=0;lo=0,Oo=[],Hn=ue.__b,Fn=ue.__r,Vn=ue.diffed,Un=ue.__c,Gn=ue.unmount;ue.__b=function(t){gt=null,Hn&&Hn(t)},ue.__r=function(t){Fn&&Fn(t),_a=0;var e=(gt=t.__c).__H;e&&(e.__h.forEach(ro),e.__h.forEach(Bo),e.__h=[])},ue.diffed=function(t){Vn&&Vn(t);var e=t.__c;e&&e.__H&&e.__H.__h.length&&(Oo.push(e)!==1&&Bn===ue.requestAnimationFrame||((Bn=ue.requestAnimationFrame)||function(a){var o,r=function(){clearTimeout(n),Wn&&cancelAnimationFrame(o),setTimeout(a)},n=setTimeout(r,100);Wn&&(o=requestAnimationFrame(r))})(js)),gt=void 0},ue.__c=function(t,e){e.some(function(a){try{a.__h.forEach(ro),a.__h=a.__h.filter(function(o){return!o.__||Bo(o)})}catch(o){e.some(function(r){r.__h&&(r.__h=[])}),e=[],ue.__e(o,a.__v)}}),Un&&Un(t,e)},ue.unmount=function(t){Gn&&Gn(t);var e=t.__c;if(e&&e.__H)try{e.__H.__.forEach(ro)}catch(a){ue.__e(a,e.__v)}};Wn=typeof requestAnimationFrame=="function";ur=function(t,e,a,o){var r;e[0]=0;for(var n=1;n<e.length;n++){var i=e[n++],l=e[n]?(e[0]|=i?1:2,a[e[n++]]):e[++n];i===3?o[0]=l:i===4?o[1]=Object.assign(o[1]||{},l):i===5?(o[1]=o[1]||{})[e[++n]]=l:i===6?o[1][e[++n]]+=l+"":i?(r=t.apply(l,ur(t,l,a,["",null])),o.push(r),l[0]?e[0]|=2:(e[n-2]=0,e[n]=r)):o.push(l)}return o},Jn=new Map,s=(function(t){var e=Jn.get(this);return e||(e=new Map,Jn.set(this,e)),(e=ur(this,e.get(t)||(e.set(t,e=(function(a){for(var o,r,n=1,i="",l="",c=[0],$=function(f){n===1&&(f||(i=i.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?c.push(0,f,i):n===3&&(f||i)?(c.push(3,f,i),n=2):n===2&&i==="..."&&f?c.push(4,f,0):n===2&&i&&!f?c.push(5,0,!0,i):n>=5&&((i||!f&&n===5)&&(c.push(n,0,i,r),n=6),f&&(c.push(n,f,0,r),n=6)),i=""},d=0;d<a.length;d++){d&&(n===1&&$(),$(d));for(var v=0;v<a[d].length;v++)o=a[d][v],n===1?o==="<"?($(),c=[c],n=3):i+=o:n===4?i==="--"&&o===">"?(n=1,i=""):i=o+i[0]:l?o===l?l="":i+=o:o==='"'||o==="'"?l=o:o===">"?($(),n=1):n&&(o==="="?(n=5,r=i,i=""):o==="/"&&(n<5||a[d][v+1]===">")?($(),n===3&&(c=c[0]),n=c,(c=c[0]).push(2,0,n),n=0):o===" "||o==="	"||o===`
`||o==="\r"?($(),n=2):i+=o),n===3&&i==="!--"&&(n=4,c=c[0])}return $(),c})(t)),e),arguments,[])).length>1?e:e[0]}).bind(Yn)});var dr,pr,mr=Y(()=>{dr=`
float hash13(vec3 p3){ p3 = fract(p3 * .1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec3 hash33(vec3 p3){ p3 = fract(p3 * vec3(.1031,.1030,.0973)); p3 += dot(p3, p3.yxz+33.33); return fract((p3.xxy+p3.yxx)*p3.zyx); }
float vnoise(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash13(i), hash13(i+vec3(1,0,0)), f.x), mix(hash13(i+vec3(0,1,0)), hash13(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(hash13(i+vec3(0,0,1)), hash13(i+vec3(1,0,1)), f.x), mix(hash13(i+vec3(0,1,1)), hash13(i+vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float a = .5, s = 0.0; for(int i=0;i<4;i++){ s += a*vnoise(p); p = p*2.03+1.7; a *= .5; } return s/0.9375; }
`,pr=`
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
`});var fr,vr=Y(()=>{fr=`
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
`});var hr,$r,br,gr,yr,xr=Y(()=>{mr();vr();hr=`#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.0-1.0, 0.0, 1.0); }`,$r=t=>`#version 300 es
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

${dr}
${pr}
${fr}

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
`,br=`#version 300 es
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
`,gr=`#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D tSrc, tAlb;
void main(){
  ivec2 px = ivec2(gl_FragCoord.xy);
  o = vec4(texelFetch(tSrc, px, 0).rgb * texelFetch(tAlb, px, 0).rgb, 1.0);
}
`,yr=`#version 300 es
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
`});function Jo(t,e){let a=Math.min(Wo,Math.max(Go,t)),o=0;for(;o<fo.length-2&&a>fo[o+1][0];)o++;let r=fo[o],n=fo[o+1],i=(a-r[0])/(n[0]-r[0]),l=oa(r[1],n[1],i)*Math.PI/180,c=oa(r[2],n[2],i),$=mo(Vo(r[3],n[3],i),oa(r[4],n[4],i)*ha(-.01,.07,l)),d=ha(17.4,19.8,a)+.6*(1-ha(7,7.8,a)),v=e===!0?1:e===!1?0:Cr(d);return{sunDir:[-Math.cos(l)*Math.cos(c),Math.sin(l),Math.cos(l)*Math.sin(c)],sun:$,zen:Vo(r[5],n[5],i),hor:Vo(r[6],n[6],i),exposure:oa(r[7],n[7],i),lamps:v,lampG:mo([1,.66,.38],30*v),lampM:mo([1,.6,.3],56*v),lampN:mo([1,.64,.36],80*v),night:ha(19.4,21.4,a),warm:ha(15.5,19.2,a)*(1-ha(20.4,22,a))*.8}}function Bt(t){let e=Math.floor(t),a=Math.round((t-e)*60);return a===60?`${e+1} h 00`:`${e} h ${String(a).padStart(2,"0")}`}function wr(t){return t<10?"Matin":t<15.5?"Plein jour":t<18?"Après-midi":t<20.3?"Heure dorée":t<21.4?"Crépuscule":"Nuit"}function Ma(t,e,a=0){let o=(a?kr[a][t]||kr[a].salon:Uo[t])||Uo.salon;!a&&t==="salon"&&e<1.05&&(o=Uo.salonHaut);let r=Math.max(o.tan,o.tanH/e),n=Math.cos(o.yaw),i=Math.sin(o.yaw);return{pos:o.pos,fwd:[-i,0,-n],right:[n,0,-i],up:[0,1,0],tan:r,shift:o.shift,exposure:o.exposure||1}}var oa,Vo,Cr,ha,mo,fo,Go,Wo,Uo,kr,na=Y(()=>{oa=(t,e,a)=>t+(e-t)*a,Vo=(t,e,a)=>[oa(t[0],e[0],a),oa(t[1],e[1],a),oa(t[2],e[2],a)],Cr=t=>Math.min(1,Math.max(0,t)),ha=(t,e,a)=>{let o=Cr((a-t)/(e-t));return o*o*(3-2*o)},mo=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],fo=[[7,6,-.3,[1,.56,.36],5.2,[.4,.56,1],[1.3,.86,.72],1.45],[9,21,-.12,[1,.84,.66],6.2,[.6,.88,1.65],[1.8,1.8,1.86],1.12],[13,44,.2,[1,.95,.88],6,[.9,1.35,2.4],[2.7,2.85,3.05],1.36],[16.5,30,.42,[1,.86,.66],5.8,[.45,.68,1.3],[1.55,1.45,1.35],.8],[18.4,15.5,.56,[1,.65,.37],6.4,[.42,.62,1.3],[1.45,1.05,.76],1.04],[19.6,6,.64,[1,.44,.18],5.4,[.2,.3,.78],[1.2,.55,.32],1.12],[20.4,0,.7,[1,.3,.1],0,[.08,.11,.3],[.55,.27,.22],1.45],[21.4,-6,.75,[0,0,0],0,[.03,.052,.15],[.13,.13,.22],1.75],[23,-10,.78,[0,0,0],0,[.012,.018,.05],[.04,.045,.08],1.75]],Go=7,Wo=23;Uo={salon:{pos:[.92,1.18,3.9],yaw:.215,tan:.356,shift:-.13,tanH:.5},salonHaut:{pos:[.8,1.2,4],yaw:.21,tan:.352,shift:-.09,tanH:.45},canape:{pos:[.6,1.2,2.25],yaw:.27,tan:.33,shift:-.34,tanH:.36,exposure:1.28},fauteuil:{pos:[-.3,1.28,2.9],yaw:-.36,tan:.34,shift:-.3,tanH:.34,exposure:1.15},niche:{pos:[.55,1.42,2.1],yaw:-.18,tan:.27,shift:-.04,tanH:.26,exposure:.52},table:{pos:[.75,1.36,2.2],yaw:.3,tan:.3,shift:-.6,tanH:.34},large:{pos:[1.55,1.3,4.7],yaw:.3,tan:.36,shift:-.02,tanH:.56}},kr={1:{salon:{pos:[.95,1.3,3.7],yaw:.27,tan:.34,shift:-.22,tanH:.46},a:{pos:[.5,1.45,1.9],yaw:.3,tan:.34,shift:-.38,tanH:.36},b:{pos:[-.35,1.25,.9],yaw:.4,tan:.28,shift:-.3,tanH:.3}},2:{salon:{pos:[1.05,1.52,3.8],yaw:.27,tan:.34,shift:-.22,tanH:.52},a:{pos:[.1,1.62,.9],yaw:.2,tan:.34,shift:-.22,tanH:.4},b:{pos:[1.4,1.45,2.3],yaw:.55,tan:.32,shift:-.36,tanH:.36}},3:{salon:{pos:[.55,1.45,3.4],yaw:.06,tan:.38,shift:-.12,tanH:.5},a:{pos:[-.2,1.45,.2],yaw:.14,tan:.34,shift:-.14,tanH:.34},b:{pos:[.5,1.35,.4],yaw:-.36,tan:.34,shift:-.3,tanH:.36}}}});function Sr(t){let e=v=>t[v]?rt[v][t[v]]:null,a=e("sol")||rt.sol.beton,o=e("mur")||rt.mur.craie,r=e("canape")||rt.canape.linEcru,n=e("coussin")||r,i=e("fauteuil"),l=e("table"),c=e("tapis"),$=e("rideau"),d=e("tableau");return{floor:a.id,wall:Ia(o.hex),sofaKind:r.kind,sofa:Ia(r.hex),cushKind:n.kind,cush:Ia(n.hex),chairKind:i?i.kind:0,chair:Ia(i?i.hex:"#888888"),table:l?l.id:0,rug:c?c.id:0,curtain:Ia($?$.hex:"#888888"),art:d?d.id:0,has:{chair:!!i,table:!!l,rug:!!c,floorLamp:!!t.lampadaire,tableLamp:!!t.lampe,plant:!!t.plante,art:!!d,curtain:!!$}}}var Ia,rt,Ea,it,wt,St=Y(()=>{Ia=t=>[1,3,5].map(e=>Math.pow(parseInt(t.slice(e,e+2),16)/255,2.2)),rt={sol:{chene:{id:0,name:"Chêne massif",hex:"#b08455"},hongrie:{id:1,name:"Point de Hongrie fumé",hex:"#6b4629"},travertin:{id:2,name:"Travertin",hex:"#c9b596"},beton:{id:3,name:"Béton ciré",hex:"#9c968b"},terrazzo:{id:4,name:"Terrazzo",hex:"#cfc7ba"}},mur:{craie:{hex:"#e8e2d6",name:"Craie"},sable:{hex:"#cdb597",name:"Sable"},argile:{hex:"#b4836a",name:"Argile"},olive:{hex:"#77785a",name:"Olive"},encre:{hex:"#33494b",name:"Encre"}},canape:{linEcru:{kind:0,hex:"#d8cbb3",name:"Lin écru"},bouclette:{kind:1,hex:"#e6ddcd",name:"Bouclette ivoire"},veloursOlive:{kind:2,hex:"#5a5a32",name:"Velours olive"},veloursRouille:{kind:2,hex:"#8d3f20",name:"Velours rouille"},laine:{kind:3,hex:"#585550",name:"Laine chinée"},facadeChene:{kind:6,hex:"#a87b4f",name:"Façades chêne"},facadeSauge:{kind:5,hex:"#8a917a",name:"Façades laquées sauge"},facadeEncre:{kind:5,hex:"#2e4245",name:"Façades laquées encre"},facadeCraie:{kind:5,hex:"#e3ddd0",name:"Façades laquées craie"},facadeNoyer:{kind:6,hex:"#5a3620",name:"Façades noyer"}},coussin:{ocre:{kind:2,hex:"#a9702c",name:"Velours ocre"},foret:{kind:2,hex:"#243a2b",name:"Velours forêt"},linRouille:{kind:0,hex:"#a4553a",name:"Lin brique"},linNuit:{kind:0,hex:"#2f3a45",name:"Lin ardoise"}},fauteuil:{boucle:{kind:1,hex:"#d9cbb2",name:"Bouclette sable"},cuir:{kind:4,hex:"#7c4221",name:"Cuir cognac"},velours:{kind:2,hex:"#20403a",name:"Velours sapin"},linBrun:{kind:0,hex:"#6c5542",name:"Lin tabac"}},table:{travertin:{id:0,name:"Travertin",hex:"#c9b08c"},marbre:{id:1,name:"Marbre vert",hex:"#2f5a43"},noyer:{id:2,name:"Noyer",hex:"#6c4022"}},tapis:{laine:{id:0,name:"Laine écrue",hex:"#d9d2c1"},jute:{id:1,name:"Jute tressé",hex:"#b3955f"},berbere:{id:2,name:"Losanges noués",hex:"#cfc6b0"}},rideau:{linBlanc:{hex:"#e4ddcd",name:"Lin blanc"},linOcre:{hex:"#b9853f",name:"Lin ocre"},linFumee:{hex:"#6d675c",name:"Lin fumée"}},tableau:{colline:{id:0,name:"« Colline, fin de jour »",hex:"#a0682f"},nocturne:{id:1,name:"« Deux portes »",hex:"#7a3a1c"},lignes:{id:2,name:"« Marées »",hex:"#c9c2b2"}},lampadaire:{globe:{name:"Globe en papier",hex:"#e9dfc8"}},lampe:{champignon:{name:"Lampe champignon",hex:"#b9955a"}},plante:{olivier:{name:"Olivier en pot",hex:"#66764a"}}},Ea=["sol","mur","canape","coussin","fauteuil","table","tapis","rideau","tableau","lampadaire","lampe","plante"],it={sol:"Sol",mur:"Murs",canape:"Canapé",coussin:"Coussins",fauteuil:"Fauteuil",table:"Table basse",tapis:"Tapis",rideau:"Rideaux",tableau:"Œuvre",lampadaire:"Lampadaire",lampe:"Lampe à poser",plante:"Végétal"},wt={sol:"hongrie",mur:"sable",canape:"linEcru",coussin:"ocre",fauteuil:"cuir",table:"travertin",tapis:"laine",rideau:"linBlanc",tableau:"colline",lampadaire:"globe",lampe:"champignon",plante:"olivier"}});function Ls(){let t=41,e=()=>(t=t*16807%2147483647)/2147483647,a=new Float32Array(136),o=new Float32Array(136);for(let r=0;r<34;r++){let n=e()*Math.PI*2,i=e()*2-1,l=.35+.65*Math.cbrt(e()),c=Math.sqrt(1-i*i),$=-2.24+Math.cos(n)*c*.46*l,d=1.62+i*.56*l,v=-.36+Math.sin(n)*c*.46*l,f=[e()-.3,e()*.9+.15,e()-.5],p=Math.hypot(...f);a.set([$,d,v,.058+e()*.022],r*4),o.set([f[0]/p,f[1]/p,f[2]/p,.02+e()*.007],r*4)}return{P:a,N:o}}async function Lr(t){let e=t.getContext("webgl2",{antialias:!1,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});if(!e||!e.getExtension("EXT_color_buffer_float"))return null;let a=e.getExtension("KHR_parallel_shader_compile"),o=async V=>{let w=e.createProgram(),I=[[e.VERTEX_SHADER,hr],[e.FRAGMENT_SHADER,V]].map(([ie,xe])=>{let Ve=e.createShader(ie);return e.shaderSource(Ve,xe),e.compileShader(Ve),e.attachShader(w,Ve),Ve});if(e.linkProgram(w),a)for(;!e.getProgramParameter(w,a.COMPLETION_STATUS_KHR);)await new Promise(ie=>setTimeout(ie,30));if(!e.getProgramParameter(w,e.LINK_STATUS))return console.error("Shader",e.getProgramInfoLog(w),...I.map(ie=>e.getShaderInfoLog(ie))),null;let E=new Map;return{prog:w,u:ie=>(E.has(ie)||E.set(ie,e.getUniformLocation(w,ie)),E.get(ie))}},r={},n={},i=V=>n[V]||(n[V]=o($r(V)).then(w=>r[V]=w));await i(0);let l=await o(br),c=await o(gr),$=await o(yr);if(!r[0]||!l||!c||!$)return null;let d=(V,w,I,E=1)=>{let W=e.createTexture();return e.bindTexture(e.TEXTURE_2D,W),e.texStorage2D(e.TEXTURE_2D,E,I,V,w),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,E>1?e.LINEAR_MIPMAP_LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,E>1?e.LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),W},v=(...V)=>{let w=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,w),V.forEach((I,E)=>e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+E,e.TEXTURE_2D,I,0)),e.drawBuffers(V.map((I,E)=>e.COLOR_ATTACHMENT0+E)),w},f=null,p=(V,w)=>{if(f&&f.w===V&&f.h===w)return!1;f&&(f.textures.forEach(Q=>e.deleteTexture(Q)),f.fbos.forEach(Q=>e.deleteFramebuffer(Q)));let I=[0,1].map(()=>[d(V,w,e.RGBA32F),d(V,w,e.RGBA32F),d(V,w,e.RGBA32F)]),E=[d(V,w,e.RGBA16F),d(V,w,e.RGBA16F)],W=d(V,w,e.RGBA16F,1+Math.floor(Math.log2(Math.max(V,w)))),ie=I.map(Q=>v(...Q)),xe=E.map(Q=>v(Q)),Ve=v(W);return f={w:V,h:w,acc:I,den:E,hdr:W,accF:ie,denF:xe,hdrF:Ve,textures:[...I.flat(),...E,W],fbos:[...ie,...xe,Ve]},t.width=V,t.height=w,!0},h=(V,w)=>{e.activeTexture(e.TEXTURE0+V),e.bindTexture(e.TEXTURE_2D,w)},g=Ls(),k={look:{},hour:18.4,lamps:"auto",view:"salon",room:0},m=0,u=1,b=0,y=0,x=()=>{let{w:V,h:w}=f,I=Jo(k.hour,k.lamps),E=Sr(k.look),W=Ma(k.view,V/w,k.room),ie=f.acc[b],xe=1-b,Ve=r[k.room],Q=Ve.u;e.useProgram(Ve.prog),e.viewport(0,0,V,w),e.bindFramebuffer(e.FRAMEBUFFER,f.accF[xe]),ie.forEach((vt,B)=>h(B,vt)),e.uniform1i(Q("tIrr"),0),e.uniform1i(Q("tAlb"),1),e.uniform1i(Q("tNd"),2),e.uniform2f(Q("uRes"),V,w),e.uniform1ui(Q("uFrame"),u++),e.uniform1f(Q("uAlpha"),Math.max(1/(m+1),y)),e.uniform3fv(Q("uCamPos"),W.pos),e.uniform3fv(Q("uCamF"),W.fwd),e.uniform3fv(Q("uCamR"),W.right),e.uniform3fv(Q("uCamU"),W.up),e.uniform1f(Q("uTan"),W.tan),e.uniform1f(Q("uShift"),W.shift),e.uniform3fv(Q("uSunDir"),I.sunDir),e.uniform3fv(Q("uSunCol"),I.sun),e.uniform3fv(Q("uSkyZen"),I.zen),e.uniform3fv(Q("uSkyHor"),I.hor),e.uniform3fv(Q("uLampG"),I.lampG),e.uniform3fv(Q("uLampM"),I.lampM),e.uniform3fv(Q("uLampN"),I.lampN),e.uniform1f(Q("uNight"),I.night),e.uniform1i(Q("uBounces"),y?2:3),e.uniform1i(Q("uFloor"),E.floor),e.uniform3fv(Q("uWall"),E.wall),e.uniform1i(Q("uSofaKind"),E.sofaKind),e.uniform3fv(Q("uSofa"),E.sofa),e.uniform1i(Q("uCushKind"),E.cushKind),e.uniform3fv(Q("uCush"),E.cush),e.uniform1i(Q("uChairKind"),E.chairKind),e.uniform3fv(Q("uChair"),E.chair),e.uniform1i(Q("uTable"),E.table),e.uniform1i(Q("uRug"),E.rug),e.uniform1i(Q("uArt"),E.art),e.uniform3fv(Q("uCurtain"),E.curtain);let Be=vt=>vt?1:0;e.uniform1f(Q("uHasChair"),Be(E.has.chair)),e.uniform1f(Q("uHasTable"),Be(E.has.table)),e.uniform1f(Q("uHasRug"),Be(E.has.rug)),e.uniform1f(Q("uHasFloorLamp"),Be(E.has.floorLamp)),e.uniform1f(Q("uHasTableLamp"),Be(E.has.tableLamp)),e.uniform1f(Q("uHasPlant"),Be(E.has.plant)),e.uniform1f(Q("uHasArt"),Be(E.has.art)),e.uniform1f(Q("uHasCurtain"),Be(E.has.curtain)),e.uniform4fv(Q("uLeafP"),g.P),e.uniform4fv(Q("uLeafN"),g.N);let Qt=Math.max(1,Math.ceil(V*w/4e5));e.enable(e.SCISSOR_TEST);for(let vt=0;vt<Qt;vt++){let B=Math.floor(w*vt/Qt);e.scissor(0,B,V,Math.floor(w*(vt+1)/Qt)-B),e.drawArrays(e.TRIANGLES,0,3),e.flush()}e.disable(e.SCISSOR_TEST),b=xe,m++},_=()=>{let{w:V,h:w}=f,I=Jo(k.hour,k.lamps),[E,W,ie]=f.acc[b],xe=y?Math.min(m,1/y*1.5):m,Ve=xe<12?[1,2,4,8,1]:xe<48?[1,2,4,8]:xe<160?[1,2,4]:xe<330?[1,2]:[1],Q=Math.max(.05,1.5/Math.sqrt(xe*.6+1));e.useProgram(l.prog),h(1,W),h(2,ie),e.uniform1i(l.u("tSrc"),0),e.uniform1i(l.u("tAlb"),1),e.uniform1i(l.u("tNd"),2),e.uniform1f(l.u("uSigma"),Q);let Be=E;Ve.forEach((Qt,vt)=>{e.bindFramebuffer(e.FRAMEBUFFER,f.denF[vt%2]),h(0,Be),e.uniform1i(l.u("uStep"),Qt),e.drawArrays(e.TRIANGLES,0,3),Be=f.den[vt%2]}),e.useProgram(c.prog),e.bindFramebuffer(e.FRAMEBUFFER,f.hdrF),h(0,Be),h(1,W),e.uniform1i(c.u("tSrc"),0),e.uniform1i(c.u("tAlb"),1),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),h(0,f.hdr),e.generateMipmap(e.TEXTURE_2D),e.useProgram($.prog),e.viewport(0,0,V,w),e.uniform1i($.u("tHdr"),0),e.uniform2f($.u("uRes"),V,w),e.uniform1f($.u("uExposure"),I.exposure*Ma(k.view,V/w,k.room).exposure),e.uniform1f($.u("uWarm"),I.warm),e.drawArrays(e.TRIANGLES,0,3)},j=0,C=!1,R=!0,F=!1,Z=!1,he=800,ve=500,S=1,M=0,le=0,A=null,P=()=>{let V=Math.min(window.devicePixelRatio||1,2),w=115e4*S*(y?.45:1),I=he*V,E=ve*V,W=Math.min(1,Math.sqrt(w/(I*E)));return[Math.max(2,Math.round(I*W)),Math.max(2,Math.round(E*W))]},J=V=>{if(j=0,!(!C||!R||F||Z||document.hidden)){if(M&&m>3&&m<60&&(le+=V-M>34?1:V-M<19?-.3:0,le=Math.max(0,le),le>14&&S>.35&&(S*=.72,le=0)),M=V,!r[k.room]){i(k.room).then(()=>{m=0,oe()});return}p(...P())&&(m=0),m<jr&&(x(),(m<40||m%4===0||m===jr)&&(_(),A==null||A(t,m)),j=requestAnimationFrame(J))}},oe=()=>{!j&&C&&R&&!F&&(M=0,j=requestAnimationFrame(J))};document.addEventListener("visibilitychange",oe),t.addEventListener("webglcontextlost",V=>{V.preventDefault(),Z=!0});let te=Promise.resolve();return{canvas:t,get samples(){return m},get state(){return k},set(V,{smoothing:w=0}={}){let I=k;k={...k,...V},y=w;let E=JSON.stringify(I.look)===JSON.stringify(k.look);I.view!==k.view||I.room!==k.room||!E||I.lamps!==k.lamps||Math.abs(I.hour-k.hour)>.8?m=0:I.hour!==k.hour&&(m=Math.min(m,3)),oe()},settle(){y=0,m=Math.min(m,2),oe()},resize(V,w){he=V,ve=w,oe()},start(){C=!0,oe()},stop(){C=!1,cancelAnimationFrame(j),j=0},visible(V){R=V,V&&oe()},onDraw(V){A=V},snapshot(V,w,I,E=64,W="image/jpeg",ie=.9){let xe=te.then(async()=>{F=!0,cancelAnimationFrame(j),j=0;let Ve=k;k={...k,room:0,...V},await i(k.room),y=0,p(w,I),m=0;let Q=null;try{for(;m<E&&!Z;){for(let Be=0;Be<2&&m<E;Be++)x();e.finish(),await new Promise(Be=>setTimeout(Be,0))}_(),Q=t.toDataURL(W,ie)}finally{k=Ve,m=0,F=!1,oe()}return Q});return te=xe.catch(()=>{}),xe}}}var jr,Ar=Y(()=>{xr();na();St();jr=420});function Is(){if(Ye||Ko)return!!Ye;jt=document.createElement("canvas");let t=jt.getContext("webgl2",{antialias:!1,preserveDrawingBuffer:!0});if(!t)return Ko=!0,!1;let e=t.createProgram();for(let[a,o]of[[t.VERTEX_SHADER,As],[t.FRAGMENT_SHADER,_s]]){let r=t.createShader(a);t.shaderSource(r,o),t.compileShader(r),t.attachShader(e,r),t.getShaderParameter(r,t.COMPILE_STATUS)||console.error(t.getShaderInfoLog(r))}return t.linkProgram(e),t.getProgramParameter(e,t.LINK_STATUS)?(t.useProgram(e),jt.addEventListener("webglcontextlost",a=>{a.preventDefault(),Ye=null}),Et=Object.fromEntries(["uRes","uOff","uScale","uSeed","uKind","uA","uB","uL","uLcol","uAmb"].map(a=>[a,t.getUniformLocation(e,a)])),Ye=t,!0):(Ko=!0,!1)}function Ta(t,e,a,o,{dir:r,mood:n="jour",scale:i,seed:l=1,dx:c=0,dy:$=0}={}){let d=vo[n],[v,f,p]=e;if(a=Math.max(2,Math.round(a)),o=Math.max(2,Math.round(o)),!Is())return Es(t,e,a,o,n,c,$);(jt.width<a||jt.height<o)&&(jt.width=Math.max(jt.width,a),jt.height=Math.max(jt.height,o)),Ye.viewport(0,jt.height-o,a,o),Ye.uniform2f(Et.uRes,a,jt.height),Ye.uniform2f(Et.uOff,l*37,l*53),Ye.uniform1f(Et.uScale,i||Math.max(a,o)*1.05),Ye.uniform1f(Et.uSeed,l),Ye.uniform1i(Et.uKind,v),Ye.uniform3fv(Et.uA,Qo(f)),Ye.uniform3fv(Et.uB,p?Qo(p):Ms(f,1.35)),Ye.uniform3fv(Et.uL,r||d.dir),Ye.uniform3fv(Et.uLcol,d.light),Ye.uniform3fv(Et.uAmb,d.amb),Ye.drawArrays(Ye.TRIANGLES,0,3),t.drawImage(jt,0,0,a,o,c,$,a,o)}function Es(t,[e,a],o,r,n,i,l){t.save(),t.translate(i,l),t.fillStyle=a,t.fillRect(0,0,o,r),t.globalAlpha=.14;let c=[0,1,13].includes(e)?r/7:r/16;for(let $=0;$<r;$+=c)t.fillStyle=$%(c*2)<c?"#000":"#fff",t.fillRect(0,$,o,c/2);n==="soir"&&(t.globalAlpha=.45,t.fillStyle="#1b1208",t.fillRect(0,0,o,r)),t.restore()}function Ra(t,e,a,o=1,r="jour"){let n=[t,e,a,o,r].join("|");if(!Zo.has(n)){let i=document.createElement("canvas");i.width=e,i.height=a,Ta(i.getContext("2d"),t,e,a,{seed:o,mood:r,scale:Math.max(e,a)*(e<160?1.7:1.1)}),Zo.set(n,i.toDataURL("image/jpeg",.88))}return Zo.get(n)}var As,_s,Qo,Ms,Ye,Et,jt,Ko,vo,ra,Zo,ho=Y(()=>{As=`#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.0-1.0, 0.0, 1.0); }`,_s=`#version 300 es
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
}`,Qo=t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255),Ms=(t,e)=>Qo(t).map(a=>Math.min(1,a*e)),Ye=null,Et=null,jt=null,Ko=!1;vo={jour:{name:"Jour",light:[1.25,1.19,1.08],amb:[.3,.32,.36],dir:[-.55,-.6,.58]},soir:{name:"Soir",light:[1.35,.82,.45],amb:[.085,.088,.135],dir:[-.78,-.3,.42]}},ra=t=>{let e=7;for(let a of String(t))e=(e*31+a.charCodeAt(0))%9973;return e%97};Zo=new Map});var ia,ea,Ge,Pa=Y(()=>{ia={"sol:chene":[0,"#a5784c","#c9a273"],"sol:hongrie":[1,"#4e321f","#8a603c"],"sol:travertin":[2,"#b7a283","#ded0b4"],"sol:beton":[3,"#8d877d","#b0a99c"],"sol:terrazzo":[4,"#d6cec0","#a65f42"],"mur:craie":[5,"#e4ded1"],"mur:sable":[5,"#cbb391"],"mur:argile":[5,"#b37d63"],"mur:olive":[6,"#74765a"],"mur:encre":[6,"#33494b"],"canape:linEcru":[7,"#d5c7ac"],"canape:bouclette":[8,"#e4dac8"],"canape:veloursOlive":[9,"#5c5c33"],"canape:veloursRouille":[9,"#8f401f"],"canape:laine":[10,"#57534d","#b7b1a5"],"canape:facadeChene":[13,"#a87b4f","#c9a375"],"canape:facadeSauge":[6,"#8a917a"],"canape:facadeEncre":[6,"#2e4245"],"canape:facadeCraie":[6,"#e3ddd0"],"canape:facadeNoyer":[13,"#4a2c1a","#7a4b2c"],"coussin:ocre":[9,"#ab712b"],"coussin:foret":[9,"#243c2c"],"coussin:linRouille":[7,"#a4553a"],"coussin:linNuit":[7,"#33404d"],"fauteuil:boucle":[8,"#d6c6ab"],"fauteuil:cuir":[11,"#834522"],"fauteuil:velours":[9,"#20423b"],"fauteuil:linBrun":[7,"#6f5743"],"table:travertin":[2,"#b49d7c","#dbcbac"],"table:marbre":[12,"#173f2d","#3f6d52"],"table:noyer":[13,"#46291a","#7d4e2e"],"tapis:laine":[15,"#d8d0bf"],"tapis:jute":[14,"#b99a62","#7c6236"],"tapis:berbere":[16,"#d6ccb4","#2b231b"],"rideau:linBlanc":[21,"#e2dbca"],"rideau:linOcre":[21,"#b8843e"],"rideau:linFumee":[21,"#6c665b"],"lampadaire:globe":[18,"#e7dcc2"],"lampe:champignon":[17,"#bb9557"],"plante:olivier":[20,"#a8603f","#c4845c"],"x:zelligeVert":[19,"#1f4a38","#47785c"],"x:zelligeBlanc":[19,"#cfc8b6","#efe9da"],"x:zelligeTerre":[19,"#8d4a2d","#bd7550"],"x:zelligeBleu":[19,"#233f5e","#4f7390"],"x:carraraBlanc":[12,"#e4e1da","#c9c6c0"],"x:marbreRouge":[12,"#5c2320","#8a453a"],"x:ardoise":[3,"#3d4244","#5b6162"],"x:quartzite":[2,"#8f8a7e","#c6c1b4"],"x:laiton":[17,"#c29b5b"],"x:inox":[17,"#b9bab8"],"x:bronze":[17,"#76553a"],"x:acierNoir":[17,"#3a3835"],"x:cheneBlanchi":[0,"#c4ab8b","#ddcbb0"],"x:frene":[13,"#c2a076","#dcc29c"],"x:cannage":[14,"#d3b177","#9a7740"],"x:papierRiz":[18,"#ece4d2"],"x:grisRose":[5,"#c4a597"],"x:badigeonVert":[5,"#a2a58c"],"x:laqueLait":[6,"#e8e3d6"],"x:laqueSang":[6,"#6e2a20"],"x:linBleu":[7,"#5a6f86"],"x:linLait":[7,"#e6dfd0"],"x:drapOcre":[7,"#b07a3c"],"x:laineGrise":[10,"#8c8880","#d3cfc6"],"x:gresIvoire":[20,"#d8cfbd","#c2b59d"],"x:gresNoir":[20,"#2e2b27","#4a453e"],"x:veloursPrune":[9,"#4c2434"],"x:cuirNaturel":[11,"#b57b4a"]},ea=(t,e)=>ia[`${t}:${e}`]||ia[`x:${e}`]||ia[`canape:${e}`]||ia["mur:craie"],Ge={0:{name:"Parquet huilé",daily:"Aspirateur brosse douce ; serpillière à peine humide, jamais trempée.",weekly:"Savon noir très dilué, une fois par semaine au plus.",yearly:"Une couche d’huile d’entretien dans les passages, chaque printemps.",never:"Vapeur, vinaigre pur, produits ammoniaqués.",stain:"Tache grasse : terre de Sommières douze heures, puis brosser."},2:{name:"Pierre calcaire et travertin",daily:"Chiffon humide à l’eau claire.",weekly:"Savon neutre pour pierre, rinçage, séchage.",yearly:"Hydrofuge à renouveler tous les douze à dix-huit mois.",never:"Citron, vinaigre, anticalcaire : la pierre se creuse.",stain:"Vin ou café : absorber sans frotter, eau tiède immédiatement."},3:{name:"Béton ciré",daily:"Balai microfibre, eau et savon neutre.",weekly:"Nettoyant à pH neutre.",yearly:"Cire ou vernis de protection selon l’usure, à notre initiative.",never:"Éponge abrasive, produits acides.",stain:"Essuyer vite : les premières minutes comptent."},5:{name:"Enduit à la chaux ou à l’argile",daily:"Dépoussiérage au plumeau.",weekly:"Rien de plus : la chaux respire et s’autorégule.",yearly:"Retouche possible avec le pot que nous vous laissons.",never:"Éponge mouillée sur l’argile, peinture par-dessus.",stain:"Trace sèche : gomme blanche, sans appuyer."},6:{name:"Peinture et laque mates",daily:"Chiffon doux sec.",weekly:"Éponge à peine humide, savon neutre, sans frotter.",yearly:"Retouche avec la teinte archivée à votre nom.",never:"Éponge magique : elle lustre la matité.",stain:"Traces de doigts : eau tiède, mouvement vertical."},7:{name:"Lin",daily:"Tapoter et retourner les coussins.",weekly:"Aspirateur, embout textile, faible puissance.",yearly:"Nettoyage à sec des housses une fois par an.",never:"Sèche-linge, javel, détachant sur un seul point.",stain:"Tamponner à l’eau froide, du bord vers le centre."},8:{name:"Bouclette",daily:"Lisser à la main.",weekly:"Aspirateur à faible puissance, sans brosse rotative.",yearly:"Shampoing textile par un professionnel.",never:"Frotter : les boucles se défont. Un fil tiré se coupe, ne se tire pas.",stain:"Absorber, puis mousse sèche."},9:{name:"Velours",daily:"Brosser dans le sens du poil.",weekly:"Aspirateur, embout doux, dans le sens du poil.",yearly:"Vapeur à distance pour relever le poil écrasé.",never:"Fer en contact, frottement en rond.",stain:"Tamponner avec un linge blanc, sécher à l’air, brosser."},10:{name:"Laine",daily:"Rien.",weekly:"Aspirateur sans brosse rotative.",yearly:"Battage ou nettoyage à sec. Le boulochage des premiers mois est normal.",never:"Eau chaude : la laine feutre.",stain:"Eau froide et quelques gouttes de savon à la laine."},11:{name:"Cuir pleine fleur",daily:"Chiffon sec.",weekly:"Dépoussiérer les coutures.",yearly:"Lait nourrissant deux fois par an.",never:"Plein soleil prolongé, chauffage à moins de 50 cm.",stain:"La patine fait partie du cuir. Pour le gras, talc."},12:{name:"Marbre",daily:"Dessous de verre systématiques.",weekly:"Savon neutre, essuyer à sec.",yearly:"Polissage léger si des auréoles apparaissent : nous envoyons le marbrier.",never:"Agrumes, vin laissé sur place, anticalcaire.",stain:"Auréole mate : ne pas insister, appelez-nous."},13:{name:"Bois massif",daily:"Chiffon doux.",weekly:"Chiffon à peine humide, puis sec.",yearly:"Huile de finition une fois par an.",never:"Poser un plat chaud, laisser de l’eau stagner.",stain:"Rayure fine : grain 240 dans le fil, puis huile."},14:{name:"Fibres végétales",daily:"Rien.",weekly:"Aspirateur des deux côtés.",yearly:"Retourner le tapis pour égaliser la lumière.",never:"Lavage à l’eau : le jute rétrécit et tache.",stain:"Saupoudrer de bicarbonate, aspirer."},15:{name:"Tapis de laine",daily:"Rien.",weekly:"Aspirateur dans le sens du poil.",yearly:"Tourner d’un demi-tour tous les six mois.",never:"Brosse rotative sur les franges.",stain:"Éponger, eau froide, sécher à plat."},17:{name:"Laiton et métaux brossés",daily:"Chiffon microfibre.",weekly:"Eau savonneuse, sécher.",yearly:"Le laiton brut se patine : à laisser vivre.",never:"Poudre à récurer.",stain:"Traces d’eau : chiffon et une goutte d’huile."},19:{name:"Zellige",daily:"Éponge douce.",weekly:"Savon noir.",yearly:"Vérifier les joints, hydrofuge.",never:"Acides : les joints à la chaux fondent.",stain:"Calcaire : savon noir et patience."}};Ge[1]=Ge[0];Ge[4]={...Ge[2],name:"Terrazzo"};Ge[16]=Ge[15];Ge[21]={...Ge[7],name:"Rideaux en lin"};Ge[18]={...Ge[17],name:"Papier japonais",daily:"Plumeau.",weekly:"Rien.",yearly:"L’abat-jour se remplace : référence conservée.",never:"Eau.",stain:"Ne pas tenter."};Ge[20]={...Ge[19],name:"Grès et céramique",never:"Chocs thermiques."}});function Yo(t,e=240,a=170){let o=t+e;if(Xo.has(o))return Xo.get(o);let r=document.createElement("canvas");r.width=e,r.height=a;let n=r.getContext("2d"),i=(c,$,d,v,f)=>{n.fillStyle=c,n.fillRect($*e,d*a,v*e,f*a)};if(t==="nocturne")i("#2b2e2c",0,0,1,1),i("#a34a22",.16,.14,.34,.6),i("#d8bf8f",.56,.26,.26,.66),i("#3f5558",.25,.74,.6,.12);else if(t==="lignes"){i("#e2ddd0",0,0,1,1);for(let c=0;c<5;c++){n.strokeStyle=["#1d232b","#2f3440","#554c3d","#7a6238","#8d7040"][c],n.lineWidth=a*.032,n.beginPath();for(let $=.08;$<=.92;$+=.02)n.lineTo($*e,a*(.8-c*.14-.08*Math.sin($*4+c*1.3)));n.stroke()}}else{i("#ddd0b6",0,0,1,1),n.fillStyle="#c4813a",n.beginPath(),n.arc(.34*e,.38*a,.15*e,0,7),n.fill(),n.fillStyle="#414d3a",n.beginPath(),n.moveTo(0,a);for(let c=0;c<=1;c+=.03)n.lineTo(c*e,a*(.58-.1*Math.sin(c*3.4)));n.lineTo(e,a),n.fill(),n.strokeStyle="#141210",n.lineWidth=a*.018,n.beginPath();for(let c=.12;c<=.88;c+=.02)n.lineTo(c*e,a*(.7-.42*(c-.1)**2));n.stroke()}for(let c=0;c<e*a/14;c++)n.fillStyle=c%2?"rgba(255,250,240,.10)":"rgba(30,20,10,.10)",n.fillRect(c*61.7%e,(c*37.3+c/e)%a,1.4,1.4);let l=r.toDataURL("image/jpeg",.9);return Xo.set(o,l),l}function za({slot:t="x",look:e,size:a=44,mood:o="jour",round:r}){let n=a<=60?112:a<=140?240:420;return s`<span class=${"swatch"+(r?" round":"")} style=${`width:${a}px;height:${a}px;background-image:url(${sa(t,e,n,o)})`} aria-hidden="true"></span>`}var Xo,sa,qa,Me,st=Y(()=>{$e();ho();Pa();Xo=new Map;sa=(t,e,a=120,o="jour")=>t==="tableau"?Yo(e):Ra(ea(t,e),a,a,ra(e),o),qa=(t,e=240)=>t.matter?sa("x",t.matter.slice(2),e):sa(t.slot,t.look,e),Me=({item:t,size:e=44,round:a})=>s`<span class=${"swatch"+(a?" round":"")} style=${`width:${e}px;height:${e}px;background-image:url(${qa(t,e<=60?112:e<=140?240:420)})`} aria-hidden="true"></span>`});function _r(){return en||(en=Lr(document.createElement("canvas")).then(t=>(t||document.documentElement.classList.add("sans-webgl"),t)).catch(t=>(console.error(t),document.documentElement.classList.add("sans-webgl"),null))),en}function $o(t,e){let a=t.getContext("2d"),o=null,r=!1,n=0,i=[],l={room:0,...e},c=(p,h)=>{if(!(r||$a()&&h<32)){if(t.width!==p.width||t.height!==p.height){let g=null;t.dataset.spp&&(g=document.createElement("canvas"),g.width=t.width,g.height=t.height,g.getContext("2d").drawImage(t,0,0)),t.width=p.width,t.height=p.height,g?(a.globalAlpha=1,a.drawImage(g,0,0,p.width,p.height)):n=0}a.globalAlpha=n>0?Math.min(1,.1+h/18):1,a.drawImage(p,0,0),a.globalAlpha>=1&&(n=0),t.dataset.spp=h,i.forEach(g=>g(h))}},$=()=>o==null?void 0:o.resize(t.clientWidth||800,t.clientHeight||500),d=new ResizeObserver($),v=new IntersectionObserver(([p])=>{Ht===f&&(o==null||o.visible(p.isIntersecting))});d.observe(t),v.observe(t);let f={set(p,h={}){Object.assign(l,p),!(!o||Ht!==f)&&((p.view&&p.view!==o.state.view||h.fade)&&(n=$a()?0:1),o.set(p,h))},settle(){o==null||o.settle()},onFrame(p){i.push(p)},destroy(){r=!0,d.disconnect(),v.disconnect(),Ht===f&&(Ht=null,o==null||o.stop(),o==null||o.onDraw(null))}};return Ht==null||Ht.destroy(),Ht=f,_r().then(p=>{!p||r||Ht!==f||(o=p,p.onDraw(c),$(),p.visible(!0),p.set(l),p.start())}),f}function Ts(t,e=960,a=640,o=48){let r=JSON.stringify([t,e,a,o]);return tn.has(r)||tn.set(r,_r().then(n=>n?n.snapshot({view:"salon",lamps:"auto",hour:18.4,...t},e,a,o):null)),tn.get(r)}function an({look:t,w:e,h:a,alt:o}){return s`<div class="shot mood" style=${`aspect-ratio:${e}/${a}`} role="img" aria-label=${o||"Planche des matières choisies"}>
    ${Ea.filter(r=>t[r]&&!["lampadaire","lampe","plante"].includes(r)).map(r=>s`<span key=${r} style=${`background-color:${rt[r][t[r]].hex};background-image:url(${sa(r,t[r],240)})`}><i>${it[r]}</i></span>`)}
  </div>`}function We({look:t,hour:e,view:a="salon",room:o=0,w:r=960,h:n=640,spp:i=48,alt:l}){let[c,$]=L(null),[d,v]=L(!1),f=_e(null),p=JSON.stringify([t,e,a,o,r,n]);return fe(()=>{if(d||!f.current)return;let h=new IntersectionObserver(([g])=>g.isIntersecting&&v(!0),{rootMargin:"300px"});return h.observe(f.current),()=>h.disconnect()},[d,c]),fe(()=>{if(!d)return;let h=!0;return $(null),Ts({look:t,hour:e,view:a,room:o},r,n,i).then(g=>h&&$(g||"echantillons")),()=>{h=!1}},[p,d]),c==="echantillons"?s`<${an} look=${t} w=${r} h=${n} alt=${l} />`:c?s`<img class="shot" src=${c} alt=${l||""} width=${r} height=${n} />`:s`<div ref=${f} class=${"shot shot-wait"+(o?" other":"")} style=${`aspect-ratio:${r}/${n}`} role="img" aria-label="Rendu en cours"><span>La lumière se pose…</span></div>`}var en,$a,Ht,tn,Lt=Y(()=>{$e();Ar();St();st();st();en=null;$a=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ht=null;tn=new Map});var Le,Mr,pe,Ir,Er,Tr,Rr,Pr,Tt=Y(()=>{Le=[{id:"ar",name:"Ariane Vesperal",role:"Architecte d’intérieur, fondatrice",cost:6200,color:"#7a4c24",days:[1,2,3,4,5],email:"ariane@studio-vesperal.example",phone:"01 99 00 08 31"},{id:"jf",name:"Jules Ferrand",role:"Designer, dessin et planches",cost:3900,color:"#33494b",days:[1,2,3,4,5],email:"jules@studio-vesperal.example",phone:"01 99 00 08 32"},{id:"nb",name:"Nora Bensaïd",role:"Cheffe de chantier",cost:4300,color:"#5a5a32",days:[1,2,3,4],email:"nora@studio-vesperal.example",phone:"01 99 00 08 33"}],Mr=[{id:"ar-marin",name:"Sébastien Marin",trade:"Parqueteur",phone:"01 99 00 72 01",email:"marin.parquet@courrier.example",rate:5200,insurance:210,note:"Très propre. Refuse de poser sur une chape de moins de quatre semaines, et il a raison."},{id:"ar-duval",name:"Atelier Duval",trade:"Peinture et enduits",phone:"01 99 00 72 02",email:"duval.enduits@courrier.example",rate:4800,insurance:25,note:"La chaux est leur spécialité. Demander Irène pour les teintes sur place."},{id:"ar-kone",name:"Moussa Koné",trade:"Électricien",phone:"01 99 00 72 03",email:"kone.elec@courrier.example",rate:5500,insurance:160,note:"Fait le plan d’appareillage avec nous avant de percer."},{id:"ar-leroux",name:"Plomberie Leroux",trade:"Plombier",phone:"01 99 00 72 04",email:"leroux@courrier.example",rate:5800,insurance:340,note:"Délais tenus. Facture les déplacements hors Paris."},{id:"ar-sorel",name:"Antoine Sorel",trade:"Menuisier poseur",phone:"01 99 00 72 05",email:"pose@sorel.example",rate:5600,insurance:95,note:"Relevé au laser avant toute fabrication. Indisponible le mercredi après-midi."},{id:"ar-ferri",name:"Lina Ferri",trade:"Carreleuse",phone:"01 99 00 72 06",email:"ferri.pose@courrier.example",rate:5e3,insurance:-12,note:"Calepinage impeccable sur le zellige. Attestation décennale à réclamer."},{id:"ar-petit",name:"Frères Petit",trade:"Maçonnerie",phone:"01 99 00 72 07",email:"petit.macons@courrier.example",rate:4600,insurance:280,note:"Ouvertures et chapes. Prévoir la protection des parties communes dans le devis."},{id:"ar-borde",name:"Lucie Borde",trade:"Tapissière, pose rideaux",phone:"01 99 00 47 05",email:"bonjour@borde.example",rate:4400,insurance:190,note:"Prend les mesures des rideaux après peinture, jamais avant."}],pe=(t,e,a,o,r,n,i={})=>({name:t,kind:e,floor:a,wall:o,window:r,run:n,look:i}),Ir=[{id:"p1",stage:"validation",s:-46,offer:"complet",lead:"ar",client:["c1","Camille et Noé Lavigne","lavigne@courrier.example","01 99 00 14 22","18 rue des Trois-Bornes, 75011 Paris"],title:"Séjour des Trois-Bornes",type:"Appartement de 1896, 3e étage",brief:"Lumière d’ouest. Garder la bibliothèque existante, pas de table en verre. On reçoit souvent, à six ou huit.",notes:[["ar",-38,"Noé mesure 1,94 m : vérifier la profondeur d’assise du canapé avant commande."],["jf",-12,"Camille hésite sur le mur encre. Prévoir un grand échantillon peint à voir chez eux, à 18 h."],["ar",-2,"S’ils réunissent le cuir de la A et le mur de la B, préparer une version C avec tapis laine."]],rooms:[pe("Séjour","salon",27,36,3.4,0,{}),pe("Entrée","entree",7,19,1.2,0,{mur:"argile",sol:"hongrie",table:"noyer",fauteuil:"cuir",coussin:"ocre",tableau:"nocturne"})],visit:"Plancher sain, légère pente vers la fenêtre (1,5 cm). Cheminée condamnée à conserver. La bibliothèque fait 2,40 m : elle impose le mur du fond. Lumière directe à partir de 16 h.",presentation:"Deux versions présentées. La A, chaude et calme, les rassure. La B les attire pour son mur. Ils veulent voir les deux chez eux, en fin de journée, avant de trancher.",journal:[[-39,"Relevé du séjour","Cotes prises, murs sondés. Le doublage côté cour sonne creux : on pourra encastrer les câbles de la suspension.",0,"plan"],[-24,"Essais d’enduit","Trois teintes posées sur plaque : craie, sable, argile. Le sable l’emporte au soleil couchant.",0,"mur:sable"],[-9,"Passage à l’atelier Borde","Le lin écru de la version A est disponible en stock. Le velours rouille demande deux semaines de plus.",0,"canape:linEcru"]],threads:[["Vos deux versions",[["studio",-5,"Nous avons fini les deux versions. Je les mets en ligne après une dernière vérification des délais."],["studio",-3,"Vos deux versions sont en ligne. Faites glisser la séparation pour les comparer, puis validez ou commentez poste par poste."],["client",-1,"Merci ! On hésite entre le cuir de la A et le mur encre de la B. Peut-on les réunir ?"]]],["La bibliothèque",[["client",-30,"La bibliothèque vient de la grand-mère de Camille. Elle reste, quoi qu’il arrive."],["studio",-29,"C’est noté et dessiné. Nous la reprendrons à l’huile, sans la poncer, pour garder sa couleur."],["client",-29,"Parfait, merci."]]]]},{id:"p2",stage:"chantier",s:-96,offer:"complet",lead:"ar",unpaid:"mid",client:["c2","Hélène Marceau","h.marceau@courrier.example","01 99 00 27 80","4 villa Sisley, 92310 Sèvres"],title:"Maison de Sèvres",type:"Maison des années trente, rez-de-chaussée et une chambre",brief:"Deux enfants : tissus déhoussables. Une cuisine où l’on peut s’asseoir à quatre, et une chambre enfin calme.",notes:[["nb",-20,"La voisine du 6 signale du bruit avant 8 h : artisans pas avant 8 h 30."],["ar",-14,"Hélène voyage du 3 au 9 du mois : lui envoyer les photos chaque soir."],["nb",-3,"Chercher un créneau avec Antoine pour les façades : la colonne haute touche la moulure."]],rooms:[pe("Salon","salon",34,44,4.2,0,{sol:"chene",mur:"craie",canape:"bouclette",coussin:"foret",fauteuil:"velours",table:"noyer",tapis:"jute",tableau:"nocturne"}),pe("Cuisine","cuisine",14,22,1.8,4.2,{sol:"travertin",mur:"craie",canape:"facadeSauge",table:"travertin",coussin:"foret",fauteuil:"cuir",tapis:"jute",tableau:null}),pe("Chambre","chambre",17,31,2.2,0,{sol:"chene",mur:"argile",canape:"bouclette",coussin:"linRouille",fauteuil:"boucle",table:"noyer",tapis:"laine",rideau:"linBlanc",tableau:"lignes"})],extras:[[1,"x-mitigeur"],[1,"x-evier"],[1,"x-poignees"],[2,"x-matelas"],[2,"x-linge"],[0,"x-bibliotheque"]],visit:"Parquet d’origine irrécupérable au salon (remontées d’humidité traitées en 2019, lames voilées). Cuisine à ouvrir sur le jardin. La chambre du fond reçoit le soleil du matin : à préserver.",presentation:"Accord immédiat sur le salon. La cuisine passe du blanc au sauge après essai sur place. La chambre en argile est validée sans retouche.",journal:[[-42,"Dépose de l’ancien parquet","Lames déposées en deux jours. La chape est saine, un ragréage suffit côté jardin.",0,"plan"],[-33,"Électricité encastrée","Onze points créés, dont deux au sol pour les lampes à poser. Plan d’appareillage joint.",0,"plan"],[-26,"Chape et ragréage","Séchage lancé, contrôle d’humidité prévu dans trois semaines.",1,"sol:beton"],[-17,"Pose du travertin en cuisine","Calepinage centré sur la porte du jardin. Deux dalles écartées pour un veinage trop marqué.",1,"sol:travertin"],[-10,"Enduit à la chaux","Première passe au salon et dans la chambre. L’argile fonce de deux tons en séchant puis revient : ne vous inquiétez pas.",2,"mur:argile"],[-6,"Parquet du salon posé","Chêne massif, lames larges, posé cloué. Huile appliquée hier : on marche en chaussettes jusqu’à vendredi.",0,"sol:chene"],[-2,"Zellige livré","Les carreaux vert forêt sont arrivés. Nuances superbes, pose lundi par Lina Ferri.",1,"x:zelligeVert"]],threads:[["Le fauteuil Coquille",[["studio",-40,"Le velours sapin du fauteuil vient d’une coupe que l’atelier reçoit toutes les six semaines. Nous l’avons réservé à votre nom."],["client",-39,"Six semaines, ça tombe avant les fêtes ?"],["studio",-39,"En principe oui. L’atelier annonce la livraison la semaine du 21, je vous préviens au moindre décalage."],["studio",-2,"Petit retard : la coupe est arrivée avec un défaut de teinte, l’atelier la renvoie. Nouvelle date sous quelques jours, et nous vous prêtons un fauteuil d’atelier si vous le souhaitez."],["client",-1,"Le parquet est posé, il est superbe. Une idée pour la date du fauteuil ?"]]],["La table basse",[["studio",-4,"La table basse part demain de l’atelier. Je vous confirme le créneau de livraison."],["client",-4,"Le matin m’arrange, je dépose les enfants à 8 h 20."],["studio",-3,"Noté : entre 9 h et 11 h. Nora sera sur place pour ouvrir le colis avec vous."]]],["La cuisine",[["studio",-55,"Nous avons posé l’échantillon sauge contre votre mur : venez le voir à la lumière du matin."],["client",-54,"Vu. Le sauge, sans hésiter. Le blanc faisait hôpital."],["studio",-54,"Je mets le chiffrage à jour, l’écart est de zéro euro."],["client",-53,"Et les poignées ? J’aimerais éviter le doré trop brillant."],["studio",-52,"Bronze patiné, alors. Je vous en laisse une en main propre à la prochaine visite."]]],["Photos du chantier",[["studio",-10,"Première passe d’enduit ce matin, les photos sont dans votre carnet."],["client",-10,"On dirait déjà une autre maison."],["studio",-6,"Parquet posé au salon. Ne marchez dessus qu’en chaussettes jusqu’à vendredi, le temps que l’huile durcisse."],["client",-5,"Les enfants prennent ça très au sérieux."],["studio",-2,"Le zellige est livré. Pose lundi, je vous envoie les photos le soir même."]]]]},{id:"p3",stage:"conception",s:-22,offer:"complet",lead:"jf",client:["c3","Cabinet Rivoire","accueil@rivoire.example","01 99 00 39 51","52 boulevard Arago, 75013 Paris"],title:"Salle d’attente Rivoire",type:"Cabinet de trois praticiens, rez-de-chaussée",brief:"Passage fréquent : sol très résistant. Rien de sombre au mur. Les patients attendent parfois avec une poussette.",notes:[["jf",-15,"Norme accessibilité : garder 1,50 m de giration devant l’accueil."],["ar",-5,"Dr Rivoire veut valider avec ses deux associés : prévoir une version imprimable."]],rooms:[pe("Salle d’attente","bureau",21,29,2.4,0,{sol:"beton",mur:"craie",canape:"laine",coussin:"linNuit",fauteuil:"linBrun",table:"noyer",tapis:null,tableau:"lignes"})],visit:"Sol existant en dalles vinyles à déposer (diagnostic amiante négatif, rapport joint). Deux fenêtres sur rue, vis-à-vis direct : voilage nécessaire.",journal:[[-14,"Relevé du cabinet","Cotes et réseaux relevés un samedi, sans patients. Le tableau électrique est derrière la future banquette : trappe à prévoir.",0,"plan"]],threads:[["Calendrier des travaux",[["client",-6,"Peut-on faire les travaux pendant notre fermeture d’août ?"],["studio",-5,"Oui pour la pose. Il faut commander avant fin mai, les tissus ferment trois semaines."]]]]},{id:"p4",stage:"livre",s:-402,offer:"complet",lead:"ar",client:["c4","Yanis Belkacem","y.belkacem@courrier.example","01 99 00 44 06","9 quai de Jemmapes, 75010 Paris"],title:"Loft de Jemmapes",type:"Ancienne imprimerie, plateau sur canal",brief:"Une seule pièce de vie, béton et verrière. Je veux que ça reste un atelier, mais qu’on y soit bien le soir.",notes:[["ar",-300,"Client très attaché aux détails d’assemblage. Lui montrer les chants avant toute fabrication."],["nb",-255,"Réception sans réserve. Une rayure sur le plan de travail reprise le jour même."]],rooms:[pe("Pièce de vie","salon",24,30,3,0,{sol:"beton",mur:"olive",canape:"linEcru",fauteuil:"cuir",table:"noyer",tapis:"berbere",tableau:"nocturne",rideau:null}),pe("Cuisine","cuisine",12,17,1.6,3.6,{sol:"beton",mur:"craie",canape:"facadeChene",table:"marbre",coussin:"linNuit",fauteuil:"cuir",tapis:null,rideau:null})],extras:[[1,"x-mitigeur"],[1,"x-evier"],[0,"x-claustra"]],visit:"Dalle béton saine, à poncer et vitrifier. Verrière simple vitrage : prévoir un rideau lourd plus tard.",presentation:"Version unique acceptée à la seconde séance, avec la claustra ajoutée à la demande du client.",reception:"Réception sans réserve. Garantie de parfait achèvement ouverte pour un an.",journal:[[-330,"Dalle poncée","Le béton d’origine révèle ses agrégats. Vitrification mate, deux couches.",0,"sol:beton"],[-300,"Cuisine en chêne","Façades posées, veinage continu d’un meuble à l’autre comme demandé.",1,"canape:facadeChene"],[-270,"Claustra","Cannage tendu à l’atelier, posé en une matinée.",0,"x:cannage"],[-255,"Remise des clés","Les photos du matin seront faites au printemps.",0,"plan"]],threads:[["Un an après",[["studio",-20,"Voilà un an que vous vivez avec le béton. Souhaitez-vous que nous passions renouveler la protection ?"],["client",-18,"Avec plaisir. Et profitons-en pour parler de la chambre."]]]]},{id:"p6",stage:"conception",s:-26,offer:"complet",lead:"jf",client:["c4"],title:"Chambre sous les toits",type:"Mezzanine du loft, sous verrière",brief:"Dormir sous la charpente sans avoir l’impression d’être dans un grenier. Du rangement sous la pente.",notes:[["jf",-10,"Hauteur sous faîtage 2,30 m : pas de suspension au-dessus du lit, des appliques."]],rooms:[pe("Chambre","chambre",15,24,1.8,0,{sol:"chene",mur:"sable",canape:"veloursOlive",coussin:"ocre",fauteuil:"cuir",table:"noyer",tapis:"berbere",rideau:"linFumee",tableau:"colline"})],extras:[[0,"x-appliques"]],visit:"Charpente apparente en bon état. Isolation sous rampants à refaire avant tout aménagement.",journal:[[-19,"Relevé sous pente","Trois hauteurs utiles repérées : lit sous 2,30 m, rangements sous 1,10 m.",0,"plan"]],threads:[["La mezzanine",[["client",-8,"On monte le lit par l’escalier ou par la fenêtre ?"],["studio",-8,"Par l’escalier, en trois éléments. Je l’ai vérifié avec l’atelier Vial."]]]]},{id:"p5",stage:"visite",s:-8,offer:"complet",lead:"ar",client:["c5","Famille Oudin","oudin@courrier.example","01 99 00 51 73","27 avenue des Charmes, 94300 Vincennes"],title:"Rez-de-jardin Oudin",type:"Pavillon, séjour et cuisine ouverts sur le jardin",brief:"Trois enfants, un chien, et un jardin qui entre par la porte. Il nous faut du solide qui ne fasse pas cantine.",notes:[["ar",-4,"Budget serré pour deux pièces : proposer le jute et le chêne, garder le travertin pour la table."]],rooms:[pe("Salon","salon",30,40,3.6,0,{sol:"chene",mur:"argile",canape:"veloursOlive",fauteuil:"linBrun",tapis:"jute"}),pe("Cuisine","cuisine",13,21,1.6,3.8,{canape:"facadeChene",mur:"argile",sol:"chene",table:"travertin",coussin:"linRouille",fauteuil:"boucle"})],journal:[],threads:[["Première visite",[["client",-5,"Le chien s’appelle Basile et il monte sur les canapés. Vous êtes prévenus."],["studio",-5,"Nous viendrons avec des échantillons qu’il a le droit d’essayer."]]]]}],Er=[["p7","livre",-712,"complet","ar",["Agathe et Rémi Fontaine","31 rue Lepic, 75018 Paris"],"Appartement Lepic","Deux pièces sous les toits de Montmartre",[pe("Salon","salon",22,31,2.6,0,{sol:"hongrie",mur:"craie",canape:"veloursRouille",fauteuil:"boucle"}),pe("Chambre","chambre",11,22,1.4,0,{mur:"sable",canape:"linEcru"})],"Tout est petit et biscornu. On veut cesser de se cogner.","Escalier en colimaçon : tout meuble de plus de 90 cm passe par la fenêtre.","Le monte-meubles est confirmé par la mairie.","Parfait, nous prévenons l’atelier pour 8 h."],["p8","livre",-668,"complet","jf",["Salomé Haddad","14 rue Monge, 75005 Paris"],"Cabinet de la rue Monge","Cabinet libéral, attente et consultation",[pe("Accueil","bureau",18,27,2,0,{sol:"chene",mur:"olive",canape:"linEcru",fauteuil:"velours",tapis:null})],"Mes patients sont anxieux. Je voudrais qu’ils aient envie d’arriver en avance.","Choisir des assises avec accoudoirs : patientèle âgée.","Trois patients m’ont demandé qui avait fait la pièce.","C’est le plus beau retour qu’on puisse nous faire."],["p9","livre",-622,"complet","ar",["Bertrand Aumont","7 rue de Romainville, 93100 Montreuil"],"Cuisine de Montreuil","Cuisine ouverte dans un ancien atelier",[pe("Cuisine","cuisine",19,24,2.8,5.2,{canape:"facadeNoyer",table:"travertin",coussin:"linRouille",sol:"beton",mur:"craie",fauteuil:"cuir"})],"Je cuisine beaucoup, pour beaucoup de monde. Il me faut de la longueur.","Hotte à évacuation extérieure : accord de copropriété obtenu le 12.","Le plan en travertin a une auréole de vin, c’est grave ?","Non : terre de Sommières cette nuit, et nous passons renouveler l’hydrofuge."],["p10","livre",-571,"complet","jf",["Inès et Paul Carvalho","52 rue des Moines, 75017 Paris"],"Batignolles, entrée et salon","Haussmannien, entrée traversante",[pe("Entrée","entree",9,23,1,0,{mur:"encre",table:"marbre",fauteuil:"velours",sol:"terrazzo"}),pe("Salon","salon",28,38,3.2,0,{sol:"hongrie",mur:"craie",canape:"veloursOlive",table:"marbre"})],"L’entrée sert de débarras depuis dix ans. On veut qu’elle annonce la maison.","Moulures classées par la copropriété : aucune fixation dans la corniche.","La console est là, elle est magnifique.","Attention aux vases mouillés sur le marbre : les dessous de verre sont dans le tiroir."],["p11","livre",-534,"conseil","jf",["Maud Lecerf","3 rue de Silly, 92100 Boulogne-Billancourt"],"Chambre de Boulogne","Chambre parentale sur cour",[pe("Chambre","chambre",16,28,2,0,{mur:"encre",canape:"bouclette",coussin:"ocre",sol:"chene"})],"Je dors mal. La pièce est blanche, froide et bruyante.","Conseil seul : la cliente commande elle-même, avec notre liste.","J’ai posé les rideaux doublés, je n’entends plus la cour.","La doublure acoustique fait presque tout. Bonnes nuits !"],["p12","livre",-497,"complet","ar",["Maison Oriol","28 rue Charlot, 75003 Paris"],"Salon de présentation Oriol","Showroom d’un créateur de maroquinerie",[pe("Showroom","bureau",32,41,3.8,0,{sol:"travertin",mur:"sable",canape:"laine",fauteuil:"cuir",table:"travertin"})],"Les sacs doivent être la seule couleur de la pièce.","Facturation à l’entreprise, bon de commande obligatoire sur chaque devis.","Le vernissage a été un succès, merci pour la table.","Ravis. Pensez à la tourner d’un quart à la fin de l’été."],["p13","livre",-468,"conseil","jf",["Julien Prat","112 rue Oberkampf, 75011 Paris"],"Studio Oberkampf","Studio de 24 m² sur rue",[pe("Pièce de vie","salon",24,29,2.2,0,{sol:"chene",mur:"olive",canape:"linEcru",fauteuil:null,table:"noyer",tapis:"jute",tableau:null})],"Premier achat. Petit budget, grandes idées.","Priorité au couchage : le canapé doit se convertir, à préciser à l’atelier.","J’ai tout monté moi-même sauf le tapis, qui n’avait rien à monter.","Bravo. Les photos sont bienvenues."],["p14","livre",-441,"complet","ar",["Famille Nguyen","19 rue Gabriel-Péri, 92120 Montrouge"],"Maison de Montrouge","Maison de ville, trois niveaux",[pe("Salon","salon",31,42,3.4,0,{sol:"chene",mur:"craie",canape:"bouclette",fauteuil:"velours",tapis:"berbere"}),pe("Cuisine","cuisine",15,20,1.8,4.4,{canape:"facadeCraie",table:"noyer",coussin:"foret",sol:"chene"}),pe("Chambre","chambre",14,26,1.6,0,{mur:"argile",canape:"linEcru"})],"Une maison où trois générations déjeunent le dimanche.","La grand-mère monte peu : tout ce qui sert chaque jour reste au rez-de-chaussée.","On a été quatorze à table dimanche, tout a tenu.","La rallonge aussi ? Elle a été dessinée pour ça."],["p15","livre",-384,"complet","jf",["Clotilde Arnaud","64 rue Daguerre, 75014 Paris"],"Cuisine Daguerre","Cuisine étroite en longueur",[pe("Cuisine","cuisine",8,16,1.1,3.4,{canape:"facadeSauge",table:"noyer",coussin:"ocre",sol:"terrazzo",mur:"craie",fauteuil:"linBrun"})],"Deux mètres de large. J’aimerais ne plus manger debout.","Tablette rabattable côté fenêtre : charnières renforcées.","La tablette est devenue mon bureau.","On n’avait pas prévu, mais ça lui va bien."],["p16","livre",-352,"complet","ar",["Émile Vasseur","40 rue du Commerce, 75015 Paris"],"Salon Commerce","Salon double, années cinquante",[pe("Salon","salon",29,37,3,0,{sol:"hongrie",mur:"sable",canape:"laine",fauteuil:"cuir",table:"marbre"})],"Mes meubles de famille et rien qui jure avec eux.","Litige résolu : marbre fissuré à la livraison, remplacé sous trois semaines aux frais du transporteur.","La nouvelle table est arrivée intacte, cette fois.","Merci de votre patience. Le remplacement a été contrôlé à l’atelier avant départ.",{litige:"Plateau en marbre fissuré à la livraison, constat fait sur le bon du transporteur."}],["p17","livre",-309,"complet","jf",["Sarah Benhamou","8 avenue du Trône, 75012 Paris"],"Chambre et entrée Nation","Deux pièces à reprendre avant une naissance",[pe("Chambre","chambre",13,25,1.6,0,{mur:"sable",canape:"veloursRouille",coussin:"linNuit"}),pe("Entrée","entree",6,17,1,0,{mur:"craie",table:"noyer",sol:"chene"})],"Tout doit être fini et aéré avant le mois de juin.","Peintures sans solvant exigées, fiches de données transmises à la cliente.","Elle est née ! La chambre sent bon le bois.","Félicitations à vous trois."],["p18","livre",-293,"complet","ar",["Hôtel des Marronniers","6 rue des Marronniers, 75016 Paris"],"Salon des Marronniers","Salon d’accueil d’un hôtel de neuf chambres",[pe("Salon d’accueil","bureau",36,46,4,0,{sol:"terrazzo",mur:"argile",canape:"veloursRouille",fauteuil:"velours",table:"marbre",tapis:"berbere"})],"On doit avoir envie d’y prendre un verre sans être client.","Tissus classés M1 obligatoires : certificats au dossier.","La commission de sécurité est passée sans remarque.","Les certificats M1 étaient au bon endroit, tant mieux."],["p19","livre",-256,"complet","jf",["Philippe Roussel","11 rue de Fourcy, 75004 Paris"],"Pied-à-terre Saint-Paul","Une pièce sous poutres",[pe("Salon","salon",20,28,2.2,0,{sol:"travertin",mur:"craie",canape:"linEcru",fauteuil:"boucle",table:"travertin"})],"J’y viens quatre jours par mois. Il doit s’ouvrir comme une boîte.","Clés chez le gardien, M. Aubry. Ne jamais livrer le lundi.","Arrivé hier soir, la lampe était allumée. Très belle attention.","Nora avait programmé la prise. Bon séjour."],["p20","livre",-231,"conseil","jf",["Léa Marchand","93 rue de Charonne, 75011 Paris"],"Entrée Charonne","Entrée sans fenêtre",[pe("Entrée","entree",5,15,.9,0,{mur:"olive",table:"travertin",fauteuil:"cuir",sol:"terrazzo"})],"Noire, étroite, et les chaussures partout.","Miroir face à la porte du salon pour récupérer sa lumière.","Le miroir a tout changé.","C’est le meilleur luminaire qui soit sans électricité."],["p21","livre",-211,"complet","ar",["Gaspard Meunier","27 rue des Couronnes, 75020 Paris"],"Cuisine Belleville","Cuisine ouverte avec îlot",[pe("Cuisine","cuisine",16,21,2,4.6,{canape:"facadeEncre",table:"marbre",coussin:"linNuit",sol:"hongrie",mur:"sable",fauteuil:"cuir"})],"Une cuisine sombre et assumée, comme un bar.","Façades encre : livrer une retouche avec la teinte archivée.","Un tiroir ferme mal depuis lundi.","Antoine passe jeudi régler la coulisse, sans frais."],["p22","livre",-188,"complet","jf",["Nadia Ferhat","45 rue d’Alésia, 75014 Paris"],"Salon Alésia","Séjour avec coin lecture",[pe("Salon","salon",26,34,2.8,0,{sol:"chene",mur:"argile",canape:"veloursOlive",fauteuil:"cuir",tapis:"laine",tableau:"lignes"})],"Quatre mille livres et nulle part où les lire.","Charge au sol vérifiée par le syndic pour la bibliothèque.","Tous les livres sont rangés. Il reste même une étagère.","Elle ne restera pas vide longtemps."],["p23","chantier",-106,"complet","ar",["Olivier Chastel","2 allée des Tilleuls, 94160 Saint-Mandé"],"Maison de Saint-Mandé","Salon et chambre côté bois",[pe("Salon","salon",33,43,3.8,0,{sol:"travertin",mur:"craie",canape:"veloursOlive",fauteuil:"cuir",table:"marbre",tapis:"berbere"}),pe("Chambre","chambre",15,27,1.8,0,{mur:"encre",canape:"linEcru",table:"noyer"})],"Des matières franches. Je préfère trois belles choses à vingt moyennes.","Litige en cours sur le plateau de la table : répondre par écrit uniquement.","Le plateau présente un éclat sur le chant. Je ne le garde pas.","Réserve portée au bon de livraison, photo transmise à Saint-Aubin. Nous vous tenons au courant vendredi.",{litige:"Éclat sur le chant du plateau en marbre, 4 cm. Réserve écrite à la livraison, remplacement demandé.",open:!0}],["p24","chantier",-86,"complet","jf",["Aurore et Sami Khelifi","15 rue Manin, 75019 Paris"],"Cuisine des Buttes","Cuisine et coin repas sur le parc",[pe("Cuisine","cuisine",12,19,2.4,3.9,{canape:"facadeChene",table:"travertin",coussin:"foret",sol:"terrazzo",mur:"craie",fauteuil:"boucle"})],"On veut voir le parc en épluchant les légumes.","Arrivée d’eau à déplacer de 60 cm : devis Leroux validé.","La crédence peut-elle monter jusqu’à l’étagère ?","Oui, 1,4 m² de plus. L’avenant est dans vos documents."],["p25","validation",-44,"complet","ar",["Margot Delaunay","22 boulevard Bineau, 92200 Neuilly-sur-Seine"],"Chambre Bineau","Suite parentale",[pe("Chambre","chambre",22,36,2.6,0,{sol:"hongrie",mur:"sable",canape:"veloursRouille",coussin:"ocre",fauteuil:"velours",table:"noyer"})],"Une chambre d’hôtel, mais qui soit à moi.","Cliente très réactive par écrit, ne répond pas au téléphone en journée.","Je regarde la proposition ce week-end.","Prenez votre temps, les prix sont tenus trente jours."],["p26","conception",-24,"conseil","jf",["Victor Ibanez","4 rue Greuze, 75116 Paris"],"Entrée Trocadéro","Entrée d’apparat",[pe("Entrée","entree",11,26,1.2,0,{mur:"encre",table:"marbre",fauteuil:"velours",sol:"travertin"})],"Elle doit impressionner un peu, mais pas trop.","Le client veut deux versions très différentes, pas des nuances.","Osez, je dirai non s’il le faut.","Vous aurez une version claire et une version de nuit."],["p27","conception",-92,"complet","ar",["Solène Pasquier","10 avenue Foch, 78400 Chatou"],"Maison de Chatou","Rez-de-chaussée, projet suspendu",[pe("Salon","salon",38,49,4.4,0,{sol:"chene",mur:"craie",canape:"bouclette",fauteuil:"linBrun"})],"Tout revoir après les travaux de toiture.","En pause jusqu’à la fin de la toiture (assurance en cours). Rappeler le mois prochain.","Le couvreur a encore décalé. On met en pause ?","Oui. Vos planches et les prix sont conservés, nous les actualiserons à la reprise.",{pause:!0}],["p28","annule",-148,"complet","jf",["Charlotte Besson","33 rue de Passy, 75016 Paris"],"Salon Passy","Salon de réception",[pe("Salon","salon",35,45,3.6,0,{canape:"linEcru"})],"Un salon pour recevoir, à refaire avant l’été.","Devis refusé : budget revu à la baisse. Rester en contact.","Nous renonçons pour cette année, à regret.","Nous comprenons. Le relevé reste à votre disposition."],["p29","annule",-268,"complet","ar",["Marc-Antoine Gil","58 boulevard Jean-Jaurès, 92110 Clichy"],"Cuisine Clichy","Cuisine à ouvrir",[pe("Cuisine","cuisine",11,18,1.4,3.2,{})],"Ouvrir la cuisine sur le séjour.","Mutation à Lyon : acompte conservé pour le travail réalisé, solde du dossier.","Je suis muté à Lyon, je dois arrêter.","Bonne installation. Voici le plan relevé, il vous servira à la vente."]],Tr=[[-1,"Margaux Teissier","Paris 18e","Salon et entrée","salon",32,16e3,9,"Un salon traversant qui ne prend la lumière que le matin. Nous emménageons au printemps.","nouvelle","",{sol:"chene",mur:"argile",canape:"veloursOlive",fauteuil:"boucle",table:"noyer"}],[-2,"Benoît Sarrazin","Vincennes","Cuisine","cuisine",13,22e3,12,"La cuisine date de 1984. Nous voulons garder le carrelage au sol s’il est récupérable.","nouvelle","",{mur:"craie",canape:"facadeSauge",table:"travertin",coussin:"foret",sol:"terrazzo"}],[-3,"Ysé Caron","Paris 3e","Chambre","chambre",14,9e3,21,"Une chambre sur cour très sombre. Je préfère l’assumer que la blanchir.","nouvelle","",{mur:"encre",canape:"veloursRouille",coussin:"ocre",sol:"hongrie"}],[-5,"Cabinet Ostrowski","Paris 8e","Salle d’attente","bureau",25,18e3,14,"Cabinet d’avocats : attente et salle de réunion, sans effet de mode.","nouvelle","",{sol:"travertin",mur:"sable",canape:"laine",fauteuil:"cuir"}],[-14,"Romane Vidal","Bordeaux","Salon","salon",40,3e4,17,"Maison à Bordeaux, chantier à l’automne.","ecartee","Hors zone d’intervention : orientée vers une consœur à Bordeaux.",{}],[-33,"Kevin Moreau","Pantin","Salon","salon",18,2500,18,"Refaire le salon avec 2 500 €, fournitures et honoraires.","ecartee","Budget incompatible avec un projet complet : proposé une séance de conseil, sans suite.",{}],[-71,"Hélia Restaurant","Paris 10e","Salle de restaurant","salon",85,6e4,20,"Salle de soixante couverts à refaire en trois semaines.","ecartee","Délai intenable avec nos fournisseurs.",{}],[-120,"Adèle Roux","Ivry","Cuisine","cuisine",9,7e3,12,"Seulement changer les façades.","ecartee","Façades seules : renvoyée vers la menuiserie Sorel en direct.",{}]],Rr=[{id:"t1",kind:"message",name:"Confirmation de rendez-vous",body:`Bonjour {prénom},
notre rendez-vous est confirmé. Prévoyez une heure ; des photos de la pièce à différents moments de la journée nous aident beaucoup.
À bientôt,
le studio`},{id:"t2",kind:"message",name:"Planche à valider",body:`Bonjour {prénom},
votre planche est en ligne. Regardez-la de jour puis de soir, et commentez poste par poste : rien n’est commandé sans votre accord.`},{id:"t3",kind:"message",name:"Livraison prévue",body:`Bonjour {prénom},
une livraison est prévue prochainement. Merci de vérifier que l’accès est libre et que quelqu’un peut signer le bon, après avoir ouvert les colis.`},{id:"t4",kind:"message",name:"Relance d’une facture",body:`Bonjour {prénom},
sauf erreur de notre part, une facture reste ouverte sur votre dossier. Vous pouvez la régler depuis votre espace ; dites-nous s’il y a un point à vérifier.`},{id:"t5",kind:"cr",name:"Compte rendu de chantier",body:`Présents :
Fait depuis la dernière visite :
Points à décider :
À faire, par qui, pour quand :`}],Pr=[["Puis-je changer d’avis après avoir validé une planche ?","Tant que la commande n’est pas passée, oui, sans frais. Après commande, les pièces sur mesure ne sont ni reprises ni échangées : nous vous prévenons avant ce point."],["Qui réceptionne les livraisons ?","Vous, ou Nora si elle est sur place. Ouvrez toujours les colis avant de signer, et écrivez la réserve sur le bon : une signature sans réserve vaut acceptation."],["Pourquoi le mur a-t-il changé de couleur en séchant ?","La chaux et l’argile foncent à la pose puis s’éclaircissent pendant trois à quatre semaines. La teinte définitive se juge au bout d’un mois."],["Les prix peuvent-ils bouger ?","Ils sont tenus trente jours après l’envoi d’une planche. Au-delà, nous actualisons et vous revalidez."],["Que faire si quelque chose se dégrade dans l’année ?","Écrivez-nous dans la rubrique Messages avec une photo. La garantie de parfait achèvement couvre un an après la réception."]]});var et,qr,O,lt,At,re,Rt,tt=Y(()=>{et=[{id:"delorme",name:"Parqueterie Delorme",contact:"Paul Delorme",email:"atelier@delorme.example",phone:"01 99 00 21 40"},{id:"aubin",name:"Carrières Saint-Aubin",contact:"Inès Roux",email:"commandes@saint-aubin.example",phone:"01 99 00 33 12"},{id:"borde",name:"Atelier Borde, tapissiers",contact:"Lucie Borde",email:"bonjour@borde.example",phone:"01 99 00 47 05"},{id:"vial",name:"Ébénisterie Vial",contact:"Hugo Vial",email:"atelier@vial.example",phone:"01 99 00 58 91"},{id:"nour",name:"Atelier Nour, luminaires",contact:"Salma Nour",email:"studio@nour.example",phone:"01 99 00 62 18"},{id:"auvray",name:"Tissage Auvray",contact:"Marc Auvray",email:"ventes@auvray.example",phone:"01 99 00 70 33"},{id:"fonteneau",name:"Galerie Fonteneau",contact:"Ada Fonteneau",email:"galerie@fonteneau.example",phone:"01 99 00 85 46"},{id:"clos",name:"Pépinière du Clos",contact:"Théo Lemaire",email:"contact@duclos.example",phone:"01 99 00 91 27"},{id:"lacour",name:"Émaux Lacour",contact:"Sophie Lacour",email:"atelier@lacour.example",phone:"01 99 00 18 63"},{id:"perrin",name:"Maison Perrin, robinetterie",contact:"Romain Perrin",email:"pro@perrin.example",phone:"01 99 00 26 74"},{id:"sorel",name:"Menuiserie Sorel",contact:"Jeanne Sorel",email:"devis@sorel.example",phone:"01 99 00 37 88"},{id:"meril",name:"Literie Méril",contact:"Karim Méril",email:"contact@meril.example",phone:"01 99 00 49 15"}],qr={delorme:{discount:18,payment:"Acompte 30 %, solde à la livraison",note:"Livre le mardi et le jeudi. Prévenir 48 h avant."},aubin:{discount:22,payment:"45 jours fin de mois",note:"Calepinage à valider par écrit avant découpe."},borde:{discount:25,payment:"Acompte 40 %",note:"Ferme trois semaines en août. Tissus gardés six mois."},vial:{discount:20,payment:"Acompte 40 %",note:"Visite d’atelier possible le vendredi après-midi."},nour:{discount:25,payment:"30 jours",note:"Ampoules fournies, 2 700 K par défaut."},auvray:{discount:28,payment:"30 jours",note:"Tapis sur mesure : ni repris ni échangés."},fonteneau:{discount:15,payment:"Comptant à l’enlèvement",note:"Essai à domicile possible sept jours."},clos:{discount:12,payment:"Comptant",note:"Reprise des végétaux sous un mois."},lacour:{discount:20,payment:"Acompte 50 %",note:"Prévoir 10 % de chutes : teintes non reproductibles."},perrin:{discount:30,payment:"45 jours",note:"Finitions laiton brut sur commande uniquement."},sorel:{discount:15,payment:"Trois échéances",note:"Relevé contradictoire obligatoire avant fabrication."},meril:{discount:24,payment:"30 jours",note:"Reprise de l’ancienne literie comprise."}},O=(t,e,a,o,r,n,i,l,c,$=["salon","bureau"],d)=>({id:t,slot:e,look:a,name:o,supplier:r,unit:n,buy:i,sale:l,lead:c,kinds:$,matter:d}),lt=["salon","bureau","chambre","cuisine","entree"],At=[O("sol-chene","sol","chene","Parquet chêne massif huilé, lames larges","delorme","m²",7400,11800,21,lt),O("sol-hongrie","sol","hongrie","Parquet chêne fumé en point de Hongrie","delorme","m²",10900,16800,35,lt),O("sol-travertin","sol","travertin","Dalles de travertin adouci 60 × 120","aubin","m²",12200,18900,42,lt),O("sol-beton","sol","beton","Béton ciré coulé sur place","aubin","m²",8600,13500,14,lt),O("sol-terrazzo","sol","terrazzo","Terrazzo à éclats de marbre","aubin","m²",11400,17600,49,lt),O("mur-craie","mur","craie","Enduit à la chaux, teinte craie","delorme","m²",2600,4800,7,lt),O("mur-sable","mur","sable","Enduit à la chaux, teinte sable","delorme","m²",2800,5200,7,lt),O("mur-argile","mur","argile","Enduit d’argile, teinte brique claire","delorme","m²",3400,6200,10,lt),O("mur-olive","mur","olive","Peinture minérale olive, finition mate","delorme","m²",1900,3900,5,lt),O("mur-encre","mur","encre","Peinture minérale bleu encre, mate","delorme","m²",1900,3900,5,lt),O("can-lin","canape","linEcru","Canapé Arsène 3 places, lin écru","borde","pièce",214e3,324e3,56),O("can-boucle","canape","bouclette","Canapé Arsène 3 places, bouclette ivoire","borde","pièce",251e3,378e3,63),O("can-olive","canape","veloursOlive","Canapé Arsène 3 places, velours olive","borde","pièce",238e3,359e3,56),O("can-rouille","canape","veloursRouille","Canapé Arsène 3 places, velours rouille","borde","pièce",238e3,359e3,56),O("can-laine","canape","laine","Canapé Arsène 3 places, laine chinée","borde","pièce",229e3,345e3,63),O("cou-ocre","coussin","ocre","Coussin velours ocre 55 × 55","borde","pièce",6200,11500,14,["salon","bureau","chambre","entree"]),O("cou-foret","coussin","foret","Coussin velours forêt 55 × 55","borde","pièce",6200,11500,14,["salon","bureau","chambre","entree"]),O("cou-brique","coussin","linRouille","Coussin lin brique 55 × 55","borde","pièce",4800,8900,14,["salon","bureau","chambre","entree"]),O("cou-ardoise","coussin","linNuit","Coussin lin ardoise 55 × 55","borde","pièce",4800,8900,14,["salon","bureau","chambre","entree"]),O("fau-boucle","fauteuil","boucle","Fauteuil Coquille, bouclette sable","borde","pièce",86e3,134e3,42),O("fau-cuir","fauteuil","cuir","Fauteuil Coquille, cuir cognac","borde","pièce",118e3,178e3,49),O("fau-velours","fauteuil","velours","Fauteuil Coquille, velours sapin","borde","pièce",92e3,142e3,42),O("fau-lin","fauteuil","linBrun","Fauteuil Coquille, lin tabac","borde","pièce",81e3,127e3,42),O("tab-travertin","table","travertin","Table basse ronde Colonne, travertin","aubin","pièce",74e3,118e3,35),O("tab-marbre","table","marbre","Table basse ronde Colonne, marbre vert","aubin","pièce",109e3,169e3,49),O("tab-noyer","table","noyer","Table basse ronde Colonne, noyer","vial","pièce",62e3,98e3,28),O("tap-laine","tapis","laine","Tapis laine écrue 250 × 340","auvray","pièce",68e3,108e3,28,["salon","bureau","chambre"]),O("tap-jute","tapis","jute","Tapis jute tressé 250 × 340","auvray","pièce",31e3,56e3,14,["salon","bureau","chambre"]),O("tap-berbere","tapis","berbere","Tapis noué à losanges 250 × 340","auvray","pièce",132e3,198e3,70,["salon","bureau","chambre"]),O("rid-blanc","rideau","linBlanc","Rideaux lin lavé blanc, sur mesure","borde","ml",7800,12500,28,lt),O("rid-ocre","rideau","linOcre","Rideaux lin ocre, sur mesure","borde","ml",8400,13500,28,lt),O("rid-fumee","rideau","linFumee","Rideaux lin fumée, sur mesure","borde","ml",8400,13500,28,lt),O("art-colline","tableau","colline","Toile « Colline, fin de jour » 150 × 105","fonteneau","pièce",92e3,138e3,10,["salon","bureau","chambre","entree"]),O("art-portes","tableau","nocturne","Toile « Deux portes » 150 × 105","fonteneau","pièce",104e3,156e3,10,["salon","bureau","chambre","entree"]),O("art-marees","tableau","lignes","Toile « Marées » 150 × 105","fonteneau","pièce",68e3,102e3,10,["salon","bureau","chambre","entree"]),O("lam-globe","lampadaire","globe","Lampadaire Lune, globe en papier","nour","pièce",21e3,36e3,21,["salon","bureau"]),O("lpo-champi","lampe","champignon","Lampe Cèpe, laiton brossé","nour","pièce",17500,29500,21,lt),O("pla-olivier","plante","olivier","Olivier en pot de terre cuite","clos","pièce",12e3,22e3,7,lt),O("tet-lin","canape","linEcru","Tête de lit capitonnée, lin écru","borde","pièce",118e3,178e3,42,["chambre"]),O("tet-olive","canape","veloursOlive","Tête de lit capitonnée, velours olive","borde","pièce",132e3,196e3,42,["chambre"]),O("tet-rouille","canape","veloursRouille","Tête de lit capitonnée, velours rouille","borde","pièce",132e3,196e3,42,["chambre"]),O("tet-boucle","canape","bouclette","Tête de lit capitonnée, bouclette ivoire","borde","pièce",139e3,208e3,49,["chambre"]),O("ban-boucle","fauteuil","boucle","Banc de pied de lit, bouclette","borde","pièce",39e3,64e3,35,["chambre","entree"]),O("ban-velours","fauteuil","velours","Banc de pied de lit, velours sapin","borde","pièce",41e3,67e3,35,["chambre","entree"]),O("ban-cuir","fauteuil","cuir","Banc, cuir cognac","borde","pièce",58e3,89e3,42,["chambre","entree"]),O("lit-noyer","table","noyer","Lit sur socle et deux chevets, noyer","vial","pièce",196e3,296e3,56,["chambre"]),O("lit-travertin","table","travertin","Lit gainé et chevets en travertin","meril","pièce",228e3,342e3,49,["chambre"]),O("sus-boule","lampadaire","globe","Suspension Lune, papier japonais","nour","pièce",16e3,28e3,21,["chambre","entree","cuisine"]),O("tap-couloir","tapis","laine","Tapis de passage en laine 90 × 250","auvray","pièce",26e3,45e3,21,["entree","cuisine"]),O("tap-couloir-jute","tapis","jute","Tapis de passage en jute 90 × 250","auvray","pièce",14e3,26e3,14,["entree","cuisine"]),O("fac-chene","canape","facadeChene","Façades en chêne huilé","sorel","ml",78e3,118e3,63,["cuisine"]),O("fac-noyer","canape","facadeNoyer","Façades en noyer","sorel","ml",104e3,158e3,70,["cuisine"]),O("fac-sauge","canape","facadeSauge","Façades laquées sauge","sorel","ml",62e3,94e3,49,["cuisine"]),O("fac-encre","canape","facadeEncre","Façades laquées bleu encre","sorel","ml",62e3,94e3,49,["cuisine"]),O("fac-craie","canape","facadeCraie","Façades laquées craie","sorel","ml",58e3,89e3,49,["cuisine"]),O("pdt-travertin","table","travertin","Plan de travail en travertin, 3 cm","aubin","ml",41e3,64e3,35,["cuisine"]),O("pdt-marbre","table","marbre","Plan de travail en marbre vert","aubin","ml",62e3,96e3,49,["cuisine"]),O("pdt-noyer","table","noyer","Plan de travail en noyer huilé","vial","ml",33e3,52e3,28,["cuisine"]),O("cre-terre","coussin","linRouille","Crédence en zellige terre cuite","lacour","m²",11800,18600,42,["cuisine"],"x:zelligeTerre"),O("cre-vert","coussin","foret","Crédence en zellige vert forêt","lacour","m²",12400,19400,42,["cuisine"],"x:zelligeVert"),O("cre-bleu","coussin","linNuit","Crédence en zellige bleu nuit","lacour","m²",12400,19400,42,["cuisine"],"x:zelligeBleu"),O("cre-ocre","coussin","ocre","Crédence en zellige miel","lacour","m²",11800,18600,42,["cuisine"],"x:drapOcre"),O("tbr-cuir","fauteuil","cuir","Tabouret haut, assise cuir cognac","vial","pièce",21e3,34e3,28,["cuisine"]),O("tbr-boucle","fauteuil","boucle","Tabouret haut, assise bouclette","borde","pièce",18e3,29e3,28,["cuisine"]),O("tbr-lin","fauteuil","linBrun","Tabouret haut, assise lin tabac","borde","pièce",17e3,27500,28,["cuisine"]),O("con-noyer","table","noyer","Console suspendue en noyer","vial","pièce",52e3,84e3,35,["entree"]),O("con-travertin","table","travertin","Console en travertin massif","aubin","pièce",68e3,108e3,42,["entree"]),O("con-marbre","table","marbre","Console en marbre vert","aubin","pièce",88e3,138e3,49,["entree"]),O("x-miroir","extra","x:bronze","Miroir rond cerclé de laiton, 100 cm","vial","pièce",24e3,39e3,28,[]),O("x-mitigeur","extra","x:laiton","Mitigeur col de cygne en laiton brut","perrin","pièce",31e3,46e3,35,[]),O("x-evier","extra","x:gresIvoire","Évier en grès émaillé, une cuve","perrin","pièce",42e3,63e3,28,[]),O("x-appliques","extra","x:laiton","Appliques en laiton, la paire","nour","pièce",26e3,42e3,21,[]),O("x-matelas","extra","x:linLait","Matelas et sommier sur mesure 160","meril","pièce",118e3,169e3,28,[]),O("x-linge","extra","x:linBleu","Parure de lit en lin lavé","meril","pièce",18e3,31e3,14,[]),O("x-poignees","extra","x:bronze","Poignées en bronze patiné, lot de 14","perrin","pièce",16e3,27e3,21,[]),O("x-bibliotheque","extra","x:frene","Bibliothèque sur mesure en frêne","sorel","pièce",34e4,498e3,63,[]),O("x-claustra","extra","x:cannage","Claustra en cannage et chêne","sorel","pièce",86e3,132e3,49,[]),O("x-banquette","extra","x:veloursPrune","Banquette murale sur mesure","borde","pièce",164e3,249e3,56,[])],re=Object.fromEntries(At.map(t=>[t.id,t])),Rt=Object.fromEntries(et.map(t=>[t.id,t]))});var zr,Ft,Je,Vt,ze,ht=Y(()=>{St();zr=["sol","mur","canape","coussin","fauteuil","table","tapis","rideau","tableau","lampadaire","lampe","plante"],Ft={salon:{r:0,label:"Salon",slots:zr,names:{},views:[["salon","Ensemble"],["canape","Canapé"],["fauteuil","Fauteuil"],["niche","Niche"],["table","Table"]]},chambre:{r:1,label:"Chambre",slots:zr,names:{canape:"Tête de lit",coussin:"Coussins et plaid",fauteuil:"Banc de pied",table:"Lit et chevets",lampadaire:"Suspension"},views:[["salon","Ensemble"],["a","Le lit"],["b","Chevet"]]},cuisine:{r:2,label:"Cuisine",slots:["sol","mur","canape","table","coussin","fauteuil","tapis","rideau","lampadaire","lampe","plante"],names:{canape:"Façades",table:"Plan de travail",coussin:"Crédence",fauteuil:"Tabourets",tapis:"Tapis de passage",lampadaire:"Suspensions"},views:[["salon","Ensemble"],["a","Îlot"],["b","Plan de travail"]]},entree:{r:3,label:"Entrée",slots:["sol","mur","table","fauteuil","coussin","tapis","rideau","tableau","lampadaire","lampe","plante"],names:{table:"Console",fauteuil:"Banc",coussin:"Coussin",tapis:"Tapis de passage",lampadaire:"Suspension",plante:"Panier"},views:[["salon","Ensemble"],["a","Console"],["b","Banc"]]}};Ft.bureau={...Ft.salon,label:"Salle d’accueil"};Je=t=>Ft[t==null?void 0:t.kind]||Ft.salon,Vt=t=>Je(t).slots,ze=(t,e)=>Je(t).names[e]||it[e]||"Fourniture"});var Rs,Ps,U,q,me,la,_t,T,be,qs,Dr,Ut,ba,ct,qt,on,zs,Ds,Ns,D,Re,nn,at,Ce,Mt,bo,Ae=Y(()=>{Rs=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"}),Ps=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0}),U=t=>Rs.format(t/100),q=t=>Ps.format(Math.round(t/100)),me=t=>new Intl.NumberFormat("fr-FR",{maximumFractionDigits:1}).format(t),la=t=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`,_t=t=>{let[e,a,o]=t.split("-").map(Number);return new Date(e,a-1,o)},T=()=>la(new Date),be=(t,e)=>{let a=_t(t);return a.setDate(a.getDate()+e),la(a)},qs=["01-01","05-01","05-08","07-14","08-15","11-01","11-11","12-25"],Dr=t=>!(t.getDay()%6)||qs.includes(la(t).slice(5)),Ut=t=>Dr(_t(t)),ba=(t,e)=>{let a=_t(t),o=e<0?-1:1,r=Math.abs(e);for(;r;)a.setDate(a.getDate()+o),Dr(a)||r--;return la(a)},ct=(t,e)=>Math.round((_t(e)-_t(t))/864e5),qt=t=>{let e=_t(t);return e.setDate(e.getDate()-(e.getDay()+6)%7),la(e)},on=t=>new Intl.DateTimeFormat("fr-FR",t),zs=on({weekday:"short",day:"numeric",month:"short"}),Ds=on({weekday:"long",day:"numeric",month:"long"}),Ns=on({day:"numeric",month:"long"}),D=t=>zs.format(_t(t)),Re=t=>Ds.format(_t(t)),nn=t=>Ns.format(_t(t)),at=t=>{let e=ct(T(),t);return e===0?"aujourd’hui":e===1?"demain":e===-1?"hier":e>0?`dans ${e} jours`:`il y a ${-e} jours`},Ce=t=>`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")}`,Mt=(t,e,a=e+"s")=>`${t} ${t>1?a:e}`,bo=t=>t.replace(/^(Famille|Cabinet)\s+/i,"").split(/\s+(?:et\s+)?/).slice(0,2).map(e=>e[0]).join("").toUpperCase()});function ga(t,e,a){let o=e.kind||"salon",r=e.run||3.6;if(t==="sol")return rn(e.floor*1.08);if(t==="mur")return e.wall;if(t==="rideau")return rn(e.window*2.2);if(o==="cuisine"){if(t==="canape"||t==="table")return r;if(t==="coussin")return rn(r*.62);if(t==="fauteuil")return r>4.5?3:2;if(t==="lampadaire")return 2}return t==="coussin"?o==="chambre"?4:o==="entree"?1:2:1}function Gt(t,e,a){return Vt(a).filter(o=>e.items[o]).map(o=>{var i;let r=$t(t,e.items[o]),n=((i=e.qty)==null?void 0:i[o])??ga(o,a);return{slot:o,item:r,qty:n,sale:Math.round(r.sale*n),buy:Math.round(r.buy*n)}})}function He(t,e,a){let o=Gt(t,e,a),r=ae(o,i=>i.sale),n=ae(o,i=>i.buy);return{lines:o,ht:r,tva:sn(r),ttc:ut(r),buy:n,margin:r-n,rate:r?(r-n)/r:0,lead:Math.max(0,...o.map(i=>i.item.lead))}}function It(t,e="salon"){let a=Vt({kind:e});return Object.fromEntries(Ea.map(o=>{var r;return[o,t[o]&&a.includes(o)&&((r=At.find(n=>n.slot===o&&n.look===t[o]&&n.kinds.includes(e)))==null?void 0:r.id)||null]}))}function Ze(t,e){return t.rooms.find(a=>a.id===e)||t.rooms[0]}function xt(t,e){let a=t.orders.filter(l=>l.projectId===e.id),o=l=>ut(ae(l,c=>c.sale)),r=o(a),n=o(a.filter(l=>l.status!=="a_commander")),i=o(a.filter(l=>l.status==="livree"));return{planned:e.budget,validated:r,engaged:n,delivered:i,left:e.budget-r}}function ca(t,e,a,o,r,n="ar"){return t.appointments.find(i=>i.id!==r&&i.status!=="annule"&&(i.who||"ar")===n&&i.date===e&&a<i.start+i.duration&&i.start<a+o)}function go(t,e=12){let a=[],o=T();for(let r=0;r<60&&a.length<e;r++){if(o=ba(o,1),Fs(t,"ar",o))continue;let n=Hs.filter(i=>!ca(t,o,i,60));n.length&&a.push({date:o,times:n})}return a}function yo(t,e,a=T()){let o=be(a,$t(t,e).lead);return Ut(o)?ba(o,1):o}function xo(t,e){let a=t.projects.find(n=>n.id===e.projectId),o=Ze(a,e.roomId);t.orders=t.orders.filter(n=>!(n.projectId===e.projectId&&n.roomId===e.roomId&&n.status==="a_commander"&&n.slot!=="extra"));let r=t.orders.filter(n=>n.projectId===e.projectId&&n.roomId===e.roomId);for(let n of Gt(t,e,o))r.some(i=>i.itemId===n.item.id)||t.orders.push({id:ke(t,"o"),projectId:e.projectId,roomId:e.roomId,boardId:e.id,slot:n.slot,itemId:n.item.id,qty:n.qty,sale:n.sale,buy:n.buy,status:"a_commander",orderedAt:null,eta:null,deliveredAt:null,po:null,log:[],issue:null})}function ke(t,e){return t.seq=(t.seq||100)+1,`${e}${t.seq}`}function Ne(t,e,a,o="studio"){t.events.push({id:ke(t,"e"),projectId:e,text:a,who:o,at:new Date().toISOString()})}function Wt(t,e){let a=t.docs.filter(v=>v.projectId===e.id),o=ae(a.filter(v=>v.kind==="devis"&&v.status==="accepte"),v=>ot(v).ht),r=t.orders.filter(v=>v.projectId===e.id),n=ae(r,v=>v.sale-v.buy),i=t.time.filter(v=>v.projectId===e.id),l=ae(i,v=>v.hours),c=Math.round(ae(i,v=>v.hours*(t.settings.hourly[v.who]||0))),$=ae(a.filter(v=>v.kind==="facture"&&v.status!=="brouillon"&&v.status!=="annulee"),v=>ot(v).ttc),d=ae(a,Pt);return{fees:o,goods:n,hours:l,cost:c,margin:o+n-c,rate:o+n?(o+n-c)/(o+n):0,invoiced:$,paid:d,due:ae(a,Se)}}function ko(t,e=12){let a=new Date,o=(n,i)=>`${n}-${String(i+1).padStart(2,"0")}`,r={};for(let n of t.docs)for(let i of n.payments||[])r[i.date.slice(0,7)]=(r[i.date.slice(0,7)]||0)+i.amount;return Array.from({length:e},(n,i)=>{let l=new Date(a.getFullYear(),a.getMonth()-(e-1-i),1);return{month:o(l.getFullYear(),l.getMonth()),value:r[o(l.getFullYear(),l.getMonth())]||0,previous:r[o(l.getFullYear()-1,l.getMonth())]||0}})}var Os,sn,ut,ae,dt,Bs,yt,rn,$t,pt,ot,Pt,Se,Qe,Da,bt,Hs,Fs,Jt,Ee=Y(()=>{tt();St();ht();Ae();Os=.2,sn=t=>Math.round(t*Os),ut=t=>t+sn(t),ae=(t,e)=>t.reduce((a,o)=>a+e(o),0),dt=[{id:"demande",name:"Demande"},{id:"visite",name:"Visite"},{id:"conception",name:"Conception"},{id:"validation",name:"Validation"},{id:"chantier",name:"Chantier"},{id:"livre",name:"Livré"}],Bs={annule:"Annulé"},yt=t=>{var e;return((e=dt.find(a=>a.id===t))==null?void 0:e.name)||Bs[t]||t},rn=t=>Math.ceil(t*2)/2;$t=(t,e)=>{var a;return{...re[e],...((a=t.prices)==null?void 0:a[e])||{}}};pt=t=>Object.fromEntries(Ea.map(e=>[e,t.items[e]?re[t.items[e]].look:null]));ot=t=>{let e=ae(t.lines,a=>a.amount);return{ht:e,tva:sn(e),ttc:ut(e)}},Pt=t=>ae(t.payments||[],e=>e.amount),Se=t=>t.kind==="facture"&&t.status!=="brouillon"&&t.status!=="annulee"?ot(t).ttc-Pt(t):0,Qe=t=>Se(t)>0&&t.due<T(),Da=(t,e)=>{let a=e==="devis"?"D":"F",o=new Date().getFullYear(),r=Math.max(0,...t.docs.filter(n=>n.kind===e).map(n=>Number(n.number.split("-")[2])));return`${a}-${o}-${String(r+1).padStart(3,"0")}`},bt=t=>(t.status==="commandee"||t.status==="expediee")&&t.eta<T();Hs=[570,660,840,930,1020],Fs=(t,e,a)=>{var o;return(((o=t.settings)==null?void 0:o.leaves)||[]).find(r=>r.who===e&&a>=r.from&&a<=r.to)};Jt=t=>!["livre","annule"].includes(t.stage)&&!t.pause});function ln(){let t=T(),e=m=>{let u=be(t,m);return Ut(u)?ba(u,m<=0?-1:1):u},a=(m,u=10,b=12)=>`${m}T${String(u).padStart(2,"0")}:${String(b).padStart(2,"0")}:00`,o=0,r=m=>`${m}${++o}`,n={version:2,seq:5e3,prices:{},clients:[],projects:[],boards:[],orders:[],appointments:[],docs:[],threads:[],messages:[],requests:[],events:[],journal:[],lots:[],time:[],tasks:[],artisans:Mr.map(m=>({...m,insurance:be(t,m.insurance)})),templates:Rr.map(m=>({...m})),settings:{rates:{avantProjet:4500,complet:14500,conseil:6e3},deposit:30,paymentDays:15,validity:30,hourly:Object.fromEntries(Le.map(m=>[m.id,m.cost])),public:{piece:48e3,design:9500,follow:12},studio:{address:"6 passage Lemoine, 75002 Paris",phone:"01 99 00 08 30",email:"bonjour@studio-vesperal.example",siret:"000 000 000 00000"},leaves:[{who:"ar",from:e(24),to:e(28),label:"Salon de Milan"},{who:"jf",from:e(45),to:e(54),label:"Congés"},{who:"nb",from:e(-70),to:e(-63),label:"Congés"}]}},i=(m,u,b,y="studio")=>{b<=0&&n.events.push({id:r("e"),projectId:m,text:u,who:y,at:a(e(b),9+o%8,o*7%60)})},l=(m,u,b,y,x)=>{let _=Le.find(R=>R.id===m),j=e(u),C=u<0?-1:1;for(let R=0;R<25;R++){if(!n.settings.leaves.some(Z=>Z.who===m&&j>=Z.from&&j<=Z.to)&&_.days.includes(new Date(j+"T12:00").getDay())){let Z=[b,570,660,840,930,1020,480].find(he=>he+y<=1140&&!ca(n,j,he,y,null,m));if(Z!==void 0){let he={id:r("a"),status:j<t?"fait":"confirme",title:"",projectId:null,report:"",place:"Studio, 6 passage Lemoine",...x,who:m,date:j,start:Z,duration:y};return n.appointments.push(he),he}}j=ba(j,C)}return null},c={},$=(m,u,b,y,x,_)=>{if(c[m])return c[m];let j=u.replace(/^(Famille|Cabinet|Maison|Hôtel des)\s+/i,"").split(/\s+et\s+/)[0].normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]+/g,".").replace(/^\.|\.$/g,""),C={id:m,name:u,address:b,email:y||`${j}@courrier.example`,phone:x||`01 99 00 ${String(10+_*7%89).padStart(2,"0")} ${String(10+_*13%89).padStart(2,"0")}`};return n.clients.push(C),c[m]=C},d=[...Ir.map(m=>({...m,hero:!0})),...Er.map(([m,u,b,y,x,[_,j],C,R,F,Z,he,ve,S,M={}])=>({id:m,stage:u,s:b,offer:y,lead:x,client:["c"+m.slice(1),_,null,null,j],title:C,type:R,rooms:F,brief:Z,notes:[[x,b+8,he]],msg:ve,reply:S,...M}))];d.forEach((m,u)=>{var Q,Be,Qt,vt;let b={...Vs,...Us[m.id]},y=B=>m.s+b[B],x=m.pause?2:Gs[m.stage],_=m.offer==="complet",j=m.id==="p29",[C,R,F,Z,he]=m.client,ve=R?$(C,R,he,F,Z,u):c[C],S=m.id,M=m.rooms.map((B,z)=>({id:`${S}r${z}`,name:B.name,kind:B.kind,floor:B.floor,wall:B.wall,window:B.window,run:B.run})),le={id:S,clientId:ve.id,title:m.title,type:m.type,stage:m.stage,pause:!!m.pause,offer:m.offer,lead:m.lead,rooms:M,createdAt:e(m.s),note:m.brief,budget:0,visit:m.visit||(x>=1?`Relevé des cotes et des réseaux fait sur place. ${((Be=(Q=m.notes)==null?void 0:Q[0])==null?void 0:Be[2])||""}`:""),notes:(m.notes||[]).map(([B,z,X])=>({id:r("n"),who:B,at:a(e(Math.min(z,-1)),17,5),text:X}))};if(n.projects.push(le),i(S,`Demande de ${ve.name} reçue`,m.s,"client"),m.rooms.forEach((B,z)=>{let X=M[z],ce={...wt,...B.look},K=It(ce,B.kind),se=x>=4?"validee":x===3?"envoyee":m.stage==="annule"?"ecartee":"brouillon",Ie=x>=3?a(e(y("board")),11):null,je={projectId:S,roomId:X.id,qty:{},feedback:{},hour:[18.4,11,13,17,9.5][(u+z)%5],sentAt:Ie,decidedAt:x>=4?a(e(y("valid")),19):null};if(!(x<1)){if(n.boards.push({...je,id:S==="p1"&&z===0?"b1":`${S}b${z}a`,name:"A",items:K,status:S==="p1"&&z===1?"brouillon":se,note:S==="p1"&&z===0?"Chaude et calme : chêne fumé, lin et cuir.":""}),S==="p1"&&z===0){let Ue={...ce,sol:"chene",mur:"encre",canape:"veloursRouille",coussin:"linNuit",fauteuil:"boucle",table:"marbre",tapis:"berbere",tableau:"lignes",rideau:"linFumee"};n.boards.push({...je,id:"b2",name:"B",items:It(Ue,B.kind),status:"envoyee",note:"Plus affirmée : mur encre, velours rouille, marbre vert."})}else if(x>=4&&(u+z)%3===0){let Ue={...ce,mur:ce.mur==="craie"?"argile":"craie",sol:ce.sol==="chene"?"beton":"chene"};n.boards.push({...je,id:`${S}b${z}b`,name:"B",items:It(Ue,B.kind),status:"ecartee",decidedAt:null,note:"Variante présentée, non retenue."})}se==="envoyee"&&i(S,`Version A envoyée au client (${X.name})`,y("board")),se==="validee"&&i(S,`Version A validée par le client (${X.name})`,y("valid"),"client")}}),x>=4&&_){for(let z of n.boards.filter(X=>X.projectId===S&&X.status==="validee"))xo(n,z);for(let[z,X]of m.extras||[]){let ce=re[X];n.orders.push({id:r("o"),projectId:S,roomId:M[z].id,boardId:null,slot:"extra",itemId:X,qty:1,sale:ce.sale,buy:ce.buy,status:"a_commander",orderedAt:null,eta:null,deliveredAt:null,po:null,log:[],issue:null})}let B=n.orders.filter(z=>z.projectId===S);if(B.forEach((z,X)=>{if(S==="p2"&&z.roomId===M[2].id&&["rideau","lampe","tableau","extra"].includes(z.slot))return;let K=e(Math.min(-1,y("order")+X%3)),se=yo(n,z.itemId,K),Ie=se<t?"livree":ct(t,se)<=6?"expediee":"commandee";S==="p2"&&z.slot==="fauteuil"&&z.roomId===M[0].id&&(Ie="commandee",se=e(-2)),m.stage==="livre"&&(Ie="livree",se>=e(y("reception")-1)&&(se=e(y("reception")-3-X%5)));let je=Ie==="livree"?se<K?K:se:null;Object.assign(z,{status:Ie,orderedAt:K,eta:se,deliveredAt:je}),z.log=[{at:K,text:"Commande envoyée au fournisseur."},...Ie==="expediee"?[{at:e(-1),text:"Expédition confirmée par le fournisseur."}]:[],...je?[{at:je,text:"Livraison réceptionnée, colis contrôlés."}]:[]],S==="p2"&&z.slot==="fauteuil"&&Ie==="commandee"&&z.log.push({at:e(-2),text:"L’atelier annonce un retard : le velours sapin arrive avec la prochaine coupe."})}),m.litige){let z=B.find(X=>X.slot==="table"&&X.deliveredAt)||B.find(X=>X.deliveredAt);if(z){let X=z.deliveredAt;z.issue={openedAt:X,text:m.litige,status:m.open?"ouvert":"resolu",log:Ws.slice(0,m.open?2:4).map((ce,K)=>({at:e(Math.min(0,ct(t,X)+K*(m.open?1:6))),text:ce}))},i(S,`Litige ouvert : ${re[z.itemId].name}`,ct(t,X))}}}let P=ae(M,B=>B.floor),J=Math.round(P*n.settings.rates[m.offer]/1e3)*1e3,oe=(B,z,X,ce,K,se={})=>{let Ie=e(Math.min(0,X)),je={id:r("d"),kind:B,number:"",projectId:S,title:z,date:Ie,due:be(Ie,B==="devis"?30:n.settings.paymentDays),lines:ce,status:K,payments:[],paidAt:null,...se};return n.docs.push(je),je},te=(B,z,X,ce,K)=>{if(z>0||X<=0)return;let se=oe("facture",B,z,[{label:B,amount:X}],"envoyee");if(i(S,`Facture envoyée : ${B}`,z),ce<=0&&!K){let Ie=e(ce)<se.date?se.date:e(ce),je=Nr[o%Nr.length],Ue=ot(se).ttc;se.payments=S==="p24"&&B.startsWith("Fournitures")?[{date:Ie,amount:Math.round(Ue/2),method:"virement"},{date:e(Math.min(0,ce+9)),amount:Ue-Math.round(Ue/2),method:"carte"}]:[{date:Ie,amount:Ue,method:je}],Object.assign(se,{status:"payee",paidAt:se.payments.at(-1).date,method:se.payments.at(-1).method}),i(S,`Facture réglée par ${se.method} : ${B}`,ct(t,se.paidAt),"client")}};if(x>=1&&y("visit")<=0){let B=_?[{label:`Relevé et avant-projet, ${P} m²`,amount:Math.round(J*.3)},{label:"Conception, plans et planches de matières",amount:Math.round(J*.4)},{label:"Suivi des commandes, chantier et réception",amount:J-Math.round(J*.3)-Math.round(J*.4)}]:[{label:`Étude et conseil, ${P} m²`,amount:J}],z=x>=2&&y("accept")<=0||j,X=y("quote")<=0;if(oe("devis",_?"Honoraires : projet complet":"Honoraires : mission de conseil",Math.min(0,y("quote")),B,m.stage==="annule"&&!j?"refuse":z?"accepte":X?"envoye":"brouillon"),X&&i(S,"Devis envoyé",y("quote")),z){i(S,"Devis accepté",y("accept"),"client");let ce=Math.round(J*(_?n.settings.deposit/100:.5));te("Honoraires : acompte",y("accept"),ce,y("paid")),j||(_&&x>=4?(te("Honoraires : mi-parcours",y("mid"),Math.round(J*.4),y("midPaid"),m.unpaid==="mid"),x===5&&te("Honoraires : solde",y("solde"),J-ce-Math.round(J*.4),y("soldePaid"))):!_&&x>=4&&te("Honoraires : solde",y("valid"),J-ce,y("valid")+9))}}let V=ae(n.orders.filter(B=>B.projectId===S),B=>B.sale);V&&(te("Fournitures : acompte 50 %",y("four"),Math.round(V/2),y("fourPaid")),x===5&&te("Fournitures : solde à la réception",y("solde"),V-Math.round(V/2),y("soldePaid")));let w=m.rooms.reduce((B,z,X)=>{let ce=n.boards.find(K=>K.projectId===S&&K.roomId===M[X].id);return B+(ce?ut(ae(Gt(n,ce,M[X]),K=>K.sale)):z.floor*8e4)},0),I=ut(ae(m.extras||[],([,B])=>re[B].sale));le.budget=Math.ceil((w+I)*(S==="p24"||S==="p5"?.94:1.07)/5e4)*5e4,m.stage==="livre"&&(le.closedAt=e(y("reception")));let E=(B,z,X,ce)=>{z<=0&&z>=m.s&&n.time.push({id:r("h"),projectId:S,who:B,date:e(z),hours:X,phase:ce})},W=(B,z,X,ce,K,se,Ie,je={})=>{if(z>100)return null;let Ue=l(B,z,X,ce,{projectId:S,type:K,place:se,...je});return Ue?(Ue.status==="fait"&&(Ue.report=Ie,E(B,ct(t,Ue.date),ce/60+.75,K==="visite"?"Relevé":K==="presentation"?"Conception":"Chantier")),Ue):null},ie=ve.address.split(",")[0];if(x>=1&&m.s+b.visit<=30&&W(m.lead,y("visit"),570,90,"visite",ie,le.visit),y("accept")<=0&&x>=2){let B=_?Math.max(3,Math.round(P/4)):2;for(let z=0;z<B;z++)E("jf",y("accept")+2+z*2,_?5+z%3:2.5,"Conception");if(_)for(let z=0;z<Math.ceil(B/2);z++)E("ar",y("accept")+4+z*4,3,"Conception");if(_&&x>=4)for(let z=0;z<9;z++)E("nb",y("order")+z*8,3.5,z<2?"Commandes":"Chantier")}if(x>=3&&W(m.lead,y("board"),600,90,"presentation","Studio, 6 passage Lemoine",m.presentation||`Planche présentée et commentée. ${m.note||""}Retours notés poste par poste.`),m.stage==="validation"&&W(m.lead,2+u%5,660,60,"presentation","Studio, 6 passage Lemoine","",{prep:"Sortir les échantillons de la version A et la lampe d’essai."}),m.stage==="conception"&&!m.pause&&W(m.lead,4+u%9,600,60,"presentation","Studio, 6 passage Lemoine","",{prep:"Première planche à présenter : deux ambiances de lumière."}),x>=4&&_){let B=M.some(K=>K.kind==="cuisine"),z=[B?["ar-petit","Dépose et préparation",0,8]:["ar-duval","Protection et préparation des murs",0,5],["ar-kone","Électricité et points lumineux",6,12],...B?[["ar-leroux","Plomberie de la cuisine",10,15],["ar-ferri","Crédence et sols carrelés",30,37]]:[],["ar-duval","Enduits et peintures",14,27],["ar-marin","Pose des sols",28,36],...B||(m.extras||[]).some(([,K])=>K==="x-bibliotheque")?[["ar-sorel","Pose de la menuiserie",38,46]]:[],["ar-borde","Rideaux et mise en place du mobilier",56,60]];for(let[K,se,Ie,je]of z){let Ue=y("works")+Ie,eo=y("works")+je;for(let An=0;An<40;An++){let _n=n.lots.find(Do=>Do.artisanId===K&&e(Ue)<=Do.end&&Do.start<=e(eo));if(!_n)break;let Mn=ct(e(Ue),_n.end)+1;Ue+=Mn,eo+=Mn}m.stage==="livre"&&eo>y("reception")||n.lots.push({id:r("l"),projectId:S,artisanId:K,label:se,start:e(Ue),end:e(eo)})}let X=0;for(let K=y("works")+1;K<=Math.min(y("end"),40);K+=9,X++){let se=n.lots.find(je=>je.projectId===S&&je.start<=e(K)&&je.end>=e(K))||n.lots.find(je=>je.projectId===S),Ie=n.artisans.find(je=>je.id===se.artisanId);W("nb",K,510+u%3*30,60,"chantier",ie,`${Ie.name} sur place : ${se.label.toLowerCase()}. ${Or[(u*3+X)%Or.length]}`,{prep:`Point avec ${Ie.name} : ${se.label.toLowerCase()}.`})}[...new Set(n.orders.filter(K=>K.projectId===S&&K.eta).map(K=>K.eta))].sort().filter(K=>K>=e(-60)||m.stage==="livre").slice(m.stage==="livre"?-3:-8).forEach((K,se)=>{let Ie=n.orders.filter(je=>je.projectId===S&&je.eta===K).map(je=>re[je.itemId].name);W("nb",ct(t,K),840-se%2*180,60,"livraison",ie,`Réception de : ${Ie.join(" ; ")}. Colis ouverts avant signature.`,{prep:`Attendu : ${Ie.join(" ; ")}. Vérifier l’accès.`})}),m.stage==="livre"&&W("ar",y("reception"),960,90,"reception",ie,m.reception||`Réception faite pièce par pièce. ${["Aucune réserve.","Une retouche de peinture, levée sous huit jours.","Un réglage de porte à reprendre, fait le jour même."][u%3]} Livret d’entretien remis.`)}let xe=(B,z,X,ce,K)=>{var se;B<=0&&n.journal.push({id:r("j"),projectId:S,roomId:((se=M[ce])==null?void 0:se.id)||M[0].id,date:e(B),title:z,text:X,illus:K,by:z.includes("Relevé")?m.lead:"nb"})};if(m.journal)for(let[B,z,X,ce,K]of m.journal)xe(B,z,X,ce,K);else x>=1&&(xe(y("visit"),"Relevé sur place",`${M.map(B=>`${B.name.toLowerCase()} ${B.floor} m²`).join(", ")}. ${((vt=(Qt=m.notes)==null?void 0:Qt[0])==null?void 0:vt[2])||""}`,0,"plan"),x>=4&&M.forEach((B,z)=>{let X=n.boards.find(se=>se.roomId===B.id&&se.status==="validee");if(!X)return;let ce=["mur","sol","canape","table"][(u+z)%4],K=re[X.items[ce]]||re[X.items.sol];K&&xe(y("works")+12+z*14,`${B.name} : ${ze(B,K.slot).toLowerCase()}`,[`${K.name} en place. La lumière de la pièce a changé dans la journée.`,`Pose terminée : ${K.name.toLowerCase()}. Les raccords sont nets.`,`${K.name} : conforme à l’échantillon gardé à l’atelier.`][(u+z)%3],z,`${K.slot}:${K.look}`)}),x===5&&xe(y("reception"),"Remise des clés",`Visite de réception et remise du livret d’entretien à ${ve.name}.`,0,"plan"));let Ve=(B,z)=>{let X={id:r("th"),projectId:S,subject:B};n.threads.push(X);for(let[ce,K,se]of z){if(K>0)continue;let Ie=ce==="client"&&K>=-1;n.messages.push({id:r("m"),projectId:S,threadId:X.id,from:ce,text:se,at:a(e(K),9+o%9,o*11%60),readStudio:!Ie,readClient:!(ce==="studio"&&K>=-4)})}};if(m.threads)for(let[B,z]of m.threads)Ve(B,z);else if(m.msg){let B=m.stage==="livre"?y("reception")+8+u%20:m.stage==="annule"?y("quote")+9:-3-u%6;Ve(m.stage==="livre"?"Après la livraison":m.litige?"La table en marbre":m.stage==="annule"?"Suite à donner":"Votre projet",[[m.stage==="validation"||m.stage==="conception"?"studio":"client",B,m.msg],[m.stage==="validation"||m.stage==="conception"?"client":"studio",Math.min(0,B+1),m.reply]])}}),d.filter(m=>m.s>-130&&m.stage!=="annule").forEach(m=>{let u=n.projects.find(y=>y.id===m.id),b=n.clients.find(y=>y.id===u.clientId);n.requests.push({id:r("q"),createdAt:a(e(m.s),18),name:b.name,email:b.email,phone:b.phone,city:b.address.split(", ").pop(),room:u.rooms.map(y=>y.name).join(" et "),kind:u.rooms[0].kind,surface:ae(u.rooms,y=>y.floor),budget:u.budget,message:u.note,look:{...wt,...m.rooms[0].look},hour:18.4,date:e(v(m)),start:570,status:"acceptee",projectId:u.id,reason:""})});function v(m){return m.s+6}let f=Tr.map(([m,u,b,y,x,_,j,C,R,F,Z,he],ve)=>{let S={id:`q${ve+1}`,createdAt:a(e(m),18),name:u,email:`${u.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]+/g,".")}@courrier.example`,phone:`01 99 00 ${66+ve} ${14+ve}`,city:b,room:y,kind:x,surface:_,budget:j*100,message:R,look:{...wt,...he},hour:C,date:null,start:null,status:F,projectId:null,reason:Z};if(F==="nouvelle"){let M=l("ar",5+ve*2,660,60,{type:"decouverte",requestId:S.id,title:u});Object.assign(M,{status:"a_confirmer"}),Object.assign(S,{date:M.date,start:M.start})}return S});n.requests=[...f,...n.requests.sort((m,u)=>u.createdAt.localeCompare(m.createdAt))],l("ar",0,600,90,{type:"presentation",projectId:"p1",prep:"Versions A et B sur table, grand échantillon encre à 18 h."}),l("nb",0,840,60,{type:"chantier",projectId:"p2",place:"4 villa Sisley",prep:"Zellige : vérifier le calepinage avec Lina Ferri."}),l("jf",0,660,120,{type:"autre",projectId:"p6",title:"Dessin des rangements sous pente"});for(let m=-12;m<12;m++)l("ar",m*7+2,930,90,{type:"autre",title:["Choix des tissus à l’atelier Borde","Visite de la carrière Saint-Aubin","Point d’équipe et revue des budgets","Atelier Vial : contrôle des assemblages","Galerie Fonteneau : accrochages"][(m+15)%5],place:["Atelier Borde","Saint-Aubin","Studio","Atelier Vial","Galerie Fonteneau"][(m+15)%5]}),l("jf",m*7+1,570,180,{type:"autre",title:["Mise au net des plans","Calcul des métrés","Préparation des planches","Recherche de références"][(m+16)%4]});let p={ar:["Esquisses et parti pris","Relecture des chiffrages","Rendez-vous comptable","Échantillons à recevoir","Courriers et devis"],jf:["Modélisation des pièces","Planches à composer","Plans d’exécution","Commandes à préparer","Carnet de détails"],nb:["Planning des artisans","Appels fournisseurs","Vérification des bons de livraison","Comptes rendus à envoyer","Devis artisans"]};for(let m=-6;m<8;m++)Object.entries(p).forEach(([u,b],y)=>[0,2,3].forEach((x,_)=>{let j=ct(t,be(qt(t),m*7+x+(y===1?1:0)));l(u,j,[570,840,660][(y+_)%3],[120,90,150][(y+_+m+9)%3],{type:"autre",title:b[(m+_+25)%5]})}));let h={};for(let m of[...n.docs].sort((u,b)=>u.date.localeCompare(b.date))){let u=m.kind==="devis"?"D":"F",b=m.date.slice(0,4);h[u+b]=(h[u+b]||0)+1,m.number=`${u}-${b}-${String(h[u+b]).padStart(3,"0")}`}let g={};for(let m of n.orders.filter(u=>u.orderedAt).sort((u,b)=>u.orderedAt.localeCompare(b.orderedAt))){let u=m.orderedAt+re[m.itemId].supplier;g[u]||(g[u]=`BC-${String(Object.keys(g).length+1).padStart(3,"0")}`),m.po=g[u]}let k=(m,u,b,y,x=!1)=>n.tasks.push({id:r("k"),projectId:m,title:u,who:b,due:e(y),done:x});return k("p1","Peindre le grand échantillon encre","jf",0),k("p1","Vérifier la profondeur d’assise du canapé","jf",3),k("p2","Relancer l’atelier Borde sur le fauteuil","nb",0),k("p2","Envoyer les photos du zellige à Hélène","nb",1),k("p2","Relancer la facture de mi-parcours","ar",-1),k("p23","Obtenir la date de remplacement du plateau","nb",-2),k("p3","Version imprimable pour les trois associés","jf",4),k("p5","Chiffrer l’avant-projet","ar",2),k(null,"Réclamer l’attestation décennale de Lina Ferri","nb",-3),k(null,"Mettre à jour les tarifs Delorme","ar",9),k("p6","Demander le devis d’isolation","nb",6),k("p24","Avenant crédence à faire signer","jf",2),k("p4","Planifier la reprise de la vitrification","nb",12),k("p25","Relancer Margot Delaunay","ar",5),k("p21","Réglage de la coulisse de tiroir","nb",-20,!0),k("p18","Classer les certificats M1","jf",-40,!0),n.events.sort((m,u)=>m.at.localeCompare(u.at)),n}var Vs,Us,Gs,Nr,Or,Ws,Br=Y(()=>{Tt();Ee();tt();ht();Ae();St();Vs={visit:6,quote:10,accept:16,paid:22,board:38,valid:47,four:48,fourPaid:52,order:52,works:70,mid:92,midPaid:104,end:132,reception:136,solde:138,soldePaid:150},Us={p1:{board:43},p2:{order:50,works:53,board:40,valid:47,mid:68,midPaid:80},p4:{reception:147,solde:148,soldePaid:160,end:140},p3:{accept:26,paid:32},p29:{}},Gs={demande:0,visite:1,conception:2,validation:3,chantier:4,livre:5,annule:1},Nr=["virement","carte","virement","virement"],Or=["Accès et protections vérifiés, parties communes propres.","Un point d’électricité à déplacer de quelques centimètres : vu avec l’artisan.","Avancement conforme au planning.","Deux jours d’avance sur le lot en cours.","Prévoir un second passage pour les retouches.","Teinte comparée à l’échantillon validé : conforme.","Cotes reprises avant la pose : rien à corriger.","Gravats évacués, benne enlevée.","Le client est passé en fin de visite, satisfait.","Une plinthe à reprendre côté fenêtre.","Séchage à respecter avant la suite : quatre jours.","Photos prises pour le carnet."],Ws=["Réserve écrite sur le bon de livraison.","Photos et constat envoyés au fournisseur.","Remplacement accepté par le fournisseur.","Pièce conforme livrée, ancienne reprise."]});function Hr(){try{let t=JSON.parse(window.localStorage.getItem(un));if(t&&t.version===Js)return t}catch{}return ln()}function Ks(){try{window.localStorage.setItem(un,JSON.stringify(ta))}catch{}}function cn(){Ks(),Co.forEach(t=>t())}function H(t){let e=JSON.stringify(ta),a=t(ta);return cn(),{result:a,undo:()=>{ta=JSON.parse(e),cn()}}}function Fr(){ta=ln(),cn()}function ge(){let[,t]=L(0);return fe(()=>{let e=()=>t(a=>a+1);return Co.add(e),e(),()=>Co.delete(e)},[]),ta}var un,Js,ta,Co,Na,qe=Y(()=>{$e();Br();un="venio-demo-11-architecte-interieur",Js=2,ta=Hr(),Co=new Set;Na=()=>ta;window.addEventListener("storage",t=>{t.key===un&&(ta=Hr(),Co.forEach(e=>e()))})});function Vr(){let[t,e]=L([]),a=o=>e(r=>r.filter(n=>n.id!==o));return fe(()=>(dn=o=>{e(r=>[...r.slice(-1),o]),setTimeout(()=>a(o.id),o.undo?7e3:3800)},()=>{dn=()=>{}}),[]),s`<div class="toasts" role="status" aria-live="polite">
    ${t.map(o=>s`<div class="toast" key=${o.id}><span>${o.text}</span>
      ${o.undo?s`<button onClick=${()=>{o.undo(),a(o.id),N("Action annulée")}}>Annuler</button>`:null}</div>`)}
  </div>`}function Pe({title:t,onClose:e,children:a,wide:o}){let r=_e(null),n=_e(e);return n.current=e,fe(()=>{var d;let i=document.activeElement,l=r.current,c=()=>[...l.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(v=>!v.disabled);(d=l.querySelector("[autofocus], input, select, textarea")||c()[0])==null||d.focus();let $=v=>{if(v.key==="Escape"&&n.current(),v.key!=="Tab")return;let f=c();if(!f.length)return;let p=f[0],h=f[f.length-1];v.shiftKey&&document.activeElement===p?(v.preventDefault(),h.focus()):!v.shiftKey&&document.activeElement===h&&(v.preventDefault(),p.focus())};return document.addEventListener("keydown",$),document.body.classList.add("locked"),()=>{var v;document.removeEventListener("keydown",$),document.body.classList.remove("locked"),(v=i==null?void 0:i.focus)==null||v.call(i)}},[]),s`<div class="veil" onMouseDown=${i=>i.target===i.currentTarget&&e()}>
    <div class=${"modal"+(o?" modal-wide":"")} role="dialog" aria-modal="true" aria-label=${t} ref=${r}>
      <header><h2>${t}</h2><button class="icon-btn" aria-label="Fermer" onClick=${e}><${ne} name="close" /></button></header>
      <div class="modal-body">${a}</div>
    </div>
  </div>`}function Gr(){let[t,e]=L(null);if(fe(()=>{Ur=o=>new Promise(r=>e({...o,ok:r}))},[]),!t)return null;let a=o=>{t.ok(o),e(null)};return s`<${Pe} title=${t.title} onClose=${()=>a(!1)}>
    <p class="confirm-text">${t.text}</p>
    <div class="modal-actions">
      <button class="btn ghost" onClick=${()=>a(!1)}>Garder</button>
      <button class="btn danger" onClick=${()=>a(!0)}>${t.action||"Supprimer"}</button>
    </div>
  <//>`}function de({value:t,children:e,...a}){let o=_e(null);return lr(()=>{o.current&&o.current.value!==String(t??"")&&(o.current.value=String(t??""))}),s`<select ref=${o} ...${a}>${e}</select>`}function G({label:t,error:e,hint:a,children:o,wide:r}){return s`<label class=${"field"+(r?" wide":"")+(e?" bad":"")}>
    <span class="field-label">${t}</span>${o}
    ${e?s`<span class="field-error" role="alert">${e}</span>`:a?s`<span class="field-hint">${a}</span>`:null}
  </label>`}function Ke(t,e={}){let[a,o]=L(t),[r,n]=L({});return{v:a,setV:o,errors:r,bind:(c,$)=>({name:c,value:a[c]??"",onInput:d=>{let v=d.target.value;o(f=>({...f,[c]:v})),r[c]&&n(f=>({...f,[c]:""}))}}),check:()=>{let c={};for(let[$,d]of Object.entries(e)){let v=d(a[$],a);v&&(c[$]=v)}return n(c),Object.keys(c).length&&setTimeout(()=>{var $;return($=document.querySelector(".field.bad input, .field.bad select, .field.bad textarea"))==null?void 0:$.focus()},0),!Object.keys(c).length}}}var ee,dn,N,Ur,mt,De,ya,xa,Zs,ne,we,Qs,Xs,ye,Te=Y(()=>{$e();ee=t=>{window.location.hash=t},dn=()=>{},N=(t,e)=>dn({id:Date.now()+Math.random(),text:t,undo:e});Ur=()=>Promise.resolve(!1),mt=t=>Ur(t);De=t=>e=>String(e??"").trim()?"":`Indiquez ${t}.`,ya=t=>/^\S+@\S+\.\S+$/.test(String(t||"").trim())?"":"Adresse électronique incomplète.",xa=t=>String(t||"").replace(/\D/g,"").length>=10?"":"Numéro à dix chiffres.",Zs={close:"M6 6l12 12M18 6 6 18",plus:"M12 5v14M5 12h14",search:"M10.5 17a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13Zm5-1.5L20 20",trash:"M5 7h14M9 7V4h6v3m-8 0 1 13h8l1-13",check:"m5 12 5 5L20 7",left:"m14 5-7 7 7 7",right:"m10 5 7 7-7 7",home:"m4 11 8-7 8 7v9h-5v-6H9v6H4Z",folder:"M3 7h6l2 2h10v10H3Z",board:"M4 4h7v10H4Zm9 0h7v6h-7Zm0 8h7v8h-7ZM4 16h7v4H4Z",truck:"M3 6h11v10H3Zm11 4h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",calendar:"M4 6h16v14H4Zm0 5h16M8 3v5m8-5v5",money:"M4 6h16v12H4Zm8 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM7 9v.01M17 15v.01",tag:"M4 4h8l8 8-8 8-8-8Zm4 4v.01",chat:"M4 5h16v11H10l-5 4v-4H4Z",more:"M5 12h.01M12 12h.01M19 12h.01",eye:"M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",send:"m4 12 16-8-6 16-3-6Z",copy:"M8 8h12v12H8ZM4 16V4h12"},ne=({name:t})=>s`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d=${Zs[t]} /></svg>`,we=({title:t,children:e})=>s`<div class="empty"><strong>${t}</strong>${e?s`<p>${e}</p>`:null}</div>`,Qs={nouvelle:"warm",brouillon:"mute",envoyee:"info",envoye:"info",validee:"good",accepte:"good",payee:"good",refuse:"bad",ecartee:"mute",a_commander:"warm",commandee:"info",expediee:"info",livree:"good",retard:"bad",a_confirmer:"warm",confirme:"good",demande:"warm",visite:"info",conception:"info",validation:"warm",chantier:"info",livre:"good"},Xs={nouvelle:"Nouvelle",brouillon:"Brouillon",envoyee:"Envoyée",envoye:"Envoyé",validee:"Validée",accepte:"Accepté",payee:"Payée",refuse:"Refusé",ecartee:"Écartée",a_commander:"À commander",commandee:"Commandée",expediee:"Expédiée",livree:"Livrée",retard:"En retard",a_confirmer:"À confirmer",confirme:"Confirmé",demande:"Demande",visite:"Visite",conception:"Conception",validation:"Validation",chantier:"Chantier",livre:"Livré"},ye=({value:t,label:e})=>s`<span class=${"status "+(Qs[t]||"mute")}>${e||Xs[t]||t}</span>`});function Wr({hour:t,onHour:e,onRelease:a,playing:o,onPlay:r,lamps:n,onLamps:i}){return s`<div class="ruler">
    <div class="ruler-head">
      <output class="ruler-time">${Bt(t)}</output>
      <span class="ruler-moment">${wr(t)}</span>
      <button class="chip" aria-pressed=${o} onClick=${r}>${o?"Pause":"La journée"}</button>
      <button class="chip" aria-pressed=${n===!0} onClick=${i}>Lampes ${n==="auto"?"auto":n?"allumées":"éteintes"}</button>
    </div>
    <input class="ruler-range" type="range" min=${Go} max=${Wo} step="0.1" value=${t}
      aria-label="Heure de la journée" aria-valuetext=${Bt(t)}
      onInput=${l=>e(Number(l.target.value))} onChange=${a} />
    <div class="ruler-marks" aria-hidden="true"><span>7 h</span><span>11 h</span><span>15 h</span><span>19 h</span><span>23 h</span></div>
  </div>`}function Jr({look:t,slot:e,onSlot:a,onPick:o}){let r=rt[e][t[e]];return s`<div class="materials">
    <div class="material-tabs" role="tablist" aria-label="Élément à changer">
      ${Ys.map(n=>s`<button role="tab" aria-selected=${n===e} onClick=${()=>a(n)}>${it[n]}</button>`)}
    </div>
    <div class="material-row" role="group" aria-label=${it[e]}>
      ${Object.entries(rt[e]).map(([n,i])=>s`<button class="material" key=${e+n} aria-pressed=${t[e]===n} aria-label=${i.name} title=${i.name} onClick=${()=>o(e,n)}>
        <${za} slot=${e} look=${n} size=${46} icon=${!1} />
        ${t[e]===n?s`<i><${ne} name="check" /></i>`:null}
      </button>`)}
    </div>
    <p class="material-name">${r?r.name:"Sans"}</p>
  </div>`}var Ys,Kr=Y(()=>{$e();St();na();Lt();Te();Ys=["sol","mur","canape","fauteuil","table","tapis","coussin","rideau","tableau"]});function Zr(t,e,a,o){let r=Ma(t,e),n=[0,1,2].map(f=>r.fwd[f]+r.right[f]*a*e*r.tan+r.up[f]*(o+r.shift)*r.tan),i=1/0,l=null;for(let[f,p,h]of el){let g=-1/0,k=1/0;for(let m=0;m<3;m++){let u=(p[m]-r.pos[m])/n[m],b=(h[m]-r.pos[m])/n[m];g=Math.max(g,Math.min(u,b)),k=Math.min(k,Math.max(u,b))}g<=k&&g>0&&g<i&&(i=g,l=f)}if(l)return l;let c=n[1]<0?-r.pos[1]/n[1]:1/0,$=n[2]<0?(-2.6-r.pos[2])/n[2]:1/0,d=n[0]<0?(-2.9-r.pos[0])/n[0]:1/0,v=Math.min(c,$,d);if(v===c)return"sol";if(v===d){let f=r.pos[2]+n[2]*v,p=r.pos[1]+n[1]*v;if(f>-1.9&&f<1.75&&p>.1&&p<2.76)return"fenetre"}return"mur"}var el,Qr=Y(()=>{na();el=[["coussin",[-1.78,.46,-2.14],[-1.28,.87,-1.9]],["coussin",[.14,.46,-2.14],[.62,.86,-1.9]],["lampes",[2.24,1.28,-2.23],[2.66,1.72,-1.8]],["lampes",[-2.56,.5,-2.32],[-2.16,.95,-1.92]],["canape",[-1.98,.05,-2.5],[.84,.9,-1.45]],["fauteuil",[1.04,0,-1.19],[2.08,.8,-.15]],["table",[-.89,0,-1.14],[.19,.62,-.06]],["tableau",[-1.42,1.22,-2.62],[.18,2.38,-2.52]],["rideau",[-2.9,0,-2.6],[-2.68,2.9,-1.72]],["tapis",[-2.07,-.02,-2.1],[1.37,.03,.4]]]});function tl(){let t=window.matchMedia("(max-width: 900px)"),[e,a]=L(t.matches);return fe(()=>{let o=()=>a(t.matches);return t.addEventListener("change",o),()=>t.removeEventListener("change",o)},[]),e}function Yr({onBook:t}){let[e,a]=L(zt.hour),[o,r]=L({...zt.look}),[n,i]=L("sol"),[l,c]=L("auto"),[$,d]=L(!1),[v,f]=L(0),[p,h]=L(!1),g=_e(null),k=_e(null),m=_e(null),u=_e(!1),b=tl(),y=_e({hour:e,look:o,lamps:l,chapter:0,manual:!1,settle:0});fe(()=>{let S=Oa[0].view;return m.current=$o(g.current,{look:y.current.look,hour:y.current.hour,lamps:"auto",view:S}),m.current.onFrame(M=>{u.current=!0,M>=32&&h(!0)}),()=>m.current.destroy()},[]);let x=(S,M)=>{var le;u.current&&h(!0),Object.assign(y.current,S),(le=m.current)==null||le.set(S,M)},_=S=>{x(S,{smoothing:.22}),clearTimeout(y.current.settle),y.current.settle=setTimeout(()=>{var M;return(M=m.current)==null?void 0:M.settle()},260)},j=S=>{zt.hour=S,a(S),_({hour:S})},C=(S,M)=>{let le={...y.current.look,[S]:M};zt.look=le,r(le),x({look:le},{fade:!0,smoothing:0})};fe(()=>{let S=0,M=()=>{S=0;let A=k.current.querySelectorAll("[data-chapter]"),P=window.innerHeight*.55,J=0;A.forEach((ie,xe)=>{ie.getBoundingClientRect().top<=P&&(J=xe)});let oe=A[J].getBoundingClientRect(),te=Math.min(1,Math.max(0,(P-oe.top)/oe.height)),V=Oa[J],w=Oa[J+1]||V,I=Math.max(0,(te-.6)/.4),E=V.hour+(w.hour-V.hour)*I*I*(3-2*I),W=y.current;J!==W.chapter&&(W.chapter=J,W.manual=!1,f(J),d(!1),x({view:V.view},{fade:!0})),!W.manual&&!$a()&&Math.abs(E-W.hour)>.04&&window.scrollY>4&&j(Math.round(E*10)/10)},le=()=>{S||(S=requestAnimationFrame(M))};return window.addEventListener("scroll",le,{passive:!0}),()=>{window.removeEventListener("scroll",le),cancelAnimationFrame(S)}},[]),fe(()=>{if(!$)return;let S=0,M=performance.now(),le=y.current.hour>=22.5?7:y.current.hour,A=P=>{if(le+=Math.min(.1,(P-M)/1e3)*1.3,M=P,le>=23){d(!1),j(23);return}y.current.manual=!0,j(le),S=requestAnimationFrame(A)};return S=requestAnimationFrame(A),()=>cancelAnimationFrame(S)},[$]);let R=S=>{i(S);let M=k.current.querySelector(".material-row");M==null||M.classList.remove("flash"),M==null||M.offsetWidth,M==null||M.classList.add("flash")},F=S=>{let M=g.current.getBoundingClientRect(),le=(S.clientX-M.left)/M.width*2-1,A=1-(S.clientY-M.top)/M.height*2,P=Zr(Oa[y.current.chapter].view,M.width/M.height,le,A);if(P==="lampes")return Z();if(P==="fenetre")return y.current.manual=!0,j(y.current.hour>=21?8.5:Math.min(22.5,y.current.hour+1.5));R(P)},Z=()=>{let M={auto:!0,true:!1,false:"auto"}[y.current.lamps];c(M),x({lamps:M})},he=pn(o),ve=s`<div class="dock">
        <${Wr} hour=${e} lamps=${l} playing=${$}
          onHour=${S=>{y.current.manual=!0,d(!1),j(S)}}
          onRelease=${()=>{var S;return(S=m.current)==null?void 0:S.settle()}}
          onPlay=${()=>d(S=>!S)} onLamps=${Z} />
        <${Jr} look=${o} slot=${n} onSlot=${i} onPick=${C} />
        <p class="dock-total"><span>Cette composition, pour un séjour de ${Xr.floor} m²</span><strong>${q(he.ttc)} <small>TTC</small></strong></p>
      </div>`;return s`<div class="journey" ref=${k}>
    <div class="stage">
      <picture class=${"poster"+(p?" gone":"")}>
        <source media="(max-width: 900px)" srcset="img/salon-portrait.jpg" />
        <img src="img/salon-soir.jpg" alt="Un salon au soleil du soir : canapé en lin, fauteuil en cuir, table en travertin, niche éclairée" />
      </picture>
      <canvas ref=${g} class=${"live"+(p?" on":"")} onClick=${F} aria-label="La pièce en trois dimensions. Cliquez un élément pour changer sa matière." role="img"></canvas>
      <div class="stage-shade" aria-hidden="true"></div>
      ${b?null:ve}
    </div>

    <div class="chapters">
      <section class="chapter chapter-hero" data-chapter="accueil">
        <div class="hero-text">
          <h1>La lumière <br />d’abord.</h1>
          <p>Architecture intérieure à Paris. Faites tourner la journée, touchez un mur ou le canapé : la pièce répond.</p>
          <button class="btn light" onClick=${t}>Prendre rendez-vous</button>
        </div>
        ${b?ve:null}
      </section>
      ${Oa.slice(1,-1).map(S=>s`<section class="chapter" data-chapter=${S.id} key=${S.id}>
        <div class="chapter-text"><p class="chapter-hour">${S.at}</p><h2>${S.title}</h2><p>${S.text}</p></div>
      </section>`)}
      <section class="chapter chapter-matter" data-chapter="matieres">
        <div class="chapter-text">
          <h2>Ce qu’on pose chez vous.</h2>
          <ul class="matter-list">
            ${he.lines.filter(S=>["sol","mur","canape","fauteuil","table","tapis","tableau"].includes(S.slot)).map(S=>s`<li key=${S.slot}>
              <button aria-pressed=${n===S.slot} onClick=${()=>R(S.slot)}>
                <span><b>${it[S.slot]}</b>${S.item.name}</span>
                <em>${q(S.item.sale)}<small> HT${S.item.unit==="m²"?" le m²":""}</small></em>
              </button>
            </li>`)}
          </ul>
          <p class="fine">Prix fourni posé, hors honoraires. Délai le plus long de cette composition : ${he.lead} jours.</p>
        </div>
      </section>
    </div>
  </div>`}var zt,Xr,pn,Oa,mn=Y(()=>{$e();Lt();St();qe();Ee();Ae();Kr();Qr();zt={look:{...wt},hour:18.4},Xr={id:"ref",name:"Séjour",floor:27,wall:36,window:3.4},pn=t=>He(Na(),{items:It(t),qty:{}},Xr),Oa=[{id:"accueil",view:"salon",hour:18.4},{id:"matin",view:"salon",hour:8.8,at:"8 h 45",title:"Le matin, la lumière rase le sol.",text:"Avant de choisir une teinte, nous relevons l’orientation de chaque fenêtre et l’heure à laquelle vous êtes chez vous."},{id:"midi",view:"canape",hour:13,at:"13 h",title:"À midi, les matières disent la vérité.",text:"Les échantillons se jugent chez vous, en plein jour puis le soir. Un cuir, un velours ou une laine n’y ont pas la même couleur."},{id:"soir",view:"niche",hour:19.5,at:"19 h 30",title:"Le soir, les ombres s’allongent.",text:"Une niche, une étagère, une lampe basse : ce sont les détails qui tiennent la pièce quand le soleil tombe."},{id:"nuit",view:"salon",hour:22.2,at:"22 h",title:"La nuit, trois lampes suffisent.",text:"Un globe, une lampe à poser, une lumière dans la niche. Nous dessinons l’éclairage en même temps que le mobilier."},{id:"matieres",view:"large",hour:16.6}]});function ei({onTry:t}){let[e,a]=L(null);return s`<section class="works" id="realisations">
    <h2>Trois pièces, trois heures du jour.</h2>
    <div class="works-grid">
      ${al.map(o=>s`<figure class=${"work work-"+o.id} key=${o.id}>
        <button onClick=${()=>a(o)} aria-label=${"Voir "+o.name}><img src=${o.img} alt=${`${o.name} : ${o.text}`} loading="lazy" /></button>
        <figcaption><h3>${o.name}</h3><p>${o.place}. ${o.text}</p></figcaption>
      </figure>`)}
    </div>
    ${e?s`<${Pe} title=${e.name} onClose=${()=>a(null)} wide>
      <img class="work-full" src=${e.img} alt="" />
      <p>${e.place}. ${e.text}</p>
      <ul class="work-list">
        ${["sol","mur","canape","fauteuil","table","tapis"].filter(o=>e.look[o]).map(o=>s`<li key=${o}><${za} slot=${o} look=${e.look[o]} size=${36} icon=${!1} /><span><b>${it[o]}</b>${rt[o][e.look[o]].name}</span></li>`)}
      </ul>
      <div class="modal-actions"><button class="btn" onClick=${()=>{a(null),t(e)}}>Essayer ces matières dans la pièce</button></div>
    <//>`:null}
  </section>`}function ti({onBook:t}){let[e,a]=L("complet"),o=ge().settings.public,[r,n]=L(40),[i,l]=L(2e4),c=o.design*r,$=Math.round(i*o.follow),d=e==="piece"?o.piece:c+$;return s`<section class="fees" id="honoraires">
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
          <div><dt>Suivi des commandes et du chantier, ${o.follow} % des fournitures</dt><dd>${q($)}</dd></div>
        </dl>`:s`<p class="fees-what">Une visite de deux heures, une planche de matières chiffrée et un plan d’implantation, remis sous quinze jours.</p>`}
      <p class="fees-total"><span>Honoraires estimés</span><strong>${q(ut(d))} <small>TTC</small></strong><em>${q(d)} HT, TVA 20 %</em></p>
      <button class="btn" onClick=${()=>t({surface:e==="complet"?r:20,budget:e==="complet"?i*100:0})}>Demander ce projet</button>
    </div>
  </section>`}var al,ai=Y(()=>{$e();St();Te();Lt();Ae();qe();Ee();al=[{id:"jemmapes",img:"img/realisation-jemmapes.jpg",name:"Loft de Jemmapes",place:"Paris 10e, 24 m²",hour:9.2,text:"Un atelier reconverti : béton au sol, olive au mur, noyer et laine nouée pour le réchauffer.",look:{...wt,sol:"beton",mur:"olive",canape:"linEcru",fauteuil:"cuir",table:"noyer",tapis:"berbere",tableau:"nocturne",rideau:null}},{id:"sevres",img:"img/realisation-sevres.jpg",name:"Maison de Sèvres",place:"Sèvres, 34 m²",hour:10.5,text:"Travertin et chaux craie pour un salon très clair ; bouclette et velours sapin, déhoussables.",look:{...wt,sol:"travertin",mur:"craie",canape:"bouclette",coussin:"foret",fauteuil:"velours",table:"noyer",tapis:"jute",tableau:"nocturne"}},{id:"bastille",img:"img/realisation-bastille.jpg",name:"Appartement rue Amelot",place:"Paris 11e, 29 m²",hour:21.4,text:"Une pièce du soir : murs bleu encre, marbre vert, velours rouille et lampes basses.",look:{...wt,sol:"chene",mur:"encre",canape:"veloursRouille",coussin:"linNuit",fauteuil:"boucle",table:"marbre",tapis:"berbere",tableau:"lignes",rideau:"linFumee"}}]});function oi({preset:t}){let e=ge(),[a,o]=L(null),[r,n]=L(null),[i,l]=L(""),[c,$]=L(0),d=()=>({look:{...zt.look},hour:zt.hour}),[v,f]=L(d),p=_e(null);fe(()=>{let b=new IntersectionObserver(([y])=>{y.isIntersecting&&f(d())},{rootMargin:"200px"});return p.current&&b.observe(p.current),()=>b.disconnect()},[!!a]);let h=Ke({name:"",email:"",phone:"",city:"",room:"Salon",surface:String((t==null?void 0:t.surface)||27),budget:String(t!=null&&t.budget?Math.round(t.budget/100):15e3),message:""},{name:De("votre nom"),email:ya,phone:xa,city:De("la ville ou l’arrondissement"),surface:b=>Number(b)>=6&&Number(b)<=600?"":"Entre 6 et 600 m².",budget:b=>Number(b)>=1e3?"":"Au moins 1 000 €."}),g=go(e,15),k=g.slice(c,c+5),m=b=>{b.preventDefault();let y=h.check();if(r||l("Choisissez un créneau."),!y||!r)return;if(ca(e,r.date,r.time,60)){n(null),l("Ce créneau vient d’être pris. Choisissez-en un autre.");return}let x=h.v,_=d();f(_);let{result:j}=H(C=>{let R=ke(C,"q");return C.requests.unshift({id:R,createdAt:new Date().toISOString(),name:x.name.trim(),email:x.email.trim(),phone:x.phone.trim(),city:x.city.trim(),room:x.room,surface:Number(x.surface),budget:Math.round(Number(x.budget)*100),message:x.message.trim(),look:_.look,hour:_.hour,date:r.date,start:r.time,status:"nouvelle",projectId:null}),C.appointments.push({id:ke(C,"a"),projectId:null,requestId:R,type:"decouverte",title:x.name.trim(),date:r.date,start:r.time,duration:60,place:"Studio, 6 passage Lemoine",status:"a_confirmer",who:"ar"}),C.viewer=R,Ne(C,null,`Nouvelle demande de ${x.name.trim()}`,"client"),R});o({id:j,date:r.date,time:r.time,name:x.name.trim()}),N("Demande envoyée au studio")};if(a)return s`<section class="booking booking-done" id="rendez-vous">
      <div>
        <h2>C’est noté, ${a.name.split(" ")[0]}.</h2>
        <p class="booking-when">${Re(a.date)} à ${Ce(a.time)}</p>
        <p>Le studio confirme sous un jour ouvré. Votre composition est jointe : elle servira de point de départ à la première planche.</p>
        <div class="row">
          <button class="btn light" onClick=${()=>ee("#/gestion")}>Voir la demande côté studio</button>
          <button class="btn ghost-light" onClick=${()=>ee("#/client")}>Voir mon espace client</button>
        </div>
      </div>
      <figure><${We} look=${v.look} hour=${v.hour} w=${880} h=${620} alt="Votre composition" /></figure>
    </section>`;let u=pn(v.look);return s`<section class="booking" id="rendez-vous" ref=${p}>
    <div class="booking-head">
      <h2>Parlons de votre pièce.</h2>
      <p>Une première rencontre d’une heure au studio, sans engagement.</p>
    </div>
    <form class="booking-form" onSubmit=${m} novalidate>
      <div class="fields">
        <${G} label="Nom et prénom" error=${h.errors.name}><input type="text" autocomplete="name" ...${h.bind("name")} /><//>
        <${G} label="Adresse électronique" error=${h.errors.email}><input type="email" autocomplete="email" ...${h.bind("email")} /><//>
        <${G} label="Téléphone" error=${h.errors.phone}><input type="tel" autocomplete="tel" ...${h.bind("phone")} /><//>
        <${G} label="Ville ou arrondissement" error=${h.errors.city}><input type="text" ...${h.bind("city")} /><//>
        <${G} label="Pièce concernée"><${de} ...${h.bind("room")}>
          ${["Salon","Salon et entrée","Salle à manger","Chambre","Bureau","Appartement entier"].map(b=>s`<option value=${b} key=${b}>${b}</option>`)}
        <//><//>
        <${G} label="Surface (m²)" error=${h.errors.surface}><input type="number" min="6" max="600" inputmode="numeric" ...${h.bind("surface")} /><//>
        <${G} label="Budget fournitures (€ TTC)" error=${h.errors.budget} wide><input type="number" min="1000" step="500" inputmode="numeric" ...${h.bind("budget")} /><//>
        <${G} label="Ce que vous aimeriez changer" wide><textarea rows="3" ...${h.bind("message")}></textarea><//>
      </div>

      <fieldset class="slots">
        <legend>Votre créneau</legend>
        <div class="slot-days">
          <button type="button" class="slot-nav" aria-label="Jours précédents" disabled=${c===0} onClick=${()=>$(Math.max(0,c-5))}>‹</button>
          ${k.map(b=>s`<div class="slot-day" key=${b.date}><b>${D(b.date)}</b>
            ${b.times.map(y=>s`<button type="button" key=${y} aria-pressed=${(r==null?void 0:r.date)===b.date&&(r==null?void 0:r.time)===y} onClick=${()=>{n({date:b.date,time:y}),l("")}}>${Ce(y)}</button>`)}
          </div>`)}
          <button type="button" class="slot-nav" aria-label="Jours suivants" disabled=${c+5>=g.length} onClick=${()=>$(c+5)}>›</button>
        </div>
        ${i?s`<p class="field-error" role="alert">${i}</p>`:null}
      </fieldset>

      <aside class="joined">
        <${We} look=${v.look} hour=${v.hour} w=${720} h=${520} alt="La composition jointe à votre demande" />
        <h3>Votre composition, jointe</h3>
        <p>${["sol","mur","canape","fauteuil"].filter(b=>v.look[b]).map(b=>`${it[b]} : ${rt[b][v.look[b]].name.toLowerCase()}`).join(" · ")}. Éclairée à ${Bt(v.hour)}.</p>
        <button type="button" class="chip dark" onClick=${()=>window.scrollTo({top:0,behavior:"smooth"})}>Revenir à la pièce pour la changer</button>
      </aside>

      <div class="booking-send">
        <button class="btn" type="submit">Envoyer la demande</button>
        <p class="fine">Démonstration : rien n’est envoyé hors de votre navigateur.</p>
      </div>
    </form>
  </section>`}var ni=Y(()=>{$e();Te();Lt();qe();Ee();Ae();na();St();mn()});async function ua(){await mt({title:"Réinitialiser la démonstration ?",text:"Toutes vos demandes, planches et paiements simulés seront effacés et les données d’exemple reviendront.",action:"Réinitialiser"})&&(Fr(),N("Démonstration réinitialisée"))}function ri(){let[t,e]=L({n:0}),[a,o]=L(0);fe(()=>{window.scrollTo(0,0)},[]);let r=i=>{i&&i.surface&&e(l=>({...i,n:l.n+1})),setTimeout(()=>wo("rendez-vous"),30)};return s`<div class="site">
    <header class="site-nav">
      <button class="wordmark" onClick=${()=>window.scrollTo({top:0,behavior:"smooth"})}>Studio Vesperal</button>
      <nav aria-label="Sections">
        <button onClick=${()=>wo("realisations")}>Réalisations</button>
        <button onClick=${()=>wo("honoraires")}>Honoraires</button>
        <button onClick=${()=>wo("rendez-vous")}>Rendez-vous</button>
      </nav>
    </header>
    <main>
      <${Yr} key=${a} onBook=${()=>r()} />
      <${ei} onTry=${i=>{zt.look={...i.look},zt.hour=i.hour,o(l=>l+1),window.scrollTo(0,0),N(`Les matières de ${i.name} sont dans la pièce`)}} />
      <${ti} onBook=${r} />
      <${oi} key=${t.n} preset=${t} />
    </main>
    <footer class="site-foot">
      <div><strong>Studio Vesperal</strong><p>6 passage Lemoine, 75002 Paris<br />01 99 00 05 70 · bonjour@vesperal.example</p></div>
      <div><p>Projet de démonstration conçu par Venio. Entreprise et données fictives.</p><button class="chip" onClick=${ua}>Réinitialiser la démonstration</button></div>
    </footer>
  </div>`}var wo,So=Y(()=>{$e();mn();ai();ni();qe();Te();Lt();wo=t=>{var e;return(e=document.getElementById(t))==null?void 0:e.scrollIntoView({behavior:$a()?"auto":"smooth",block:"start"})}});function fn(t,e,a,o){if(t.beginPath(),e==="disc"||e==="pot")t.ellipse(a/2,o/2,a/2,o/2,0,0,7);else if(e==="fabric"||e==="strip"){let n=(i,l,c,$)=>{let d=Math.max(2,Math.round(Math.hypot(c-i,$-l)/7));for(let v=1;v<=d;v++){let f=v/d,p=(v-.5)/d,h=$-l,g=-(c-i),k=Math.hypot(h,g);t.lineTo(i+(c-i)*p+h/k*3,l+($-l)*p+g/k*3),t.lineTo(i+(c-i)*f,l+($-l)*f)}};t.moveTo(0,0),n(0,0,a,0),n(a,0,a,o),n(a,o,0,o),n(0,o,0,0)}else t.roundRect(0,0,a,o,e==="bar"?o/2:3);t.closePath()}function rl(t,e){let a=si.get(t);return a||(a=new Image,a.src=t,si.set(t,a)),a.complete||a.addEventListener("load",e,{once:!0}),a.complete?a:null}function il(t,e,a={}){return Vt(t).filter(o=>e[o]&&re[e[o]]).map(o=>{let r=re[e[o]],[n,i,l,c,$,d,v]=nl[o],f=a[o]||[n,i];return{slot:o,item:r,x:f[0],y:f[1],w:l,h:c,rot:$,shape:d,depth:v,name:ze(t,o)}})}function da({room:t,items:e,layout:a,mood:o="jour",selected:r,onPick:n,onMove:i,onDrop:l,label:c}){let $=_e(null),d=_e(null),v=_e(null),f=_e(null),[,p]=L(0),h=il(t,e,a),g=_e({});g.current={list:h,mood:o,selected:r};let k=_e(0),m=()=>{var A;k.current=0;let j=$.current;if(!j||!j.clientWidth)return;let C=Math.min(window.devicePixelRatio||1,1.6),R=Math.round(j.clientWidth*C),F=Math.round(j.clientHeight*C);(j.width!==R||j.height!==F)&&(j.width=R,j.height=F);let Z=j.getContext("2d"),{list:he,mood:ve,selected:S}=g.current,M=v.current||vo[ve].dir;Ta(Z,[5,ve==="jour"?"#c9c1b4":"#a99e8e"],R,F,{dir:M,mood:ve,seed:11,scale:R*.55});let le=m.tile||(m.tile=document.createElement("canvas"));for(let P of he){let J=Math.round((((A=P.drag)==null?void 0:A.w)??P.w)*R),oe=Math.round(P.h*F);le.width=J,le.height=oe;let te=le.getContext("2d");te.save(),fn(te,P.shape,J,oe),te.clip();let V=ea(P.slot,P.item.look);if(Ta(te,P.item.matter?ea("x",P.item.matter.slice(2)):V,J,oe,{dir:M,mood:ve,seed:ra(P.item.look),scale:R*(P.shape==="strip"?.2:.25)}),P.slot==="tableau"){let E=rl(Yo(P.item.look,480,340),()=>u()),W=Math.min(J,oe)*.07;Ta(te,[13,"#3d2616","#70482a"],J,oe,{dir:M,mood:ve,seed:5,scale:R*.3}),E&&te.drawImage(E,W,W,J-2*W,oe-2*W);let ie=te.createLinearGradient(0,0,J,oe);ie.addColorStop(0,`rgba(255,240,215,${ve==="jour"?.16:.1})`),ie.addColorStop(.55,"rgba(0,0,0,0)"),ie.addColorStop(1,`rgba(20,10,0,${ve==="jour"?.1:.4})`),te.fillStyle=ie,te.fillRect(0,0,J,oe)}if(P.slot==="plante"){te.fillStyle=ve==="jour"?"#2f2016":"#140c07",te.beginPath(),te.ellipse(J/2,oe/2,J*.34,oe*.34,0,0,7),te.fill();for(let E=0;E<14;E++){let W=E*2.4,ie=J*(.08+E%5*.045);te.fillStyle=`hsl(${86+E%3*8} 24% ${(ve==="jour"?34:17)+E%4*5}%)`,te.beginPath(),te.ellipse(J/2+Math.cos(W)*ie,oe/2+Math.sin(W)*ie,J*.14,J*.055,W,0,7),te.fill()}}fn(te,P.shape,J,oe);let w=te.createLinearGradient(J/2+M[0]*J/2,oe/2+M[1]*oe/2,J/2-M[0]*J/2,oe/2-M[1]*oe/2);w.addColorStop(0,"rgba(255,244,224,.55)"),w.addColorStop(.45,"rgba(255,244,224,0)"),w.addColorStop(1,"rgba(0,0,0,.45)"),te.lineWidth=Math.max(2,P.depth*R*.0045),te.strokeStyle=w,te.stroke(),te.restore();let I=P.depth*R*(P.drag?.016:.008)*(1.25-M[2])*1.6;Z.save(),Z.translate(P.x*R+J/2,P.y*F+oe/2),Z.rotate(P.rot*Math.PI/180),Z.translate(-J/2,-oe/2),Z.shadowColor=ve==="jour"?"rgba(38,24,10,.42)":"rgba(10,5,2,.72)",Z.shadowBlur=R*.008+I*.9,Z.shadowOffsetX=-M[0]*I*2.2,Z.shadowOffsetY=-M[1]*I*2.2,Z.drawImage(le,0,0),Z.shadowColor="transparent",S===P.slot&&(fn(Z,P.shape==="fabric"||P.shape==="strip"?"card":P.shape,J,oe),Z.lineWidth=2*C,Z.strokeStyle=ve==="jour"?"#3a2410":"#f0c58f",Z.setLineDash([8*C,6*C]),Z.stroke()),Z.restore()}},u=()=>{k.current||(k.current=requestAnimationFrame(m))};fe(()=>{v.current=null,u()},[o]),fe(()=>{u()}),fe(()=>{let j=new ResizeObserver(u);return j.observe(d.current),()=>{j.disconnect(),cancelAnimationFrame(k.current),k.current=0}},[]);let b=j=>{let C=d.current.getBoundingClientRect(),R=(j.clientX-C.left)/C.width-.5,F=(j.clientY-C.top)/C.height-.5,Z=o==="jour"?.55:.38,he=Math.hypot(R*1.8,F*1.8,Z);v.current=[R*1.8/he,F*1.8/he,Z/he],u()},y=(j,C)=>{if(!i)return;let R=d.current.getBoundingClientRect();f.current={slot:C.slot,sx:j.clientX,sy:j.clientY,x:C.x,y:C.y,r:R,moved:!1,el:j.currentTarget},j.currentTarget.setPointerCapture(j.pointerId)},x=j=>{let C=f.current;if(!C)return;let R=(j.clientX-C.sx)/C.r.width,F=(j.clientY-C.sy)/C.r.height;if(Math.abs(R)+Math.abs(F)>.008&&(C.moved=!0),!C.moved)return;let Z=g.current.list.find(he=>he.slot===C.slot);Z.x=Math.min(.92,Math.max(0,C.x+R)),Z.y=Math.min(.9,Math.max(0,C.y+F)),Z.drag={w:Z.w},C.el.style.left=Z.x*100+"%",C.el.style.top=Z.y*100+"%",C.to=[Z.x,Z.y],u()},_=()=>{let j=f.current;f.current=null,j!=null&&j.moved&&(i(j.slot,j.to),p(C=>C+1),j.el.dataset.moved="1")};return s`<div class=${"planche planche-"+o} ref=${d} onPointerMove=${b}
    onDragOver=${l?j=>j.preventDefault():null} onDrop=${l?j=>{j.preventDefault(),l(j.dataTransfer.getData("text/plain"))}:null}>
    <canvas ref=${$} role="img" aria-label=${c||"Planche de matières éclairée"}></canvas>
    ${h.map(j=>s`<button type="button" key=${j.slot} class=${"piece"+(j.shape==="disc"||j.shape==="pot"?" round":"")+(i?" movable":"")}
      style=${`left:${j.x*100}%;top:${j.y*100}%;width:${j.w*100}%;height:${j.h*100}%;rotate:${j.rot}deg`}
      aria-label=${`${j.name} : ${j.item.name}`} aria-pressed=${r===j.slot}
      onPointerDown=${C=>y(C,j)} onPointerMove=${x} onPointerUp=${_}
      onClick=${C=>{if(C.currentTarget.dataset.moved){delete C.currentTarget.dataset.moved;return}n==null||n(j.slot)}}>
      <span>${j.name}</span>
    </button>`)}
    ${h.length?null:s`<p class="planche-empty">Glissez une matière ici.</p>`}
  </div>`}function pa({mood:t,onMood:e}){return s`<div class="seg seg-small mood-switch" role="radiogroup" aria-label="Éclairage de la planche">
    ${Object.entries(vo).map(([a,o])=>s`<button type="button" role="radio" key=${a} aria-checked=${t===a} onClick=${()=>e(a)}>${o.name}</button>`)}
  </div>`}var nl,si,Ba=Y(()=>{$e();ho();Pa();tt();ht();st();nl={sol:[.035,.07,.3,.46,-2,"slab",1.3],mur:[.3,.04,.3,.4,1.5,"card",.5],canape:[.56,.09,.27,.38,-3,"fabric",.8],coussin:[.745,.3,.19,.27,6,"fabric",1.1],fauteuil:[.415,.38,.22,.31,-5,"fabric",1],table:[.2,.47,.23,.37,0,"disc",2],tapis:[.04,.6,.22,.34,4,"fabric",.9],rideau:[.855,.05,.11,.62,2,"strip",.6],tableau:[.6,.52,.24,.27,-2,"frame",1.5],lampadaire:[.455,.71,.12,.2,0,"disc",1.4],lampe:[.585,.82,.22,.1,-8,"bar",1.6],plante:[.855,.71,.11,.19,0,"pot",1.8]};si=new Map});function Kt({room:t,title:e}){let{w:a,d:o}=sl(t),r=100,n=a*r,i=o*r,l=70,c=Math.min(t.window*r,i-40),$=(i-c)/2,d=Math.min((t.run||3.6)*r,n-20),v=(h,g,k,m,u="furn",b=6)=>s`<rect class=${u} x=${h} y=${g} width=${k} height=${m} rx=${b} />`,f=(h,g,k)=>s`<text class="plan-name" x=${h} y=${g} text-anchor="middle">${k}</text>`,p=t.kind;return s`<svg class="plan" viewBox=${`${-l} ${-l} ${n+2*l} ${i+2*l}`} role="img" aria-label=${`Plan de ${e||t.name}, ${me(a)} sur ${me(o)} mètres`}>
    <rect class="floor" x="0" y="0" width=${n} height=${i} />
    <rect class="wall" x="-9" y="-9" width=${n+18} height=${i+18} />
    <line class="opening" x1="-9" y1=${$} x2="-9" y2=${$+c} />
    <line class="glass" x1="-9" y1=${$} x2="-9" y2=${$+c} />
    <line class="opening" x1=${n-110} y1=${i+9} x2=${n-30} y2=${i+9} />
    <path class="swing" d=${`M${n-110} ${i+4} V${i-76} A80 80 0 0 1 ${n-30} ${i+4}`} />
    ${p==="chambre"?s`${v(n/2-90,6,180,210)}${v(n/2-78,16,70,36)}${v(n/2+8,16,70,36)}${v(n/2-145,6,45,45,"furn",22)}${v(n/2+100,6,45,45,"furn",22)}${v(n/2-62,226,124,38)}${f(n/2,130,"Lit 180")}`:p==="cuisine"?s`${v(8,6,d,62,"furn",2)}${v(d*.62,14,60,44,"detail",4)}${v(d*.22,16,48,40,"detail",20)}${v(n/2-100,i/2-30,200,90,"furn",3)}${[0,1].map(h=>s`<circle class="furn" cx=${n/2-45+h*90} cy=${i/2+88} r="18" />`)}${f(n/2,i/2+20,"Îlot")}`:p==="entree"?s`${v(n/2-70,6,140,38)}${v(n-52,i*.25,46,i*.4)}<line class="mirror" x1=${n/2-45} y1="3" x2=${n/2+45} y2="3" />${f(n/2,30,"Console")}${v(20,i*.3,60,i*.6-20,"rug")}`:s`${v(n*.18,i*.18,n*.62,i*.62,"rug")}${v(n/2-135,8,270,98,"furn",14)}${v(n/2-55,140,110,110,"furn",55)}${v(n-105,150,85,85,"furn",30)}${v(14,i*.5,46,46,"furn",23)}${f(n/2,62,p==="bureau"?"Banquette":"Canapé 3 places")}`}
    <g class="dim">
      <line x1="0" y1="-38" x2=${n} y2="-38" /><line x1="0" y1="-48" x2="0" y2="-28" /><line x1=${n} y1="-48" x2=${n} y2="-28" />
      <text x=${n/2} y="-46" text-anchor="middle">${me(a)} m</text>
      <line x1=${n+38} y1="0" x2=${n+38} y2=${i} /><line x1=${n+28} y1="0" x2=${n+48} y2="0" /><line x1=${n+28} y1=${i} x2=${n+48} y2=${i} />
      <text transform=${`translate(${n+58} ${i/2}) rotate(90)`} text-anchor="middle">${me(o)} m</text>
      <text x="-34" y=${$+c/2} transform=${`rotate(-90 -34 ${$+c/2})`} text-anchor="middle">baie ${me(t.window)} m</text>
    </g>
  </svg>`}var sl,Ha=Y(()=>{$e();Ae();sl=t=>{let e=Math.round(Math.sqrt(t.floor*(t.kind==="cuisine"?1.5:t.kind==="entree"?.62:1.3))*10)/10;return{w:e,d:Math.round(t.floor/e*10)/10}}});function li(t,e){if(e.stage==="livre")return 100;let a=t.lots.filter(o=>o.projectId===e.id);if(e.stage==="chantier"&&a.length){let o=a.filter(r=>r.end<T()).length+.5*a.filter(r=>r.start<=T()&&r.end>=T()).length;return Math.round(55+o/a.length*40)}return{demande:5,visite:14,conception:28,validation:42,chantier:55}[e.stage]??0}function di(t,e){let a=[],o=t.boards.filter(n=>n.projectId===e.id&&n.status==="envoyee");o.length&&a.push({text:`${o.length>1?`${o.length} versions attendent`:"Une version attend"} votre avis`,label:"Choisir",to:"#/client/propositions"});for(let n of t.docs.filter(i=>i.projectId===e.id&&i.status==="envoye"))a.push({text:`Devis ${n.number} à accepter`,label:"Lire",to:"#/client/documents"});for(let n of t.docs.filter(i=>i.projectId===e.id&&Se(i)>0))a.push({text:`Facture ${n.number}${n.due<T()?", échéance dépassée":`, avant le ${D(n.due)}`}`,label:"Régler",to:"#/client/documents"});return t.appointments.find(n=>n.projectId===e.id&&n.status==="a_confirmer"&&n.date>=T())&&a.push({text:"Un rendez-vous attend la confirmation du studio",label:"Voir",to:"#/client/calendrier"}),a}var Fa,Va,vn,Dt,Lo,Ua,ci,ui,pi,Ga=Y(()=>{Ee();tt();ht();Ae();Tt();Fa=t=>re[t.itemId],Va=(t,e,a)=>{let o=Ze(e,a.roomId);return a.slot==="extra"?re[a.itemId].name:`${ze(o,a.slot)} · ${o.name.toLowerCase()}`},vn=(t,e)=>t.boards.filter(a=>a.projectId===e.id&&(a.status==="envoyee"||a.status==="validee")),Dt=(t,e,a)=>{let o=t.boards.filter(r=>r.projectId===e.id&&r.roomId===a);return o.find(r=>r.status==="validee")||o.find(r=>r.status==="envoyee")},Lo=t=>Le.find(e=>e.id===(t.stage==="chantier"&&t.offer==="complet"?"nb":t.lead||"ar")),Ua=t=>Le.find(e=>e.id===t)||Le[0];ci={visite:"Nous avons pris rendez-vous ou relevé les lieux : l’avant-projet se prépare.",conception:"Nous dessinons. Vos premières planches arrivent bientôt.",validation:"Vos planches sont prêtes : à vous de regarder, de jour comme de soir.",chantier:"Le chantier est en cours. Les matières arrivent et prennent leur place.",livre:"Votre projet est livré. Nous restons là pour l’entretenir.",annule:"Ce projet est arrêté. Vos documents restent disponibles."},ui=t=>dt.findIndex(e=>e.id===t.stage);pi=t=>ot(t).ttc});function hn(t,e,a="Votre projet"){let o=t.threads.find(r=>r.projectId===e&&r.subject===a);return o||(o={id:ke(t,"th"),projectId:e,subject:a},t.threads.push(o)),o.id}function ma(t,e,a,o,r,n){t.messages.push({id:ke(t,"m"),projectId:e,threadId:r||hn(t,e),from:a,text:o,attach:n,at:new Date().toISOString(),readStudio:a==="studio",readClient:a==="client"})}function ka(t,e,a,o,r,n){return H(i=>{let l=o||hn(i,t,r||"Votre projet");return ma(i,t,e,a,l,n),l})}function Ao(t){return H(e=>{let a=ft(e.requests,t),o=e.clients.find(c=>c.email.toLowerCase()===a.email.toLowerCase());o||(o={id:ke(e,"c"),name:a.name,email:a.email,phone:a.phone,address:a.city},e.clients.push(o));let r=ke(e,"p"),n=ke(e,"r"),i=a.kind||"salon";e.projects.push({id:r,clientId:o.id,title:`${a.room} ${o.name.split(" ").pop()}`,type:a.city,stage:"visite",offer:"complet",lead:"ar",budget:a.budget,createdAt:T(),note:a.message,visit:"",notes:[],rooms:[{id:n,name:a.room,kind:i,floor:a.surface,wall:Math.round(a.surface*1.3),window:3,run:i==="cuisine"?3.6:0}]}),e.boards.push({id:ke(e,"b"),projectId:r,roomId:n,name:"A",items:It(a.look,i),qty:{},status:"brouillon",sentAt:null,decidedAt:null,note:"Nous partons de la composition que vous nous avez envoyée.",hour:a.hour,feedback:{}});let l=e.appointments.find(c=>c.requestId===t);return l&&Object.assign(l,{projectId:r,status:"confirme"}),e.docs.push({id:ke(e,"d"),kind:"devis",number:Da(e,"devis"),projectId:r,title:"Honoraires : avant-projet",date:T(),due:be(T(),30),lines:[{label:`Relevé et avant-projet, ${a.surface} m²`,amount:a.surface*e.settings.rates.avantProjet}],status:"brouillon",paidAt:null,payments:[]}),Object.assign(a,{status:"acceptee",projectId:r}),ma(e,r,"studio",`Bonjour ${o.name.split(" ")[0]}, votre rendez-vous est confirmé${l?` ${D(l.date)} à ${Ce(l.start)}`:""}. Nous partirons de la composition que vous nous avez envoyée.`),Ne(e,r,"Demande acceptée, rendez-vous confirmé"),r})}function mi(t){return H(e=>{let a=ft(e.requests,t);a.status="ecartee",e.appointments=e.appointments.filter(o=>o.requestId!==t),Ne(e,null,`Demande de ${a.name} écartée`)})}function fi(t){return H(e=>{let a=ft(e.boards,t),o=ft(e.projects,a.projectId);Object.assign(a,{status:"envoyee",sentAt:new Date().toISOString()}),["demande","visite","conception"].includes(o.stage)&&(o.stage="validation"),ma(e,o.id,"studio",`La version ${a.name} (${Ze(o,a.roomId).name}) est disponible dans votre espace.`),Ne(e,o.id,`Version ${a.name} envoyée au client`)})}function vi(t){return H(e=>{let a=ft(e.boards,t),o=ft(e.projects,a.projectId);Object.assign(a,{status:"validee",decidedAt:new Date().toISOString()}),e.boards.filter(i=>i.projectId===a.projectId&&i.roomId===a.roomId&&i.id!==a.id&&["envoyee","validee"].includes(i.status)).forEach(i=>{i.status="ecartee"}),xo(e,a),o.stage="chantier";let r=Ze(o,a.roomId),n=He(e,a,r).ttc;ma(e,o.id,"client",`Nous validons la version ${a.name} (${r.name}), ${U(n)}.`),Ne(e,o.id,`Version ${a.name} validée par le client : achats à commander`,"client")})}function hi(t){return H(e=>{let a=`BC-${String(1+Math.max(0,...e.orders.map(o=>{var r;return Number(((r=o.po)==null?void 0:r.slice(3))||0)}))).padStart(3,"0")}`;for(let o of e.orders.filter(r=>t.includes(r.id)&&r.status==="a_commander"))Object.assign(o,{status:"commandee",po:a,orderedAt:T(),eta:yo(e,o.itemId),log:[{at:T(),text:"Commande envoyée au fournisseur."}]});return a})}function $n(t,e){return H(a=>{let o=ft(a.orders,t),r={a_commander:"Commande annulée.",commandee:"Commande confirmée.",expediee:"Expédition confirmée par le fournisseur.",livree:"Livraison réceptionnée."};o.log=[...o.log||[],{at:T(),text:r[e]}],o.status=e,o.deliveredAt=e==="livree"?T():null,e==="a_commander"&&Object.assign(o,{po:null,orderedAt:null,eta:null});let n=ft(a.projects,o.projectId);n.stage==="chantier"&&a.orders.filter(i=>i.projectId===n.id).every(i=>i.status==="livree")&&Ne(a,n.id,"Tous les achats sont livrés")})}function _o(t,e){return H(a=>{let o=ft(a.projects,t);o.stage=e,Ne(a,t,`Projet passé à l’étape « ${yt(e)} »`)})}function Mo(t){let e=t.id?Na().appointments.find(r=>r.id===t.id):null,a=ca(Na(),t.date,t.start,t.duration,t.id,t.who||(e==null?void 0:e.who)||"ar");return a?{clash:a}:{undo:H(r=>{t.id?Object.assign(ft(r.appointments,t.id),t):r.appointments.push({status:"confirme",title:"",projectId:null,who:"ar",report:"",...t,id:ke(r,"a")})}).undo}}function Io(t,e){return H(a=>{let o=ft(a.docs,t);o.payments=[...o.payments||[],{date:T(),amount:Se({...o,status:"envoyee"}),method:e}],Object.assign(o,{status:"payee",paidAt:T(),method:e}),Ne(a,o.projectId,`Facture ${o.number} réglée (paiement simulé)`,"client")})}function Wa(t,e,a="client"){return H(o=>{let r=ft(o.docs,t);r.status=e?"accepte":"refuse",Ne(o,r.projectId,`Devis ${r.number} ${e?"accepté":"refusé"}`,a)})}function $i(t,e){return H(a=>{let o=ft(a.orders,t);o.issue={openedAt:T(),text:e,status:"ouvert",log:[{at:T(),text:"Litige ouvert par le studio."}]},Ne(a,o.projectId,"Litige de livraison ouvert")})}function bn(t,e,a){return H(o=>{let r=ft(o.orders,t);e&&r.issue.log.push({at:T(),text:e}),a&&(r.issue.status="resolu",r.issue.log.push({at:T(),text:"Litige clos."}),Ne(o,r.projectId,"Litige de livraison clos"))})}function bi(t,e,a,o){let r=Mo({projectId:t,type:"presentation",date:e,start:a,duration:60,place:"Studio, 6 passage Lemoine",status:"a_confirmer",title:o,who:"ar",report:""});return r.clash||H(n=>{ma(n,t,"client",`Je demande un rendez-vous le ${D(e)} à ${Ce(a)} : ${o}.`,hn(n,t,"Rendez-vous"))}),r}function Ja(t,e,a){return H(o=>{let r=ft(o.boards,t);r.feedback[e]={...r.feedback[e]||{},...a,item:r.items[e]}})}var ft,kt=Y(()=>{qe();Ee();Ae();ft=(t,e)=>t.find(a=>a.id===e)});function Eo({a:t,b:e,hour:a,room:o=0,w:r=1e3,h:n=640}){let[i,l]=L(50);return s`<div class="compare" style=${`--x:${i}%`}>
    <div class="compare-under"><${We} look=${pt(e)} hour=${a} room=${o} w=${r} h=${n} alt=${"Version "+e.name} /></div>
    <div class="compare-over"><${We} look=${pt(t)} hour=${a} room=${o} w=${r} h=${n} alt=${"Version "+t.name} /></div>
    <span class="compare-tag left">Version ${t.name}</span>
    <span class="compare-tag right">Version ${e.name}</span>
    <i class="compare-bar" aria-hidden="true"></i>
    <input class="compare-range" type="range" min="0" max="100" value=${i} aria-label=${`Comparer les versions ${t.name} et ${e.name}`} onInput=${c=>l(Number(c.target.value))} />
  </div>`}function Ka({hour:t,onHour:e}){return s`<div class="seg seg-small" role="radiogroup" aria-label="Moment de la journée">
    ${ll.map(a=>s`<button type="button" role="radio" key=${a.id} aria-checked=${Math.abs(t-a.id)<.05} onClick=${()=>e(a.id)}>${a.name}</button>`)}
  </div>`}var ll,gn=Y(()=>{$e();Lt();Ee();ll=[{id:9.2,name:"Matin"},{id:16.5,name:"Après-midi"},{id:18.6,name:"Soir"},{id:21.6,name:"Nuit"}]});function Ca(t,e,a){let o=[];for(let l of t.docs.filter(c=>c.projectId===e.id&&(!a||c.status!=="brouillon")))o.push({key:l.id,type:l.kind,name:`${l.kind==="devis"?"Devis":"Facture"} ${l.number}`,sub:l.title,date:l.date,doc:l,amount:ot(l).ttc});let r=t.docs.find(l=>l.projectId===e.id&&l.kind==="devis"&&l.status==="accepte");r&&o.push({key:"contrat-"+e.id,type:"contrat",name:"Contrat de mission",sub:e.title,date:r.date,doc:r});for(let l of t.appointments.filter(c=>c.projectId===e.id&&c.status==="fait"&&c.report&&(c.type==="visite"||c.type==="presentation"||c.type==="chantier")))o.push({key:l.id,type:"compte-rendu",name:`Compte rendu ${{visite:"du relevé",presentation:"de présentation",chantier:"de chantier"}[l.type]}`,sub:l.report.split(/[.:] /)[0].slice(0,70),date:l.date,visit:l});let n=t.appointments.find(l=>l.projectId===e.id&&l.type==="visite"&&l.status==="fait");if(n)for(let l of e.rooms)o.push({key:"plan-"+l.id,type:"plan",name:`Plan relevé : ${l.name.toLowerCase()}`,sub:`${me(l.floor)} m²`,date:n.date,room:l});let i=t.appointments.find(l=>l.projectId===e.id&&l.type==="reception"&&l.status==="fait");return i&&o.push({key:"pv-"+e.id,type:"réception",name:"Procès-verbal de réception",sub:e.title,date:i.date,visit:i}),t.boards.some(l=>l.projectId===e.id&&l.status==="validee")&&o.push({key:"entretien-"+e.id,type:"entretien",name:"Livret d’entretien",sub:"Les matières de votre projet",date:(i==null?void 0:i.date)||t.boards.find(l=>l.projectId===e.id&&l.status==="validee").decidedAt.slice(0,10)}),o.sort((l,c)=>c.date.localeCompare(l.date))}function wa({db:t,project:e,piece:a,onClose:o,children:r}){let n=t.clients.find(l=>l.id===e.clientId),i=t.settings.studio;return s`<${Pe} title=${a.name} onClose=${o} wide>
    <article class="paper">
      <header>
        <div><strong>Studio Vesperal</strong><span>Architecture intérieure</span><span>${i.address}</span><span>${i.phone} · ${i.email}</span></div>
        <div class="paper-to"><b>${n.name}</b><span>${n.address}</span></div>
      </header>
      <h3>${a.name}</h3>
      <p class="paper-date">${e.title} · ${Re(a.date)} ${a.date.slice(0,4)}</p>
      <${cl} db=${t} project=${e} piece=${a} client=${n} />
      <footer>Document de démonstration. Studio, clients et montants fictifs.</footer>
    </article>
    <div class="modal-actions no-print">${r}<button type="button" class="btn ghost" onClick=${()=>window.print()}>Imprimer</button></div>
  <//>`}function cl({db:t,project:e,piece:a,client:o}){var n;let r=a.doc;if(a.type==="devis"||a.type==="facture"){let i=ot(r);return s`<table><thead><tr><th>Désignation</th><th class="num">Montant HT</th></tr></thead>
      <tbody>${r.lines.map((l,c)=>s`<tr key=${c}><td>${l.label}</td><td class="num">${U(l.amount)}</td></tr>`)}</tbody></table>
      <dl class="totals"><div><dt>Total HT</dt><dd>${U(i.ht)}</dd></div><div><dt>TVA 20 %</dt><dd>${U(i.tva)}</dd></div><div class="grand"><dt>Total TTC</dt><dd>${U(i.ttc)}</dd></div>
      ${r.kind==="facture"?s`<div><dt>Déjà réglé</dt><dd>${U(Pt(r))}</dd></div><div><dt>Reste dû</dt><dd>${U(Se(r))}</dd></div>`:null}</dl>
      ${(n=r.payments)!=null&&n.length?s`<h4>Reçus</h4><ul>${r.payments.map((l,c)=>s`<li key=${c}>${U(l.amount)} reçus le ${Re(l.date)} par ${l.method} (paiement simulé)</li>`)}</ul>`:null}
      <p>${r.kind==="devis"?`Valable trente jours. Échéancier : ${t.settings.deposit} % à l’acceptation, 40 % à mi-chantier, le solde à la réception.`:`À régler avant le ${Re(r.due)}. Pénalités de retard au taux légal.`}</p>`}if(a.type==="contrat"){let i=e.rooms.reduce((l,c)=>l+c.floor,0);return s`<h4>1. Objet</h4><p>${o.name} confie au studio ${e.offer==="complet"?"une mission complète de conception et de suivi":"une mission de conseil"} pour ${e.rooms.map(l=>l.name.toLowerCase()).join(", ")} (${me(i)} m²).</p>
      <h4>2. Étendue</h4><ul><li>Relevé des lieux et plans cotés</li><li>Planches de matières chiffrées, deux allers-retours inclus par pièce</li>${e.offer==="complet"?s`<li>Commandes, suivi des artisans, réception et livret d’entretien</li>`:s`<li>Liste d’achats détaillée, commandes à votre charge</li>`}</ul>
      <h4>3. Honoraires</h4><p>${U(ot(r).ttc)} TTC selon le devis ${r.number}, payables en ${e.offer==="complet"?"trois":"deux"} échéances.</p>
      <h4>4. Fournitures</h4><p>Elles sont commandées après validation écrite de chaque planche. Les pièces sur mesure ne sont ni reprises ni échangées.</p>
      <div class="signs"><span>Le studio<b>Ariane Vesperal</b></span><span>Le client<b>${o.name}</b></span></div>`}if(a.type==="compte-rendu"){let i=a.visit.who==="nb"?"Nora Bensaïd":a.visit.who==="jf"?"Jules Ferrand":"Ariane Vesperal";return s`<p><b>Lieu :</b> ${a.visit.place}. <b>Présents :</b> ${i}, ${o.name}.</p><h4>Constaté et décidé</h4><p>${a.visit.report}</p>
      <h4>Suite</h4><p>Toute remarque sur ce compte rendu est à nous écrire sous huit jours.</p>`}return a.type==="plan"?s`<${Kt} room=${a.room} /><p>Surface ${me(a.room.floor)} m², ${me(a.room.wall)} m² de murs. Cotes à reprendre par chaque artisan avant fabrication.</p>`:a.type==="réception"?s`<p>La réception des travaux a été prononcée le ${Re(a.date)}.</p><h4>Observations</h4><p>${a.visit.report}</p><p>La garantie de parfait achèvement court pendant un an à compter de ce jour.</p><div class="signs"><span>Le studio<b>Ariane Vesperal</b></span><span>Le client<b>${o.name}</b></span></div>`:s`<${ul} db=${t} project=${e} />`}function To(t,e){let a=[];for(let o of t.boards.filter(r=>r.projectId===e.id&&(r.status==="validee"||r.status==="envoyee"))){let r=Ze(e,o.roomId);for(let n of Gt(t,o,r))a.some(i=>i.item.id===n.item.id)||a.push({item:n.item,slot:n.slot,room:r,where:`${r.name}, ${ze(r,n.slot).toLowerCase()}`})}for(let o of t.orders.filter(r=>r.projectId===e.id&&r.slot==="extra"))a.push({item:re[o.itemId],slot:"x",where:Ze(e,o.roomId).name});return a}function ul({db:t,project:e}){return s`<div class="livret">${To(t,e).filter(a=>aa(a.item)).map(a=>{let o=aa(a.item);return s`<section key=${a.item.id}>
    <${Me} item=${a.item} size=${52} />
    <div><h4>${a.item.name}</h4><p>${a.where} · ${o.name}</p><p>${o.daily} ${o.weekly} ${o.yearly}</p><p><b>À éviter :</b> ${o.never}</p></div>
  </section>`})}</div>`}var aa,Za=Y(()=>{$e();Ae();Ee();ht();Pa();tt();Ha();Te();st();aa=t=>Ge[(t.matter?ea("x",t.matter.slice(2)):ea(t.slot,t.look))[0]]});function yi({db:t,project:e,arg:a}){let o=e.rooms.find(p=>p.id===a)||e.rooms[0],r=Dt(t,e,o.id),n=Je(o),[i,l]=L("salon"),[c,$]=L((r==null?void 0:r.hour)||18.4),d=t.orders.filter(p=>p.projectId===e.id&&p.roomId===o.id),v=d.filter(p=>p.status==="livree").length,f=t.lots.filter(p=>p.projectId===e.id).sort((p,h)=>p.start.localeCompare(h.start));return s`
    <div class="client-bar"><h1>Mes pièces</h1></div>
    <ul class="room-strip">${e.rooms.map(p=>{let h=Dt(t,e,p.id),g=t.orders.filter(k=>k.projectId===e.id&&k.roomId===p.id);return s`<li key=${p.id}>
      <button type="button" aria-pressed=${p.id===o.id} onClick=${()=>ee("#/client/pieces/"+p.id)}>
        ${h?s`<${We} look=${pt(h)} hour=${h.hour} room=${Je(p).r} w=${420} h=${270} alt=${p.name} />`:s`<div class="illus plan-illus"><${Kt} room=${p} /></div>`}
        <b>${p.name}</b><span>${me(p.floor)} m² · ${g.length?`${g.filter(k=>k.status==="livree").length} sur ${g.length} livrés`:h?"planche à valider":"en dessin"}</span>
      </button></li>`})}</ul>
    <section class="room-detail">
      <div class="room-stage">
        ${r?s`<${We} look=${pt(r)} hour=${c} view=${i} room=${n.r} w=${1100} h=${700} alt=${`${o.name}, ${i}`} />
          <div class="stage-tools"><${Ka} hour=${c} onHour=${$} />
            <div class="seg seg-small" role="radiogroup" aria-label="Cadrage">${n.views.slice(0,3).map(([p,h])=>s`<button type="button" role="radio" key=${p} aria-checked=${i===p} onClick=${()=>l(p)}>${h}</button>`)}</div></div>`:s`<${we} title="Ambiance en préparation">La planche de cette pièce n’est pas encore envoyée. Le plan relevé est déjà là.<//>`}
      </div>
      <div class="room-plan panel pad"><h2>Plan relevé</h2><${Kt} room=${o} /><p class="fine">${me(o.floor)} m² au sol, ${me(o.wall)} m² de murs, baie de ${me(o.window)} m.</p></div>
    </section>
    <section class="room-more">
      <div>
        <h2>Ce qui compose la pièce</h2>
        ${r?s`<ul class="pick-list">${Gt(t,r,o).map(p=>{let h=d.find(g=>g.itemId===p.item.id);return s`<li key=${p.slot}>
          <${Me} item=${p.item} size=${52} />
          <div><b>${ze(o,p.slot)}</b><span>${p.item.name}</span></div>
          ${h?s`<${ye} value=${h.eta&&h.eta<T()&&h.status!=="livree"?"retard":h.status} />`:s`<${ye} value="brouillon" label="Proposé" />`}
        </li>`})}</ul>`:s`<p class="muted">Rien d’arrêté pour l’instant.</p>`}
      </div>
      <div>
        <h2>Avancement du chantier</h2>
        ${f.length?s`<ol class="lots">${f.map(p=>{let h=p.end<T()?"done":p.start<=T()?"now":"",g=t.artisans.find(k=>k.id===p.artisanId);return s`<li key=${p.id} class=${h}>
          <b>${p.label}</b><span>${g.name} · ${h==="done"?`terminé le ${D(p.end)}`:h==="now"?`en cours, jusqu’au ${D(p.end)}`:`à partir du ${D(p.start)}`}</span></li>`})}</ol>`:s`<p class="muted">Le planning des artisans s’établit après la validation des planches.</p>`}
        ${d.length?s`<p class="fine">${v} fournitures livrées sur ${d.length} pour cette pièce.</p>`:null}
      </div>
    </section>`}function xi({db:t,project:e}){var x;let a=e.rooms.filter(_=>Dt(t,e,_.id)),[o,r]=L((x=a[0])==null?void 0:x.id),[n,i]=L(null),[l,c]=L("jour"),[$,d]=L(null),[v,f]=L(!1);if(!a.length)return s`<${we} title="Votre planche se prépare">Dès la première version envoyée, vos matières seront posées ici.<//>`;let p=Ze(e,o),h=vn(t,e).filter(_=>_.roomId===p.id).sort((_,j)=>_.name.localeCompare(j.name)),g=h.find(_=>_.id===n)||Dt(t,e,p.id),k=Gt(t,g,p),m=k.find(_=>_.slot===$)||k[0],u=t.orders.find(_=>_.projectId===e.id&&_.roomId===p.id&&_.itemId===(m==null?void 0:m.item.id)),b=m&&aa(m.item),y=(_,j)=>H(C=>{let R=C.boards.find(F=>F.id===g.id);R.layout={...R.layout,[_]:j}});return s`
    <div class="client-bar">
      <h1>La planche de matières</h1>
      <${gi} project=${{rooms:a}} id=${p.id} onPick=${_=>{r(_),i(null),d(null)}} />
      ${h.length>1?s`<div class="seg seg-small" role="radiogroup" aria-label="Version">${h.map(_=>s`<button type="button" role="radio" key=${_.id} aria-checked=${_.id===g.id} onClick=${()=>i(_.id)}>Version ${_.name}</button>`)}</div>`:null}
      <${pa} mood=${l} onMood=${_=>{c(_),f(!1)}} />
      <button type="button" class="chip" aria-pressed=${v} onClick=${()=>f(!v)}>Jour et soir côte à côte</button>
    </div>
    <div class="matter-view">
      <div class=${v?"split":""}>
        ${v?["jour","soir"].map(_=>s`<${da} key=${_} room=${p} items=${g.items} layout=${g.layout} mood=${_} selected=${m==null?void 0:m.slot} onPick=${d} />`):s`<${da} room=${p} items=${g.items} layout=${g.layout} mood=${l} selected=${m==null?void 0:m.slot} onPick=${d} onMove=${y} />`}
        <p class="fine">Promenez la lumière avec la souris ou le doigt. Déplacez les échantillons pour les rapprocher.</p>
      </div>
      ${m?s`<aside class="sample panel">
        <div class="sample-big" style=${`background-image:url(${dl(m.item)})`} role="img" aria-label=${m.item.name}></div>
        <div class="sample-body">
          <p class="muted">${ze(p,m.slot)}</p>
          <h2>${m.item.name}</h2>
          <dl class="facts">
            <div><dt>Maison</dt><dd>${Rt[m.item.supplier].name}</dd></div>
            <div><dt>Quantité</dt><dd>${me(m.qty)} ${m.item.unit==="pièce"?m.qty>1?"pièces":"pièce":m.item.unit}</dd></div>
            <div><dt>Prix TTC</dt><dd>${U(Math.round(m.sale*1.2))}</dd></div>
            <div><dt>Délai</dt><dd>${(u==null?void 0:u.status)==="livree"?`Livré ${D(u.deliveredAt)}`:u!=null&&u.eta?`Attendu ${D(u.eta)}`:`${m.item.lead} jours`}</dd></div>
          </dl>
          ${b?s`<p><b>${b.name}.</b> ${b.daily} <span class="muted">À éviter : ${b.never.toLowerCase()}</span></p>`:null}
        </div>
      </aside>`:null}
    </div>`}function ki({db:t,project:e}){var ve;let a=vn(t,e),o=e.rooms.filter(S=>a.some(M=>M.roomId===S.id)),[r,n]=L((ve=a.find(S=>S.status==="envoyee")||a[0])==null?void 0:ve.roomId),i=a.filter(S=>S.roomId===r).sort((S,M)=>S.name.localeCompare(M.name)),[l,c]=L(null),$=i.find(S=>S.id===l)||i.find(S=>S.status==="validee")||i[0],[d,v]=L(($==null?void 0:$.hour)||18.6),[f,p]=L(null),[h,g]=L(null);if(!$)return s`<div class="client-bar"><h1>Vos choix</h1></div><${we} title="Pas encore de version à comparer">Le studio prépare vos planches. Vous serez prévenu dès la première.<//>`;let k=Ze(e,r),m=He(t,$,k),u=i.find(S=>S.id!==$.id),b=$.status==="validee",y=S=>{let M=$.feedback[S];return M&&M.item===$.items[S]?M:null},x=m.lines.filter(S=>{var M;return((M=y(S.slot))==null?void 0:M.verdict)==="non"}),_=m.lines.filter(S=>{var M,le;return((M=y(S.slot))==null?void 0:M.text)||((le=y(S.slot))==null?void 0:le.verdict)==="non"}),j=()=>{H(S=>{S.boards.find(M=>M.id===$.id).remarked=new Date().toISOString(),ma(S,e.id,"client",`Nos remarques sur la version ${$.name} (${k.name.toLowerCase()}) : ${_.map(M=>`${ze(k,M.slot)} (${y(M.slot).text||"à revoir"})`).join(" ; ")}.`)}),N("Remarques transmises au studio")},C=()=>N(`Version ${$.name} validée`,vi($.id).undo),R=S=>At.filter(M=>M.slot===S.slot&&M.kinds.includes(k.kind)&&M.id!==S.item.id).map(M=>$t(t,M.id)).slice(0,4),F=(S,M)=>Math.round((M.sale*ga(S.slot,k)-S.sale)*1.2),Z=S=>S===0?"même prix":`${S>0?"+":"−"} ${q(Math.abs(S))}`,he={...pt($),...h&&h.board===$.id?{[h.slot]:h.look}:{}};return s`
    <div class="client-bar">
      <h1>Vos choix</h1>
      ${o.length>1?s`<${gi} project=${{rooms:o}} id=${r} onPick=${S=>{n(S),c(null),g(null)}} />`:null}
      <${Ka} hour=${d} onHour=${v} />
    </div>
    <div class="choice">
      <div class="choice-view">
        ${h&&h.board===$.id?s`<div class="compare single"><${We} look=${he} hour=${d} room=${Je(k).r} w=${1e3} h=${660} alt="Essai de variante" /></div>
          <p class="trial">Essai : ${h.name}. <button type="button" class="chip" onClick=${()=>g(null)}>Revenir aux versions</button></p>`:i.length>1?s`<${Eo} a=${i[0]} b=${i[1]} hour=${d} room=${Je(k).r} />`:s`<div class="compare single"><${We} look=${pt($)} hour=${d} room=${Je(k).r} w=${1e3} h=${660} alt=${"Version "+$.name} /></div>`}
        <div class="version-tabs" role="tablist" aria-label="Version à relire">
          ${i.map(S=>s`<button role="tab" key=${S.id} aria-selected=${S.id===$.id} onClick=${()=>{c(S.id),g(null)}}>
            <b>Version ${S.name}</b><span>${q(He(t,S,k).ttc)} TTC</span>${S.status==="validee"?s`<${ye} value="validee" />`:null}
          </button>`)}
        </div>
        ${$.note?s`<p class="studio-note">${$.note} <span>${Ua(e.lead).name}</span></p>`:null}
        <div class="decide">
          <dl><div><dt>Total hors taxes</dt><dd>${U(m.ht)}</dd></div><div><dt>TVA 20 %</dt><dd>${U(m.tva)}</dd></div><div class="grand"><dt>Total TTC</dt><dd>${U(m.ttc)}</dd></div></dl>
          ${b?s`<p><${ye} value="validee" /> Version validée. Les achats sont entre les mains du studio.</p>`:s`<div class="row">
            <button class="btn ghost" disabled=${!_.length} onClick=${j}>Envoyer mes remarques</button>
            <button class="btn" disabled=${x.length>0} onClick=${C}>Valider la version ${$.name}</button>
          </div>`}
          ${!b&&x.length?s`<p class="fine">${Mt(x.length,"poste est marqué","postes sont marqués")} « à revoir » : envoyez vos remarques, ou retirez la marque pour valider.</p>`:null}
        </div>
      </div>
      <ul class="posts">
        ${m.lines.map(S=>{let M=y(S.slot),le=u&&u.items[S.slot]!==$.items[S.slot];return s`<li key=${S.slot} class=${(M==null?void 0:M.verdict)==="non"?"refused":""}>
            <${Me} item=${S.item} size=${60} />
            <div class="post-name"><b>${ze(k,S.slot)}</b><span>${S.item.name}${S.item.unit!=="pièce"||S.qty>1?`, ${me(S.qty)} ${S.item.unit==="pièce"?"pièces":S.item.unit}`:""}</span>${le?s`<em>Différent dans la version ${u.name}</em>`:null}</div>
            <strong>${U(Math.round(S.sale*1.2))}</strong>
            ${b?null:s`<div class="post-actions">
              <button class="chip" aria-pressed=${(M==null?void 0:M.verdict)==="oui"} onClick=${()=>Ja($.id,S.slot,{verdict:(M==null?void 0:M.verdict)==="oui"?null:"oui"})}>Me va</button>
              <button class="chip" aria-pressed=${(M==null?void 0:M.verdict)==="non"} onClick=${()=>Ja($.id,S.slot,{verdict:(M==null?void 0:M.verdict)==="non"?null:"non"})}>À revoir</button>
              <button class="chip" aria-expanded=${f===S.slot} onClick=${()=>p(f===S.slot?null:S.slot)}>Variantes</button>
              <input type="text" aria-label=${"Commentaire sur "+ze(k,S.slot)} placeholder="Un commentaire ?" value=${(M==null?void 0:M.text)||""} onChange=${A=>Ja($.id,S.slot,{text:A.target.value.trim()})} />
            </div>`}
            ${f===S.slot&&!b?s`<ul class="variants">${R(S).map(A=>s`<li key=${A.id}>
              <${Me} item=${A} size=${44} /><span>${A.name}<em>${Z(F(S,A))} TTC</em></span>
              <button class="chip" onClick=${()=>{g({board:$.id,slot:S.slot,look:A.look,name:A.name}),window.scrollTo({top:0,behavior:"smooth"})}}>Essayer</button>
              <button class="chip" onClick=${()=>{Ja($.id,S.slot,{verdict:"non",text:`Je préfère : ${A.name} (${Z(F(S,A))})`}),p(null),N("Variante notée : envoyez vos remarques au studio")}}>Je préfère</button>
            </li>`)}</ul>`:null}
          </li>`})}
      </ul>
    </div>`}var gi,dl,Ci=Y(()=>{$e();qe();kt();Ee();ht();tt();Ae();Lt();gn();Ba();st();Za();Ha();Te();Ga();gi=({project:t,id:e,onPick:a})=>t.rooms.length>1?s`<div class="seg seg-small" role="radiogroup" aria-label="Pièce">${t.rooms.map(o=>s`<button type="button" role="radio" key=${o.id} aria-checked=${o.id===e} onClick=${()=>a(o.id)}>${o.name}</button>`)}</div>`:null;dl=t=>qa(t,420)});function Ro({data:t,onPick:e,selected:a}){let[o,r]=L(null),n=Math.max(1,...t.flatMap(l=>[l.value,l.previous])),i=t.find(l=>l.month===(o||a))||t[t.length-1];return s`<div class="months">
    <p class="months-read" aria-live="polite"><b>${Qa(i.month)}</b> ${q(i.value)} <span>contre ${q(i.previous)} un an plus tôt</span></p>
    <div class="months-plot">
      ${t.map(l=>s`<button type="button" key=${l.month} aria-pressed=${a===l.month} aria-label=${`${Qa(l.month)} : ${q(l.value)}, ${q(l.previous)} un an plus tôt`}
        onMouseEnter=${()=>r(l.month)} onMouseLeave=${()=>r(null)} onFocus=${()=>r(l.month)} onClick=${()=>e==null?void 0:e(l.month)}>
        <span class="bars-pair"><i class="prev" style=${`height:${l.previous/n*100}%`}></i><i class="now" style=${`height:${l.value/n*100}%`}></i></span>
        <em>${wi[Number(l.month.slice(5))-1]}</em>
      </button>`)}
    </div>
    <p class="legend"><span class="now">Cette année</span><span class="prev">L’an passé</span></p>
  </div>`}function Nt({rows:t,onPick:e}){let a=Math.max(1,...t.map(o=>o[1]));return s`<ul class="hbars">${t.map(([o,r,n,i])=>s`<li key=${o}>
    <button type="button" disabled=${!i} onClick=${()=>i&&(e==null?void 0:e(i))}>
      <span>${o}</span><i><b style=${`width:${Math.max(0,r/a)*100}%`}></b></i><strong>${n??q(r)}</strong>
    </button>
  </li>`)}</ul>`}var wi,Qa,Xa=Y(()=>{$e();Ae();wi=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."],Qa=t=>`${wi[Number(t.slice(5))-1]} ${t.slice(2,4)}`});function ji({db:t,project:e}){let a=xt(t,e),o=t.orders.filter(f=>f.projectId===e.id),r=Math.max(a.planned,a.validated,1),n=[["Prévu",a.planned],["Validé",a.validated],["Commandé",a.engaged],["Livré",a.delivered]],i=e.rooms.map(f=>{let p=o.filter(k=>k.roomId===f.id),h=Dt(t,e,f.id),g=p.length?0:h?He(t,h,f).ttc:0;return{r:f,proposed:g,validated:ut(ae(p,k=>k.sale)),ordered:ut(ae(p.filter(k=>k.status!=="a_commander"),k=>k.sale)),delivered:ut(ae(p.filter(k=>k.status==="livree"),k=>k.sale))}}),l={};for(let f of o){let p=Ze(e,f.roomId),h=f.slot==="extra"?"Sur mesure et équipements":["sol","mur"].includes(f.slot)?"Sols et murs":["rideau","tapis","coussin"].includes(f.slot)?"Textiles":["lampadaire","lampe"].includes(f.slot)?"Lumière":p.kind==="cuisine"?"Cuisine":["tableau","plante"].includes(f.slot)?"Œuvres et végétal":"Mobilier";l[h]=(l[h]||0)+ut(f.sale)}let c=t.docs.filter(f=>f.projectId===e.id&&f.kind==="facture"&&f.status!=="brouillon").sort((f,p)=>f.date.localeCompare(p.date)),$=ae(c,Pt),d=ae(c,Se),v=o.filter(f=>f.status!=="livree").sort((f,p)=>(f.eta||"9").localeCompare(p.eta||"9"));return s`
    <div class="client-bar"><h1>Budget</h1></div>
    <section class="budget-top">
      <div class="budget-left">
        <p class="budget-big">${a.left>=0?q(a.left):q(-a.left)}<span>${a.left>=0?"restent sur votre enveloppe de fournitures":"au-delà de votre enveloppe de fournitures"}</span></p>
        <ul class="bars">${n.map(([f,p])=>s`<li key=${f}><span>${f}</span><i><b style=${`width:${p/r*100}%`}></b></i><strong>${q(p)}</strong></li>`)}</ul>
        <p class="fine">Montants TTC, hors honoraires.</p>
      </div>
      <div class="panel pad">
        <h2>Par poste</h2>
        ${o.length?s`<${Nt} rows=${Object.entries(l).sort((f,p)=>p[1]-f[1]).map(([f,p])=>[f,p])} />`:s`<p class="muted">Les postes apparaissent à la validation d’une planche.</p>`}
      </div>
    </section>
    <h2>Pièce par pièce</h2>
    <div class="table-wrap panel"><table class="table"><thead><tr><th>Pièce</th><th class="num">Proposé</th><th class="num">Validé</th><th class="num">Commandé</th><th class="num">Livré</th></tr></thead>
      <tbody>${i.map(({r:f,proposed:p,validated:h,ordered:g,delivered:k})=>s`<tr key=${f.id}><th><a href=${"#/client/pieces/"+f.id}>${f.name}</a></th><td class="num">${p?q(p):"·"}</td><td class="num">${q(h)}</td><td class="num">${q(g)}</td><td class="num">${q(k)}</td></tr>`)}</tbody></table></div>
    <section class="two">
      <div>
        <h2>Échéancier</h2>
        <ul class="pick-list">${c.map(f=>{var p;return s`<li key=${f.id}>
          <div><b>${f.title}</b><span>${f.number}, ${D(f.date)}${(p=f.payments)!=null&&p.length?` · réglée ${D(f.paidAt||f.payments.at(-1).date)}`:` · à régler avant le ${D(f.due)}`}</span></div>
          <strong>${U(pi(f))}</strong>
          ${Se(f)>0?s`<button type="button" class="btn small" onClick=${()=>ee("#/client/documents")}>Voir</button>`:s`<${ye} value="payee" />`}
        </li>`})}</ul>
        <p class="fine">Réglé ${U($)} · reste dû ${U(d)}.</p>
      </div>
      <div>
        <h2>Ce qui reste à recevoir</h2>
        ${v.length?s`<ul class="deliveries">${v.map(f=>{let p=f.eta&&f.eta<T();return s`<li key=${f.id}>
          <${Me} item=${Fa(f)} size=${48} />
          <div><b>${Va(t,e,f)}</b><span>${f.eta?p?`Attendu ${D(f.eta)}, en retard`:`Attendu ${D(f.eta)}, ${at(f.eta)}`:"Commande à passer par le studio"}</span></div>
          <${ye} value=${p?"retard":f.status} /></li>`})}</ul>`:s`<p class="muted">${o.length?"Tout est arrivé.":"Rien à livrer avant la validation d’une planche."}</p>`}
      </div>
    </section>`}function pl(t,e){let a=[];for(let o of t.appointments.filter(r=>r.projectId===e.id&&r.status!=="annule"))a.push({date:o.date,kind:o.type==="livraison"?"livraison":"rdv",title:o.title||Si[o.type],sub:`${Ce(o.start)} · ${o.place} · ${Ua(o.who).name}`,a:o});for(let o of t.orders.filter(r=>r.projectId===e.id&&r.eta&&r.status!=="livree"))a.push({date:o.eta,kind:"livraison",title:`Attendu : ${Va(t,e,o)}`,sub:Rt[Fa(o).supplier].name,o});return a.sort((o,r)=>o.date.localeCompare(r.date))}function Li({db:t,project:e}){let[a,o]=L(T().slice(0,7)),[r,n]=L(null),[i,l]=L(!1),c=pl(t,e),$=t.lots.filter(u=>u.projectId===e.id),d=a+"-01",v=qt(d),f=Array.from({length:42},(u,b)=>be(v,b)),p=u=>{let b=_t(d);b.setMonth(b.getMonth()+u),o(la(b).slice(0,7)),n(null)},h=new Intl.DateTimeFormat("fr-FR",{month:"long",year:"numeric"}).format(_t(d)),g=r?c.filter(u=>u.date===r):c.filter(u=>u.date>=T()).slice(0,8),k=c.filter(u=>{var b;return u.date<T()&&((b=u.a)==null?void 0:b.report)}).slice(-4).reverse(),m=u=>Ut(u)?[]:$.filter(b=>b.start<=u&&b.end>=u);return s`
    <div class="client-bar"><h1>Calendrier</h1><button type="button" class="btn" onClick=${()=>l(!0)}>Demander un rendez-vous</button></div>
    <div class="cal">
      <section class="panel pad" aria-label="Mois">
        <header class="cal-head"><button type="button" class="chip" aria-label="Mois précédent" onClick=${()=>p(-1)}>‹</button><h2>${h}</h2><button type="button" class="chip" aria-label="Mois suivant" onClick=${()=>p(1)}>›</button></header>
        <div class="cal-grid">
          ${["lun","mar","mer","jeu","ven","sam","dim"].map(u=>s`<b key=${u}>${u}</b>`)}
          ${f.map(u=>{let b=c.filter(x=>x.date===u),y=m(u);return s`<button type="button" key=${u} class=${(u.slice(0,7)!==a?"out ":"")+(u===T()?"today ":"")+(y.length?"chantier-day":"")} aria-pressed=${r===u}
            aria-label=${`${Re(u)}${b.length?`, ${b.length} événement(s)`:""}${y.length?", artisans sur place":""}`} onClick=${()=>n(r===u?null:u)}>
            <span>${Number(u.slice(8))}</span>${b.slice(0,2).map((x,_)=>s`<i key=${_} class=${x.kind}>${x.kind==="livraison"?"Livraison":x.a?Si[x.a.type].split(" ")[0]:""}</i>`)}
          </button>`})}
        </div>
        <p class="legend"><span class="rdv">Rendez-vous</span><span class="liv">Livraison</span><span class="artisans">Artisans sur place</span></p>
      </section>
      <section>
        <h2>${r?Re(r):"À venir"}</h2>
        ${r&&m(r).length?s`<p class="muted">Sur place : ${m(r).map(u=>`${t.artisans.find(b=>b.id===u.artisanId).name} (${u.label.toLowerCase()})`).join(", ")}.</p>`:null}
        ${g.length?s`<ul class="agenda-list">${g.map((u,b)=>{var y,x,_;return s`<li key=${b} class=${u.kind}>
          <time>${D(u.date)}</time><div><b>${u.title}</b><span>${u.sub}</span>
          ${(y=u.a)!=null&&y.prep&&u.date>=T()?s`<span class="prep">À préparer : ${u.a.type==="chantier"?"laisser l’accès libre et noter vos questions.":u.a.type==="livraison"?"quelqu’un sur place pour signer, après ouverture des colis.":"vos remarques sur la planche, et une photo de la pièce en fin de journée."}</span>`:null}
          ${(x=u.a)!=null&&x.report&&u.date<T()?s`<span class="prep">${u.a.report}</span>`:null}
          ${((_=u.a)==null?void 0:_.status)==="a_confirmer"?s`<${ye} value="a_confirmer" />`:null}</div></li>`})}</ul>`:s`<p class="muted">Rien ce jour-là.</p>`}
        ${!r&&k.length?s`<h2>Derniers comptes rendus</h2><ul class="agenda-list">${k.map(u=>s`<li key=${u.a.id}><time>${D(u.date)}</time><div><b>${u.title}</b><span>${u.a.report}</span></div></li>`)}</ul>`:null}
      </section>
    </div>
    ${i?s`<${ml} db=${t} project=${e} onClose=${()=>l(!1)} />`:null}`}function ml({db:t,project:e,onClose:a}){var f,p;let o=go(t,8),[r,n]=L((f=o[0])==null?void 0:f.date),[i,l]=L((p=o[0])==null?void 0:p.times[0]),[c,$]=L("Faire un point sur le projet"),d=o.find(h=>h.date===r);return s`<${Pe} title="Demander un rendez-vous" onClose=${a}>
    <form class="form-grid" onSubmit=${h=>{h.preventDefault();let g=bi(e.id,r,Number(i),c);if(g.clash)return N("Ce créneau vient d’être pris : choisissez-en un autre.");N("Demande envoyée au studio",g.undo),a()}}>
      <${G} label="Sujet" wide><${de} value=${c} onChange=${h=>$(h.target.value)}>${["Faire un point sur le projet","Voir des matières à l’atelier","Visite de chantier ensemble","Question sur une facture"].map(h=>s`<option key=${h} value=${h}>${h}</option>`)}<//><//>
      <${G} label="Jour"><${de} value=${r} onChange=${h=>{n(h.target.value),l(o.find(g=>g.date===h.target.value).times[0])}}>${o.map(h=>s`<option key=${h.date} value=${h.date}>${Re(h.date)}</option>`)}<//><//>
      <${G} label="Heure"><${de} value=${i} onChange=${h=>l(Number(h.target.value))}>${((d==null?void 0:d.times)||[]).map(h=>s`<option key=${h} value=${h}>${Ce(h)}</option>`)}<//><//>
      <div class="modal-actions wide"><button type="button" class="btn ghost" onClick=${a}>Annuler</button><button class="btn" type="submit">Envoyer la demande</button></div>
    </form>
  <//>`}function Ai({db:t,project:e}){let[a,o]=L("all"),r=t.journal.filter(n=>n.projectId===e.id&&(a==="all"||n.roomId===a)).sort((n,i)=>i.date.localeCompare(n.date));return s`
    <div class="client-bar"><h1>Carnet de chantier</h1>
      ${e.rooms.length>1?s`<div class="seg seg-small" role="radiogroup" aria-label="Pièce">${[{id:"all",name:"Tout"},...e.rooms].map(n=>s`<button type="button" role="radio" key=${n.id} aria-checked=${a===n.id} onClick=${()=>o(n.id)}>${n.name}</button>`)}</div>`:null}
    </div>
    ${r.length?s`<ol class="carnet">${r.map(n=>{let i=e.rooms.find(l=>l.id===n.roomId)||e.rooms[0];return s`<li key=${n.id}>
      <time>${D(n.date)}<span>${i.name}</span></time>
      <${Po} illus=${n.illus} room=${i} w=${640} h=${400} />
      <div><h2>${n.title}</h2><p>${n.text}</p><p class="by">${Ua(n.by).name}</p></div>
    </li>`})}</ol>`:s`<${we} title="Le carnet est encore vierge">La première page s’écrit le jour du relevé.<//>`}`}var Si,_i=Y(()=>{$e();Ee();ht();tt();kt();Ae();st();Xa();Te();Ga();yn();Si={visite:"Visite",presentation:"Présentation au studio",chantier:"Visite de chantier",livraison:"Livraison",reception:"Réception",decouverte:"Rendez-vous découverte",autre:"Rendez-vous"}});function Mi({db:t,project:e}){let[a,o]=L("all"),[r,n]=L(null),[i,l]=L(null),[c,$]=L("carte"),d=Ca(t,e,!0),v=d.filter(h=>vl(h,a)),f=d.find(h=>h.key===r),p=h=>{let g=h.doc;return h.type==="devis"&&g.status==="envoye"?s`<button class="btn small" onClick=${()=>N(`Devis ${g.number} accepté`,Wa(g.id,!0).undo)}>Accepter</button>
      <button class="btn small ghost" onClick=${()=>N(`Devis ${g.number} refusé`,Wa(g.id,!1).undo)}>Refuser</button>`:h.type==="facture"&&Se(g)>0?s`<button class="btn small" onClick=${()=>{n(null),l(g)}}>Régler</button>`:null};return s`
    <div class="client-bar"><h1>Documents</h1>
      <div class="seg seg-small scroll" role="radiogroup" aria-label="Famille">${fl.map(([h,g])=>s`<button type="button" role="radio" key=${h} aria-checked=${a===h} onClick=${()=>o(h)}>${g}</button>`)}</div>
    </div>
    ${v.length?s`<ul class="docs">
      ${v.map(h=>s`<li key=${h.key}>
        <button type="button" class="doc-open" onClick=${()=>n(h.key)}><span class=${"doc-leaf "+h.type} aria-hidden="true"></span><span><b>${h.name}</b><span>${h.sub} · ${D(h.date)}</span></span></button>
        <strong>${h.amount?U(h.amount):""}</strong>
        ${h.type==="devis"||h.type==="facture"?s`<${ye} value=${Qe(h.doc)?"retard":h.doc.status} />`:s`<span></span>`}
        <div class="doc-actions">${p(h)}</div>
      </li>`)}
    </ul>`:s`<${we} title="Rien dans cette famille">Les pièces arrivent au fil du projet.<//>`}
    ${f?s`<${wa} db=${t} project=${e} piece=${f} onClose=${()=>n(null)}>${p(f)}<//>`:null}
    ${i?s`<${Pe} title=${"Régler "+i.number} onClose=${()=>l(null)}>
      <p class="simulated">Paiement simulé : aucun argent n’est débité et aucune coordonnée bancaire n’est demandée.</p>
      <p class="big">${U(Se(i))}</p>
      <div class="seg" role="radiogroup" aria-label="Moyen de paiement">
        ${[["carte","Carte"],["virement","Virement"]].map(([h,g])=>s`<button role="radio" key=${h} aria-checked=${c===h} onClick=${()=>$(h)}>${g}</button>`)}
      </div>
      <div class="modal-actions"><button class="btn ghost" onClick=${()=>l(null)}>Plus tard</button>
        <button class="btn" onClick=${()=>{let h=Io(i.id,c);l(null),N("Paiement simulé enregistré, reçu ajouté à la facture",h.undo)}}>Simuler le paiement</button></div>
    <//>`:null}`}function Ii({db:t,project:e}){let a=t.threads.filter(u=>u.projectId===e.id).map(u=>({...u,list:t.messages.filter(b=>b.threadId===u.id).sort((b,y)=>b.at.localeCompare(y.at))})).sort((u,b)=>{var y,x;return(((y=b.list.at(-1))==null?void 0:y.at)||"").localeCompare(((x=u.list.at(-1))==null?void 0:x.at)||"")}),[o,r]=L(null),[n,i]=L(!1),[l,c]=L(""),[$,d]=L(""),[v,f]=L(""),p=_e(null),h=n?null:a.find(u=>u.id===o)||a[0],g=To(t,e);fe(()=>{var u;h!=null&&h.list.some(b=>!b.readClient)&&H(b=>b.messages.filter(y=>y.threadId===h.id).forEach(y=>{y.readClient=!0})),(u=p.current)==null||u.scrollIntoView({block:"nearest"})},[h==null?void 0:h.id,h==null?void 0:h.list.length]);let k=u=>{if(u.preventDefault(),!$.trim()||n&&!l.trim())return;let b=ka(e.id,"client",$.trim(),h==null?void 0:h.id,l.trim(),v||null);d(""),f(""),c(""),i(!1),r(b.result)},m=Lo(e);return s`
    <div class="client-bar"><h1>Messages</h1><button type="button" class="btn ghost" onClick=${()=>i(!0)}><${ne} name="plus" /> Nouveau sujet</button></div>
    <div class="mail">
      <ul class="mail-list">${a.map(u=>{let b=u.list.at(-1),y=u.list.some(x=>!x.readClient);return s`<li key=${u.id}><button type="button" aria-current=${(h==null?void 0:h.id)===u.id?"true":null} class=${y?"unread":""} onClick=${()=>{r(u.id),i(!1)}}>
        <b>${u.subject}</b><span>${b?b.text:"Sans message"}</span><time>${b?at(b.at.slice(0,10)):""}</time></button></li>`})}</ul>
      <section class="mail-thread panel">
        <header>${n?s`<${G} label="Sujet"><input type="text" value=${l} placeholder="Par exemple : la couleur du couloir" onInput=${u=>c(u.target.value)} /><//>`:s`<h2>${(h==null?void 0:h.subject)||"Votre projet"}</h2><p class="muted">Avec ${m.name}. Réponse sous un jour ouvré.</p>`}</header>
        <ol class="thread">
          ${((h==null?void 0:h.list)||[]).map(u=>{let b=u.attach&&g.find(y=>y.item.id===u.attach);return s`<li key=${u.id} class=${u.from==="client"?"mine":""}><p>${u.text}${b?s`<span class="attach"><${Me} item=${b.item} size=${40} />${b.item.name}</span>`:null}</p><time>${u.from==="client"?"Vous":"Le studio"}, ${new Date(u.at).toLocaleString("fr-FR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}${u.from==="client"?u.readStudio?" · lu":" · envoyé":""}</time></li>`})}
          <li ref=${p} class="end" aria-hidden="true"></li>
        </ol>
        <form class="compose" onSubmit=${k}>
          <input type="text" aria-label="Votre message" placeholder="Écrire au studio" value=${$} onInput=${u=>d(u.target.value)} />
          ${g.length?s`<${de} aria-label="Joindre une matière" value=${v} onChange=${u=>f(u.target.value)}><option value="">Joindre une matière</option>${g.map(u=>s`<option key=${u.item.id} value=${u.item.id}>${u.item.name}</option>`)}<//>`:null}
          <button class="btn" type="submit" disabled=${!$.trim()||n&&!l.trim()}><${ne} name="send" /> Envoyer</button>
        </form>
      </section>
    </div>`}function Ei({db:t,project:e}){let a=To(t,e).filter(c=>aa(c.item)),[o,r]=L(0),n=a[Math.min(o,a.length-1)],[i,l]=hl();return s`
    <div class="client-bar"><h1>Entretien</h1></div>
    <section class="season"><h2>${i}</h2><p>${l}</p></section>
    ${n?s`<div class="care">
      <ul class="care-list">${a.map((c,$)=>s`<li key=${c.item.id}><button type="button" aria-pressed=${c===n} onClick=${()=>r($)}><${Me} item=${c.item} size=${48} /><span><b>${c.item.name}</b><span>${c.where}</span></span></button></li>`)}</ul>
      <article class="care-sheet panel">
        <${Me} item=${n.item} size=${150} />
        <div><h2>${aa(n.item).name}</h2><p class="muted">${n.item.name}</p></div>
        <dl>${[["Au quotidien","daily"],["Chaque semaine","weekly"],["Chaque année","yearly"],["En cas de tache","stain"],["À ne jamais faire","never"]].map(([c,$])=>s`<div key=${$} class=${$}><dt>${c}</dt><dd>${aa(n.item)[$]}</dd></div>`)}</dl>
      </article>
    </div>`:s`<${we} title="Vos fiches arrivent">Elles se composent d’elles-mêmes à partir des matières que vous validez.<//>`}
    <h2>Questions fréquentes</h2>
    <div class="faq">${Pr.map(([c,$])=>s`<details key=${c}><summary>${c}</summary><p>${$}</p></details>`)}</div>`}function Ti({db:t,project:e,client:a}){var n,i,l,c;let o=Ke({email:a.email,phone:a.phone,address:a.address,contact:((n=a.prefs)==null?void 0:n.contact)||"message",moment:((i=a.prefs)==null?void 0:i.moment)||"soir",photos:((l=a.prefs)==null?void 0:l.photos)??!0,note:((c=a.prefs)==null?void 0:c.note)||""},{email:ya,phone:xa});return s`
    <div class="client-bar"><h1>Profil et préférences</h1></div>
    <div class="profile">
      <form class="panel pad form-grid" onSubmit=${$=>{if($.preventDefault(),!o.check())return;let d=o.v,v=H(f=>Object.assign(f.clients.find(p=>p.id===a.id),{email:d.email.trim(),phone:d.phone.trim(),address:d.address.trim(),prefs:{contact:d.contact,moment:d.moment,photos:d.photos,note:d.note.trim()}}));N("Profil enregistré, le studio le voit sur votre fiche",v.undo)}}>
        <h2 class="wide">${a.name}</h2>
        <${G} label="Adresse électronique" error=${o.errors.email}><input type="email" ...${o.bind("email")} /><//>
        <${G} label="Téléphone" error=${o.errors.phone}><input type="tel" ...${o.bind("phone")} /><//>
        <${G} label="Adresse" wide><input type="text" ...${o.bind("address")} /><//>
        <${G} label="Me contacter par"><${de} ...${o.bind("contact")}><option value="message">Message dans cet espace</option><option value="email">Courriel</option><option value="appel">Appel</option><//><//>
        <${G} label="De préférence"><${de} ...${o.bind("moment")}><option value="matin">Le matin</option><option value="midi">À l’heure du déjeuner</option><option value="soir">En fin de journée</option><//><//>
        <${G} label="À savoir pour les livraisons et l’accès" wide><textarea rows="3" placeholder="Code, étage, gardien, horaires" ...${o.bind("note")}></textarea><//>
        <label class="check wide"><input type="checkbox" checked=${o.v.photos} onChange=${$=>o.setV(d=>({...d,photos:$.target.checked}))} /> Recevoir les photos du chantier au fil de l’eau</label>
        <div class="row end wide"><button class="btn" type="submit">Enregistrer</button></div>
      </form>
      <aside class="panel pad">
        <h2>Votre dossier</h2>
        <dl class="facts"><div><dt>Ouvert le</dt><dd>${Re(e.createdAt)} ${e.createdAt.slice(0,4)}</dd></div><div><dt>Mission</dt><dd>${e.offer==="complet"?"Projet complet":"Conseil"}</dd></div><div><dt>Surface</dt><dd>${e.rooms.reduce(($,d)=>$+d.floor,0)} m²</dd></div></dl>
        <h2>Vos demandes de départ</h2>
        <blockquote>${e.note}</blockquote>
      </aside>
    </div>`}var fl,vl,hl,Ri=Y(()=>{$e();qe();kt();Ee();Ae();Tt();Za();st();Te();Ga();fl=[["all","Tout"],["facture","Factures"],["devis","Devis et contrat"],["compte-rendu","Comptes rendus"],["plan","Plans"],["entretien","Réception et entretien"]],vl=(t,e)=>e==="all"||t.type===e||e==="devis"&&t.type==="contrat"||e==="entretien"&&t.type==="réception";hl=()=>{let t=new Date().getMonth();return t<=1||t===11?["Le chauffage assèche","Entre novembre et mars, l’air intérieur descend sous 35 % d’humidité. Le parquet se rétracte et de fins jours apparaissent : c’est normal. Un bol d’eau près des radiateurs ou un humidificateur gardent le bois et les enduits confortables."]:t<=4?["Le printemps, c’est l’huile","Fenêtres ouvertes, c’est le bon moment pour passer l’huile d’entretien sur le parquet et le plan en bois, et pour retourner les tapis."]:t<=8?["Protéger du soleil","Le lin et le cuir pâlissent au soleil direct. Fermez les voilages aux heures chaudes et tournez les coussins."]:["Avant l’hiver","Aspirez les textiles à fond, brossez les velours et vérifiez les joints des zelliges."]}});var zi={};In(zi,{Client:()=>bl,Illus:()=>Po});function bl({path:t}){var m;let e=ge(),[a,o]=L(!1),[r="",n]=t;fe(()=>{o(!1),window.scrollTo(0,0)},[r]);let i=["c2","c1","c4"],l=[...e.requests.filter(u=>u.status==="nouvelle").map(u=>({id:u.id,name:u.name})),...i.map(u=>e.clients.find(b=>b.id===u)).filter(Boolean),...e.clients.filter(u=>!i.includes(u.id)).sort((u,b)=>u.name.localeCompare(b.name))],c=e.viewer||"c2",$=e.requests.find(u=>u.id===c&&u.status==="acceptee");$&&(c=((m=e.projects.find(u=>u.id===$.projectId))==null?void 0:m.clientId)||"c2"),l.some(u=>u.id===c)||(c="c2");let d=e.requests.find(u=>u.id===c),v=e.clients.find(u=>u.id===c),f=v?e.projects.filter(u=>u.clientId===v.id):[],p=f.find(u=>u.id===e.viewerProject)||f.find(u=>!["livre","annule"].includes(u.stage))||f[0],h=p?{propositions:e.boards.filter(u=>u.projectId===p.id&&u.status==="envoyee").length,documents:e.docs.filter(u=>u.projectId===p.id&&(u.status==="envoyee"||u.status==="envoye")).length,messages:e.messages.filter(u=>u.projectId===p.id&&!u.readClient).length}:{},g=$l[r]||qi,k=([u,b,y])=>s`<a key=${u} href=${"#/client"+(u?"/"+u:"")} aria-current=${r===u?"page":null}><${ne} name=${y} /><span>${b}</span>${h[u]?s`<i>${h[u]}</i>`:null}</a>`;return s`<div class="client">
    <aside class="c-side">
      <a class="wordmark" href="#/">Studio Vesperal</a>
      <label class="viewer"><span>Vous consultez en tant que</span>
        <${de} value=${c} onChange=${u=>H(b=>{b.viewer=u.target.value,b.viewerProject=null})}>
          ${l.map(u=>s`<option value=${u.id} key=${u.id}>${u.name}</option>`)}
        <//>
      </label>
      ${f.length>1?s`<label class="viewer"><span>Projet</span><${de} value=${p.id} onChange=${u=>H(b=>{b.viewerProject=u.target.value})}>${f.map(u=>s`<option value=${u.id} key=${u.id}>${u.title}</option>`)}<//></label>`:null}
      ${p?s`<nav aria-label="Sections de votre espace">${xn.map(k)}</nav>`:null}
      <p class="c-side-foot">Démonstration : studio et personnes fictifs. <button type="button" onClick=${ua}>Réinitialiser</button></p>
    </aside>
    <main class=${"client-main view-"+(r||"home")} key=${((p==null?void 0:p.id)||c)+r}>
      ${d?s`<${gl} q=${d} />`:p?s`<${g} db=${e} project=${p} client=${v} arg=${n} />`:s`<${we} title="Aucun projet pour l’instant">Prenez rendez-vous depuis le site pour ouvrir votre dossier.<//>`}
    </main>
    ${p?s`<nav class="c-bottom" aria-label="Sections principales">
      ${xn.filter(([u])=>Pi.includes(u)).map(k)}
      <button type="button" aria-expanded=${a} onClick=${()=>o(!a)}><${ne} name="more" /><span>Plus</span></button>
    </nav>`:null}
    ${a?s`<nav class="c-more" aria-label="Autres sections">${xn.filter(([u])=>!Pi.includes(u)).map(k)}<button type="button" onClick=${ua}>Réinitialiser la démonstration</button></nav>`:null}
  </div>`}function gl({q:t}){return s`<section class="c-pending">
    <figure><${We} look=${t.look} hour=${t.hour} room=${Je({kind:t.kind}).r} w=${1100} h=${620} alt="Votre composition" /></figure>
    <div>
      <h1>Votre demande est arrivée.</h1>
      <p class="big">${Re(t.date)} à ${Ce(t.start)}</p>
      <p>Créneau réservé, en attente de confirmation par le studio. Vos versions apparaîtront ici dès qu’elles seront prêtes.</p>
      <dl class="facts">
        <div><dt>Pièce</dt><dd>${t.room}, ${t.surface} m²</dd></div>
        <div><dt>Budget fournitures</dt><dd>${q(t.budget)}</dd></div>
        <div><dt>Lumière choisie</dt><dd>${Bt(t.hour)}</dd></div>
      </dl>
    </div>
  </section>`}function Po({illus:t,room:e,w:a=420,h:o=260}){if(t==="plan"||!t)return s`<div class="illus plan-illus"><${Kt} room=${e} /></div>`;let[r,n]=t.split(":");return s`<div class="illus" style=${`background-image:url(${sa(r,n,Math.max(a,o))})`} role="img" aria-label="Gros plan de la matière"></div>`}function qi({db:t,project:e,client:a}){let o=ui(e),r=e.rooms.find(p=>Dt(t,e,p.id))||e.rooms[0],n=Dt(t,e,r.id),i=di(t,e),l=t.appointments.filter(p=>p.projectId===e.id&&p.date>=T()&&p.status!=="annule").sort((p,h)=>p.date.localeCompare(h.date)||p.start-h.start)[0],c=t.orders.filter(p=>p.projectId===e.id&&p.status!=="livree"&&p.eta).sort((p,h)=>p.eta.localeCompare(h.eta))[0],$=t.journal.filter(p=>p.projectId===e.id).sort((p,h)=>h.date.localeCompare(p.date))[0],d=t.messages.filter(p=>p.projectId===e.id&&p.from==="studio").sort((p,h)=>h.at.localeCompare(p.at))[0],v=Lo(e),f=li(t,e);return s`
    <section class="c-hero">
      <figure>${n?s`<${We} look=${pt(n)} hour=${n.hour} room=${Je(r).r} w=${1100} h=${660} alt=${`${r.name}, version ${n.name}`} />`:s`<img src="img/salon-portrait.jpg" alt="" />`}
        <figcaption><h1>${e.title}</h1><p>${n?`${r.name}, telle que nous la composons`:a.address}</p></figcaption>
      </figure>
      <div class="c-state">
        <p class="c-hello">Bonjour ${a.name.replace(/^(Cabinet|Famille|Maison)\s+/,"").split(" ")[0]}.</p>
        <p class="c-sentence">${ci[e.stage]}</p>
        <div class="c-progress" role="img" aria-label=${`Avancement ${f} %`}><b style=${`width:${f}%`}></b></div>
        <ol class="c-stages">${dt.map((p,h)=>s`<li key=${p.id} class=${h<o?"done":h===o?"now":""} aria-current=${h===o?"step":null}>${p.name}</li>`)}</ol>
        <h2>On attend de vous</h2>
        ${i.length?s`<ul class="c-todo">${i.slice(0,3).map(p=>s`<li key=${p.text}><span>${p.text}</span><button class="btn small" onClick=${()=>ee(p.to)}>${p.label}</button></li>`)}</ul>`:s`<p class="muted">Rien pour l’instant : nous avançons.</p>`}
      </div>
    </section>
    <section class="c-grid">
      <article class="c-next">
        <h2>La suite</h2>
        ${l?s`<button type="button" class="c-line" onClick=${()=>ee("#/client/calendrier")}><b>${Re(l.date)}, ${Ce(l.start)}</b><span>${l.title||{visite:"Visite",presentation:"Présentation au studio",chantier:"Visite de chantier",livraison:"Livraison",reception:"Réception",decouverte:"Rendez-vous découverte",autre:"Rendez-vous"}[l.type]} · ${l.place}</span></button>`:s`<p class="muted">Aucun rendez-vous prévu.</p>`}
        ${c?s`<button type="button" class="c-line" onClick=${()=>ee("#/client/calendrier")}><${Me} item=${Fa(c)} size=${44} /><span><b>${c.eta<T()?"En retard":`Livraison ${at(c.eta)}`}</b><span>${Va(t,e,c)}</span></span></button>`:null}
        ${d?s`<button type="button" class="c-line" onClick=${()=>ee("#/client/messages")}><span><b>Le studio, ${D(d.at.slice(0,10))}</b><span class="clamp">${d.text}</span></span></button>`:null}
      </article>
      <article class="c-news">
        <h2>Dernière nouvelle du carnet</h2>
        ${$?s`<button type="button" onClick=${()=>ee("#/client/carnet")}>
          <${Po} illus=${$.illus} room=${e.rooms.find(p=>p.id===$.roomId)||e.rooms[0]} />
          <b>${$.title}</b><span>${Re($.date)}. ${$.text}</span></button>`:s`<p class="muted">Le carnet s’ouvre avec le relevé.</p>`}
      </article>
      <article class="c-who">
        <h2>Votre interlocuteur</h2>
        <div class="avatar" style=${`background:${v.color}`}>${v.name.split(" ").map(p=>p[0]).join("")}</div>
        <b>${v.name}</b><span>${v.role}</span>
        <a href=${"tel:"+v.phone.replace(/\s/g,"")}>${v.phone}</a>
        <button class="btn small ghost" onClick=${()=>ee("#/client/messages")}>Écrire</button>
      </article>
    </section>
    ${n?s`<section class="c-board-strip">
      <header><h2>Vos matières</h2><button class="btn small ghost" onClick=${()=>ee("#/client/matieres")}>Ouvrir la planche</button></header>
      <${da} room=${r} items=${n.items} layout=${n.layout} mood=${new Date().getHours()>=17||new Date().getHours()<8?"soir":"jour"} onPick=${()=>ee("#/client/matieres")} label="Vos matières, posées à plat" />
    </section>`:null}`}var xn,Pi,$l,yn=Y(()=>{$e();qe();So();Ee();ht();Ae();na();Lt();Ba();st();Ha();Te();Ga();Ci();_i();Ri();xn=[["","Accueil","home"],["pieces","Mes pièces","folder"],["matieres","Planche","board"],["propositions","Choix","check"],["budget","Budget","money"],["calendrier","Calendrier","calendar"],["carnet","Carnet","eye"],["documents","Documents","copy"],["messages","Messages","chat"],["entretien","Entretien","tag"],["profil","Profil","more"]],Pi=["","matieres","propositions","messages"],$l={"":qi,pieces:yi,matieres:xi,propositions:ki,budget:ji,calendrier:Li,carnet:Ai,documents:Mi,messages:Ii,entretien:Ei,profil:Ti}});function Ot(t,e,a){let o=i=>`"${String(i??"").replace(/"/g,'""')}"`,r=new Blob(["\uFEFF"+[e,...a].map(i=>i.map(o).join(";")).join(`
`)],{type:"text/csv;charset=utf-8"}),n=document.createElement("a");n.href=URL.createObjectURL(r),n.download=`vesperal-${t}-${T()}.csv`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}var Xe,nt,Sa,qo,Fe,Oe,ja,Ct=Y(()=>{$e();Tt();Ae();Xe=(t,e)=>t.clients.find(a=>a.id===(e==null?void 0:e.clientId)),nt=(t,e)=>t.projects.find(a=>a.id===e),Sa=t=>Le.find(e=>e.id===t)||Le[0],qo={decouverte:"Découverte",visite:"Visite",presentation:"Présentation",chantier:"Chantier",livraison:"Livraison",reception:"Réception",autre:"Atelier et studio"},Fe=({id:t,name:e})=>{let a=Sa(t);return s`<span class="who" style=${`--c:${a.color}`} title=${a.name}><i>${bo(a.name)}</i>${e?s`<span>${a.name.split(" ")[0]}</span>`:null}</span>`};Oe=t=>(t/100).toFixed(2).replace(".",","),ja=({tabs:t,tab:e,onTab:a,label:o})=>s`<div class="tabs" role="tablist" aria-label=${o}>
  ${t.map(([r,n,i])=>s`<button type="button" role="tab" key=${r} aria-selected=${e===r} onClick=${()=>a(r)}>${n}${i?s`<i>${i}</i>`:null}</button>`)}
</div>`});function yl(t){let e=[],a=T();for(let o of t.requests.filter(r=>r.status==="nouvelle"))e.push({key:o.id,urgency:0,kind:"Demande",title:`${o.name} : ${o.room.toLowerCase()} de ${o.surface} m²`,sub:`Rendez-vous demandé ${D(o.date)} à ${Ce(o.start)}, budget ${q(o.budget)}`,to:"#/gestion/demandes/"+o.id,action:"Confirmer",run:()=>{let r=Ao(o.id);N("Demande acceptée, projet ouvert",r.undo),ee("#/gestion/projets/"+r.result)}});for(let o of t.projects){let r=Xe(t,o),n=t.messages.filter(c=>c.projectId===o.id&&!c.readStudio);n.length&&e.push({key:"m"+o.id,urgency:1,kind:"Message",title:`${r.name} : ${n.at(-1).text}`,sub:o.title,to:`#/gestion/projets/${o.id}/echanges`,action:"Répondre"});let i=t.boards.find(c=>c.projectId===o.id&&c.status==="envoyee"&&c.remarked);i&&e.push({key:"r"+i.id,urgency:.5,kind:"Retour",title:`${r.name} a annoté la version ${i.name}`,sub:o.title,to:"#/gestion/planche/"+i.id,action:"Voir les remarques"});let l=t.orders.filter(c=>c.projectId===o.id&&c.status==="a_commander");l.length&&e.push({key:"o"+o.id,urgency:2,kind:"Achats",title:`${Mt(l.length,"ligne")} à commander, ${o.title}`,sub:`Achat ${q(ae(l,c=>c.buy))} HT`,to:"#/gestion/achats",action:"Commander"})}for(let o of t.orders.filter(bt))e.push({key:"l"+o.id,urgency:0,kind:"Retard",title:`${re[o.itemId].name}, attendu depuis ${ct(o.eta,a)} jours`,sub:`${Rt[re[o.itemId].supplier].name} · ${nt(t,o.projectId).title}`,to:"#/gestion/achats/"+o.id,action:"Suivre"});for(let o of t.orders.filter(r=>{var n;return((n=r.issue)==null?void 0:n.status)==="ouvert"}))e.push({key:"i"+o.id,urgency:0,kind:"Litige",title:o.issue.text,sub:`${Rt[re[o.itemId].supplier].name} · ${nt(t,o.projectId).title}`,to:"#/gestion/achats/"+o.id,action:"Ouvrir"});for(let o of t.docs.filter(Qe))e.push({key:o.id,urgency:1,kind:"Impayé",title:`Facture ${o.number}, ${U(Se(o))}`,sub:`${Xe(t,nt(t,o.projectId)).name}, échéance du ${D(o.due)}`,to:"#/gestion/honoraires/"+o.id,action:"Relancer"});for(let o of t.artisans.filter(r=>r.insurance<be(a,30)))e.push({key:o.id,urgency:2,kind:"Assurance",title:`${o.name} : décennale ${o.insurance<a?"expirée":"bientôt échue"}`,sub:`${o.trade}, échéance ${D(o.insurance)}`,to:"#/gestion/artisans/"+o.id,action:"Voir"});return e.sort((o,r)=>o.urgency-r.urgency)}function kn(){let t=ge(),e=yl(t),[a,o]=L(!1),r=T(),n=480,i=660,l=t.appointments.filter(u=>u.date===r&&u.status!=="annule"),c=t.appointments.filter(u=>u.date>r&&u.status!=="annule"&&u.type!=="autre").sort((u,b)=>u.date.localeCompare(b.date)||u.start-b.start).slice(0,6),$=r.slice(0,4),d=ko(t),v=ae(t.docs.flatMap(u=>u.payments||[]).filter(u=>u.date.startsWith($)),u=>u.amount),f=t.docs.filter(u=>u.kind==="facture"),p=t.tasks.filter(u=>!u.done&&u.due<=be(r,2)).sort((u,b)=>u.due.localeCompare(b.due)),h=t.projects.filter(Jt),g=u=>u.title||qo[u.type],k=u=>{var b;return((b=Xe(t,nt(t,u.projectId)))==null?void 0:b.name)||u.place},m=u=>H(b=>{let y=b.tasks.find(x=>x.id===u.id);y.done=!y.done});return s`
    <div class="view-head"><div><h1>${Re(r).replace(/^./,u=>u.toUpperCase())}</h1><p>${e.length?`${Mt(e.length,"chose")} à traiter, ${Mt(l.length,"rendez-vous","rendez-vous")} aujourd’hui`:"Tout est à jour."}</p></div>
      <button class="btn ghost" onClick=${()=>ee("#/gestion/agenda")}>Ouvrir l’agenda</button></div>

    <section class="panel day-board" aria-label="La journée de l’équipe">
      <div class="day-hours" aria-hidden="true">${Array.from({length:11},(u,b)=>s`<span key=${b} style=${`left:${b*60/i*100}%`}>${8+b} h</span>`)}</div>
      ${Le.map(u=>s`<div class="day-row" key=${u.id}>
        <${Fe} id=${u.id} name />
        <div class="day-track">${l.filter(b=>b.who===u.id).sort((b,y)=>b.start-y.start).map(b=>s`<a key=${b.id} href=${b.projectId?"#/gestion/projets/"+b.projectId:"#/gestion/agenda"} style=${`left:${(b.start-n)/i*100}%;width:${b.duration/i*100}%;--c:${u.color}`} title=${`${Ce(b.start)} ${g(b)}, ${k(b)}`}>
          <b>${Ce(b.start)} ${g(b)}</b><span>${k(b)}</span></a>`)}
          ${l.some(b=>b.who===u.id)?null:s`<em>${u.days.includes(new Date().getDay())?"Au studio":"Absent"}</em>`}</div>
      </div>`)}
    </section>

    <div class="today">
      <section class="panel todo-panel" aria-label="À traiter">
        <h2>À traiter</h2>
        ${e.length?s`<ul class="tasks">
          ${(a?e:e.slice(0,10)).map(u=>s`<li key=${u.key}>
            <span class=${"task-kind k-"+Math.floor(u.urgency)}>${u.kind}</span>
            <a href=${u.to} class="task-text"><b>${u.title}</b><span>${u.sub}</span></a>
            <button class=${"btn small"+(u.urgency<1?"":" ghost")} onClick=${()=>u.run?u.run():ee(u.to)}>${u.action}</button>
          </li>`)}
        </ul>${e.length>10?s`<p class="pad"><button type="button" class="btn ghost small" onClick=${()=>o(!a)}>${a?"Réduire":`Voir les ${e.length-10} autres`}</button></p>`:null}`:s`<${we} title="Rien à traiter">Les nouvelles demandes, les retours clients et les retards arrivent ici.<//>`}
      </section>

      <div class="today-side">
        <section class="panel pad">
          <h2>Cette semaine et après</h2>
          <ul class="day-list">${c.map(u=>s`<li key=${u.id}><time>${D(u.date)}<br />${Ce(u.start)}</time><div><b>${g(u)}</b><span>${k(u)}</span></div><${Fe} id=${u.who} /></li>`)}</ul>
        </section>
        <section class="panel pad">
          <h2>Tâches à échéance</h2>
          <ul class="checklist">${p.map(u=>{var b;return s`<li key=${u.id}><label><input type="checkbox" checked=${u.done} onChange=${()=>m(u)} /><span>${u.title}<em class=${u.due<r?"bad":""}>${((b=nt(t,u.projectId))==null?void 0:b.title)||"Studio"} · ${at(u.due)}</em></span></label><${Fe} id=${u.who} /></li>`})}</ul>
          ${p.length?null:s`<p class="muted">Aucune tâche urgente.</p>`}
        </section>
      </div>
    </div>

    <div class="today-bottom">
      <section class="panel pad">
        <header><h2>Encaissements</h2><a href="#/gestion/pilotage">Pilotage</a></header>
        <dl class="kv inline-kv">
          <div><dt>Encaissé en ${$}</dt><dd>${q(v)}</dd></div>
          <div><dt>À encaisser</dt><dd>${q(ae(f,Se))}</dd></div>
          <div><dt>En retard</dt><dd class=${f.some(Qe)?"bad":""}>${q(ae(f.filter(Qe),Se))}</dd></div>
        </dl>
        <${Ro} data=${d} onPick=${()=>ee("#/gestion/pilotage")} />
      </section>
      <section class="panel pad">
        <header><h2>Projets en cours</h2><a href="#/gestion/projets">Tous</a></header>
        <${Nt} rows=${dt.slice(0,5).map(u=>{let b=h.filter(y=>y.stage===u.id).length;return[u.name,b,String(b),"#/gestion/projets"]})} onPick=${ee} />
      </section>
      <section class="panel pad">
        <header><h2>Dernières nouvelles</h2></header>
        <ul class="feed">${[...t.events].sort((u,b)=>b.at.localeCompare(u.at)).slice(0,7).map(u=>{var b;return s`<li key=${u.id} class=${u.who}><time>${at(u.at.slice(0,10))}</time><a href=${u.projectId?"#/gestion/projets/"+u.projectId:"#/gestion/demandes"}>${u.text}<span>${((b=nt(t,u.projectId))==null?void 0:b.title)||""}</span></a></li>`})}</ul>
      </section>
    </div>`}var Di=Y(()=>{$e();qe();kt();Ee();tt();Tt();Ae();Te();Xa();Ct()});function Ni({id:t}){let e=ge(),[a,o]=L(t?"toutes":"nouvelle"),[r,n]=L(t),i=e.requests.filter(p=>a==="toutes"||p.status===a),l=i.find(p=>p.id===r)||i[0],c=()=>{let p=Ao(l.id);N("Demande acceptée, projet ouvert",p.undo),ee("#/gestion/projets/"+p.result)},$=async()=>{await mt({title:"Écarter cette demande ?",text:`Le créneau du ${D(l.date)} sera libéré.`,action:"Écarter"})&&N("Demande écartée",mi(l.id).undo)},d=l&&{kind:l.kind||"salon",floor:l.surface,wall:Math.round(l.surface*1.3),window:3,run:3.6},v=l&&He(e,{items:It(l.look,d.kind),qty:{}},d),f=e.requests.filter(p=>p.createdAt>new Date(Date.now()-90*864e5).toISOString());return s`
    <div class="view-head"><div><h1>Demandes</h1><p>${f.length} reçues sur trois mois, ${f.filter(p=>p.status==="acceptee").length} devenues des projets</p></div>
      <div class="seg seg-small" role="radiogroup" aria-label="Demandes affichées">${xl.map(([p,h])=>s`<button role="radio" key=${p} aria-checked=${a===p} onClick=${()=>{o(p),n(null)}}>${h}</button>`)}</div></div>
    ${l?s`
    <div class="split-view">
      <ul class="split-list panel">${i.map(p=>s`<li key=${p.id}><button type="button" aria-current=${p.id===l.id?"true":null} onClick=${()=>n(p.id)}>
        <b>${p.name}</b><span>${p.room}, ${p.surface} m² · ${p.city}</span><em>${at(p.createdAt.slice(0,10))}</em><${ye} value=${p.status} /></button></li>`)}</ul>
      <article class="split-detail panel">
        <figure class="req-shot"><${We} look=${l.look} hour=${l.hour} room=${Je(d).r} w=${1100} h=${600} alt=${"Composition choisie par "+l.name} />
          <figcaption>Composition choisie sur le site, éclairée à ${Bt(l.hour)}</figcaption></figure>
        <div class="req-body">
          <div class="req-main">
            <h2>${l.name}</h2>
            <p><a href=${"mailto:"+l.email}>${l.email}</a> · <a href=${"tel:"+l.phone.replace(/\s/g,"")}>${l.phone}</a></p>
            <blockquote>${l.message||"Sans message."}</blockquote>
            <dl class="facts">
              <div><dt>Créneau demandé</dt><dd>${l.date?`${Re(l.date)} à ${Ce(l.start)}`:"Aucun"}</dd></div>
              <div><dt>Budget annoncé</dt><dd>${q(l.budget)}</dd></div>
              <div><dt>Coût de sa composition</dt><dd class=${v.ttc>l.budget?"bad":""}>${q(v.ttc)}</dd></div>
              <div><dt>Honoraires estimés</dt><dd>${q(ut(l.surface*e.settings.rates.complet))}</dd></div>
            </dl>
            ${l.status==="nouvelle"?s`<div class="row"><button class="btn" onClick=${c}>Accepter et ouvrir le projet</button><button class="btn ghost" onClick=${$}>Écarter</button></div>`:l.status==="acceptee"?s`<div class="row"><button class="btn ghost" onClick=${()=>ee("#/gestion/projets/"+l.projectId)}>Ouvrir le projet</button></div>`:s`<p class="banner">${l.reason||"Demande écartée."}</p>`}
          </div>
          <ul class="pick-list">${Vt(d).filter(p=>v.lines.some(h=>h.slot===p)).map(p=>{let h=v.lines.find(g=>g.slot===p);return s`<li key=${p}><${Me} item=${h.item} size=${44} /><div><b>${ze(d,p)}</b><span>${h.item.name}</span></div></li>`})}</ul>
        </div>
      </article>
    </div>`:s`<${we} title="Aucune demande ici">Les formulaires envoyés depuis le site arrivent dans cette liste.<//>`}`}var xl,Oi=Y(()=>{$e();qe();kt();Ee();ht();tt();Ae();na();Lt();st();Te();xl=[["nouvelle","Nouvelles"],["acceptee","Acceptées"],["ecartee","Écartées"],["toutes","Toutes"]]});function Bi(){let t=ge(),[e,a]=L(""),[o,r]=L("actifs"),[n,i]=L(""),[l,c]=L("liste"),[$,d]=L(["createdAt",-1]),[v,f]=L(!1),[p,h]=L(null),g=x=>(!n||x.lead===n)&&`${x.title} ${Xe(t,x).name} ${x.rooms.map(_=>_.name).join(" ")} ${Xe(t,x).address}`.toLowerCase().includes(e.trim().toLowerCase()),k={title:x=>x.title,stage:x=>dt.findIndex(_=>_.id===x.stage),budget:x=>x.budget,validated:x=>xt(t,x).validated,margin:x=>Wt(t,x).margin,createdAt:x=>x.createdAt},m=t.projects.filter(x=>Cl[o](x)&&g(x)).sort((x,_)=>{let j=k[$[0]](x),C=k[$[0]](_);return(j>C?1:j<C?-1:0)*$[1]}),u=(x,_,j)=>s`<th class=${j?"r":""} aria-sort=${$[0]===x?$[1]>0?"ascending":"descending":"none"}><button type="button" onClick=${()=>d([x,$[0]===x?-$[1]:j?-1:1])}>${_}${$[0]===x?$[1]>0?" ↑":" ↓":""}</button></th>`,b=(x,_)=>{let j=t.projects.find(C=>C.id===x);!j||j.stage===_||N(`${j.title} : ${yt(_)}`,_o(x,_).undo)},y=()=>Ot("projets",["Projet","Client","Étape","Ouvert le","Budget TTC","Validé TTC","Marge studio HT"],m.map(x=>[x.title,Xe(t,x).name,yt(x.stage),x.createdAt,Oe(x.budget),Oe(xt(t,x).validated),Oe(Wt(t,x).margin)]));return s`
    <div class="view-head"><div><h1>Projets</h1><p>${t.projects.filter(Jt).length} en cours, ${t.projects.filter(x=>x.stage==="livre").length} livrés</p></div>
      <div class="row"><button class="btn ghost" onClick=${y}>Exporter</button><button class="btn" onClick=${()=>f(!0)}><${ne} name="plus" /> Nouveau projet</button></div></div>
    <div class="toolbar">
      <label class="search"><${ne} name="search" /><input type="search" placeholder="Nom, client, pièce ou adresse" aria-label="Chercher dans les projets" value=${e} onInput=${x=>a(x.target.value)} /></label>
      <div class="seg seg-small" role="radiogroup" aria-label="Périmètre">${kl.map(([x,_])=>s`<button role="radio" key=${x} aria-checked=${o===x} onClick=${()=>r(x)}>${_}</button>`)}</div>
      <${de} aria-label="Responsable" value=${n} onChange=${x=>i(x.target.value)}><option value="">Toute l’équipe</option>${Le.slice(0,2).map(x=>s`<option value=${x.id} key=${x.id}>${x.name}</option>`)}<//>
      <div class="seg seg-small" role="radiogroup" aria-label="Présentation">
        <button role="radio" aria-checked=${l==="liste"} onClick=${()=>c("liste")}>Liste</button>
        <button role="radio" aria-checked=${l==="etapes"} onClick=${()=>{c("etapes"),r("tous")}}>Par étape</button>
      </div>
    </div>
    ${m.length?l==="liste"?s`<div class="panel table-wrap"><table class="grid projects">
      <thead><tr>${u("title","Projet")}${u("stage","Étape")}<th>Suivi par</th>${u("budget","Budget",!0)}${u("validated","Validé",!0)}${u("margin","Marge studio",!0)}<th>Prochain rendez-vous</th></tr></thead>
      <tbody>${m.map(x=>{let _=xt(t,x),j=t.appointments.filter(F=>F.projectId===x.id&&F.date>=T()).sort((F,Z)=>F.date.localeCompare(Z.date))[0],C=t.boards.find(F=>F.projectId===x.id&&F.status!=="ecartee"),R=Wt(t,x);return s`<tr key=${x.id} onClick=${()=>ee("#/gestion/projets/"+x.id)}>
          <td data-th="Projet"><a href=${"#/gestion/projets/"+x.id} onClick=${F=>F.stopPropagation()}>
            <span class="thumb">${C?["sol","mur","canape","fauteuil","table"].map(F=>C.items[F]).filter(Boolean).slice(0,3).map(F=>s`<i key=${F} style=${`background-image:url(${qa(re[F],112)})`}></i>`):null}</span>
            <span><b>${x.title}</b><em>${Xe(t,x).name} · ${x.rooms.map(F=>F.name).join(", ")}</em></span></a></td>
          <td data-th="Étape"><${ye} value=${x.pause?"brouillon":x.stage} label=${x.pause?"En pause":yt(x.stage)} /></td>
          <td data-th="Suivi par"><${Fe} id=${x.lead} name /></td>
          <td data-th="Budget" class="r">${q(x.budget)}</td>
          <td data-th="Validé" class=${"r"+(_.validated>x.budget?" bad":"")}>${_.validated?q(_.validated):"–"}</td>
          <td data-th="Marge" class="r">${R.fees||R.goods?q(R.margin):"–"}</td>
          <td data-th="Rendez-vous">${j?D(j.date):"–"}</td>
        </tr>`})}</tbody>
    </table></div>`:s`<div class="kanban">
      ${dt.map(x=>s`<section key=${x.id} class=${p===x.id?"over":""} aria-label=${x.name}
        onDragOver=${_=>{_.preventDefault(),h(x.id)}} onDragLeave=${()=>h(null)}
        onDrop=${_=>{_.preventDefault(),h(null),b(_.dataTransfer.getData("text/plain"),x.id)}}>
        <h2>${x.name}<span>${m.filter(_=>_.stage===x.id).length}</span></h2>
        ${m.filter(_=>_.stage===x.id).slice(0,6).map(_=>s`<article key=${_.id} draggable="true" onDragStart=${j=>j.dataTransfer.setData("text/plain",_.id)}>
          <a href=${"#/gestion/projets/"+_.id}><b>${_.title}</b><span>${Xe(t,_).name}</span></a>
          <${de} aria-label=${"Étape de "+_.title} value=${_.stage} onChange=${j=>b(_.id,j.target.value)}>${dt.map(j=>s`<option value=${j.id} key=${j.id}>${j.name}</option>`)}<//>
        </article>`)}
        ${m.filter(_=>_.stage===x.id).length>6?s`<button type="button" class="chip" onClick=${()=>{c("liste"),r(x.id==="livre"?"livre":"actifs")}}>${m.filter(_=>_.stage===x.id).length-6} autres</button>`:null}
      </section>`)}
    </div>`:s`<${we} title="Aucun projet ne correspond">Modifiez la recherche ou le filtre.<//>`}
    ${v?s`<${wl} db=${t} onClose=${()=>f(!1)} />`:null}`}function wl({db:t,onClose:e}){let[a,o]=L(""),r=Ke({name:"",email:"",phone:"",title:"",kind:"salon",floor:"25",budget:"15000"},{name:i=>a||i.trim()?"":"Indiquez le nom du client.",email:i=>a?"":ya(i),phone:i=>a?"":xa(i),title:De("un titre"),floor:i=>Number(i)>=4&&Number(i)<=600?"":"Entre 4 et 600 m².",budget:i=>Number(i)>=1e3?"":"Au moins 1 000 €."});return s`<${Pe} title="Nouveau projet" onClose=${e}>
    <form onSubmit=${i=>{if(i.preventDefault(),!r.check())return;let l=r.v,c=H($=>{let d=a;d||(d=ke($,"c"),$.clients.push({id:d,name:l.name.trim(),email:l.email.trim(),phone:l.phone.trim(),address:"Adresse à compléter"}));let v=ke($,"p"),f=ke($,"r");return $.projects.push({id:v,clientId:d,title:l.title.trim(),type:"",stage:"conception",offer:"complet",lead:"ar",budget:Math.round(Number(l.budget)*100),createdAt:T(),note:"",visit:"",notes:[],rooms:[{id:f,name:Ft[l.kind].label,kind:l.kind,floor:Number(l.floor),wall:Math.round(Number(l.floor)*1.3),window:3,run:l.kind==="cuisine"?3.6:0}]}),Ne($,v,"Projet créé"),v});N("Projet créé",c.undo),e(),ee("#/gestion/projets/"+c.result)}} novalidate>
      <div class="fields">
        <${G} label="Client" wide><${de} value=${a} onChange=${i=>o(i.target.value)}><option value="">Nouveau client</option>${t.clients.map(i=>s`<option value=${i.id} key=${i.id}>${i.name}</option>`)}<//><//>
        ${a?null:s`
          <${G} label="Nom du client" error=${r.errors.name} wide><input type="text" ...${r.bind("name")} /><//>
          <${G} label="Adresse électronique" error=${r.errors.email}><input type="email" ...${r.bind("email")} /><//>
          <${G} label="Téléphone" error=${r.errors.phone}><input type="tel" ...${r.bind("phone")} /><//>`}
        <${G} label="Titre du projet" error=${r.errors.title} wide><input type="text" ...${r.bind("title")} /><//>
        <${G} label="Première pièce"><${de} ...${r.bind("kind")}>${Object.entries(Ft).map(([i,l])=>s`<option key=${i} value=${i}>${l.label}</option>`)}<//><//>
        <${G} label="Surface (m²)" error=${r.errors.floor}><input type="number" ...${r.bind("floor")} /><//>
        <${G} label="Budget fournitures (€ TTC)" error=${r.errors.budget} wide><input type="number" step="500" ...${r.bind("budget")} /><//>
      </div>
      <div class="modal-actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Créer le projet</button></div>
    </form>
  <//>`}var kl,Cl,Hi=Y(()=>{$e();qe();kt();Ee();ht();tt();Tt();Ae();st();Te();Ct();kl=[["actifs","En cours"],["livre","Livrés"],["pause","En pause"],["annule","Annulés"],["tous","Tous"]],Cl={actifs:Jt,livre:t=>t.stage==="livre",pause:t=>t.pause,annule:t=>t.stage==="annule",tous:()=>!0}});function Vi({id:t,tab:e}){let a=ge(),[o,r]=L(e||"resume");fe(()=>{e&&r(e)},[e]);let n=a.projects.find(g=>g.id===t);if(!n)return s`<${we} title="Ce projet n’existe plus"><a href="#/gestion/projets">Retour aux projets</a><//>`;let i=Xe(a,n),l=xt(a,n),c=Wt(a,n),$=a.messages.filter(g=>g.projectId===t&&!g.readStudio).length,d=a.orders.filter(g=>g.projectId===t),v=a.boards.find(g=>g.projectId===t&&g.status==="validee")||a.boards.find(g=>g.projectId===t&&g.status!=="ecartee"),f=async()=>{if(!await mt({title:"Supprimer ce projet ?",text:`${n.title} : versions, achats, rendez-vous et documents liés seront retirés. Vous pourrez annuler juste après.`}))return;let g=H(k=>{k.projects=k.projects.filter(m=>m.id!==t);for(let m of["boards","orders","appointments","docs","messages","events","threads","journal","lots","time","tasks"])k[m]=k[m].filter(u=>u.projectId!==t)});N("Projet supprimé",g.undo),ee("#/gestion/projets")},p=[["resume","Résumé"],["releve","Relevé"],["chiffrage","Chiffrage"],["achats","Achats",d.filter(g=>g.status==="a_commander").length],["chantier","Chantier"],["echanges","Échanges",$],["honoraires","Honoraires",a.docs.filter(g=>g.projectId===t&&Qe(g)).length],["journal","Notes et journal"]],h={resume:Fi,releve:Sl,chiffrage:jl,achats:Ll,chantier:Al,echanges:Ml,honoraires:Il,journal:El}[o]||Fi;return s`
    <a class="back" href="#/gestion/projets"><${ne} name="left" /> Projets</a>
    <header class="file-head">
      <div class="file-cover">${v?s`<${We} look=${pt(v)} hour=${v.hour} room=${Je(n.rooms.find(g=>g.id===v.roomId)).r} w=${520} h=${340} alt="" />`:null}</div>
      <div class="file-title"><h1>${n.title}</h1><p><a href=${"#/gestion/clients/"+i.id}>${i.name}</a> · ${i.address}</p><p class="muted">${n.type||""}${n.pause?" · en pause":""}</p>
        <div class="row"><label class="inline">Étape<${de} value=${n.stage} onChange=${g=>N(`Étape : ${yt(g.target.value)}`,_o(t,g.target.value).undo)}>${[...dt,...n.stage==="annule"?[{id:"annule",name:"Annulé"}]:[]].map(g=>s`<option value=${g.id} key=${g.id}>${g.name}</option>`)}<//></label>
          <button class="btn ghost small" onClick=${()=>{H(g=>{g.viewer=i.id,g.viewerProject=t}),ee("#/client")}}><${ne} name="eye" /> Voir comme le client</button>
          <button class="icon-btn" aria-label="Supprimer le projet" onClick=${f}><${ne} name="trash" /></button></div></div>
      <dl class="file-figures">
        <div><dt>Budget client</dt><dd>${q(n.budget)}</dd></div>
        <div><dt>Validé</dt><dd class=${l.validated>n.budget?"bad":""}>${q(l.validated)}</dd></div>
        <div><dt>Marge du studio</dt><dd>${q(c.margin)}<small>${c.fees||c.goods?Math.round(c.rate*100)+" %":""}</small></dd></div>
        <div><dt>Temps passé</dt><dd>${me(c.hours)} h</dd></div>
        <div><dt>Reste à encaisser</dt><dd>${q(c.due)}</dd></div>
      </dl>
    </header>
    <ol class="file-stages">${dt.map((g,k)=>{let m=dt.findIndex(u=>u.id===n.stage);return s`<li key=${g.id} class=${k<m?"done":k===m?"now":""}>${g.name}</li>`})}</ol>
    <${ja} label="Parties du dossier" tabs=${p} tab=${o} onTab=${r} />
    <${h} db=${a} p=${n} c=${i} />`}function Fi({db:t,p:e,c:a}){let[o,r]=L(null),n=t.appointments.filter(c=>c.projectId===e.id&&c.date>=T()).sort((c,$)=>c.date.localeCompare($.date)).slice(0,4),i=t.tasks.filter(c=>c.projectId===e.id&&!c.done),l=c=>{let $=H(d=>{let v=ke(d,"b"),f=String.fromCharCode(65+d.boards.filter(p=>p.roomId===c.id).length);return d.boards.push({id:v,projectId:e.id,roomId:c.id,name:f,items:It(wt,c.kind),qty:{},status:"brouillon",sentAt:null,decidedAt:null,note:"",hour:17,feedback:{}}),v});N("Nouvelle planche",$.undo),ee("#/gestion/planche/"+$.result)};return s`<div class="file-grid">
    <div class="rooms">
      ${e.rooms.map(c=>{let $=t.boards.filter(v=>v.projectId===e.id&&v.roomId===c.id).sort((v,f)=>v.name.localeCompare(f.name)),d=$.find(v=>v.status==="validee")||$.find(v=>v.status==="envoyee")||$[0];return s`<article class="panel room" key=${c.id}>
          ${d?s`<a href=${"#/gestion/planche/"+d.id} class="room-shot"><${We} look=${pt(d)} hour=${d.hour} room=${Je(c).r} w=${760} h=${480} alt=${`${c.name}, version ${d.name}`} /></a>`:null}
          <header><h2>${c.name}</h2><p>${me(c.floor)} m² au sol, ${me(c.wall)} m² de murs</p><button class="chip" onClick=${()=>r(c)}>Modifier</button></header>
          <ul class="versions">
            ${$.map(v=>s`<li key=${v.id}><a href=${"#/gestion/planche/"+v.id}><b>Version ${v.name}</b><span>${q(He(t,v,c).ttc)} TTC</span><${ye} value=${v.status} /></a></li>`)}
          </ul>
          <button class="btn ghost small" onClick=${()=>l(c)}><${ne} name="plus" /> Nouvelle version</button>
        </article>`})}
      <button class="room-add" onClick=${()=>r({})}><${ne} name="plus" /> Ajouter une pièce</button>
    </div>
    <aside class="file-side">
      <section class="panel pad"><h2>La demande</h2><blockquote>${e.note||"Aucune consigne notée."}</blockquote>
        <p><${Fe} id=${e.lead} name /> · mission ${e.offer==="complet"?"complète":"de conseil"} · ouvert le ${D(e.createdAt)} ${e.createdAt.slice(0,4)}</p>
        <p><a href=${"mailto:"+a.email}>${a.email}</a><br /><a href=${"tel:"+a.phone.replace(/\s/g,"")}>${a.phone}</a></p>
        ${a.prefs?s`<p class="banner">Préfère : ${a.prefs.contact}, ${a.prefs.moment==="soir"?"en fin de journée":a.prefs.moment==="midi"?"à midi":"le matin"}. ${a.prefs.note}</p>`:null}</section>
      <section class="panel pad"><h2>Prochaines étapes</h2>
        ${n.length?s`<ul class="day-list">${n.map(c=>s`<li key=${c.id}><time>${D(c.date)}<br />${Ce(c.start)}</time><div><b>${c.title||qo[c.type]}</b><span>${c.place}</span></div><${Fe} id=${c.who} /></li>`)}</ul>`:s`<p class="muted">Aucun rendez-vous à venir.</p>`}
        ${i.length?s`<ul class="checklist">${i.map(c=>s`<li key=${c.id}><label><input type="checkbox" onChange=${()=>H($=>{$.tasks.find(d=>d.id===c.id).done=!0})} /><span>${c.title}<em class=${c.due<T()?"bad":""}>${at(c.due)}</em></span></label><${Fe} id=${c.who} /></li>`)}</ul>`:null}
      </section>
    </aside>
    ${o?s`<${Tl} p=${e} room=${o} onClose=${()=>r(null)} />`:null}
  </div>`}function Sl({db:t,p:e}){return s`<section class="panel pad survey-note"><h2>Constats du relevé</h2><p>${e.visit||"Le relevé n’a pas encore été fait."}</p></section>
    <div class="survey">${e.rooms.map(a=>s`<article class="panel pad" key=${a.id}>
      <h2>${a.name}</h2><${Kt} room=${a} />
      <dl class="kv"><div><dt>Type</dt><dd>${Je(a).label}</dd></div><div><dt>Sol</dt><dd>${me(a.floor)} m²</dd></div><div><dt>Murs à traiter</dt><dd>${me(a.wall)} m²</dd></div><div><dt>Baie</dt><dd>${me(a.window)} m</dd></div>${a.kind==="cuisine"?s`<div><dt>Linéaire</dt><dd>${me(a.run)} m</dd></div>`:null}</dl>
    </article>`)}</div>`}function jl({db:t,p:e}){let a=t.boards.filter(o=>o.projectId===e.id&&o.status!=="ecartee");return a.length?s`${a.map(o=>{let r=e.rooms.find(i=>i.id===o.roomId),n=He(t,o,r);return s`<section class="panel costing" key=${o.id}>
    <header><h2>${r.name}, version ${o.name}</h2><${ye} value=${o.status} /><button class="chip" onClick=${()=>ee("#/gestion/planche/"+o.id)}>Ouvrir la planche</button></header>
    <div class="table-wrap"><table class="grid compact"><thead><tr><th>Poste</th><th>Référence</th><th>Maison</th><th class="r">Quantité</th><th class="r">Achat HT</th><th class="r">Vente HT</th><th class="r">Marge</th></tr></thead>
      <tbody>${n.lines.map(i=>s`<tr key=${i.slot}><td data-th="Poste">${ze(r,i.slot)}</td><td data-th="Référence"><div class="ref-cell"><${Me} item=${i.item} size=${34} /><span><b>${i.item.name}</b></span></div></td><td data-th="Maison">${Rt[i.item.supplier].name}</td><td data-th="Quantité" class="r">${me(i.qty)} ${i.item.unit==="pièce"?"u.":i.item.unit}</td><td data-th="Achat HT" class="r">${U(i.buy)}</td><td data-th="Vente HT" class="r">${U(i.sale)}</td><td data-th="Marge" class="r">${U(i.sale-i.buy)}</td></tr>`)}</tbody>
      <tfoot><tr><th colspan="4">Total HT · ${q(n.ttc)} TTC · délai le plus long ${n.lead} jours</th><td class="r">${U(n.buy)}</td><td class="r">${U(n.ht)}</td><td class="r">${U(n.margin)}</td></tr></tfoot></table></div>
  </section>`})}`:s`<${we} title="Rien à chiffrer">Composez une première planche depuis le résumé.<//>`}function Ll({db:t,p:e}){let a=t.orders.filter(n=>n.projectId===e.id),o=xt(t,e),r=Math.max(o.planned,o.validated,1);return s`<div class="file-grid">
    <section class="panel table-wrap">${a.length?s`<table class="grid compact"><thead><tr><th>Référence</th><th>Bon</th><th>État</th><th>Livraison</th><th class="r">Vente HT</th></tr></thead>
      <tbody>${a.map(n=>{var i;return s`<tr key=${n.id} onClick=${()=>ee("#/gestion/achats/"+n.id)}><td data-th="Référence"><div class="ref-cell"><${Me} item=${re[n.itemId]} size=${34} /><span><b><a href=${"#/gestion/achats/"+n.id}>${re[n.itemId].name}</a></b><em>${(i=e.rooms.find(l=>l.id===n.roomId))==null?void 0:i.name}</em></span></div></td><td data-th="Bon">${n.po||"–"}</td><td data-th="État"><${ye} value=${bt(n)?"retard":n.status} /></td><td data-th="Livraison">${n.deliveredAt?D(n.deliveredAt):n.eta?D(n.eta):"–"}</td><td data-th="Vente HT" class="r">${U(n.sale)}</td></tr>`})}</tbody></table>`:s`<p class="muted pad">Aucun achat : la liste se remplit quand le client valide une version.</p>`}</section>
    <aside class="file-side"><section class="panel pad"><h2>Budget fournitures TTC</h2>
      <ul class="bars">${[["Prévu",o.planned],["Validé",o.validated],["Engagé",o.engaged],["Livré",o.delivered]].map(([n,i])=>s`<li key=${n}><span>${n}</span><i><b style=${`width:${i/r*100}%`}></b></i><strong>${q(i)}</strong></li>`)}</ul>
      <p class=${o.left<0?"bad":"muted"}>${o.left>=0?`Reste ${q(o.left)} sur l’enveloppe.`:`Dépassement de ${q(-o.left)}.`}</p></section></aside>
  </div>`}function Al({db:t,p:e}){var p;let a=t.lots.filter(h=>h.projectId===e.id).sort((h,g)=>h.start.localeCompare(g.start)),[o,r]=L(!1),n=t.journal.filter(h=>h.projectId===e.id).sort((h,g)=>g.date.localeCompare(h.date)),[i,l]=L(""),c=h=>{if(h.preventDefault(),!i.trim())return;let g=H(k=>{k.journal.push({id:ke(k,"j"),projectId:e.id,roomId:e.rooms[0].id,date:T(),title:"Passage sur le chantier",text:i.trim(),illus:"plan",by:"nb"})});N("Publié dans le carnet du client",g.undo),l("")},$=(p=a[0])==null?void 0:p.start,d=a.reduce((h,g)=>g.end>h?g.end:h,$||""),v=$?Math.max(1,(new Date(d)-new Date($))/864e5+1):1,f=h=>(new Date(h)-new Date($))/864e5/v*100;return s`<section class="panel pad">
      <header class="pad-head"><h2>Planning des artisans</h2><button class="btn small ghost" onClick=${()=>r(!0)}><${ne} name="plus" /> Intervention</button></header>
      ${a.length?s`<div class="gantt">${a.map(h=>{let g=t.artisans.find(k=>k.id===h.artisanId);return s`<div class="gantt-row" key=${h.id}>
        <a href=${"#/gestion/artisans/"+g.id}><b>${h.label}</b><span>${g.name}</span></a>
        <div class="gantt-track"><i class=${h.end<T()?"done":h.start<=T()?"now":""} style=${`left:${f(h.start)}%;width:${Math.max(1.5,f(h.end)-f(h.start)+100/v)}%`} title=${`${D(h.start)} au ${D(h.end)}`}></i>
          ${T()>=$&&T()<=d?s`<u style=${`left:${f(T())}%`} aria-hidden="true"></u>`:null}</div>
        <time>${D(h.start)} · ${D(h.end)}</time>
      </div>`})}</div>`:s`<p class="muted">Aucune intervention planifiée.</p>`}
    </section>
    <section class="panel pad">
      <h2>Carnet de chantier, visible par le client</h2>
      <form class="compose" onSubmit=${c}><input type="text" aria-label="Nouvelle note de chantier" placeholder="Ce qui s’est fait aujourd’hui" value=${i} onInput=${h=>l(h.target.value)} /><button class="btn" type="submit" disabled=${!i.trim()}>Publier</button></form>
      ${n.length?s`<ul class="log">${n.map(h=>s`<li key=${h.id}><time>${D(h.date)}</time><div><b>${h.title}</b><span>${h.text}</span></div><${Fe} id=${h.by} /></li>`)}</ul>`:s`<p class="muted">Le carnet est vierge.</p>`}
    </section>
    ${o?s`<${_l} db=${t} p=${e} onClose=${()=>r(!1)} />`:null}`}function _l({db:t,p:e,onClose:a}){let[o,r]=L(""),n=Ke({artisanId:t.artisans[0].id,label:"",start:be(T(),7),end:be(T(),9)},{label:De("l’intervention"),start:De("le début"),end:(l,c)=>l>=c.start?"":"La fin précède le début."});return s`<${Pe} title="Nouvelle intervention" onClose=${a}><form onSubmit=${l=>{var v;if(l.preventDefault(),!n.check())return;let c=n.v,$=t.lots.find(f=>f.artisanId===c.artisanId&&c.start<=f.end&&f.start<=c.end);if($)return r(`Déjà pris du ${D($.start)} au ${D($.end)} : ${(v=t.projects.find(f=>f.id===$.projectId))==null?void 0:v.title}.`);let d=H(f=>{f.lots.push({id:ke(f,"l"),projectId:e.id,...c,label:c.label.trim()})});N("Intervention planifiée",d.undo),a()}} onInput=${()=>r("")} novalidate><div class="fields">
    <${G} label="Artisan" wide><${de} ...${n.bind("artisanId")}>${t.artisans.map(l=>s`<option key=${l.id} value=${l.id}>${l.name}, ${l.trade.toLowerCase()}</option>`)}<//><//>
    <${G} label="Intervention" error=${n.errors.label} wide><input type="text" ...${n.bind("label")} /><//>
    <${G} label="Début" error=${n.errors.start}><input type="date" ...${n.bind("start")} /><//>
    <${G} label="Fin" error=${n.errors.end}><input type="date" ...${n.bind("end")} /><//>
  </div>${o?s`<p class="field-error" role="alert">${o}</p>`:null}
  <div class="modal-actions"><button type="button" class="btn ghost" onClick=${a}>Annuler</button><button class="btn" type="submit">Planifier</button></div></form><//>`}function Ml({db:t,p:e,c:a}){let o=t.threads.filter(p=>p.projectId===e.id),[r,n]=L(null),[i,l]=L(""),c=o.map(p=>({...p,list:t.messages.filter(h=>h.threadId===p.id).sort((h,g)=>h.at.localeCompare(g.at))})).sort((p,h)=>{var g,k;return(((g=h.list.at(-1))==null?void 0:g.at)||"").localeCompare(((k=p.list.at(-1))==null?void 0:k.at)||"")}),$=c.find(p=>p.id===r)||c.find(p=>p.list.some(h=>!h.readStudio))||c[0],d=$==null?void 0:$.list.some(p=>!p.readStudio);fe(()=>{if(!d)return;let p=setTimeout(()=>H(h=>h.messages.filter(g=>g.threadId===$.id).forEach(g=>{g.readStudio=!0})),1500);return()=>clearTimeout(p)},[d,$==null?void 0:$.id]);let v=p=>{if(p.preventDefault(),!i.trim())return;let h=ka(e.id,"studio",i.trim(),$==null?void 0:$.id);l(""),N("Message envoyé dans l’espace client",h.undo)},f=a.name.replace(/^(Cabinet|Famille|Maison)\s+/,"").split(" ")[0];return s`<div class="mail">
    <ul class="mail-list">${c.map(p=>{var h;return s`<li key=${p.id}><button type="button" aria-current=${($==null?void 0:$.id)===p.id?"true":null} class=${p.list.some(g=>!g.readStudio)?"unread":""} onClick=${()=>n(p.id)}><b>${p.subject}</b><span>${((h=p.list.at(-1))==null?void 0:h.text)||""}</span><time>${p.list.length?at(p.list.at(-1).at.slice(0,10)):""}</time></button></li>`})}
      ${c.length?null:s`<li class="muted pad">Aucun échange pour l’instant.</li>`}</ul>
    <section class="mail-thread panel">
      <header><h2>${($==null?void 0:$.subject)||"Nouvel échange"}</h2><p class="muted">Avec ${a.name}</p></header>
      <ol class="thread">${(($==null?void 0:$.list)||[]).map(p=>s`<li key=${p.id} class=${p.from==="studio"?"mine":""}><p>${p.text}${p.attach?s`<span class="attach"><${Me} item=${re[p.attach]} size=${40} />${re[p.attach].name}</span>`:null}</p><time>${p.from==="studio"?"Le studio":a.name}, ${new Date(p.at).toLocaleString("fr-FR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}${p.from==="studio"?p.readClient?" · lu":" · non lu":""}</time></li>`)}</ol>
      <form class="compose" onSubmit=${v}>
        <${de} aria-label="Insérer un modèle" value="" onChange=${p=>{let h=t.templates.find(g=>g.id===p.target.value);h&&l(h.body.replace("{prénom}",f).replace(/\n/g," "))}}><option value="">Modèle…</option>${t.templates.filter(p=>p.kind==="message").map(p=>s`<option key=${p.id} value=${p.id}>${p.name}</option>`)}<//>
        <input type="text" aria-label="Réponse au client" placeholder="Répondre" value=${i} onInput=${p=>l(p.target.value)} />
        <button class="btn" type="submit" disabled=${!i.trim()}><${ne} name="send" /> Envoyer</button>
      </form>
    </section>
  </div>`}function Il({db:t,p:e}){let[a,o]=L(null),r=Ca(t,e,!1),n=Wt(t,e),i=r.find(c=>c.key===a),l=t.time.filter(c=>c.projectId===e.id);return s`<div class="file-grid">
    <section class="panel"><ul class="pick-list pieces">${r.map(c=>s`<li key=${c.key}><button type="button" class="doc-open" onClick=${()=>o(c.key)}><span class=${"doc-leaf "+c.type} aria-hidden="true"></span><span><b>${c.name}</b><span>${c.sub} · ${D(c.date)}</span></span></button>
      <strong>${c.amount?U(c.amount):""}</strong>${c.type==="devis"||c.type==="facture"?s`<${ye} value=${Qe(c.doc)?"retard":c.doc.status} />`:s`<span></span>`}</li>`)}</ul></section>
    <aside class="file-side">
      <section class="panel pad"><h2>Ce que le dossier rapporte, HT</h2>
        <dl class="kv"><div><dt>Honoraires acceptés</dt><dd>${U(n.fees)}</dd></div><div><dt>Marge sur fournitures</dt><dd>${U(n.goods)}</dd></div><div><dt>Temps de l’équipe</dt><dd>− ${U(n.cost)}</dd></div><div class="grand"><dt>Marge du studio</dt><dd>${U(n.margin)}</dd></div></dl>
        <p class="fine">Facturé ${U(n.invoiced)} TTC, encaissé ${U(n.paid)}, reste dû ${U(n.due)}.</p></section>
      <section class="panel pad"><h2>Temps passé</h2><${Nt} rows=${Le.map(c=>{let $=l.filter(d=>d.who===c.id).reduce((d,v)=>d+v.hours,0);return[c.name,$,`${me($)} h`]})} /></section>
    </aside>
    ${i?s`<${wa} db=${t} project=${e} piece=${i} onClose=${()=>o(null)} />`:null}
  </div>`}function El({db:t,p:e}){let[a,o]=L(""),[r,n]=L(""),[i,l]=L("ar"),c=t.events.filter(f=>f.projectId===e.id).sort((f,p)=>p.at.localeCompare(f.at)),$=t.tasks.filter(f=>f.projectId===e.id).sort((f,p)=>Number(f.done)-Number(p.done)||f.due.localeCompare(p.due)),d=f=>{if(f.preventDefault(),!a.trim())return;let p=H(h=>{let g=h.projects.find(k=>k.id===e.id);g.notes=[...g.notes||[],{id:ke(h,"n"),who:"ar",at:new Date().toISOString(),text:a.trim()}]});o(""),N("Note ajoutée",p.undo)},v=f=>{if(f.preventDefault(),!r.trim())return;let p=H(h=>{h.tasks.push({id:ke(h,"k"),projectId:e.id,title:r.trim(),who:i,due:be(T(),3),done:!1})});n(""),N("Tâche assignée",p.undo)};return s`<div class="notes-grid">
    <section class="panel pad"><h2>Notes internes</h2>
      <form class="compose" onSubmit=${d}><input type="text" aria-label="Nouvelle note interne" placeholder="Visible par l’équipe seulement" value=${a} onInput=${f=>o(f.target.value)} /><button class="btn small" type="submit" disabled=${!a.trim()}>Ajouter</button></form>
      <ul class="log">${[...e.notes||[]].reverse().map(f=>s`<li key=${f.id}><time>${D(f.at.slice(0,10))}</time><div><span>${f.text}</span></div><${Fe} id=${f.who} /></li>`)}</ul></section>
    <section class="panel pad"><h2>Tâches</h2>
      <form class="compose" onSubmit=${v}><input type="text" aria-label="Nouvelle tâche" placeholder="À faire" value=${r} onInput=${f=>n(f.target.value)} /><${de} aria-label="Assignée à" value=${i} onChange=${f=>l(f.target.value)}>${Le.map(f=>s`<option key=${f.id} value=${f.id}>${f.name.split(" ")[0]}</option>`)}<//><button class="btn small" type="submit" disabled=${!r.trim()}>Assigner</button></form>
      <ul class="checklist">${$.map(f=>s`<li key=${f.id} class=${f.done?"done":""}><label><input type="checkbox" checked=${f.done} onChange=${()=>H(p=>{let h=p.tasks.find(g=>g.id===f.id);h.done=!h.done})} /><span>${f.title}<em>${f.done?"faite":at(f.due)}</em></span></label><${Fe} id=${f.who} /></li>`)}</ul></section>
    <section class="panel pad"><h2>Journal du dossier</h2>
      <ul class="log">${c.map(f=>s`<li key=${f.id}><time>${D(f.at.slice(0,10))} ${f.at.slice(0,4)}</time><div><span>${f.text}</span></div><em>${f.who==="client"?"client":"studio"}</em></li>`)}</ul></section>
  </div>`}function Tl({p:t,room:e,onClose:a}){let o=Ke({name:e.name||"",kind:e.kind||"salon",floor:e.floor||15,wall:e.wall||22,window:e.window||2},{name:De("le nom de la pièce"),floor:i=>Number(i)>0?"":"Surface positive.",wall:i=>Number(i)>0?"":"Surface positive.",window:i=>Number(i)>=0?"":"Largeur positive ou nulle."}),r=i=>{if(i.preventDefault(),!o.check())return;let l={name:o.v.name.trim(),kind:o.v.kind,floor:Number(o.v.floor),wall:Number(o.v.wall),window:Number(o.v.window),run:o.v.kind==="cuisine"?e.run||3.6:0},c=H($=>{let d=$.projects.find(v=>v.id===t.id);e.id?Object.assign(d.rooms.find(v=>v.id===e.id),l):d.rooms.push({id:ke($,"r"),...l}),Ne($,t.id,e.id?`Mesures de « ${l.name} » mises à jour`:`Pièce « ${l.name} » ajoutée`)});N(e.id?"Pièce mise à jour, totaux recalculés":"Pièce ajoutée",c.undo),a()},n=async()=>{if(t.rooms.length===1)return N("Un projet garde au moins une pièce.");if(!await mt({title:"Supprimer cette pièce ?",text:`Les versions de « ${e.name} » seront retirées avec elle.`}))return;let i=H(l=>{let c=l.projects.find($=>$.id===t.id);c.rooms=c.rooms.filter($=>$.id!==e.id),l.boards=l.boards.filter($=>$.roomId!==e.id),l.orders=l.orders.filter($=>$.roomId!==e.id||$.status!=="a_commander")});N("Pièce supprimée",i.undo),a()};return s`<${Pe} title=${e.id?"Modifier la pièce":"Ajouter une pièce"} onClose=${a}>
    <form onSubmit=${r} novalidate>
      <div class="fields">
        <${G} label="Nom" error=${o.errors.name}><input type="text" ...${o.bind("name")} /><//>
        <${G} label="Type"><${de} ...${o.bind("kind")}>${Object.entries(Ft).map(([i,l])=>s`<option key=${i} value=${i}>${l.label}</option>`)}<//><//>
        <${G} label="Sol (m²)" error=${o.errors.floor}><input type="number" step="0.5" ...${o.bind("floor")} /><//>
        <${G} label="Murs à traiter (m²)" error=${o.errors.wall}><input type="number" step="0.5" ...${o.bind("wall")} /><//>
        <${G} label="Largeur de fenêtres (m)" error=${o.errors.window}><input type="number" step="0.1" ...${o.bind("window")} /><//>
      </div>
      <p class="fine">Les quantités des planches (sol, enduit, rideaux) sont calculées depuis ces mesures.</p>
      <div class="modal-actions">${e.id?s`<button type="button" class="btn ghost danger-text" onClick=${n}>Supprimer</button>`:null}<button type="button" class="btn ghost" onClick=${a}>Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  <//>`}var Ui=Y(()=>{$e();qe();kt();Ee();ht();tt();Tt();St();Ae();Lt();st();Ha();Xa();Za();Te();Ct()});function Gi({id:t}){let e=ge(),[a,o]=L(""),[r,n]=L("tous"),i=e.clients.map(d=>Rl(e,d)),l=i.filter(d=>(r==="tous"||(r==="actifs"?d.active:r==="fideles"?d.projects.length>1:d.due>0))&&`${d.c.name} ${d.c.address}`.toLowerCase().includes(a.trim().toLowerCase())).sort((d,v)=>d.c.name.localeCompare(v.c.name)),c=l.find(d=>d.c.id===t)||i.find(d=>d.c.id===t)||l[0],$=d=>H(v=>{v.clients.find(f=>f.id===c.c.id).memo=d});return s`
    <div class="view-head"><div><h1>Clients</h1><p>${e.clients.length} clients depuis l’ouverture, ${i.filter(d=>d.active).length} avec un dossier en cours</p></div>
      <button class="btn ghost" onClick=${()=>Ot("clients",["Nom","Adresse","Courriel","Téléphone","Projets","Encaissé TTC","Reste dû TTC"],l.map(d=>[d.c.name,d.c.address,d.c.email,d.c.phone,d.projects.length,Oe(d.paid),Oe(d.due)]))}>Exporter</button></div>
    <div class="toolbar">
      <label class="search"><${ne} name="search" /><input type="search" placeholder="Nom ou adresse" aria-label="Chercher un client" value=${a} onInput=${d=>o(d.target.value)} /></label>
      <div class="seg seg-small" role="radiogroup" aria-label="Filtre">${[["tous","Tous"],["actifs","En cours"],["fideles","Fidèles"],["dus","Avec solde dû"]].map(([d,v])=>s`<button role="radio" key=${d} aria-checked=${r===d} onClick=${()=>n(d)}>${v}</button>`)}</div>
    </div>
    ${c?s`<div class="split-view">
      <ul class="split-list panel">${l.map(d=>{var v;return s`<li key=${d.c.id}><button type="button" aria-current=${d.c.id===c.c.id?"true":null} onClick=${()=>ee("#/gestion/clients/"+d.c.id)}>
        <b>${d.c.name}</b><span>${d.c.address.split(", ").pop()}</span><em>${d.projects.length>1?`${d.projects.length} dossiers`:yt((v=d.projects[0])==null?void 0:v.stage)||"Sans dossier"}</em></button></li>`})}</ul>
      <article class="split-detail panel pad">
        <header class="person"><span class="avatar big">${bo(c.c.name)}</span><div><h2>${c.c.name}</h2><p>${c.c.address}</p><p><a href=${"mailto:"+c.c.email}>${c.c.email}</a> · <a href=${"tel:"+c.c.phone.replace(/\s/g,"")}>${c.c.phone}</a></p></div>
          <button class="btn ghost small" onClick=${()=>{H(d=>{d.viewer=c.c.id}),ee("#/client")}}><${ne} name="eye" /> Voir son espace</button></header>
        <dl class="file-figures"><div><dt>Encaissé TTC</dt><dd>${q(c.paid)}</dd></div><div><dt>Reste dû</dt><dd class=${c.due?"bad":""}>${q(c.due)}</dd></div><div><dt>Dossiers</dt><dd>${c.projects.length}</dd></div><div><dt>Messages</dt><dd>${c.msgs.length}</dd></div></dl>
        <h3>Dossiers</h3>
        <ul class="versions">${c.projects.map(d=>s`<li key=${d.id}><a href=${"#/gestion/projets/"+d.id}><b>${d.title}</b><span>${D(d.createdAt)} ${d.createdAt.slice(0,4)}</span><${ye} value=${d.stage} label=${d.pause?"En pause":yt(d.stage)} /></a></li>`)}</ul>
        <h3>Préférences déclarées dans son espace</h3>
        <p class=${c.c.prefs?"":"muted"}>${c.c.prefs?`Contact par ${c.c.prefs.contact}, de préférence ${c.c.prefs.moment==="soir"?"en fin de journée":c.c.prefs.moment==="midi"?"à midi":"le matin"}. ${c.c.prefs.note}`:"Aucune préférence enregistrée."}</p>
        <h3>Mémo du studio</h3>
        <textarea rows="3" aria-label="Mémo sur ce client" placeholder="Ce qu’il faut savoir avant d’appeler" value=${c.c.memo||""} onChange=${d=>$(d.target.value)}></textarea>
        <h3>Derniers échanges</h3>
        <ul class="log">${c.msgs.slice(0,6).map(d=>s`<li key=${d.id}><time>${at(d.at.slice(0,10))}</time><div><b>${d.from==="client"?c.c.name:"Le studio"}</b><span>${d.text}</span></div></li>`)}</ul>
        <h3>Pièces comptables</h3>
        <ul class="versions">${c.docs.slice().sort((d,v)=>v.date.localeCompare(d.date)).map(d=>s`<li key=${d.id}><a href=${"#/gestion/honoraires/"+d.id}><b>${d.number}</b><span>${d.title}</span><${ye} value=${d.status} /></a></li>`)}</ul>
      </article>
    </div>`:s`<${we} title="Aucun client ne correspond" />`}`}var Rl,Wi=Y(()=>{$e();qe();Ee();Ae();Te();Ct();Rl=(t,e)=>{let a=t.projects.filter(i=>i.clientId===e.id),o=new Set(a.map(i=>i.id)),r=t.docs.filter(i=>o.has(i.projectId)),n=t.messages.filter(i=>o.has(i.projectId)).sort((i,l)=>l.at.localeCompare(i.at));return{c:e,projects:a,docs:r,msgs:n,paid:ae(r,Pt),due:ae(r,Se),active:a.some(Jt)}}});function Ji({id:t}){let e=ge(),a=e.boards.find(r=>r.status==="envoyee")||e.boards.find(r=>r.status==="brouillon")||e.boards[0],o=e.boards.find(r=>r.id===t)||a;return o?s`<${ql} db=${e} board=${o} key=${o.id} />`:s`<div class="view-head"><h1>Planche de matières</h1></div><${we} title="Aucune planche">Créez un projet : sa première planche se compose ici.<//>`}function ql({db:t,board:e}){let a=t.projects.find(w=>w.id===e.projectId),o=Ze(a,e.roomId),r=t.boards.filter(w=>w.projectId===a.id&&w.roomId===o.id).sort((w,I)=>w.name.localeCompare(I.name)),n=He(t,e,o),i=e.status==="validee",l=Je(o),c=w=>ze(o,w),[$,d]=L("planche"),[v,f]=L("jour"),[p,h]=L("sol"),[g,k]=L("salon"),[m,u]=L(null),[b,y]=L(null),x=_e(null),_=_e(null),j=pt(e),C=JSON.stringify(j);fe(()=>{if(!(b||$!=="piece"))return _.current=$o(x.current,{look:j,hour:e.hour,view:g,lamps:"auto",room:l.r}),()=>{_.current.destroy(),_.current=null}},[!!b,$]),fe(()=>{var w;(w=_.current)==null||w.set({look:j,hour:e.hour,view:g,room:l.r},{fade:!0})},[C,e.hour,g]);let R=(w,I)=>{if(i)return N("Version validée : dupliquez-la pour la modifier.");let E=e.status==="envoyee",W=H(ie=>{let xe=ie.boards.find(Ve=>Ve.id===e.id);w(xe),E&&(xe.status="brouillon",Ne(ie,a.id,`Version ${xe.name} modifiée, à renvoyer`))});N(E?`${I}. La version repasse en brouillon.`:I,W.undo)},F=w=>{let I=$t(t,w);if(!(!I.id||e.items[I.slot]===w)){if(!I.kinds.includes(o.kind))return N("Cette référence ne convient pas à ce type de pièce.");h(I.slot),R(E=>{E.items[I.slot]=w,delete E.qty[I.slot]},`${c(I.slot)} : ${I.name}`)}},Z=w=>R(I=>{I.items[w]=null,delete I.qty[w]},`${c(w)} retiré`),he=(w,I)=>H(E=>{let W=E.boards.find(ie=>ie.id===e.id);W.layout={...W.layout,[w]:I}}),ve=(w,I)=>{let E=Number(String(I).replace(",","."));if(!(E>0&&E<1e3))return N("Quantité entre 0 et 1 000.");R(W=>{W.qty[w]=E},`Quantité : ${me(E)}`)},S=w=>H(I=>{I.boards.find(E=>E.id===e.id).hour=w}),M=()=>{let w=H(I=>{let E=ke(I,"b"),W=I.boards.filter(xe=>xe.projectId===a.id&&xe.roomId===o.id).map(xe=>xe.name.charCodeAt(0)),ie=String.fromCharCode(Math.max(64,...W)+1);return I.boards.push({...JSON.parse(JSON.stringify(e)),id:E,name:ie,status:"brouillon",sentAt:null,decidedAt:null,feedback:{},note:""}),E});N("Version dupliquée",w.undo),ee("#/gestion/planche/"+w.result)},le=async()=>{if(!await mt({title:`Supprimer la version ${e.name} ?`,text:`${a.title}, ${o.name}. Vous pourrez annuler juste après.`}))return;let w=r.find(E=>E.id!==e.id),I=H(E=>{E.boards=E.boards.filter(W=>W.id!==e.id)});N("Version supprimée",I.undo),ee(w?"#/gestion/planche/"+w.id:"#/gestion/projets/"+a.id)},A=()=>{if(!n.lines.length)return N("La planche est vide : placez au moins une référence.");let w=fi(e.id);N(`Version ${e.name} envoyée dans l’espace client`,w.undo)},P=xt(t,a),J=t.boards.filter(w=>w.projectId===a.id&&w.roomId!==o.id&&w.status!=="ecartee"),oe=a.rooms.filter(w=>w.id!==o.id).reduce((w,I)=>{let E=J.find(W=>W.roomId===I.id&&W.status==="validee")||J.find(W=>W.roomId===I.id);return w+(E?He(t,E,I).ttc:0)},0),te=oe+n.ttc,V=At.filter(w=>w.slot===p&&w.kinds.includes(o.kind)).map(w=>$t(t,w.id));return s`
    <div class="board-head">
      <div>
        <h1>Planche de matières</h1>
        <${de} aria-label="Projet et pièce" value=${r[0].projectId+":"+o.id} onChange=${w=>{let[I,E]=w.target.value.split(":"),W=t.boards.find(ie=>ie.projectId===I&&ie.roomId===E);W&&ee("#/gestion/planche/"+W.id)}}>
          ${t.projects.flatMap(w=>w.rooms.filter(I=>t.boards.some(E=>E.projectId===w.id&&E.roomId===I.id)).map(I=>s`<option value=${w.id+":"+I.id} key=${w.id+I.id}>${w.title} · ${I.name}</option>`))}
        <//>
      </div>
      <div class="board-versions">
        <div class="seg seg-small" role="tablist" aria-label="Versions">
          ${r.map(w=>s`<button role="tab" key=${w.id} aria-selected=${w.id===e.id} onClick=${()=>ee("#/gestion/planche/"+w.id)}>Version ${w.name}</button>`)}
        </div>
        <${ye} value=${e.status} />
      </div>
      <div class="seg board-mode" role="radiogroup" aria-label="Vue">
        <button type="button" role="radio" aria-checked=${$==="planche"} onClick=${()=>{y(null),d("planche")}}>Planche éclairée</button>
        <button type="button" role="radio" aria-checked=${$==="piece"} onClick=${()=>d("piece")}>Pièce en 3D</button>
      </div>
      <div class="board-actions">
        <button class="btn ghost" onClick=${M}><${ne} name="copy" /> Dupliquer</button>
        <button class="btn ghost" disabled=${r.length<2} aria-pressed=${!!b} onClick=${()=>{d("piece"),y(b?null:r.find(w=>w.id!==e.id).id)}}>${b?"Fermer la comparaison":"Comparer"}</button>
        <button class="icon-btn" aria-label=${"Supprimer la version "+e.name} onClick=${le}><${ne} name="trash" /></button>
        <button class="btn" disabled=${e.status==="envoyee"||i} onClick=${A}><${ne} name="send" /> ${e.status==="envoyee"?"Envoyée":i?"Validée":"Envoyer au client"}</button>
      </div>
    </div>
    ${i?s`<p class="banner">Version validée par le client : elle est figée et ses achats sont dans la liste. Dupliquez-la pour proposer une variante.</p>`:null}
    ${e.status==="envoyee"&&Object.values(e.feedback).some(w=>w.verdict||w.text)?s`<p class="banner warm">Le client a annoté cette version : ses remarques sont sur les lignes, à droite.</p>`:null}

    <div class="board">
      <section class="catalogue panel" aria-label="Références">
        <div class="slot-chips" role="tablist" aria-label="Poste">
          ${Vt(o).map(w=>s`<button role="tab" key=${w} aria-selected=${w===p} class=${e.items[w]?"filled":""} onClick=${()=>h(w)}>${c(w)}</button>`)}
        </div>
        <ul class="refs">
          ${V.map(w=>s`<li key=${w.id}>
            <button class="ref" draggable=${!i} aria-pressed=${e.items[p]===w.id} onClick=${()=>F(w.id)}
              onDragStart=${I=>{I.dataTransfer.setData("text/plain",w.id),I.dataTransfer.effectAllowed="copy",u(w)}} onDragEnd=${()=>u(null)}>
              <${Me} item=${w} size=${58} />
              <span class="ref-name"><b>${w.name}</b><em>${Rt[w.supplier].name}, ${w.lead} j</em></span>
              <strong>${q(w.sale)}<small>${w.unit==="pièce"?"":" / "+w.unit}</small></strong>
            </button>
          </li>`)}
          ${e.items[p]?s`<li><button class="ref ref-none" onClick=${()=>Z(p)}><${ne} name="close" /> Retirer ${c(p).toLowerCase()}</button></li>`:null}
        </ul>
      </section>

      <section class="board-stage" aria-label="Rendu de la pièce">
        ${b?s`
          <${Eo} a=${r.find(w=>w.id===e.id)} b=${r.find(w=>w.id===b)||e} hour=${e.hour} room=${l.r} w=${900} h=${620} />
          ${r.length>2?s`<label class="inline">Comparer avec<${de} value=${b} onChange=${w=>y(w.target.value)}>${r.filter(w=>w.id!==e.id).map(w=>s`<option value=${w.id} key=${w.id}>Version ${w.name}</option>`)}<//></label>`:null}
        `:$==="planche"?s`<div class=${"drop drop-planche"+(m?" armed":"")}>
          <${da} room=${o} items=${e.items} layout=${e.layout} mood=${v} selected=${p} onPick=${h} onMove=${he} onDrop=${w=>{u(null),F(w)}} label=${`Planche de la version ${e.name}`} />
          ${m?s`<p>Déposez pour placer<b>${m.name}</b></p>`:null}
        </div>`:s`<div class=${"drop"+(m?" armed":"")}
          onDragOver=${w=>{w.preventDefault(),w.dataTransfer.dropEffect="copy"}}
          onDrop=${w=>{w.preventDefault(),u(null),F(w.dataTransfer.getData("text/plain"))}}>
          <canvas ref=${x} class="live on" role="img" aria-label=${`Rendu de la version ${e.name}`}></canvas>
          <${an} look=${j} w=${4} h=${3} alt=${`Matières de la version ${e.name}`} />
          ${m?s`<p>Déposez pour placer<b>${m.name}</b></p>`:null}
        </div>`}
        ${$==="planche"&&!b?s`<div class="stage-tools"><${pa} mood=${v} onMood=${f} />
          <p class="fine">La lumière suit la souris. Déplacez les échantillons, ou glissez une référence sur la planche.</p></div>`:s`<div class="stage-tools">
          <${Ka} hour=${e.hour} onHour=${S} />
          ${b?null:s`<div class="seg seg-small" role="radiogroup" aria-label="Point de vue">${l.views.map(([w,I])=>s`<button role="radio" key=${w} aria-checked=${g===w} onClick=${()=>k(w)}>${I}</button>`)}</div>`}
        </div>`}
      </section>

      <section class="lines panel" aria-label="Chiffrage"
        onDragOver=${w=>w.preventDefault()} onDrop=${w=>{w.preventDefault(),u(null),F(w.dataTransfer.getData("text/plain"))}}>
        <header><h2>Chiffrage</h2><span>${n.lines.length} postes</span></header>
        ${n.lines.length?s`<ul>
          ${n.lines.map(w=>{var E;let I=((E=e.feedback[w.slot])==null?void 0:E.item)===w.item.id?e.feedback[w.slot]:null;return s`<li key=${w.slot} class=${(I==null?void 0:I.verdict)==="non"?"refused":""}>
              <button class="line-name" onClick=${()=>h(w.slot)}><b>${c(w.slot)}</b><span>${w.item.name}</span></button>
              ${Pl.includes(w.item.unit)?s`<label class="line-qty"><input type="number" step="0.5" min="0.5" value=${w.qty} disabled=${i} aria-label=${"Quantité, "+c(w.slot)} onChange=${W=>ve(w.slot,W.target.value)} /><em>${w.item.unit==="pièce"?"u.":w.item.unit}</em></label>`:s`<span class="line-qty fixed">${w.qty} u.</span>`}
              <strong>${q(w.sale)}</strong>
              <button class="line-x" aria-label=${"Retirer "+c(w.slot)} disabled=${i} onClick=${()=>Z(w.slot)}>×</button>
              ${e.qty[w.slot]&&e.qty[w.slot]!==ga(w.slot,o,w.item)?s`<small class="line-note">Calculé : ${me(ga(w.slot,o,w.item))}</small>`:null}
              ${I&&(I.verdict||I.text)?s`<p class=${"line-fb "+(I.verdict==="non"?"non":"oui")}>${I.verdict==="non"?"À revoir":I.verdict==="oui"?"Validé":"Commentaire"}${I.text?" : "+I.text:""}</p>`:null}
            </li>`})}
        </ul>`:s`<${we} title="Planche vide">Cliquez une référence, ou glissez-la sur la pièce.<//>`}
        <footer>
          <dl>
            <div><dt>Total HT</dt><dd>${U(n.ht)}</dd></div>
            <div><dt>TVA 20 %</dt><dd>${U(n.tva)}</dd></div>
            <div class="grand"><dt>Total TTC</dt><dd>${U(n.ttc)}</dd></div>
            <div><dt>Achat fournisseurs HT</dt><dd>${U(n.buy)}</dd></div>
            <div><dt>Marge du studio</dt><dd>${U(n.margin)} · ${Math.round(n.rate*100)} %</dd></div>
            <div><dt>Délai le plus long</dt><dd>${n.lead} jours</dd></div>
          </dl>
          <div class=${"budget-line"+(te>P.planned?" over":"")}>
            <p><span>Budget du projet</span><b>${q(te)} sur ${q(P.planned)}</b></p>
            <i><b style=${`width:${Math.min(100,te/P.planned*100)}%`}></b></i>
            <p class="fine">${te>P.planned?`Dépassement de ${q(te-P.planned)}.`:`Reste ${q(P.planned-te)}.`}${oe?" Autres pièces comprises.":""}</p>
          </div>
        </footer>
      </section>
    </div>`}var Pl,Ki=Y(()=>{$e();qe();kt();Ee();tt();Ae();ht();Lt();st();Ba();gn();Te();Pl=["m²","ml"]});function Qi({id:t}){let e=ge(),[a,o]=L("ouvertes"),[r,n]=L(t||null),[i,l]=L([]),[c,$]=L(""),d=b=>e.projects.find(y=>y.id===b.projectId),v=e.orders.filter(b=>Cn[a](b)&&`${re[b.itemId].name} ${d(b).title} ${b.po||""} ${Zi(e,b)}`.toLowerCase().includes(c.trim().toLowerCase())),f=et.map(b=>({s:b,lines:v.filter(y=>re[y.itemId].supplier===b.id)})).filter(b=>b.lines.length),p=async(b,y)=>{let x=y.filter(j=>j.status==="a_commander").map(j=>j.id);if(!await mt({title:`Commander chez ${b.name} ?`,text:`${Mt(x.length,"ligne")}, ${U(ae(y.filter(j=>x.includes(j.id)),j=>j.buy))} HT. La date prévue est calculée avec le délai de chaque référence. Démonstration : aucun message n’est envoyé.`,action:"Passer la commande"}))return;let _=hi(x);N(`Bon de commande ${_.result} enregistré`,_.undo)},h=(b,y,x)=>N(x,$n(b.id,y).undo),g=v.filter(b=>i.includes(b.id)&&(b.status==="commandee"||b.status==="expediee")),k=()=>{let b=g.map(y=>$n(y.id,"livree"));N(`${Mt(b.length,"livraison enregistrée","livraisons enregistrées")}`,()=>b[0].undo()),l([])},m=()=>Ot("commandes",["Bon","Fournisseur","Référence","Projet","Quantité","Achat HT","Vente HT","État","Commandé le","Prévu le","Livré le"],v.map(b=>[b.po,et.find(y=>y.id===re[b.itemId].supplier).name,re[b.itemId].name,d(b).title,me(b.qty),Oe(b.buy),Oe(b.sale),b.status,b.orderedAt,b.eta,b.deliveredAt])),u=e.orders.find(b=>b.id===r);return s`
    <div class="view-head"><div><h1>Commandes et livraisons</h1><p>${Mt(e.orders.filter(b=>b.status==="a_commander").length,"ligne")} à commander, ${e.orders.filter(bt).length} en retard, ${e.orders.filter(b=>{var y;return((y=b.issue)==null?void 0:y.status)==="ouvert"}).length} litige ouvert</p></div>
      <div class="row">${g.length?s`<button class="btn" onClick=${k}>Réceptionner ${Mt(g.length,"ligne")}</button>`:null}<button class="btn ghost" onClick=${m}>Exporter</button></div></div>
    <div class="order-sum">
      <p><b>${q(ae(e.orders.filter(Cn.a_commander),b=>b.buy))}</b> à commander</p>
      <p><b>${q(ae(e.orders.filter(Cn.en_cours),b=>b.buy))}</b> en route chez les fournisseurs</p>
      <p><b>${q(ae(v,b=>b.sale-b.buy))}</b> de marge sur les ${v.length} lignes affichées</p>
    </div>
    <div class="toolbar">
      <div class="seg seg-small" role="radiogroup" aria-label="État">${zl.map(([b,y])=>s`<button role="radio" key=${b} aria-checked=${a===b} onClick=${()=>o(b)}>${y}</button>`)}</div>
      <label class="search"><${ne} name="search" /><input type="search" placeholder="Référence, projet ou bon de commande" aria-label="Chercher un achat" value=${c} onInput=${b=>$(b.target.value)} /></label>
    </div>
    ${f.length?null:s`<${we} title="Aucune ligne ici">La validation d’une version par le client ajoute ses références à la liste.<//>`}
    ${f.map(({s:b,lines:y})=>{let x=y.filter(j=>j.status==="a_commander"),_=[...y].sort((j,C)=>(C.orderedAt||"9").localeCompare(j.orderedAt||"9")).slice(0,a==="livree"||a==="toutes"?12:60);return s`<section class="panel supplier" key=${b.id}>
        <header><div><h2>${b.name}</h2><p>${b.contact} · <a href=${"mailto:"+b.email}>${b.email}</a> · ${b.phone}</p></div>
          ${x.length?s`<button class="btn small" onClick=${()=>p(b,y)}>Commander ${Mt(x.length,"ligne")}</button>`:null}</header>
        <table class="grid orders">
          <thead><tr><th>Référence</th><th>Projet</th><th class="r">Quantité</th><th class="r">Achat HT</th><th class="r">Marge</th><th>État</th><th>Livraison</th><th><span class="sr">Actions</span></th></tr></thead>
          <tbody>${_.map(j=>{let C=$t(e,j.itemId),R=bt(j);return s`<tr key=${j.id}>
              <td data-th="Référence"><div class="ref-cell">${j.status==="commandee"||j.status==="expediee"?s`<input type="checkbox" aria-label=${"Sélectionner "+C.name} checked=${i.includes(j.id)} onChange=${()=>l(i.includes(j.id)?i.filter(F=>F!==j.id):[...i,j.id])} />`:null}<${Me} item=${C} size=${42} /><span><b><button type="button" class="link" onClick=${()=>n(j.id)}>${C.name}</button></b><em>${Zi(e,j)}, délai ${C.lead} j${j.po?", "+j.po:""}</em>${j.issue?s`<em class=${j.issue.status==="ouvert"?"bad":""}>${j.issue.status==="ouvert"?"Litige ouvert":"Litige résolu"}</em>`:null}</span></div></td>
              <td data-th="Projet"><a href=${"#/gestion/projets/"+j.projectId}>${d(j).title}</a></td>
              <td data-th="Quantité" class="r">${me(j.qty)} ${C.unit==="pièce"?"u.":C.unit}</td>
              <td data-th="Achat HT" class="r">${U(j.buy)}</td>
              <td data-th="Marge" class="r">${U(j.sale-j.buy)}</td>
              <td data-th="État"><${ye} value=${R?"retard":j.status} /></td>
              <td data-th="Livraison">${j.status==="livree"?D(j.deliveredAt):j.eta?s`<span class=${R?"bad":""}>${D(j.eta)}</span>`:s`<span class="muted">après commande</span>`}</td>
              <td class="actions">
                ${j.status==="commandee"?s`<button class="chip dark" onClick=${()=>h(j,"expediee","Marquée expédiée")}>Expédiée</button>`:null}
                ${j.status==="commandee"||j.status==="expediee"?s`<button class="chip dark" onClick=${()=>h(j,"livree",`Livraison du ${D(T())} enregistrée`)}>Livrée</button>`:null}
                ${j.status==="commandee"?s`<button class="chip" onClick=${()=>h(j,"a_commander","Commande annulée")}>Annuler</button>`:null}
              </td>
            </tr>`})}</tbody>
        </table>
        ${_.length<y.length?s`<p class="fine pad">${y.length-_.length} lignes plus anciennes : affinez la recherche ou exportez.</p>`:null}
      </section>`})}
    ${u?s`<${Dl} db=${e} o=${u} onClose=${()=>{n(null),t&&ee("#/gestion/achats")}} />`:null}`}function Dl({db:t,o:e,onClose:a}){var $;let o=$t(t,e.itemId),r=et.find(d=>d.id===o.supplier),n=t.projects.find(d=>d.id===e.projectId),[i,l]=L(""),c=e.issue;return s`<${Pe} title=${o.name} onClose=${a} wide>
    <div class="order-detail">
      <div>
        <${Me} item=${o} size=${200} />
        <dl class="kv"><div><dt>Projet</dt><dd><a href=${"#/gestion/projets/"+n.id}>${n.title}</a></dd></div><div><dt>Maison</dt><dd>${r.name}</dd></div><div><dt>Contact</dt><dd><a href=${"mailto:"+r.email}>${r.contact}</a> ${r.phone}</dd></div><div><dt>Quantité</dt><dd>${me(e.qty)} ${o.unit}</dd></div><div><dt>Achat HT</dt><dd>${U(e.buy)}</dd></div><div><dt>Vente HT</dt><dd>${U(e.sale)}</dd></div></dl>
      </div>
      <div>
        <h3>Suivi ${e.po||""}</h3>
        <ul class="log">${(e.log||[]).map((d,v)=>s`<li key=${v}><time>${D(d.at)}</time><div><span>${d.text}</span></div></li>`)}${($=e.log)!=null&&$.length?null:s`<li><div><span>Pas encore commandée.</span></div></li>`}</ul>
        ${c?s`<h3 class=${c.status==="ouvert"?"bad":""}>Litige ${c.status==="ouvert"?"en cours":"résolu"}</h3><p>${c.text}</p>
          <ul class="log">${c.log.map((d,v)=>s`<li key=${v}><time>${D(d.at)}</time><div><span>${d.text}</span></div></li>`)}</ul>`:null}
        ${(c==null?void 0:c.status)==="ouvert"||!c&&e.deliveredAt?s`<label class="field"><span class="field-label">${c?"Ajouter au suivi du litige":"Signaler un problème à la livraison"}</span><textarea rows="2" value=${i} onInput=${d=>l(d.target.value)}></textarea></label>
          <div class="row">${c?s`<button class="btn small ghost" disabled=${!i.trim()} onClick=${()=>{N("Suivi ajouté",bn(e.id,i.trim()).undo),l("")}}>Ajouter</button><button class="btn small" onClick=${()=>{N("Litige clos",bn(e.id,i.trim(),!0).undo),l("")}}>Clore le litige</button>`:s`<button class="btn small" disabled=${!i.trim()} onClick=${()=>{N("Litige ouvert",$i(e.id,i.trim()).undo),l("")}}>Ouvrir un litige</button>`}</div>`:null}
      </div>
    </div>
  <//>`}var zl,Zi,Cn,Xi=Y(()=>{$e();qe();kt();Ee();tt();Ae();ht();Te();st();Ct();zl=[["ouvertes","À traiter"],["a_commander","À commander"],["en_cours","En route"],["retard","En retard"],["litiges","Litiges"],["livree","Livrées"],["toutes","Toutes"]],Zi=(t,e)=>{var a;return e.slot==="extra"?"Hors planche":ze((a=t.projects.find(o=>o.id===e.projectId))==null?void 0:a.rooms.find(o=>o.id===e.roomId),e.slot)},Cn={ouvertes:t=>t.status!=="livree",a_commander:t=>t.status==="a_commander",en_cours:t=>t.status==="commandee"||t.status==="expediee",retard:bt,litiges:t=>!!t.issue,livree:t=>t.status==="livree",toutes:()=>!0}});function Yi({id:t}){let e=ge(),a=be(qt(T()),-14),o=84,r=v=>ct(a,v)/o*100,n=e.lots.filter(v=>v.end>=a&&v.start<=be(a,o)),i=e.artisans.find(v=>v.id===t)||e.artisans[0],l=e.lots.filter(v=>v.artisanId===i.id).sort((v,f)=>f.start.localeCompare(v.start)),[c,$]=Nl(i),d=()=>{let v=H(f=>{f.artisans.find(p=>p.id===i.id).insurance=be(T(),365)});N("Attestation enregistrée, valable un an",v.undo)};return s`
    <div class="view-head"><div><h1>Artisans</h1><p>${e.artisans.length} partenaires, ${n.filter(v=>v.start<=T()&&v.end>=T()).length} interventions en cours</p></div></div>
    <section class="panel pad">
      <h2>Qui est où, sur douze semaines</h2>
      <div class="gantt wide">
        <div class="gantt-row head"><span></span><div class="gantt-track">${Array.from({length:12},(v,f)=>s`<b key=${f} style=${`left:${f*7/o*100}%`}>${D(be(a,f*7)).replace(/^\S+\s/,"")}</b>`)}</div></div>
        ${e.artisans.map(v=>s`<div class=${"gantt-row"+(v.id===i.id?" on":"")} key=${v.id}>
          <a href=${"#/gestion/artisans/"+v.id}><b>${v.name}</b><span>${v.trade}</span></a>
          <div class="gantt-track">${n.filter(f=>f.artisanId===v.id).map(f=>{var p;return s`<i key=${f.id} class=${f.end<T()?"done":f.start<=T()?"now":""} style=${`left:${Math.max(0,r(f.start))}%;width:${Math.max(1.2,Math.min(100,r(be(f.end,1)))-Math.max(0,r(f.start)))}%`} title=${`${(p=nt(e,f.projectId))==null?void 0:p.title} : ${f.label}, ${D(f.start)} au ${D(f.end)}`} onClick=${()=>ee(`#/gestion/projets/${f.projectId}/chantier`)}></i>`})}
            <u style=${`left:${r(T())}%`} aria-hidden="true"></u></div>
        </div>`)}
      </div>
    </section>
    <div class="file-grid">
      <section class="panel pad">
        <header class="pad-head"><h2>Interventions de ${i.name}</h2></header>
        <ul class="log">${l.map(v=>{var f;return s`<li key=${v.id}><time>${D(v.start)} ${v.start.slice(0,4)}</time><div><b><a href=${`#/gestion/projets/${v.projectId}/chantier`}>${(f=nt(e,v.projectId))==null?void 0:f.title}</a></b><span>${v.label}, jusqu’au ${D(v.end)}</span></div><${ye} value=${v.end<T()?"livree":v.start<=T()?"commandee":"brouillon"} label=${v.end<T()?"Faite":v.start<=T()?"En cours":"Prévue"} /></li>`})}</ul>
      </section>
      <aside class="file-side"><section class="panel pad">
        <h2>${i.name}</h2><p class="muted">${i.trade}</p>
        <dl class="kv"><div><dt>Téléphone</dt><dd><a href=${"tel:"+i.phone.replace(/\s/g,"")}>${i.phone}</a></dd></div><div><dt>Courriel</dt><dd><a href=${"mailto:"+i.email}>${i.email}</a></dd></div><div><dt>Taux horaire</dt><dd>${q(i.rate)}</dd></div><div><dt>Décennale</dt><dd class=${c}>${D(i.insurance)} ${i.insurance.slice(0,4)}</dd></div></dl>
        <p class=${c}>${$}</p>
        ${c!=="good"?s`<button class="btn small" onClick=${d}>Attestation reçue</button>`:null}
        <h3>Ce qu’on sait</h3><p>${i.note}</p>
      </section></aside>
    </div>`}var Nl,es=Y(()=>{$e();qe();Ae();Te();Ct();Nl=t=>t.insurance<T()?["bad","Décennale expirée"]:t.insurance<be(T(),45)?["warm","Décennale bientôt échue"]:["good","Assurance à jour"]});function ts(){let t=ge(),[e,a]=L(qt(T())),[o,r]=L(null),[n,i]=L(null),[l,c]=L(""),$=Array.from({length:6},(m,u)=>be(e,u)),d=m=>{var u;return((u=t.clients.find(b=>{var y;return b.id===((y=t.projects.find(x=>x.id===m.projectId))==null?void 0:y.clientId)}))==null?void 0:u.name)||m.title||""},v=m=>t.appointments.filter(u=>u.date===m&&(!l||u.who===l)).sort((u,b)=>u.start-b.start),f=m=>`left:${l?0:Le.findIndex(u=>u.id===m.who)/Le.length*100}%;width:${l?100:100/Le.length}%;--c:${Sa(m.who).color};`,p=m=>t.settings.leaves.filter(u=>m>=u.from&&m<=u.to),h=(m,u,b)=>{let y=t.appointments.find(_=>_.id===m),x=Mo({...y,date:u,start:b});if(x.clash)return N(`Créneau occupé : ${La[x.clash.type].toLowerCase()} à ${Ce(x.clash.start)}.`);N(`Déplacé au ${D(u)} à ${Ce(b)}`,x.undo)},g=(m,u)=>{m.preventDefault(),i(null);let[b,y]=m.dataTransfer.getData("text/plain").split("|"),x=m.clientY-m.currentTarget.getBoundingClientRect().top-Number(y||0),_=Math.max(Zt,Math.min(zo-30,Zt+Math.round(x/fa*2)*30));h(b,u,_)},k=(m,u=600)=>r({type:"visite",who:l||"ar",projectId:"",title:"",date:m,start:u,duration:60,place:"",report:""});return s`
    <div class="view-head"><h1>Agenda</h1>
      <div class="row">
        <button class="icon-btn" aria-label="Semaine précédente" onClick=${()=>a(be(e,-7))}><${ne} name="left" /></button>
        <button class="btn ghost small" onClick=${()=>a(qt(T()))}>Cette semaine</button>
        <button class="icon-btn" aria-label="Semaine suivante" onClick=${()=>a(be(e,7))}><${ne} name="right" /></button>
        <button class="btn" onClick=${()=>k($.find(m=>m>=T())||$[0])}><${ne} name="plus" /> Rendez-vous</button>
      </div>
    </div>
    <div class="toolbar"><p class="week-label">Semaine du ${nn(e)} au ${nn($[5])}</p>
      <div class="seg seg-small" role="radiogroup" aria-label="Personne"><button role="radio" aria-checked=${!l} onClick=${()=>c("")}>Toute l’équipe</button>${Le.map(m=>s`<button role="radio" key=${m.id} aria-checked=${l===m.id} onClick=${()=>c(m.id)}><${Fe} id=${m.id} name /></button>`)}</div></div>

    <div class="week panel">
      <div class="week-hours" aria-hidden="true">${Array.from({length:(zo-Zt)/60},(m,u)=>s`<span key=${u} style=${`height:${fa}px`}>${Zt/60+u} h</span>`)}</div>
      ${$.map(m=>s`<div class=${"week-day"+(m===T()?" is-today":"")+(Ut(m)&&new Date(m+"T12:00").getDay()!==6?" closed":"")} key=${m}>
        <h2>${D(m)}${Ut(m)&&new Date(m+"T12:00").getDay()!==6?s`<em>Férié</em>`:null}${p(m).map(u=>s`<em key=${u.who}>${Sa(u.who).name.split(" ")[0]} : ${u.label.toLowerCase()}</em>`)}</h2>
        <div class=${"week-col"+(n===m?" over":"")} style=${`height:${(zo-Zt)/60*fa}px;--px:${fa}px`}
          onDragOver=${u=>{u.preventDefault(),i(m)}} onDragLeave=${()=>i(null)} onDrop=${u=>g(u,m)}
          onClick=${u=>{if(u.target!==u.currentTarget)return;let b=u.clientY-u.currentTarget.getBoundingClientRect().top;k(m,Zt+Math.floor(b/fa*2)*30)}}>
          ${v(m).map(u=>s`<button key=${u.id} class=${"event t-"+u.type+(u.status==="a_confirmer"?" pending":"")} draggable="true"
            style=${`${f(u)}top:${(u.start-Zt)/60*fa}px;height:${u.duration/60*fa-2}px`}
            onDragStart=${b=>b.dataTransfer.setData("text/plain",`${u.id}|${b.offsetY}`)} onClick=${()=>r({...u,projectId:u.projectId||""})}>
            <b>${Ce(u.start)} ${La[u.type]}</b><span>${d(u)}</span></button>`)}
        </div>
      </div>`)}
    </div>

    <div class="week-list">
      ${$.map(m=>s`<section key=${m} class="panel">
        <header><h2>${Re(m)}</h2><button class="icon-btn" aria-label=${"Ajouter le "+Re(m)} onClick=${()=>k(m)}><${ne} name="plus" /></button></header>
        ${v(m).length?s`<ul>${v(m).map(u=>s`<li key=${u.id}><button onClick=${()=>r({...u,projectId:u.projectId||""})}><time>${Ce(u.start)}</time><div><b>${La[u.type]}, ${d(u)}</b><span>${Sa(u.who).name} · ${u.place}</span></div>${u.status==="a_confirmer"?s`<${ye} value="a_confirmer" />`:null}</button></li>`)}</ul>`:s`<p class="muted">Libre.</p>`}
      </section>`)}
    </div>
    ${o?s`<${Ol} db=${t} value=${o} onClose=${()=>r(null)} onSaved=${m=>a(qt(m))} />`:null}`}function Ol({db:t,value:e,onClose:a,onSaved:o}){let[r,n]=L(""),i=Ke({...e},{date:De("la date"),title:(v,f)=>f.projectId||String(v||"").trim()?"":"Un titre, ou un projet lié.",place:De("le lieu")}),l=v=>{if(v.preventDefault(),!i.check())return;let f=i.v,p=Mo({...f,start:Number(f.start),duration:Number(f.duration),projectId:f.projectId||null,title:f.title.trim(),place:f.place.trim()});if(p.clash)return n(`Chevauche « ${La[p.clash.type]} » de ${Sa(p.clash.who).name}, de ${Ce(p.clash.start)} à ${Ce(p.clash.start+p.clash.duration)}. Choisissez une autre heure.`);N(e.id?"Rendez-vous mis à jour":"Rendez-vous ajouté",p.undo),o(f.date),a()},c=async()=>{if(!await mt({title:"Supprimer ce rendez-vous ?",text:`${La[e.type]} du ${D(e.date)} à ${Ce(e.start)}.`}))return;let v=H(f=>{f.appointments=f.appointments.filter(p=>p.id!==e.id)});N("Rendez-vous supprimé",v.undo),a()},$=()=>{let v=H(f=>{f.appointments.find(p=>p.id===e.id).status="confirme"});N("Rendez-vous confirmé",v.undo),a()},d=Array.from({length:(zo-Zt)/30},(v,f)=>Zt+f*30);return s`<${Pe} title=${e.id?"Rendez-vous":"Nouveau rendez-vous"} onClose=${a}>
    <form onSubmit=${l} novalidate onInput=${()=>n("")}>
      <div class="fields">
        <${G} label="Avec" wide><${de} ...${i.bind("who")}>${Le.map(v=>s`<option value=${v.id} key=${v.id}>${v.name}</option>`)}<//><//>
        <${G} label="Nature"><${de} ...${i.bind("type")}>${Object.entries(La).map(([v,f])=>s`<option value=${v} key=${v}>${f}</option>`)}<//><//>
        <${G} label="Projet"><${de} ...${i.bind("projectId")}><option value="">Aucun</option>${t.projects.map(v=>s`<option value=${v.id} key=${v.id}>${v.title}</option>`)}<//><//>
        <${G} label="Titre" error=${i.errors.title} wide><input type="text" ...${i.bind("title")} /><//>
        <${G} label="Date" error=${i.errors.date}><input type="date" ...${i.bind("date")} /><//>
        <${G} label="Début"><${de} ...${i.bind("start")}>${d.map(v=>s`<option value=${v} key=${v}>${Ce(v)}</option>`)}<//><//>
        <${G} label="Durée"><${de} ...${i.bind("duration")}>${[30,60,90,120,180].map(v=>s`<option value=${v} key=${v}>${v<60?v+" min":Ce(v)}</option>`)}<//><//>
        <${G} label="Lieu" error=${i.errors.place} wide><input type="text" ...${i.bind("place")} /><//>
        ${e.id?s`<${G} label=${e.date<=T()?"Compte rendu, lisible par le client":"Préparation"} wide><textarea rows="3" ...${i.bind(e.date<=T()?"report":"prep")}></textarea><//>`:null}
      </div>
      ${r?s`<p class="field-error" role="alert">${r}</p>`:null}
      <div class="modal-actions">
        ${e.id?s`<button type="button" class="btn ghost danger-text" onClick=${c}>Supprimer</button>`:null}
        ${e.status==="a_confirmer"?s`<button type="button" class="btn ghost" onClick=${$}>Confirmer</button>`:null}
        <button type="button" class="btn ghost" onClick=${a}>Annuler</button>
        <button class="btn" type="submit">Enregistrer</button>
      </div>
    </form>
  <//>`}var La,Zt,zo,fa,as=Y(()=>{$e();qe();kt();Ae();Te();Tt();Ct();La={decouverte:"Découverte",visite:"Visite",presentation:"Présentation",chantier:"Chantier",livraison:"Livraison",reception:"Réception",autre:"Studio"},Zt=480,zo=1140,fa=56});function os({id:t}){var le;let e=ge(),[a,o]=L(t||null),[r,n]=L(24),[i,l]=L(((le=e.docs.find(A=>A.id===t))==null?void 0:le.kind)||"facture"),[c,$]=L(""),[d,v]=L(""),[f,p]=L(null),[h,g]=L(null),[k,m]=L("virement"),u=A=>e.projects.find(P=>P.id===A.projectId),b=A=>{var P;return((P=e.clients.find(J=>{var oe;return J.id===((oe=u(A))==null?void 0:oe.clientId)}))==null?void 0:P.name)||""},y=A=>Qe(A)?"retard":A.status,x=e.docs.filter(A=>A.kind===i&&(!c||y(A)===c)&&`${A.number} ${A.title} ${b(A)}`.toLowerCase().includes(d.trim().toLowerCase())).sort((A,P)=>P.date.localeCompare(A.date)||P.number.localeCompare(A.number)),_=T().slice(0,4),j=e.docs.find(A=>A.id===a),C=j&&Ca(e,e.projects.find(A=>A.id===j.projectId),!1).find(A=>A.key===j.id),R=A=>{let P=e.clients.find(te=>te.id===u(A).clientId),J=e.templates.find(te=>te.id==="t4").body.replace("{prénom}",P.name.replace(/^(Cabinet|Famille|Maison)\s+/,"").split(" ")[0]).replace("une facture",`la facture ${A.number}, ${U(Se(A))},`).replace(/\n/g," "),oe=ka(A.projectId,"studio",J,null,"Factures");N(`Relance envoyée dans l’espace de ${P.name}`,oe.undo)},F=()=>Ot("honoraires",["Numéro","Type","Client","Objet","Date","Échéance","HT","TVA","TTC","Réglé","Reste dû","État"],x.map(A=>{let P=ot(A);return[A.number,A.kind,b(A),A.title,A.date,A.due,Oe(P.ht),Oe(P.tva),Oe(P.ttc),Oe(Pt(A)),Oe(Se(A)),y(A)]})),Z=A=>ae(A,P=>ot(P).ttc),he=e.docs.filter(A=>A.kind==="facture"),ve=A=>{let P=H(J=>{let oe=J.docs.find(te=>te.id===A.id);oe.status=A.kind==="devis"?"envoye":"envoyee",Ne(J,A.projectId,`${A.kind==="devis"?"Devis":"Facture"} ${A.number} mis à disposition du client`)});N(`${A.number} visible dans l’espace client`,P.undo)},S=A=>{let P=H(J=>{let oe=Da(J,"facture");return J.docs.push({id:ke(J,"d"),kind:"facture",number:oe,projectId:A.projectId,title:`Acompte 40 % sur ${A.number}`,date:T(),due:be(T(),J.settings.paymentDays),payments:[],lines:[{label:`Acompte sur ${A.title.toLowerCase()}`,amount:Math.round(ot(A).ht*.4)}],status:"brouillon",paidAt:null,from:A.id}),oe});N(`Facture ${P.result} préparée`,P.undo),l("facture"),$("")},M=async A=>{await mt({title:`Supprimer ${A.number} ?`,text:"Ce brouillon sera retiré. Vous pourrez annuler juste après."})&&N("Brouillon supprimé",H(P=>{P.docs=P.docs.filter(J=>J.id!==A.id)}).undo)};return s`
    <div class="view-head"><div><h1>Honoraires</h1><p>${q(ae(he.flatMap(A=>A.payments||[]).filter(A=>A.date.startsWith(_)),A=>A.amount))} encaissés en ${_}</p></div>
      <div class="row"><button class="btn ghost" onClick=${F}>Exporter</button><button class="btn" onClick=${()=>p({})}><${ne} name="plus" /> ${i==="devis"?"Nouveau devis":"Nouvelle facture"}</button></div></div>
    <div class="order-sum">
      <p><b>${q(ae(he,Se))}</b> à encaisser</p>
      <p class=${he.some(Qe)?"bad":""}><b>${q(ae(he.filter(Qe),Se))}</b> en retard</p>
      <p><b>${q(Z(e.docs.filter(A=>A.status==="envoye")))}</b> de devis en attente d’accord</p>
    </div>
    <div class="toolbar">
      <div class="seg seg-small" role="radiogroup" aria-label="Type">${[["facture","Factures"],["devis","Devis"]].map(([A,P])=>s`<button role="radio" key=${A} aria-checked=${i===A} onClick=${()=>{l(A),$("")}}>${P}</button>`)}</div>
      <${de} aria-label="État" value=${c} onChange=${A=>$(A.target.value)}>
        <option value="">Tous les états</option>
        ${(i==="devis"?[["brouillon","Brouillon"],["envoye","Envoyé"],["accepte","Accepté"],["refuse","Refusé"]]:[["brouillon","Brouillon"],["envoyee","Envoyée"],["retard","En retard"],["payee","Payée"]]).map(([A,P])=>s`<option value=${A} key=${A}>${P}</option>`)}
      <//>
      <label class="search"><${ne} name="search" /><input type="search" placeholder="Numéro, objet ou client" aria-label="Chercher un document" value=${d} onInput=${A=>v(A.target.value)} /></label>
    </div>
    ${x.length?s`<div class="panel table-wrap"><table class="grid">
      <thead><tr><th>Numéro</th><th>Client</th><th>Objet</th><th>Date</th><th>Échéance</th><th class="r">HT</th><th class="r">TTC</th><th>État</th><th><span class="sr">Actions</span></th></tr></thead>
      <tbody>${x.slice(0,r).map(A=>s`<tr key=${A.id}>
        <td data-th="Numéro"><button type="button" class="link" onClick=${()=>o(A.id)}>${A.number}</button></td>
        <td data-th="Client"><a href=${"#/gestion/projets/"+A.projectId}>${b(A)}</a></td>
        <td data-th="Objet">${A.title}</td>
        <td data-th="Date">${D(A.date)}</td>
        <td data-th="Échéance">${A.status==="payee"?`réglée ${D(A.paidAt)}`:D(A.due)}${A.kind==="facture"&&Pt(A)&&Se(A)?s`<br /><small>reste ${U(Se(A))}</small>`:null}</td>
        <td data-th="HT" class="r">${U(ot(A).ht)}</td>
        <td data-th="TTC" class="r"><b>${U(ot(A).ttc)}</b></td>
        <td data-th="État"><${ye} value=${y(A)} /></td>
        <td class="actions">
          ${A.status==="brouillon"?s`<button class="chip dark" onClick=${()=>ve(A)}>Envoyer</button><button class="chip" onClick=${()=>p(A)}>Modifier</button><button class="chip" onClick=${()=>M(A)}>Supprimer</button>`:null}
          ${A.status==="envoye"?s`<button class="chip dark" onClick=${()=>N(`${A.number} accepté`,Wa(A.id,!0,"studio").undo)}>Accord reçu</button>`:null}
          ${A.status==="accepte"&&!e.docs.some(P=>P.from===A.id)&&!e.docs.some(P=>P.projectId===A.projectId&&P.kind==="facture")?s`<button class="chip dark" onClick=${()=>S(A)}>Facturer 40 %</button>`:null}
          ${A.status==="envoyee"?s`<button class="chip dark" onClick=${()=>g(A)}>Encaisser</button>`:null}
          ${Qe(A)?s`<button class="chip" onClick=${()=>R(A)}>Relancer</button>`:null}
        </td>
      </tr>`)}</tbody>
    </table>${x.length>r?s`<p class="pad"><button type="button" class="btn ghost small" onClick=${()=>n(r+24)}>Voir les ${x.length-r} plus anciens</button></p>`:null}</div>`:s`<${we} title="Aucun document">Aucun ${i==="devis"?"devis":"document"} ne correspond à ce filtre.<//>`}
    ${f?s`<${Hl} db=${e} doc=${f} kind=${f.kind||i} onClose=${()=>p(null)} />`:null}
    ${C?s`<${wa} db=${e} project=${e.projects.find(A=>A.id===j.projectId)} piece=${C} onClose=${()=>o(null)} />`:null}
    ${h?s`<${Pe} title=${"Encaisser "+h.number} onClose=${()=>g(null)}>
      <p class="big">${U(Se(h))}</p>
      <p class="simulated">Enregistrement d’un règlement de démonstration : aucun argent ne circule.</p>
      <${G} label="Moyen de paiement"><${de} value=${k} onChange=${A=>m(A.target.value)}>${Object.entries(Bl).map(([A,P])=>s`<option value=${A} key=${A}>${P}</option>`)}<//><//>
      <div class="modal-actions"><button class="btn ghost" onClick=${()=>g(null)}>Annuler</button><button class="btn" onClick=${()=>{let A=Io(h.id,k);g(null),N("Règlement enregistré",A.undo)}}>Marquer comme payée</button></div>
    <//>`:null}`}function Hl({db:t,doc:e,kind:a,onClose:o}){var p;let[r,n]=L(()=>(e.lines||[{label:"",amount:0}]).map(h=>({label:h.label,amount:h.amount?String(h.amount/100):""}))),[i,l]=L(""),c=Ke({projectId:e.projectId||((p=t.projects[0])==null?void 0:p.id),title:e.title||"",due:e.due||be(T(),a==="devis"?30:15)},{projectId:De("le projet"),title:De("l’objet"),due:De("l’échéance")}),$=r.reduce((h,g)=>h+Math.round((Number(g.amount)||0)*100),0),d=(h,g,k)=>{n(m=>m.map((u,b)=>b===h?{...u,[g]:k}:u)),l("")},v=()=>{let h=t.projects.find(m=>m.id===c.v.projectId),g=t.boards.find(m=>m.projectId===h.id&&m.status==="validee")||t.boards.find(m=>m.projectId===h.id&&m.status==="envoyee");if(!g)return N("Aucune version envoyée ou validée sur ce projet.");let k=He(t,g,Ze(h,g.roomId)).ht;n([{label:`Acompte de 50 % sur la version ${g.name}`,amount:String(Math.round(k/2)/100)}]),c.v.title||c.setV(m=>({...m,title:"Acompte fournitures 50 %"}))},f=h=>{h.preventDefault();let g=c.check(),k=r.filter(u=>u.label.trim()||u.amount);if(!k.length||k.some(u=>!u.label.trim()||!(Number(u.amount)>0))){l("Chaque ligne a un libellé et un montant positif.");return}if(!g)return;let m=H(u=>{let b={projectId:c.v.projectId,title:c.v.title.trim(),due:c.v.due,lines:k.map(y=>({label:y.label.trim(),amount:Math.round(Number(y.amount)*100)}))};e.id?Object.assign(u.docs.find(y=>y.id===e.id),b):u.docs.push({id:ke(u,"d"),kind:a,number:Da(u,a),date:T(),status:"brouillon",paidAt:null,payments:[],...b})});N(e.id?"Document mis à jour":"Brouillon créé",m.undo),o()};return s`<${Pe} title=${e.id?e.number:a==="devis"?"Nouveau devis":"Nouvelle facture"} onClose=${o} wide>
    <form onSubmit=${f} novalidate>
      <div class="fields">
        <${G} label="Projet" error=${c.errors.projectId}><${de} ...${c.bind("projectId")}>${t.projects.map(h=>s`<option value=${h.id} key=${h.id}>${h.title}</option>`)}<//><//>
        <${G} label="Échéance" error=${c.errors.due}><input type="date" ...${c.bind("due")} /><//>
        <${G} label="Objet" error=${c.errors.title} wide><input type="text" ...${c.bind("title")} /><//>
      </div>
      <fieldset class="doc-lines"><legend>Lignes, hors taxes</legend>
        ${r.map((h,g)=>s`<div key=${g}>
          <input type="text" aria-label=${`Libellé de la ligne ${g+1}`} placeholder="Libellé" value=${h.label} onInput=${k=>d(g,"label",k.target.value)} />
          <input type="number" step="0.01" min="0" aria-label=${`Montant HT de la ligne ${g+1}`} placeholder="€ HT" value=${h.amount} onInput=${k=>d(g,"amount",k.target.value)} />
          <button type="button" class="icon-btn" aria-label=${`Retirer la ligne ${g+1}`} disabled=${r.length===1} onClick=${()=>n(r.filter((k,m)=>m!==g))}><${ne} name="trash" /></button>
        </div>`)}
        <div class="row"><button type="button" class="chip dark" onClick=${()=>n([...r,{label:"",amount:""}])}>Ajouter une ligne</button>
          ${a==="facture"?s`<button type="button" class="chip" onClick=${v}>Acompte depuis la planche</button>`:null}</div>
        ${i?s`<p class="field-error" role="alert">${i}</p>`:null}
      </fieldset>
      <dl class="doc-total"><div><dt>Total HT</dt><dd>${U($)}</dd></div><div><dt>TVA 20 %</dt><dd>${U(Math.round($*.2))}</dd></div><div class="grand"><dt>Total TTC</dt><dd>${U($+Math.round($*.2))}</dd></div></dl>
      <div class="modal-actions"><button type="button" class="btn ghost" onClick=${o}>Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  <//>`}var Bl,ns=Y(()=>{$e();qe();kt();Ee();kt();Za();Ct();Ae();Te();Bl={virement:"virement",carte:"carte",chèque:"chèque"}});function is({id:t}){var d;let e=ge(),[a,o]=L(t?et.some(v=>v.id===t)?"maisons":"refs":"matieres"),[r,n]=L(""),[i,l]=L(((d=re[t])==null?void 0:d.name)||""),[c,$]=L(null);return s`
    <div class="view-head"><div><h1>Bibliothèque</h1><p>${Object.keys(ia).length} matières, ${At.length} références, ${et.length} maisons</p></div></div>
    <${ja} label="Bibliothèque" tab=${a} onTab=${o} tabs=${[["matieres","Matières"],["refs","Références et prix"],["maisons","Fournisseurs"]]} />
    ${a==="matieres"?s`<${Vl} db=${e} />`:a==="maisons"?s`<${Ul} db=${e} id=${t} />`:s`<${Gl} db=${e} supplier=${r} setSupplier=${n} q=${i} setQ=${l} onEdit=${$} />`}
    ${c?s`<${Wl} item=${c} onClose=${()=>$(null)} />`:null}`}function Vl({db:t}){let[e,a]=L("bois"),[o,r]=L("jour"),[n,i]=L(null),l=rs.find(v=>v[0]===e)[2],c=Object.entries(ia).filter(([,v])=>l.includes(v[0])).map(([v,f])=>{var k,m;let[p,h]=v.split(":"),g=At.filter(u=>u.matter?u.matter===v:p!=="x"&&u.slot===p&&u.look===h&&!u.matter);return{key:v,spec:f,items:g,name:p==="x"?Fl[h]:((m=(k=rt[p])==null?void 0:k[h])==null?void 0:m.name)||h}}),$=v=>t.projects.filter(f=>t.boards.some(p=>p.projectId===f.id&&p.status!=="ecartee"&&v.some(h=>Object.values(p.items).includes(h.id)))),d=c.find(v=>v.key===n);return s`
    <div class="toolbar"><div class="seg seg-small" role="radiogroup" aria-label="Famille">${rs.map(([v,f])=>s`<button role="radio" key=${v} aria-checked=${e===v} onClick=${()=>a(v)}>${f}</button>`)}</div><${pa} mood=${o} onMood=${r} /></div>
    <ul class=${"wall wall-"+o}>${c.map(v=>{var f;return s`<li key=${v.key}><button type="button" onClick=${()=>i(v.key)}>
      <span style=${`background-image:url(${Ra(v.spec,420,320,ra(v.key.split(":")[1]),o)})`}></span><b>${v.name}</b><em>${((f=Ge[v.spec[0]])==null?void 0:f.name)||""}${v.items.length?` · ${v.items.length} réf.`:" · échantillon d’atelier"}</em></button></li>`})}</ul>
    ${d?s`<${Pe} title=${d.name} onClose=${()=>i(null)} wide>
      <div class="order-detail">
        <div><span class="wall-big" style=${`background-image:url(${Ra(d.spec,560,420,ra(d.key.split(":")[1]),o)})`}></span><${pa} mood=${o} onMood=${r} /></div>
        <div><h3>Entretien</h3><p>${Ge[d.spec[0]].daily} ${Ge[d.spec[0]].weekly}</p><p><b>À éviter :</b> ${Ge[d.spec[0]].never}</p>
          <h3>Références</h3>${d.items.length?s`<ul class="pick-list">${d.items.map(v=>{let f=$t(t,v.id);return s`<li key=${v.id}><div><b>${v.name}</b><span>${et.find(p=>p.id===v.supplier).name} · ${f.lead} j</span></div><strong>${q(f.sale)}${v.unit==="pièce"?"":" / "+v.unit}</strong></li>`})}</ul>`:s`<p class="muted">Pas encore au catalogue : échantillon conservé à l’atelier.</p>`}
          <h3>Dossiers qui l’emploient</h3>${$(d.items).length?s`<ul class="versions">${$(d.items).slice(0,6).map(v=>s`<li key=${v.id}><a href=${"#/gestion/projets/"+v.id}><b>${v.title}</b></a></li>`)}</ul>`:s`<p class="muted">Aucun pour l’instant.</p>`}</div>
      </div>
    <//>`:null}`}function Ul({db:t,id:e}){let[a,o]=L(et.some(d=>d.id===e)?e:et[0].id),r=et.find(d=>d.id===a),n=qr[r.id],i=t.orders.filter(d=>re[d.itemId].supplier===r.id),l=i.filter(d=>d.deliveredAt&&d.eta),c=l.length?Math.round(l.filter(d=>d.deliveredAt<=d.eta).length/l.length*100):100,$=At.filter(d=>d.supplier===r.id).map(d=>$t(t,d.id));return s`<div class="split-view">
    <ul class="split-list panel">${et.map(d=>{let v=t.orders.filter(f=>re[f.itemId].supplier===d.id&&f.status!=="livree");return s`<li key=${d.id}><button type="button" aria-current=${d.id===r.id?"true":null} onClick=${()=>o(d.id)}><b>${d.name}</b><span>${d.contact}</span><em>${v.length?`${v.length} en cours`:""}${v.some(bt)?" · retard":""}</em></button></li>`})}</ul>
    <article class="split-detail panel pad">
      <header class="person"><div><h2>${r.name}</h2><p>${r.contact} · <a href=${"mailto:"+r.email}>${r.email}</a> · ${r.phone}</p></div></header>
      <dl class="file-figures"><div><dt>Remise professionnelle</dt><dd>${n.discount} %</dd></div><div><dt>Achats cumulés HT</dt><dd>${q(ae(i,d=>d.buy))}</dd></div><div><dt>Livré à l’heure</dt><dd>${c} %</dd></div><div><dt>Litiges</dt><dd>${i.filter(d=>d.issue).length}</dd></div></dl>
      <p><b>Règlement :</b> ${n.payment}. ${n.note}</p>
      <h3>Références</h3>
      <ul class="pick-list">${$.map(d=>s`<li key=${d.id}><${Me} item=${d} size=${40} /><div><b>${d.name}</b><span>${wn(d)} · ${d.lead} j</span></div><strong>${U(d.buy)}</strong></li>`)}</ul>
      <h3>Commandes ouvertes</h3>
      <ul class="versions">${i.filter(d=>d.status!=="livree").map(d=>s`<li key=${d.id}><a href=${"#/gestion/achats/"+d.id}><b>${re[d.itemId].name}</b><span>${d.eta?D(d.eta):"à commander"}</span></a></li>`)}</ul>
    </article>
  </div>`}function Gl({db:t,supplier:e,setSupplier:a,q:o,setQ:r,onEdit:n}){let i=At.map(l=>$t(t,l.id)).filter(l=>(!e||l.supplier===e)&&`${l.name} ${wn(l)}`.toLowerCase().includes(o.trim().toLowerCase()));return s`
    <div class="toolbar">
      <${de} aria-label="Fournisseur" value=${e} onChange=${l=>a(l.target.value)}><option value="">Tous les fournisseurs</option>${et.map(l=>s`<option value=${l.id} key=${l.id}>${l.name}</option>`)}<//>
      <label class="search"><${ne} name="search" /><input type="search" placeholder="Matière, meuble ou poste" aria-label="Chercher une référence" value=${o} onInput=${l=>r(l.target.value)} /></label>
    </div>
    ${i.length?s`<div class="panel table-wrap"><table class="grid">
      <thead><tr><th>Référence</th><th>Fournisseur</th><th class="r">Achat HT</th><th class="r">Vente HT</th><th class="r">Marge</th><th class="r">Délai</th><th><span class="sr">Actions</span></th></tr></thead>
      <tbody>${i.map(l=>s`<tr key=${l.id}>
        <td data-th="Référence"><div class="ref-cell"><${Me} item=${l} size=${42} /><span><b>${l.name}</b><em>${wn(l)}${l.unit==="pièce"?"":", au "+l.unit}</em></span></div></td>
        <td data-th="Fournisseur">${et.find(c=>c.id===l.supplier).name}</td>
        <td data-th="Achat HT" class="r">${U(l.buy)}</td>
        <td data-th="Vente HT" class="r">${U(l.sale)}</td>
        <td data-th="Marge" class="r">${Math.round((l.sale-l.buy)/l.sale*100)} %</td>
        <td data-th="Délai" class="r">${l.lead} j</td>
        <td class="actions"><button class="chip" onClick=${()=>n(l)}>Modifier</button></td>
      </tr>`)}</tbody>
    </table></div>`:s`<${we} title="Aucune référence ne correspond" />`}`}function Wl({item:t,onClose:e}){let a=Ke({buy:t.buy/100,sale:t.sale/100,lead:t.lead},{buy:r=>Number(r)>0?"":"Montant positif.",sale:(r,n)=>Number(r)>=Number(n.buy)?"":"La vente ne peut pas être sous le prix d’achat.",lead:r=>Number.isInteger(Number(r))&&Number(r)>=0&&Number(r)<366?"":"Jours entiers, moins d’un an."}),o=r=>{if(r.preventDefault(),!a.check())return;let n=a.v,i=H(l=>{l.prices[t.id]={buy:Math.round(Number(n.buy)*100),sale:Math.round(Number(n.sale)*100),lead:Number(n.lead)}});N("Référence mise à jour, planches recalculées",i.undo),e()};return s`<${Pe} title=${t.name} onClose=${e}>
    <form onSubmit=${o} novalidate>
      <div class="fields">
        <${G} label="Prix d’achat HT (€)" error=${a.errors.buy}><input type="number" step="0.01" ...${a.bind("buy")} /><//>
        <${G} label="Prix de vente HT (€)" error=${a.errors.sale}><input type="number" step="0.01" ...${a.bind("sale")} /><//>
        <${G} label="Délai de livraison (jours)" error=${a.errors.lead} wide><input type="number" ...${a.bind("lead")} /><//>
      </div>
      <p class="fine">Les achats déjà validés gardent leur montant.</p>
      <div class="modal-actions"><button type="button" class="btn ghost" onClick=${e}>Annuler</button><button class="btn" type="submit">Enregistrer</button></div>
    </form>
  <//>`}var wn,rs,Fl,ss=Y(()=>{$e();qe();tt();Ee();Ae();St();Pa();ho();Ba();st();Ct();Te();wn=t=>it[t.slot]||"Hors planche",rs=[["bois","Bois",[0,1,13]],["pierre","Pierre et terre",[2,3,4,12,19,20]],["mur","Enduits et peintures",[5,6]],["textile","Textiles et cuirs",[7,8,9,10,11,14,15,16,21]],["metal","Métal et papier",[17,18]]],Fl={zelligeVert:"Zellige vert",zelligeBlanc:"Zellige blanc",zelligeTerre:"Zellige terre cuite",zelligeBleu:"Zellige bleu",carraraBlanc:"Marbre blanc",marbreRouge:"Marbre rouge",ardoise:"Ardoise",quartzite:"Quartzite",laiton:"Laiton brossé",inox:"Inox",bronze:"Bronze patiné",acierNoir:"Acier noir",cheneBlanchi:"Chêne blanchi",frene:"Frêne",cannage:"Cannage",papierRiz:"Papier de riz",grisRose:"Enduit gris rosé",badigeonVert:"Badigeon vert d’eau",laqueLait:"Laque lait",laqueSang:"Laque sang-de-bœuf",linBleu:"Lin bleu",linLait:"Lin lait",drapOcre:"Drap ocre",laineGrise:"Laine grise",gresIvoire:"Grès ivoire",gresNoir:"Grès noir",veloursPrune:"Velours prune",cuirNaturel:"Cuir naturel"}});function ls(){let t=ge(),e=ko(t),[a,o]=L(null),[r,n]=L("margin"),i=ae(e,C=>C.value),l=ae(e,C=>C.previous),c=t.projects.map(C=>({p:C,...Wt(t,C),b:xt(t,C)})).filter(C=>C.fees||C.goods),$=[...c].sort((C,R)=>r==="margin"?R.margin-C.margin:r==="rate"?C.rate-R.rate:R.hours-C.hours),d=e[0].month+"-01",v=t.docs.flatMap(C=>(C.payments||[]).map(R=>({...R,d:C}))).filter(C=>a?C.date.startsWith(a):C.date>=d),f=C=>C.d.title.startsWith("Fournitures")||C.d.title.includes("version")?"Fournitures":nt(t,C.d.projectId).offer==="conseil"?"Honoraires de conseil":"Honoraires de projet complet",p=C=>Object.entries(v.reduce((R,F)=>(R[C(F)]=(R[C(F)]||0)+F.amount,R),{})).sort((R,F)=>F[1]-R[1]),h=t.time.filter(C=>a?C.date.startsWith(a):C.date>=d),g=c.filter(C=>C.b.validated>C.p.budget),k=t.orders.filter(bt),m=t.orders.filter(C=>{var R;return((R=C.issue)==null?void 0:R.status)==="ouvert"}),u=t.docs.filter(Qe),b=t.docs.filter(C=>C.kind==="devis"&&C.status==="envoye"&&C.date<be(T(),-10)),y=c.filter(C=>Jt(C.p)&&C.fees&&C.rate<.45),x=[...u.map(C=>["Impayé",`${C.number}, ${U(Se(C))}, ${Xe(t,nt(t,C.projectId)).name}`,"#/gestion/honoraires/"+C.id]),...g.map(C=>["Budget dépassé",`${C.p.title} : ${q(C.b.validated-C.p.budget)} au-delà de l’enveloppe`,"#/gestion/projets/"+C.p.id]),...k.map(C=>["Livraison en retard",`${re[C.itemId].name}, ${nt(t,C.projectId).title}`,"#/gestion/achats/"+C.id]),...m.map(C=>["Litige",`${re[C.itemId].name}, ${nt(t,C.projectId).title}`,"#/gestion/achats/"+C.id]),...b.map(C=>["Devis sans réponse",`${C.number} depuis le ${D(C.date)}, ${nt(t,C.projectId).title}`,"#/gestion/honoraires/"+C.id]),...y.map(C=>["Marge faible",`${C.p.title} : ${Math.round(C.rate*100)} % après ${me(C.hours)} h`,"#/gestion/projets/"+C.p.id])],_=()=>Ot("marges",["Projet","Client","Étape","Honoraires HT","Marge fournitures HT","Heures","Coût du temps","Marge studio HT"],$.map(C=>[C.p.title,Xe(t,C.p).name,yt(C.p.stage),Oe(C.fees),Oe(C.goods),me(C.hours),Oe(C.cost),Oe(C.margin)])),j=l?Math.round((i-l)/l*100):0;return s`
    <div class="view-head"><div><h1>Pilotage</h1><p>${q(i)} encaissés sur douze mois, ${l?`${j>=0?"+":""}${j} % sur l’année précédente`:"première année complète"}</p></div>
      <button class="btn ghost" onClick=${_}>Exporter les marges</button></div>
    <div class="pilot">
      <section class="panel pad pilot-main"><h2>Encaissements TTC</h2><${Ro} data=${e} selected=${a} onPick=${C=>o(a===C?null:C)} />
        <p class="fine">${a?`Les répartitions ci-contre portent sur ${Qa(a)}. Cliquez à nouveau pour revenir aux douze mois.`:"Cliquez un mois pour voir sa répartition."}</p></section>
      <section class="panel pad"><h2>Par nature${a?`, ${Qa(a)}`:""}</h2><${Nt} rows=${p(f)} />
        <h2>Par responsable</h2><${Nt} rows=${p(C=>Le.find(R=>R.id===nt(t,C.d.projectId).lead).name)} />
        <h2>Heures passées</h2><${Nt} rows=${Le.map(C=>{let R=ae(h.filter(F=>F.who===C.id),F=>F.hours);return[C.name,R,`${me(R)} h`]})} /></section>
      <section class="panel pad alerts"><h2>Ce qui dérape <span>${x.length}</span></h2>
        ${x.length?s`<ul>${x.map(([C,R,F],Z)=>s`<li key=${Z}><a href=${F}><em>${C}</em>${R}</a></li>`)}</ul>`:s`<p class="muted">Rien à signaler.</p>`}</section>
    </div>
    <section class="panel">
      <header class="pad-head pad"><h2>Ce que rapporte chaque dossier</h2>
        <div class="seg seg-small" role="radiogroup" aria-label="Trier par">${[["margin","Marge"],["rate","Les plus fragiles"],["hours","Temps passé"]].map(([C,R])=>s`<button role="radio" key=${C} aria-checked=${r===C} onClick=${()=>n(C)}>${R}</button>`)}</div></header>
      <div class="table-wrap"><table class="grid compact"><thead><tr><th>Projet</th><th>Suivi</th><th class="r">Honoraires HT</th><th class="r">Fournitures</th><th class="r">Temps</th><th class="r">Marge studio</th><th class="r">Taux</th></tr></thead>
        <tbody>${$.map(C=>s`<tr key=${C.p.id} onClick=${()=>ee("#/gestion/projets/"+C.p.id)}><td data-th="Projet"><a href=${"#/gestion/projets/"+C.p.id}>${C.p.title}</a></td><td data-th="Suivi"><${Fe} id=${C.p.lead} /></td><td data-th="Honoraires HT" class="r">${q(C.fees)}</td><td data-th="Fournitures" class="r">${q(C.goods)}</td><td data-th="Temps" class="r">${me(C.hours)} h</td><td data-th="Marge studio" class="r">${q(C.margin)}</td><td data-th="Taux" class=${"r"+(C.rate<.45?" bad":"")}>${Math.round(C.rate*100)} %</td></tr>`)}</tbody></table></div>
    </section>`}var cs=Y(()=>{$e();qe();Ee();tt();Tt();Ae();Xa();Te();Ct()});function us(){let[t,e]=L("tarifs"),a=ge();return s`
    <div class="view-head"><div><h1>Réglages</h1><p>${a.settings.studio.address} · SIRET fictif ${a.settings.studio.siret}</p></div></div>
    <${ja} label="Réglages" tab=${t} onTab=${e} tabs=${[["tarifs","Tarifs et échéances"],["equipe","Équipe et congés"],["modeles","Modèles"],["studio","Coordonnées"]]} />
    ${t==="equipe"?s`<${Kl} db=${a} />`:t==="modeles"?s`<${Zl} db=${a} />`:t==="studio"?s`<${Ql} db=${a} />`:s`<${Jl} db=${a} />`}`}function Jl({db:t}){let e=t.settings,a=Ke({avantProjet:Ya(e.rates.avantProjet),complet:Ya(e.rates.complet),conseil:Ya(e.rates.conseil),deposit:e.deposit,paymentDays:e.paymentDays,piece:Ya(e.public.piece),design:Ya(e.public.design),follow:e.public.follow},Object.fromEntries(["avantProjet","complet","conseil","paymentDays","piece","design","follow"].map(n=>[n,i=>Number(i)>=0&&i!==""?"":"Valeur positive."]).concat([["deposit",n=>Number(n)>=10&&Number(n)<=60?"":"Entre 10 et 60 %."]]))),o=n=>{if(n.preventDefault(),!a.check())return;let i=a.v,l=$=>Math.round(Number($)*100),c=H($=>Object.assign($.settings,{rates:{avantProjet:l(i.avantProjet),complet:l(i.complet),conseil:l(i.conseil)},deposit:Number(i.deposit),paymentDays:Number(i.paymentDays),public:{piece:l(i.piece),design:l(i.design),follow:Number(i.follow)}}));N("Réglages enregistrés",c.undo)},r=(n,i,l)=>s`<${G} label=${i} hint=${l} error=${a.errors[n]}><input type="number" step="1" ...${a.bind(n)} /><//>`;return s`<form class="settings" onSubmit=${o} novalidate>
    <section class="panel pad form-grid"><h2 class="wide">Honoraires des nouveaux dossiers, HT par m²</h2>
      ${r("avantProjet","Avant-projet (€)","Devis créé à l’acceptation d’une demande.")}${r("complet","Projet complet (€)","Estimation affichée sur les demandes.")}${r("conseil","Mission de conseil (€)")}
      ${r("deposit","Acompte (%)","Mention des devis et des contrats.")}${r("paymentDays","Délai de règlement (jours)","Échéance des nouvelles factures.")}</section>
    <section class="panel pad form-grid"><h2 class="wide">Estimation affichée sur le site public</h2>
      ${r("piece","Forfait une pièce (€)")}${r("design","Conception (€ par m²)")}${r("follow","Suivi (% des fournitures)")}
      <p class="fine wide">Modifiez puis revenez sur le site : l’estimateur change aussitôt.</p></section>
    <div class="row end"><button class="btn" type="submit">Enregistrer les tarifs</button></div>
  </form>`}function Kl({db:t}){let[e,a]=L("ar"),o=Ke({from:"",to:"",label:"Congés"},{from:De("le début"),to:(n,i)=>n&&n>=i.from?"":"La fin précède le début.",label:De("un motif")}),r=n=>{if(n.preventDefault(),!o.check())return;let i=t.appointments.filter(c=>c.who===e&&c.date>=o.v.from&&c.date<=o.v.to&&c.status!=="annule"),l=H(c=>{c.settings.leaves.push({who:e,...o.v})});N(i.length?`Congés notés : ${i.length} rendez-vous à déplacer`:"Congés notés, créneaux fermés sur le site",l.undo)};return s`<div class="settings">
    <section class="panel table-wrap"><table class="grid"><thead><tr><th>Personne</th><th>Jours</th><th>Contact</th><th class="r">Coût horaire (€)</th></tr></thead>
      <tbody>${Le.map(n=>s`<tr key=${n.id}><td data-th="Personne"><${Fe} id=${n.id} name /><em>${n.role}</em></td><td data-th="Jours">${n.days.length===4?"Lundi au jeudi":"Lundi au vendredi"}</td><td data-th="Contact">${n.email}<br />${n.phone}</td>
        <td data-th="Coût horaire" class="r"><input type="number" min="10" aria-label=${"Coût horaire de "+n.name} value=${t.settings.hourly[n.id]/100} onChange=${i=>{let l=Number(i.target.value);l>=10&&N("Coût mis à jour : les marges sont recalculées",H(c=>{c.settings.hourly[n.id]=Math.round(l*100)}).undo)}} /></td></tr>`)}</tbody></table></section>
    <section class="panel pad"><h2>Absences</h2>
      <ul class="log">${[...t.settings.leaves].sort((n,i)=>i.from.localeCompare(n.from)).map((n,i)=>s`<li key=${n.who+n.from}><${Fe} id=${n.who} /><div><b>${n.label}</b><span>${D(n.from)} au ${D(n.to)}</span></div>${n.to>=T()?s`<button class="chip" onClick=${()=>N("Absence retirée",H(l=>{l.settings.leaves=l.settings.leaves.filter(c=>!(c.who===n.who&&c.from===n.from))}).undo)}>Retirer</button>`:null}</li>`)}</ul>
      <form class="form-grid" onSubmit=${r} novalidate>
        <${G} label="Personne"><${de} value=${e} onChange=${n=>a(n.target.value)}>${Le.map(n=>s`<option key=${n.id} value=${n.id}>${n.name}</option>`)}<//><//>
        <${G} label="Motif" error=${o.errors.label}><input type="text" ...${o.bind("label")} /><//>
        <${G} label="Du" error=${o.errors.from}><input type="date" ...${o.bind("from")} /><//>
        <${G} label="Au" error=${o.errors.to}><input type="date" ...${o.bind("to")} /><//>
        <div class="row end wide"><button class="btn small" type="submit">Ajouter l’absence</button></div>
      </form>
    </section>
  </div>`}function Zl({db:t}){let[e,a]=L(t.templates[0].id),o=t.templates.find(i=>i.id===e)||t.templates[0],r=i=>H(l=>Object.assign(l.templates.find(c=>c.id===o.id),i)),n=()=>{let i=H(l=>{let c=ke(l,"t");return l.templates.push({id:c,kind:"message",name:"Nouveau modèle",body:`Bonjour {prénom},
`}),c});a(i.result)};return s`<div class="split-view">
    <ul class="split-list panel">${t.templates.map(i=>s`<li key=${i.id}><button type="button" aria-current=${i.id===o.id?"true":null} onClick=${()=>a(i.id)}><b>${i.name}</b><span>${i.kind==="cr"?"Compte rendu":"Message"}</span></button></li>`)}
      <li><button type="button" onClick=${n}><b><${ne} name="plus" /> Nouveau modèle</b></button></li></ul>
    <section class="split-detail panel pad">
      <label class="field"><span class="field-label">Nom</span><input type="text" value=${o.name} onChange=${i=>r({name:i.target.value.trim()||o.name})} /></label>
      <label class="field"><span class="field-label">Texte</span><textarea rows="10" value=${o.body} onChange=${i=>r({body:i.target.value})}></textarea></label>
      <p class="fine">{prénom} est remplacé à l’insertion. Les modèles de message apparaissent dans les échanges de chaque dossier, la relance sert aux factures en retard.</p>
    </section>
  </div>`}function Ql({db:t}){let e=Ke({...t.settings.studio},{address:De("l’adresse"),phone:De("le téléphone"),email:De("le courriel")});return s`<form class="settings" onSubmit=${o=>{o.preventDefault(),e.check()&&N("Coordonnées mises à jour sur les documents",H(r=>{r.settings.studio={...e.v}}).undo)}} novalidate><section class="panel pad form-grid"><h2 class="wide">En-tête des devis, factures et comptes rendus</h2>
    <${G} label="Adresse" error=${e.errors.address} wide><input type="text" ...${e.bind("address")} /><//>
    <${G} label="Téléphone" error=${e.errors.phone}><input type="tel" ...${e.bind("phone")} /><//>
    <${G} label="Courriel" error=${e.errors.email}><input type="email" ...${e.bind("email")} /><//>
    <div class="row end wide"><button class="btn" type="submit">Enregistrer</button></div>
  </section></form>`}var Ya,ds=Y(()=>{$e();qe();Ee();Tt();Ae();Te();Ct();Ya=t=>String(t/100)});var ps={};In(ps,{Gestion:()=>ec});function Yl(t,e){let a=o=>o.toLowerCase().includes(e);return[...t.projects.filter(o=>a(`${o.title} ${Xe(t,o).name}`)).slice(0,5).map(o=>({key:o.id,kind:"Projet",label:o.title,sub:Xe(t,o).name,to:"#/gestion/projets/"+o.id})),...t.clients.filter(o=>a(`${o.name} ${o.address} ${o.email}`)).slice(0,4).map(o=>({key:o.id,kind:"Client",label:o.name,sub:o.address,to:"#/gestion/clients/"+o.id})),...t.requests.filter(o=>o.status==="nouvelle"&&a(o.name)).map(o=>({key:o.id,kind:"Demande",label:o.name,sub:o.room,to:"#/gestion/demandes/"+o.id})),...t.docs.filter(o=>a(o.number)).slice(0,4).map(o=>({key:o.id,kind:"Document",label:o.number,sub:o.title,to:"#/gestion/honoraires/"+o.id})),...Object.values(re).filter(o=>a(o.name)).slice(0,4).map(o=>({key:o.id,kind:"Référence",label:o.name,sub:et.find(r=>r.id===o.supplier).name,to:"#/gestion/references/"+o.id})),...t.artisans.filter(o=>a(`${o.name} ${o.trade}`)).map(o=>({key:o.id,kind:"Artisan",label:o.name,sub:o.trade,to:"#/gestion/artisans/"+o.id}))].slice(0,9)}function ec({path:t}){let e=ge(),[a="",o]=t,[r,n]=L(!1),[i,l]=L(""),[c,$]=L(0),d=_e(null);fe(()=>{n(!1),l(""),window.scrollTo(0,0)},[a,o]),fe(()=>{let m=u=>{var b;(u.metaKey||u.ctrlKey)&&u.key.toLowerCase()==="k"&&(u.preventDefault(),(b=d.current)==null||b.focus())};return document.addEventListener("keydown",m),()=>document.removeEventListener("keydown",m)},[]);let v={demandes:e.requests.filter(m=>m.status==="nouvelle").length,achats:e.orders.filter(m=>{var u;return m.status==="a_commander"||bt(m)||((u=m.issue)==null?void 0:u.status)==="ouvert"}).length,honoraires:e.docs.filter(Qe).length},f=i.trim().length>1?Yl(e,i.trim().toLowerCase()):[],p=m=>{l(""),d.current.blur(),ee(m.to)},h=m=>{m.key==="ArrowDown"&&(m.preventDefault(),$(u=>Math.min(f.length-1,u+1))),m.key==="ArrowUp"&&(m.preventDefault(),$(u=>Math.max(0,u-1))),m.key==="Enter"&&f[c]&&p(f[c]),m.key==="Escape"&&(l(""),d.current.blur())},g=([m,u,b])=>s`<a key=${m} href=${"#/gestion"+(m?"/"+m:"")} aria-current=${a===m?"page":null}>
    <${ne} name=${b} /><span>${u}</span>${v[m]?s`<i>${v[m]}</i>`:null}
  </a>`,k=Xl[a]||kn;return s`<div class="app">
    <aside class="side">
      <a class="wordmark" href="#/">Vesperal</a>
      <nav aria-label="Gestion">${Sn.map(m=>s`${m[3]?s`<p key=${m[3]}>${m[3]}</p>`:null}${g(m)}`)}</nav>
      <button class="side-reset" onClick=${ua}>Réinitialiser la démonstration</button>
    </aside>
    <div class="app-main">
      <header class="app-top">
        <div class="global-search">
          <${ne} name="search" />
          <input ref=${d} type="search" placeholder="Chercher un projet, un client, une référence" aria-label="Recherche générale" value=${i} onInput=${m=>{l(m.target.value),$(0)}} onKeyDown=${h} />
          <kbd>⌘ K</kbd>
          ${i.trim().length>1?s`<ul class="search-results">${f.length?f.map((m,u)=>s`<li key=${m.kind+m.key}><a href=${m.to} class=${u===c?"on":""} onClick=${()=>l("")}><em>${m.kind}</em><b>${m.label}</b><span>${m.sub}</span></a></li>`):s`<li class="none">Rien ne correspond à « ${i} ».</li>`}</ul>`:null}
        </div>
      </header>
      <main key=${a+(a==="projets"&&o||"")}>
        ${a==="projets"?o?s`<${Vi} id=${o} tab=${t[2]} />`:s`<${Bi} />`:s`<${k} id=${o} />`}
      </main>
    </div>
    <nav class="tabbar" aria-label="Gestion, accès rapide">
      ${Sn.filter(([m])=>jn.includes(m)).map(([m,u,b])=>g([m,m===""?"Accueil":m==="planche"?"Planche":u,b]))}
      <button aria-expanded=${r} class=${jn.includes(a)?"":"on"} onClick=${()=>n(!r)}><${ne} name="more" /><span>Plus</span></button>
    </nav>
    ${r?s`<div class="sheet-veil" onClick=${m=>m.target===m.currentTarget&&n(!1)}>
      <nav class="sheet" aria-label="Autres vues">${Sn.filter(([m])=>!jn.includes(m)).map(g)}<button onClick=${ua}>Réinitialiser la démonstration</button></nav>
    </div>`:null}
  </div>`}var Sn,jn,Xl,ms=Y(()=>{$e();qe();Te();So();Ee();tt();Ct();Di();Oi();Hi();Ui();Wi();Ki();Xi();es();as();ns();ss();cs();ds();Sn=[["","Aujourd’hui","home"],["demandes","Demandes","chat"],["agenda","Agenda","calendar"],["projets","Projets","folder","Dossiers"],["clients","Clients","eye"],["planche","Planche de matières","board"],["achats","Commandes","truck","Fabrication"],["artisans","Artisans","copy"],["references","Bibliothèque","tag"],["honoraires","Honoraires","money","Argent"],["pilotage","Pilotage","search"],["reglages","Réglages","more"]],jn=["","projets","planche","agenda"],Xl={"":kn,demandes:Ni,agenda:ts,clients:Gi,planche:Ji,achats:Qi,artisans:Yi,references:is,honoraires:os,pilotage:ls,reglages:us}});var Xt=(t,e,a)=>{t[e]||Object.defineProperty(t,e,{value:a,writable:!0,configurable:!0})};Xt(globalThis,"structuredClone",t=>t===void 0?t:JSON.parse(JSON.stringify(t)));function $s(t){let e=Math.trunc(t)||0,a=e<0?this.length+e:e;return a<0?void 0:this[a]}var bs=Object.getPrototypeOf(Int8Array);for(let t of[Array,String,bs])Xt(t.prototype,"at",$s);Xt(Array.prototype,"findLast",function(t,e){for(let a=this.length-1;a>=0;a--)if(t.call(e,this[a],a,this))return this[a]});Xt(Array.prototype,"findLastIndex",function(t,e){for(let a=this.length-1;a>=0;a--)if(t.call(e,this[a],a,this))return a;return-1});Xt(Object,"hasOwn",(t,e)=>Object.prototype.hasOwnProperty.call(t,e));if(!("showModal"in document.createElement("dialog"))){let t=document.createElement("style");t.textContent="dialog{display:none}dialog[open]{display:block;position:fixed;top:0;right:0;bottom:0;left:0;margin:auto;height:fit-content;height:-moz-fit-content;max-height:100vh;overflow:auto;z-index:9999;color:#111;background:#fff;box-shadow:0 0 0 100vmax rgba(0,0,0,.45)}",document.head.prepend(t);let e=Object.getPrototypeOf(document.createElement("dialog"));Object.defineProperty(e,"open",{configurable:!0,get(){return this.hasAttribute("open")}}),Xt(e,"showModal",function(){this.setAttribute("open","")}),Xt(e,"close",function(){this.removeAttribute("open")}),addEventListener("keydown",a=>{let o=a.key==="Escape"&&[...document.querySelectorAll("dialog[open]")].pop();if(!o)return;["cancel","Cancel"].map(n=>!o.dispatchEvent(new Event(n,{cancelable:!0}))).includes(!0)||o.close()})}Xt(CanvasRenderingContext2D.prototype,"roundRect",function(t,e,a,o,r=0){let n=Math.min(Number(r)||0,Math.abs(a)/2,Math.abs(o)/2);this.moveTo(t+n,e),this.arcTo(t+a,e,t+a,e+o,n),this.arcTo(t+a,e+o,t,e+o,n),this.arcTo(t,e+o,t,e,n),this.arcTo(t,e,t+a,e,n),this.closePath()});var Pn="venio-demo-",En="venio-demos-ouvertes",Tn=Pn+"11-architecte-interieur",gs=3e6,Rn=t=>t.startsWith(Pn),No=t=>t===Tn||t.startsWith(`${Tn}-`),to=t=>t.length*(/[^\0-\xff]/.test(t)?2:1);try{let t=()=>Object.keys(localStorage).filter(Rn),e=Storage.prototype.setItem,a=()=>{try{return JSON.parse(localStorage.getItem(En))||{}}catch{return{}}},o=i=>{try{e.call(localStorage,En,JSON.stringify(i))}catch{}},r=i=>{let l=a();o(Object.fromEntries(t().map(c=>[c,i.includes(c)?Date.now():l[c]??0])))},n=(i,l,c)=>{let $=a(),d=new Map(t().filter(p=>p!==i).map(p=>[p,to(p)+to(localStorage.getItem(p)??"")])),v=[...d.values()].reduce((p,h)=>p+h,to(i)+to(l)),f=[];for(let p of[...d.keys()].filter(h=>!No(h)).sort((h,g)=>($[h]??0)-($[g]??0))){if(v<=c)break;v-=d.get(p),f.push(p),delete $[p]}if(f.length){o($);for(let p of f)localStorage.removeItem(p)}};r(t().filter(No)),Storage.prototype.setItem=function(i,l){let c=String(i);if(!Rn(c)||this!==localStorage)return e.call(this,i,l);let $=String(l);n(c,$,gs);try{e.call(this,c,$)}catch{n(c,$,0),e.call(this,c,$)}r([c])},addEventListener("storage",i=>{i.key&&No(i.key)&&i.newValue===null&&!(i.key in a())&&i.stopImmediatePropagation()},!0)}catch{}$e();So();Te();var ol=t=>t.replace(/ ([:;?!»%€])/g," $1").replace(/« /g,"« ").replace(/(\d) (h|m²|ml|jours?)(?=\s|[.,;)]|$)/g,"$1 $2").replace(/(\d) h (\d)/g,"$1 h $2"),jo=t=>{if(t.nodeType===3){let e=ol(t.data);e!==t.data&&(t.data=e);return}t.nodeType!==1||t.tagName==="TEXTAREA"||t.childNodes.forEach(jo)};function ii(t){jo(t),new MutationObserver(e=>{for(let a of e)a.type==="characterData"?jo(a.target):a.addedNodes.forEach(jo)}).observe(t,{subtree:!0,childList:!0,characterData:!0})}var fs=()=>{let[t="",...e]=window.location.hash.replace(/^#\/?/,"").split("/").filter(Boolean);return{face:t==="client"||t==="gestion"?t:"site",path:e}};function tc({face:t}){return s`<nav class="switcher" aria-label="Faces de la démonstration">
    ${[["site","#/","Site"],["client","#/client","Espace client"],["gestion","#/gestion","Gestion"]].map(([e,a,o])=>s`<a key=${e} href=${a} aria-current=${t===e?"page":null}>${e==="client"?s`<span class="wide">Espace client</span><span class="narrow">Client</span>`:o}</a>`)}
  </nav>`}var ac={client:()=>Promise.resolve().then(()=>(yn(),zi)).then(t=>t.Client),gestion:()=>Promise.resolve().then(()=>(ms(),ps)).then(t=>t.Gestion)},Ln={};function oc({face:t,path:e}){let[,a]=L(0);fe(()=>{Ln[t]||ac[t]().then(r=>{Ln[t]=r,a(n=>n+1)})},[t]);let o=Ln[t];return o?s`<${o} path=${e} />`:s`<p class="loading" role="status">Ouverture de l’atelier…</p>`}function nc(){let[t,e]=L(fs);return fe(()=>{let a=()=>e(fs());return window.addEventListener("hashchange",a),()=>window.removeEventListener("hashchange",a)},[]),fe(()=>{document.documentElement.dataset.face=t.face,document.title={site:"Studio Vesperal, architecture intérieure",client:"Espace client, Studio Vesperal",gestion:"Gestion, Studio Vesperal"}[t.face]},[t.face]),s`
    <${tc} face=${t.face} />
    ${t.face==="site"?s`<${ri} />`:s`<${oc} face=${t.face} path=${t.path} key=${t.face} />`}
    <${Vr} />
    <${Gr} />`}var vs=document.getElementById("app");vs.textContent="";sr(s`<${nc} />`,vs);ii(document.body);
