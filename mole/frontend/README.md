# GUI of Mole


## local build and dev

```shell
npm install
```

```shell
npm run dev
```

## end to end test (Cypress)

1. 啟動 backend api
`make run-dev`

2. 啟動 web app client
`npm run dev`

3. Cypress 
```shell
npx cypress run --spec "cypress/e2e/main/**/*"
```