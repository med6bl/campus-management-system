import { useState } from "react";
import { useMutation } from "@apollo/client";
import { TRANSLATE_TEXT, SUMMARIZE_TEXT } from "@/hooks/graphql/mutations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Bot, Languages, FileText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const AIAssistant = () => {
  const { toast } = useToast();
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [targetLanguage, setTargetLanguage] = useState("french");

  const [translate, { loading: translating }] = useMutation(TRANSLATE_TEXT);
  const [summarize, { loading: summarizing }] = useMutation(SUMMARIZE_TEXT);

  const handleTranslate = async () => {
    if (!inputText) return;
    try {
      const { data } = await translate({
        variables: { text: inputText, target: targetLanguage }
      });

      if (data?.translate?.translation) {
        setOutputText(data.translate.translation);
        toast({ title: "Translation completed" });
      } else if (data?.translate?.error) {
        toast({ title: "Translation failed", description: data.translate.error, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Translation failed", description: "Could not connect to service", variant: "destructive" });
    }
  };

  const handleSummarize = async () => {
    if (!inputText) return;
    try {
      const { data } = await summarize({
        variables: { text: inputText }
      });

      if (data?.summarize?.summary) {
        setOutputText(data.summarize.summary);
        toast({ title: "Summarization completed" });
      } else if (data?.summarize?.error) {
        toast({ title: "Summarization failed", description: data.summarize.error, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Summarization failed", description: "Could not connect to service", variant: "destructive" });
    }
  };

  const isLoading = translating || summarizing;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">AI Assistant</h1>
        <p className="text-muted-foreground">Text translation and summarization tools</p>
      </div>

      <Tabs defaultValue="translate" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="translate">
            <Languages className="mr-2 h-4 w-4" />
            Translation
          </TabsTrigger>
          <TabsTrigger value="summarize">
            <FileText className="mr-2 h-4 w-4" />
            Summarization
          </TabsTrigger>
        </TabsList>

        <TabsContent value="translate" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                Text Translation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Target Language</label>
                <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english">English</SelectItem>
                    <SelectItem value="french">French</SelectItem>
                    <SelectItem value="arabic">Arabic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Input Text</label>
                <Textarea
                  placeholder="Enter text to translate..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[150px]"
                />
              </div>
              <Button onClick={handleTranslate} disabled={!inputText || isLoading} className="w-full">
                {isLoading ? "Translating..." : "Translate"}
              </Button>
              {outputText && (
                <div>
                  <label className="text-sm font-medium mb-2 block">Translation</label>
                  <div className="p-4 bg-muted rounded-lg">
                    <p>{outputText}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="summarize" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                Text Summarization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Input Text</label>
                <Textarea
                  placeholder="Enter text to summarize..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[200px]"
                />
              </div>
              <Button onClick={handleSummarize} disabled={!inputText || isLoading} className="w-full">
                {isLoading ? "Summarizing..." : "Summarize"}
              </Button>
              {outputText && (
                <div>
                  <label className="text-sm font-medium mb-2 block">Summary</label>
                  <div className="p-4 bg-muted rounded-lg">
                    <p>{outputText}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AIAssistant;
