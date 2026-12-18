import {api,session,idOf,loginLink} from './api.js';
import {el,icon,button,link,statusBadge,ageText,photo,field,loading,showState,showError,results,toast,modal,closeModal,dialogForm,confirmAction} from './ui.js';

function animalMeta(animal) {
  const meta=el('div','pet-meta');
  const species=el('span');species.append(icon('paw'),document.createTextNode(animal.especie || 'Espécie não informada'));
  const age=el('span');age.append(icon('clock'),document.createTextNode(ageText(animal.idade)));
  meta.append(species,age);
  return meta;
}
function animalCard(animal,{admin=false,refresh}={}) {
  const card=el('article','pet-card');
  card.append(photo(animal));
  const body=el('div','pet-body');
  body.append(el('h3','',animal.nome || 'Nome não informado'),animalMeta(animal));
  const id=idOf(animal);
  if(id) {
    const actions=el('div','pet-actions');
    actions.append(button('Ver detalhes','button outline',()=>showAnimal(id,refresh)));
    if(animal.situacao==='Disponivel')actions.append(button('Solicitar adoção','button primary',()=>adopt(animal,refresh),'heart'));
    body.append(actions);
    if(admin) {
      const adminActions=el('div','admin-actions');
      adminActions.append(button('Editar','button small outline',()=>editAnimal(animal,refresh),'edit'),button('Excluir','button small outline',()=>deleteRecord('animais',animal,refresh,'animal'),'trash'));
      body.append(adminActions);
    }
  }
  card.append(body);
  return card;
}
async function showAnimal(id,refresh) {
  const content=el('div');
  loading(content,'Carregando detalhes…');
  modal('Detalhes do animal',content);
  try {
    const animal=await api('/api/animais/'+encodeURIComponent(id));
    content.replaceChildren(photo(animal),el('h3','detail-name',animal.nome || 'Nome não informado'),animalMeta(animal));
    const actions=el('div','dialog-actions');
    actions.append(button('Fechar','button outline',()=>closeModal()));
    if(animal.situacao==='Disponivel')actions.append(button('Solicitar adoção','button primary',()=>adopt(animal,refresh),'heart'));
    content.append(actions);content.setAttribute('aria-busy','false');
  } catch(error) {
    showError(content,error,()=>showAnimal(id,refresh));
  }
}
function adopt(animal,refresh) {
  const id=idOf(animal);
  if(!id || animal.situacao!=='Disponivel')return;
  confirmAction('Solicitar adoção', 'Deseja demonstrar interesse em adotar '+(animal.nome || 'este animal')+'? Sua solicitação ficará em processo e poderá ser acompanhada na sua conta.',async()=>{
    if(!await session()) {
      location.assign(loginLink(location.pathname+location.search));return;
    }
    try {
      const response=await api('/api/adocoes',{method:'POST',body:{animalId:id}});
      toast(response.mensagem || 'Interesse registrado.');
      await refresh?.();
    } catch(error) {
      if(error.status===401 || (error.status===404 && error.message.startsWith('Faça login'))) {
        location.assign(loginLink(location.pathname+location.search));return;
      }
      if(error.status===404)await refresh?.();
      throw error;
    }
  },'Confirmar interesse');
}
function editAnimal(animal,refresh) {
  const id=idOf(animal);
  const isEdit=Boolean(id);
  const grid=el('div','form-grid');
  const name=field('Nome','nome',{value:animal?.nome}); name.classList.add('full');
  grid.append(name,field('Espécie','especie',{value:animal?.especie,attrs:{minlength:3}}),field('Idade (anos)','idade',{type:'number',value:animal?.idade,attrs:{min:0,step:1}}),
    field('Situação','situacao',{value:animal?.situacao || 'Disponivel',options:[['Disponivel','Disponível'],['Em processo','Em processo'],['Adotado','Adotado']]}));
  const cover=field('URL da fotografia','cover',{type:'url',required:false,value:animal?.cover && !animal.cover.includes('placehold.co') ? animal.cover : '',attrs:{placeholder:'https://…'}});
  cover.classList.add('full');grid.append(cover);
  const helper=el('p','help','Use uma URL HTTPS. A API não possui upload de imagens nem remoção explícita da fotografia; deixe em branco para manter a foto atual ao editar.');
  const form=dialogForm([grid,helper],isEdit?'Salvar alterações':'Cadastrar animal',async values=>{
    const nome=values.nome.trim(),especie=values.especie.trim(),idade=Number(values.idade);
    if(!nome || especie.length<3 || !Number.isInteger(idade) || idade<0)throw new Error('Informe nome, espécie válida e idade em anos inteiros.');
    const body={nome,especie,idade,situacao:values.situacao};
    if(values.cover.trim()) {
      const parsed=new URL(values.cover.trim());
      if(parsed.protocol!=='https:' || parsed.username || parsed.password)throw new Error('A fotografia deve usar uma URL HTTPS sem credenciais.');
      body.cover=parsed.href;
    }
    await api(isEdit?'/api/animais/'+encodeURIComponent(id):'/api/animais',{method:isEdit?'PATCH':'POST',body});
    closeModal(true);toast(isEdit?'Animal atualizado.':'Animal cadastrado.');await refresh();
  });
  modal(isEdit?'Editar animal':'Cadastrar animal',form);
}
function deleteRecord(resource,item,refresh,label) {
  const id=idOf(item);
  if(!id)return;
  confirmAction('Excluir '+label,'Confirma a exclusão de '+(item.nome || 'este registro')+'? Essa ação não pode ser desfeita.',async()=>{
    const response=await api('/api/'+resource+'/'+encodeURIComponent(id),{method:'DELETE'});
    closeModal(true);toast(response.mensagem || 'Registro excluído.');await refresh();
  },'Excluir',true);
}
function shelterCard(shelter,{admin=false,refresh}={}) {
  const card=el('article','shelter-card');
  const badge=el('div','step-icon');badge.append(icon('home'));
  const address=shelter.endereco || {};
  const addressText=[address.rua,address.numero!==undefined && address.numero!==null ? String(address.numero):null,address.bairro,address.complemento].filter(Boolean).join(', ');
  const location=el('div','shelter-address');location.append(icon('pin'),el('p','',addressText || 'Endereço não informado'));
  const rating=el('div','rating');rating.append(icon('star'),document.createTextNode(typeof shelter.avaliacao==='number'?'Avaliação: '+shelter.avaliacao.toLocaleString('pt-BR')+' / 5':'Avaliação não informada'));
  card.append(badge,el('h3','',shelter.nome || 'Nome não informado'),location,rating);
  if(admin && idOf(shelter)) {
    const actions=el('div','card-actions');
    actions.append(button('Editar','button small outline',()=>editShelter(shelter,refresh),'edit'),button('Excluir','button small outline',()=>deleteRecord('abrigos',shelter,refresh,'abrigo'),'trash'));
    card.append(actions);
  }
  return card;
}
function editShelter(shelter,refresh) {
  const id=idOf(shelter),address=shelter?.endereco || {};
  const grid=el('div','form-grid');
  const name=field('Nome do abrigo','nome',{value:shelter?.nome});name.classList.add('full');
  const rating=field('Avaliação (0 a 5)','avaliacao',{type:'number',value:shelter?.avaliacao,attrs:{min:0,max:5,step:1}});
  const street=field('Rua','rua',{value:address.rua});street.classList.add('full');
  grid.append(name,street,field('Número','numero',{type:'number',value:address.numero,attrs:{min:0,step:1}}),field('Bairro','bairro',{value:address.bairro}),field('Complemento (opcional)','complemento',{value:address.complemento,required:false}),rating);
  const form=dialogForm([grid],id?'Salvar alterações':'Cadastrar abrigo',async values=>{
    const nome=values.nome.trim(),rua=values.rua.trim(),bairro=values.bairro.trim(),numero=Number(values.numero),avaliacao=Number(values.avaliacao);
    if(!nome || !rua || !bairro || !Number.isInteger(numero) || numero<0 || !Number.isInteger(avaliacao) || avaliacao<0 || avaliacao>5)throw new Error('Preencha os dados do abrigo com número inteiro e avaliação de 0 a 5.');
    const body={nome,endereco:{rua,bairro,numero,complemento:values.complemento.trim()},avaliacao};
    await api(id?'/api/abrigos/'+encodeURIComponent(id):'/api/abrigos',{method:id?'PUT':'POST',body});
    closeModal(true);toast(id?'Abrigo atualizado.':'Abrigo cadastrado.');await refresh();
  });
  modal(id?'Editar abrigo':'Cadastrar abrigo',form);
}
export function initHome() {
  const animals=document.querySelector('#home-animals');
  const shelters=document.querySelector('#home-shelters');
  async function loadAnimals(){
    loading(animals,'Carregando animais…');
    try {
      const data=await api('/api/animais?disponibilidade=Disponivel');
      if(!Array.isArray(data))throw new Error('Resposta inesperada da API.');
      const list=data.filter(item=>item.situacao==='Disponivel').slice(0,3);
      if(!list.length)showState(animals,'Nenhum animal disponível no momento','Volte mais tarde para conhecer novos animais.',{href:'/animais',actionLabel:'Ver todos os animais'});
      else results(animals,'card-grid',list,item=>animalCard(item,{refresh:loadAnimals}),false);
    } catch(error){showError(animals,error,loadAnimals);}
  }
  async function loadShelters(){
    loading(shelters,'Carregando abrigos…');
    try {
      const data=await api('/api/abrigos');
      if(!Array.isArray(data))throw new Error('Resposta inesperada da API.');
      if(!data.length)showState(shelters,'Nenhum abrigo cadastrado','Os abrigos serão exibidos assim que forem cadastrados.',{symbol:'home'});
      else results(shelters,'shelter-grid',data.slice(0,3),item=>shelterCard(item),false);
    } catch(error){showError(shelters,error,loadShelters);}
  }
  loadAnimals();loadShelters();
}
async function permissions(accountPromise,newButton) {
  try {
    const account=await accountPromise;
    const admin=account?.admin===true;
    newButton.hidden=!admin;
    return admin;
  } catch(error) {
    const note=document.querySelector('#permission-note');
    note.hidden=false;note.textContent='Não foi possível verificar as permissões. Recarregue a página para tentar novamente.';
    return false;
  }
}
export async function initAnimals(accountPromise) {
  const target=document.querySelector('#animals');
  const filters=document.querySelector('#filters');
  const create=document.querySelector('#new-animal');
  let admin=false,request;
  // Permite voltar à mesma busca após entrar na conta.
  const initial=new URLSearchParams(location.search);
  for(const name of ['animal','anos','disponibilidade']) {
    if(initial.has(name))filters.elements.namedItem(name).value=initial.get(name);
  }
  if(!filters.reportValidity())filters.reset();
  async function refresh(){
    request?.abort();
    const controller=new AbortController();request=controller;
    const values=Object.fromEntries(new FormData(filters));
    const params=new URLSearchParams();
    if(values.animal.trim())params.set('animal',values.animal.trim());
    if(values.anos!=='')params.set('anos',values.anos);
    if(values.disponibilidade)params.set('disponibilidade',values.disponibilidade);
    const query=params.toString();
    history.replaceState(null,'',location.pathname+(query?'?'+query:''));
    loading(target,'Carregando animais…');
    try {
      const data=await api('/api/animais'+(query?'?'+query:''),{signal:controller.signal});
      if(controller.signal.aborted)return;
      if(!Array.isArray(data))throw new Error('Resposta inesperada da API.');
      // MongoAnimalRepository ignora o valor numérico 0; garante a idade exata também nesse caso.
      const list=values.anos!==''?data.filter(animal=>animal.idade===Number(values.anos)):data;
      if(!list.length)showState(target,'Nenhum animal encontrado','Experimente outros filtros ou volte mais tarde.',{action:()=>{filters.reset();},actionLabel:'Limpar filtros'});
      else results(target,'card-grid',list,item=>animalCard(item,{admin,refresh}));
    }catch(error){if(!controller.signal.aborted)showError(target,error,refresh);}
  }
  filters.addEventListener('submit',event=>{event.preventDefault();if(filters.reportValidity())refresh();});
  filters.addEventListener('reset',()=>setTimeout(refresh,0));
  create.addEventListener('click',()=>editAnimal(null,refresh));
  // Exibe catálogo mesmo se a checagem de permissões falhar.
  refresh();
  admin=await permissions(accountPromise,create);
  if(admin)refresh();
}
export async function initShelters(accountPromise) {
  const target=document.querySelector('#shelters');
  const create=document.querySelector('#new-shelter');
  let admin=false,request;
  async function refresh(){
    request?.abort();const controller=new AbortController();request=controller;
    loading(target,'Carregando abrigos…');
    try {
      const data=await api('/api/abrigos',{signal:controller.signal});
      if(controller.signal.aborted)return;
      if(!Array.isArray(data))throw new Error('Resposta inesperada da API.');
      if(!data.length)showState(target,'Nenhum abrigo cadastrado','Os abrigos vão aparecer nesta página assim que forem cadastrados.',{symbol:'home'});
      else results(target,'shelter-grid',data,item=>shelterCard(item,{admin,refresh}));
    }catch(error){if(!controller.signal.aborted)showError(target,error,refresh);}
  }
  create.addEventListener('click',()=>editShelter(null,refresh));
  refresh();
  admin=await permissions(accountPromise,create);
  if(admin)refresh();
}
