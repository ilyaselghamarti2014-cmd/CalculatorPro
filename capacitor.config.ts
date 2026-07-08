import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: "com.ilyas.calculatorpro",
  appName: "Calculator Pro",
  webDir: "dist",
  server: {
    androidScheme: "https"
  }
}

export default config