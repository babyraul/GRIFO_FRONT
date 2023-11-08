import { io } from 'socket.io-client';
import Noty from "noty";
import "../../node_modules/noty/lib/noty.css";
import "../../node_modules/noty/lib/themes/bootstrap-v4.css";

export const KILOGRAMO_UNIT_DESCRIPTION = "KILOGRAMO"

function notificar(type, message) {
    new Noty({
        type,
        theme: "bootstrap-v4",
        layout: "topCenter",
        text: message,
        timeout: 1500
    }).show();
}

let instance;

let sourceIsRunning = false;
let scaleEnabled = false;
let scaleStatus = "NOT_READY";

class Listener {
    constructor() {
        if (instance) {
            throw new Error("Only a single instance of this listener is allowed.")
        }

        this.subscribers = [];

        try {
            this.emitter = io('http://mifacturaperu.local:3000');

            this.emitter.on('connection_status', (msg) => {
                if (msg === 'RUNNING') {
                    sourceIsRunning = true;
                }

                this.onChangeAvailability();
            });

            this.emitter.on('scale_enabled', (msg) => {
                scaleEnabled = !!(+msg)
            })

            this.emitter.on('scale_status', (msg) => {
                scaleStatus = msg;
                this.notifyScaleStatus();
            })

            this.emitter.on('connect_error', (error) => {
                sourceIsRunning = false;
                this.onChangeAvailability();
                this.emitter.close();
                console.warn(error);
            });

            this.emitter.on('weight_req', (msg) => {
                if (msg === 'COMMAND_SENDED') {
                    notificar('info', "Coloque el producto encima de la balanza.")
                } else {
                    notificar('warning', "No se ha detectado un peso válido.")
                }
            });

            this.emitter.on('weight', this.onRecieveWeight.bind(this))
            this.emitter.on('code', this.onRecieveCode.bind(this))
        } catch (e) {
            console.warn(e);
        }

        instance = this;
    }

    addSubscriber(subscriber) {
        this.subscribers.push(subscriber);
    }

    sourceIsRunning() {
        return sourceIsRunning;
    }

    scaleEnabled() {
        return scaleEnabled;
    }

    notifyScaleStatus() {
        if (scaleEnabled) {
            notificar('success', "Balanza Magellan reconocida");
        } else {
            notificar('warning', "No se ha detectado ninguna balanza compatible.");
        }

        if (scaleStatus === "NOT_READY") {
            notificar('error', "La balanza no está lista para su uso.")
        } else if (scaleStatus === "TRANSIENT_WEIGHT") {
            notificar('warning', "Asegurese de que este colocado correctamente el producto.")
        } else if (scaleStatus === "TOO_HEAVY") {
            notificar('error', "El producto sobre pasa el limitie de peso permitido.")
        } else if (scaleStatus === "ZERO") {
            notificar('success', "Listo para pesar el producto.")
        } else if (scaleStatus === "ZERO") {
            notificar('warning', "Retire el producto actual para cotinuar.")
        }
    }

    onChangeAvailability() {
        this.subscribers.forEach((s) => {
            if ('onMagellanChangeAvailability' in s) {
                s.onMagellanChangeAvailability(sourceIsRunning);
            }
        })
    }

    onRecieveWeight(weight) {
        this.subscribers.forEach((s) => {
            if ('onRecieveWeight' in s) {
                s.onRecieveWeight(weight);
            }
        })
    }
    
    onRecieveCode(code) {
        this.subscribers.forEach((s) => {
            if ('onRecieveCode' in s) {
                s.onRecieveCode(code);
            }
        })
    }

    requestWeight() {
        this.notifyScaleStatus();
        this.emitter.emit('weight_req');
    }
}

const singletonListener = Object.freeze(new Listener());

export default singletonListener;
