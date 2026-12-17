const {app,BrowserWindow,Tray,Menu,nativeImage,shell,session}=require("electron");
const path=require("path");
let win=null,tray=null;
// Locked like the Muse app: fixed 100% zoom, no pinch/Ctrl zoom, no dragging
// the page around; scrollbars are hidden by the www CSS.
function lockZoom(wc){
  wc.setZoomFactor(1);
  wc.setVisualZoomLevelLimits(1,1);
  wc.on("zoom-changed",e=>{e.preventDefault();wc.setZoomFactor(1)});
  wc.on("did-finish-load",()=>{wc.setZoomFactor(1);wc.setVisualZoomLevelLimits(1,1)});
}
function createWindow(){
  // Native Windows title bar stays separate: minimize/maximize/close live in the
  // title bar only, far from the in-app notification/account header below it.
  win=new BrowserWindow({width:1440,height:920,minWidth:1024,minHeight:680,frame:true,backgroundColor:"#f7f7f8",
    title:"MuseSquad",autoHideMenuBar:true,icon:path.join(__dirname,"..","build","icon.png"),
    webPreferences:{preload:path.join(__dirname,"preload.js"),contextIsolation:true,nodeIntegration:false,webviewTag:true}});
  // Fit the screen on open, exactly like a native app window.
  win.maximize();
  lockZoom(win.webContents);
  // Account slot webviews get the same zoom lock.
  win.webContents.on("did-attach-webview",(e,wc)=>lockZoom(wc));
  // Block Ctrl +/-/0 zoom shortcuts.
  win.webContents.on("before-input-event",(e,input)=>{
    if((input.control||input.meta)&&["+","-","=","0"].includes(input.key))e.preventDefault();
  });
  win.loadFile(path.join(__dirname,"..","www","index.html"));
  win.webContents.setWindowOpenHandler(({url})=>{shell.openExternal(url);return{action:"deny"}});
  win.on("close",e=>{if(!app.isQuitting){e.preventDefault();win.hide()}});
}
function createTray(){
  let img=nativeImage.createFromPath(path.join(__dirname,"..","build","icon.png"));
  if(!img.isEmpty())img=img.resize({width:16,height:16});
  tray=new Tray(img);tray.setToolTip("MuseSquad");
  tray.setContextMenu(Menu.buildFromTemplate([
    {label:"Open MuseSquad",click:()=>{if(!win)createWindow();win.show();win.focus()}},
    {type:"separator"},
    {label:"Quit",click:()=>{app.isQuitting=true;app.quit()}}]));
  tray.on("click",()=>{if(!win)createWindow();win.isVisible()?win.hide():(win.show(),win.focus())});
}
app.whenReady().then(()=>{
  // Each account slot uses its own session partition (persist:musesquad-<id>) via the renderer webview.
  createWindow();createTray();
  app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()});
});
app.on("window-all-closed",e=>e.preventDefault());
