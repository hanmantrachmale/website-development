import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '@env/environment';
import { ExampleItem } from '@models/example-item.model';
import { TruncatePipe } from '@shared/pipes/truncate.pipe';
import { ExampleItemComponent } from './components/example-item/example-item.component';
import { ExampleApi } from './services/example-api';

describe('example feature', () => {
  it('ExampleApi builds URL from apiBaseUrl', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    TestBed.inject(ExampleApi).getItems().subscribe();
    TestBed.inject(HttpTestingController).expectOne(`${environment.apiBaseUrl}/examples`);
  });

  it('ExampleItemComponent emits selected', async () => {
    const item: ExampleItem = { id: 1, title: 'T', description: 'D' };
    const fixture = TestBed.createComponent(ExampleItemComponent);
    fixture.componentRef.setInput('item', item);
    let emitted: ExampleItem | undefined;
    fixture.componentInstance.selected.subscribe((i) => (emitted = i));
    await fixture.whenStable();
    (fixture.nativeElement as HTMLElement).querySelector('button')?.click();
    expect(emitted).toEqual(item);
  });

  it('TruncatePipe truncates long text', () => {
    const pipe = new TruncatePipe();
    expect(pipe.transform('abcdef', 3)).toBe('abc…');
    expect(pipe.transform('abc', 3)).toBe('abc');
  });
});
