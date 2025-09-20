import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { MessageCircle, X, Phone, Mail, Clock, ChevronRight, HelpCircle } from 'lucide-react';

export function SupportButton() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleSupport = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            {/* Support Popup */}
            {isOpen && (
                <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-80 max-w-[calc(100vw-2rem)]">
                    <Card className="bg-card/95 backdrop-blur-sm border-border shadow-2xl animate-in slide-in-from-bottom-2 duration-300">
                        <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                                <CardTitle className="flex items-center space-x-2">
                                    <HelpCircle className="h-5 w-5 text-primary" />
                                    <span>Need Help?</span>
                                </CardTitle>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={toggleSupport}
                                    className="h-8 w-8 p-0 hover:bg-muted"
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-muted-foreground">
                                Our team is here to help you plan the perfect Saudi Arabian
                                adventure!
                            </p>

                            <div className="space-y-3">
                                <Button
                                    variant="outline"
                                    className="w-full justify-between h-auto py-3 px-4"
                                    onClick={() => window.open('tel:+966112345678')}
                                >
                                    <div className="flex items-center space-x-3">
                                        <Phone className="h-4 w-4 text-primary" />
                                        <div className="text-left">
                                            <div className="text-sm font-medium">Call Support</div>
                                            <div className="text-xs text-muted-foreground">
                                                +966 11 234 5678
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronRight className="h-4 w-4" />
                                </Button>

                                <Button
                                    variant="outline"
                                    className="w-full justify-between h-auto py-3 px-4"
                                    onClick={() => window.open('mailto:support@jadwala.sa')}
                                >
                                    <div className="flex items-center space-x-3">
                                        <Mail className="h-4 w-4 text-primary" />
                                        <div className="text-left">
                                            <div className="text-sm font-medium">Email Support</div>
                                            <div className="text-xs text-muted-foreground">
                                                support@jadwala.sa
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronRight className="h-4 w-4" />
                                </Button>

                                <Button
                                    variant="outline"
                                    className="w-full justify-between h-auto py-3 px-4"
                                    onClick={() => {
                                        // Could integrate with a live chat system
                                        alert('Live chat feature coming soon!');
                                    }}
                                >
                                    <div className="flex items-center space-x-3">
                                        <MessageCircle className="h-4 w-4 text-primary" />
                                        <div className="text-left">
                                            <div className="text-sm font-medium">Live Chat</div>
                                            <div className="text-xs text-muted-foreground">
                                                Chat with our team
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </div>

                            <div className="flex items-center space-x-2 pt-2 border-t border-border">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <div className="text-xs text-muted-foreground">
                                    Available: Sunday - Thursday, 9AM - 6PM (KSA)
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Floating Support Button */}
            <Button
                onClick={toggleSupport}
                className={`fixed bottom-4 right-4 sm:right-6 z-50 h-14 w-14 rounded-full shadow-2xl transition-all duration-300 bg-primary hover:bg-primary/90 ${
                    isOpen ? 'rotate-180' : 'hover:scale-110'
                }`}
                size="icon"
            >
                {isOpen ? (
                    <X className="h-6 w-6 text-primary-foreground" />
                ) : (
                    <MessageCircle className="h-6 w-6 text-primary-foreground" />
                )}
            </Button>
        </>
    );
}
