# Optitrack Mobile Automation Base

Proyecto de automatización mobile con Appium 2, TypeScript y WebdriverIO.

## Patrones aplicados
- Page Object Model adaptado a mobile mediante Screen Objects
- Base Screen
- Factory Pattern
- Builder Pattern

## Requisitos
- Node.js 18+ recomendado
- npm
- Java
- Appium 2
- Driver `uiautomator2`
- Android SDK
- `adb` disponible en `PATH`
- Un emulador Android o un dispositivo físico conectado

## Instalación inicial
1. Instala dependencias del proyecto:

```bash
npm install
```

2. Instala Appium de forma global:

```bash
npm install -g appium
```

3. Instala el driver Android de Appium:

```bash
appium driver install uiautomator2
```

4. Verifica que `adb` responda:

```bash
adb devices
```

## Modos de ejecución
El proyecto soporta dos formas de arrancar la app:

- `apk`: Appium instala el APK desde el proyecto.
- `installed`: Appium abre una app ya instalada en el emulador o dispositivo.

## Variables de entorno soportadas
- `APP_SOURCE`: `apk` o `installed`. Default: `apk`
- `DEVICE_NAME`: nombre del emulador o dispositivo. Default: `Android Emulator`
- `PLATFORM_VERSION`: versión de Android. Default: `16`
- `APP_PATH`: ruta del APK. Default: `apps/optitrack.apk`
- `APP_PACKAGE`: package de la app instalada. Obligatorio en modo `installed`
- `APP_ACTIVITY`: activity de arranque. Obligatorio en modo `installed`
- `NO_RESET`: `true` o `false`. Default: `false`
- `AUTO_GRANT_PERMISSIONS`: `true` o `false`. Default: `true`
- `APP_WAIT_ACTIVITY`: activity esperada por Appium. Default: `com.olvati.optitrack2022.ui.view.*`
- `APP_WAIT_DURATION`: timeout de espera para la app. Default: `20000`

## Estructura mínima esperada
Si usas modo `apk`, el archivo debe existir en:

```text
apps/optitrack.apk
```

Si quieres usar otro nombre o ruta, define `APP_PATH`.

## Paso a paso en macOS

### 1. Ir al proyecto
```bash
cd /ruta/al/proyecto/optitrack-mobile-automation
```

### 2. Levantar el emulador
Primero lista los AVD disponibles:

```bash
emulator -list-avds
```

Luego levanta uno:

```bash
emulator -avd Medium_Phone
```

Espera a que arranque y valida conexión:

```bash
adb devices
```

### 3. Levantar Appium
En otra terminal:

```bash
appium
```

### 4. Ejecutar en modo APK
Caso simple, usando los valores por defecto del proyecto:

```bash
npm run test:android
```

Eso funciona si tu entorno coincide con la configuración default:
- `APP_SOURCE=apk`
- `DEVICE_NAME=Android Emulator`
- `PLATFORM_VERSION=16`
- `APP_PATH=apps/optitrack.apk`

Si quieres ejecutar con un emulador específico, por ejemplo `Medium_Phone`, primero debes tener un AVD creado con ese nombre y con Android 16. En ese caso puedes sobrescribir las variables:

```bash
export APP_SOURCE="apk"
export DEVICE_NAME="Medium_Phone"
export PLATFORM_VERSION="16"
export APP_PATH="apps/optitrack.apk"
npm run test:android
```

Smoke:

```bash
export APP_SOURCE="apk"
export DEVICE_NAME="Medium_Phone"
export PLATFORM_VERSION="16"
export APP_PATH="apps/optitrack.apk"
npm run test:smoke
```

Regresión:

```bash
export APP_SOURCE="apk"
export DEVICE_NAME="Medium_Phone"
export PLATFORM_VERSION="16"
export APP_PATH="apps/optitrack.apk"
npm run test:regression
```

### 5. Ejecutar en modo app instalada
Si la app ya está instalada en el emulador:

```bash
export APP_SOURCE="installed"
export DEVICE_NAME="Medium_Phone_Appium_Inspector"
export PLATFORM_VERSION="16"
export APP_PACKAGE="com.olvati.optitrack2022"
export APP_ACTIVITY="com.olvati.optitrack2022.ui.view.BottomNavigationActivity"
npm run test:android
```

## Paso a paso en Windows

