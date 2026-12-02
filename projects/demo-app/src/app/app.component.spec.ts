import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { appConfig } from './app.config';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: appConfig.providers,
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'demo-app' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('demo-app');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toBe('Buddhist Year DatePicker Demo');
    expect(compiled.querySelectorAll('p-date-picker input').length).toBe(4);
  });

  it('opens a Buddhist-year calendar and emits a Gregorian date', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.componentInstance.date1 = new Date(2025, 0, 15);
    fixture.detectChanges();
    await fixture.whenStable();

    const picker = (fixture.nativeElement as HTMLElement).querySelector('p-date-picker')!;
    picker.querySelector('input')!.dispatchEvent(new FocusEvent('focus'));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(picker.querySelector('.p-datepicker-select-year')?.textContent?.trim()).toBe('2568');
    picker.querySelector<HTMLElement>('.p-datepicker-day-cell[aria-label="20"]:not(.p-datepicker-other-month) .p-datepicker-day')!.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.date1).toEqual(new Date(2025, 0, 20));
  });
});
