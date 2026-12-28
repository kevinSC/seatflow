# SeatFlow

Select seats for a fictional concert and hold them for one minute. Prices are
in Colombian pesos (COP). The selection lives in one browser tab and resets on
refresh. No payments, shared availability or real reservations are involved.

## Run locally

Use Node.js 22.13+ (22.x) and npm 10 on Linux x64 with glibc. The lockfile
includes the Rolldown binding for this platform. Add `--offline` to `npm ci`
only if the dependencies are already cached.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
npm run preview
```

Open http://127.0.0.1:5175/ and stop the preview with Ctrl+C.

## Check a reservation

1. Select A1 and C1 by clicking or pressing Tab and Enter or Space. The total
   should be **COP 32.000**. A2 is unavailable.
2. Deselect C1. The total drops to **COP 18.000**.
3. Start the one-minute hold. The map locks and the countdown begins.
   On mobile the summary appears below the map.
4. Release the seats or wait for expiration. The total returns to zero
   and A1 becomes available again.

The tests cover pricing, selection, locking, release and expiration. The
countdown uses an absolute deadline even if the browser suspends the tab.

## Deploy from GitHub

### AWS Amplify Gen 3

Connect `seatflow` using the [GitHub deployment guide](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-app.html#_deploy_from_github).
Select `main` for production and `./` as the root. After you connect the repository,
pushes to `main` trigger a deployment. The root [amplify.jsonc](amplify.jsonc)
runs the following commands on Node.js 24 and publishes only `dist/`:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test && npm run build
```

### Original Amplify Hosting

Connect `seatflow` to [Amplify Hosting](https://docs.aws.amazon.com/amplify/hosting/userguide/setting-up-GitHub-access.html).
Grant the GitHub App access only to the selected repository, choose `main`,
use the repository root and an Amazon Linux 2023 image with Node.js 22.13+ (22.x).
Keep automatic builds enabled and choose **Save and deploy** for the first build.

After setup, each push to `main` runs `amplify.yml`: a clean install, the test suite
and a production build. Only `dist/` is published. Check the build status and commit in Amplify.
