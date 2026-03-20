## TexFit

Aplicativo de academia com:

- Login com Google (Firebase Auth)
- Treino personalizado por exercicio/aparelho
- Registro de repeticoes e carga em cada treino
- Tela de evolucao para comparar progresso
- Tela de perfil com resumo de performance
- Navbar estilo ilha no mobile
- Layout responsivo (desktop e mobile)
- Tema dark com destaques em cyan

## Setup

1. Instale dependencias:

```bash
npm install
```

2. Crie o arquivo `.env.local` com base em `.env.example`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=...
```

3. Rode o projeto:

```bash
npm run dev
```

Abra `http://localhost:3000`.

## Rotas

- `/login`: login com Google
- `/treinos`: montagem de treino e registro diario
- `/evolucao`: comparativo de progresso
- `/perfil`: dados do usuario e resumo de performance

## Persistencia dos dados

Os dados de treino/evolucao sao persistidos no Firestore no documento:

- `users/{uid}/training/state`

Estrutura salva:

- `profile`: meta e nivel
- `templates`: exercicios personalizados
- `logs`: sessoes com reps, peso e data

## Firebase Console

1. Ative `Authentication > Sign-in method > Google`.
2. Crie o Firestore em modo producao/teste.
3. Adicione `localhost` e seu dominio nos domínios autorizados do Auth.
