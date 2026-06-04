const { app, BrowserWindow } = require("electron");

const remote = require("@electron/remote/main");

remote.initialize();

let win;

function createWindow(){

    win = new BrowserWindow({

        width:500,
        height:800,

        frame:false,
        transparent:true,
        resizable: false,
        webPreferences:{
            nodeIntegration:true,
            contextIsolation:false
        }
    });

    remote.enable(win.webContents);

    win.loadFile("index.html");
    
    // win.webContents.openDevTools();

}

app.whenReady().then(createWindow);