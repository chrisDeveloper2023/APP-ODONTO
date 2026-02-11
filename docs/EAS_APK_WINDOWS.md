# Build APK (EAS) en Windows (no-interactive)

## Requisitos
- Node + npm
- EXPO_TOKEN configurado
- eas-cli via npx recomendado

## 1) Linkear/crear proyecto EAS (no prompts)
### Git Bash
export EXPO_TOKEN="TU_TOKEN"
npx eas-cli@latest project:init --force --non-interactive

### PowerShell
$env:EXPO_TOKEN="TU_TOKEN"
npx eas-cli@latest project:init --force --non-interactive

## 2) Build APK preview
### Git Bash
export EXPO_TOKEN="TU_TOKEN"
npx eas-cli@latest build -p android --profile preview --non-interactive

### PowerShell
$env:EXPO_TOKEN="TU_TOKEN"
npx eas-cli@latest build -p android --profile preview --non-interactive

## Nota
- El APK se fuerza con `eas.json` -> build.preview.android.buildType="apk"
- `app.json` debe tener un projectId UUID real (EAS lo genera). No usar strings tipo "--non-interactive".
