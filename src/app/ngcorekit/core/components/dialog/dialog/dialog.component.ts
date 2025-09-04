import { animate, style, transition, trigger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, DestroyRef, Inject, inject, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DIALOG_DATA, DIALOG_REF } from '../dialog.tokens';

@Component({
  selector: 'app-dialog',
  imports: [
    CommonModule
  ],
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.css'],
  animations: [
    trigger('dialogFade', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.9)' }),
        animate('200ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ]),
      transition(':leave', [
        animate('150ms ease-in', style({ opacity: 0, transform: 'scale(0.95)' }))
      ])
    ])
  ]
})

export class DialogComponent implements OnInit, AfterViewInit {

  destroyRef = inject(DestroyRef);
  public modalRef = inject(DIALOG_REF);

  @ViewChild('dynamicContainer', { read: ViewContainerRef }) container!: ViewContainerRef;

  private instance: any;

  constructor(
    @Inject(DIALOG_DATA) public data: any
  ) { }

  ngOnInit() {
    this.initializeDialogFlags();
    this.initializeDialogDefaultActions();
  }

  ngAfterViewInit() {
    this.defineDialog();
  }

  handleAction(action: any) {
    if (typeof action.handler === 'function') {
      const result = action.handler();

      // If the result is a Promise or Observable, handle it async
      if (result instanceof Promise) {
        result.then(res => {
          this.modalRef.close(res);
        }).catch(err => {
          console.error('Action handler promise rejected:', err);
          this.modalRef.close(null);
        });
      } else if (result?.subscribe) {
        result.subscribe({
          next: (res: any) => this.modalRef.close(res),
          error: (err: any) => {
            console.error('Action handler observable error:', err);
            this.modalRef.close(null);
          }
        });
      } else {
        // For synchronous results or undefined
        this.modalRef.close(result);
      }
    } else {
      this.modalRef.close();
    }
  }

  defineDialog() {
    if (this.data?.component) {
      this.container.clear();

      const compRef = this.container.createComponent(this.data.component);
      this.instance = compRef.instance as any;

      if (this.data.data) {
        Object.assign(this.instance, this.data.data);
      }

      // Optional reactive hook
      if (this.instance.afterSave$) {
        this.instance.afterSave$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result: any) => {
          this.modalRef.close(result);
        });
      }
    }
  }

  close() {
    this.modalRef.close();
  }

  private initializeDialogFlags() {
    const defaultConfig: any = {
      isShowHeader: true,
      isShowFooter: true,
      isShowCancelButton: true,
      isShowSaveButton: true,
      isCloseBackdropClick: false,
    };

    for (const key in defaultConfig) {
      if (this.data[key] === null || this.data[key] === undefined) {
        this.data[key] = defaultConfig[key];
      }
    }
  }

  private initializeDialogDefaultActions() {
    // Set default actions if not provided
    if (!this.data.actions) {
      this.data.actions = [
        {

          label: 'Cancel',
          isShow: this.data.isShowCancelButton,
          handler: () => this.instance?.onCancel?.()
        },
        {
          label: 'Save',
          isShow: this.data.isShowSaveButton,
          handler: () => this.instance?.onSave?.()
        }
      ];
    }
  }

}
