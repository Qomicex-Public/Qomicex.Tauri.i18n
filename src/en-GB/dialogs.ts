// Copyright (c) 2026 Qomicex Public
// SPDX-License-Identifier: MIT

// Common dialogs / cards (en)
export default {
  // Install / download stages (same as downloads.stage, for dynamic keys in dialogs)
  stage: {
    queued: 'Queued',
    'downloading-json': 'Downloading version JSON',
    downloading: 'Downloading game files',
    'downloading-libraries': 'Downloading libraries',
    'downloading-assets': 'Downloading assets',
    'downloading-mainjar': 'Downloading main jar',
    'downloading-loader': 'Downloading loader',
    'downloading-loader-libs': 'Downloading loader libraries',
    'installing-loader': 'Installing loader',
    'downloading-addons': 'Downloading addons',
    'downloading-modpack': 'Downloading modpack',
    'parsing-modpack': 'Parsing modpack',
    'modpack-files': 'Downloading modpack files',
    'modpack-overrides': 'Extracting override files',
    'installing-game': 'Installing game and loader',
    'building-version': 'Merging component patches',
    'downloading-game': 'Downloading game files',
    'copying-files': 'Copying instance content',
    'finishing': 'Finalizing',
  },
  // Shared strings across dialogs / cards
  common: {
    unknownError: 'Unknown error',
    deleting: 'Deleting...',
    viewDetail: 'View details',
    openFolder: 'Open folder',
    openFailed: 'Failed to open',
    deleted: 'Deleted "{name}"',
    deleteFailed: 'Delete failed: {error}',
    taskExpired: 'Task expired (backend did not report this session)',
    downloadTimeout: 'Download timed out (may still be running in background)',
    downloadStalled: 'Download stalled (no progress for a long time)',
    cancelled: 'Download cancelled',
    downloadFailed: 'Download failed',
    startFailed: 'Failed to start download',
    cleanupFailed: 'The new version downloaded, but the old file(s) could not be removed ({files}). Please clean up manually to avoid loading both.',
  },
  // Delete confirmations (per resource type)
  confirmDelete: {
    titleMod: 'Delete Mod',
    titleSave: 'Delete Save',
    titleScreenshot: 'Delete Screenshot',
    titleShader: 'Delete Shader Pack',
    titleDataPack: 'Delete Data Pack',
    titleResourcePack: 'Delete Resource Pack',
    bodyMod: 'Are you sure you want to delete Mod "{name}"? It will be moved to the recycle bin.',
    bodySave: 'Are you sure you want to delete the save "{name}"? It will be moved to the recycle bin.',
    bodyScreenshot: 'Are you sure you want to delete the screenshot "{name}"? It will be moved to the recycle bin.',
    bodyShader: 'Are you sure you want to delete the shader pack "{name}"? It will be moved to the recycle bin.',
    bodyDataPack: 'Are you sure you want to delete the data pack "{name}"? It will be moved to the recycle bin.',
    bodyResourcePack: 'Are you sure you want to delete the resource pack "{name}"? It will be moved to the recycle bin.',
  },
  // Launch progress
  launchProgress: {
    title: 'Launch Game',
    titleFailed: 'Launch Failed',
    stage: {
      java: 'Java environment',
      starting: 'Preparing',
      checking: 'Checking file integrity',
      repairing: 'Repairing files',
      'logging-in': 'Verifying account',
      authlib: 'Configuring authlib',
      natives: 'Extracting native libraries',
      building: 'Building launch arguments',
      preparing: 'Preparing environment',
      launching: 'Launching game',
      running: 'Game running',
      crashed: 'Game crashed',
      failed: 'Launch failed',
      completed: 'Game exited',
      cancelled: 'Cancelled',
    },
    viewCrashReport: 'View crash report',
    processId: 'Process ID: {pid}',
    startingUp: 'Starting...',
  },
  // Crash analysis
  crashAnalysis: {
    copyAll: 'Copy All',
    copyDetail: 'Details:\n{detail}',
    copyArgs: 'Launch arguments:\n{args}',
    copyCrashReport: 'Crash report:\n{crashReport}',
    copyLogLink: 'Log link: {url}',
    exporting: 'Exporting...',
    exportReport: 'Export diagnostic report',
    exportFailed: 'Export failed',
    detail: 'Error Details',
    crashReport: 'Crash Report',
    launchArgs: 'Launch Arguments',
    analyzing: 'Analyzing crash report...',
    noResult: 'No analysis results',
    scanQr: 'Scan to view full log',
  },
  // Import modpack
  import: {
    title: 'Import Modpack',
    parsing: 'Parsing modpack file...',
    modpackName: 'Modpack Name',
    gameVersion: 'Game Version',
    loader: 'Loader',
    instanceName: 'Instance Name',
    startInstall: 'Start Install',
    connecting: 'Connecting...',
    installing: 'Installing: {name}',
    completed: '✓ Installation complete!',
    completedDetail: 'The modpack was installed as instance "{name}"',
    failedWith: 'Install failed: {error}',
    seeDownloadPage: 'See the download page for details',
    viewInstance: 'View Instance',
    backgroundDownload: 'Download in Background',
    parseFailed: 'Parse failed',
    installFailed: 'Install failed',
    chooseFolder: 'Choose Folder',
    folderHint: 'Pick a MultiMC instance folder (with instance.cfg / mmc-pack.json), or upload its packaged zip',
    dropHint: 'Drop a file, or click to select',
    dropSubHint: 'Supports MultiMC modpacks/instances (incl. folders), CurseForge, Modrinth, Qomicex',
    folderDropUnsupported: 'Folder drop is not supported in the browser. Use the "Choose Folder" button instead.',
    optionalMods: 'Optional mods ({count})',
    selectAll: 'Select all',
    selectNone: 'Select none',
    optionalSummary: '{required} required · {selected}/{total} selected',
  },
  // Install modpack (online)
  modpackInstall: {
    title: 'Install Modpack',
    modpackLabel: 'Modpack',
    gameVersion: 'Game Version',
    loader: 'Loader',
    instanceName: 'Instance Name',
    startInstall: 'Start Install',
    installTarget: 'Install as',
    targetInstance: 'Create instance',
    resolving: 'Resolving and installing...',
    connecting: 'Connecting...',
    installing: 'Installing: {name}',
    completed: '✓ Installation complete!',
    completedDetail: 'The modpack was installed as instance "{name}"',
    failedWith: 'Install failed: {error}',
    seeDownloadPage: 'See the download page for details',
    viewInstance: 'View Instance',
    backgroundDownload: 'Download in Background',
    cancelled: 'Cancelled',
    technicNoVersion: 'This pack has no version picker: Minecraft and loader are determined from the pack metadata during install.',
    installFailed: 'Install failed',







  },
  // Export modpack
  modpackExport: {
    title: 'Export Modpack',
    format: 'Export Format',
    include: 'Include',
    includeSaves: 'Include saves',
    includeScreenshots: 'Include screenshots',
    packInfo: 'Pack Info',
    packName: 'Name',
    packVersion: 'Version',
    packAuthor: 'Author',
    exportingTitle: 'Exporting...',
    stageLookup: 'Identifying file fingerprints',
    stageManifest: 'Generating config files',
    stagePacking: 'Packing game files: {file}',
    cancelExport: 'Cancel',
    cancelConfirm: 'Cancel the export?',
    exportCancelled: 'Export cancelled',
    exportSaved: '✓ Export complete',
    exportSavedTo: '✓ Export complete (saved to: {path})',
    fileName: 'Export File Name',
    startExport: 'Start Export',
    exporting: 'Packaging... (large packs may take a while)',
    exported: '✓ Export complete',
    exportFailed: 'Export failed',
    selectAll: 'Select All',
    deselectAll: 'Deselect All',
    selectedSummary: '{count} items · {size}',
    loading: 'Loading file list...',
    loadFailed: 'Failed to load file list',
    retry: 'Retry',
    empty: 'No exportable files',
    fileCount: '{count} items',
    expand: 'Expand',
    collapse: 'Collapse',
    catMods: 'Mods',
    catResourcepacks: 'Resource Packs',
    catShaderpacks: 'Shader Packs',
    catSaves: 'Saves',
    catScreenshots: 'Screenshots',
    catConfig: 'Config',
    currentAction: 'Current action',
    stagePreprocess: 'Preprocessing resources',
    stageCompress: 'Compressing files',
    stageVerify: 'Verifying exported modpack',
    v2Options: 'Qomicex v2 options',
    v2SavesSbk: 'Compress saves (SBK)',
    v2OptimizeResourcepacks: 'Lossless resource pack optimization (PNG/ZIP)',
    v2MinifyShaderpacks: 'Minify shader text files',
    v2SkipVerify: 'Skip post-export verification',
    v2Advanced: 'Advanced settings',
    v2JvmArgs: 'JVM arguments',
    v2JvmArgsPlaceholder: 'Empty = auto from instance settings',
    v2MaxMemory: 'Max memory (MB)',
    v2Components: 'Components',
    v2Patches: 'Patches',
    v2Libraries: 'Embedded libraries',
    v2Add: 'Add',
    v2Remove: 'Remove',
    v2Version: 'Version',
    v2LocalFile: 'Local file (absolute path)',
    v2RemoteUrl: 'Remote URL',
  },
  // App update
  update: {
    foundNew: 'New version {version} available',
    noNotes: 'No release notes',
    downloadFailed: 'Download failed',
    done: 'Update complete',
    downloading: 'Downloading {progress}%',
    later: 'Later',
    installing: 'Installing...',
    downloadingAction: 'Downloading...',
    updateNow: 'Update Now',
    retry: 'Retry',
    cancelDownload: 'Cancel download',
    released: 'Released on {date}',
    viewRelease: 'View release',
    requiredNotice: 'This is a required update. Please update to continue.',
    channelSwitchTitle: 'Switch to the {channel} channel',
    channelSwitchNotice: 'You are switching to a different release channel. This is a channel change rather than a regular version upgrade; you will receive further updates from that channel.',
    historyTitle: 'Recent updates',
    latestBadge: 'Latest',
    viewDetail: 'Details',
    moreOlder: '{count} earlier versions',
    hideOlder: 'Hide {count} earlier versions',
    historyTruncated: 'See the release page for earlier versions',
    viewFullNotes: 'View full release notes',
    category: {
      feat: 'New',
      fix: 'Fix',
      refactor: 'Refactor',
      perf: 'Perf',
      other: 'Other',
    },
  },

  // Auto-update "ready to install" prompt (issue #190: shown after the silent background download)
  updateReady: {
    message: 'The update is ready to install. Click here to restart the launcher!',
    installNow: 'Install and restart',
    dismiss: 'Not now (it will still install on the next launch)',
  },

  // Update-complete notice (dialog shown on the first launch after a self-update)
  updateComplete: {
    title: 'Update complete',
    description: 'The launcher has been successfully updated to the version below. You can review the release notes here.',
    dismiss: 'Got it',
    /** updater 没装成时的提示（issue #201）：按机器码取文案，未知码走 unknown */
    failed: {
      title: 'Update did not finish',
      elevationDenied: 'Administrator permission was cancelled or not granted, so the update could not be installed.',
      installFailed: 'The update package was downloaded, but it could not be installed to the target location.',
      waitTimeout: 'The previous launcher did not exit in time, so the update was aborted.',
      unknown: 'The update could not be completed.',
      target: 'Target version',
      detail: 'Details',
      hint: 'Try again later under Settings → Update; it is checked again after a restart.',
      hintSystem: 'Try again later under Settings → Update, or upgrade manually: sudo dpkg -i <downloaded package> (use sudo rpm -Uvh for rpm).',
    },

  },
  // License activation
  license: {
    title: 'Activate Licence',
    loadFailed: 'Failed to load',
    activateFailed: 'Activation failed',
    active: 'Licence activated',
    id: 'ID: {licenseId}',
    expireAt: 'Expires: {date}',
    permanent: 'Permanent',
    machineCode: 'Machine Code',
    copyMachineCode: 'Copy machine code',
    tokenLabel: 'Licence Token',
    tokenPlaceholder: 'Paste the licence Token provided by the administrator...',
    tokenHint: 'Contact the administrator to get a new licence Token. Enter it and click Activate to verify.',
    exitLauncher: 'Exit Launcher',
    verifying: 'Verifying...',
    activate: 'Activate',
  },
  // Microsoft re-auth
  microsoftReauth: {
    title: 'Microsoft Account Credentials Expired',
    description: 'Your Microsoft account credentials have expired. You need to sign in again to launch the game.',
    reauth: 'Sign In to Microsoft Again',
  },
  // No account
  noAccount: {
    title: 'No Account Set',
    description: 'Launching the game requires a Minecraft account. Please add an account first.',
    goToAccounts: 'Go to Account Management',
    addAccount: 'Add Account',
  },
  // Select default account
  accountSelect: {
    title: 'Select Default Account',
    description: 'Choose an account to use as the default. It will be used when launching the game.',
    noAccounts: 'No accounts',
  },
  // Version picker
  versionPicker: {
    title: 'Switch Version — {name}',
    loadingVersions: 'Loading version list...',
    noVersions: 'No versions available',
    switching: 'Switching...',
    switch: 'Switch',
    taskName: 'Switch {name} version',
    addedToDownloadCenter: '{name} added to the download centre',
    noDownloadableFile: 'This version has no downloadable file',
    switchFailed: 'Failed to switch version',
  },
  // Mod updates
  modUpdate: {
    title: 'Check Mod Updates',
    checkFailed: 'Failed to check for updates',
    addedToDownloadList: 'Added {count} tasks to the download list',
    updatedCount: 'Updated {count} mods',
    completedWithFailed: 'Completed {success}, failed {failed}{failNames}',
    batchFailed: 'Batch update failed',
    allUpToDate: 'All mods are up to date',
    updating: 'Updating...',
    updateCount: 'Update {count} mods',
  },
  // Modpack update (issue #118)
  modpackUpdate: {
    title: 'Check Modpack Update',
    checking: 'Checking for updates...',
    checkFailed: 'Failed to check for updates',
    upToDate: 'Already up to date',
    incomplete: 'The platform version list may be incomplete; results may be partial',
    notEligible: 'This instance does not support in-place updates',
    previewFailed: 'Failed to preview changes',
    updateFailed: 'Update failed',
    starting: 'Starting update...',
    selectVersion: 'Select the version to update to',
    gameVersionChanged: 'Minecraft version changes',
    loaderChanged: 'Loader changes',
    startUpdate: 'Start update',
    updating: 'Updating...',
    preview: {
      title: 'Change preview',
      added: 'Added',
      updated: 'Updated',
      locallyModified: 'Locally modified (backed up before overwrite)',
      removed: 'Removed',
      keptModified: 'Kept (locally modified)',
      none: 'No file changes',
    },
    risk: {
      title: 'Update risks',
      compat: 'The new version may be incompatible with content already on your machine.',
      saves: 'A modpack version change (mods added/removed, config changes) may corrupt your worlds. Back them up first.',
      test: 'This feature is still in testing and may have issues.',
      backup: 'The update overwrites modpack files you modified (they are backed up automatically first).',
      confirm: 'I understand these risks',
    },
    reason: {
      notResourceCenter: 'Only modpacks installed online from the resource centre can be updated',
      unsupportedSource: 'This source does not support in-place updates',
      missingIdentity: 'The instance is missing platform project/version info',
      notVersionIsolated: 'Only version-isolated instances are supported',
      missingManifest: 'The instance has no update baseline; reinstall the modpack',
    },
  },
  // Announcement
  // CurseForge distribution-restricted files (issue #291)
  blockedMods: {
    title: 'Mods that need manual completion',
    description:
      'The modpack author disabled third-party distribution on CurseForge, so these files cannot be downloaded automatically. "Download in app" opens the exact version page in a separate window; clicking Download there imports and verifies the file automatically. You can also drop in a file you already downloaded.',
    empty: 'Nothing to complete',
    loadFailed: 'Failed to load the completion list',
    submitFailed: 'Completion failed',
    openPage: 'Open project page',
    openFilePage: 'Open exact version',
    downloadInApp: 'Download in app',
    openAllPages: 'Open all',
    openAllEmpty: 'No download pages to open',
    downloadFailed: 'In-app download failed',
    scanDownloads: 'Complete from Downloads',
    scanDownloadsEmpty: 'No matching files in your Downloads folder',
    chooseFile: 'Choose file',
    dropHere: 'Drop files here',
    dropHint: '.jar / .litemod only',
    rescan: 'Rescan',
    skip: 'Skip',
    completed: 'All missing files added',
    unmatched: 'No matching missing file',
  },
  announcement: {
    gotIt: 'Got it',
  },
  // Cape management
  cape: {
    title: 'Switch Cape',
    noCapes: 'This account has no capes available',
    loadingShort: 'Loading',
    inUse: 'In use',
    clickToEquip: 'Click to equip',
  },
  // Resource install
  skinLibrary: {
    title: 'Skin Library',
    tabLibrary: 'Local',
    tabOnline: 'Online',
    tabPlayer: 'Official',
    importFile: 'Import file',
    saveCurrent: 'Save current',
    empty: 'No saved skins yet. Import one to get started.',
    emptyOnline: 'No skins from this source right now',
    loadFailed: 'Failed to load. Try again.',
    saved: 'Saved to skin library',
    syncedFromAccounts: 'Imported {count} skin(s) from your accounts',
    saveFailed: 'Save failed',
    applied: 'Skin applied',
    applyFailed: 'Failed to apply skin',
    deleteFailed: 'Delete failed',
    deleteConfirm: 'Remove this skin from the library?',
    rename: 'Rename',
    namePlaceholder: 'Skin name',
    apply: 'Apply to this account',
    saveToLibrary: 'Save to library',
    untitled: 'Untitled skin',
    sortLatest: 'Newest',
    sortPopular: 'Popular',
    sortRandom: 'Random',
    sortToday: 'Added today',
    sourceMczwlt: 'Redstone Relay',
    searchPlaceholder: 'Search skin name',
    noResults: 'No matching skins',
    prevPage: 'Previous',
    nextPage: 'Next',
    loadMore: 'Load more',
    fallback: 'SkinMC is unavailable; switched to MineSkin',
    playerPlaceholder: 'Official player name or UUID',
    playerHint: 'Search an official player, then use the preview below to apply or save the skin',
    playerNotFound: 'Player not found',
  },
  resourceInstall: {
    title: 'Install {name}',
    selectInstance: 'Select Instance',
    targetInstance: 'Target instance',
    loadingInstances: 'Loading instance list...',
    instancesLoadFailed: 'Failed to load instance list',
    noInstances: 'No instances yet. Create an instance first.',
    searchPlaceholder: 'Search instances...',
    default: 'Default',
    selectVersion: 'Select Version',
    selectInstanceFirst: 'Please select an instance first',
    loadingVersions: 'Loading version list...',
    versionsLoadFailed: 'Failed to load version list',
    selectVersionPlaceholder: 'Select a version',
    noVersions: 'No versions available',
    depsTitle: 'Dependency Mods',
    parsingDeps: 'Resolving dependency mods...',
    depsLoadFailed: 'Failed to load dependency mods',
    noDeps: 'No dependency mods',
    installed: 'Installed',
    pending: 'Pending',
    noDownloadableFile: 'This version has no downloadable files',
    downloadFailedWith: '"{name}" download failed: {error}',
    downloading: 'Downloading',
    installConfirm: 'Confirm Install',
    installing: 'Installing...',
    installingWithName: 'Downloading {name} ({step}/{total})',
    installedDone: 'Install complete: {name}',
    addedToDownloadCenter: 'Added to download center',
    fallbackNotice: 'No versions available for this instance loader. Showing versions for other loaders; select one manually.',
    connectorNotice: 'Sinytra Connector detected. Showing Fabric versions that will be loaded via Sinytra Connector; select one manually.',
    translatedBadge: 'Sinytra Connector',
    translatedConfirm: 'This is a Fabric version loaded via Sinytra Connector after installation.',
    otherLoaderConfirm: 'This is a {loader} version and does not match the instance loader. Confirm before installing.',
    noCompatibleVersions: 'No compatible versions for this instance',
    connectorChanged: 'The instance Sinytra Connector state changed. Please select a version again.',
  },
  // Drag-and-drop install
  dropInstall: {
    title: 'Install Dropped Files',
    filesTitle: 'Files to install ({count})',
    dropHere: 'Drop to install',
    dropHint: 'Mods (.jar) · Resource packs (.zip) · Shader packs (.zip) · Modpacks (.mrpack / .zip)',
    targetDir: 'Target directory',
    isolated: 'version isolation',
    installSuccess: 'Installed {count} file(s) into "{instance}"',
    installPartial: '{ok} installed, {failed} failed',
    modpackQueued: 'Modpack "{name}" is now installing in the background',
    modpackStartFailed: 'Failed to start modpack installation',
    classifyFailed: 'Could not read the dropped files',
    unsupportedHint: 'Unrecognised files: {names}',
    mixedTypesHint: 'Multiple resource types dropped — please drop them separately',
    modpackSingleHint: 'Only one modpack can be installed at a time; ignored {count} file(s)',
  },
  // Mod card
  mod: {
    mcwiki: 'MC Encyclopedia',
    changeVersion: 'Switch Version',
    update: 'Update',
    addedToDownloadList: 'Added to download list',
    updatedWithName: 'Updated "{name}"',
    updateFailedWithName: 'Failed to update "{name}"',
    updateFailed: 'Update failed',
    updateAvailableTo: 'Update available to {version}',
    unknownVersion: 'Unknown version',
  },
  // Save card
  save: {
    worldPreview: 'World preview',
    backup: 'Backup',
    rename: 'Rename',
    quickJoin: 'Quick Join',
    lastPlayed: 'Last played: {date}',
    settings: 'Settings',
  },
  // Copyright notice dialog
  legal: {
    title: 'Copyright Notice',
    content: `**Qomicex Launcher** is developed and maintained by the **Qomicex team**, and its copyright belongs to the Qomicex team.

- This software is released under the **GPL-3.0 License**; you may freely use, copy, modify and redistribute it under that licence.
- This software has no affiliation, partnership or endorsement with **Mojang Studios / Microsoft** or their products.
- **Minecraft** and related names, logos and copyrights belong to **Mojang Studios / Microsoft**.
- This software does not include the Minecraft game itself; game resources belong to their respective owners.
- By using this software you agree to the *User Agreement* and the *Privacy Policy*.`,
  },
  // Privacy policy dialog
  privacy: {
    title: 'Privacy Policy',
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
