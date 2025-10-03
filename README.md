# PythonのサンプルWEBアプリケーション

このリポジトリは、Pythonで作成されたシンプルなWEBアプリケーションのサンプルコードを提供しています。
Flaskフレームワークを使用しており、基本的なルーティングとテンプレートレンダリングの例が含まれています。

## 必要条件
- Python 3.6以上
- Flask
- その他の依存関係は`requirements.txt`に記載

## Quick Start
1. リポジトリをクローンします。
    ```bash
    git clone https://github.com/switch-kosuke/python-web-app-sample.git
    cd python-web-app-sample
    ```


2. 仮想環境を作成し、依存関係をインストールします。
    ```bash
    python -m venv venv
    source venv/bin/activate  # Windowsの場合は `venv\Scripts\activate`
    pip install -r requirements.txt
    ```

3. アプリケーションを起動します。
    ```bash
    cd simple_app
    python app.py
    ```