import HomePage from '../../src/pages/HomePage';
import RegistrationPage from '../../src/pages/RegistrationPage';

Feature('Регистрация со слабым паролем меньше 8 символов')
  .tag('@registration')
  .tag('@Medium')

Scenario(
  'TC-05UC-02 | Ошибка, Пароль должен быть не менее 8 символов',
  async ({ I }) => {
      const homePage = new HomePage(I);
      const registrationPage = new RegistrationPage(I);
    
    // 1. Открываем сайт
    await homePage.open();

    // 2. Заполняем форму регистрации
    await registrationPage.fillRegFormWiakPass();
    

    // 3. Проверяем что появляется текст ошибки
    await registrationPage.seewiakPassErr();

    I.say('TC-05UC-02 пройден успешно ✓')

  }
)
  .tag('TC-05UC-02')
  .retry(0);