// Vercel Serverless Function - API 代理
// 用于转发请求到各个 LLM 提供商，解决 CORS 问题

const LLM_ENDPOINTS = {
  openai: 'https://api.openai.com/v1/chat/completions',
  qwen: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
  deepseek: 'https://api.deepseek.com/v1/chat/completions',
  moonshot: 'https://api.moonshot.cn/v1/chat/completions'
};

export default async function handler(req, res) {
  // 设置 CORS 头
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Provider');

  // 处理预检请求
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const provider = req.headers['x-provider'] || 'openai';
    const apiKey = req.headers['authorization'];
    
    if (!apiKey) {
      return res.status(400).json({ error: 'Missing API Key' });
    }

    const endpoint = LLM_ENDPOINTS[provider];
    if (!endpoint) {
      return res.status(400).json({ error: 'Invalid provider' });
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': apiKey
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    
    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    return res.status(200).json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    return res.status(500).json({ error: error.message });
  }
}
