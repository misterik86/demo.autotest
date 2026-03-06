// src/pages/RegistrationPage.ts
import { Common } from '../locators/CommonLocators';
import { RegistrationForm } from '../locators/RegistrationPageLocators';
import { LK } from '../locators/LKLocators';

export class LKPages {
  private readonly I: CodeceptJS.I;

  constructor(I: CodeceptJS.I) {
    this.I = I;
  }
// Выбираем тип аккаута - ИП
  async letAccountType() {
    this.I.say('Выбираем тип аккаунта - ИП');
    await this.I.click(LK.accountTypeEditButton);
    await this.I.click(LK.accountTypeDropdownToggle)
    await this.I.click(LK.accountTypeIndividualEntrepreneur)
    await this.I.see('Индивидуальный предприниматель')
  }
// Заполняем поле Наименование ИП
  async fillCompanyName() {
    this.I.say('Заполняем поле Наименование ИП');
    await this.I.click(LK.CompanyNameEditButton);
    await this.I.fillField(LK.CompanyNameField,"Иванов Иван Иванович")
    await this.I.click(LK.CompanyNameSaveButton)
    await this.I.seeInField(LK.CompanyNameField,'Иванов Иван Иванович')
  }

  // Заполняем поле ИНН
  async INNName() {
    this.I.say('Заполняем поле ИНН');
    await this.I.click(LK.INNEditButton);
    await this.I.fillField(LK.INNField,"123456789123")
    await this.I.click(LK.INNSaveButton)
    await this.I.seeInField(LK.INNField,'123456789123')
  }

  // Заполняем поле ОГРНИП
  async fillOGRNIP() {
    this.I.say('Заполняем поле ОГРНИП');
    await this.I.click(LK.OGRNIPEditButton);
    await this.I.fillField(LK.OGRNIPField,"123456789123456")
    await this.I.click(LK.OGRNIPSaveButton)
    await this.I.seeInField(LK.OGRNIPField,'123456789123456')
  }

  // Заполняем поле Серия паспорта
  async fillPassportSeries() {
    this.I.say(`Заполняем серию паспорта`);
    await this.I.click(LK.PassportSeriesEditButton);
    await this.I.fillField(LK.PassportSeriesField, "12345678");
    await this.I.click(LK.PassportSeriesSaveButton);
    await this.I.seeInField(LK.PassportSeriesField, "12345678");
  }
}

export default LKPages;