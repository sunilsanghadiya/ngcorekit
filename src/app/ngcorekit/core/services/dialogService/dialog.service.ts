import { DialogComponent } from '../../components/dialog/dialog/dialog.component';
import { DialogRef } from '../../components/dialog/dialogref';
import { DIALOG_DATA, DIALOG_REF } from '../../components/dialog/dialog.tokens';
import {
  ApplicationRef,
  ComponentRef,
  createComponent,
  EnvironmentInjector,
  Injectable,
  Injector,
  Type
} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DialogService {
  constructor(
    private injector: Injector,
    private appRef: ApplicationRef,
    private envInjector: EnvironmentInjector
  ) { }

  open(component?: Type<any>, 
    config: { 
      data?: any, 
      title?: string, 
      actions?: any[], 
      isShowHeader?: boolean, 
      isShowFooter?: boolean,
      isShowCancelButton?: boolean,
      isShowSaveButton?: boolean
    } = {}) {
    const dialogRef = new DialogRef();
    const dialogData = {
      component,
      data: config?.data,
      title: config?.title,
      actions: config?.actions,
      isShowHeader: config?.isShowHeader,
      isShowCancelButton: config?.isShowCancelButton,
      isShowSaveButton: config?.isShowSaveButton
    };

    const customInjector = Injector.create({
      providers: [
        { provide: DIALOG_DATA, useValue: dialogData },
        { provide: DIALOG_REF, useValue: dialogRef }
      ],
      parent: this.injector,
    });

    const componentRef = createComponent(DialogComponent, {
      environmentInjector: this.envInjector,
      elementInjector: customInjector
    });

    this.appRef.attachView(componentRef.hostView);
    const domElem = (componentRef.hostView as any).rootNodes[0] as HTMLElement;
    document.body.appendChild(domElem);

    // Store the result to pass it through
    let dialogResult: any;

    dialogRef.afterClosed$.subscribe((result) => {
      dialogResult = result;
      this.detachDom(componentRef, domElem);
    });

    // Set up the close callback to preserve the result
    dialogRef._closeCallback = () => {
      // Additional cleanup if needed
    };

    return dialogRef;
  }

  private detachDom(componentRef: ComponentRef<any>, domElem: HTMLElement) {
    // Delay DOM removal to allow animation to play
    domElem.classList.add('fade-out');
    setTimeout(() => {
      this.appRef.detachView(componentRef.hostView);
      componentRef.destroy();
      domElem.remove();
    }, 200);
  }
}
