import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {

  paymentHandler: any = null;
  constructor() {}
  ngOnInit() {
    this.invokeStripe();
  }
  makePayment(amount: any) {
    const paymentHandler = (<any>window).StripeCheckout.configure({
      key: 'pk_test_51MbfHnSETTMREK2vQ981b0XZD6LNriLlhRh0mTEwXa2Z6jpDxWtzvzOkzhFkSXAfTyc7Dor3WMRXTY7NW3KU7Clm00dEcwYY5y',
      locale: 'auto',
      token: function (stripeToken: any) {
        console.log(stripeToken);
        alert('Stripe token generated!');
      },
    });
    paymentHandler.open({
      name: 'Positronx',
      description: '3 widgets',
      amount: amount * 100,
    });
  }
  invokeStripe() {
    if (!window.document.getElementById('stripe-script')) {
      const script = window.document.createElement('script');
      script.id = 'stripe-script';
      script.type = 'text/javascript';
      script.src = 'https://checkout.stripe.com/checkout.js';
      script.onload = () => {
        this.paymentHandler = (<any>window).StripeCheckout.configure({
          // key: 'pk_test_51H7bbSE2RcKvfXD4DZhu',
          key: 'pk_test_51MbfHnSETTMREK2vQ981b0XZD6LNriLlhRh0mTEwXa2Z6jpDxWtzvzOkzhFkSXAfTyc7Dor3WMRXTY7NW3KU7Clm00dEcwYY5y',
          locale: 'auto',
          token: function (stripeToken: any) {
            console.log(stripeToken);
            alert('Payment has been successfull!');
          },
        });
      };
      
      window.document.body.appendChild(script);
    }
  }
}

 