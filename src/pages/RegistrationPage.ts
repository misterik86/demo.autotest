// src/pages/RegistrationPage.ts
import { Common } from '../locators/CommonLocators';
import { RegistrationForm } from '../locators/RegistrationPageLocators';

export class RegistrationPage {
  private readonly I: CodeceptJS.I;

  constructor(I: CodeceptJS.I) {
    this.I = I;
  }

  async openViaHeader() {
    this.I.say('Клик по кнопке "Регистрация"');
    await this.I.click(Common.buttonRegister);
    await this.I.waitForText(Common.buttonRegister, 10);
  }

  async expectRegFormVisible() {
    this.I.say('TC-02UC-01: Проверка отображения формы регистрации');

    await this.I.see(Common.buttonRegister);
    await this.I.seeElement(RegistrationForm.regFieldFirstName);
    await this.I.seeElement(RegistrationForm.regFieldLastName);
    await this.I.seeElement(RegistrationForm.regFieldEmail);
    await this.I.seeElement(RegistrationForm.regFieldPassword);
    await this.I.seeElement(RegistrationForm.regFieldPasswordRepeat);
    await this.I.seeElement(RegistrationForm.regCheckboxAgreement);
  }
  async fillRegForm() {
    this.I.say('TC-03UC-02: Заполнение формы регистрации');

    await this.I.click(Common.buttonRegister);
    await this.I.fillField(RegistrationForm.regFieldFirstName,"Testuser");
    await this.I.fillField(RegistrationForm.regFieldLastName,"Testuser");
    await this.I.fillField(RegistrationForm.regFieldEmail,"testuser@testuser.ru");
    await this.I.fillField(RegistrationForm.regFieldPassword,"SuperPass2025!");
    await this.I.fillField(RegistrationForm.regFieldPasswordRepeat,"SuperPass2025!");
    await this.I.click(RegistrationForm.regCheckboxAgreement);
    await this.I.click(RegistrationForm.regButton);
  }
  async fillRegFormExistEmail() {
    this.I.say('TC-04UC-02: Заполнение формы регистрации существующим email');

    await this.I.click(Common.buttonRegister);
    await this.I.fillField(RegistrationForm.regFieldFirstName,"Testuser");
    await this.I.fillField(RegistrationForm.regFieldLastName,"Testuser");
    await this.I.fillField(RegistrationForm.regFieldEmail,"testuser@testuser.ru");
    await this.I.fillField(RegistrationForm.regFieldPassword,"SuperPass2025!");
    await this.I.fillField(RegistrationForm.regFieldPasswordRepeat,"SuperPass2025!");
    await this.I.click(RegistrationForm.regCheckboxAgreement);
    await this.I.click(RegistrationForm.regButton);
  }
  async seeMailExistError() {
    this.I.say('TC-04UC-02: Видим ошибку "Пользователь с такой электронной почтой уже существует"');

    await this.I.see('Пользователь с такой электронной почтой уже существует', RegistrationForm.modalErrorExictMail) ;
    
  }
  async fillRegFormWiakPass() {
    this.I.say('TC-05UC-02: Заполнение формы используя слабый пароль');

    await this.I.click(Common.buttonRegister);
    await this.I.fillField(RegistrationForm.regFieldFirstName,"Testuser");
    await this.I.fillField(RegistrationForm.regFieldLastName,"Testuser");
    await this.I.fillField(RegistrationForm.regFieldEmail,"testuser@testuser.ru");
    await this.I.fillField(RegistrationForm.regFieldPassword,"Super");
    await this.I.fillField(RegistrationForm.regFieldPasswordRepeat,"Super");
    await this.I.click(RegistrationForm.regCheckboxAgreement);
    await this.I.click(RegistrationForm.regButton);
  }
  async seewiakPassErr() {
    this.I.say('TC-05UC-02: Видим ошибку "Пароль должен быть не менее 8 символов"');

    await this.I.see('Пароль должен быть не менее 8 символов', RegistrationForm.modalErrWiarPass) ;
    
  }

async fillRegFormWithoutCheck() {
    this.I.say('TC-06UC-02: Заполнение формы используя слабый пароль');

    await this.I.click(Common.buttonRegister);
    await this.I.fillField(RegistrationForm.regFieldFirstName,"Testuser");
    await this.I.fillField(RegistrationForm.regFieldLastName,"Testuser");
    await this.I.fillField(RegistrationForm.regFieldEmail,"testuser@testuser.ru");
    await this.I.fillField(RegistrationForm.regFieldPassword,"Super123");
    await this.I.fillField(RegistrationForm.regFieldPasswordRepeat,"Super123");
    await this.I.click(RegistrationForm.regButton);
  }
  async seeWithoutCheckErr() {
    this.I.say('TC-06UC-02: Видим ошибку "Подтвердите согласие на обработку персональных данных"');

    await this.I.see('Подтвердите согласие на обработку персональных данных', RegistrationForm.modalErrWiarPass) ;
    
  }
  
 
}

export default RegistrationPage;