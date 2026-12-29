import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import {
    Box,
    Button,
    Flex,
    FormControl,
    FormLabel,
    Input,
    SimpleGrid,
    Stack,
    Textarea,
    useToast,
} from '@chakra-ui/react';
import { ArrowForwardIcon } from '@chakra-ui/icons';

// Site keys are public. In development we use Cloudflare's "always passes" test key
// https://developers.cloudflare.com/turnstile/troubleshooting/testing/
const TURNSTILE_SITE_KEY = '0x4AAAAAAHE-bdpr31lcQBN8';
interface TurnstileOptions {
    sitekey: string;
    action?: string;
    theme?: 'light' | 'dark' | 'auto';
    callback?: (token: string) => void;
    'expired-callback'?: () => void;
    'error-callback'?: () => void;
}

interface Turnstile {
    render: (container: HTMLElement, options: TurnstileOptions) => string;
    reset: (widgetId: string) => void;
    remove: (widgetId: string) => void;
}

declare global {
    interface Window {
        turnstile?: Turnstile;
    }
}

interface FormState {
    name: string;
    email: string;
    message: string;
    website: string; // honeypot - hidden from people, bots tend to fill it in
}

const EMPTY_FORM: FormState = { name: '', email: '', message: '', website: '' };

const TURNSTILE_SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

const loadTurnstile = (): Promise<Turnstile> => {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    return new Promise((resolve, reject) => {
        let script = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SCRIPT_URL}"]`);
        if (!script) {
            script = document.createElement('script');
            script.src = TURNSTILE_SCRIPT_URL;
            script.async = true;
            document.head.appendChild(script);
        }
        script.addEventListener('load', () =>
            window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile missing')));
        script.addEventListener('error', reject);
    });
};

const ContactForm = () => {
    const toast = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [turnstileToken, setTurnstileToken] = useState('');
    const turnstileContainer = useRef<HTMLDivElement>(null);
    const turnstileWidgetId = useRef<string | null>(null);
    const [formData, setFormData] = useState<FormState>(EMPTY_FORM);

    useEffect(() => {
        let cancelled = false;
        loadTurnstile()
            .then((turnstile) => {
                if (cancelled || !turnstileContainer.current) return;
                turnstileWidgetId.current = turnstile.render(turnstileContainer.current, {
                    sitekey: TURNSTILE_SITE_KEY,
                    action: 'contact', // checked by the backend in /api/send
                    callback: setTurnstileToken,
                    theme: 'dark',
                    'expired-callback': () => setTurnstileToken(''),
                    'error-callback': () => setTurnstileToken(''),
                });
            })
            .catch((error) => console.error('Failed to load Turnstile:', error));

        return () => {
            cancelled = true;
            if (window.turnstile && turnstileWidgetId.current !== null) {
                window.turnstile.remove(turnstileWidgetId.current);
                turnstileWidgetId.current = null;
            }
        };
    }, []);

    const resetTurnstile = () => {
        setTurnstileToken('');
        if (window.turnstile && turnstileWidgetId.current !== null) {
            window.turnstile.reset(turnstileWidgetId.current);
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const notifyError = () => toast({
        status: 'error',
        title: 'Something went wrong',
        description: 'Your message was not sent. Please try again in a moment.',
        position: 'top',
        isClosable: true,
    });

    const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!turnstileToken) {
            toast({
                status: 'warning',
                title: 'Almost there',
                description: 'Please complete the verification check before sending.',
                position: 'top',
                isClosable: true,
            });
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch('/api/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ ...formData, turnstileToken })
            });

            const data = await response.json();

            if (response.ok) {
                toast({
                    status: 'success',
                    title: 'Message sent',
                    description: "Thanks for reaching out! I'll get back to you soon.",
                    position: 'top',
                    duration: 6000,
                    isClosable: true,
                });
                setFormData(EMPTY_FORM);
            } else {
                console.error('Error:', data);
                notifyError();
            }
        } catch (error) {
            console.error('Error:', error);
            notifyError();
        } finally {
            setIsSubmitting(false);
            // Tokens are single-use, so get a fresh one for any further submissions
            resetTurnstile();
        }
    };
    return (
        <form onSubmit={sendEmail}>
            <Stack spacing={5}>
                <SimpleGrid columns={{ base: 1, sm: 2 }} spacing={5}>
                    <FormControl isRequired>
                        <FormLabel requiredIndicator={null}>Name</FormLabel>
                        <Input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Jane Doe"
                            autoComplete="name"
                        />
                    </FormControl>
                    <FormControl isRequired>
                        <FormLabel requiredIndicator={null}>Email</FormLabel>
                        <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="jane@example.com"
                            autoComplete="email"
                        />
                    </FormControl>
                </SimpleGrid>
                <FormControl isRequired>
                    <FormLabel requiredIndicator={null}>Message</FormLabel>
                    <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="What's on your mind?"
                        rows={6}
                        resize="vertical"
                    />
                </FormControl>
                <div className='contactMeHoneypot' aria-hidden='true'>
                    <input
                        type="text"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        tabIndex={-1}
                        autoComplete='off'
                    />
                </div>
                <Flex
                    direction={{ base: 'column', sm: 'row' }}
                    align={{ base: 'stretch', sm: 'center' }}
                    justify="space-between"
                    gap={4}
                >
                    <Box ref={turnstileContainer} minH="65px" />
                    <Button
                        type="submit"
                        variant="primary"
                        isLoading={isSubmitting}
                        loadingText="Sending"
                        isDisabled={!turnstileToken}
                        rightIcon={<ArrowForwardIcon />}
                        flexShrink={0}
                    >
                        Send message
                    </Button>
                </Flex>
            </Stack>
        </form>
    );
};

export default ContactForm;