// Copyright (c) 2026 Qomicex Public
// SPDX-License-Identifier: MIT

// Сообщения об ошибках бэкенда (отображение по кодам ошибок фронтенда, ru-RU)
export default {
  notFound: 'Запрошенный ресурс не найден',
  forbidden: 'Нет прав на выполнение этого действия',
  modFileInUse: 'Файл используется другой программой. Закройте игру и повторите попытку',
  shaderpackFileInUse:
    'Шейдерпак используется другой программой. Закройте игру и повторите попытку',
  badRequest: 'Некорректные параметры запроса',
  internalError: 'Внутренняя ошибка сервера',
  upstreamError: 'Сбой запроса к вышестоящему сервису',
  requestTimeout: 'Время ожидания запроса истекло, повторите позже',
  unknown: 'Запрос не выполнен, повторите позже',
  licenseNotFound: 'Лицензия не активирована',
  licenseDecryptFailed: 'Не удалось расшифровать лицензию',
  licenseSignatureInvalid: 'Недействительная подпись лицензии',
  licensePublicKeyUnavailable: 'Открытый ключ лицензии недоступен',
  licenseExpired: 'Срок действия лицензии истёк',
  licenseRemoteCheckFailed: 'Сбой удалённой проверки лицензии',
  licenseIoError: 'Не удалось прочитать файл лицензии',
  tokenExpired: 'Срок действия токена входа истёк, войдите снова',
  networkError:
    'Не удалось подключиться к сервису аутентификации Microsoft. Проверьте сеть или запустите игру в автономном режиме',
  mcApiError: 'Ошибка запроса к официальному API Minecraft',
  fsAuthRequired: 'Доступ к файловой системе не авторизован',
  pluginMissingDependency: 'Плагину не хватает необходимых зависимостей',
  connectorTimeout: 'Тайм-аут сетевой игры, проверьте сеть и повторите',
  exportDiagnosticsFailed: 'Не удалось экспортировать отчёт диагностики',
  modpackParseFailed: 'Не удалось разобрать модпак',
  skinUploadFailed: 'Не удалось загрузить скин',
  skinSaveFailed: 'Не удалось сохранить скин',
  skinResetFailed: 'Не удалось сбросить скин',
  pluginSignatureMissing: 'В пакете плагина отсутствует подпись. Разработчику нужно подписать пакет',
  pluginSignatureInvalid: 'Не удалось проверить подпись плагина — пакет мог быть изменён',
  pluginSignatureCertInvalid: 'Сертификат подписи плагина недействителен',
  pluginSignatureHashMismatch: 'Хэш подписи пакета не совпадает — пакет мог быть изменён',
  noRollbackSnapshot: 'Нет доступного снимка версии для отката',
  officialAccountRequired:
    'Войдите в аккаунт Microsoft, прежде чем добавлять офлайн- или другие аккаунты',
} as const