// Copyright (c) 2026 Qomicex Public
// SPDX-License-Identifier: MIT

// 通用弹窗/卡片（zh-CN）
export default {
  // 安装/下载阶段（与 downloads.stage 相同，供弹窗渲染动态 key）
  stage: {
    queued: '排队中',
    'downloading-json': '下载版本 JSON',
    downloading: '下载游戏文件',
    'downloading-libraries': '下载支持库',
    'downloading-assets': '下载资源文件',
    'downloading-mainjar': '下载主文件',
    'downloading-loader': '下载加载器',
    'downloading-loader-libs': '下载加载器库',
    'installing-loader': '安装加载器',
    'downloading-addons': '下载附加内容',
    'downloading-modpack': '下载整合包',
    'parsing-modpack': '解析整合包',
    'modpack-files': '下载整合包文件',
    'modpack-overrides': '解压覆盖文件',
    'installing-game': '安装游戏与加载器',
    'building-version': '合并组件补丁',
    'downloading-game': '下载游戏文件',
    'copying-files': '拷贝实例内容',
    'finishing': '收尾',
  },
  // 跨弹窗/卡片通用文案
  common: {
    unknownError: '未知错误',
    deleting: '删除中...',
    viewDetail: '查看详情',
    openFolder: '打开文件夹',
    openFailed: '打开失败',
    deleted: '已删除「{name}」',
    deleteFailed: '删除失败: {error}',
    taskExpired: '任务已过期（后端未报告该会话）',
    downloadTimeout: '下载超时（可能仍在后台进行）',
    downloadStalled: '下载停滞（长时间无进度）',
    cancelled: '下载已取消',
    downloadFailed: '下载失败',
    startFailed: '下载启动失败',
    cleanupFailed: '新版本已下载，但旧版本文件删除失败（{files}），请手动清理以免重复加载',
  },
  // 删除确认（按资源类型）
  confirmDelete: {
    titleMod: '删除 Mod',
    titleSave: '删除存档',
    titleScreenshot: '删除截图',
    titleShader: '删除光影包',
    titleDataPack: '删除数据包',
    titleResourcePack: '删除资源包',
    bodyMod: '确定要删除 Mod「{name}」吗？将被移至回收站。',
    bodySave: '确定要删除存档「{name}」吗？将被移至回收站。',
    bodyScreenshot: '确定要删除截图「{name}」吗？将被移至回收站。',
    bodyShader: '确定要删除光影包「{name}」吗？将被移至回收站。',
    bodyDataPack: '确定要删除数据包「{name}」吗？将被移至回收站。',
    bodyResourcePack: '确定要删除资源包「{name}」吗？将被移至回收站。',
  },
  // 启动进度
  launchProgress: {
    title: '启动游戏',
    titleFailed: '启动失败',
    stage: {
      java: 'Java 环境',
      starting: '准备中',
      checking: '检查文件完整性',
      repairing: '补全文件',
      'logging-in': '验证账户',
      authlib: '配置外置登录',
      natives: '解压原生库',
      building: '构建启动参数',
      preparing: '准备环境',
      launching: '启动游戏',
      running: '游戏运行中',
      crashed: '游戏异常退出',
      failed: '启动失败',
      completed: '游戏已退出',
      cancelled: '已取消',
    },
    viewCrashReport: '查看崩溃报告',
    processId: '进程 ID: {pid}',
    startingUp: '正在启动...',
  },
  // 崩溃分析
  crashAnalysis: {
    copyAll: '复制全部',
    copyDetail: '详情:\n{detail}',
    copyArgs: '启动参数:\n{args}',
    copyCrashReport: '崩溃报告:\n{crashReport}',
    copyLogLink: '日志链接: {url}',
    exporting: '导出中...',
    exportReport: '导出诊断报告',
    exportFailed: '导出失败',
    detail: '错误详情',
    crashReport: '崩溃报告',
    launchArgs: '启动参数',
    analyzing: '正在分析崩溃报告...',
    noResult: '暂无分析结果',
    scanQr: '扫描查看完整日志',
  },
  // 导入整合包
  import: {
    title: '导入整合包',
    parsing: '正在解析整合包文件...',
    modpackName: '整合包名称',
    gameVersion: '游戏版本',
    loader: '加载器',
    instanceName: '实例名称',
    startInstall: '开始安装',
    connecting: '正在连接...',
    installing: '安装中：{name}',
    completed: '✓ 安装完成！',
    completedDetail: '整合包已成功安装为实例「{name}」',
    failedWith: '安装失败：{error}',
    seeDownloadPage: '请查看下载页了解详情',
    viewInstance: '查看实例',
    backgroundDownload: '后台下载',
    parseFailed: '解析失败',
    installFailed: '安装失败',
    chooseFolder: '选择文件夹',
    folderHint: '选择 MultiMC 实例目录（需含 instance.cfg / mmc-pack.json），或上传其打包 zip',
    dropHint: '拖入文件，或点击选择',
    dropSubHint: '支持 MultiMC 整合包/实例（含文件夹）、CurseForge、Modrinth、Qomicex',
    folderDropUnsupported: '浏览器环境不支持拖入文件夹，请使用「选择文件夹」按钮',
    optionalMods: '可选模组（{count}）',
    selectAll: '全选',
    selectNone: '全不选',
    optionalSummary: '必装 {required} 个 · 已选 {selected}/{total}',
  },
  // 安装整合包（在线）
  modpackInstall: {
    title: '安装整合包',
    modpackLabel: '整合包',
    gameVersion: '游戏版本',
    loader: '加载器',
    instanceName: '实例名称',
    startInstall: '开始安装',
    installTarget: '安装方式',
    targetInstance: '创建实例',
    resolving: '正在解析并安装...',
    connecting: '正在连接...',
    installing: '安装中：{name}',
    completed: '✓ 安装完成！',
    completedDetail: '整合包已成功安装为实例「{name}」',
    failedWith: '安装失败：{error}',
    seeDownloadPage: '请查看下载页了解详情',
    viewInstance: '查看实例',
    backgroundDownload: '后台下载',
    cancelled: '已取消',
    technicNoVersion: '该整合包无版本选择：安装时由包内元数据自动确定 Minecraft 与加载器',
    installFailed: '安装失败',
  },
  // 导出整合包
  modpackExport: {
    title: '导出整合包',
    format: '导出格式',
    include: '包含内容',
    includeSaves: '包含存档',
    includeScreenshots: '包含截图',
    packInfo: '包信息',
    packName: '名称',
    packVersion: '版本',
    packAuthor: '作者',
    exportingTitle: '正在导出...',
    stageLookup: '识别文件指纹',
    stageManifest: '生成配置文件',
    stagePacking: '打包游戏文件: {file}',
    cancelExport: '取消',
    cancelConfirm: '确定要取消导出吗？',
    exportCancelled: '导出已取消',
    exportSaved: '✓ 导出完成',
    exportSavedTo: '✓ 导出完成（已保存到: {path}）',
    fileName: '导出文件名',
    startExport: '开始导出',
    exporting: '正在打包...（大包可能需要较长时间）',
    exported: '✓ 导出完成',
    exportFailed: '导出失败',
    selectAll: '全选',
    deselectAll: '全不选',
    selectedSummary: '已选 {count} 项 · {size}',
    loading: '正在读取文件列表...',
    loadFailed: '读取文件列表失败',
    retry: '重试',
    empty: '没有可导出的文件',
    fileCount: '{count} 项',
    expand: '展开',
    collapse: '折叠',
    catMods: '模组',
    catResourcepacks: '资源包',
    catShaderpacks: '光影',
    catSaves: '存档',
    catScreenshots: '截图',
    catConfig: '配置',
    currentAction: '当前操作',
    stagePreprocess: '预处理资源（加载优化工具）',
    stageCompress: '压缩文件',
    stageVerify: '校验导出整合包',
    v2Options: 'Qomicex v2 选项',
    v2SavesSbk: '存档压缩（SBK）',
    v2OptimizeResourcepacks: '资源包无损优化（PNG/ZIP）',
    v2MinifyShaderpacks: '光影包文本精简',
    v2SkipVerify: '跳过导出后校验',
    v2Advanced: '高级设置',
    v2JvmArgs: 'JVM 参数',
    v2JvmArgsPlaceholder: '留空 = 自动读取实例设置',
    v2MaxMemory: '最大内存（MB）',
    v2Components: '组件（components）',
    v2Patches: '组件补丁（patches）',
    v2Libraries: '内嵌库（libraries）',
    v2Add: '添加',
    v2Remove: '移除',
    v2Version: '版本',
    v2LocalFile: '本地文件（绝对路径）',
    v2RemoteUrl: '远程 URL',
  },
  // 版本更新
  update: {
    foundNew: '发现新版本 {version}',
    noNotes: '暂无更新说明',
    downloadFailed: '下载失败',
    done: '更新完成',
    downloading: '下载中 {progress}%',
    later: '下次再说',
    installing: '安装中...',
    downloadingAction: '下载中...',
    updateNow: '立即更新',
    retry: '重试',
    cancelDownload: '取消下载',
    released: '发布于 {date}',
    viewRelease: '查看发布页',
    requiredNotice: '此版本为强制更新，必须更新后才能继续使用',
    channelSwitchTitle: '切换到 {channel} 通道',
    channelSwitchNotice: '你正在切换到另一条发布通道。这属于通道变更而非普通版本升级，切换后将按该通道接收后续更新。',
    historyTitle: '近期更新',
    latestBadge: '最新',
    viewDetail: '详情',
    moreOlder: '还有 {count} 个更早的版本',
    hideOlder: '收起 {count} 个更早的版本',
    historyTruncated: '更早的版本请前往发布页查看',
    viewFullNotes: '查看完整更新内容',
    category: {
      feat: '新增',
      fix: '修复',
      refactor: '重构',
      perf: '性能',
      other: '其他',
    },
  },

  // 自动更新「已准备好安装」提示（#190：后台静默下载完成后弹出）
  updateReady: {
    message: '已准备好安装更新。点这里重启启动器！',
    installNow: '安装并重启',
    dismiss: '本次不再提示（下次启动仍会自动安装）',
  },

  // 更新完成提示（#108：自更新重启后弹出的「已更新到」对话框）
  updateComplete: {
    title: '更新完成',
    description: '启动器已成功更新到以下版本，可在此查看本次更新内容。',
    dismiss: '知道了',
    /** updater 没装成时的提示（issue #201）：按机器码取文案，未知码走 unknown */
    failed: {
      title: '更新未完成',
      elevationDenied: '管理员授权被取消或未获准，本次更新没能安装。',
      installFailed: '更新包已下载完成，但没能安装到目标位置。',
      waitTimeout: '旧版启动器没有正常退出，更新已中止。',
      unknown: '这次更新没能完成。',
      target: '目标版本',
      detail: '详细信息',
      hint: '你可以稍后在「设置 → 更新」里重试；重新启动后也会再次检查。',
      hintSystem: '你可以稍后在「设置 → 更新」里重试，或手动升级：sudo dpkg -i <已下载的安装包>（rpm 用 sudo rpm -Uvh）。',
    },

  },
  // 许可证激活
  license: {
    title: '激活许可证',
    loadFailed: '加载失败',
    activateFailed: '激活失败',
    active: '许可证已激活',
    id: 'ID: {licenseId}',
    expireAt: '过期: {date}',
    permanent: '永久',
    machineCode: '本机机器码',
    copyMachineCode: '复制机器码',
    tokenLabel: '许可证 Token',
    tokenPlaceholder: '粘贴管理员提供的许可证 Token...',
    tokenHint: '联系管理员获取新许可证 Token。输入后点击激活按钮进行验证。',
    exitLauncher: '退出启动器',
    verifying: '验证中...',
    activate: '激活',
  },
  // Microsoft 重新登录
  microsoftReauth: {
    title: 'Microsoft 账户凭证已过期',
    description: '你的 Microsoft 账户凭证已过期，需要重新登录才能启动游戏。',
    reauth: '重新登录 Microsoft',
  },
  // 未设置账户
  noAccount: {
    title: '尚未设置账户',
    description: '启动游戏需要一个 Minecraft 账户，请先添加账户。',
    goToAccounts: '去账户管理',
    addAccount: '添加账户',
  },
  // 选择默认账户
  accountSelect: {
    title: '选择默认账户',
    description: '请选择一个账户作为默认账户，启动游戏时将使用该账户。',
    noAccounts: '暂无账户',
  },
  // 更换版本
  versionPicker: {
    title: '更换版本 — {name}',
    loadingVersions: '加载版本列表...',
    noVersions: '没有可用的版本',
    switching: '更换中...',
    switch: '更换',
    taskName: '更换 {name} 版本',
    addedToDownloadCenter: '{name} 已加入下载中心',
    noDownloadableFile: '该版本没有可下载的文件',
    switchFailed: '更换版本失败',
  },
  // 模组更新
  modUpdate: {
    title: '检查模组更新',
    checkFailed: '检查更新失败',
    addedToDownloadList: '已加入下载列表 {count} 个任务',
    updatedCount: '已更新 {count} 个模组',
    completedWithFailed: '完成 {success} 个，失败 {failed} 个{failNames}',
    batchFailed: '批量更新失败',
    allUpToDate: '所有模组已是最新版本',
    updating: '更新中...',
    updateCount: '更新 {count} 个模组',
  },
  // 整合包更新（issue #118）
  modpackUpdate: {
    title: '检查整合包更新',
    checking: '正在检查更新...',
    checkFailed: '检查更新失败',
    upToDate: '已是最新版本',
    incomplete: '平台版本列表可能不完整，结果仅供参考',
    notEligible: '该实例不支持原地更新',
    previewFailed: '预览变更失败',
    updateFailed: '更新失败',
    starting: '正在启动更新...',
    selectVersion: '选择要更新到的版本',
    gameVersionChanged: 'Minecraft 版本变化',
    loaderChanged: '加载器变化',
    startUpdate: '开始更新',
    updating: '正在更新...',
    preview: {
      title: '变更预览',
      added: '新增',
      updated: '更新',
      locallyModified: '本地已修改（先备份再覆盖）',
      removed: '删除',
      keptModified: '保留（本地已修改）',
      none: '没有文件变更',
    },
    risk: {
      title: '更新风险提示',
      compat: '新版本可能与本机已有内容不兼容。',
      saves: '整合包版本变动（模组增减、配置变更）可能导致存档损坏，建议先备份存档。',
      test: '该功能仍处于测试阶段，可能存在问题。',
      backup: '更新会覆盖你修改过的整合包文件（会先自动备份）。',
      confirm: '我已了解上述风险',
    },
    reason: {
      notResourceCenter: '仅支持从资源中心在线安装的整合包更新',
      unsupportedSource: '该来源不支持原地更新',
      missingIdentity: '实例缺少平台项目/版本信息',
      notVersionIsolated: '仅支持版本隔离的实例',
      missingManifest: '实例缺少更新基线，请重新安装该整合包',
    },
  },
  // CurseForge 分发受限文件补全（issue #291）
  blockedMods: {
    title: '需要手动补全的模组',
    description:
      '该整合包的作者关闭了 CurseForge 第三方分发，以下文件无法自动下载。点击「应用内下载」在独立窗口打开对应版本页，点页面上的 Download 后会自动校验补全；也可以拖入或选择已下好的文件。',
    empty: '没有需要补全的文件',
    loadFailed: '读取补全清单失败',
    submitFailed: '补全失败',
    openPage: '打开项目页',
    openFilePage: '打开对应版本',
    downloadInApp: '应用内下载',
    openAllPages: '全部打开',
    openAllEmpty: '没有可打开的下载页面',
    downloadFailed: '应用内下载失败',
    scanDownloads: '从下载文件夹补全',
    scanDownloadsEmpty: '下载文件夹里没有匹配的文件',
    chooseFile: '选择文件',
    dropHere: '拖入文件以补全',
    dropHint: '支持 .jar / .litemod',
    rescan: '重新检测',
    skip: '跳过补全',
    completed: '缺失文件已补全',
    unmatched: '无法对应到待补文件',
  },
  // 公告
  announcement: {
    gotIt: '知道了',
  },
  // 披风管理
  cape: {
    title: '切换披风',
    noCapes: '该账户暂无可用披风',
    loadingShort: '加载中',
    inUse: '使用中',
    clickToEquip: '点击装备',
  },
  // 资源安装
  skinLibrary: {
    title: '皮肤库',
    tabLibrary: '本地库',
    tabOnline: '在线',
    tabPlayer: '正版玩家',
    importFile: '导入文件',
    saveCurrent: '存当前皮肤',
    empty: '还没有收藏的皮肤，导入一个吧',
    emptyOnline: '这个来源暂时没有皮肤',
    loadFailed: '加载失败，请重试',
    saved: '已存入皮肤库',
    syncedFromAccounts: '已从账户列表导入 {count} 个皮肤',
    saveFailed: '保存失败',
    applied: '皮肤已应用',
    applyFailed: '应用失败',
    deleteFailed: '删除失败',
    deleteConfirm: '确定要从皮肤库删除这个皮肤吗？',
    rename: '重命名',
    namePlaceholder: '皮肤名称',
    apply: '应用到此账户',
    saveToLibrary: '存入皮肤库',
    untitled: '未命名皮肤',
    sortLatest: '最新上传',
    sortPopular: '最热门',
    sortRandom: '随机',
    sortToday: '今日新增',
    sourceMczwlt: '红石中继站',
    searchPlaceholder: '搜索皮肤名称',
    noResults: '没有找到匹配的皮肤',
    prevPage: '上一页',
    nextPage: '下一页',
    loadMore: '加载更多',
    fallback: 'SkinMC 暂不可用，已切换来源到 MineSkin',
    playerPlaceholder: '正版玩家昵称或 UUID',
    playerHint: '输入正版玩家昵称或 UUID，选择下方预览后应用或存入皮肤库',
    playerNotFound: '没有找到这个玩家',
  },
  resourceInstall: {
    title: '安装 {name}',
    selectInstance: '选择实例',
    targetInstance: '目标实例',
    loadingInstances: '加载实例列表中...',
    instancesLoadFailed: '加载实例列表失败',
    noInstances: '暂无实例，请先创建实例',
    searchPlaceholder: '搜索实例...',
    default: '默认',
    selectVersion: '选择版本',
    selectInstanceFirst: '请先选择一个实例',
    loadingVersions: '正在加载版本列表...',
    versionsLoadFailed: '加载版本列表失败',
    selectVersionPlaceholder: '请选择版本',
    noVersions: '无可用版本',
    depsTitle: '前置模组',
    parsingDeps: '正在解析前置模组...',
    depsLoadFailed: '加载前置模组失败',
    noDeps: '无前置模组',
    installed: '已安装',
    pending: '待安装',
    noDownloadableFile: '该版本没有可下载的文件',
    downloadFailedWith: '"{name}" 下载失败: {error}',
    downloading: '正在下载',
    installConfirm: '确认安装',
    installing: '安装中...',
    installingWithName: '正在下载 {name} ({step}/{total})',
    installedDone: '安装完成：{name}',
    addedToDownloadCenter: '已加入下载中心',
    fallbackNotice: '当前实例加载器下没有可用版本，以下为其他加载器版本，请手动选择',
    connectorNotice: '检测到信雅互联（Sinytra Connector），以下为经其转译的 Fabric 版本，请手动选择',
    translatedBadge: '信雅互联转译',
    translatedConfirm: '该版本为经信雅互联转译的 Fabric 版本，安装后将由信雅互联加载',
    otherLoaderConfirm: '该版本为 {loader} 版本，与实例加载器不一致，请确认后再安装',
    noCompatibleVersions: '当前实例没有可兼容的版本',
    connectorChanged: '实例的信雅互联状态已变化，请重新选择版本后再安装',
  },
  // 拖拽安装
  dropInstall: {
    title: '安装拖入的文件',
    filesTitle: '待安装文件 ({count})',
    dropHere: '释放以安装',
    dropHint: '模组 (.jar) · 资源包 (.zip) · 光影包 (.zip) · 整合包 (.mrpack / .zip)',
    targetDir: '目标目录',
    isolated: '版本隔离',
    installSuccess: '已安装 {count} 个文件到「{instance}」',
    installPartial: '{ok} 个安装成功，{failed} 个失败',
    modpackQueued: '整合包「{name}」已开始后台安装',
    modpackStartFailed: '整合包安装启动失败',
    classifyFailed: '无法读取拖入的文件',
    unsupportedHint: '以下文件无法识别：{names}',
    mixedTypesHint: '同时拖入了多种类型的资源，请分开拖入安装',
    modpackSingleHint: '一次只支持安装一个整合包，已忽略 {count} 个文件',
  },
  // 模组卡片
  mod: {
    mcwiki: 'MC百科',
    changeVersion: '更换版本',
    update: '更新',
    addedToDownloadList: '已加入下载列表',
    updatedWithName: '已更新「{name}」',
    updateFailedWithName: '更新「{name}」失败',
    updateFailed: '更新失败',
    updateAvailableTo: '可更新至 {version}',
    unknownVersion: '未知版本',
  },
  // 存档卡片
  save: {
    worldPreview: '世界预览',
    backup: '备份',
    rename: '重命名',
    quickJoin: '快速进入',
    lastPlayed: '上次游玩: {date}',
    settings: '设置',
  },
  // 版权声明弹窗
  legal: {
    title: '版权声明',
    content: `**Qomicex Launcher** 由 **Qomicex 团队** 开发并维护，版权归 Qomicex 团队所有。

- 本软件基于 **GPL-3.0 License** 开源协议发布，您可以在遵守该协议的前提下自由使用、复制、修改与分发。
- 本软件与 **Mojang Studios / Microsoft** 及其旗下产品不存在任何从属、合作或背书关系。
- **Minecraft** 及相关名称、标识、版权均归 **Mojang Studios / Microsoft** 所有。
- 本软件不包含 Minecraft 游戏本体；游戏资源版权归其各自所有者所有。
- 使用本软件即表示您已阅读并同意《用户协议》与《隐私政策》。`,
  },
  // 隐私政策弹窗
  privacy: {
    title: '隐私政策',
    content: `**最后更新：2026年9月**

Qomicex Launcher（以下简称"本软件"）由 Qomicex 团队开发并维护。我们重视您的隐私保护，本政策旨在帮助您了解我们如何收集、使用和保护您的信息。

## 一、法律声明

- 本软件与 **Mojang Studios / Microsoft** 及其旗下产品不存在任何从属、合作或背书关系。
- **Minecraft** 及相关名称、标识、版权均归 **Mojang Studios / Microsoft** 所有。
- 本软件不包含 Minecraft 游戏本体；游戏资源版权归其各自所有者所有。
- 使用本软件即表示您已阅读并同意《用户协议》与本《隐私政策》。

## 二、数据收集范围

本软件可能收集以下信息：

| 数据类型 | 说明 | 收集目的 | 是否匿名 |
|---------|------|---------|---------|
| Microsoft 账户凭据 | 用于 Minecraft 身份验证（仅微软登录方式） | 身份验证 | 否（本地存储） |
| 插件错误遥测 | 插件 ID、版本、错误类型 | 改善插件生态 | 是 |
| 崩溃报告 | 错误堆栈、设备信息（OS、CPU、内存） | 诊断修复 | 否（含设备信息） |
| 崩溃日志 | Minecraft 崩溃日志、游戏日志 | 问题诊断 | 否（含路径信息） |
| 启动器版本 | 当前版本号 | 更新检查 | 是 |
| 许可证信息 | 硬件指纹 + 许可证令牌 | 许可证验证 | 否（仅 license-required 构建） |

## 三、数据用途

- **账户凭据**：仅用于与 Microsoft/Minecraft 服务进行身份验证，不会传输至第三方
- **错误遥测**：用于改善插件生态稳定性，完全匿名，不含个人身份信息
- **崩溃报告**：用于诊断和修复软件问题，在您同意或发生严重错误时发送
- **崩溃日志分享**：当您触发崩溃分析时，系统会自动将崩溃日志上传至 mclo.gs 第三方服务以生成可分享链接
- **版本信息**：仅用于检查软件更新
- **许可证信息**：仅用于验证软件使用授权（仅限 license-required 构建版本）

## 四、数据存储与保留

- **账户数据**：存储在您的本地设备上，卸载软件时可选择删除
- **崩溃报告**：保留期限为 90 天，之后自动删除
- **遥测数据**：保留期限为 365 天，之后自动匿名化处理
- **许可证信息**：保留期限与许可证有效期一致

## 五、数据安全

- 我们采用行业标准的安全措施保护您的数据
- 传输过程中使用 HTTPS 加密
- 本地存储的敏感数据（如令牌）采用加密存储
- 我们不会出售、交易或以其他方式向第三方转让您的个人数据

## 六、第三方服务

本软件与以下第三方服务交互：

| 服务 | 用途 | 数据传输 | 隐私政策 |
|-----|------|---------|---------|
| Microsoft | 账户身份验证 | OAuth 令牌 | https://privacy.microsoft.com |
| mclo.gs | 崩溃日志分享 | 崩溃日志内容 | https://mclo.gs/privacy |
| api.qomicex.top | 更新检查、错误报告 | 版本信息、崩溃报告 | 本政策适用 |
| plugins.qomicex.top | 插件商店 | 插件查询、安装记录 | 本政策适用 |

## 七、Cookie 与本地存储

- 本软件使用本地存储（LocalStorage）保存用户偏好设置
- 本软件不使用浏览器 Cookie
- 本地存储数据不会被第三方访问

## 八、数据跨境传输

- 本软件主要在中国境内运营
- 崩溃日志分享服务 (mclo.gs) 可能涉及跨境数据传输
- 使用第三方服务即表示您同意相关数据传输

## 九、您的权利

- **访问权**：可随时查看本地存储的账户数据
- **删除权**：可随时删除本地存储的账户数据
- **控制权**：可在设置中随时开启/关闭错误自动报告和插件错误遥测
- **撤回同意**：可随时撤回对本隐私政策的同意

## 十、未成年人保护

本软件不针对 14 岁以下未成年人收集个人信息。如果您是未成年人，请在监护人指导下使用本软件。

## 十一、政策更新

我们可能会不时更新本隐私政策。更新后的政策将在本软件内公布。重大变更时，我们会在软件内通知您。

## 十二、联系我们

如有隐私相关问题，请通过以下方式联系我们：

- 官网：https://www.qomicex.top
- 邮箱：support@qomicex.top`,
  },
} as const
