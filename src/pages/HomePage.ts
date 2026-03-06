import { HomePageLocators } from '../locators/HomePageLocators'; // Импорт локаторов (селекторов) для элементов главной страницы
import { Common } from '../locators/CommonLocators'; // Импорт общих локаторов, используемых на разных страницах
import { expect } from 'chai';
import { LoginForm } from '../locators/LoginPageLocators';
// Класс, представляющий главную страницу приложения
export class HomePage {
  // Приватное поле для хранения экземпляра CodeceptJS I (помощника)
  private readonly I: CodeceptJS.I;

  // Конструктор класса, принимающий экземпляр помощника CodeceptJS
  constructor(I: CodeceptJS.I) {
    // Сохранение переданного помощника в поле класса
    this.I = I;
  }

  // Метод для открытия главной страницы
  async open() {
    // Переход на главную страницу (корневой URL)
    await this.I.amOnPage('/');
    // Ожидание появления текста закрытого аукциона (таймаут 15 секунд)
    await this.I.waitForText('Регистрация', 15);
    // Вывод информационного сообщения в консоль
    this.I.say('Главная страница открыта');
  }

  // Метод для проверки видимости элементов для неавторизованного пользователя
  async expectUnauthenticatedView() {
    // Вывод названия тест-кейса в консоль
    this.I.say('TC-01UC-01: Проверка вида для неавторизованного пользователя');

    // Проверка, что виден баннер закрытого аукциона
    await this.I.see(HomePageLocators.bannerClosedAuction);
    // Проверка, что видна кнопка регистрации
    await this.I.see(Common.buttonRegister);
    // Проверка, что видна кнопка входа
    await this.I.see(Common.buttonLogin);
    // Проверка, что НЕ видно меню пользователя
    await this.I.dontSee(Common.userMenu);
    // Проверка, что НЕ видно кнопки выхода
    await this.I.dontSee(Common.buttonLogout);
  }
  async noDuplicatSee(): Promise<void> {
  this.I.say('TC-63UC-16: Проверка уникальности названий лотов');
  
  // await this.I.scrollTo(HomePageLocators.lotTitle);
  await this.I.scrollTo(HomePageLocators.lotTitle);
  await this.I.waitForElement(HomePageLocators.lotTitle, 15);
  
  const titles: string[] = (await this.I.grabTextFromAll(HomePageLocators.lotTitle))
    .map((t: string) => t.trim())
    .filter((t: string) => t.length > 0);
  
  if (titles.length === 0) {
    throw new Error('На странице нет лотов');
  }
  
  const uniqueTitles = new Set(titles);
  
  if (uniqueTitles.size === titles.length) {
    this.I.say(`✓ Все названия лотов уникальны (${titles.length} лотов)`);
    await this.I.wait(3);
    return;
  }
  
  // Поиск дубликатов с использованием Map
  const duplicatesMap = new Map<string, number[]>();
  titles.forEach((title: string, index: number) => {
    if (!duplicatesMap.has(title)) {
      duplicatesMap.set(title, [index + 1]);
    } else {
      duplicatesMap.get(title)!.push(index + 1);
    }
  });
  
  // Фильтруем только те, которые встречаются > 1 раза
  const realDuplicates: Array<{title: string, positions: number[]}> = [];
  duplicatesMap.forEach((positions: number[], title: string) => {
    if (positions.length > 1) {
      realDuplicates.push({ title, positions });
    }
  });
  
  this.I.say(`⚠️ НАЙДЕНЫ ДУБЛИКАТЫ! Всего: ${titles.length}, Уникальных: ${uniqueTitles.size}`);
  
  console.log('\n=== ДЕТАЛЬНАЯ ИНФОРМАЦИЯ О ДУБЛИКАТАХ ===');
  realDuplicates.forEach((dup) => {
    console.log(`"${dup.title}" встречается на позициях: ${dup.positions.join(', ')}`);
  });
  
  await this.I.saveScreenshot('duplicates_found.png');
  
  throw new Error(
    `Дубликаты найдены!\n` +
    `Всего лотов: ${titles.length}\n` +
    `Уникальных: ${uniqueTitles.size}\n` +
    `Проблемные названия:\n` +
    realDuplicates.map(d => `• "${d.title}" (позиции: ${d.positions.join(', ')})`).join('\n')
  );
}
async openViaHeader() {
    this.I.say('Клик по кнопке "Регистрация"');
    await this.I.click(Common.buttonRegister);
    await this.I.waitForText(Common.buttonRegister, 10);
  }

async expectEntFormVisible() {
    this.I.say('TC-00UC-01: Проверка отображения формы Входа');

    await this.I.see(Common.buttonLogin);
    
  }
async openEnter() {
    this.I.say('TC-00UC-01: Авторизция');

    await this.I.click(Common.buttonLogin);
    await this.I.waitForText(LoginForm.LogTextAvalable, 10);
    
  }
  async openLK() {
    this.I.say('Открываем личый кабинет');
    await this.I.click(Common.userMenu)
    await this.I.waitForText('Мои данные');
  }
}
// Экспорт класса по умолчанию
export default HomePage;