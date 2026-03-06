import HomePage from '../../src/pages/HomePage';
import RegistrationPage from '../../src/pages/RegistrationPage';

Feature('Регистрация без чек бокса ')
  .tag('@registration')
  .tag('@Medium')

Scenario(
  'TC-06UC-02 | Ошибка, Не установлен чек бокс согласия',
  async ({ I }) => {
      const homePage = new HomePage(I);
      const registrationPage = new RegistrationPage(I);
    
    // 1. Открываем сайт
    await homePage.open();

    // 2. Заполняем форму регистрации
    await registrationPage.fillRegFormWithoutCheck();
    

    // 3. Проверяем что появляется текст ошибки
    await registrationPage.seeWithoutCheckErr();

    I.say('TC-06UC-02 пройден успешно ✓')
    I.wait(5)
  }
)
  .tag('TC-06UC-02')
  .retry(0);