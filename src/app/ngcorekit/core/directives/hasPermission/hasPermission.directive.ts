import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appHasPermission]'
})
export class HasPermissionDirective {

  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private vcr: ViewContainerRef,
    // private authService: AuthService
  ) { }

  @Input() set appHasPermission(permission: string) {
    // if (this.authService.hasPermission(permission)) {
    //   if (!this.hasView) {
    //     this.vcr.createEmbeddedView(this.templateRef);
    //     this.hasView = true;
    //   }
    // } else {
    //   if (this.hasView) {
    //     this.vcr.clear();
    //     this.hasView = false;
    //   }
    // }
  }

}
