"use strict";var p=function(r,t){return function(){try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw (t=0, e)}};};var o=p(function(N,l){
var s=require('@stdlib/math-base-assert-is-nan/dist');function c(r,t){var e,a,i,n,u,v;if(i=r.length,i===0)return r;for(a=r[0],e=1,n=1,v=1;v<i;v++)u=r[v],u===a?(e+=1,e<=t&&(r[n]=u,n+=1)):(a=u,e=1,r[n]=a,n+=1);return r.length=n,r}function d(r,t){var e,a,i,n,u,v,f;if(i=r.length,i===0)return r;for(u=!1,a=r[0],s(a)&&(u=!0),e=1,n=1,f=1;f<i;f++)v=r[f],v===a||u&&s(v)?(e+=1,e<=t&&(r[n]=v,n+=1)):(a=v,e=1,r[n]=a,n+=1,u=!1,s(a)&&(u=!0));return r.length=n,r}function g(r,t,e){return e?d(r,t):c(r,t)}l.exports=g
});var h=o();module.exports=h;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
