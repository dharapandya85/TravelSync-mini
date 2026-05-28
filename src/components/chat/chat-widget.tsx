'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

import { cn } from '@/lib/utils';

import {
  Loader2,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

const HIDDEN_ROUTES = new Set(['/login', '/signup']);

const suggestedPrompts = [
  'Plan a Goa trip under ₹20k',
  'Best hill stations in June',
  'Solo travel itinerary',
  'Weekend trip from Delhi',
];

export default function ChatWidget() {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [input, setInput] = useState('');

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        "Hi! I'm your TravelSync AI assistant. I can help you plan trips, optimize budgets, discover destinations, and build itineraries.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const canRender = useMemo(() => {
    if (!pathname) return true;
    return !HIDDEN_ROUTES.has(pathname);
  }, [pathname]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  }, [messages]);

  const sendMessage = async (customMessage?: string) => {
    if (isSending) return;

    const trimmed = (customMessage || input).trim();

    if (!trimmed) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      {
        role: 'user',
        content: trimmed,
      },
    ];

    setMessages(nextMessages);
    setInput('');
    setIsSending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages.slice(-12),
        }),
      });

      if (!res.ok) {
        throw new Error('Chat request failed.');
      }

      const data = await res.json();

      const responseText =
        typeof data.response === 'string'
          ? data.response
          : 'Sorry, I could not generate a response.';

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: responseText,
        },
      ]);
    } catch (error) {
      console.error('Chat error:', error);

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content:
            'I encountered an issue connecting to the AI service. Please try again shortly.',
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  if (!canRender) return null;

  return (
    <>
      {/* Floating AI Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="
          fixed bottom-6 right-6 z-50
          h-14 w-14 rounded-full
          bg-gradient-to-r
          from-indigo-500
          via-sky-500
          to-cyan-400
          text-white
          shadow-2xl
          transition-all
          hover:scale-110
        "
      >
        <MessageCircle className="h-5 w-5" />
      </Button>

      {/* AI Assistant Panel */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent
          side="right"
          className="
            flex h-full w-full flex-col
            border-l border-border/50
            bg-background/95
            p-0
            backdrop-blur-xl
            sm:max-w-md
          "
        >
          {/* Header */}
          <SheetHeader className="border-b border-border/50 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/10 p-2 text-primary">
                <Sparkles className="h-5 w-5" />
              </div>

              <div>
                <SheetTitle className="text-left text-base font-semibold">
                  TravelSync AI
                </SheetTitle>

                <p className="text-sm text-muted-foreground">
                  Your intelligent travel copilot
                </p>
              </div>
            </div>
          </SheetHeader>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <div className="flex flex-col gap-4">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={cn(
                    'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm',
                    message.role === 'user'
                      ? 'ml-auto bg-primary text-primary-foreground'
                      : 'bg-secondary/70 text-foreground'
                  )}
                >
                  {message.content}
                </div>
              ))}

              {isSending && (
                <div className="flex items-center gap-2 rounded-2xl bg-secondary/70 px-4 py-3 text-sm text-muted-foreground shadow-sm">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Thinking...
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Suggested Prompts */}
          <div className="border-t border-border/50 px-4 py-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestedPrompts.map(prompt => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="
                    rounded-full
                    border border-border/50
                    bg-secondary/50
                    px-3 py-1.5
                    text-xs
                    text-muted-foreground
                    transition-colors
                    hover:bg-secondary
                    hover:text-foreground
                  "
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex items-end gap-2">
              <Textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about trips, budgets, destinations..."
                className="
                  min-h-[48px]
                  resize-none
                  rounded-xl
                "
              />

              <Button
                size="icon"
                onClick={() => sendMessage()}
                disabled={!input.trim() || isSending}
                className="h-11 w-11 rounded-xl"
              >
                {isSending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>

            <p className="mt-2 text-xs text-muted-foreground">
              Press Enter to send • Shift + Enter for newline
            </p>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}