import {api,saveToken,returnTo,loginLink,idOf} from './api.js';
import {el,icon,button,link,field,passwordField,feedbackNode,feedback,loading,showState,showError,toast,statusBadge,ageText,wireSubmit,confirmAction} from './ui.js';

export function renderNavigation(account,failed=false) {
  const node=document.querySelector('#account-links');
  if(failed) {
    node.replaceChildren(link('Entrar','/login','button outline small'),link('Minha conta','/conta','button primary small'));
    return;
  }
  if(!account) {
    node.replaceChildren(link('Entrar','/login','button outline small'),link('Criar conta','/cadastro','button primary small'));
    return;
  }
  const profile=link('Minha conta','/minha-conta','button outline small','user');
  if(document.body.dataset.page==='perfil')profile.setAttribute('aria-current','page');
  const logout=button('Sair','button plain small',async()=>{
    logout.disabled=true;
    try {
      await api('/logout',{method:'POST'});
      saveToken(null);location.assign('/');
    }catch(error){toast(error.message,true);logout.disabled=false;}
  },'logout');
  node.replaceChildren(profile,logout);
}
export function initAuth(page) {
  const form=document.querySelector('#auth-form');
  if(!form)return;
  let resetToken=null;
  if(page==='redefinir') {
    resetToken=new URLSearchParams(location.search).get('token');
    // Remove o token do endereço depois de capturá-lo; não o persiste no armazenamento.
    if(resetToken)history.replaceState(null,'',location.pathname);
    if(!resetToken) {
      feedback(form,'Link inválido ou ausente. Solicite um novo link.');
      for(const input of form.elements)input.disabled=true;
      return;
    }
  }
  if(page==='login' && new URLSearchParams(location.search).get('cadastro')==='ok') {
    feedback(form,'Cadastro concluído. Entre na sua conta.',true);
  }
  // Mantém um destino válido durante a navegação login/cadastro.
  if(page==='login' || page==='cadastro') {
    const next=new URLSearchParams(location.search).get('next');
    if(next)document.querySelectorAll('.auth-switch a').forEach(a=>{
      if(['/login','/cadastro'].includes(new URL(a.href).pathname))a.href=new URL(a.href).pathname+'?next='+encodeURIComponent(returnTo());
    });
  }
  wireSubmit(form,async values=>{
    if(page==='login') {
      const response=await api('/login',{method:'POST',body:{email:values.email.trim(),senha:values.senha}});
      saveToken(response.token);
      location.assign(returnTo());
    } else if(page==='cadastro') {
      if(!values.nome.trim())throw new Error('Informe seu nome.');
      if(values.senha!==values.confirmacao)throw new Error('As senhas precisam ser iguais.');
      await api('/api/cadastro',{method:'POST',body:{nome:values.nome.trim(),email:values.email.trim(),senha:values.senha}});
      const next=returnTo();
      location.assign('/login?cadastro=ok&next='+encodeURIComponent(next));
    } else if(page==='recuperar') {
      const response=await api('/api/recuperar-senha',{method:'POST',body:{email:values.email.trim()}});
      feedback(form,response.mensagem || 'Se o e-mail estiver cadastrado, você receberá as instruções de recuperação.',true);
    } else if(page==='redefinir') {
      if(values.senha!==values.confirmacao)throw new Error('As senhas precisam ser iguais.');
      const response=await api('/api/redefinir-senha',{method:'POST',body:{token:resetToken,senha:values.senha}});
      resetToken=null;form.reset();
      const message=el('div','state');
      message.append(el('h3','','Senha redefinida'),el('p','',response.mensagem || 'Sua senha foi redefinida.'),link('Entrar na minha conta','/login','button primary'));
      form.replaceWith(message);message.querySelector('a').focus();
    }
  });
}
export async function initAccountLanding(accountPromise) {
  const target=document.querySelector('#account-landing');
  try {
    const account=await accountPromise;
    if(account)location.replace('/minha-conta');
    else {
      target.replaceChildren(el('p','','Entre na sua conta para acessar seu perfil ou crie uma nova conta.'));
      const actions=el('div','hero-actions');actions.append(link('Entrar','/login','button primary'),link('Criar conta','/cadastro','button outline'));target.append(actions);
    }
  }catch(error){showError(target,error,()=>location.reload());}
}
function profilePanel(profile,account,onProfileChange) {
  const name=profile.nome || 'Usuário',email=profile.email || '';
  const card=el('section','profile-card');
  const overview=el('div','profile-overview');
  const avatar=el('span','avatar',name.trim().split(/\s+/).slice(0,2).map(part=>part[0]?.toUpperCase()).join('') || 'P');
  avatar.setAttribute('aria-hidden','true');
  const personal=el('div');
  personal.append(el('h2','',name),el('p','',email));
  if(account?.admin===true)personal.append(el('p','','Administrador'));
  overview.append(avatar,personal);
  card.append(overview);
  const editForm=el('form','stack');editForm.method='post';
  const grid=el('div','profile-form-grid');
  grid.append(field('Nome completo','nome',{value:name,attrs:{autocomplete:'name'}}),field('E-mail','email',{type:'email',value:email,attrs:{autocomplete:'email'}}));
  editForm.append(grid,feedbackNode());
  const actions=el('div','profile-actions');
  const submit=button('Salvar alterações','button primary');submit.type='submit';
  const toggle=button('Alterar senha','button outline',()=>{
    const open=passwordSection.hidden;
    passwordSection.hidden=!open;toggle.setAttribute('aria-expanded',String(open));
    if(open)passwordSection.querySelector('input').focus();
    else{passwordForm.reset();feedback(passwordForm,null);}
  },'key');
  toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','password-section');
  actions.append(submit,toggle);editForm.append(actions);card.append(editForm);
  wireSubmit(editForm,async values=>{
    if(!values.nome.trim())throw new Error('Informe seu nome.');
    const response=await api('/api/minha-conta',{method:'PUT',body:{nome:values.nome.trim(),email:values.email.trim()}});
    const updated=response.usuario || {nome:values.nome.trim(),email:values.email.trim()};
    personal.querySelector('h2').textContent=updated.nome;
    personal.querySelector('p').textContent=updated.email;
    avatar.textContent=updated.nome.trim().split(/\s+/).slice(0,2).map(part=>part[0]?.toUpperCase()).join('');
    editForm.elements.namedItem('nome').value=updated.nome;
    editForm.elements.namedItem('email').value=updated.email;
    onProfileChange?.(updated);
    feedback(editForm,response.mensagem || 'Perfil atualizado.',true);
  });
  const passwordSection=el('div','password-section');passwordSection.id='password-section';passwordSection.hidden=true;
  passwordSection.append(el('h3','','Alterar senha'));
  const passwordForm=el('form','stack');passwordForm.method='post';
  passwordForm.append(passwordField('Senha atual','senhaAtual','current-password'),passwordField('Nova senha (mínimo 6 caracteres)','novaSenha','new-password',true),passwordField('Confirme a nova senha','confirmacao','new-password',true),feedbackNode());
  const save=button('Salvar nova senha','button primary');save.type='submit';passwordForm.append(save);
  wireSubmit(passwordForm,async values=>{
    if(values.novaSenha!==values.confirmacao)throw new Error('As senhas precisam ser iguais.');
    const response=await api('/api/minha-conta/senha',{method:'PUT',body:{senhaAtual:values.senhaAtual,novaSenha:values.novaSenha}});
    passwordForm.reset();
    feedback(passwordForm,response.mensagem || 'Senha alterada com sucesso.',true);
  });
  passwordSection.append(passwordForm);card.append(passwordSection);
  return card;
}
function historyPanel(profile) {
  const card=el('section','profile-card');
  card.append(el('h2','','Minhas adoções'));
  const list=el('div','history-list');
  const adoptions=Array.isArray(profile.adocoes)?profile.adocoes:[];
  if(!adoptions.length)showState(list,'Nenhuma adoção por enquanto','Seus pedidos de adoção aparecerão aqui.',{href:'/animais',actionLabel:'Conhecer animais'});
  else for(const adoption of adoptions) {
    const animal=adoption.animal || {};
    const row=el('article','history-row');
    const pet=el('div','history-pet');
    const info=el('div');info.append(el('h3','',animal.nome || 'Animal'),el('p','',[animal.especie,ageText(animal.idade)].filter(Boolean).join(' · ')));
    pet.append(icon('paw'),info);row.append(pet,statusBadge(adoption.status));list.append(row);
  }
  card.append(list);
  return card;
}
function deletePanel(profile) {
  const card=el('section','profile-card profile-danger');
  const text=el('div');
  text.append(el('h2','','Excluir conta'),el('p','','A exclusão é permanente e pode remover dados vinculados.'));
  card.append(text,button('Excluir minha conta','button outline',()=>{
    confirmAction('Excluir sua conta','Tem certeza? Esta ação é irreversível e poderá remover seus dados e registros vinculados.',async()=>{
      await api('/api/minha-conta/'+encodeURIComponent(idOf(profile)),{method:'DELETE'});
      saveToken(null);location.assign('/');
    },'Excluir minha conta',true);
  }));
  return card;
}
export async function initProfile(accountPromise) {
  const target=document.querySelector('#profile');
  async function refresh() {
    loading(target,'Carregando sua conta…');
    try {
      const profile=await api('/api/minha-conta');
      let account=null;
      try{account=await accountPromise;}catch{ /* não impede carregar a conta existente */ }
      target.replaceChildren(profilePanel(profile,account,updated=>{
        if(account){account.nome=updated.nome;renderNavigation(account);}
      }),historyPanel(profile));
      if(idOf(profile))target.append(deletePanel(profile));
      target.setAttribute('aria-busy','false');
    }catch(error){
      if(error.status===401 || (error.status===404 && error.message.startsWith('Faça login'))) {
        saveToken(null);location.replace(loginLink('/minha-conta'));return;
      }
      showError(target,error,refresh);
    }
  }
  refresh();
}
