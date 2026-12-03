import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ExampleItem } from '@models/example-item.model';
import { PageHeader } from '@shared/components/page-header/page-header.component';
import { ExampleItemComponent } from '../../components/example-item/example-item.component';
import { ExampleApi } from '../../services/example-api';

/** Smart container: loads data via the data-access service. */
@Component({
  selector: 'app-example-list',
  imports: [PageHeader, ExampleItemComponent],
  template: `
    <app-page-header title="Example feature" />
    @if (items.isLoading()) {
      <p>Loading…</p>
    } @else if (items.error()) {
      <p>Could not load items.</p>
    } @else {
      @for (item of items.value() ?? []; track item.id) {
        <app-example-item [item]="item" (selected)="selected.set($event)" />
      } @empty {
        <p>No items.</p>
      }
    }
    @if (selected(); as current) {
      <p>Selected: {{ current.title }}</p>
    }
  `,
})
export class ExampleList {
  private readonly api = inject(ExampleApi);
  protected readonly selected = signal<ExampleItem | null>(null);
  protected readonly items = rxResource({ stream: () => this.api.getItems() });
}
