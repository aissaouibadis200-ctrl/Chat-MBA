const chat = document.getElementById('chat');
const form = document.getElementById('inputForm');
const promptInput = document.getElementById('prompt');

function appendMessage(text, cls){
  const el = document.createElement('div');
  el.className = 'msg ' + cls;
  el.innerText = text;
  chat.appendChild(el);
  chat.scrollTop = chat.scrollHeight;
}

async function sendMessage(prompt){
  appendMessage(prompt, 'user');

  // عرض رسالة مؤقتة "يكتب..."
  const thinking = document.createElement('div');
  thinking.className = 'msg ai';
  thinking.innerText = 'جاري التفكير...';
  chat.appendChild(thinking);
  chat.scrollTop = chat.scrollHeight;

  try{
    const res = await fetch('/api/chat', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({prompt})
    });
    const data = await res.json();

    thinking.remove();
    if(res.ok){
      appendMessage(data.reply, 'ai');
    } else {
      appendMessage('حدث خطأ: ' + (data.error || res.statusText), 'ai');
    }
  } catch(err){
    thinking.remove();
    appendMessage('خطأ في الاتصال بالخادم: ' + err.message, 'ai');
  }
}

form.addEventListener('submit', e=>{
  e.preventDefault();
  const p = promptInput.value.trim();
  if(!p) return;
  sendMessage(p);
  promptInput.value = '';
});
