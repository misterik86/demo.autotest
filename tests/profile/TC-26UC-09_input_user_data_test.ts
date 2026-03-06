
import HomePage from '../../src/pages/HomePage';
import CatalogPage from '../../src/pages/CatalogPage';
import LoginPage from '../../src/pages/LoginPage';
import LK from '../../src/pages/LKPage';

Feature('Заполнение данных пользователя')
  .tag('@smoke')
  .tag('@Critical');

Scenario(
  'TC26-UC-09 | Заполнение данных пользователя в ЛК',
  async ({ I }) => {
    const homePage = new HomePage(I);
    const catalogPage = new CatalogPage(I);
    const loginPage = new LoginPage(I);
    const lk = new LK(I);
    // Открываем страницу
    await homePage.open();
  
    // Авторизуемся
    await homePage.expectEntFormVisible();
    await loginPage.fillLogFormValidCred();

    // Переходим в личный кабинет
    await homePage.openLK()
    I.wait(5)

    // Выбираем тип аккаунта
    await lk.letAccountType()
    // Заполняем поле Наименование ИП
    await lk.fillCompanyName()
    // Заполняем поле ИНН
    await lk.INNName()
    // Заполняем поле ОГРН ИП
    await lk.fillOGRNIP()
    // Заполняем поле Серия и номер паспорта
    await lk.fillPassportSeries()
    
    
    
    I.wait(5)

    I.say('TC26-UC-09 пройден успешно ✓');
  }
)
  .tag('TC26-UC-09')
  .retry(0);