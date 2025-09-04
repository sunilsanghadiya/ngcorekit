import { Routes } from "@angular/router";
import { TestComponent } from "../../../core/components/test/test.component";
import { decryptParamGuard } from "../../../core/guards/decryptParam/decryptParam.guard";
// import { userResolver } from "../../../core/resolvers/userresolver/user.resolver";

export const userRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./user/user.component').then(u => u.UserComponent)
    },
    {
        path: 'test/:id',
        component: TestComponent,
        canActivate: [decryptParamGuard],
        data: {
            getPrerenderParams: () => [{ id: '1' }, { id: '2' }]
        }
    },
    {
        path: 'check/:id',
        component: TestComponent,
        canActivate: [decryptParamGuard],
        data: {
            getPrerenderParams: () => [{ id: '1' }, { id: '2' }]
        }
    },
    // {
    //     path: ':id',
    //     loadComponent: () => import('./userdetails/userdetails.component').then(ud => ud.UserdetailsComponent),
    //     resolve: { user: userResolver }
    // }
]