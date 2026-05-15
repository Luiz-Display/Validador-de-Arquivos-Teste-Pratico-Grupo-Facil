const uploadButton = document.getElementById('uploadButton');
const fileInput = document.getElementById('fileInput');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const loading = document.getElementById('loading');
const resultText = document.getElementById('resultText');
const hero = document.getElementById('hero');
const downloadPdf = document.getElementById('downloadPdf');

const API_URL = 'http://127.0.0.1:8000/validar-documento';

// Abre o seletor de arquivos
uploadButton.addEventListener('click', () => {
  fileInput.click();
});

// Quando o usuário seleciona um arquivo
fileInput.addEventListener('change', async () => {
  const file = fileInput.files[0];

  if (!file) return;

  // Esconde o botão "+"
  hero.classList.add('hidden');

  // Exibe o modal
  modal.classList.remove('hidden');

  // Exibe loading
  loading.classList.remove('hidden');

  // Limpa resultado anterior
  resultText.textContent = '';

  // Prepara envio
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      throw new Error('Erro ao processar o documento.');
    }

    const data = await response.json();

    // Exibe o resultado
    resultText.textContent = formatResult(data);
  } catch (error) {
    resultText.textContent = `❌ ${error.message}`;
  } finally {
    // Esconde loading
    loading.classList.add('hidden');

    // Limpa input para permitir reenviar o mesmo arquivo
    fileInput.value = '';
  }
});

downloadPdf.addEventListener('click', () => {
  const texto = resultText.textContent.trim();

  if (!texto) {
    alert('Nenhum resultado disponível para exportar.');
    return;
  }

  const janela = window.open('', '_blank');

  janela.document.write(`
    <html>
      <head>
        <title>Resultado da Validação</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 40px;
            line-height: 1.6;
            white-space: pre-wrap;
          }

          h1 {
            color: #007bff;
          }
        </style>
      </head>
      <body>
        <h1>Resultado da Validação</h1>
        <pre>${texto}</pre>
      </body>
    </html>
  `);

  janela.document.close();
  janela.focus();
  janela.print();
});

// Fecha modal e mostra novamente o botão "+"
function closeResultModal() {
  modal.classList.add('hidden');
  hero.classList.remove('hidden');
}

// Botão Fechar
closeModal.addEventListener('click', closeResultModal);

// Fechar clicando fora do modal
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeResultModal();
  }
});

// Formatação da resposta
function formatResult(data) {
  return `📄 Documento identificado como: ${data.tipo_documento || 'Não identificado'}

👤 Nome: ${data.campos_extraidos?.nome || 'Não encontrado'}
🎂 Data de nascimento: ${data.campos_extraidos?.data_nascimento || 'Não encontrada'}
🆔 Número do documento: ${data.campos_extraidos?.numero_documento || 'Não encontrado'}

🔎 Documento legível: ${data.legivel ? 'Sim' : 'Não'}
📊 Score de confiança: ${Math.round((data.score_confianca || 0) * 100)}%

✅ Decisão final: ${data.decisao || 'Indefinida'}

💬 ${data.mensagem || ''}`;
}