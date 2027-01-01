<div align="center">
  <img src=".github/logo.svg" alt="Winkel" width="96">
  <h1>Winkel</h1>
  <p><strong>Раскройте угол.</strong></p>
  <p>Расширение для Chrome с двумя углами: один задаёт скорость текущей вкладки, другой — её громкость, до 600 %. Без учётной записи и без аналитики.</p>

  <p>
    <a href="https://github.com/eyverode/winkel/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/winkel?style=flat-square&color=7a5fe6" alt="Последняя версия"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/winkel?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/winkel/">Сайт</a> ·
    <a href="https://github.com/eyverode/winkel/releases/latest/download/winkel.zip">Скачать</a> ·
    <a href="#демо">Смотреть ролик</a> ·
    <a href="#возможности">Возможности</a> ·
    <a href="#установка">Установка</a> ·
    <a href="https://github.com/eyverode/winkel/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · Русский</sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Winkel: Раскройте угол. Два угла буквы W раскрываются: один для скорости, другой для громкости" width="100%">
</p>

## Почему Winkel

Видео медленное и тихое, а трогать остальное не хочется. Winkel помещает и то и другое в два угла буквы W: потяните левый, чтобы изменить скорость, правый — громкость. Пока вы его не вызвали, он не работает на ваших страницах.

|  | Winkel | Per-Tab Audio Control | Global Speed |
| --- | --- | --- | --- |
| Работает на ваших страницах | **Только когда вы его вызвали** | На всех | На всех |
| Громкость выше 100 % | **До 600 %** | До 500 % | Да |
| Запоминает настройки для сайта | Только скорость | **Да** | **Да** |
| Назначаемые сочетания клавиш | 10 | 3 | **19** |
| Свой аудиовыход для вкладки | Нет | **Да** | Нет |
| Визуализатор | Нет | **Да** | Нет |
| Смена высоты тона и видеофильтры | Нет | Нет | **Да** |
| Установка и обновление из магазина | Нет | **Да** | **Да** |

<sub>Проверено 31 декабря 2026 года по коду версий 5.7.12 и 3.4.128 для Chrome. Если вам нужно то, чего нет в Winkel, эти два расширения это умеют.</sub>

## Содержание

