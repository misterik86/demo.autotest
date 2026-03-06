import { CatalogPagelocator } from '../locators/CatalogLocators'; // Импорт локаторов (селекторов) для элементов главной страницы
import { Common } from '../locators/CommonLocators'; // Импорт общих локаторов, используемых на разных страницах

// Класс, представляющий главную страницу приложения
export class CatalogPage {
  // Приватное поле для хранения экземпляра CodeceptJS I (помощника)
  private readonly I: CodeceptJS.I;

  // Конструктор класса, принимающий экземпляр помощника CodeceptJS
  constructor(I: CodeceptJS.I) {
    // Сохранение переданного помощника в поле класса
    this.I = I;
  }

  
  // Метод для проверки видимости элементов для неавторизованного пользователя
  async expectViewCatalog() {
    // Вывод названия тест-кейса в консоль
    this.I.say('TC-13UC-05: Открывается ли карточка лота');

    // Проверка, что виден баннер закрытого аукциона
    await this.I.click(CatalogPagelocator.Catalog);
    await this.I.wait(5)
    await this.I.see('КАТЕГОРИИ')
    await this.I.see('СПОСОБ ПОКУПКИ')
    await this.I.see('Все лоты')
    await this.I.seeElement (CatalogPagelocator.LotPict)
    await this.I.click(CatalogPagelocator.LotPict)
    await this.I.wait(3)
    await this.I.see('Начальная стоимость')
    await this.I.see('Оценочная стоимость')
    await this.I.see('Дата начала аукциона')
    await this.I.see('Статус')
}
}
// Экспорт класса по умолчанию
export default CatalogPage;