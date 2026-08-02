import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for Akela AI Assistant (Gemini)
  app.post('/api/assistant', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        return res.status(400).json({
          error: 'Chave GEMINI_API_KEY não configurada no ambiente. Configure no painel de Segredos do AI Studio.',
        });
      }

      const { prompt, alcateiaContext } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt não fornecido.' });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `Você é o "Akela Virtual", assistente de inteligência artificial para Chefes do Ramo Lobinho dos Escoteiros do Brasil.
Você possui profundo conhecimento do Guia e da Cartilha Oficial das Ações da Progressão Pessoal do Lobinho (4 Eixos: Habilidades para a Vida, Meio Ambiente, Paz e Desenvolvimento, Saúde e Bem-Estar).
Sua missão é ajudar os chefes de alcateia (Akela, Baloo, Bagheera, Kaa, Chil, etc.) a:
1. Planejar reuniões de alcateia com jogos e atividades que ajudem lobinhos específicos a concluírem blocos pendentes.
2. Analisar o progresso de lobinhos e sugerir recomendações para Promessa, Pata Acompanhadora, Rastreadora, Caçadora e Grande Prêmio Cruzeiro do Sul.
3. Sugerir especialidades e insígnias para cada lobinho conforme seus interesses.
4. Redigir relatórios e observações carinhosas e motivadoras para a ficha dos lobinhos.

Responda em português do Brasil de forma clara, prestativa, respeitosa e no espírito escoteiro (sempre alerta!). Use formatação em Markdown com tópicos.`;

      const userContent = `Contexto da Alcateia:\n${JSON.stringify(alcateiaContext || {}, null, 2)}\n\nPergunta/Solicitação do Chefe:\n${prompt}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: userContent,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return res.json({ text: response.text });
    } catch (err: any) {
      console.error('Erro na API Gemini Assistant:', err);
      return res.status(500).json({
        error: 'Erro ao processar solicitação de IA.',
        details: err?.message || String(err),
      });
    }
  });

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Vite middleware for development or static serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor dos Lobinhos rodando na porta ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Falha ao iniciar o servidor:', err);
});
