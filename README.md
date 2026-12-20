# CineWave

Aplicação web de streaming independente, construída com React, TypeScript, Vite e Firebase.

## Recursos incluídos
- Login com Google via Firebase Authentication.
- Perfis separados por conta, com avatar e nome.
- Catálogo de demonstração com busca e categorias.
- Detalhes de títulos, temporadas e episódios.
- Reprodução HTML5 para links de vídeo autorizados.
- Histórico de progresso por perfil salvo no Firestore.
- Interface responsiva para celular e desktop.

## Executar
1. Instale Node.js 20 ou superior.
2. Execute `npm install`.
3. Copie `.env.example` para `.env` e preencha as credenciais do seu projeto Firebase.
4. Ative Google em Firebase Authentication → Sign-in method.
5. Crie o Firestore Database e aplique as regras abaixo.
6. Execute `npm run dev`.

## Regras iniciais do Firestore
Publique estas regras no console do Firestore. Cada usuário só acessa seus próprios dados:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Netflix e histórico assistido
Digitar apenas um e-mail da Netflix não permite consultar a conta ou o histórico. Este projeto não solicita senha da Netflix, não simula login e não acessa dados privados. O histórico CineWave é próprio. Uma futura importação só deve usar um método oficial autorizado ou um arquivo exportado pelo titular, se disponível.

## Vídeos e direitos
Os itens e textos do catálogo são demonstrações. O vídeo de exemplo usa um arquivo de demonstração público; substitua-o por vídeos próprios, licenciados, de domínio público ou cujo titular tenha autorizado a reprodução. Não incorpore links privados ou catálogos de outros serviços.

## Publicação
Pode ser publicado em serviços como Vercel ou Netlify. Configure as mesmas variáveis `VITE_FIREBASE_*` no painel do serviço antes de publicar.
