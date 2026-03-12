import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Apuntes } from './components/apuntes/apuntes';
import { Glosario } from './components/glosario/glosario';
import { Historia } from './components/historia/historia';
import { Empresas } from './components/empresas/empresas';
import { Curiosidades } from './components/curiosidades/curiosidades';
import { Contacto } from './components/contacto/contacto';
import { Exit } from './components/exit/exit';
import { AdminMensajes } from './components/admin-mensajes/admin-mensajes';
import { authGuard } from './guards/auth-guard';
import { Login } from './components/login/login';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'home', component: Home},
    {path: 'apuntes', component: Apuntes},
    {path: 'glosario', component: Glosario},
    {path: 'historia', component: Historia},
    {path: 'empresas', component: Empresas},
    {path: 'curiosidades', component: Curiosidades},
    {path: 'contacto', component: Contacto},
    {path: 'exit', component: Exit},
    {path: 'admin-cele', component: AdminMensajes,
        canActivate: [authGuard] // <--- ¡BLOQUEADO!
    },
    {path: 'login', component: Login},
];
