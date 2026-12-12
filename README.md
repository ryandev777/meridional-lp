# Meridional Convenções Center — Landing page

Vite + React 19 + TypeScript, animações com [Motion](https://motion.dev) e ícones Lucide.

## Rodando

```bash
npm install
npm run images   # baixa as fotos das salas para public/imgs (opcional)
npm run dev
```

Depois de `npm run images`, copie `.env.example` para `.env` e descomente
`VITE_IMAGE_BASE=/imgs` para servir as fotos localmente. Sem isso, as fotos
são carregadas direto de meridionalcenter.com.br.

## Estrutura (MVC)

```
src/
├── models/        # Dados e tipos: salas, empresa, diferenciais, depoimentos
├── controllers/   # Hooks com a lógica: buscador de salas, formulário, scroll
├── services/      # Integrações: link do WhatsApp, máscara de telefone, imagens
├── components/    # Apenas componentes (a "view")
│   ├── layout/    #   Header, Footer
│   ├── sections/  #   Seções da página (Hero, RoomFinder, Features…)
│   ├── ui/        #   Peças reutilizáveis (Button, LeadForm, CountUp…)
│   └── icons/     #   Ícones de marca (WhatsApp, Instagram, Facebook)
├── pages/         # Apenas telas — monta as seções (Home)
└── styles/        # Tokens de design e CSS global
```

## Onde mexer

- **Salas, capacidades e fotos:** `src/models/room.model.ts`
- **Telefones, endereço, WhatsApp, redes sociais:** `src/models/company.model.ts`
- **Texto da mensagem enviada pelo formulário:** `src/controllers/useLeadForm.ts`
- **Cores e escala tipográfica:** `src/styles/global.css`

Os formulários não precisam de backend: montam a mensagem e abrem o WhatsApp
da equipe já preenchido.
