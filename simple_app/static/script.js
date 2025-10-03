
class MemoApp {
    constructor() {
        this.memos = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadMemos();
    }

    bindEvents() {
        const addBtn = document.getElementById('addMemo');
        const memoText = document.getElementById('memoText');
        
        addBtn.addEventListener('click', () => this.addMemo());
        
        // Enterキーでメモ追加（Shift+Enterは改行）
        memoText.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.addMemo();
            }
        });
    }

    async addMemo() {
        const memoText = document.getElementById('memoText');
        const memoColor = document.getElementById('memoColor');
        
        const text = memoText.value.trim();
        if (!text) {
            alert('メモを入力してください！');
            return;
        }

        const memoData = {
            text: text,
            color: memoColor.value
        };

        try {
            const response = await fetch('/api/memos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(memoData)
            });

            if (response.ok) {
                memoText.value = '';
                this.loadMemos();
            }
        } catch (error) {
            alert('メモの追加に失敗しました');
        }
    }

    async loadMemos() {
        try {
            const response = await fetch('/api/memos');
            if (response.ok) {
                this.memos = await response.json();
                this.renderMemos();
            }
        } catch (error) {
            console.error('メモの読み込みに失敗しました:', error);
        }
    }

    renderMemos() {
        const container = document.getElementById('memosContainer');
        
        if (this.memos.length === 0) {
            container.innerHTML = '<div class="empty-message">まだメモがありません。最初のメモを追加してみましょう！</div>';
            return;
        }

        const memosHTML = this.memos.map(memo => `
            <div class="memo-item" style="background-color: ${memo.color}">
                <button class="delete-btn" onclick="memoApp.deleteMemo(${memo.id})">×</button>
                <div class="memo-text">${this.escapeHtml(memo.text)}</div>
            </div>
        `).join('');

        container.innerHTML = memosHTML;
    }

    async deleteMemo(id) {
        if (!confirm('このメモを削除しますか？')) {
            return;
        }

        try {
            const response = await fetch(`/api/memos/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                this.loadMemos();
            }
        } catch (error) {
            alert('メモの削除に失敗しました');
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML.replace(/\n/g, '<br>');
    }
}

// アプリケーション開始
const memoApp = new MemoApp();
