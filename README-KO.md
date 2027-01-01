<div align="center">
  <img src=".github/logo.svg" alt="Winkel" width="96">
  <h1>Winkel</h1>
  <p><strong>각을 벌리세요.</strong></p>
  <p>두 개의 각이 있는 Chrome 확장 프로그램입니다. 하나는 지금 보는 탭의 속도를, 다른 하나는 음량을 최대 600%까지 조절합니다. 계정도 분석도 없습니다.</p>

  <p>
    <a href="https://github.com/eyverode/winkel/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/winkel?style=flat-square&color=7a5fe6" alt="최신 릴리스"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/winkel?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/winkel/">웹사이트</a> ·
    <a href="https://github.com/eyverode/winkel/releases/latest/download/winkel.zip">다운로드</a> ·
    <a href="#데모">영상 보기</a> ·
    <a href="#기능">기능</a> ·
    <a href="#설치">설치</a> ·
    <a href="https://github.com/eyverode/winkel/issues">이슈</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · 한국어 · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Winkel: 각을 벌리세요. W의 두 각이 하나는 속도, 하나는 음량을 위해 벌어진다" width="100%">
</p>

## 왜 Winkel인가

영상은 느리고 소리는 작은데, 다른 것은 건드리고 싶지 않습니다. Winkel은 이 두 가지를 W의 두 각에 담았습니다. 왼쪽을 당기면 속도, 오른쪽을 당기면 음량입니다. 부르기 전에는 페이지에서 실행되지 않습니다.

|  | Winkel | Per-Tab Audio Control | Global Speed |
| --- | --- | --- | --- |
| 페이지에서 실행 | **부를 때만** | 모든 페이지 | 모든 페이지 |
| 100% 넘는 음량 | **최대 600%** | 최대 500% | 있음 |
| 사이트별 설정 기억 | 속도만 | **있음** | **있음** |
| 지정할 수 있는 단축키 | 10 | 3 | **19** |
| 탭별 오디오 출력 | 없음 | **있음** | 없음 |
| 비주얼라이저 | 없음 | **있음** | 없음 |
| 음높이 변경과 영상 필터 | 없음 | 없음 | **있음** |
| 스토어에서 설치와 업데이트 | 없음 | **있음** | **있음** |

<sub>2026년 12월 31일 Chrome용 5.7.12와 3.4.128의 코드에서 확인했습니다. Winkel에 없는 기능이 필요하다면 그 두 가지에 있습니다.</sub>

## 목차

