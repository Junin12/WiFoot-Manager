# Virar app da Play (TWA)

O WiFoot Manager já é um PWA. O jeito mais simples de colocá-lo na Play é um **TWA** (Trusted Web Activity): um app Android mínimo que abre o site em tela cheia, sem barra do navegador. Ele atualiza junto com o site, sem mandar versão nova para a loja.

Pacote: `br.com.wiapps.wifoot` · Endereço: `https://wiapps.com.br/wifoot-manager/`

## Passo a passo (uma vez)
1. Instale o Node e rode `npm i -g @bubblewrap/cli`.
2. Numa pasta **sem acento no caminho** (ex.: `C:\dev\wifoot-twa`), copie o `twa-manifest.json` desta pasta e rode `bubblewrap build`. Na 1ª vez ele baixa o JDK e o Android SDK sozinho e cria a chave `android.keystore` (guarde a chave e a senha fora do Git).
3. Envie o `app-release-bundle.aab` gerado para a Play Console (teste interno primeiro).
4. Na Play Console, em **Configuração → Integridade do app → Assinatura do app**, copie a impressão digital **SHA-256** da chave de assinatura.
5. Cole essa impressão no `assetlinks.modelo.json` e publique o arquivo como `https://wiapps.com.br/.well-known/assetlinks.json` (na raiz do domínio, pelo repositório wiapps-site). Se já existir, acrescente este bloco à lista.
6. Abra o app instalado: se a barra de endereço sumiu, a ligação deu certo.

## A cada versão nova do app Android
Só é preciso gerar outro AAB quando mudar ícone, nome ou cores: suba `appVersionCode` no `twa-manifest.json` e rode `bubblewrap update` e `bubblewrap build`. Mudanças no site chegam sozinhas.

## Ficha na Play
- Política de privacidade: `https://wiapps.com.br/wifoot-manager/privacidade.html`
- Segurança dos dados: ver `privacidade.html` (o que fica no aparelho e o que sai).
- Conta pessoal nova: teste fechado com 12 testadores por 14 dias antes da produção.

## Atenção no WiFoot
A cópia em wiapps.com.br/wifoot-manager/ é atualizada à mão a partir de `docs/` (pelo repositório wiapps-site). Antes de gerar o app, copie a pasta `docs/` inteira (agora com `fonts/` e `capturas/`) para lá. O app abre essa cópia, não o GitHub Pages, porque o `assetlinks.json` precisa ficar na raiz do domínio.