### Opción recomendada
Usa PowerShell.

### 1. Ir al proyecto
```powershell
cd C:\ruta\al\proyecto\optitrack-mobile-automation
```

### 2. Levantar el emulador
Primero lista los AVD:

```powershell
emulator -list-avds
```

Luego levanta uno:

```powershell
emulator -avd Medium_Phone
```

Valida conexión:

```powershell
adb devices
```

### 3. Levantar Appium
En otra consola:

```powershell
appium
```

### 4. Ejecutar en modo APK
Caso simple, usando los valores por defecto del proyecto:

```powershell
npm run test:android
```

Eso funciona si tu entorno coincide con la configuración default:
- `APP_SOURCE=apk`
- `DEVICE_NAME=Android Emulator`
- `PLATFORM_VERSION=16`
- `APP_PATH=apps/optitrack.apk`

Si quieres ejecutar con un emulador específico, por ejemplo `Medium_Phone`, primero debes tener un AVD creado con ese nombre y con Android 16. En PowerShell las variables se definen así:

```powershell
$env:APP_SOURCE="apk"
$env:DEVICE_NAME="Medium_Phone"
$env:PLATFORM_VERSION="16"
$env:APP_PATH="apps/optitrack.apk"
npm run test:android
```

Smoke:

```powershell
$env:APP_SOURCE="apk"
$env:DEVICE_NAME="Medium_Phone"
$env:PLATFORM_VERSION="16"
$env:APP_PATH="apps/optitrack.apk"
npm run test:smoke
```

Regresión:

```powershell
$env:APP_SOURCE="apk"
$env:DEVICE_NAME="Medium_Phone"
$env:PLATFORM_VERSION="16"
$env:APP_PATH="apps/optitrack.apk"
npm run test:regression
```

### 5. Ejecutar en modo app instalada
```powershell
$env:APP_SOURCE="installed"
$env:DEVICE_NAME="Medium_Phone_Appium_Inspector"
$env:PLATFORM_VERSION="16"
$env:APP_PACKAGE="com.olvati.optitrack2022"
$env:APP_ACTIVITY="com.olvati.optitrack2022.ui.view.BottomNavigationActivity"
npm run test:android
```

## Scripts disponibles
- `npm run test:android`
- `npm run test:smoke`
- `npm run test:regression`
- `npm run test:android:apk`
- `npm run test:smoke:apk`
- `npm run test:regression:apk`

## Nota sobre los scripts `:apk`
Los scripts `test:*:apk` usan sintaxis de variables estilo Unix:

```bash
APP_SOURCE=apk DEVICE_NAME=Medium_Phone ...
```

Eso funciona directamente en macOS y Linux.

En Windows:
- si usas Git Bash, deberían funcionar
- si usas PowerShell o CMD, usa mejor `npm run test:*` con variables definidas antes

## Ejemplo de flujo completo

### macOS
1. `cd /ruta/al/proyecto/optitrack-mobile-automation`
2. `emulator -avd Medium_Phone`
3. Validar con `adb devices`
4. En otra terminal: `appium`
5. En otra terminal:

```bash
export APP_SOURCE="apk"
export DEVICE_NAME="Medium_Phone"
export PLATFORM_VERSION="16"
export APP_PATH="apps/optitrack.apk"
npm run test:smoke
```

### Windows PowerShell
1. `cd C:\ruta\al\proyecto\optitrack-mobile-automation`
2. `emulator -avd Medium_Phone`
3. Validar con `adb devices`
4. En otra consola: `appium`
5. En otra consola:

```powershell
$env:APP_SOURCE="apk"
$env:DEVICE_NAME="Medium_Phone"
$env:PLATFORM_VERSION="16"
$env:APP_PATH="apps/optitrack.apk"
npm run test:smoke
```

## Notas
- El proyecto no levanta el emulador automáticamente.
- Appium debe estar corriendo antes de ejecutar la suite.
- Si usas modo `apk`, asegúrate de tener `apps/optitrack.apk`.
- Si usas modo `installed`, asegúrate de que la app exista en el emulador o dispositivo.
- Cada integrante puede usar un emulador distinto si configura correctamente `DEVICE_NAME`.
- Si documentas o reutilizas comandos con `DEVICE_NAME=Medium_Phone`, ese emulador debe existir exactamente con ese nombre en la máquina donde se ejecuta la suite.
