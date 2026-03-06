// tests/auction/unauth_homepage_test.ts
import HomePage from '../../src/pages/HomePage';

Feature('Главная страница, открытие')
  .tag('@smoke')
  .tag('@unauth')
  .tag('@homepage');

Scenario(
  'TC-01UC-01 | Отображение главной страницы для неавторизованного пользователя',
  async ({ I }) => {
    const homePage = new HomePage(I);
    // Открываем страницу
    await homePage.open();
    // Проверяем видимость элементов для не авторизованного пользователя
    await homePage.expectUnauthenticatedView();

    I.say('TC-01UC-01 пройден успешно ✓');
  }
)
  .tag('TC-01UC-01')
  .tag('critical')
  .retry(0);