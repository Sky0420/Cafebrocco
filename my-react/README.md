# Café Barocco

## 주식 시세 설정

홈페이지의 Apple(AAPL) 및 Microsoft(MSFT) 시세는 Finnhub Quote API를 사용합니다. 프로젝트 루트의 `.env.local`에 `VITE_FINNHUB_API_KEY`를 설정하고 개발 서버를 다시 시작하세요. 이 파일은 Git에서 제외됩니다.

`VITE_` 환경 변수는 브라우저 번들에 포함되어 방문자에게 공개됩니다. 배포 시에는 도메인·사용량 제한이 설정된 공개용 키를 사용하거나 서버 측 프록시를 구성하세요.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
