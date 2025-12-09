
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Heart, Stethoscope, FileText, Shield, Sparkles } from 'lucide-react';
import ReportAnalyzer from '@/components/ReportAnalyzer';
import DoctorChat from '@/components/DoctorChat';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-health relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-secondary/10 rounded-full blur-lg animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-28 h-28 bg-success/10 rounded-full blur-xl animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 glass-card border-0 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-primary p-3 rounded-2xl shadow-glow animate-glow">
                <Heart className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Medsage AI
                </h1>
                <p className="text-muted-foreground font-medium">Your AI-powered medical guide</p>
              </div>
            </div>
            <Badge variant="outline" className="glass-effect border-success/30 text-success font-semibold px-4 py-2">
              <Shield className="h-4 w-4 mr-2" />
              Secure & Private
            </Badge>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-6 py-16 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-medical bg-clip-text text-transparent animate-gradient">
              AI-Powered Medical Intelligence
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Experience the future of healthcare with our advanced AI assistant. Get instant medical insights and personalized health guidance.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            <div className="glass-card rounded-2xl px-6 py-4 hover:scale-105 transition-all duration-300">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-primary" />
                <span className="font-medium">Smart Report Analysis</span>
              </div>
            </div>
            <div className="glass-card rounded-2xl px-6 py-4 hover:scale-105 transition-all duration-300">
              <div className="flex items-center gap-3">
                <Stethoscope className="h-5 w-5 text-secondary" />
                <span className="font-medium">AI Health Consultation</span>
              </div>
            </div>
            <div className="glass-card rounded-2xl px-6 py-4 hover:scale-105 transition-all duration-300">
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-success" />
                <span className="font-medium">Instant Insights</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 pb-16">
        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="analyzer" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="glass-card rounded-2xl p-2 border-0 shadow-card">
                <TabsTrigger 
                  value="analyzer" 
                  className="flex items-center gap-3 rounded-xl px-6 py-3 font-semibold transition-all duration-300 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-medical"
                >
                  <FileText className="h-5 w-5" />
                  Report Analyzer
                </TabsTrigger>
                <TabsTrigger 
                  value="chat" 
                  className="flex items-center gap-3 rounded-xl px-6 py-3 font-semibold transition-all duration-300 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-medical"
                >
                  <Stethoscope className="h-5 w-5" />
                  Doctor Chat
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="analyzer" className="mt-0">
              <div className="glass-card rounded-2xl shadow-card border-0 overflow-hidden">
                <ReportAnalyzer />
              </div>
            </TabsContent>
            
            <TabsContent value="chat" className="mt-0">
              <div className="glass-card rounded-2xl shadow-card border-0 overflow-hidden">
                <DoctorChat />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 glass-card border-0 border-t border-white/20 mt-8">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center space-y-4">
            <p className="text-sm text-muted-foreground font-medium">
              ⚠️ This tool provides general information only and should not replace professional medical advice.
            </p>
            <p className="text-xs text-muted-foreground">
              Always consult with healthcare professionals for medical concerns.
            </p>
            <div className="pt-4 border-t border-white/10">
              <p className="text-sm font-semibold bg-gradient-primary bg-clip-text text-transparent">
                Created by Kiran Gowda — GOAT Creator 🐐
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
