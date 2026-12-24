# Deploy til Simply (julesange.kaspert.dk)

## Første gang

1. Opret `julesange.kaspert.dk` hos Simply som eget website med egen mappe (`/julesange`), ikke som alias til kaspert.dk.
2. Bestil SSL (Let's Encrypt), ellers kan appen ikke installeres eller virke uden net.
3. Opret environment `Production` i GitHub-repoet med de fire secrets herunder.
4. Actions → Deploy to Simply → Run workflow.

| Secret | Værdi |
|---|---|
| `SIMPLY_WEBDEPLOY_URL` | `kaspert.dk` |
| `SIMPLY_WEBDEPLOY_SITE` | `julesange.kaspert.dk` (guard'en afviser alt andet) |
| `SIMPLY_WEBDEPLOY_USERNAME` | fra Simply, som i de andre repoer |
| `SIMPLY_WEBDEPLOY_PASSWORD` | fra Simply, som i de andre repoer |

Derefter deployer hvert push til `main`, når CI er grøn.

## Uden GitHub

Appen er kun filer: kør `npm --prefix web run build`, og læg indholdet af `web/dist` i sitets mappe med
Simplys File Manager.
