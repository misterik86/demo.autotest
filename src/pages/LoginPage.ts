import { LoginForm } from '../locators/LoginPageLocators';
import { Common } from '../locators/CommonLocators';

export class LoginPage {
  private readonly I: CodeceptJS.I;

  constructor(I: CodeceptJS.I) {
    this.I = I;
  }

async fillLogFormValidCred() {
    this.I.say('TC-07UC-02: Успешный логин с корректными данными');

    await this.I.click(Common.buttonLogin);
    await this.I.fillField(LoginForm.logFieldEmail,"testuser@testuser.ru");
    await this.I.fillField(LoginForm.logFieldPassword,"SuperPass2025!");
    await this.I.click(LoginForm.logButton);
    await this.I.wait(10)
    await this.I.dontSee(Common.buttonLogin)
  }
  async seeConfLogin() {
    await this.I.waitForElement(Common.buttonLogout) ;
    await this.I.seeElement(Common.userMenu) ;
    
  }

  async fillLogFormInvalidEmail() {
    this.I.say('TC-08UC-02:Не успешный логин с не корректным email');

    await this.I.click(Common.buttonLogin);
    await this.I.fillField(LoginForm.logFieldEmail,"testuser@testuser.ru");
    await this.I.fillField(LoginForm.logFieldPassword,"SuperPass2025!");
    await this.I.click(LoginForm.logButton);
  }
  async seeErrInvalEmail() {
    await this.I.waitForElement(LoginForm.LogErrinvalidEmail);
    await this.I.see('Неправильные имя пользователя и пароль', LoginForm.LogErrinvalidEmail) ;
    await this.I.wait(3)
    
    
  }
  }
  export default LoginPage;