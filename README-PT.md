<div align="center">
  <img src=".github/logo.svg" alt="Winkel" width="96">
  <h1>Winkel</h1>
  <p><strong>Abra o ângulo.</strong></p>
  <p>Uma extensão do Chrome com dois ângulos: um ajusta a velocidade da aba em que você está e o outro o volume, até 600%. Sem conta e sem análise de uso.</p>

  <p>
    <a href="https://github.com/eyverode/winkel/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/winkel?style=flat-square&color=7a5fe6" alt="Última versão"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/winkel?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/winkel/">Site</a> ·
    <a href="https://github.com/eyverode/winkel/releases/latest/download/winkel.zip">Baixar</a> ·
    <a href="#demonstração">Ver o filme</a> ·
    <a href="#recursos">Recursos</a> ·
    <a href="#instalação">Instalação</a> ·
    <a href="https://github.com/eyverode/winkel/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · Português · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Winkel: Abra o ângulo. Os dois ângulos do W se abrem, um para a velocidade e outro para o volume" width="100%">
</p>

## Por que Winkel

Um vídeo está lento e baixinho, e você não quer mexer em mais nada. O Winkel põe as duas coisas nos dois ângulos de um W: puxe o esquerdo para a velocidade e o direito para o volume. Até você chamar, ele não roda nas suas páginas.

|  | Winkel | Per-Tab Audio Control | Global Speed |
| --- | --- | --- | --- |
| Roda nas suas páginas | **Só quando você chama** | Em todas | Em todas |
| Volume acima de 100% | **Até 600%** | Até 500% | Sim |
| Ajustes guardados por site | Só a velocidade | **Sim** | **Sim** |
| Atalhos que você pode definir | 10 | 3 | **19** |
| Saída de áudio por aba | Não | **Sim** | Não |
| Visualizador | Não | **Sim** | Não |
| Mudança de tom e filtros de vídeo | Não | Não | **Sim** |
| Instala e atualiza por uma loja | Não | **Sim** | **Sim** |

<sub>Conferido em 31 de dezembro de 2026 no código das versões 5.7.12 e 3.4.128 para Chrome. Se você precisa do que o Winkel deixa de fora, essas duas fazem.</sub>

## Índice

