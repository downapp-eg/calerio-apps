const {app,BrowserWindow,shell}=require('electron');
const URL='https://calerio.wazayef-callcenter.workers.dev/app.html';
function create(){const w=new BrowserWindow({width:1200,height:800,backgroundColor:'#edf4ff',title:'Calerio'});
 w.setMenuBarVisibility(false);w.loadURL(URL);
 w.webContents.setWindowOpenHandler(({url})=>{if(!url.startsWith('https://calerio.wazayef-callcenter.workers.dev')){shell.openExternal(url);return{action:'deny'}}return{action:'allow'}});}
app.whenReady().then(create);app.on('window-all-closed',()=>app.quit());
