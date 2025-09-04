import { Routes } from '@angular/router';
import { userRoutes } from './ngcorekit/feature/components/user/user.route';
import { HomeComponent } from './ngcorekit/feature/components/home/home.component';
import { CypressTestComponent } from './ngcorekit/feature/components/cypress-test/cypress-test.component';
import { LoginComponent } from './ngcorekit/feature/components/login/login.component';
import { RegisterComponent } from './ngcorekit/feature/components/register/register.component';
import { ProfileComponent } from './ngcorekit/feature/components/profile/profile.component';
import { authGuard } from './ngcorekit/core/guards/auth/auth.guard';
// import { decryptParamGuard } from './ngcorekit/core/guards/decryptParam/decryptParam.guard';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'user',
        children: userRoutes
    },
    {
        path: 'cypress',
        component: CypressTestComponent
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'register',
        component: RegisterComponent
    },
    {
        path: 'profile',
        component: ProfileComponent,
        canActivate: [
            authGuard, 
            // decryptParamGuard
        ]
    },

    {
        path: '**',
        component: HomeComponent
    }
];