- [Por que Winkel](#por-que-winkel)
- [Recursos](#recursos)
- [Demonstração](#demonstração)
- [Capturas de tela](#capturas-de-tela)
- [Instalação](#instalação)
- [Uso](#uso)
- [Compilar a partir do código](#compilar-a-partir-do-código)
- [Notas](#notas)
- [Contribuir](#contribuir)
- [Licença](#licença)
- [Agradecimentos](#agradecimentos)
- [Histórico de estrelas](#histórico-de-estrelas)

## Recursos

**Tocar**
- Velocidade de 0,07× a 16×, mantendo ou não o tom da voz
- Volume até 600%, com um limitador que não deixa os picos estourarem
- Puxe, use a roda ou as setas, ou digite o número exato. Um clique duplo volta ao normal
- Pause, pule 10 segundos, repita um trecho e veja o tempo que resta de verdade nessa velocidade
- Lembre a velocidade de um site, só se você deixar o Winkel entrar nele

**Tom**
- Graves, agudos e balanço
- **Voice** aproxima a fala, **Night** levanta os sussurros e segura as explosões, **Mono** põe tudo nos dois ouvidos

**Abas**
- Veja as abas que tocam ou que você mudou, e silencie-as
- **Solo** cala todas as outras e devolve o som delas
- Pause uma aba em 15, 30 ou 60 minutos

## Demonstração

https://github.com/user-attachments/assets/fc35b07c-ac46-49c9-b30a-1b235dd46282

<sub>24 segundos, em inglês. Começa sem som: ative-o. Com legendas em nove idiomas, no [site](https://eyver.top/winkel/).</sub>

## Capturas de tela

<table>
  <tr>
    <td colspan="2"><img src=".github/play-en.webp" alt="Puxe o ângulo esquerdo para a velocidade e o direito para o volume" width="100%"><br>Puxe o ângulo esquerdo para a velocidade e o direito para o volume</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/tone-en.webp" alt="Graves, agudos, balanço, Voice, Night e Mono" width="100%"><br>Graves, agudos, balanço, Voice, Night e Mono</td>
    <td width="50%" valign="top"><img src=".github/tabs-en.webp" alt="As abas que tocam, Solo e o temporizador" width="100%"><br>As abas que tocam, Solo e o temporizador</td>
  </tr>
</table>

## Instalação

1. Baixe o [**winkel.zip**](https://github.com/eyverode/winkel/releases/latest/download/winkel.zip), sempre a versão mais recente, e descompacte em uma pasta que você vá manter.
2. Abra `chrome://extensions` (`edge://extensions` no Edge) e ative o **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação** e escolha a pasta descompactada.
4. Pressione `Alt+W` ou clique no ícone.

Precisa da versão 127 ou mais recente. Para atualizar, troque os arquivos pelos do novo ZIP e recarregue em `chrome://extensions`. Para conferir um download, compare com o `SHA256SUMS.txt` da mesma versão.

## Uso

| Para… | Faça isto |
| --- | --- |
| Abrir o Winkel | `Alt+W` |
| Acelerar ou desacelerar sem abrir | `Alt+Shift+.` / `Alt+Shift+,` |
| Voltar à velocidade normal, ou à sua | `Alt+Shift+0` |
| Definir um número exato | Clique no número e digite |
| Repetir um trecho | **Loop** no começo, **…to here** no fim |
| Dar teclas ao volume, ao mudo, aos saltos e à repetição | `chrome://extensions/shortcuts` |

## Compilar a partir do código

Não há nada para compilar: carregue a pasta `extension` com **Carregar sem compactação**. Os testes precisam do Node.js; os de `test/chrome`, também do Chrome. O site é escrito em `site/`, e `node site/build.mjs` o grava em `docs/`.

```sh
git clone https://github.com/eyverode/winkel.git
cd winkel
node --test test/*.test.mjs
```

| Permissão | Para quê |
| --- | --- |
| `activeTab`, `scripting` | Entrar na página em que você está, só ao pressionar o ícone ou um atalho |
| `tabCapture`, `offscreen` | Pegar o som dessa aba para mudá-lo, e só enquanto houver algo mudado |
| `tabs` | Listar as abas que tocam, silenciá-las e ir até elas |
| `storage`, `alarms` | Guardar os ajustes de cada aba e o temporizador, no seu computador |
| `http://*/*`, `https://*/*` (opcional) | Pedido para um site por vez: para lembrá-lo ou para alcançar um player dentro dele |

## Notas

- **O aviso do Chrome é amplo:** a lista de permissões diz que o Winkel pode ler e alterar todos os seus dados em todos os sites. Isso vem com o `tabCapture`. O Winkel só o usa para o som da aba que você muda.
- **Rede:** nenhuma. Sem servidor e sem análise de uso.
- **Depois de carregar uma página**, o volume não volta sozinho: o Chrome exige um clique antes.
- **As páginas do Chrome** e a loja dele são fechadas a todas as extensões.
- **Música muito alta** soa espremida em 600%: o limitador fica sem espaço.
- **Sem atualizações automáticas:** o Winkel não está na Chrome Web Store. Fala inglês e espanhol.

## Contribuir

Avisos de falhas, ideias e correções são bem-vindos: leia o [CONTRIBUTING.md](CONTRIBUTING.md). Vulnerabilidades vão em particular, como explica o [SECURITY.md](SECURITY.md).

## Licença

[MIT](LICENSE) © eyverode

## Agradecimentos

- O nome homenageia [Dietrich Nikolaus Winkel](https://en.wikipedia.org/wiki/Dietrich_Nikolaus_Winkel), que em 1814 construiu o pêndulo que virou o metrônomo. Em alemão significa “ângulo”.
- Inspirada em [Per-Tab Audio Control](https://chromewebstore.google.com/detail/per-tab-audio-control/fhbglapkjnbiokdjlfbddcchakgpfijg) e [Global Speed](https://github.com/polywock/globalSpeed). O código foi escrito do zero e não inclui nada do deles.
- Fonte: [Zalando Sans](https://github.com/zalando/sans), [OFL](extension/ui/zalando-OFL.txt).
- A barra de vidro do site: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), de tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Música do filme e do site: “Funkorama”, de [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), encurtada, desacelerada e filtrada. No filme, por um segundo, “Voxel Revolution”, do mesmo autor e com a mesma licença. Narração feita com ElevenLabs.

## Histórico de estrelas

<a href="https://www.star-history.com/?repos=eyverode%2Fwinkel&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
 </picture>
</a>
