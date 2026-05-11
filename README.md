# Kaspaノードモニターへようこそ 👋
このツールを使えば、Kaspaノードを簡単に監視できます。

<span style="color:yellow">**注意: Kaspaノードモニターは現在ベータ版です。バグが含まれている可能性があります。**</span>

> **rusty-kaspa対応について**: 最新のrusty-kaspaでは旧 `getVirtualSelectedParentBlueScoreRequest` RPCが `getSinkBlueScoreRequest` に名称変更されました。本リポジトリではバックエンドのRPC呼び出しを更新し、`kaspajs` をリポジトリ内 (`server/lib/kaspajs/`) にベンダリングしたうえで protoファイルへ直接 `GetSinkBlueScore` 系メッセージを追加しています。これにより `npm install` のみで最新のrusty-kaspaノードに対応できます。
>
> **日本語版フォークについて**: 本リポジトリは元作者 [iMalFect](https://github.com/imalfect) のKaspaNodeMonitorをベースにした、kosugikunによる日本語版フォークです。UI・READMEを日本語化し、最新rusty-kaspaに対応させています。元のupstreamリポジトリへの貢献は行わず、独立した日本語版アプリとして開発を続けます。


## 表示される情報 📚
Kaspaノードモニターは以下のような情報を表示します:

- ブロック数
- ヘッダー数
- ピア数
- DAAスコア
- ブルースコア
- ノードバージョン
- ノードの同期状態
- ノードのネットワーク
- ネットワーク難易度
- ハードウェア情報（無効化可能）:
    - ホスト名
    - ロケーション
    - CPUモデル
    - CPUスレッド数
    - メモリ（空き / 合計）
    - システム負荷

## セットアップ ☎
### 簡単な方法 - KasNodeMon CLIツール
Kaspaノードモニターには [KasNodeMon](https://www.npmjs.com/package/kasnodemon) という CLI ツールが用意されています。このツールを使えば、ノードモニターの新規セットアップ、設定変更、既存インスタンスの更新を簡単に行えます。さらに、よくある問題を診断する機能も備えています。

**事前にシステムへ [NodeJS](https://nodejs.org/) がインストールされている必要があります。**

NodeJSのインストールが完了したら、次の手順に従ってください。

1. `init` コマンドを実行します

   		$ npx kasnodemon@latest init
2. プログラムからの質問にすべて答え、処理が完了するのを待ちます
3. **完了!** Kaspaノードモニターのセットアップは完了です。起動するには、`server` ディレクトリに移動して `npm start` を実行します。簡単でしたよね？

### GitHubからクローンして手動でビルドする方法
以下では、Kaspaノードをご自身のKaspaノードと組み合わせてセットアップする手順を説明します。これはLinux向けの手順であり、他のOSでは一部の手順が異なる場合があります（例えば `nano` はLinuxのパッケージです）。

**事前にシステムへ [NodeJS](https://nodejs.org/) と [Git](https://git-scm.com/) がインストールされている必要があります。**
<span style="color:yellow">**注意: 以下の手順はベータ版向けです。正式リリース版ではセットアップ手順が変更される可能性があります。**</span>

1. このGitHubリポジトリをクローンします

   		$ git clone https://github.com/kosugikun/KaspaNodeMonitor
2. クローンしたディレクトリに移動します

   		$ cd KaspaNodeMonitor
3. 必要なパッケージをすべてインストールします

   		$ npm install
4. Kaspaノードモニターを設定します
    1. バックエンドの設定
        1. バックエンドのディレクトリに移動します

           		$ cd server

        2. .env のサンプルファイルをコピーします

           		$ cp .env.example .env

        3. お好みのエディタで .env を編集して保存します（.envの詳細は本READMEの後半を参照してください）

           		$ nano .env

        4. メインディレクトリに戻り、次の手順に進みます

           		$ cd ..

    2. フロントエンドの設定
        1. フロントエンドのディレクトリに移動します

           		$ cd client

        2. config.json のサンプルファイルをコピーします

           		$ cp config.json.example config.json

        3. お好みのエディタで config.json を編集して保存します（config.jsonの詳細は本READMEの後半を参照してください）

           		$ nano config.json

        4. フロントエンドをビルドし、メインディレクトリに戻って次の手順に進みます

           		$ npm run build && cd ..

5. 設定とフロントエンドのビルドが終わったら準備完了です！バックエンドの `.env` で `SERVE_FRONTEND` を `false` に設定している場合は、`client` ディレクトリの `dist` フォルダをコピーしてユーザーに配信する必要があります。`true` に設定すると、バックエンドと同じポートで自動的に配信されます。
6. バックエンドを起動します


    	$ npm start

おめでとうございます！Kaspaノードモニターのセットアップが完了し、設定したポート上で稼働しています。ドメインで運用したい場合は、リバースプロキシやDNSレコードの設定を行ってください。

## .env と config.json
.env と config.json は Kaspaノードモニターの設定ファイルです。.env はバックエンド用、config.json はフロントエンド用に使用します。それぞれの内容は以下のとおりです。

### .env
.env ファイルはバックエンドで使用し、`backend` ディレクトリに配置します。

#### パラメータ

| パラメータ                     | 説明                                                                                                                                                                                                       |
|--------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| ALLOW_SERVER_INFORMATION       | サーバーが自分自身の情報をクライアントへ送信することを許可します。ノードとは別のマシンでノードモニターを動かす場合は、将来的に情報を手動で設定できるようになる予定です                                       |
| LOCATION                       | ノードが稼働しているサーバーのロケーション（推奨は国名）                                                                                                                                                  |
| LOG_LEVEL                      | バックエンドのログレベルを設定します。デフォルトは `info` です。デバッグ情報を表示したい場合は `debug` に設定してください                                                                                  |
| PORT                           | サーバーが使用するポート                                                                                                                                                                                  |
| HOST                           | ノードモニターを起動するホストIP（ヒント: ローカルでの利用は `127.0.0.1`、外部公開する場合は `0.0.0.0`）                                                                                                  |
| SERVE_FRONTEND                 | フロントエンドをサーバー側で配信したい場合は `true` に設定します                                                                                                                                          |
| SERVER_INFORMATION_HOSTNAME    | サーバーのホスト名を手動で設定します。空欄の場合はホストの値が使用されます                                                                                                                                |
| SERVER_INFORMATION_CPU_MODEL   | サーバーのCPUモデル情報を手動で設定します。空欄の場合はホストの値が使用されます                                                                                                                           |
| SERVER_INFORMATION_CPU_THREADS | サーバーのCPUスレッド数を手動で設定します。空欄の場合はホストの値が使用されます                                                                                                                           |


### config.json
config.json ファイルはフロントエンドで使用し、`client` ディレクトリに配置します。

#### パラメータ

---

| パラメータ  | 説明                                                                                                                                                       |
|-------------|------------------------------------------------------------------------------------------------------------------------------------------------------------|
| welcomeText | このテキストはフロントエンドの Kaspaノードモニター ヘッダーの下に表示されます                                                                              |
| wsApiURL    | WebSocket APIのURL（例: `ws://127.0.0.1:3000/ws`）を指定します。バックエンドのURLに `/ws` を付けたものになります                                            |
| theme       | フロントエンドで使用するテーマを指定します。テーマの詳細は `client` ディレクトリにある themes.md を参照してください                                         |

---

## Docker

_重要_: Dockerで使用する場合、メモリや負荷などのハードウェア情報はホストではなくDockerが利用可能な値になります。ホスト全体の状態は反映されません。

### 本番環境

_注意_: 一時的な構成です。正式リリース後は公開済みイメージを使用するようになります。

`kaspad` が稼働しているサーバー上で実行することを想定しています。

フロントエンドはポート `80` でアクセスできます。

バックエンドはポート `8124` でアクセスできます。

Dockerで利用するには次のコマンドを実行します:

```
cd <ルートディレクトリ>
docker compose up -d
```

### 開発環境

Dockerで開発用に利用するには次のコマンドを実行します:

```
cd <ルートディレクトリ>
docker compose -f docker-compose-dev.yaml up -d
```

`docker-compose up` を初めて実行する場合、依存パッケージのインストールに約5分かかります。完了すると `client` と `server` の両方に `node_modules` が作成されます。

インストールが完了したら、`localhost:2989` でモニターにアクセスできます。

### Docker向け設定変更

`server/.env` への変更点:
- `server` コンテナをkaspadと同じホストで実行している場合、`NODE_URL=host.docker.internal:16110` を使用できます

`client/config.json` への変更点:
- `wsApiURL` に次を設定してください: `"wsApiURL": "ws://127.0.0.1:8124/ws"`
  - `8124` は `docker-compose.yaml` のポートと一致しています

## `KasNodeMon` のその他のコマンド
### `kasnodemon diagnose`
- `-d` フラグでディレクトリを指定できます。指定しない場合はカレントディレクトリが使用されます
- ノードモニターのインストールに関するよくあるエラーをチェックします

---

### `kasnodemon checkUpdates`
- `-d` フラグでディレクトリを指定できます。指定しない場合はカレントディレクトリが使用されます
- Kaspaノードモニターインスタンスの利用可能なアップデートを確認します

---

### `kasnodemon update`
- `-d` フラグでディレクトリを指定できます。指定しない場合はカレントディレクトリが使用されます
- Kaspaノードモニターインスタンスを更新します。設定はそのまま維持されますが、コードに加えた変更は上書きされます

---

### `kasnodemon nodeStatus <ip>`
- このコマンドを使えば、コマンドラインから任意のKaspaノードの状態を簡単にチェックできます。実行するだけで、ノードに関する重要な情報が表示されます

---

### `kasnodemon config <type>`
- 種類 (`client` / `server`)
- このコマンドを使うと、Kaspaノードモニターインスタンスの設定を簡単に変更できます

## コントリビュート
本日本語版フォークへのプルリクエストは [GitHub](https://github.com/kosugikun/KaspaNodeMonitor) で受け付けています。大きな変更を加える場合は、まず Issue を立てて変更内容を相談してください。なお、本フォークは元のupstream ([imalfect/KaspaNodeMonitor](https://github.com/imalfect/KaspaNodeMonitor)) への変更提供は行いません。

## クレジット 🎩
- 元作者: [iMalFect](https://github.com/imalfect)
- 日本語版フォーク・rusty-kaspa最新対応: [kosugikun](https://github.com/kosugikun)
- 同梱している `kaspajs` ライブラリ（`server/lib/kaspajs/`）は [KaffinPX](https://github.com/GateKVite/Kaspajs) によるGPL-2.0ライセンスのライブラリを最新rusty-kaspa対応のためのproto修正を加えてベンダリングしたものです

## ライセンス 📜
本体は [ISC](https://choosealicense.com/licenses/isc/) ライセンスで提供されています。ただし `server/lib/kaspajs/` 配下のコードは [GPL-2.0](https://choosealicense.com/licenses/gpl-2.0/) ライセンス（同フォルダの `LICENSE` を参照）です。