- [왜 Winkel인가](#왜-winkel인가)
- [기능](#기능)
- [데모](#데모)
- [스크린샷](#스크린샷)
- [설치](#설치)
- [사용법](#사용법)
- [소스에서 사용](#소스에서-사용)
- [참고](#참고)
- [기여](#기여)
- [라이선스](#라이선스)
- [감사의 말](#감사의-말)
- [스타 기록](#스타-기록)

## 기능

**재생**
- 0.07×부터 16×까지 속도 조절. 목소리 높이는 유지할 수도, 바꿀 수도 있습니다
- 최대 600% 음량. 리미터가 피크가 깨지지 않게 막습니다
- 당기기, 휠, 화살표 키 또는 숫자 입력. 더블 클릭하면 원래대로 돌아갑니다
- 일시정지, 10초 이동, 구간 반복, 지금 속도로 실제 남은 시간 표시
- 사이트의 속도 기억. Winkel을 허용한 사이트에서만

**음색**
- 저음, 고음, 좌우 균형
- **Voice**는 말소리를 앞으로, **Night**는 속삭임을 키우고 폭발음을 누르며, **Mono**는 양쪽 귀에 모든 소리를 보냅니다

**탭**
- 소리 나는 탭이나 바꾼 탭을 보고 음소거
- **Solo**는 다른 탭을 모두 조용히 하고, 다시 누르면 되돌립니다
- 15분, 30분, 60분 뒤 탭 일시정지

## 데모

https://github.com/user-attachments/assets/fc35b07c-ac46-49c9-b30a-1b235dd46282

<sub>24초, 영어 음성. 처음에는 음소거 상태이니 소리를 켜세요. 9개 언어 자막은 [웹사이트](https://eyver.top/winkel/)에서 볼 수 있습니다.</sub>

## 스크린샷

<table>
  <tr>
    <td colspan="2"><img src=".github/play-en.webp" alt="왼쪽 각은 속도, 오른쪽 각은 음량" width="100%"><br>왼쪽 각은 속도, 오른쪽 각은 음량</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/tone-en.webp" alt="저음, 고음, 균형, Voice, Night, Mono" width="100%"><br>저음, 고음, 균형, Voice, Night, Mono</td>
    <td width="50%" valign="top"><img src=".github/tabs-en.webp" alt="소리 나는 탭, Solo, 취침 타이머" width="100%"><br>소리 나는 탭, Solo, 취침 타이머</td>
  </tr>
</table>

## 설치

1. 항상 최신 버전인 [**winkel.zip**](https://github.com/eyverode/winkel/releases/latest/download/winkel.zip)을 내려받아 계속 보관할 폴더에 압축을 풉니다.
2. `chrome://extensions`(Edge는 `edge://extensions`)를 열고 **개발자 모드**를 켭니다.
3. **압축해제된 확장 프로그램을 로드합니다**를 누르고 압축을 푼 폴더를 고릅니다.
4. `Alt+W`를 누르거나 아이콘을 클릭합니다.

버전 127 이상이 필요합니다. 업데이트하려면 새 ZIP의 파일로 바꾸고 `chrome://extensions`에서 새로고침을 누르세요. 다운로드를 확인하려면 같은 릴리스의 `SHA256SUMS.txt`와 비교하세요.

## 사용법

| 하고 싶은 것 | 방법 |
| --- | --- |
| Winkel 열기 | `Alt+W` |
| 열지 않고 더 빠르게, 더 느리게 | `Alt+Shift+.` / `Alt+Shift+,` |
| 보통 속도로, 또는 내 속도로 돌아가기 | `Alt+Shift+0` |
| 정확한 값 지정 | 숫자를 클릭하고 입력 |
| 구간 반복 | 시작에서 **Loop**, 끝에서 **…to here** |
| 음량, 음소거, 이동, 반복에 키 지정 | `chrome://extensions/shortcuts` |

## 소스에서 사용

빌드할 것이 없습니다. **압축해제된 확장 프로그램을 로드합니다**로 `extension` 폴더를 불러오세요. 테스트에는 Node.js가, `test/chrome`의 테스트에는 Chrome도 필요합니다. 웹사이트는 `site/`에 있고 `node site/build.mjs`가 `docs/`에 씁니다.

```sh
git clone https://github.com/eyverode/winkel.git
cd winkel
node --test test/*.test.mjs
```

| 권한 | 용도 |
| --- | --- |
| `activeTab`, `scripting` | 아이콘이나 단축키를 누를 때만 지금 보는 페이지에 들어가기 |
| `tabCapture`, `offscreen` | 그 탭의 소리를 받아 바꾸기. 바꾼 것이 있는 동안만 |
| `tabs` | 소리 나는 탭 목록, 음소거, 이동 |
| `storage`, `alarms` | 탭별 설정과 취침 타이머를 내 컴퓨터에 저장 |
| `http://*/*`, `https://*/*` (선택) | 한 번에 한 사이트만 요청: 기억하거나 그 안의 플레이어에 닿기 위해 |

## 참고

- **Chrome의 경고는 범위가 넓습니다:** 권한 목록에는 모든 웹사이트의 모든 데이터를 읽고 변경할 수 있다고 나옵니다. `tabCapture`에 딸려 오는 문구입니다. Winkel은 바꾸는 탭의 소리에만 씁니다.
- **네트워크:** 없음. 서버도 분석도 없습니다.
- **페이지를 불러온 뒤** 음량은 저절로 돌아오지 않습니다. Chrome이 먼저 클릭을 요구합니다.
- **Chrome 자체 페이지**와 스토어에는 어떤 확장 프로그램도 들어갈 수 없습니다.
- **아주 큰 음악**은 600%에서 눌린 소리가 납니다. 리미터에 여유가 없기 때문입니다.
- **자동 업데이트 없음:** Winkel은 Chrome 웹 스토어에 없습니다. 화면은 영어와 스페인어입니다.

## 기여

버그 제보, 아이디어, 수정을 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 읽어 주세요. 취약점은 [SECURITY.md](SECURITY.md)의 설명대로 비공개로 알려 주세요.

## 라이선스

[MIT](LICENSE) © eyverode

## 감사의 말

- 이름은 [Dietrich Nikolaus Winkel](https://en.wikipedia.org/wiki/Dietrich_Nikolaus_Winkel)을 기립니다. 1814년에 훗날 메트로놈이 된 진자를 만든 사람입니다. 독일어로 “각”을 뜻합니다.
- [Per-Tab Audio Control](https://chromewebstore.google.com/detail/per-tab-audio-control/fhbglapkjnbiokdjlfbddcchakgpfijg)와 [Global Speed](https://github.com/polywock/globalSpeed)에서 영감을 받았습니다. 코드는 처음부터 새로 썼으며 그들의 코드는 들어 있지 않습니다.
- 글꼴: [Zalando Sans](https://github.com/zalando/sans), [OFL](extension/ui/zalando-OFL.txt).
- 웹사이트의 유리 막대: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), tombanaszek1-sketch 제작, [MIT](docs/liquid-glass-LICENSE.txt).
- 영상과 웹사이트 음악: [Kevin MacLeod](https://incompetech.com/music/royalty-free/)의 “Funkorama”, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 줄이고, 늦추고, 필터를 걸었습니다. 영상에서는 1초 동안 같은 작곡가, 같은 라이선스의 “Voxel Revolution”도 나옵니다. 내레이션은 ElevenLabs로 만들었습니다.

## 스타 기록

<a href="https://www.star-history.com/?repos=eyverode%2Fwinkel&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
 </picture>
</a>
