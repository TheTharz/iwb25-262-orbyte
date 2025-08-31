import { SERVICES } from "../../constants/services";
import axiosInstance from "./axiosInstance";

export const paymentApi = {
  createPayment: (paymentData: object) =>
    axiosInstance.post(`${SERVICES.PAYMENT.url}/payment`, paymentData, {
      headers: { "X-Service-Name": SERVICES.PAYMENT.name },
    }),

  getPaymentStatus: (rideId: string) =>
    axiosInstance.get(`${SERVICES.PAYMENT.url}/payment/status/${rideId}`, {
      headers: { "X-Service-Name": SERVICES.PAYMENT.name },
    }),

  getAllPayments: () =>
    axiosInstance.get(`${SERVICES.PAYMENT.url}/payments`, {
      headers: { "X-Service-Name": SERVICES.PAYMENT.name },
    }),

  updatePaymentStatus: (stripeSessionId: string, isPaid: boolean) =>
    axiosInstance.post(
      `${SERVICES.PAYMENT.url}/payment/update/${stripeSessionId}/${isPaid}`,
      {},
      {
        headers: { "X-Service-Name": SERVICES.PAYMENT.name },
      }
    ),

  checkHealth: () =>
    axiosInstance.get(`${SERVICES.PAYMENT.url}/health`, {
      headers: { "X-Service-Name": SERVICES.PAYMENT.name },
    }),

  simulateWebhook: (paymentIntentId: string, eventType: string = "payment_intent.succeeded") => {
    const webhookPayload = {
      type: eventType,
      data: {
        object: {
          id: paymentIntentId,
          status: eventType === "payment_intent.succeeded" ? "succeeded" : "failed",
        },
      },
    };

    return axiosInstance.post(`${SERVICES.PAYMENT.url}/webhook`, webhookPayload, {
      headers: { "X-Service-Name": SERVICES.PAYMENT.name },
    });
  },
};
