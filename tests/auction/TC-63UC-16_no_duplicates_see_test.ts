// tests/auction/unauth_homepage_test.ts
import HomePage from '../../src/pages/HomePage';

Feature('Главная страница, открытие')
  .tag('@smoke')
  .tag('@unauth')
  .tag('@homepage');

Scenario(
  'TC-63UC-16 | Отображение главной страницы для неавторизованного пользователя',
  async ({ I }) => {
    const homePage = new HomePage(I);
    // Открываем страницу
    await homePage.open();
    // Проверяем видимость элементов для не авторизованного пользователя
    await homePage.noDuplicatSee();

    I.say('TC-63UC-16 пройден успешно дублей не обнаружено ✓');
  }
)
  .tag('TC-63UC-16')
  .retry(0);