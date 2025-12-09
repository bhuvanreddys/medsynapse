
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, FileText, AlertTriangle, CheckCircle, Upload, Sparkles } from 'lucide-react';
import { analyzeReport } from '@/lib/gemini';
import { useToast } from '@/hooks/use-toast';

const ReportAnalyzer = () => {
  const [reportText, setReportText] = useState('');
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!reportText.trim()) {
      toast({
        title: "Please enter report text",
        description: "Add your medical report content to analyze",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const result = await analyzeReport(reportText);
      setAnalysis(result);
      toast({
        title: "Analysis Complete",
        description: "Your medical report has been analyzed successfully",
        variant: "default",
      });
    } catch (error) {
      toast({
        title: "Analysis Failed",
        description: "Unable to analyze report. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'text/plain') {
      toast({
        title: "Invalid file type",
        description: "Please upload a .txt file only.",
        variant: "destructive",
      });
      return;
    }

    try {
      const content = await file.text();
      setReportText(content);
      toast({
        title: "File uploaded successfully",
        description: "Text file processed. You can now analyze the report.",
      });
    } catch (error) {
      console.error('Error processing file:', error);
      toast({
        title: "Error processing file",
        description: "Please try again or use a different file.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-8 p-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <div className="bg-gradient-primary p-3 rounded-2xl shadow-medical">
            <FileText className="h-8 w-8 text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Medical Report Analyzer
          </h2>
        </div>
        <p className="text-muted-foreground text-lg">
          Upload your medical report or paste text for AI-powered analysis and insights
        </p>
      </div>

      <Card className="glass-card rounded-2xl border-0 shadow-card overflow-hidden">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3 text-xl">
            <Upload className="h-6 w-6 text-primary" />
            Upload Report
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <input
              type="file"
              accept=".txt"
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload">
              <Button variant="outline" className="cursor-pointer glass-effect border-primary/30 hover:bg-primary/10 transition-all duration-300" asChild>
                <span>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload TXT File
                </span>
              </Button>
            </label>
            <span className="text-sm text-muted-foreground">or paste your report below</span>
          </div>
          
          <Textarea
            placeholder="Paste your medical report text here... Include symptoms, test results, doctor's notes, or any medical information you'd like analyzed."
            value={reportText}
            onChange={(e) => setReportText(e.target.value)}
            className="min-h-40 resize-none rounded-xl border-muted bg-muted/30 backdrop-blur-sm transition-all duration-300 focus:bg-background/50"
          />
          
          <Button 
            onClick={handleAnalyze} 
            disabled={loading || !reportText.trim()}
            className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300 rounded-xl py-6 text-lg font-semibold"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 mr-3 animate-spin" />
                Analyzing Report with AI...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5 mr-3" />
                Analyze Report
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {analysis && (
        <Card className="glass-card rounded-2xl border-0 shadow-card overflow-hidden animate-fade-in">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3 text-xl">
                <CheckCircle className="h-6 w-6 text-success" />
                Analysis Results
              </CardTitle>
              <div className="flex gap-2">
                <Badge variant="secondary" className="glass-effect bg-success/10 text-success border-success/30 font-semibold">
                  AI Analyzed
                </Badge>
                <Badge variant="outline" className="glass-effect border-warning/30 text-warning font-semibold">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Informational Only
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-line text-foreground leading-relaxed p-6 glass-effect rounded-xl">
                {analysis}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ReportAnalyzer;
