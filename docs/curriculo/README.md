# Currículo

`curriculo-pt-br.html` é a fonte da versão **pública** do currículo em PT-BR. O PDF gerado fica em
`src/assets/documents/curriculo-max-malato-pt-br.pdf` e é o arquivo aberto pelo botão "Currículo" do site.

## Regras (LGPD)

- A versão pública **não** tem telefone, e-mail, endereço completo, data de nascimento, estado civil ou religião.
- A versão com WhatsApp é **privada**: gere-a fora do repositório e envie direto ao recrutador.
  Se precisar salvá-la nesta pasta, use um nome terminado em `-privado` (ex.: `curriculo-pt-br-privado.pdf`).
  O `.gitignore` bloqueia esses nomes.

## Como gerar o PDF

1. Abra `curriculo-pt-br.html` no Google Chrome ou no Edge.
2. `Ctrl+P` → Destino: **Salvar como PDF** → Papel: **A4** → Margens: **Padrão** → marque **Gráficos de fundo**.
3. Salve sobre `src/assets/documents/curriculo-max-malato-pt-br.pdf`.

O resultado deve ter **uma página**. A fonte é Carlito/Calibri (TrueType), com ligaduras desativadas,
para que sistemas de triagem (ATS) leiam o texto corretamente.
