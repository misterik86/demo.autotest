# Автотесты [Площадка электронных торгов]

UI-автотесты на **CodeceptJS + TypeScript + Playwright**.

## 📁 Структура
├── pages/ # Page Objects (логика страниц)<br>
├── locators/ # Селекторы (CSS/XPath) — отдельно от логики<br>
├── tests/ # Тесты по модулям<br>
│ ├── auction/ # тесты аукциона<br>
│ ├── auth/ # тесты авторизации<br>
│ └── profile/ # тесты ЛК

text

## 🔧 Установка

```bash
npm install
npx playwright install
🚀 Запуск
bash
# Все тесты
npx codeceptjs run

# По модулям
npx codeceptjs run tests/auth
npx codeceptjs run tests/auction
npx codeceptjs run tests/profile

# С шагами
npx codeceptjs run --steps
🏗 Особенности
Page Object — методы страниц в /pages

Локаторы отдельно — все селекторы в /locators (удобно править)

Модульность — тесты разбиты по функционалу

Кастомные проверки — например, noDuplicatSee() для уникальности лотов

📌 Пример
typescript
// Заполнение профиля ИП
await lkPages.letAccountType();
await lkPages.fillCompanyName();
await lkPages.INNName();
⚙️ Конфиг
typescript
// codecept.conf.ts
tests: './tests/**/*.test.ts',
include: {
  homePage: './pages/HomePage.ts',
  loginPage: './pages/LoginPage.ts',
  lkPages: './pages/LKPage.ts'
}


