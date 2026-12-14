// 姓名：杨紫涵 | 学号：24001010129 | 时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
const express = require('express');
const { yangzihan_success, yangzihan_fail } = require('../utils/yangzihan_response');

const router = express.Router();

router.get('/status', (req, res) => {
  yangzihan_success(res, {
    configured: !!process.env.LLM_API_KEY,
    base_url: process.env.LLM_BASE_URL || 'https://api.deepseek.com/v1',
    model: process.env.LLM_MODEL || 'deepseek-chat'
  });
});

router.post('/generate', async (req, res) => {
  const key = process.env.LLM_API_KEY;
  if (!key) {
    return yangzihan_fail(res, '未配置大模型密钥，请在 backend/.env 中设置 LLM_API_KEY');
  }
  const prompt = String(req.body.prompt || '').trim();
  if (!prompt) return yangzihan_fail(res, '请输入需要生成的提示词');

  const base = (process.env.LLM_BASE_URL || 'https://api.deepseek.com/v1').replace(/\/+$/, '');
  const model = process.env.LLM_MODEL || 'deepseek-chat';
  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, 25000);

  try {
    const resp = await fetch(base + '/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + key
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'system', content: '你是微博文案助手，请根据用户要求生成一条不超过 120 字、口语化、适合发布在微博的中文文案。只输出文案正文，不要解释。' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.85,
        max_tokens: 300
      }),
      signal: controller.signal
    });
    clearTimeout(timer);
    const data = await resp.json();
    if (!resp.ok) {
      const msg = (data && data.error && data.error.message) || ('大模型接口返回 ' + resp.status);
      let hint = '';
      if (resp.status === 401) hint = '（密钥无效，请检查 backend/.env 中的 LLM_API_KEY）';
      else if (resp.status === 402) hint = '（账户余额不足，请为该密钥充值或更换密钥）';
      else if (resp.status === 429) hint = '（调用频率超限，请稍后再试）';
      return yangzihan_fail(res, '大模型调用失败: ' + msg + hint);
    }
    const text = data && data.choices && data.choices[0] && data.choices[0].message
      ? data.choices[0].message.content.trim()
      : '';
    if (!text) return yangzihan_fail(res, '大模型未返回内容');
    yangzihan_success(res, { text: text, model: model }, '生成成功');
  } catch (err) {
    clearTimeout(timer);
    const msg = err.name === 'AbortError' ? '大模型请求超时' : err.message;
    yangzihan_fail(res, '大模型调用失败: ' + msg);
  }
});

module.exports = router;
