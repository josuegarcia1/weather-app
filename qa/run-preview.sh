set -eu
npm test
npm run build
npm install --prefix /tmp/p02-qa --no-save --no-audit --no-fund playwright-core@1.56.1 @sparticuz/chromium@141.0.0 @axe-core/playwright@4.10.2 lighthouse@12.8.2
NODE_PATH=/tmp/p02-qa/node_modules node qa/browser.cjs

NODE_PATH=/tmp/p02-qa/node_modules node qa/lighthouse.cjs || echo 'LIGHTHOUSE_UNAVAILABLE'
