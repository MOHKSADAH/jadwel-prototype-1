import { type RouteConfig, index, route, layout } from '@react-router/dev/routes';

export default [
    layout('routes/_layout.tsx', [
        index('routes/HomePage.tsx'),
        route('destinations', 'routes/DestinationsPage.tsx'),
        route('destinations/:id', 'routes/DestinationDetailPage.tsx'),
        route('trip-planner', 'routes/TripPlannerPage.tsx'),
        route('trip/:id', 'routes/TripDetailsPage.tsx'),
        route('profile', 'routes/ProfilePage.tsx'),
        route('tour-guide', 'routes/TourGuidePage.tsx'),
    ]),
    route('admin/*', 'routes/AdminPage.tsx'),
] satisfies RouteConfig;
