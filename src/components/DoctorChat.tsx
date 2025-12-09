
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Send, Bot, User, Stethoscope, AlertTriangle, Sparkles } from 'lucide-react';
import { askDoctor } from '@/lib/gemini';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const DoctorChat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI medical assistant. I can help you understand symptoms, provide health guidance, and answer medical questions. Please describe what's concerning you today, and I'll provide detailed, structured advice. How can I help you?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    try {
      const response = await askDoctor(inputText);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        isBot: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      toast({
        title: "Connection Error",
        description: "Failed to get response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="space-y-8 p-8 h-full flex flex-col">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <div className="bg-gradient-primary p-3 rounded-2xl shadow-medical animate-glow">
            <Stethoscope className="h-8 w-8 text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            AI Doctor Chat
          </h2>
        </div>
        <p className="text-muted-foreground text-lg">
          Get personalized health guidance and medical insights from our AI doctor
        </p>
        <div className="flex justify-center">
          <Badge variant="outline" className="glass-effect border-warning/30 text-warning font-semibold px-4 py-2">
            <AlertTriangle className="h-4 w-4 mr-2" />
            For informational purposes only
          </Badge>
        </div>
      </div>

      <Card className="flex-1 flex flex-col glass-card rounded-2xl border-0 shadow-card overflow-hidden">
        <CardContent className="flex-1 flex flex-col p-6">
          <div className="flex-1 space-y-6 overflow-y-auto max-h-96 mb-6 pr-2">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-4 ${message.isBot ? 'justify-start' : 'justify-end'
                  } animate-fade-in`}
              >
                {message.isBot && (
                  <div className="bg-gradient-primary rounded-2xl p-3 shadow-medical animate-glow">
                    <Bot className="h-5 w-5 text-primary-foreground" />
                  </div>
                )}

                <div
                  className={`max-w-xs lg:max-w-md px-6 py-4 rounded-2xl transition-all duration-300 ${message.isBot
                      ? 'glass-effect text-foreground border border-white/20'
                      : 'bg-gradient-primary text-primary-foreground shadow-medical hover:shadow-glow'
                    }`}
                >
                  <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                  <span className="text-xs opacity-70 mt-2 block font-medium">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>

                {!message.isBot && (
                  <div className="bg-secondary/20 backdrop-blur-sm rounded-2xl p-3 border border-secondary/30">
                    <User className="h-5 w-5 text-secondary" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-start gap-4 animate-fade-in">
                <div className="bg-gradient-primary rounded-2xl p-3 shadow-medical animate-glow">
                  <Bot className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="glass-effect px-6 py-4 rounded-2xl border border-white/20">
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    <span className="text-sm text-muted-foreground font-medium">AI Doctor is analyzing...</span>
                    <Sparkles className="h-4 w-4 text-primary animate-pulse" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex gap-3 items-end">
            <Input
              placeholder="Describe your symptoms or ask a health question..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
              className="flex-1 rounded-xl border-muted bg-muted/30 backdrop-blur-sm transition-all duration-300 focus:bg-background/50 py-6 text-base"
            />
            <Button
              onClick={handleSendMessage}
              disabled={loading || !inputText.trim()}
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300 rounded-xl px-6 py-6"
              size="icon"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DoctorChat;
