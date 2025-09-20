import { useState, forwardRef } from 'react';
import { Button } from './ui/button';
import { Loader2 } from 'lucide-react';

interface LoadingButtonProps extends React.ComponentProps<typeof Button> {
    loading?: boolean;
    loadingText?: string;
    onAsyncClick?: () => Promise<void>;
}

export const LoadingButton = forwardRef<HTMLButtonElement, LoadingButtonProps>(
    (
        {
            children,
            loading: externalLoading = false,
            loadingText = 'Loading...',
            onAsyncClick,
            onClick,
            className = '',
            disabled,
            ...props
        },
        ref
    ) => {
        const [internalLoading, setInternalLoading] = useState(false);

        const isLoading = externalLoading || internalLoading;

        const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
            if (onAsyncClick) {
                setInternalLoading(true);
                try {
                    await onAsyncClick();
                } catch (error) {
                    console.error('Button action failed:', error);
                } finally {
                    setInternalLoading(false);
                }
            } else if (onClick) {
                onClick(e);
            }
        };

        return (
            <Button
                {...props}
                ref={ref}
                disabled={disabled || isLoading}
                onClick={handleClick}
                className={`btn-enhance transition-all duration-300 ${className}`}
            >
                {isLoading ? (
                    <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        {loadingText}
                    </>
                ) : (
                    children
                )}
            </Button>
        );
    }
);

LoadingButton.displayName = 'LoadingButton';
