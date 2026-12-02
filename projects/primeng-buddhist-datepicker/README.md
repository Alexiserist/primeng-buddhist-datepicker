# 📅 Primeng Buddhist Datepicker

This library extends the [PrimeNG Datepicker](https://primeng.org/datepicker) to support **Buddhist Year (BE)** display.

> ✅ Built with [Angular CLI](https://github.com/angular/angular-cli)  
> 📦 Supports **PrimeNG** and **Angular** version mapping as shown below

---

## 🔄 Version Compatibility

| Angular Version        | Library Version                       | Install Command                                  |
| ---------------------- | ------------------------------------- | ------------------------------------------------ |
| `^22.1.0`              | `primeng-buddhist-year-datepicker@22` | `npm i primeng-buddhist-year-datepicker@^22.0.0` |
| `^21.0.0`              | `primeng-buddhist-year-datepicker@21` | `npm i primeng-buddhist-year-datepicker@^21.0.0` |
| `^20.0.0`              | `primeng-buddhist-year-datepicker@20` | `npm i primeng-buddhist-year-datepicker@^20.0.0` |
| `^19.0.0`              | `primeng-buddhist-year-datepicker@19` | `npm i primeng-buddhist-year-datepicker@^19.0.0` |
| `^17.0.0` to `<19.0.0` | `primeng-buddhist-year-datepicker@17` | `npm i primeng-buddhist-year-datepicker@^17.0.0` |

> ⚠️ Make sure to match the correct version of the library with your Angular version.

Version 22 uses PrimeNG 22.1.6 or newer within major 22 and the Aura preset from `@primeuix/themes`. PrimeNG 22 uses [PrimeUI licensing](https://primeui.dev/nextchapter). Applications can configure their key with [`providePrimeNG`](https://blog.primeui.dev/blog/setting-up-a-primeui-license-key/).

---

## 🧪 Run Demo App

To see the component in action:

Use Node.js 22.22.3 or later in the 22.x line, 24.15.0 or later in the 24.x line, or Node.js 26.x.

```bash
npm ci

npm run build -- primeng-buddhist-datepicker

npm start -- demo-app
```

## 🧪 Import Modules Into Component

```
import { DatePickerModule } from 'primeng-buddhist-year-datepicker';
```

## How to use

selector datepicker the same as primeng add only [isBudhistYear] = true or false

```
@Component({
  selector: 'your-component',
  standalone: true,
  imports: [DatePickerModule],
  template: `
    <p-date-picker
      [isBudhistYear]="true"
      [inputBudhistYear]="false"
      [outputBudhistYear]="true"
      dateFormat="dd/mm/yy"
      placeholder="Select a date"
    ></p-date-picker>
  `
})
export class YourComponent {}
```
