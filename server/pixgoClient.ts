const PIXGO_BASE_URL = 'https://pixgo.org/api/v1';

interface PixGoPaymentRequest {
  amount: number;
  description?: string;
  customer_name?: string;
  customer_cpf?: string;
  customer_email?: string;
  customer_phone?: string;
  customer_address?: string;
  external_id?: string;
}

interface PixGoPaymentResponse {
  success: boolean;
  data?: {
    payment_id: string;
    external_id?: string;
    amount: number;
    status: 'pending' | 'completed' | 'expired' | 'cancelled';
    qr_code: string;
    qr_image_url: string;
    expires_at: string;
    created_at: string;
  };
  error?: string;
  message?: string;
}

interface PixGoStatusResponse {
  success: boolean;
  data?: {
    payment_id: string;
    external_id?: string;
    amount: number;
    status: 'pending' | 'completed' | 'expired' | 'cancelled';
    customer_name?: string;
    customer_cpf?: string;
    customer_phone?: string;
    created_at: string;
    updated_at?: string;
  };
  error?: string;
  message?: string;
}

function getApiKey(): string {
  const apiKey = process.env.PIXGO_API_KEY;
  if (!apiKey) {
    throw new Error('PIXGO_API_KEY environment variable is not set');
  }
  return apiKey;
}

export async function createPixPayment(data: PixGoPaymentRequest): Promise<PixGoPaymentResponse> {
  const apiKey = getApiKey();
  
  const response = await fetch(`${PIXGO_BASE_URL}/payment/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': apiKey,
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();
  return result as PixGoPaymentResponse;
}

export async function getPixPaymentStatus(paymentId: string): Promise<PixGoStatusResponse> {
  const apiKey = getApiKey();
  
  const response = await fetch(`${PIXGO_BASE_URL}/payment/${paymentId}/status`, {
    method: 'GET',
    headers: {
      'X-API-Key': apiKey,
    },
  });

  const result = await response.json();
  return result as PixGoStatusResponse;
}

export async function getPixPaymentDetails(paymentId: string): Promise<PixGoPaymentResponse> {
  const apiKey = getApiKey();
  
  const response = await fetch(`${PIXGO_BASE_URL}/payment/${paymentId}`, {
    method: 'GET',
    headers: {
      'X-API-Key': apiKey,
    },
  });

  const result = await response.json();
  return result as PixGoPaymentResponse;
}
