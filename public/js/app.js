import {session} from './api.js';
import {initUI} from './ui.js';
import {initHome,initAnimals,initShelters} from './catalog.js';
import {renderNavigation,initAuth,initAccountLanding,initProfile} from './account.js';

initUI();
const page=document.body.dataset.page;
const account=session();
account.then(data=>renderNavigation(data),()=>renderNavigation(null,true));
switch(page) {
  case 'inicio': initHome(); break;
  case 'animais': initAnimals(account); break;
  case 'abrigos': initShelters(account); break;
  case 'perfil': initProfile(account); break;
  case 'conta': initAccountLanding(account); break;
  case 'login':
  case 'cadastro':
  case 'recuperar':
  case 'redefinir': initAuth(page); break;
}
