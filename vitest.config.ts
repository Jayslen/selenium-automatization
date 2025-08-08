// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
    test: {
        reporters: ["default"],
        coverage: {
            reporter: ['text', 'html'], // genera salida en consola y carpeta HTML
            reportsDirectory: './coverage', // carpeta donde se guardará
        },
    },
})
