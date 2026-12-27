[Setup]
AppId=PortalDiyarlari
AppName=Portal Diyarları
AppVersion=1.0
DefaultDirName={localappdata}\PortalDiyarlariOyun
DisableDirPage=yes
DisableProgramGroupPage=yes
DisableWelcomePage=no
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
OutputDir=..\cikti
OutputBaseFilename=PortalDiyarlari-Kurulum
SetupIconFile=simge.ico
UninstallDisplayIcon={app}\resources\app\simge.ico
WizardStyle=modern
CloseApplications=yes

[Languages]
Name: "tr"; MessagesFile: "compiler:Languages\Turkish.isl"

[Tasks]
Name: "masaustu"; Description: "Masaüstüne kısayol koy"

[Files]
Source: "..\paket\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{autoprograms}\Portal Diyarları"; Filename: "{app}\PortalDiyarlari.exe"; IconFilename: "{app}\resources\app\simge.ico"; AppUserModelID: "PortalDiyarlari"
Name: "{autodesktop}\Portal Diyarları"; Filename: "{app}\PortalDiyarlari.exe"; IconFilename: "{app}\resources\app\simge.ico"; AppUserModelID: "PortalDiyarlari"; Tasks: masaustu

[Run]
Filename: "{app}\PortalDiyarlari.exe"; Description: "Oyunu başlat"; Flags: nowait postinstall skipifsilent