- [Почему Winkel](#почему-winkel)
- [Возможности](#возможности)
- [Демо](#демо)
- [Скриншоты](#скриншоты)
- [Установка](#установка)
- [Использование](#использование)
- [Сборка из исходного кода](#сборка-из-исходного-кода)
- [Примечания](#примечания)
- [Участие](#участие)
- [Лицензия](#лицензия)
- [Благодарности](#благодарности)
- [История звёзд](#история-звёзд)

## Возможности

**Воспроизведение**
- Скорость от 0,07× до 16×, с сохранением высоты голоса или без него
- Громкость до 600 % с лимитером, который не даёт пикам искажаться
- Тяните, крутите колесо, нажимайте стрелки или введите точное число. Двойной щелчок возвращает обычное значение
- Пауза, переход на 10 секунд, повтор фрагмента и время, которое действительно осталось на этой скорости
- Запоминает скорость сайта, только если вы пустили туда Winkel

**Тембр**
- Низкие, высокие и баланс
- **Voice** выводит речь вперёд, **Night** поднимает шёпот и сдерживает взрывы, **Mono** отдаёт всё в оба уха

**Вкладки**
- Видно, какие вкладки звучат или изменены; их можно заглушить
- **Solo** заглушает все остальные, а потом возвращает им звук
- Пауза вкладки через 15, 30 или 60 минут

## Демо

https://github.com/user-attachments/assets/fc35b07c-ac46-49c9-b30a-1b235dd46282

<sub>24 с, на английском. Видео начинается без звука: включите его. С субтитрами на девяти языках — на [сайте](https://eyver.top/winkel/).</sub>

## Скриншоты

<table>
  <tr>
    <td colspan="2"><img src=".github/play-en.webp" alt="Левый угол — скорость, правый — громкость" width="100%"><br>Левый угол — скорость, правый — громкость</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/tone-en.webp" alt="Низкие, высокие, баланс, Voice, Night и Mono" width="100%"><br>Низкие, высокие, баланс, Voice, Night и Mono</td>
    <td width="50%" valign="top"><img src=".github/tabs-en.webp" alt="Звучащие вкладки, Solo и таймер сна" width="100%"><br>Звучащие вкладки, Solo и таймер сна</td>
  </tr>
</table>

## Установка

1. Скачайте [**winkel.zip**](https://github.com/eyverode/winkel/releases/latest/download/winkel.zip), это всегда последняя версия, и распакуйте в папку, которую не будете удалять.
2. Откройте `chrome://extensions` (`edge://extensions` в Edge) и включите **режим разработчика**.
3. Нажмите **Загрузить распакованное расширение** и выберите распакованную папку.
4. Нажмите `Alt+W` или щёлкните значок.

Нужна версия 127 или новее. Чтобы обновить, замените файлы файлами из нового ZIP и нажмите «Обновить» в `chrome://extensions`. Чтобы проверить загрузку, сравните её с `SHA256SUMS.txt` из того же выпуска.

## Использование

| Чтобы… | Сделайте так |
| --- | --- |
| Открыть Winkel | `Alt+W` |
| Ускорить или замедлить, не открывая | `Alt+Shift+.` / `Alt+Shift+,` |
| Вернуть обычную скорость или свою | `Alt+Shift+0` |
| Задать точное число | Щёлкните число и введите |
| Повторять фрагмент | **Loop** в начале, **…to here** в конце |
| Назначить клавиши громкости, тишине, переходам и повтору | `chrome://extensions/shortcuts` |

## Сборка из исходного кода

Собирать нечего: загрузите папку `extension` кнопкой **Загрузить распакованное расширение**. Для тестов нужен Node.js, а для тестов в `test/chrome` ещё и Chrome. Сайт лежит в `site/`, и `node site/build.mjs` записывает его в `docs/`.

```sh
git clone https://github.com/eyverode/winkel.git
cd winkel
node --test test/*.test.mjs
```

| Разрешение | Зачем |
| --- | --- |
| `activeTab`, `scripting` | Войти на текущую страницу, только когда вы нажали значок или сочетание клавиш |
| `tabCapture`, `offscreen` | Взять звук этой вкладки, чтобы изменить его, и только пока что-то изменено |
| `tabs` | Показать звучащие вкладки, заглушить их и перейти к ним |
| `storage`, `alarms` | Хранить настройки вкладок и таймер сна на вашем компьютере |
| `http://*/*`, `https://*/*` (по желанию) | Запрашивается для одного сайта: чтобы запомнить его или добраться до плеера внутри него |

## Примечания

- **Предупреждение Chrome очень широкое:** в списке разрешений сказано, что Winkel может читать и изменять все ваши данные на всех сайтах. Это идёт вместе с `tabCapture`. Winkel использует его только для звука вкладки, которую вы меняете.
- **Сеть:** не используется. Нет ни сервера, ни аналитики.
- **После загрузки страницы** громкость сама не возвращается: Chrome сначала требует щелчка.
- **Собственные страницы Chrome** и его магазин закрыты для всех расширений.
- **Очень громкая музыка** на 600 % звучит сжато: лимитеру не хватает запаса.
- **Автоматических обновлений нет:** Winkel нет в Chrome Web Store. Интерфейс на английском и испанском.

## Участие

Сообщения об ошибках, идеи и исправления приветствуются: прочтите [CONTRIBUTING.md](CONTRIBUTING.md). Об уязвимостях сообщайте конфиденциально, как описано в [SECURITY.md](SECURITY.md).

## Лицензия

[MIT](LICENSE) © eyverode

## Благодарности

- Имя — в честь [Дитриха Николауса Винкеля](https://en.wikipedia.org/wiki/Dietrich_Nikolaus_Winkel), который в 1814 году построил маятник, ставший метрономом. По-немецки это «угол».
- Вдохновлено [Per-Tab Audio Control](https://chromewebstore.google.com/detail/per-tab-audio-control/fhbglapkjnbiokdjlfbddcchakgpfijg) и [Global Speed](https://github.com/polywock/globalSpeed). Код написан с нуля и не содержит их кода.
- Шрифт: [Zalando Sans](https://github.com/zalando/sans), [OFL](extension/ui/zalando-OFL.txt).
- Стеклянная панель сайта: [liquid-glass](https://github.com/tombanaszek1-sketch/liquid-glass-skill), автор tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Музыка ролика и сайта: «Funkorama», [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), сокращена, замедлена и обработана фильтром. В ролике на одну секунду звучит «Voxel Revolution» того же автора и с той же лицензией. Закадровый голос создан в ElevenLabs.

## История звёзд

<a href="https://www.star-history.com/?repos=eyverode%2Fwinkel&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/winkel&type=date&legend=bottom-right" />
 </picture>
</a>
