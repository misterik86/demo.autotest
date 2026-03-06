
import HomePage from '../../src/pages/HomePage';
import RegistrationPage from '../../src/pages/RegistrationPage';

Feature('Открытие формы регистрации')
  .tag('@auth');

Scenario(
  'TC-02UC-01 | Клик по "Регистрация" открывает форму регистрации',
  async ({ I }) => {
    const homePage = new HomePage(I);
    const registrationPage = new RegistrationPage(I);

    // Шаг 1: Открываем главную страницу 
    await homePage.open();

    // Шаг 2: Кликаем по кнопке "Регистрация" и проверяем появление формы
    await registrationPage.openViaHeader();
    await registrationPage.expectRegFormVisible();


    I.say('TC-02UC-01 пройден успешно ✓');
  }
)
  .tag('TC-02UC-01')
  .tag('critical')
  .retry(0); 