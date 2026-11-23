// Worker entry (wrangler.toml `main`): the app in src/index.js, with the shared show/hide
// password eye (src/pw-eye.js) added to every HTML page it serves. index.js is untouched.
import worker from './index.js';
import { withPwEye } from './pw-eye.js';

export default {
  ...worker,
  fetch(request, env, ctx) {
    return withPwEye(worker.fetch(request, env, ctx));
  },
};
