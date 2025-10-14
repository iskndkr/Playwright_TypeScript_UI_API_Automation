# Playwright Automation Project

Bu proje, Playwright kullanarak UI ve API test otomasyonu yapmak için oluşturulmuştur.

## Proje Yapısı

```
playwright_automation_project/
├── tests/
│   ├── ui/              # UI testleri
│   ├── api/             # API testleri
│   └── fixtures/        # Test fixture'ları
├── pages/               # Page Object Model sınıfları
├── utils/               # Yardımcı fonksiyonlar
├── config/              # Konfigürasyon dosyaları
├── test-data/           # Test verileri
├── playwright.config.ts # Playwright konfigürasyonu
├── tsconfig.json        # TypeScript konfigürasyonu
└── .env                 # Environment variables (gitignore'da)
```

## Kurulum

### 1. Bağımlılıkları yükleyin:
```bash
npm install
```

### 2. Playwright browser'ları yükleyin:
```bash
npx playwright install
```

### 3. Environment variables ayarlayın:
`.env` dosyasını düzenleyin ve gerekli değişkenleri ekleyin:
```
BASE_URL=https://your-app-url.com
API_URL=https://your-api-url.com
TIMEOUT=30000
HEADLESS=false
```

## Test Çalıştırma

### Tüm testleri çalıştır:
```bash
npm test
```

### Headed modda çalıştır (browser görünür):
```bash
npm run test:headed
```

### UI modda çalıştır (interaktif):
```bash
npm run test:ui
```

### Debug modda çalıştır:
```bash
npm run test:debug
```

### Belirli bir browser'da çalıştır:
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Test raporunu görüntüle:
```bash
npm run report
```

## Test Yazma

### UI Test Örneği:
```typescript
import { test, expect } from '@playwright/test';

test('örnek UI testi', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

### Page Object Model Kullanımı:
```typescript
import { BasePage } from '@pages/BasePage';

export class LoginPage extends BasePage {
  async login(username: string, password: string) {
    await this.page.fill('#username', username);
    await this.page.fill('#password', password);
    await this.page.click('button[type="submit"]');
  }
}
```

### API Test Örneği:
```typescript
import { test, expect } from '@playwright/test';

test('örnek API testi', async ({ request }) => {
  const response = await request.get('https://api.example.com/users');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('users');
});
```

## Code Generation

Playwright'ın code generation özelliğini kullanarak test oluşturabilirsiniz:
```bash
npm run codegen
```

## Best Practices

1. **Page Object Model kullanın**: Sayfaları ayrı sınıflar olarak modelleyin
2. **Test verilerini ayırın**: test-data klasöründe saklayın
3. **Fixtures kullanın**: Tekrar eden setup/teardown işlemleri için
4. **Environment variables kullanın**: Hassas bilgileri .env dosyasında saklayın
5. **Paralel test çalıştırın**: Performance için fullyParallel: true
6. **Trace kullanın**: Hataları debug etmek için trace özelliğini aktif tutun


## Kaynaklar

- [Playwright Documentation](https://playwright.dev/)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)

## Lisans

ISC
