import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  CheckCircle2,
  Package,
  Truck,
  Mail,
  ArrowRight
} from "lucide-react";
import { useLocation, useSearch } from "wouter";

import productImage from "@assets/lancheira_1764031985613.png";

export default function CheckoutSuccessPage() {
  const [, navigate] = useLocation();
  const searchString = useSearch();
  const [orderInfo, setOrderInfo] = useState<any>(null);

  useEffect(() => {
    const params = new URLSearchParams(searchString);
    const sessionId = params.get('session_id');
    const pixPaymentId = params.get('pix_payment_id');
    const paymentIntent = params.get('payment_intent');
    
    if (sessionId) {
      fetch(`/api/checkout/session/${sessionId}`)
        .then(res => res.json())
        .then(data => {
          setOrderInfo(data);
        })
        .catch(console.error);
    } else if (pixPaymentId) {
      fetch(`/api/pix/status/${pixPaymentId}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setOrderInfo({
              paymentMethod: 'pix',
              amountTotal: data.amount * 100,
              status: data.status,
            });
          }
        })
        .catch(console.error);
    } else if (paymentIntent) {
      setOrderInfo({
        paymentMethod: 'card',
        amountTotal: 4824,
        status: 'succeeded',
      });
    }
  }, [searchString]);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-lg mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center"
          >
            <CheckCircle2 className="w-12 h-12 text-green-400" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl sm:text-3xl font-bold mb-2"
          >
            Pedido <span className="text-green-400">Confirmado!</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-muted-foreground"
          >
            Obrigado pela sua compra!
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex gap-4 items-center mb-6">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center overflow-hidden">
                  <img 
                    src={productImage} 
                    alt="ALIMOSTY" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold">ALIMOSTY - Marmita Elétrica</p>
                  <p className="text-sm text-muted-foreground">Lancheira Elétrica Aquecida</p>
                  <p className="text-sm text-green-400 font-medium">
                    {orderInfo?.amountTotal 
                      ? `R$ ${(orderInfo.amountTotal / 100).toFixed(2).replace('.', ',')}`
                      : 'R$ 48,24'
                    }
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Mail className="w-5 h-5 text-purple-400" />
                  <div>
                    <p className="text-sm font-medium">Confirmação enviada</p>
                    <p className="text-xs text-muted-foreground">
                      {orderInfo?.customerEmail || 'Verifique seu e-mail'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Package className="w-5 h-5 text-orange-400" />
                  <div>
                    <p className="text-sm font-medium">Preparando envio</p>
                    <p className="text-xs text-muted-foreground">
                      Seu pedido será enviado em breve
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Truck className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-sm font-medium">Frete grátis</p>
                    <p className="text-xs text-muted-foreground">
                      Entrega para todo o Brasil
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <Button
            onClick={() => navigate("/")}
            className="gradient-bg glow-effect text-white font-bold"
            data-testid="button-back-home"
          >
            Voltar para a Loja
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
