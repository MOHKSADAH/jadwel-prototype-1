import { toast } from 'sonner';
import { CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export const enhancedToast = {
    success: (message: string, options?: any) => {
        toast.success(message, {
            icon: <CheckCircle className="h-4 w-4" />,
            className: 'animate-in slide-in-from-top-2 duration-300',
            style: {
                background: 'linear-gradient(135deg, rgb(34, 197, 94) 0%, rgb(21, 128, 61) 100%)',
                color: 'white',
                border: 'none',
            },
            ...options,
        });
    },

    error: (message: string, options?: any) => {
        toast.error(message, {
            icon: <AlertCircle className="h-4 w-4" />,
            className: 'animate-in slide-in-from-top-2 duration-300',
            style: {
                background: 'linear-gradient(135deg, rgb(239, 68, 68) 0%, rgb(185, 28, 28) 100%)',
                color: 'white',
                border: 'none',
            },
            ...options,
        });
    },

    info: (message: string, options?: any) => {
        toast.info(message, {
            icon: <Info className="h-4 w-4" />,
            className: 'animate-in slide-in-from-top-2 duration-300',
            style: {
                background: 'linear-gradient(135deg, rgb(59, 130, 246) 0%, rgb(37, 99, 235) 100%)',
                color: 'white',
                border: 'none',
            },
            ...options,
        });
    },

    warning: (message: string, options?: any) => {
        toast.warning(message, {
            icon: <AlertTriangle className="h-4 w-4" />,
            className: 'animate-in slide-in-from-top-2 duration-300',
            style: {
                background: 'linear-gradient(135deg, rgb(245, 158, 11) 0%, rgb(217, 119, 6) 100%)',
                color: 'white',
                border: 'none',
            },
            ...options,
        });
    },

    loading: (message: string, options?: any) => {
        return toast.loading(message, {
            className: 'animate-pulse',
            style: {
                background: 'linear-gradient(135deg, rgb(107, 114, 128) 0%, rgb(75, 85, 99) 100%)',
                color: 'white',
                border: 'none',
            },
            ...options,
        });
    },
};
