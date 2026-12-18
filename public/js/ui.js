// Cria elementos usando textContent (dados recebidos não são interpretados como HTML).
const paths = {
  paw:'<ellipse cx="6.6" cy="6.6" rx="2.4" ry="3.3" transform="rotate(-25 6.6 6.6)"/><ellipse cx="11" cy="4.8" rx="2.1" ry="3.2"/><ellipse cx="15.8" cy="5.8" rx="2.2" ry="3.2" transform="rotate(18 15.8 5.8)"/><ellipse cx="20" cy="10" rx="2" ry="3" transform="rotate(32 20 10)"/><path d="M6 16c0-3.1 3.6-5.8 6.2-5.8s6 3.2 6 6c0 3.4-3.6 4-6.1 2.6C9.5 20 6 19.3 6 16Z"/>',
  heart:'<path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.6 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z"/>',
  home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  edit:'<path d="m14 6 4 4M4 20l4.5-1 12-12-4.5-4.5-12 12L4 20Z"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3m3 0-1 14H7L6 7m4 4v6m4-6v6"/>',
  eye:'<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/>',
  eyeoff:'<path d="m3 3 18 18M10.4 6.2 12 6c6 0 9.5 6 9.5 6a15 15 0 0 1-2.9 3.4M6.2 7.5A16 16 0 0 0 2.5 12s3.5 6 9.5 6c1 0 1.9-.1 2.7-.4"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  logout:'<path d="M10 5H4v14h6m5-13 6 6-6 6m6-6H9"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8 2 2-3 3 2 2-3 3-2-2-2 2"/>',
  alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3v.1"/>'
};
export function drawIcon(element, name = element.dataset.icon) {
  if (!paths[name]) return;
  // O único HTML inserido é a coleção fixa de ícones, definida acima.
  element.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + paths[name] + '</svg>';
}
export function icon(name) {
  const node = el('span','icon');
  node.setAttribute('aria-hidden','true');
  drawIcon(node,name);
  return node;
}
export function el(tag, cls = '', text = '') {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== '') node.textContent = String(text);
  return node;
}
export function button(text, cls = 'button primary', action, symbol) {
  const node = el('button',cls);
  node.type = 'button';
  if (symbol) node.append(icon(symbol));
  node.append(document.createTextNode(text));
  if (action) node.addEventListener('click',action);
  return node;
}
export function link(text, href, cls = 'button outline', symbol) {
  const node = el('a', cls);
  node.href = href;
  if(symbol) node.append(icon(symbol));
  node.append(document.createTextNode(text));
  return node;
}
export function statusBadge(status) {
  const values = { Disponivel: ['available','Disponível'], 'Em processo': ['pending','Em processo'], Adotado:['adopted','Adotado'] };
  const entry = Object.hasOwn(values,status) ? values[status] : ['',status || 'Não informado'];
  return el('span','status ' + entry[0],entry[1]);
}
export function ageText(age) {
  return Number.isInteger(age) && age >= 0 ? age + (age === 1 ? ' ano' : ' anos') : 'Idade não informada';
}
export function photo(animal, withStatus = true) {
  const area = el('div','pet-photo');
  const placeholder = el('div','photo-placeholder');
  placeholder.append(icon('paw'),el('span','','Foto não disponível'));
  area.append(placeholder);
  try {
    const url = new URL(animal.cover, location.origin);
    if ((url.protocol === 'https:' || url.origin === location.origin) && !url.hostname.endsWith('placehold.co') && animal.cover && !url.username && !url.password) {
      const img = el('img');
      img.alt = 'Foto de ' + (animal.nome || 'animal');
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      img.addEventListener('load', () => { placeholder.hidden=true; }, {once:true});
      img.addEventListener('error', () => { img.remove(); placeholder.hidden=false; }, {once:true});
      img.src = url.href;
      area.append(img);
    }
  } catch { /* mantém o aviso de foto indisponível */ }
  if(withStatus) area.append(statusBadge(animal.situacao));
  return area;
}
export function field(label,name,{type='text',value='',required=true,options,attrs={}} = {}) {
  const wrap = el('label','field');
  wrap.append(el('span','',label));
  const input = el(options ? 'select' : 'input');
  input.name=name;
  if(!options) input.type=type;
  else for (const [val,text] of options) {
    const option=el('option','',text); option.value=val; input.append(option);
  }
  input.required=required;
  for(const [key,val] of Object.entries(attrs)) input.setAttribute(key,String(val));
  input.value=value ?? '';
  wrap.append(input);
  return wrap;
}
export function passwordField(label,name,autocomplete,minLength=false) {
  const wrap=el('div','field');
  const id='pw-'+name;
  const lab=el('label','',label);lab.htmlFor=id;
  const row=el('div','password-wrap');
  const input=el('input');input.id=id;input.name=name;input.type='password';input.autocomplete=autocomplete;input.required=true;
  if(minLength)input.minLength=6;
  const toggle=button('','icon-button password-toggle',null,'eye');
  toggle.setAttribute('aria-label','Mostrar senha');toggle.setAttribute('aria-pressed','false');
  row.append(input,toggle);wrap.append(lab,row);
  return wrap;
}
export function feedbackNode() {
  const node=el('div','form-feedback');node.hidden=true;node.setAttribute('role','alert');return node;
}
export function feedback(form, error, success=false) {
  const target=form.querySelector('.form-feedback');
  if(!target) return;
  target.classList.toggle('success',success);
  target.hidden=!error;
  const message=typeof error === 'string' ? error : error?.message;
  target.textContent=message || '';
  const details=error?.details;
  if(Array.isArray(details) && details.length) {
    const list=el('ul');
    for(const detail of details) list.append(el('li','', [detail.campo,detail.mensagem].filter(Boolean).join(': ')));
    target.append(list);
  }
}
export function loading(target,text='Carregando…') {
  target.setAttribute('aria-busy','true');target.replaceChildren(el('p','loading',text));
}
export function showState(target,title,description,{symbol='paw',action,actionLabel='Tentar novamente',href}={}) {
  const card=el('div','state');
  const badge=el('div','step-icon');badge.append(icon(symbol));
  card.append(badge,el('h3','',title),el('p','',description));
  if(action)card.append(button(actionLabel,'button outline',action));
  if(href)card.append(link(actionLabel,href));
  target.replaceChildren(card);target.setAttribute('aria-busy','false');
}
export function showError(target,error,retry) {
  showState(target,'Não foi possível carregar',error.message || 'Tente novamente.',{symbol:'alert',action:retry});
}
export function results(target,gridClass,items,render,showCount=true) {
  const grid=el('div',gridClass);
  for(const item of items) grid.append(render(item));
  target.replaceChildren();
  if(showCount)target.append(el('p','results-meta',items.length + (items.length===1?' resultado':' resultados')));
  target.append(grid);
  target.setAttribute('aria-busy','false');
}
let toastTimer;
export function toast(text,error=false) {
  const node=document.querySelector('#toast');
  clearTimeout(toastTimer);node.classList.toggle('error',error);node.textContent=text;node.hidden=false;
  toastTimer=setTimeout(()=>{node.hidden=true},6500);
}
const dialog=document.querySelector('#modal');
let dialogBusy=false;
let opener=null;
const closeButton=document.querySelector('#modal-close');
closeButton.addEventListener('click',()=>closeModal());
dialog.addEventListener('cancel',event=>{if(dialogBusy)event.preventDefault()});
dialog.addEventListener('close',()=>{dialogBusy=false;closeButton.disabled=false;if(opener?.isConnected)opener.focus();opener=null;});
export function modal(title,content,focus) {
  if(!dialog.open)opener=document.activeElement;
  document.querySelector('#modal-title').textContent=title;
  document.querySelector('#modal-content').replaceChildren(content);
  if(!dialog.open)dialog.showModal();
  (focus || content.querySelector('input,button,a,select') || closeButton).focus();
}
export function closeModal(force=false) {
  if(!dialogBusy || force)dialog.close();
}
export function busyModal(value) {dialogBusy=value;closeButton.disabled=value;}
export function wireSubmit(form,handler,{inModal=false}={}) {
  let busy=false;
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(busy || !form.reportValidity()) return;
    feedback(form,null);
    busy=true;
    const submit=form.querySelector('[type=submit]');
    const controls=[...form.elements].filter(x=>!x.disabled);
    const original=submit?.textContent;
    if(submit)submit.textContent='Aguarde…';
    // Campos são lidos antes do bloqueio, porque FormData ignora campos desabilitados.
    const values=Object.fromEntries(new FormData(form));
    for(const control of controls)control.disabled=true;
    form.setAttribute('aria-busy','true');
    if(inModal)busyModal(true);
    try { await handler(values); }
    catch(error) { feedback(form,error); }
    finally {
      for(const control of controls)control.disabled=false;
      form.setAttribute('aria-busy','false');
      if(submit)submit.textContent=original;
      if(inModal)busyModal(false);
      busy=false;
    }
  });
}
export function dialogForm(fields,label,handler) {
  const form=el('form','stack');form.method='post';
  form.append(...fields,feedbackNode());
  const actions=el('div','dialog-actions');
  const submit=button(label,'button primary');submit.type='submit';
  actions.append(button('Cancelar','button outline',()=>closeModal()),submit);
  form.append(actions);
  wireSubmit(form,handler,{inModal:true});
  return form;
}
export function confirmAction(title,description,action,label='Confirmar',danger=false) {
  const form=dialogForm([el('p','',description)],label,async()=>{
    await action();closeModal(true);
  });
  if(danger)form.querySelector('[type=submit]').className='button danger';
  modal(title,form,form.querySelector('button'));
}
export function initUI() {
  document.querySelectorAll('[data-icon]').forEach(node=>drawIcon(node));
  document.querySelector('#year').textContent=new Date().getFullYear();
  document.addEventListener('click', e=>{
    const toggle=e.target.closest('.password-toggle');
    if(!toggle)return;
    const input=toggle.parentElement.querySelector('input');
    const visible=input.type==='password';
    input.type=visible?'text':'password';
    toggle.setAttribute('aria-pressed',String(visible));
    toggle.setAttribute('aria-label',visible?'Ocultar senha':'Mostrar senha');
    drawIcon(toggle.querySelector('.icon'),visible?'eyeoff':'eye');
  });
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('#navigation');
  const setMenu=open=>{
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
    drawIcon(toggle.querySelector('.icon'),open?'close':'menu');
    nav.classList.toggle('open',open);
  };
  toggle.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){setMenu(false);toggle.focus();}});
  document.addEventListener('click',e=>{if(nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target))setMenu(false);});
}
