import HomePage from '../../src/pages/HomePage';
import LoginPage from '../../src/pages/LoginPage';

Feature('Ошибка Логин с не валиной почтой')
  .tag('@login')
  .tag('@high')

Scenario(
  'TC-08UC-02 | Логин с не валидной почтой',
  async ({ I }) => {
      const homePage = new HomePage(I);
      const loginPage = new LoginPage(I);
    
    // 1. Открываем сайт
    await homePage.open();

    // 2. Заполняем форму регистрации
    await loginPage.fillLogFormInvalidEmail();
    

    // 3. Проверяем ошибку
    await loginPage.seeErrInvalEmail();

    I.say('TC-08UC-02 пройден успешно ✓')

  }
)
  .tag('TC-08UC-02')
  .retry(0);