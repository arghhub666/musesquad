; MuseSquad is for Windows 10 and 11 only.
!include "WinVer.nsh"
!macro customInit
  ${IfNot} ${AtLeastWin10}
    MessageBox MB_OK|MB_ICONSTOP "MuseSquad requires Windows 10 or Windows 11.$\r$\n$\r$\nYour version of Windows is not supported. Please update Windows first."
    Abort
  ${EndIf}
!macroend

; Professional welcome and finish pages (built-in NSIS MUI text).
!macro customWelcomePage
  !define MUI_WELCOMEPAGE_TITLE "Welcome to MuseSquad"
  !define MUI_WELCOMEPAGE_TEXT "MuseSquad manages all your Muse accounts in one app: account slots with separate sessions, a cross-account Team Room, and a token monitor.$\r$\n$\r$\nThis installer is for Windows 10 and 11. You can choose the destination drive and folder in the next step.$\r$\n$\r$\nClick Next to continue."
  !insertmacro MUI_PAGE_WELCOME
!macroend
!macro customFinishPage
  !define MUI_FINISHPAGE_TITLE "MuseSquad is ready"
  !define MUI_FINISHPAGE_TEXT "MuseSquad v1.0.0 has been installed. Open the app, add your first Muse account, and sign in inside its slot.$\r$\n$\r$\n© ARGH"
  !define MUI_FINISHPAGE_RUN "$INSTDIR\${APP_FILENAME}.exe"
  !define MUI_FINISHPAGE_RUN_TEXT "Run MuseSquad now"
  !define MUI_FINISHPAGE_LINK "Help & Feedback — GitHub"
  !define MUI_FINISHPAGE_LINK_LOCATION "https://github.com/arghhub666/musesquad/issues"
  !insertmacro MUI_PAGE_FINISH
!macroend
