# Meridional Convenções Center — Landing page

Vite + React 19 + TypeScript, animações com [Motion](https://motion.dev) e ícones Lucide.

## Rodando

```bash
npm install
npm run dev
```

As fotos das salas ficam em `public/imgs/salas`, já em tamanho de web (800px e 1600px, ~1,6 MB
no total). Para trocar ou adicionar fotos:

```bash
npm run images            # baixa as originais (algumas com 6016×4012 px / 17 MB) para public/imgs
npm run images:optimize   # gera public/imgs/salas/<id>-800.jpg e <id>-1600.jpg (Windows/PowerShell)
```

Não use as originais na página: decodificadas, cada uma ocupa ~96 MB e a rolagem trava.

## Estrutura (MVC)

```
src/
├── models/        # Dados e tipos: salas, empresa, diferenciais, tipos de evento, estrutura, desafios
├── controllers/   # Hooks com a lógica: buscador, formulário, autoplay, scroll spy, pin horizontal
├── services/      # Integrações: link do WhatsApp, máscara de telefone, imagens
├── components/    # Apenas componentes (a "view")
│   ├── layout/    #   Header, Footer
│   ├── sections/  #   Seções da página, na ordem: Hero, RoomShowcase, About, ValueProposition,
│   │              #   EventFormats, Structure, Challenges, ProposalForm
│   ├── ui/        #   Peças reutilizáveis (Button, LeadForm, Logo3D em WebGL, SeatingDiagram…)
│   └── icons/     #   Ícones de marca (WhatsApp, Instagram, Facebook)
├── pages/         # Apenas telas — monta as seções (Home)
└── styles/        # Tokens de design e CSS global
```

## Onde mexer

- **Salas, capacidades e fotos:** `src/models/room.model.ts`
- **Telefones, endereço, WhatsApp, redes sociais:** `src/models/company.model.ts`
- **Texto da mensagem enviada pelo formulário:** `src/controllers/useLeadForm.ts`
- **Tipos de evento, estrutura e desafios:** `eventFormat.model.ts`, `structure.model.ts`, `challenge.model.ts`
- **Pendências com o cliente:** procure por `TODO: confirmar com o cliente` em `src/models`
- **Cores e escala tipográfica:** `src/styles/global.css`

Todas as animações respeitam `prefers-reduced-motion`; os loops param fora da tela ou com a aba oculta,
e tudo o que gira sozinho tem botão de pausar.

Os formulários não precisam de backend: montam a mensagem e abrem o WhatsApp
da equipe já preenchido.
