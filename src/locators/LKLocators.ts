export const LK = {
// === Поле "Тип аккаунта" ===
  // Кнопка "Изменить"
  accountTypeEditButton: { xpath: '//span[text()="Тип аккаунта"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить" 
  accountTypeSaveButton: { xpath: '//span[text()="Тип аккаунта"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена" 
  accountTypeCancelButton: { xpath: '//span[text()="Тип аккаунта"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Кликер для открытия списка опций 
  accountTypeDropdownToggle: { xpath: '//span[text()="Тип аккаунта"]/following-sibling::div[contains(@class, "select")]//div[@class="selectedOption"]' },
  // Типы аккаунта
  accountTypePhysicalPerson: { xpath: '//span[text()="Тип аккаунта"]/following-sibling::div[contains(@class, "select")]//div[@class="optionsList"]/p[text()="Физическое лицо"]' },
  accountTypeIndividualEntrepreneur: { xpath: '//span[text()="Тип аккаунта"]/following-sibling::div[contains(@class, "select")]//div[@class="optionsList"]/p[text()="Индивидуальный предприниматель"]' },
  accountTypeLegalEntity: { xpath: '//span[text()="Тип аккаунта"]/following-sibling::div[contains(@class, "select")]//div[@class="optionsList"]/p[text()="Юридическое лицо"]' },

// === Поле "Фамилия" ===
  // Кнопка "Изменить"
  lastNameEditButton: { xpath: '//span[text()="Фамилия"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить" 
  lastNameSaveButton: { xpath: '//span[text()="Фамилия"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена" 
  lastNameCancelButton: { xpath: '//span[text()="Фамилия"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Поле ввода (input[name="LastName"])
  lastNameField: { xpath: '//span[text()="Фамилия"]/following-sibling::input[@name="LastName"]' },

// === Поле "Имя" ===
  // Кнопка "Изменить"
  FirstNameEditButton: { xpath: '//span[text()="Имя"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить" 
  FirstNameSaveButton: { xpath: '//span[text()="Имя"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена" 
  FirstNameCancelButton: { xpath: '//span[text()="Имя"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Поле ввода (input[name="LastName"])
  FirstNameField: { xpath: '//span[text()="Имя"]/following-sibling::input[@name="FirstName"]' },

// === Поле "Отчество" ===
  // Кнопка "Изменить"
  MiddleNameEditButton: { xpath: '//span[text()="Отчество"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить" 
  MiddleNameSaveButton: { xpath: '//span[text()="Отчество"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена" 
  MiddleNameCancelButton: { xpath: '//span[text()="Отчество"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Поле ввода (input[name="LastName"])
  MiddleNameField: { xpath: '//span[text()="Отчество"]/following-sibling::input[@name="MiddleName"]' },

  // === Поле "Серия, номер документа" ===
  // Кнопка "Изменить"
  PassportSeriesEditButton: { xpath: '//span[text()="Серия, номер документа"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить" 
  PassportSeriesSaveButton: { xpath: '//span[text()="Серия, номер документа"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена" 
  PassportSeriesCancelButton: { xpath: '//span[text()="Серия, номер документа"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Поле ввода (input[name="LastName"])
  PassportSeriesField: { xpath: '//span[text()="Серия, номер документа"]/following-sibling::input[@name="PassportSeries"]' },

  // === Поле "Наименование ИП" ===
  // Кнопка "Изменить"
  CompanyNameEditButton: { xpath: '//span[text()="Наименование ИП"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить" 
  CompanyNameSaveButton: { xpath: '//span[text()="Наименование ИП"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена" 
  CompanyNameCancelButton: { xpath: '//span[text()="Наименование ИП"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Поле ввода (input[name="LastName"])
  CompanyNameField: { xpath: '//span[text()="Наименование ИП"]/following-sibling::input[@name="CompanyName"]' },

  // === Поле "ОГРН ИП" ===
  // Кнопка "Изменить"
  OGRNIPEditButton: { xpath: '//span[text()="ОГРН ИП"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить" 
  OGRNIPSaveButton: { xpath: '//span[text()="ОГРН ИП"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена" 
  OGRNIPCancelButton: { xpath: '//span[text()="ОГРН ИП"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Поле ввода (input[name="LastName"])
  OGRNIPField: { xpath: '//span[text()="ОГРН ИП"]/following-sibling::input[@name="OGRNIP"]' },

  // === Поле "ИНН" ===
  // Кнопка "Изменить"
  INNEditButton: { xpath: '//span[text()="ИНН"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить" 
  INNSaveButton: { xpath: '//span[text()="ИНН"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена" 
  INNCancelButton: { xpath: '//span[text()="ИНН"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Поле ввода (input[name="LastName"])
  INNField: { xpath: '//span[text()="ИНН"]/following-sibling::input[@name="INN"]' },

   // === Поле "Дата выдачи" ===
  // Кнопка "Изменить"
  passportIssueDateEditButton: { xpath: '//span[text()="Дата выдачи"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить"
  dateIssueSaveButton: { xpath: '//span[text()="Дата выдачи"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена"
  dateIssueCancelButton: { xpath: '//span[text()="Дата выдачи"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Input поле даты
  dateIssueInput: { xpath: '//span[contains(@class, "p-calendar")]//input[contains(@class, "p-inputtext")]'},
  // Кнопка календаря
  dateIssueCalendarButton: { xpath: '//span[contains(@class, "p-calendar")]//button[contains(@class, "p-datepicker-trigger")]'},
  // Выбор года
  calendarHeader: { xpath: '//div[contains(@class, "p-datepicker-header")]' },
  // Конкретный год 
  yearPickerYear: { xpath: `//span[contains(@class, "p-yearpicker-year") and text()="2023"]`},
  // Конкретный месяц  
  monthPickerYear: { xpath: `//span[contains(@class, "p-monthpicker-month") and text()="Фев"]`},
  // Конкретный день  
  dayPickerYear: { xpath: `//td[@data-p-day="13"]//span`},



  // === Поле "Кем выдан документ" ===
  // Кнопка "Изменить"
  passportIssuedByEditButton: { xpath: '//span[text()="Кем выдан документ"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить"
  passportIssuedBySaveButton: { xpath: '//span[text()="Кем выдан документ"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена"
  passportIssuedByCancelButton: { xpath: '//span[text()="Кем выдан документ"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Поле ввода 
  passportIssuedByField: { xpath: '//span[text()="Кем выдан документ"]/following-sibling::input[@name="PassportPlace"]' },

  // === Поле "Адрес регистрации" ===
  // Кнопка "Изменить"
  registrationAddressEditButton: { xpath: '//span[text()="Адрес регистрации"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить"
  registrationAddressSaveButton: { xpath: '//span[text()="Адрес регистрации"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена"
  registrationAddressCancelButton: { xpath: '//span[text()="Адрес регистрации"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Поле ввода 
  registrationAddressField: { xpath: '//span[text()="Адрес регистрации"]/following-sibling::input[@name="RegAddress"]' },

  // === Поле "Адрес фактического проживания" ===
  // Кнопка "Изменить"
  actualResidenceAddressEditButton: { xpath: '//span[text()="Адрес фактического проживания"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить"
  actualResidenceAddressSaveButton: { xpath: '//span[text()="Адрес фактического проживания"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена"
  actualResidenceAddressCancelButton: { xpath: '//span[text()="Адрес фактического проживания"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Поле ввода (input[name="ActualResidenceAddress"])
  actualResidenceAddressField: { xpath: '//span[text()="Адрес фактического проживания"]/following-sibling::input[@name="FactAddress"]' },

  // === Поле "Телефон" ===
  // Кнопка "Изменить"
  phoneEditButton: { xpath: '//span[text()="Телефон"]/following-sibling::div[@class="editableActions"]//button[text()="Изменить"]' },
  // Кнопка "Сохранить"
  phoneSaveButton: { xpath: '//span[text()="Телефон"]/following-sibling::div[@class="editableActions"]//button[text()="Сохранить"]' },
  // Кнопка "Отмена"
  phoneCancelButton: { xpath: '//span[text()="Телефон"]/following-sibling::div[@class="editableActions"]//button[text()="Отмена"]' },
  // Поле ввода 
  phoneField: { xpath: '//span[text()="Телефон"]/following-sibling::input[@name="PhoneNumber"]' },

  // === Поле "Статус" ===
  // Контейнер select (закрыт/открыт)
  statusSelect: { xpath: '//span[text()="Статус"]/following-sibling::div[contains(@class, "select")]' },
  // Конкретные опции по тексту
  statusCollector: { xpath: '//div[contains(@class, "optionsList")]//p[text()="Коллекционер"]' },
  statusArtist: { xpath: '//div[contains(@class, "optionsList")]//p[text()="Художник"]' },
  statusSeller: { xpath: '//div[contains(@class, "optionsList")]//p[text()="Продавец"]' },
  statusBuyer: { xpath: '//div[contains(@class, "optionsList")]//p[text()="Покупатель"]' },
  statusArtManager: { xpath: '//div[contains(@class, "optionsList")]//p[text()="Арт-менеджер"]' },
  statusGallarist: { xpath: '//div[contains(@class, "optionsList")]//p[text()="Галерист"]' },
  // Согласие с регламентом
  checkBoxReg: '#agreement',
  // Кнопка "Сохранить" для всей формы
  FormSaveData: 'div.personalDataButtons button.blackButton'

};