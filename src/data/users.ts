/** Demo accounts published on saucedemo.com */
export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
  performanceGlitch: 'performance_glitch_user',
} as const;

export const password = process.env.UI_PASSWORD ?? 'secret_sauce';
