// Injected by the local harness only, never referenced by the site's source HTML.
const current=await(await fetch('/__preview/session')).json();
const tools=document.createElement('details');tools.id='local-account-tools';
tools.style.cssText='position:fixed;right:16px;top:100px;z-index:9999;background:#f7fbff;border:1px dashed #79a0c5;border-radius:12px;padding:12px;color:#234d74;font:15px/1.7 system-ui;max-width:300px';
tools.innerHTML='<summary style="cursor:pointer">本地验收 · 受控身份</summary><p>此控制台仅用于本机测试。</p><label>测试身份 <select id="local-identity"><option value="guest">访客</option><option value="a">居民 A · 三章完成</option><option value="b">居民 B · 新旅程</option><option value="c">居民 C · 无存档</option></select></label><p><label><input type="checkbox" id="local-offline">账号服务离线</label></p><button id="local-remote">模拟另一设备更新</button><p id="local-result" role="status"></p>';
document.body.append(tools);const identity=tools.querySelector('select'),offline=tools.querySelector('input'),result=tools.querySelector('[role=status]');identity.value=current.identity;offline.checked=current.offline;
async function post(path,body){const response=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});if(!response.ok)throw new Error();return response.json();}
identity.onchange=async()=>{await post('/__preview/session',{identity:identity.value});location.reload();};
offline.onchange=async()=>{await post('/__preview/connectivity',{offline:offline.checked});result.textContent=offline.checked?'账号服务已模拟离线；场景和本机存档仍可使用。':'账号服务已恢复，可在探索存档中重试。';};
tools.querySelector('button').onclick=async()=>{try{const saved=await post('/__preview/remote-change',{});result.textContent=`另一设备已保存版本 ${saved.revision}。`;}catch{result.textContent='请选择已有存档的测试居民。';}};
