export interface RouteConfig {
  title: string;
  backHref?: string;
  profileHref?: string;
}

export const ROUTE_CONFIG: Record<string, RouteConfig> = {
  '/admin': { title: 'Home', profileHref: '/admin/profile' },
  '/admin/create-session': { title: 'Schedule Session', profileHref: '/admin/profile' },
  '/admin/payments': { title: 'Fee Management', profileHref: '/admin/profile' },
  '/admin/profile': { title: 'Admin Profile', backHref: '/admin', profileHref: '/admin/profile' },
  '/admin/sessions/upcoming': { title: 'Upcoming Sessions', backHref: '/admin', profileHref: '/admin/profile' },
  '/admin/sessions/past': { title: 'Past Sessions', backHref: '/admin', profileHref: '/admin/profile' },

  '/coach': { title: 'Home', profileHref: '/coach/profile' },
  '/coach/player-list': { title: 'Players', profileHref: '/coach/profile' },
  '/coach/attendance-report': { title: 'Attendance Report', profileHref: '/coach/profile' },
  '/coach/new-session': { title: 'Session Setup', backHref: '/coach', profileHref: '/coach/profile' },
  '/coach/profile': { title: 'Coach Profile', profileHref: '/coach/profile' },

  '/player': { title: 'Home', profileHref: '/player/profile' },
  '/player/payments': { title: 'Fee Management', profileHref: '/player/profile' },
  '/player/profile': { title: 'Profile', profileHref: '/player/profile' },
};

export function getRouteConfig(pathname: string): RouteConfig | null {
  if (ROUTE_CONFIG[pathname]) {
    return ROUTE_CONFIG[pathname];
  }

  if (pathname.startsWith('/admin/players/')) {
    return {
      title: 'Player Details',
      backHref: '/admin?tab=users',
      profileHref: '/admin/profile',
    };
  }

  if (pathname.startsWith('/admin/pending-users/')) {
    return {
      title: 'Pending User',
      backHref: '/admin?tab=users',
      profileHref: '/admin/profile',
    };
  }

  if (pathname.startsWith('/admin')) {
    return { title: 'Home', profileHref: '/admin/profile' };
  }

  if (pathname.startsWith('/coach')) {
    return { title: 'Home', profileHref: '/coach/profile' };
  }

  if (pathname.startsWith('/player')) {
    return { title: 'Home', profileHref: '/player/profile' };
  }

  return null;
}
