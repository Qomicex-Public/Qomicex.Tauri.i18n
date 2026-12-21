// Copyright (c) 2026 Qomicex Public
// SPDX-License-Identifier: MIT

// Общие диалоги/карточки (ru-RU)
export default {
  // Этап установки/загрузки (как в downloads.stage, для динамической отрисовки ключей в диалогах)
  stage: {
    queued: 'В очереди',
    'downloading-json': 'Загрузка JSON версии',
    downloading: 'Загрузка файлов игры',
    'downloading-libraries': 'Загрузка библиотек',
    'downloading-assets': 'Загрузка ресурсов',
    'downloading-mainjar': 'Загрузка основного файла',
    'downloading-loader': 'Загрузка загрузчика',
    'downloading-loader-libs': 'Загрузка библиотек загрузчика',
    'installing-loader': 'Установка загрузчика',
    'downloading-addons': 'Загрузка дополнений',
    'downloading-modpack': 'Загрузка модпака',
    'parsing-modpack': 'Разбор модпака',
    'modpack-files': 'Загрузка файлов модпака',
    'modpack-overrides': 'Распаковка файлов замены',
    'installing-game': 'Установка игры и загрузчика',
    'building-version': 'Объединение патчей',
    'downloading-game': 'Загрузка игровых файлов',
    'copying-files': 'Копирование содержимого',
    'finishing': 'Завершение',
  },
  // Общие тексты для всех диалогов/карточек
  common: {
    unknownError: 'Неизвестная ошибка',
    deleting: 'Удаление…',
    viewDetail: 'Подробнее',
    openFolder: 'Открыть папку',
    openFailed: 'Ошибка открытия',
    deleted: 'Удалено: «{name}»',
    deleteFailed: 'Ошибка удаления: {error}',
    taskExpired: 'Срок действия задачи истёк (бэкенд не сообщил об этой сессии)',
    downloadTimeout: 'Тайм-аут загрузки (возможно, продолжается в фоне)',
    downloadStalled: 'Загрузка остановилась (долго нет прогресса)',
    cancelled: 'Загрузка отменена',
    downloadFailed: 'Ошибка загрузки',
    startFailed: 'Не удалось запустить загрузку',
    cleanupFailed: 'Новая версия загружена, но старый файл(ы) не удалось удалить ({files}). Удалите вручную, чтобы избежать двойной загрузки.',
  },
  // Подтверждение удаления (по типу ресурса)
  confirmDelete: {
    titleMod: 'Удалить мод',
    titleSave: 'Удалить мир',
    titleScreenshot: 'Удалить скриншот',
    titleShader: 'Удалить шейдерпак',
    titleDataPack: 'Удалить датапак',
    titleResourcePack: 'Удалить ресурспак',
    bodyMod: 'Удалить мод «{name}»? Он будет перемещён в корзину.',
    bodySave: 'Удалить мир «{name}»? Он будет перемещён в корзину.',
    bodyScreenshot: 'Удалить скриншот «{name}»? Он будет перемещён в корзину.',
    bodyShader: 'Удалить шейдерпак «{name}»? Он будет перемещён в корзину.',
    bodyDataPack: 'Удалить датапак «{name}»? Он будет перемещён в корзину.',
    bodyResourcePack: 'Удалить ресурспак «{name}»? Он будет перемещён в корзину.',
  },
  // Прогресс запуска
  launchProgress: {
    title: 'Запуск игры',
    titleFailed: 'Ошибка запуска',
    stage: {
      java: 'Среда Java',
      starting: 'Подготовка',
      checking: 'Проверка целостности файлов',
      repairing: 'Дозаполнение файлов',
      'logging-in': 'Проверка аккаунта',
      authlib: 'Настройка внешнего входа',
      natives: 'Распаковка нативных библиотек',
      building: 'Построение параметров запуска',
      preparing: 'Подготовка окружения',
      launching: 'Запуск игры',
      running: 'Игра запущена',
      crashed: 'Игра завершилась аварийно',
      failed: 'Ошибка запуска',
      completed: 'Игра завершена',
      cancelled: 'Отменено',
    },
    viewCrashReport: 'Просмотреть отчёт о вылете',
    processId: 'ID процесса: {pid}',
    startingUp: 'Запуск…',
  },
  // Анализ вылета
  crashAnalysis: {
    copyAll: 'Копировать всё',
    copyDetail: 'Подробности:\n{detail}',
    copyArgs: 'Параметры запуска:\n{args}',
    copyCrashReport: 'Отчёт о вылете:\n{crashReport}',
    copyLogLink: 'Ссылка на журнал: {url}',
    exporting: 'Экспорт…',
    exportReport: 'Экспортировать отчёт диагностики',
    exportFailed: 'Ошибка экспорта',
    detail: 'Подробности ошибки',
    crashReport: 'Отчёт о вылете',
    launchArgs: 'Параметры запуска',
    analyzing: 'Анализ отчёта о вылете…',
    noResult: 'Нет результата анализа',
    scanQr: 'Отсканируйте, чтобы открыть полный журнал',
  },
  // Импорт модпака
  import: {
    title: 'Импорт модпака',
    parsing: 'Разбор файла модпака…',
    modpackName: 'Название модпака',
    gameVersion: 'Версия игры',
    loader: 'Загрузчик',
    instanceName: 'Название экземпляра',
    startInstall: 'Начать установку',
    connecting: 'Подключение…',
    installing: 'Установка: {name}',
    completed: '✓ Установлено!',
    completedDetail: 'Модпак успешно установлен как экземпляр «{name}»',
    failedWith: 'Ошибка установки: {error}',
    seeDownloadPage: 'Подробности смотрите на странице загрузок',
    viewInstance: 'Открыть экземпляр',
    backgroundDownload: 'Загрузка в фоне',
    parseFailed: 'Ошибка разбора',
    installFailed: 'Ошибка установки',
    chooseFolder: 'Выбрать папку',
    folderHint: 'Выберите папку экземпляра MultiMC (с instance.cfg / mmc-pack.json) или загрузите zip',
    dropHint: 'Перетащите файл или нажмите для выбора',
    dropSubHint: 'Поддерживаются модпаки MultiMC (вкл. папки), CurseForge, Modrinth, Qomicex',
    folderDropUnsupported: 'Перетаскивание папки не поддерживается в браузере. Используйте кнопку «Выбрать папку».',
    optionalMods: 'Дополнительные моды ({count})',
    selectAll: 'Выбрать все',
    selectNone: 'Снять выбор',
    optionalSummary: 'Обязательных: {required} · выбрано {selected}/{total}',
  },
  // Установка модпака (онлайн)
  modpackInstall: {
    title: 'Установка модпака',
    modpackLabel: 'Модпак',
    gameVersion: 'Версия игры',
    loader: 'Загрузчик',
    instanceName: 'Название экземпляра',
    startInstall: 'Начать установку',
    installTarget: 'Способ установки',
    targetInstance: 'Создать экземпляр',
    resolving: 'Разбор и установка…',
    connecting: 'Подключение…',
    installing: 'Установка: {name}',
    completed: '✓ Установлено!',
    completedDetail: 'Модпак успешно установлен как экземпляр «{name}»',
    failedWith: 'Ошибка установки: {error}',
    seeDownloadPage: 'Подробности смотрите на странице загрузок',
    viewInstance: 'Открыть экземпляр',
    backgroundDownload: 'Загрузка в фоне',
    cancelled: 'Отменено',
    technicNoVersion: 'У этого модпака нет выбора версии: Minecraft и загрузчик определяются из метаданных пакета при установке.',
    installFailed: 'Ошибка установки',







  },
  // Экспорт модпака
  modpackExport: {
    title: 'Экспорт модпака',
    format: 'Формат экспорта',
    include: 'Включаемое содержимое',
    includeSaves: 'Включить миры',
    includeScreenshots: 'Включить скриншоты',
    packInfo: 'Информация о паке',
    packName: 'Название',
    packVersion: 'Версия',
    packAuthor: 'Автор',
    exportingTitle: 'Экспорт…',
    stageLookup: 'Определение отпечатков файлов',
    stageManifest: 'Создание файла конфигурации',
    stagePacking: 'Упаковка игровых файлов: {file}',
    cancelExport: 'Отмена',
    cancelConfirm: 'Отменить экспорт?',
    exportCancelled: 'Экспорт отменён',
    exportSaved: '✓ Экспорт завершён',
    exportSavedTo: '✓ Экспорт завершён (сохранено в: {path})',
    fileName: 'Имя файла экспорта',
    startExport: 'Начать экспорт',
    exporting: 'Упаковка… (для больших пакетов может потребоваться время)',
    exported: '✓ Экспорт завершён',
    exportFailed: 'Ошибка экспорта',
    selectAll: 'Выбрать все',
    deselectAll: 'Снять выбор',
    selectedSummary: 'Выбрано элементов: {count} · {size}',
    loading: 'Чтение списка файлов…',
    loadFailed: 'Ошибка чтения списка файлов',
    retry: 'Повторить',
    empty: 'Нет файлов для экспорта',
    fileCount: 'Элементов: {count}',
    expand: 'Развернуть',
    collapse: 'Свернуть',
    catMods: 'Моды',
    catResourcepacks: 'Ресурспаки',
    catShaderpacks: 'Шейдеры',
    catSaves: 'Миры',
    catScreenshots: 'Скриншоты',
    catConfig: 'Конфигурация',
    currentAction: 'Текущее действие',
    stagePreprocess: 'Предобработка ресурсов',
    stageCompress: 'Сжатие файлов',
    stageVerify: 'Проверка экспортированного пака',
    v2Options: 'Параметры Qomicex v2',
    v2SavesSbk: 'Сжимать сохранения (SBK)',
    v2OptimizeResourcepacks: 'Без потерь оптимизировать ресурспаки (PNG/ZIP)',
    v2MinifyShaderpacks: 'Сокращать текст шейдеров',
    v2SkipVerify: 'Пропустить проверку после экспорта',
    v2Advanced: 'Дополнительные настройки',
    v2JvmArgs: 'Аргументы JVM',
    v2JvmArgsPlaceholder: 'Пусто = автоматически из настроек экземпляра',
    v2MaxMemory: 'Максимум памяти (МБ)',
    v2Components: 'Компоненты',
    v2Patches: 'Патчи',
    v2Libraries: 'Встроенные библиотеки',
    v2Add: 'Добавить',
    v2Remove: 'Удалить',
    v2Version: 'Версия',
    v2LocalFile: 'Локальный файл (абсолютный путь)',
    v2RemoteUrl: 'Удалённый URL',
  },
  // Обновление версии
  update: {
    foundNew: 'Найдена новая версия {version}',
    noNotes: 'Нет описания обновления',
    downloadFailed: 'Ошибка загрузки',
    done: 'Обновление завершено',
    downloading: 'Загрузка {progress}%',
    later: 'Позже',
    installing: 'Установка…',
    downloadingAction: 'Загрузка…',
    updateNow: 'Обновить сейчас',
    retry: 'Повторить',
    cancelDownload: 'Отменить загрузку',
    released: 'Выпущено: {date}',
    viewRelease: 'Просмотр релиза',
    requiredNotice: 'Это обязательное обновление. Для продолжения работы необходимо обновиться',
    channelSwitchTitle: 'Переключиться на канал {channel}',
    channelSwitchNotice: 'Вы переключаетесь на другой канал выпуска. Это смена канала, а не обычное обновление версии; далее вы будете получать обновления из этого канала.',
    historyTitle: 'Последние обновления',
    latestBadge: 'Последняя',
    viewDetail: 'Подробнее',
    moreOlder: 'Ещё {count} более ранних версий',
    hideOlder: 'Скрыть {count} более ранних версий',
    historyTruncated: 'Более ранние версии см. на странице релизов',
    viewFullNotes: 'Все изменения',
    category: {
      feat: 'Новое',
      fix: 'Исправлено',
      refactor: 'Рефакторинг',
      perf: 'Оптимизация',
      other: 'Прочее',
    },
  },

  // Уведомление автообновления «готово к установке» (#190: после фоновой загрузки)
  updateReady: {
    message: 'Обновление готово к установке. Нажмите здесь, чтобы перезапустить лаунчер!',
    installNow: 'Установить и перезапустить',
    dismiss: 'Не сейчас (установится при следующем запуске)',
  },

  // Уведомление о завершении обновления (диалог при первом запуске после самообновления)
  updateComplete: {
    title: 'Обновление завершено',
    description: 'Лаунчер успешно обновлён до версии ниже. Здесь можно ознакомиться с изменениями в этом выпуске.',
    dismiss: 'Понятно',
    /** Подсказка, когда updater не завершил установку (issue #201): текст выбирается по машиночитаемому коду, неизвестный код → unknown */
    failed: {
      title: 'Обновление не завершено',
      elevationDenied: 'Разрешение администратора было отменено или не выдано, поэтому обновление не удалось установить.',
      installFailed: 'Пакет обновления загружен, но установить его в целевое расположение не удалось.',
      waitTimeout: 'Прежний лаунчер не завершился вовремя, поэтому обновление прервано.',
      unknown: 'Не удалось завершить обновление.',
      target: 'Целевая версия',
      detail: 'Подробности',
      hint: 'Повторите позже в «Настройки → Обновление»; после перезапуска проверка выполнится снова.',
      hintSystem: 'Повторите позже в «Настройки → Обновление» или обновите вручную: sudo dpkg -i <загруженный пакет> (для rpm — sudo rpm -Uvh).',
    },

  },
  // Активация лицензии
  license: {
    title: 'Активировать лицензию',
    loadFailed: 'Ошибка загрузки',
    activateFailed: 'Ошибка активации',
    active: 'Лицензия активирована',
    id: 'ID: {licenseId}',
    expireAt: 'Истекает: {date}',
    permanent: 'Бессрочная',
    machineCode: 'Машинный код устройства',
    copyMachineCode: 'Копировать машинный код',
    tokenLabel: 'Токен лицензии',
    tokenPlaceholder: 'Вставьте токен лицензии, выданный администратором…',
    tokenHint: 'Свяжитесь с администратором, чтобы получить новый токен лицензии. Введите токен и нажмите «Активировать» для проверки.',
    exitLauncher: 'Выйти из лаунчера',
    verifying: 'Проверка…',
    activate: 'Активировать',
  },
  // Повторный вход Microsoft
  microsoftReauth: {
    title: 'Учётные данные Microsoft истекли',
    description: 'Срок действия учётных данных вашего аккаунта Microsoft истёк, для запуска игры требуется повторный вход.',
    reauth: 'Войти в Microsoft снова',
  },
  // Аккаунт не задан
  noAccount: {
    title: 'Аккаунт не задан',
    description: 'Для запуска игры требуется аккаунт Minecraft, сначала добавьте аккаунт.',
    goToAccounts: 'Перейти к аккаунтам',
    addAccount: 'Добавить аккаунт',
  },
  // Выбор аккаунта по умолчанию
  accountSelect: {
    title: 'Выбор аккаунта по умолчанию',
    description: 'Выберите аккаунт по умолчанию; он будет использоваться при запуске игры.',
    noAccounts: 'Нет аккаунтов',
  },
  // Смена версии
  versionPicker: {
    title: 'Смена версии — {name}',
    loadingVersions: 'Загрузка списка версий…',
    noVersions: 'Нет доступных версий',
    switching: 'Смена…',
    switch: 'Сменить',
    taskName: 'Смена версии {name}',
    addedToDownloadCenter: '{name} добавлен в центр загрузок',
    noDownloadableFile: 'У этой версии нет файла для загрузки',
    switchFailed: 'Не удалось сменить версию',
  },
  // Обновление модов
  modUpdate: {
    title: 'Проверка обновлений модов',
    checkFailed: 'Ошибка проверки обновлений',
    addedToDownloadList: 'Добавлено в список загрузки: {count} задач',
    updatedCount: 'Обновлено модов: {count}',
    completedWithFailed: 'Успешно: {success}, не удалось: {failed}{failNames}',
    batchFailed: 'Ошибка массового обновления',
    allUpToDate: 'Все моды обновлены',
    updating: 'Обновление…',
    updateCount: 'Обновить модов: {count}',
  },
  // Обновление сборки (issue #118)
  modpackUpdate: {
    title: 'Проверить обновление сборки',
    checking: 'Проверка обновлений...',
    checkFailed: 'Не удалось проверить обновления',
    upToDate: 'Уже последняя версия',
    incomplete: 'Список версий платформы может быть неполным; результаты частичны',
    notEligible: 'Этот экземпляр не поддерживает обновление на месте',
    previewFailed: 'Не удалось показать изменения',
    updateFailed: 'Обновление не удалось',
    starting: 'Запуск обновления...',
    selectVersion: 'Выберите версию для обновления',
    gameVersionChanged: 'Изменение версии Minecraft',
    loaderChanged: 'Изменение загрузчика',
    startUpdate: 'Начать обновление',
    updating: 'Обновление...',
    preview: {
      title: 'Предпросмотр изменений',
      added: 'Добавлено',
      updated: 'Обновлено',
      locallyModified: 'Изменено локально (резервная копия перед перезаписью)',
      removed: 'Удалено',
      keptModified: 'Сохранено (изменено локально)',
      none: 'Файлы не изменятся',
    },
    risk: {
      title: 'Риски обновления',
      compat: 'Новая версия может быть несовместима с уже установленным содержимым.',
      saves: 'Смена версии сборки (добавление/удаление модов, изменение настроек) может повредить миры. Сделайте резервную копию.',
      test: 'Функция находится в стадии тестирования и может работать некорректно.',
      backup: 'Обновление перезапишет изменённые вами файлы (сначала автоматически создаётся резервная копия).',
      confirm: 'Я понимаю эти риски',
    },
    reason: {
      notResourceCenter: 'Обновлять можно только сборки, установленные онлайн из центра ресурсов',
      unsupportedSource: 'Этот источник не поддерживает обновление на месте',
      missingIdentity: 'У экземпляра нет данных проекта/версии платформы',
      notVersionIsolated: 'Поддерживаются только изолированные по версии экземпляры',
      missingManifest: 'У экземпляра нет базовой линии обновления; переустановите сборку',
    },
  },
  // Объявление
  // Файлы с ограничением распространения CurseForge (issue #291)
  blockedMods: {
    title: 'Моды, требующие ручного добавления',
    description:
      'Автор сборки отключил стороннее распространение на CurseForge, поэтому эти файлы нельзя скачать автоматически. «Скачать в приложении» откроет страницу нужной версии в отдельном окне: после нажатия Download файл проверится и добавится автоматически. Можно также перетащить уже скачанный файл.',
    empty: 'Нечего добавлять',
    loadFailed: 'Не удалось загрузить список',
    submitFailed: 'Не удалось добавить файл',
    openPage: 'Открыть страницу проекта',
    openFilePage: 'Открыть нужную версию',
    downloadInApp: 'Скачать в приложении',
    openAllPages: 'Открыть все',
    openAllEmpty: 'Нет страниц для открытия',
    downloadFailed: 'Не удалось скачать в приложении',
    scanDownloads: 'Дополнить из Загрузок',
    scanDownloadsEmpty: 'В папке загрузок нет подходящих файлов',
    chooseFile: 'Выбрать файл',
    dropHere: 'Перетащите файлы сюда',
    dropHint: 'только .jar / .litemod',
    rescan: 'Перепроверить',
    skip: 'Пропустить',
    completed: 'Недостающие файлы добавлены',
    unmatched: 'Нет подходящего недостающего файла',
  },
  announcement: {
    gotIt: 'Понятно',
  },
  // Управление плащами
  cape: {
    title: 'Смена плаща',
    noCapes: 'У этого аккаунта нет доступных плащей',
    loadingShort: 'Загрузка',
    inUse: 'Используется',
    clickToEquip: 'Нажмите, чтобы надеть',
  },
  // Установка ресурса
  skinLibrary: {
    title: 'Библиотека скинов',
    tabLibrary: 'Локальные',
    tabOnline: 'Онлайн',
    tabPlayer: 'Официальные',
    importFile: 'Импорт файла',
    saveCurrent: 'Сохранить текущий',
    empty: 'Пока нет сохранённых скинов. Импортируйте один.',
    emptyOnline: 'Для этого источника пока нет скинов',
    loadFailed: 'Не удалось загрузить. Повторите попытку.',
    saved: 'Сохранено в библиотеку',
    syncedFromAccounts: 'Импортировано скинов из аккаунтов: {count}',
    saveFailed: 'Не удалось сохранить',
    applied: 'Скин применён',
    applyFailed: 'Не удалось применить скин',
    deleteFailed: 'Не удалось удалить',
    deleteConfirm: 'Удалить этот скин из библиотеки?',
    rename: 'Переименовать',
    namePlaceholder: 'Название скина',
    apply: 'Применить к аккаунту',
    saveToLibrary: 'Сохранить в библиотеку',
    untitled: 'Скин без названия',
    sortLatest: 'Новые',
    sortPopular: 'Популярные',
    sortRandom: 'Случайные',
    sortToday: 'Добавлены сегодня',
    sourceMczwlt: 'Redstone Relay',
    searchPlaceholder: 'Поиск по названию скина',
    noResults: 'Подходящих скинов не найдено',
    prevPage: 'Назад',
    nextPage: 'Вперёд',
    loadMore: 'Загрузить ещё',
    fallback: 'SkinMC недоступен; переключено на MineSkin',
    playerPlaceholder: 'Ник или UUID официального игрока',
    playerHint: 'Найдите официального игрока, затем примените или сохраните скин из превью ниже',
    playerNotFound: 'Игрок не найден',
  },
  resourceInstall: {
    title: 'Установка {name}',
    selectInstance: 'Выберите экземпляр',
    targetInstance: 'Целевой экземпляр',
    loadingInstances: 'Загрузка списка экземпляров…',
    instancesLoadFailed: 'Ошибка загрузки списка экземпляров',
    noInstances: 'Нет экземпляров, сначала создайте экземпляр',
    searchPlaceholder: 'Поиск экземпляров…',
    default: 'По умолчанию',
    selectVersion: 'Выберите версию',
    selectInstanceFirst: 'Сначала выберите экземпляр',
    loadingVersions: 'Загрузка списка версий…',
    versionsLoadFailed: 'Ошибка загрузки списка версий',
    selectVersionPlaceholder: 'Выберите версию',
    noVersions: 'Нет доступных версий',
    depsTitle: 'Требуемые моды',
    parsingDeps: 'Разбор требуемых модов…',
    depsLoadFailed: 'Ошибка загрузки требуемых модов',
    noDeps: 'Нет требуемых модов',
    installed: 'Установлено',
    pending: 'Ожидает установки',
    noDownloadableFile: 'У этой версии нет файлов для загрузки',
    downloadFailedWith: 'Ошибка загрузки «{name}»: {error}',
    downloading: 'Загрузка',
    installConfirm: 'Подтвердить установку',
    installing: 'Установка…',
    installingWithName: 'Загрузка {name} ({step}/{total})',
    installedDone: 'Установлено: {name}',
    addedToDownloadCenter: 'Добавлено в центр загрузок',
    fallbackNotice: 'Для загрузчика этого экземпляра нет доступных версий. Показаны версии для других загрузчиков — выберите вручную.',
    connectorNotice: 'Обнаружен Sinytra Connector. Показаны версии Fabric, которые будут загружены через Sinytra Connector — выберите вручную.',
    translatedBadge: 'Sinytra Connector',
    translatedConfirm: 'Это версия Fabric, которая после установки будет загружена через Sinytra Connector.',
    otherLoaderConfirm: 'Это версия для {loader}, не совпадающая с загрузчиком экземпляра. Подтвердите установку.',
    noCompatibleVersions: 'Для этого экземпляра нет совместимых версий',
    connectorChanged: 'Состояние Sinytra Connector в экземпляре изменилось. Выберите версию заново.',
  },
  // Установка перетаскиванием
  dropInstall: {
    title: 'Установка перемещённых файлов',
    filesTitle: 'Файлы для установки ({count})',
    dropHere: 'Отпустите для установки',
    dropHint: 'Моды (.jar) · Ресурспаки (.zip) · Шейдерпаки (.zip) · Сборки (.mrpack / .zip)',
    targetDir: 'Целевой каталог',
    isolated: 'изоляция версий',
    installSuccess: '{count} файл(ов) установлено в «{instance}»',
    installPartial: 'Успешно: {ok}, с ошибками: {failed}',
    modpackQueued: 'Установка сборки «{name}» запущена в фоне',
    modpackStartFailed: 'Не удалось запустить установку сборки',
    classifyFailed: 'Не удалось прочитать перемещённые файлы',
    unsupportedHint: 'Нераспознанные файлы: {names}',
    mixedTypesHint: 'Перетащены ресурсы разных типов — устанавливайте их по отдельности',
    modpackSingleHint: 'За раз можно установить только одну сборку; пропущено файлов: {count}',
  },
  // Карточка мода
  mod: {
    mcwiki: 'MCWiki',
    changeVersion: 'Сменить версию',
    update: 'Обновить',
    addedToDownloadList: 'Добавлено в список загрузки',
    updatedWithName: '«{name}» обновлён',
    updateFailedWithName: 'Ошибка обновления «{name}»',
    updateFailed: 'Ошибка обновления',
    updateAvailableTo: 'Доступно обновление до {version}',
    unknownVersion: 'Неизвестная версия',
  },
  // Карточка мира
  save: {
    worldPreview: 'Просмотр мира',
    backup: 'Резервная копия',
    rename: 'Переименовать',
    quickJoin: 'Быстрый вход',
    lastPlayed: 'Последняя игра: {date}',
    settings: 'Настройки',
  },
  // Диалог уведомления об авторских правах
  legal: {
    title: 'Уведомление об авторских правах',
    content: `**Qomicex Launcher** разработан и поддерживается командой **Qomicex**, авторские права принадлежат команде Qomicex.
  
- Это ПО опубликовано по лицензии с открытым исходным кодом **GPL-3.0 License**; при соблюдении условий лицензии его можно свободно использовать, копировать, изменять и распространять.
- Это ПО не состоит ни в каких отношениях подчинённости, сотрудничества или одобрения с **Mojang Studios / Microsoft** и их продуктами.
- **Minecraft** и связанные названия, знаки и авторские права принадлежат **Mojang Studios / Microsoft**.
- Это ПО не содержит саму игру Minecraft; права на игровые ресурсы принадлежат их правообладателям.
- Используя это ПО, вы подтверждаете, что прочитали и согласны с «Пользовательским соглашением» и «Политикой конфиденциальности».`,
  },
  // Privacy policy dialog
  privacy: {
    title: 'Политика конфиденциальности',
    content: `**Last Updated: September 2026**

Qomicex Launcher (hereinafter referred to as "this software") is developed and maintained by the Qomicex team. We value your privacy protection. This policy aims to help you understand how we collect, use, and protect your information.

## 1. Legal Disclaimer

- This software has no affiliation, partnership, or endorsement with **Mojang Studios / Microsoft** or their products.
- **Minecraft** and related names, logos, and copyrights belong to **Mojang Studios / Microsoft**.
- This software does not include the Minecraft game itself; game resources belong to their respective owners.
- By using this software, you agree to the *User Agreement* and this *Privacy Policy*.

## 2. Data Collection Scope

This software may collect the following information:

| Data Type | Description | Purpose | Anonymous |
|-----------|-------------|---------|-----------|
| Microsoft account credentials | Used for Minecraft authentication (Microsoft login only) | Identity verification | No (stored locally) |
| Plugin error telemetry | Plugin ID, version, error type | Improve plugin ecosystem | Yes |
| Crash reports | Error stack trace, device info (OS, CPU, RAM) | Diagnostics and fixes | No (contains device info) |
| Crash logs | Minecraft crash logs, game logs | Problem diagnosis | No (contains path info) |
| Launcher version | Current version number | Update check | Yes |
| License information | Hardware fingerprint + license token | License verification | No (license-required builds only) |

## 3. Data Usage

- **Account credentials**: Used only for Microsoft/Minecraft authentication, never transmitted to third parties
- **Error telemetry**: Used to improve plugin ecosystem stability, completely anonymous, no personal identity information
- **Crash reports**: Used to diagnose and fix software issues, sent with your consent or on critical errors
- **Crash log sharing**: When you trigger crash analysis, crash logs are automatically uploaded to mclo.gs (third-party service) to generate shareable links
- **Version information**: Used only for checking software updates
- **License information**: Used only to verify software authorization (license-required builds only)

## 4. Data Storage and Retention

- **Account data**: Stored on your local device, can be deleted when uninstalling
- **Crash reports**: Retained for 90 days, then automatically deleted
- **Telemetry data**: Retained for 365 days, then automatically anonymized
- **License information**: Retained for the duration of the license validity

## 5. Data Security

- We employ industry-standard security measures to protect your data
- Data transmission uses HTTPS encryption
- Locally stored sensitive data (such as tokens) is encrypted
- We do not sell, trade, or otherwise transfer your personal data to third parties

## 6. Third-Party Services

This software interacts with the following third-party services:

| Service | Purpose | Data Transfer | Privacy Policy |
|---------|---------|---------------|----------------|
| Microsoft | Account authentication | OAuth tokens | https://privacy.microsoft.com |
| mclo.gs | Crash log sharing | Crash log content | https://mclo.gs/privacy |
| api.qomicex.top | Update check, error reports | Version info, crash reports | This policy applies |
| plugins.qomicex.top | Plugin store | Plugin queries, install records | This policy applies |

## 7. Cookies and Local Storage

- This software uses LocalStorage to save user preference settings
- This software does not use browser cookies
- Locally stored data is not accessible by third parties

## 8. Cross-Border Data Transfer

- This software primarily operates within China
- Crash log sharing service (mclo.gs) may involve cross-border data transfer
- Using third-party services indicates your consent to such data transfers

## 9. Your Rights

- **Right of Access**: You may view locally stored account data at any time
- **Right of Deletion**: You may delete locally stored account data at any time
- **Right of Control**: You may enable/disable automatic error reporting and plugin error telemetry in Settings
- **Right to Withdraw Consent**: You may withdraw consent to this Privacy Policy at any time

## 10. Protection of Minors

This software does not collect personal information from children under 14. If you are a minor, please use this software under parental guidance.

## 11. Policy Updates

We may update this Privacy Policy from time to time. Updated policies will be announced within this software. For significant changes, we will notify you within the software.

## 12. Contact Us

For privacy-related questions, please contact us at:

- Website: https://www.qomicex.top
- Email: support@qomicex.top`,
  },
} as const
