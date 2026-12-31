# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| [Latest release](https://github.com/eyverode/winkel/releases/latest) | Yes |
| Anything older | No |

Winkel is installed by hand, so it does not update itself: get the [latest release](https://github.com/eyverode/winkel/releases/latest) before you report.

## Reporting a Vulnerability

Please don't report security vulnerabilities through public GitHub issues or pull requests.

Instead, report them through GitHub's [private vulnerability reporting](https://github.com/eyverode/winkel/security/advisories/new). You can find out more about the process [here](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability).

Say which version you used, the steps to repeat it and what someone could get from it. Leave out the addresses and titles of your own tabs.

You should get a reply within 7 days. If the vulnerability is accepted, a fix will be released and a security advisory published, crediting you unless you ask not to be. If it's declined, you'll be told why.

Please don't disclose the vulnerability publicly until a fix has been released.

## What counts

- A web page that runs code in Winkel's panel or background process.
- A web page that opens Winkel's panel by itself, puts it in a frame of its own to steal clicks, or reads what it shows.
- A web page or another extension that changes the speed or volume of another tab, mutes it or pauses it.
- Winkel entering a page nobody called it on, or a site nobody allowed.
- The sound of a tab being recorded, kept or sent anywhere, or still taken after everything is back to normal.
- The titles or addresses of your tabs reaching anyone else.

## What doesn't

- What Chrome's list of permissions says. `tabCapture` brings the line about all your data on all websites; the README explains [each permission](README.md#building-from-source).
- A page that notices its player is going faster. The speed is set on the page's own player, and a site can look at it.
- A site that refuses to play above some speed, or a protected video that stays silent. That is a [normal bug](https://github.com/eyverode/winkel/issues/new).
- Hearing damage or a blown speaker at 600%. The limiter holds the peaks; the knob on your speakers is yours.
- A computer that is already under someone else's control.
