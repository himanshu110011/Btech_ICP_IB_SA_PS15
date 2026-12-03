export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  STORY: '/story',
  SERVICES: '/services',
  WORK: '/work',
  PROJECT: '/work/:slug',
  CONTACT: '/contact',
};

export function projectPath(slug) {
  return `${ROUTES.WORK}/${encodeURIComponent(slug)}`;
}
