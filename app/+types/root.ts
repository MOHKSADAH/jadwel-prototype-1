import type { LinksFunction, LoaderFunctionArgs, MetaFunction } from 'react-router';

export interface Route {
    LinksFunction: LinksFunction;
    LoaderFunction: (args: LoaderFunctionArgs) => any;
    MetaFunction: MetaFunction;
    ErrorBoundaryProps: {
        error: Error;
    };
}
