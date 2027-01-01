// Abre todas las secciones plegables, para probar lo que hay dentro.
module.exports=p=>p.addInitScript(()=>new MutationObserver(()=>document.querySelectorAll('details.fold:not([open])').forEach(d=>d.open=true)).observe(document,{subtree:true,childList:true}));
