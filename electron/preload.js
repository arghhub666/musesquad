const {contextBridge}=require("electron");
contextBridge.exposeInMainWorld("museSquadNative",{platform:"windows",version:"1.0.0"});
