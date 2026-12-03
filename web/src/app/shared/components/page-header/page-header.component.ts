import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  template: `<header><h1>{{ title() }}</h1></header>`,
})
export class PageHeader {
  readonly title = input.required<string>();
}
