// server.js
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json( ));
app.use(express.static(path.join(__dirname, 'public')));

// ذكاء محلي بسيط مبني على قواعد كلمات مفتاحية
function simpleAIReply(prompt) {
  const p = prompt.toLowerCase();

  if(/سلام|مرحبا|هلا|اهلا/.test(p)) {
    return "أهلاً! كيف أقدر أساعدك اليوم؟";
  }
  if(/اسمك|من انت/.test(p)) {
    return "أنا Badis AI — بوت تعليمي بسيط. اسألني عن برمجة أو مشاريع.";
  }
  if(/برمجة|c\+\+|javascript|python/.test(p)) {
    return "أحب البرمجة! قل لي أي لغة تفضل وأعطيك مثال أو مشروع.";
  }
  if(/متى|الوقت|الساعة/.test(p)) {
    return `الوقت الآن: ${new Date().toLocaleString('ar-EG')}`;
  }
  if(/شكرا|متشكر|شكراً/.test(p)) {
    return "العفو! سعيد بمساعدتك 😊";
  }

  return "سؤال جيد! أنا الآن نسخة بسيطة محلياً — هل تريد أن أربط الموقع بخدمة AI أقوى (مثل ChatGPT)؟";
}

// نقطة API للدردشة
app.post('/api/chat', async (req, res) => {
  const { prompt } = req.body || {};
  if(!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'الرجاء إرسال prompt كنص.' });
  }

  // لربط مزود خارجي: عيّن USE_EXTERNAL_API=1 ثم أضف منطق الاتصال بالـAPI هنا
  if(process.env.USE_EXTERNAL_API === '1') {
    // ----- مثال توضيحي (غير مفعل) -----
    // هنا يمكنك استدعاء API خارجي (OpenAI أو غيره) باستخدام fetch أو axios
    // وتعيد النتيجة إلى المستخدم. احفظ مفتاح الـAPI في متغير بيئي.
    return res.status(501).json({ error: 'ربط API الخارجي غير مفعّل. راجع server.js لإضافة الكود.' });
  }

  try {
    const reply = simpleAIReply(prompt);
    return res.json({ reply });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'خطأ داخلي في الخادم.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${3000}`);
});
