import {cfetch} from "../helpers/wrappers";

const CLIENT_ID = "889800381663683325069";
const CLIENT_SECRET = "NRoltApb0rdN7uukEQIVSWx9tmq3zNa72aJreUz6f8az";
//
// const baseConfiguration = {
//     headers: {
//         "Content-Type": "application/json",
//         "fp-flow-country": "pe",
//     },
// }


export default class FpayService {
// async authToken(bodyParams, queryParams = {}) {
    async authToken() {
        const configuration = {
            headers: {
                "Content-Type": "application/json",
                "fp-flow-country": "pe",
                "Authorization": `Basic ${CLIENT_ID}:${CLIENT_SECRET}`,
            },
            url: `https://psp-qa.fpayapp.com/sso/oauth2/v2/token`,
            body: JSON.stringify({grant_type: "client_credentials"}),
            method: "POST"
        }
        const response = await cfetch(configuration)
        return response ? response.access_token : ""
    }

    async intentionPay(token, items) {
        const configuration = {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
                "fp-flow-country": "pe",
            },
            url: `https://psp-qa.fpayapp.com/checkout/payments`,
            body: JSON.stringify(this.payBodyBuilder(items)),
            method: "POST"
        }
        const response = await cfetch(configuration)
        console.log({response})
        console.log({responseLINKS: response.links})
        return response ? this.getLinks(response.links) : ""

    }

    async getQR(token,url) {
        const configuration = {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json",
                "fp-flow-country": "pe",
            },
            method: "GET"
        }
        let qr = ""
        const response = await fetch(url,configuration).then((response) => qr = response.text())
        return qr
    }


    generateQuickGuid() {
        return Math.random().toString(36).substring(2, 15) +
            Math.random().toString(36).substring(2, 15);
    }

    payBodyBuilder(precio) {
        const itemsArray = [{
            sku: "CSDF1323",
            name: "CONSUMO",
            description: "ITEMS VARIOS",
            quantity: 1,
            price: precio,
            tax: 0,
            category: "111",
        }]
        const PAY_BODY = {
            intent: "sale",
            payment_method: "WALLET_QR",
            payer: {
                email: "clark.kent.1@gmail.com",
                full_name: "Clark Kent",
                country: "PE",
                document_number: "14785236",
                document_type: "DNI",
            },
            transaction: {
                merchant_unique_id: this.generateQuickGuid(),
                purchase_order: "1234567890",
                description: "Compra Falabella Ahumada",
                soft_descriptor: "WALLET-QR-PAYMENT",
                merchant_fantasy_name: "Falabella Ahumada",
                reconciliation_id: "unique_id",
                invoice_type: "BOLETA",
                terminal_id: "101",
                store_id: "101",
                channel: "WEB",
                on_behalf_of: "12345678",
                invoice_number: "15607881042363421",
                item_list: {
                    shipping_method: "DIGITAL",
                    items: itemsArray,
                    shipping_address: {
                        line1: "Dirección Sucursal Falabella Ahumada",
                        city: "Santiago",
                        country_code: "PE",
                        phone: "+56 9 8762 1244",
                        type: "HOME_OR_WORK",
                        recipient_name: "Jhon Doe Son",
                    },
                },
                amount: {
                    currency: "CLP",
                    total: 1500,
                    details: {
                        subtotal: 1500,
                        tax: 0,
                        shipping: 0,
                        shipping_discount: 0,
                    },
                },
                promotions: [
                    {
                        type: "CMR",
                        amount: 1000,
                        tax: 0,
                        subtotal: 0,
                        currency: "CLP",
                    },
                ],
                installments: {
                    installments_offer: ["1", "2", "3", "4"],
                    installments_without_interest: ["4"],
                    default_installment_number: "3",
                },
                deferred_info: {
                    deferred_months: ["4"],
                },
            },
            additional_attributes: {},
            redirect_urls: {
                return_url:
                    "http://www.conntesol.org/wp-content/uploads/2018/03/PaymentSuccessful-1.png",
                cancel_url: "http://www.sclance.com/pngs/error-png/error_png_451017.jpg",
            },
        }
        return PAY_BODY
    }

    getLinks(links){
        let listLinks = {}
        links.forEach(x => listLinks[x.rel] = x)
        return listLinks
    }

}