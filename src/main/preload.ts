import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("workWithWindows", {
  ping: () => "pong",
});
