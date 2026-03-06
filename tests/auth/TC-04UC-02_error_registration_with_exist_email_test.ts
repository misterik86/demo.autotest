import HomePage from '../../src/pages/HomePage';
import RegistrationPage from '../../src/pages/RegistrationPage';

Feature('Регистрация с существующим email')
  .tag('@registration')
  .tag('@High')
  .tag('@email-verification');

Scenario(
  'TC-04UC-02 | Ошибка, Пользователь с такой электронной почтой уже существует',
  async ({ I }) => {
      const homePage = new HomePage(I);
      const registrationPage = new RegistrationPage(I);
    
    // 1. Открываем сайт
    await homePage.open();

    // 2. Заполняем форму регистрации
    await registrationPage.fillRegFormExistEmail();
    

    // 3. Проверяем что появляется текст ошибки
    await registrationPage.seeMailExistError();

    I.say('TC-04UC-02 пройден успешно ✓')

  }
)
  .tag('TC-04UC-02')
  .retry(1);