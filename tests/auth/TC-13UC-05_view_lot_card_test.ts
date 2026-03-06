
import HomePage from '../../src/pages/HomePage';
import CatalogPage from '../../src/pages/CatalogPage';


Feature('Главная страница, открытие')
  .tag('@smoke')
  .tag('@unauth')
  .tag('@Catalog')
  .tag('@Critical');

Scenario(
  'TC13-UC-05 | Открываем карточку лота',
  async ({ I }) => {
    const homePage = new HomePage(I);
    const catalogPage = new CatalogPage(I);
    // Открываем страницу
    await homePage.open();
    
    await catalogPage.expectViewCatalog();

    I.say('TC13-UC-05 пройден успешно ✓');
  }
)
  .tag('TC13-UC-05')
  .retry(0);