# Framework E2E con Playwright y TypeScript (POM)

Mini framework de automatización **End-to-End (E2E)** construido con **Playwright** y **TypeScript** siguiendo el patrón **Page Object Model (POM)**, diseñado para probar los flujos principales de la aplicación de pruebas.
---

## Arquitectura POM

El proyecto separa responsabilidades en capas claras para facilitar el mantenimiento, la reutilización de componentes y la escalabilidad:

```text
Framework-E2E-con-Playwright-TypeScript/
├── .github/
│   └── workflows/
│       └── playwright.yml            # Pipeline CI en GitHub Actions
├── docs/
│   └── screenshots/                  # Capturas de las secciones principales
│       ├── 01-login.png
│       ├── 02-inventory.png
│       ├── 03-product-detail.png
│       ├── 04-cart.png
│       ├── 05-checkout-info.png
│       ├── 06-checkout-overview.png
│       └── 07-checkout-complete.png
├── scripts/
│   └── capture-screenshots.spec.ts   # Script automatizado para regenerar capturas
├── src/
│   ├── data/
│   │   └── testData.ts               # Usuarios, productos, mensajes y datos de checkout
│   ├── fixtures/
│   │   └── pomFixtures.ts            # Fixtures personalizadas de Playwright con POM
│   └── pages/
│       ├── components/
│       │   └── HeaderComponent.ts    # Componente reutilizable (navbar, menú y carrito)
│       ├── BasePage.ts               # Clase base con utilidades comunes
│       ├── LoginPage.ts              # Pantalla de inicio de sesión
│       ├── InventoryPage.ts          # Catálogo y ordenamiento de productos
│       ├── ProductDetailPage.ts      # Vista de detalle de producto
│       ├── CartPage.ts               # Carrito de compras
│       ├── CheckoutInfoPage.ts       # Checkout Paso 1: Datos de envío
│       ├── CheckoutOverviewPage.ts   # Checkout Paso 2: Resumen y totales
│       └── CheckoutCompletePage.ts   # Checkout Paso 3: Confirmación de compra
├── tests/
│   ├── auth/
│   │   └── login.spec.ts             # Pruebas de login, validaciones y logout
│   ├── inventory/
│   │   └── inventory.spec.ts         # Pruebas de ordenamiento y detalle de producto
│   ├── cart/
│   │   └── cart.spec.ts              # Pruebas de gestión del carrito
│   └── checkout/
│       └── checkout.spec.ts          # Flujo E2E completo de compra y validaciones
├── playwright.config.ts              # Configuración principal de Playwright
├── playwright.screenshots.config.ts  # Configuración dedicada a capturas de docs
├── tsconfig.json                     # Configuración estricta de TypeScript
└── package.json
```
**Esta parte no subirla al repo**
### Buenas prácticas aplicadas

- **Page Object Model (POM) + Componentes**: Cada pantalla encapsula sus locators y acciones, mientras los elementos compartidos (barra superior, badge del carrito, menú hamburguesa) viven en `HeaderComponent`.
- **Fixtures personalizadas (`pomFixtures.ts`)**: Inyección limpia de cada Page Object y una fixture `authenticatedInventoryPage` para evitar repetir pasos de login en suites que requieren sesión iniciada.
- **Selectores resilientes**: Uso de `testIdAttribute: 'data-test'` aprovechando los atributos `data-test` nativos de SauceDemo.
- **Tipado estricto**: `strict: true` en TypeScript y datos centralizados con `as const`.
- **Evidencia automática**: Trazas (`trace: 'on-first-retry'`), capturas en fallo, video retenido en fallo y reporte HTML.

---

## Escenarios cubiertos

| Módulo | Archivo | Casos de prueba |
| :--- | :--- | :--- |
| **Autenticación** | `tests/auth/login.spec.ts` | Login exitoso (`standard_user`), usuario bloqueado (`locked_out_user`), credenciales inválidas, validación de campos vacíos, cierre de sesión |
| **Catálogo** | `tests/inventory/inventory.spec.ts` | Ordenamiento A-Z / Z-A, ordenamiento por precio ascendente / descendente, navegación a detalle y agregado al carrito |
| **Carrito** | `tests/cart/cart.spec.ts` | Agregado de múltiples productos con validación del contador, eliminación desde el carrito y retorno al catálogo |
| **Checkout E2E** | `tests/checkout/checkout.spec.ts` | Flujo completo de compra validando subtotal + impuestos = total y confirmación final; validación de campos obligatorios |

---

## Capturas de las secciones (SauceDemo)

Capturas generadas automáticamente mediante `npm run screenshots` utilizando los mismos Page Objects del framework:

### 1. Inicio de sesión (`LoginPage`)
![Login](docs/screenshots/01-login.png)

### 2. Catálogo de productos (`InventoryPage`)
![Catálogo de productos](docs/screenshots/02-inventory.png)

### 3. Detalle de producto (`ProductDetailPage`)
![Detalle de producto](docs/screenshots/03-product-detail.png)

### 4. Carrito de compras (`CartPage`)
![Carrito de compras](docs/screenshots/04-cart.png)

### 5. Checkout — Información del cliente (`CheckoutInfoPage`)
![Checkout Información](docs/screenshots/05-checkout-info.png)

### 6. Checkout — Resumen de compra (`CheckoutOverviewPage`)
![Checkout Resumen](docs/screenshots/06-checkout-overview.png)

### 7. Checkout — Compra completada (`CheckoutCompletePage`)
![Checkout Confirmación](docs/screenshots/07-checkout-complete.png)

---

## Instalación y ejecución

### Requisitos previos
- [Node.js](https://nodejs.org/) v20 o superior
- npm

### 1. Instalar dependencias y navegadores

```bash
npm install
npx playwright install
```

### 2. Comandos disponibles

```bash
# Ejecutar toda la suite en todos los navegadores configurados
npm test

# Ejecutar solo en Chromium (más rápido para desarrollo)
npm run test:chromium

# Ejecutar con navegador visible
npm run test:headed

# Abrir Playwright UI Mode (interactivo)
npm run test:ui

# Ejecutar por módulo específico
npm run test:auth
npm run test:inventory
npm run test:cart
npm run test:checkout

# Abrir el reporte HTML de la última ejecución
npm run report

# Regenerar las capturas de docs/screenshots/
npm run screenshots

# Verificar tipos de TypeScript
npm run typecheck
```
