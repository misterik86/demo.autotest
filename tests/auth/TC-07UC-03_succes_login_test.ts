import HomePage from '../../src/pages/HomePage';
import LoginPage from '../../src/pages/LoginPage';

Feature('Успешный логин')
  .tag('@login')
  .tag('@critical')

Scenario(
  'TC-07UC-02 | Успешный логин с валидными данными',
  async ({ I }) => {
      const homePage = new HomePage(I);
      const loginPage = new LoginPage(I);
    
    // 1. Открываем сайт
    await homePage.open();

    // 2. Заполняем форму регистрации
    await loginPage.fillLogFormValidCred();
    

    // 3. Проверяем что авторизовались
    await loginPage.seeConfLogin();

    I.say('TC-07UC-02 пройден успешно ✓')

  }
)
  .tag('TC-07UC-02')
  .retry(0);