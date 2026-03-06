// src/types/codecept.d.ts
/// <reference types="codeceptjs" />

type Steps = typeof import('../steps_file');
type HomePageInstance = ReturnType<typeof import('../src/pages/HomePage').default>;
type RegistrationPageInstance = ReturnType<typeof import('../src/pages/RegistrationPage').default>;
type EtherealMailHelperInstance = ReturnType<typeof import('../src/helpers/EtherealMailHelper')>;

//  добавляем методы в I!
type EtherealMethods = {
  createInbox(): Promise<{ email: string; id: string }>;
  waitForLatestEmail(timeout?: number): Promise<{ html: string; subject: string }>;
  extractConfirmLink(html: string): string;
  cleanup?(): Promise<void>;
};

declare global {
  namespace CodeceptJS {
    interface SupportObject {
      I: I;
      current: any;
      homePage: HomePageInstance;
      loginPage: any;
      registrationPage: RegistrationPageInstance;
      header: any;
      etherealMailHelper: EtherealMailHelperInstance;
    }

    // ← Добавляем методы в I!
    interface I extends ReturnType<Steps>, WithTranslation<Methods & EtherealMethods> {}

    interface Methods extends Playwright, EtherealMethods {} // ← добавляем методы в Methods
  }
}

export {};