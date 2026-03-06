// tests/auction/unauth_homepage_test.ts
import HomePage from '../../src/pages/HomePage';
import LoginPage from '../../src/pages/LoginPage';

Feature('Авторизация')
  .tag('@smoke')
  .tag('@homepage');

Scenario(
  'TC-00UC-01 | Успешная авторизация',
  async ({ I }) => {
    const homePage = new HomePage(I);
    const loginPage = new LoginPage(I);
    // Открываем страницу
    await homePage.open();
  //  Авторизация
    await loginPage.fillLogFormValidCred();
    I.say('TC-00UC-01 пройден успешно ✓');
  }
)
  .tag('TC-00UC-01')
  .tag('critical')
  .retry(0);