import { RenderMode, ServerRoute } from '@angular/ssr';


export const serverRoutes: ServerRoute[] = [
  {
    path: 'user/test/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'user/check/:id',
    renderMode: RenderMode.Server

  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
