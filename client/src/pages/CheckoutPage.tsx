import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  CreditCard, 
  MapPin, 
  Check,
  ShieldCheck,
  Truck,
  Lock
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const brazilianStates = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA",
  "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN",
  "RS", "RO", "RR", "SC", "SP", "SE", "TO"
];

const addressSchema = z.object({
  estado: z.string().min(1, "Selecione o estado"),
  cidade: z.string().min(2, "Digite a cidade"),
  bairro: z.string().min(2, "Digite o bairro"),
  rua: z.string().min(3, "Digite a rua"),
  numero: z.string().min(1, "Digite o número"),
  complemento: z.string().optional(),
  cep: z.string().min(8, "Digite o CEP").max(9, "CEP inválido"),
});

type AddressFormData = z.infer<typeof addressSchema>;

export default function CheckoutPage() {
  const [, navigate] = useLocation();
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");

  const form = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      estado: "",
      cidade: "",
      bairro: "",
      rua: "",
      numero: "",
      complemento: "",
      cep: "",
    },
  });

  const onSubmit = (data: AddressFormData) => {
    console.log("Checkout data:", { address: data, paymentMethod });
    if (paymentMethod === "pix") {
      navigate("/pagamento/pix");
    } else {
      navigate("/pagamento/cartao");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>

          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">
              Finalizar <span className="gradient-text">Compra</span>
            </h1>
            <p className="text-muted-foreground">
              Preencha seus dados para receber sua ALIMOSTY
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-purple-400" />
                      Endereço de Entrega
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="cep"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>CEP</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="00000-000" 
                                {...field}
                                data-testid="input-cep"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="estado"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Estado</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-estado">
                                  <SelectValue placeholder="UF" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {brazilianStates.map((state) => (
                                  <SelectItem key={state} value={state}>
                                    {state}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="cidade"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Cidade</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Sua cidade" 
                              {...field}
                              data-testid="input-cidade"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="bairro"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bairro</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Seu bairro" 
                              {...field}
                              data-testid="input-bairro"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="rua"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Rua</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Nome da rua" 
                              {...field}
                              data-testid="input-rua"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="numero"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Número</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Nº" 
                                {...field}
                                data-testid="input-numero"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="complemento"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Complemento</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="Apto, Bloco, etc." 
                                {...field}
                                data-testid="input-complemento"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-pink-400" />
                      Forma de Pagamento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup
                      value={paymentMethod}
                      onValueChange={(value) => setPaymentMethod(value as "pix" | "card")}
                      className="space-y-4"
                    >
                      <div
                        className={`relative flex items-center space-x-4 rounded-lg border p-4 cursor-pointer transition-all ${
                          paymentMethod === "pix"
                            ? "border-green-500 bg-green-500/10"
                            : "border-border hover:border-muted-foreground/50"
                        }`}
                        onClick={() => setPaymentMethod("pix")}
                        data-testid="payment-pix"
                      >
                        <RadioGroupItem value="pix" id="pix" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <SiPix className="w-5 h-5 text-green-400" />
                            <Label htmlFor="pix" className="font-semibold cursor-pointer">
                              PIX
                            </Label>
                            <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                              74% OFF
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Aprovação instantânea
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground line-through">R$158,76</p>
                          <p className="text-xl font-bold text-green-400">R$39,87</p>
                        </div>
                        {paymentMethod === "pix" && (
                          <div className="absolute top-2 right-2">
                            <Check className="w-4 h-4 text-green-400" />
                          </div>
                        )}
                      </div>

                      <div
                        className={`relative flex items-center space-x-4 rounded-lg border p-4 cursor-pointer transition-all ${
                          paymentMethod === "card"
                            ? "border-purple-500 bg-purple-500/10"
                            : "border-border hover:border-muted-foreground/50"
                        }`}
                        onClick={() => setPaymentMethod("card")}
                        data-testid="payment-card"
                      >
                        <RadioGroupItem value="card" id="card" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <CreditCard className="w-5 h-5 text-purple-400" />
                            <Label htmlFor="card" className="font-semibold cursor-pointer">
                              Cartão de Crédito/Débito
                            </Label>
                            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/50">
                              69% OFF
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Parcele em até 12x
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground line-through">R$158,76</p>
                          <p className="text-xl font-bold text-purple-400">R$48,24</p>
                        </div>
                        {paymentMethod === "card" && (
                          <div className="absolute top-2 right-2">
                            <Check className="w-4 h-4 text-purple-400" />
                          </div>
                        )}
                      </div>
                    </RadioGroup>
                  </CardContent>
                </Card>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full gradient-bg glow-effect text-white font-bold py-6 text-lg hover:scale-[1.02] transition-transform"
                  data-testid="button-continue"
                >
                  <Lock className="w-5 h-5 mr-2" />
                  Continuar para Pagamento
                </Button>
              </form>
            </Form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <span className="text-2xl">🍱</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">ALIMOSTY</p>
                    <p className="text-xs text-muted-foreground">
                      Lancheira Elétrica Aquecida Sem Fio
                    </p>
                    <p className="text-xs text-muted-foreground">Qtd: 1</p>
                  </div>
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="line-through text-muted-foreground">R$158,76</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Desconto</span>
                    <span className="text-green-400">
                      -{paymentMethod === "pix" ? "74%" : "69%"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Frete</span>
                    <span className="text-green-400">Grátis</span>
                  </div>
                  <div className="border-t border-border pt-2 flex justify-between font-bold">
                    <span>Total</span>
                    <span className="gradient-text text-xl">
                      {paymentMethod === "pix" ? "R$39,87" : "R$48,24"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50">
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <ShieldCheck className="w-4 h-4 text-green-400" />
                  <span className="text-muted-foreground">Compra 100% segura</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Truck className="w-4 h-4 text-blue-400" />
                  <span className="text-muted-foreground">Frete grátis para todo Brasil</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Lock className="w-4 h-4 text-purple-400" />
                  <span className="text-muted-foreground">Dados criptografados</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
