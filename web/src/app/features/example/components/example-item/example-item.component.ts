import { Component, input, output } from '@angular/core';
import { ExampleItem } from '@models/example-item.model';
import { TruncatePipe } from '@shared/pipes/truncate.pipe';

/** Presentational: inputs/outputs only. */
@Component({
  selector: 'app-example-item',
  imports: [TruncatePipe],
  template: `
    <article>
      <h2>{{ item().title }}</h2>
      <p>{{ item().description | truncate: 80 }}</p>
      <button type="button" (click)="selected.emit(item())">Select</button>
    </article>
  `,
})
export class ExampleItemComponent {
  readonly item = input.required<ExampleItem>();
  readonly selected = output<ExampleItem>();
}
