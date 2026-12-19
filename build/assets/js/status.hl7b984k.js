async function t(){const t=new URL("/api/getStatus",window.SYNO_AI.apiUrl),a=await fetch(t,{credentials:"include"});return a.ok?await a.json():{status:"error"}}export{t as f};
