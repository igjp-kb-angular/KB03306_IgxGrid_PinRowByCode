# IgxGrid コードで行の固定／固定解除をする。

IgxGrid の行を、コードから固定したり、固定を解除したりするサンプルです。
IgxGrid の `pinRow` メソッドと `unpinRow` メソッドに行 ID を渡すと、その行をグリッドの上部に固定し、固定を解除できます。
画面上のボタンで、ID が ALFKI の行を固定したり、固定を解除したりできます。

詳しい解説は、KB 記事「[IgxGrid コードで行の固定／固定解除をする。](https://kb.jp.infragistics.com/?p=3306)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): ボタンのクリックで、IgxGrid の `pinRow("ALFKI")` と `unpinRow("ALFKI")` を呼び出しています。
- [src/app/home/home.html](src/app/home/home.html): `primaryKey` に `ID` を指定した IgxGrid と、固定と固定解除のボタンを配置しています。
- [src/app/home/customers.ts](src/app/home/customers.ts): グリッドに表示するデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```
