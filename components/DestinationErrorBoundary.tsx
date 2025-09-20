import React, { Component } from 'react';
import type { ErrorInfo } from 'react';

type ReactNode = React.ReactNode;
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
    onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
    hasError: boolean;
    error?: Error;
}

export class DestinationErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false };
    }

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Destination page error:', error, errorInfo);
        this.props.onError?.(error, errorInfo);
    }

    private handleRetry = () => {
        this.setState({ hasError: false, error: undefined });
    };

    private handleGoHome = () => {
        window.location.href = '/';
    };

    public render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <div className="min-h-screen bg-background flex items-center justify-center p-4">
                    <Card className="max-w-md w-full">
                        <CardContent className="p-6 text-center">
                            <div className="animate-float mb-4">
                                <AlertTriangle className="h-16 w-16 text-red-500 mx-auto" />
                            </div>

                            <h2 className="text-xl font-semibold text-foreground mb-2">
                                Oops! Something went wrong
                            </h2>

                            <p className="text-muted-foreground mb-6">
                                We encountered an error while loading the destinations. This might
                                be a temporary issue.
                            </p>

                            {this.state.error && (
                                <details className="text-left mb-6 p-3 bg-muted rounded text-sm">
                                    <summary className="cursor-pointer font-medium">
                                        Technical Details
                                    </summary>
                                    <pre className="mt-2 text-xs overflow-auto">
                                        {this.state.error.message}
                                    </pre>
                                </details>
                            )}

                            <div className="flex flex-col sm:flex-row gap-3">
                                <Button
                                    onClick={this.handleRetry}
                                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                                >
                                    <RefreshCw className="h-4 w-4 mr-2" />
                                    Try Again
                                </Button>

                                <Button
                                    variant="outline"
                                    onClick={this.handleGoHome}
                                    className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                                >
                                    <Home className="h-4 w-4 mr-2" />
                                    Go Home
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            );
        }

        return this.props.children;
    }
}
