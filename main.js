const {app,BrowserWindow,ipcMain,dialog,Menu,shell}=require("electron");
const path=require("path"),fs=require("fs");
const {criar}=require("./licenca");
let lic;
function janela(){
  const w=new BrowserWindow({width:1280,height:820,minWidth:900,minHeight:600,title:"Caderneta do Professor",icon:path.join(__dirname,"build","icon.png"),
    webPreferences:{preload:path.join(__dirname,"preload.js"),contextIsolation:true,nodeIntegration:false,devTools:false}});
  w.loadFile(path.join(__dirname,"www","index.html"));
  w.webContents.setWindowOpenHandler(()=>({action:"deny"}));
  w.webContents.on("will-navigate",e=>e.preventDefault());
}
app.whenReady().then(()=>{
  Menu.setApplicationMenu(null);
  lic=criar(app.getPath("userData"));
  ipcMain.handle("lic:estado",()=>lic.estado());
  ipcMain.handle("lic:activar",(e,k)=>{try{return lic.activar(k)}catch(x){return {ok:false,motivo:"invalida",id:lic.idMaquina()}}});
  ipcMain.handle("arq:salvar",async(e,nome,buf)=>{
    const r=await dialog.showSaveDialog({defaultPath:path.join(app.getPath("documents"),nome)});
    if(r.canceled||!r.filePath)return false;
    fs.writeFileSync(r.filePath,Buffer.from(buf));shell.showItemInFolder(r.filePath);return true;
  });
  janela();
  app.on("activate",()=>{if(!BrowserWindow.getAllWindows().length)janela()});
});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit()});
