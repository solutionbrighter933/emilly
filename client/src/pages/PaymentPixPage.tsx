import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowLeft, 
  Copy,
  Check,
  Clock,
  ShieldCheck,
  Loader2
} from "lucide-react";
import { SiPix } from "react-icons/si";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

import productImage from "@assets/lancheira_1764031985613.png";
import pagSeguroLogo from "@assets/ijoij_1764039262094.png";

const pixSchema = z.object({
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(10, "Telefone inválido").max(15, "Telefone inválido"),
  cpf: z.string().min(11, "CPF inválido").max(14, "CPF inválido"),
  name: z.string().min(3, "Nome completo obrigatório"),
});

type PixFormData = z.infer<typeof pixSchema>;

export default function PaymentPixPage() {
  const [, navigate] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [showPixCode, setShowPixCode] = useState(false);
  const [pixCopied, setPixCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(900);
  const [address, setAddress] = useState<any>(null);
  const { toast } = useToast();

  const pixCode = "00020126580014br.gov.bcb.pix0136abc12345-6789-abcd-efgh-ijklmnop520400005303986540539.875802BR5925ALIMOSTY COMERCIO LTDA6008SAOPAULO62070503***6304ABCD";
  
  useEffect(() => {
    const savedAddress = sessionStorage.getItem('checkoutAddress');
    if (savedAddress) {
      setAddress(JSON.parse(savedAddress));
    } else {
      navigate('/checkout');
    }
  }, [navigate]);

  const form = useForm<PixFormData>({
    resolver: zodResolver(pixSchema),
    defaultValues: {
      email: "",
      phone: "",
      cpf: "",
      name: "",
    },
  });

  useEffect(() => {
    if (showPixCode && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [showPixCode, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatCPF = (value: string) => {
    const v = value.replace(/\D/g, "");
    if (v.length <= 3) return v;
    if (v.length <= 6) return `${v.slice(0, 3)}.${v.slice(3)}`;
    if (v.length <= 9) return `${v.slice(0, 3)}.${v.slice(3, 6)}.${v.slice(6)}`;
    return `${v.slice(0, 3)}.${v.slice(3, 6)}.${v.slice(6, 9)}-${v.slice(9, 11)}`;
  };

  const copyPixCode = () => {
    navigator.clipboard.writeText(pixCode);
    setPixCopied(true);
    toast({
      title: "Código PIX copiado!",
      description: "Cole no app do seu banco para pagar.",
    });
    setTimeout(() => setPixCopied(false), 3000);
  };

  const onSubmit = async (data: PixFormData) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setShowPixCode(true);
    setIsLoading(false);
  };

  if (showPixCode) {
    return (
      <div className="min-h-screen bg-background overflow-x-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 w-full max-w-lg mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button
              variant="ghost"
              onClick={() => setShowPixCode(false)}
              className="mb-4"
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>

            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold mb-2">
                Pague com <span className="text-green-400">PIX</span>
              </h1>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-green-500/30 bg-green-500/5">
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-center justify-center gap-2 text-amber-400 bg-amber-500/10 rounded-lg py-2">
                  <Clock className="w-4 h-4" />
                  <span className="font-mono font-bold">{formatTime(timeLeft)}</span>
                  <span className="text-sm">para pagar</span>
                </div>

                <div className="bg-white p-4 rounded-lg flex items-center justify-center">
                  <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                    <div className="text-center text-gray-600">
                      <SiPix className="w-12 h-12 mx-auto mb-2 text-green-600" />
                      <p className="text-xs">QR Code PIX</p>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-2xl font-bold text-green-400">R$ 39,87</p>
                  <p className="text-xs text-muted-foreground">Valor com desconto PIX</p>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground text-center">
                    Ou copie o código PIX:
                  </p>
                  <div className="relative">
                    <Input 
                      value={pixCode}
                      readOnly
                      className="pr-12 font-mono text-xs"
                      data-testid="input-pix-code"
                    />
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute right-1 top-1/2 -translate-y-1/2"
                      onClick={copyPixCode}
                      data-testid="button-copy-pix"
                    >
                      {pixCopied ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                  onClick={copyPixCode}
                  data-testid="button-copy-pix-main"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copiar código PIX
                </Button>

                <div className="text-center text-xs text-muted-foreground space-y-1">
                  <p>1. Abra o app do seu banco</p>
                  <p>2. Escolha pagar com PIX Copia e Cola</p>
                  <p>3. Cole o código e confirme o pagamento</p>
                </div>

                <div className="flex items-center justify-center gap-2 pt-4 border-t border-border">
                  <ShieldCheck className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-muted-foreground">Pagamento seguro</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Button
            variant="ghost"
            onClick={() => navigate("/checkout")}
            className="mb-4"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <div className="text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">
              Pagamento via <span className="text-green-400">PIX</span>
            </h1>
            <p className="text-muted-foreground text-sm">
              Preencha seus dados para gerar o PIX
            </p>
          </div>
        </motion.div>

        <div className="space-y-4">
          <Card className="mb-4 border-green-500/30 bg-green-500/5">
            <CardContent className="pt-4">
              <div className="flex gap-3 items-center">
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img 
                    src={productImage} 
                    alt="ALIMOSTY" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">ALIMOSTY - Marmita Elétrica</p>
                  <p className="text-xs text-muted-foreground">Lancheira Elétrica Aquecida</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-green-400">R$39,87</p>
                  <p className="text-xs text-muted-foreground line-through">R$158,76</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <SiPix className="w-5 h-5 text-green-400" />
                    Dados para o PIX
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Nome Completo</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Seu nome completo" 
                            {...field}
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="cpf"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">CPF</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="000.000.000-00" 
                            {...field}
                            onChange={(e) => {
                              field.onChange(formatCPF(e.target.value));
                            }}
                            maxLength={14}
                            data-testid="input-cpf"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">E-mail</FormLabel>
                        <FormControl>
                          <Input 
                            type="email"
                            placeholder="seu@email.com" 
                            {...field}
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Telefone</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="(11) 99999-9999" 
                            {...field}
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-6 text-base hover:scale-[1.02] transition-transform"
                disabled={isLoading}
                data-testid="button-generate-pix"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Gerando PIX...
                  </>
                ) : (
                  <>
                    <SiPix className="w-5 h-5 mr-2" />
                    Gerar código PIX
                  </>
                )}
              </Button>

              <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
                <ShieldCheck className="w-5 h-5 text-green-400" />
                <span className="text-sm">Pagamento 100% seguro via SSL</span>
              </div>

              <div className="flex justify-center mt-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-white/40 rounded-lg blur-xl animate-pulse" />
                  <img 
                    src={pagSeguroLogo} 
                    alt="PagSeguro - Pagamento Seguro" 
                    className="relative h-10 object-contain"
                  />
                </div>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
