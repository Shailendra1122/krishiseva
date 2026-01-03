import { useState } from 'react';
import { MessageCircle, X, Send, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Message } from '@/types';

const quickReplies = [
  "What diseases affect wheat?",
  "How to improve soil health?",
  "Best time to plant rice?",
  "How to use this app?",
];

const botResponses: Record<string, string> = {
  "What diseases affect wheat?": "Common wheat diseases include:\n\n🌾 **Rust** - Yellow, brown, or black pustules on leaves\n🌾 **Powdery Mildew** - White powdery coating\n🌾 **Septoria** - Brown spots with yellow halos\n\nUpload a photo of your crop for AI diagnosis!",
  "How to improve soil health?": "Tips for healthy soil:\n\n🌱 Add organic compost regularly\n🌱 Practice crop rotation\n🌱 Use cover crops in off-season\n🌱 Avoid over-tilling\n🌱 Test soil pH annually\n\nOur Soil Intelligence feature (coming soon) will provide personalized recommendations!",
  "Best time to plant rice?": "Rice planting depends on your region:\n\n🌾 **Kharif (Monsoon)**: June-July\n🌾 **Rabi (Winter)**: November-December\n\nEnsure water availability and optimal temperature (25-35°C) for best results.",
  "How to use this app?": "Welcome to Kissan-Mitra! Here's how to use:\n\n1️⃣ **Upload Crop Image** - Take a photo of diseased crops\n2️⃣ **Get AI Diagnosis** - Receive disease identification\n3️⃣ **View Treatment** - Follow recommended solutions\n4️⃣ **List Your Crops** - Connect with wholesalers\n\nNeed more help? Just ask!",
};

export function AssistantBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Namaste! 🙏 I'm your Kissan-Mitra assistant. How can I help you with your farming today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate bot response
    setTimeout(() => {
      const response = botResponses[text] || 
        "I understand you're asking about farming. For specific crop issues, please upload an image using the 'Upload Crop Image' feature for AI diagnosis. Is there anything else I can help with?";
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 800);
  };

  return (
    <div className="floating-assistant">
      {isOpen && (
        <div className="fixed inset-0 sm:absolute sm:inset-auto sm:bottom-20 sm:right-0 w-full h-full sm:w-[380px] sm:h-auto bg-background sm:rounded-2xl card-elevated overflow-hidden animate-scale-in z-50">
          {/* Header */}
          <div className="bg-primary p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Leaf className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-primary-foreground">Kissan Assistant</h3>
                <p className="text-xs text-primary-foreground/70">Always here to help</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="iconSm" 
              onClick={() => setIsOpen(false)}
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea className="h-[calc(100vh-220px)] sm:h-[300px] p-4">
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-md'
                        : 'bg-muted text-foreground rounded-bl-md'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Quick Replies */}
          <div className="px-4 py-2 border-t border-border">
            <ScrollArea className="w-full">
              <div className="flex gap-2 pb-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => sendMessage(reply)}
                    className="shrink-0 text-xs bg-muted hover:bg-muted/80 text-foreground px-3 py-1.5 rounded-full transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1"
              />
              <Button type="submit" size="icon" disabled={!input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="assistant-bubble"
        aria-label="Open assistant"
      >
        {isOpen ? (
          <X className="h-6 w-6 text-primary-foreground" />
        ) : (
          <MessageCircle className="h-6 w-6 text-primary-foreground" />
        )}
      </button>
    </div>
  );
}
