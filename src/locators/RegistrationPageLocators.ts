// src/locators/RegistrationPageLocators.ts
export const RegistrationForm = {
  regFieldFirstName: '.header-right input[name="name"]',
  regFieldLastName: '.header-right input[name="fam"]',
  regFieldEmail: '.header-right > .register .authForm input[name="email"]',
  regFieldPassword: '.header-right > .register .authForm input[name="password"]',
  regFieldPasswordRepeat: '.header-right > .register .authForm input[name="repeatPassword"]',
  regCheckboxAgreement: '.header-right > .register .authForm input[type="checkbox"]',
  regButton: 'Зарегистрироваться',
  modalErrorExictMail: 'div.popupHead p',
  modalErrWiarPass: '.invalidText',
};