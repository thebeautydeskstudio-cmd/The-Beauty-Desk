(()=> {
'use strict';
const $=s=>document.querySelector(s);
const S={view:'dashboard',lang:'en',signup:false,data:{clients:[],services:[],appointments:[],financial_entries:[],stock_items:[]}};
const T={
en:{dashboard:'Overview',appointments:'Appointments',clients:'Clients',services:'Services',finance:'Finances',stock:'Stock',today:'TODAY',revenue:'Income this month',expenses:'Expenses this month',profit:'Estimated profit',count:'Clients',name:'Name',phone:'Phone',email:'Email',notes:'Notes',date:'Date',time:'Time',client:'Client',service:'Service',status:'Status',pending:'Pending',paid:'Paid',cancelled:'Cancelled',price:'Price (€)',duration:'Duration (minutes)',type:'Type',amount:'Amount (€)',description:'Description',quantity:'Quantity',minimum:'Minimum quantity',income:'Income',expense:'Expense',delete:'Delete',empty:'No records yet.',upcoming:'Upcoming appointments',newClient:'New client',newService:'New service',newAppointment:'New appointment',newEntry:'New financial entry',newStock:'New stock item',low:'Low stock',language:'Português',loading:'Loading your workspace…',dbError:'Could not load your data. Check your Supabase tables and permissions.',addFirst:'Add your first client and service to start.'},
pt:{dashboard:'Visão geral',appointments:'Marcações',clients:'Clientes',services:'Serviços',finance:'Finanças',stock:'Stock',today:'HOJE',revenue:'Receitas este mês',expenses:'Despesas este mês',profit:'Lucro estimado',count:'Clientes',name:'Nome',phone:'Telefone',email:'Email',notes:'Notas',date:'Data',time:'Hora',client:'Cliente',service:'Serviço',status:'Estado',pending:'Pendente',paid:'Pago',cancelled:'Cancelado',price:'Preço (€)',duration:'Duração (minutos)',type:'Tipo',amount:'Valor (€)',description:'Descrição',quantity:'Quantidade',minimum:'Quantidade mínima',income:'Receita',expense:'Despesa',delete:'Eliminar',empty:'Ainda sem registos.',upcoming:'Próximas marcações',newClient:'Novo cliente',newService:'Novo serviço',newAppointment:'Nova marcação',newEntry:'Novo movimento',newStock:'Novo artigo',low:'Stock baixo',language:'English',loading:'A carregar o teu espaço…',dbError:'Não foi possível carregar os dados. Verifica as tabelas e permissões do Supabase.',addFirst:'Adiciona o primeiro cliente e serviço para começar.'}
};
const t=k=>T[S.lang][k]||k;
const fmt=n=>new Intl.NumberFormat(S.lang==='pt'?'pt-PT':'en-GB',{style:'currency',currency:'EUR'}).format(Number(n)||0);
const today=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const toast=m=>{const e=$('#toast');if(!e)return;e.textContent=m;e.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>e.classList.remove('show'),3500)};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function showAuth(v){$('#auth')?.classList.toggle('hidden',!v);$('#app')?.classList.toggle('hidden',v)}
async function load(){
 if(!window.db){showAuth(true);toast('Supabase is not configured. Check supabase.js.');return}
 const next={};
 for(const table of Object.keys(S.data)){
  const r=await db.from(table).select('*').order('created_at',{ascending:false});
  if(r.error){console.error('Supabase load error:',table,r.error);toast(`${table}: ${r.error.message}`);render();return}
  next[table]=r.data||[];
 }
 S.data=next;render();
}
async function add(table,row){
 const {data:{user},error:userError}=await db.auth.getUser();
 if(userError||!user){toast(userError?.message||'Please sign in again.');return false}
 const r=await db.from(table).insert({...row,user_id:user.id});
 if(r.error){toast(r.error.message);console.error(r.error);return false}
 await load();toast(S.lang==='pt'?'Registo guardado':'Saved');return true;
}
async function del(table,id){
 if(!confirm(S.lang==='pt'?'Eliminar este registo?':'Delete this record?'))return;
 const r=await db.from(table).delete().eq('id',id);
 if(r.error)toast(r.error.message);else await load();
}
async function boot(){
 try{
  showAuth(false);$('#content').innerHTML=`<div class="empty">${t('loading')}</div>`;
  const {data:{user},error}=await db.auth.getUser();
  if(error)throw error;
  if(!user){showAuth(true);return}
  $('#user').textContent=user.email||'';
  await load();
 }catch(e){console.error(e);showAuth(true);toast(e.message||t('dbError'))}
}
function table(head,rows){return rows.length?'<div class="tablebox"><table><thead><tr>'+head.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>':`<div class="empty">${t('empty')}</div>`}
function delbtn(tab,id){return `<button class="tinybtn danger" data-del="${tab}|${id}">${t('delete')}</button>`}
function render(){
 const views=['dashboard','appointments','clients','services','finance','stock'];
 $('#nav').innerHTML=views.map(v=>`<button data-view="${v}" class="${S.view===v?'active':''}">${t(v)}</button>`).join('');
 $('#nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{S.view=b.dataset.view;render()});
 $('#heading').textContent=t(S.view);
 $('#today').textContent=new Date().toLocaleDateString(S.lang==='pt'?'pt-PT':'en-GB',{weekday:'long',day:'numeric',month:'long'}).toUpperCase();
 $('#lang').textContent=t('language');
 const d=S.data,month=today().slice(0,7);
 const inc=d.financial_entries.filter(x=>x.type==='income'&&(x.entry_date||'').startsWith(month)).reduce((a,x)=>a+Number(x.amount||0),0);
 const out=d.financial_entries.filter(x=>x.type==='expense'&&(x.entry_date||'').startsWith(month)).reduce((a,x)=>a+Number(x.amount||0),0);
 let html='';
 if(S.view==='dashboard'){
  const up=d.appointments.filter(x=>x.appointment_date>=today()&&x.status!=='cancelled').slice(0,6);
  html=`<div class="cards"><div class="card"><span>${t('revenue')}</span><strong>${fmt(inc)}</strong></div><div class="card"><span>${t('expenses')}</span><strong>${fmt(out)}</strong></div><div class="card"><span>${t('profit')}</span><strong>${fmt(inc-out)}</strong></div><div class="card"><span>${t('count')}</span><strong>${d.clients.length}</strong></div></div><div class="section"><h3>${t('upcoming')}</h3><button class="primary" data-add="appointments">+ ${t('newAppointment')}</button></div>${table([t('date'),t('time'),t('client'),t('service'),t('status')],up.map(a=>`<tr><td>${a.appointment_date||''}</td><td>${(a.start_time||'').slice(0,5)}</td><td>${esc(d.clients.find(c=>c.id===a.client_id)?.name||'')}</td><td>${esc(d.services.find(c=>c.id===a.service_id)?.name||'')}</td><td>${esc(t(a.status)||a.status||'')}</td></tr>`))}`;
 }else{
  const cfg={
   clients:{tab:'clients',title:'newClient',heads:[t('name'),t('phone'),t('email'),t('notes'),t('delete')],rows:d.clients.map(x=>`<tr><td>${esc(x.name)}</td><td>${esc(x.phone)}</td><td>${esc(x.email)}</td><td>${esc(x.notes)}</td><td>${delbtn('clients',x.id)}</td></tr>`)},
   services:{tab:'services',title:'newService',heads:[t('name'),t('price'),t('duration'),t('delete')],rows:d.services.map(x=>`<tr><td>${esc(x.name)}</td><td>${fmt(x.price)}</td><td>${x.duration_minutes||''}</td><td>${delbtn('services',x.id)}</td></tr>`)},
   appointments:{tab:'appointments',title:'newAppointment',heads:[t('date'),t('time'),t('client'),t('service'),t('status'),t('delete')],rows:d.appointments.map(x=>`<tr><td>${x.appointment_date||''}</td><td>${(x.start_time||'').slice(0,5)}</td><td>${esc(d.clients.find(c=>c.id===x.client_id)?.name||'')}</td><td>${esc(d.services.find(c=>c.id===x.service_id)?.name||'')}</td><td>${esc(t(x.status)||x.status||'')}</td><td>${delbtn('appointments',x.id)}</td></tr>`)},
   finance:{tab:'financial_entries',title:'newEntry',heads:[t('date'),t('type'),t('description'),t('amount'),t('delete')],rows:d.financial_entries.map(x=>`<tr><td>${x.entry_date||''}</td><td>${esc(t(x.type)||x.type)}</td><td>${esc(x.description)}</td><td>${fmt(x.amount)}</td><td>${delbtn('financial_entries',x.id)}</td></tr>`)},
   stock:{tab:'stock_items',title:'newStock',heads:[t('name'),t('quantity'),t('minimum'),t('status'),t('delete')],rows:d.stock_items.map(x=>`<tr><td>${esc(x.name)}</td><td>${x.quantity}</td><td>${x.minimum_quantity}</td><td>${Number(x.quantity)<=Number(x.minimum_quantity)?t('low'):'—'}</td><td>${delbtn('stock_items',x.id)}</td></tr>`)}
  }[S.view];
  html=`<div class="section"><h3>${t(S.view)}</h3><button class="primary" data-add="${cfg.tab}">+ ${t(cfg.title)}</button></div>${table(cfg.heads,cfg.rows)}`;
 }
 $('#content').innerHTML=html;
 $('#content').querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>form(b.dataset.add));
 $('#content').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const [tab,id]=b.dataset.del.split('|');del(tab,id)});
}
function input(n,label,type='text',extra=''){return `<label>${label}<input name="${n}" type="${type}" ${extra}></label>`}
function select(n,label,items){return `<label>${label}<select name="${n}" required><option value="">—</option>${items.map(x=>`<option value="${esc(x.value)}">${esc(x.label)}</option>`).join('')}</select></label>`}
function form(tab){
 const d=S.data;let fields='',title='';
 if(tab==='clients'){title=t('newClient');fields=input('name',t('name'),'text','required')+input('phone',t('phone'),'tel')+input('email',t('email'),'email')+`<label>${t('notes')}<textarea name="notes"></textarea></label>`}
 if(tab==='services'){title=t('newService');fields=input('name',t('name'),'text','required')+input('price',t('price'),'number','step="0.01" min="0" required')+input('duration_minutes',t('duration'),'number','min="1" value="60"')}
 if(tab==='appointments'){
  if(!d.clients.length||!d.services.length){toast(t('addFirst'));return}
  title=t('newAppointment');fields=select('client_id',t('client'),d.clients.map(x=>({value:x.id,label:x.name})))+select('service_id',t('service'),d.services.map(x=>({value:x.id,label:x.name})))+input('appointment_date',t('date'),'date',`value="${today()}" required`)+input('start_time',t('time'),'time','required')+select('status',t('status'),['pending','paid','cancelled'].map(x=>({value:x,label:t(x)})))
 }
 if(tab==='financial_entries'){title=t('newEntry');fields=select('type',t('type'),['income','expense'].map(x=>({value:x,label:t(x)})))+input('amount',t('amount'),'number','step="0.01" min="0" required')+input('entry_date',t('date'),'date',`value="${today()}" required`)+input('description',t('description'),'text','required')}
 if(tab==='stock_items'){title=t('newStock');fields=input('name',t('name'),'text','required')+input('quantity',t('quantity'),'number','min="0" step="0.01" value="0"')+input('minimum_quantity',t('minimum'),'number','min="0" step="0.01" value="1"')}
 $('#modalTitle').textContent=title;$('#fields').innerHTML=fields;$('#modal').showModal();
 $('#recordForm').onsubmit=async e=>{e.preventDefault();const o=Object.fromEntries(new FormData(e.currentTarget));['price','duration_minutes','amount','quantity','minimum_quantity'].forEach(k=>{if(o[k]!==undefined)o[k]=Number(o[k])});if(await add(tab,o))$('#modal').close()};
}
$('#cancel').onclick=()=>$('#modal').close();
$('#toggleAuth').onclick=()=>{S.signup=!S.signup;$('#authSubmit').textContent=S.signup?'Create account':'Sign in';$('#toggleAuth').textContent=S.signup?'Back to sign in':'Create an account'};
$('#authForm').onsubmit=async e=>{
 e.preventDefault();
 if(!window.db){toast('Supabase is not configured. Check supabase.js.');return}
 const email=$('#email').value,password=$('#password').value;
 const r=S.signup?await db.auth.signUp({email,password}):await db.auth.signInWithPassword({email,password});
 if(r.error)toast(r.error.message);
 else if(S.signup&&!r.data.session)toast('Check your email to confirm your account.');
 else await boot();
};
$('#lang').onclick=()=>{S.lang=S.lang==='en'?'pt':'en';render()};
$('#logout').onclick=async()=>{const r=await db.auth.signOut();if(r.error)toast(r.error.message);else showAuth(true)};
if(window.db){
 db.auth.getSession().then(({data,error})=>{if(error){toast(error.message);showAuth(true)}else if(data.session)boot();else showAuth(true)});
 db.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT')showAuth(true)});
}else showAuth(true);
})();