import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  CheckCircle2,
  Package,
  Truck,
  Mail,
  ArrowRight,
  AlertCircle,
  Loader2,
  XCircle
} from "lucide-react";
import { useLocation, useSearch } from "wouter";

import productImage from "@assets/lancheira_1764031985613.png";

type PaymentStatus = 'loading' | 'succeeded' | 'processing' | 'failed' | 'requires_action';

export default function CheckoutSuccessPage() {
  const [, navigate] = useLocation();
  const searchString = useSearch();
  const [orderInfo, setOrderInfo] = useState<any>(null);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('loading');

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
          if (data.status === 'paid') {
            setPaymentStatus('succeeded');
          } else {
            setPaymentStatus('processing');
          }
        })
        .catch(() => setPaymentStatus('failed'));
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
            if (data.status === 'paid' || data.status === 'approved') {
              setPaymentStatus('succeeded');
            } else {
              setPaymentStatus('processing');
            }
          } else {
            setPaymentStatus('failed');
          }
        })
        .catch(() => setPaymentStatus('failed'));
    } else if (paymentIntent) {
      fetch(`/api/checkout/payment-intent/${paymentIntent}`)
        .then(res => res.json())
        .then(data => {
          setOrderInfo({
            paymentMethod: 'card',
            amountTotal: data.amountTotal,
            status: data.status,
          });
          if (data.status === 'succeeded') {
            setPaymentStatus('succeeded');
          } else if (data.status === 'processing') {
            setPaymentStatus('processing');
          } else if (data.status === 'requires_action') {
            setPaymentStatus('requires_action');
          } else {
            setPaymentStatus('failed');
          }
        })
        .catch(() => setPaymentStatus('failed'));
    } else {
      setPaymentStatus('failed');
    }
  }, [searchString]);

  if (paymentStatus === 'loading') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-purple-400 mx-auto mb-4" />
          <p className="text-muted-foreground">Verificando seu pagamento...</p>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'failed') {
    return (
      <div className="min-h-screen bg-background overflow-x-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />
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
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center"
            >
              <XCircle className="w-12 h-12 text-red-400" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl sm:text-3xl font-bold mb-2"
            >
              Pagamento <span className="text-red-400">Não Confirmado</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground"
            >
              Houve um problema com seu pagamento.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">O pagamento não foi processado</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Verifique os dados do seu cartão ou tente novamente com outro método de pagamento.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-center space-y-3"
          >
            <Button
              onClick={() => navigate("/checkout")}
              className="gradient-bg glow-effect text-white font-bold"
              data-testid="button-retry"
            >
              Tentar Novamente
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <div>
              <Button
                variant="ghost"
                onClick={() => navigate("/")}
                data-testid="button-back-home"
              >
                Voltar para a Loja
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'processing' || paymentStatus === 'requires_action') {
    return (
      <div className="min-h-screen bg-background overflow-x-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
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
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-yellow-500/20 flex items-center justify-center"
            >
              <Loader2 className="w-12 h-12 text-yellow-400 animate-spin" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl sm:text-3xl font-bold mb-2"
            >
              Pagamento em <span className="text-yellow-400">Processamento</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground"
            >
              Aguarde enquanto confirmamos seu pagamento.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <AlertCircle className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Seu pagamento está sendo processado</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Você receberá uma confirmação por e-mail assim que o pagamento for aprovado.
                    </p>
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
              variant="ghost"
              onClick={() => navigate("/")}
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
