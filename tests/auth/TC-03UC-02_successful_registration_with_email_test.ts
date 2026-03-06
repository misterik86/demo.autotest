// tests/auth/successful_registration_with_email_test.ts
// import HomePage from '../../src/pages/HomePage';
// import RegistrationPage from '../../src/pages/RegistrationPage';

// Feature('Регистрация с подтверждением по email')
//   .tag('@registration')
//   .tag('@critical')
//   .tag('@email-verification');

// Scenario(
//   'TC-03UC-02 | Успешная регистрация → письмо → клик по ссылке → автологин',
//   async ({ I }) => {
//       const homePage = new HomePage(I);
//       const registrationPage = new RegistrationPage(I);
    
//     // 1. Открываем сайт
//     await homePage.open();

//     // 2. Заполняем форму регистрации
//     await registrationPage.fillRegForm();
    

//     // 3. Ждём письмо и достаём ссылку
//     I.say('Ожидаем письмо с подтверждением...');
//     const email = await I.waitForLatestEmail();
//     const confirmLink = I.extractConfirmLink(email.html);
//     I.say(`Ссылка подтверждения: ${confirmLink}`);

//     // 4. Переходим по ссылке
//     await I.amOnPage(confirmLink);
//     await I.waitForText('Email подтверждён', 15);
//     // 5. Проверяем автологин
//     await I.see('Профиль');
//     await I.see('Выход');
//     await I.dontSee('Регистрация');
//     await I.dontSee('Вход');

  

//     I.say('TC-03UC-02 УСПЕШНО ПРОЙДЕН');
//   }
// )
//   .tag('TC-03UC-02')
//   .retry(0);