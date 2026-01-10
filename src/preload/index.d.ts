import { ElectronAPI } from '@electron-toolkit/preload'

interface OllamaAPI {
  checkInstalled: () => Promise<boolean>
  checkRunning: () => Promise<boolean>
  checkStatus: () => Promise<{ installed: boolean; running: boolean }>
  openWebsite: () => Promise<void>
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      ollama: OllamaAPI
    }
  }
}
