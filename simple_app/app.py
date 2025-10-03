
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# メモリ上でデータを保存（簡単のため）
memos = []
memo_id_counter = 1

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/memos', methods=['GET'])
def get_memos():
    return jsonify(memos)

@app.route('/api/memos', methods=['POST'])
def add_memo():
    global memo_id_counter
    data = request.get_json()
    
    new_memo = {
        'id': memo_id_counter,
        'text': data.get('text', ''),
        'color': data.get('color', '#ffeb3b')
    }
    
    memos.append(new_memo)
    memo_id_counter += 1
    
    return jsonify(new_memo)

@app.route('/api/memos/<int:memo_id>', methods=['DELETE'])
def delete_memo(memo_id):
    global memos
    memos = [memo for memo in memos if memo['id'] != memo_id]
    return jsonify({'success': True})

if __name__ == '__main__':
    app.run(debug=True)
