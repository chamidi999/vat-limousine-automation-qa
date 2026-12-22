
import { test as base, expect } from '@playwright/test';
import { enableNetworkSafety } from '../utils/network-safety';

export const test = base.extend({

  context: async ({ context }, use) => {

    await enableNetworkSafety(context);

    await use(context);

  },

});

export { expect };
