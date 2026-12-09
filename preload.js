const {contextBridge,ipcRenderer}=require("electron");
contextBridge.exposeInMainWorld("desktop",{
  estado:()=>ipcRenderer.invoke("lic:estado"),
  activar:k=>ipcRenderer.invoke("lic:activar",k),
  salvar:(nome,buf)=>ipcRenderer.invoke("arq:salvar",nome,buf)
});
