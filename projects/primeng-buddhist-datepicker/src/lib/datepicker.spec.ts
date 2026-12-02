import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { DatePickerModule } from './datepicker';

@Component({
    imports: [DatePickerModule, FormsModule],
    template: `
        <p-date-picker
            [inline]="true"
            [isBudhistYear]="true"
            [inputBudhistYear]="true"
            [outputBudhistYear]="true"
            [(ngModel)]="date"
        />
    `
})
class DatePickerHost {
    date = new Date(2568, 0, 15);
}

describe('DatePicker', () => {
    it('keeps the Buddhist year when reading and updating a Buddhist date', async () => {
        const fixture = TestBed.createComponent(DatePickerHost);
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();

        const calendar = fixture.nativeElement as HTMLElement;
        expect(calendar.querySelector('.p-datepicker-select-year')?.textContent?.trim()).toBe('2568');

        calendar.querySelector<HTMLElement>('.p-datepicker-day-cell[aria-label="20"]:not(.p-datepicker-other-month) .p-datepicker-day')!.click();
        await fixture.whenStable();

        expect(fixture.componentInstance.date).toEqual(new Date(2568, 0, 20));
    });
});
