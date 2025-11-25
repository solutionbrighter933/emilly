import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowLeft, 
  CreditCard, 
  Lock,
  ShieldCheck,
  Loader2
} from "lucide-react";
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
import { apiRequest } from "@/lib/queryClient";

import productImage from "@assets/lancheira_1764031985613.png";
import pagSeguroLogo from "@assets/ijoij_1764039262094.png";

const cardSchema = z.object({
  email: z.string().email("E-mail inválido"),
  phone: z.string().min(10, "Telefone inválido").max(15, "Telefone inválido"),
  cardNumber: z.string().min(16, "Número do cartão inválido").max(19, "Número do cartão inválido"),
  cardName: z.string().min(3, "Nome do titular obrigatório"),
  cardExpiry: z.string().regex(/^\d{2}\/\d{2}$/, "Data inválida (MM/AA)"),
  cardCvc: z.string().min(3, "CVV inválido").max(4, "CVV inválido"),
});

type CardFormData = z.infer<typeof cardSchema>;

export default function PaymentCardPage() {
  const [, navigate] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<CardFormData>({
    resolver: zodResolver(cardSchema),
    defaultValues: {
      email: "",
      phone: "",
      cardNumber: "",
      cardName: "",
      cardExpiry: "",
      cardCvc: "",
    },
  });

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(" ") : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  const onSubmit = async (data: CardFormData) => {
    setIsLoading(true);
    try {
      const response = await apiRequest('POST', '/api/checkout/create-session', {
        email: data.email,
        phone: data.phone,
        address: {},
        paymentMethod: 'card',
        amount: 4824,
        productName: 'ALIMOSTY - Marmita Elétrica',
      });
      
      const result = await response.json();
      
      if (result.url) {
        window.location.href = result.url;
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      toast({
        title: "Erro no pagamento",
        description: "Ocorreu um erro ao processar o pagamento. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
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
              Pagamento com <span className="gradient-text">Cartão</span>
            </h1>
            <p className="text-muted-foreground text-sm">
              Preencha os dados do seu cartão
            </p>
          </div>
        </motion.div>

        <div className="space-y-4">
          <Card className="mb-4">
            <CardContent className="pt-4">
              <div className="flex gap-3 items-center">
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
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
                  <p className="text-xl font-bold text-purple-400">R$48,24</p>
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
                    <CreditCard className="w-5 h-5 text-purple-400" />
                    Dados do Cartão
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem className="col-span-2">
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
                        <FormItem className="col-span-2">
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
                  </div>

                  <FormField
                    control={form.control}
                    name="cardNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Número do Cartão</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="0000 0000 0000 0000" 
                            {...field}
                            onChange={(e) => {
                              field.onChange(formatCardNumber(e.target.value));
                            }}
                            maxLength={19}
                            data-testid="input-card-number"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="cardName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Nome no Cartão</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="NOME COMO NO CARTÃO" 
                            {...field}
                            onChange={(e) => {
                              field.onChange(e.target.value.toUpperCase());
                            }}
                            data-testid="input-card-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <FormField
                      control={form.control}
                      name="cardExpiry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm">Validade</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="MM/AA" 
                              {...field}
                              onChange={(e) => {
                                field.onChange(formatExpiry(e.target.value));
                              }}
                              maxLength={5}
                              data-testid="input-card-expiry"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="cardCvc"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm">CVV</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="123" 
                              {...field}
                              maxLength={4}
                              data-testid="input-card-cvv"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              <Button
                type="submit"
                size="lg"
                className="w-full gradient-bg glow-effect text-white font-bold py-6 text-base hover:scale-[1.02] transition-transform"
                disabled={isLoading}
                data-testid="button-pay"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Processando...
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5 mr-2" />
                    Pagar R$48,24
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
