import { HEATER } from './trigger.js'
import { mqttPublish, reqWrite } from '../mqtt/mqtt.js'
import { msgMaker } from '../mqtt/msgMaker.js'


function setHeater(data) {
    if (!HEATER(data)) {
        let node = data.node

        console.log(node)

        let msg = { 
            node: '', 
            group: 'heater', 
            tag: 'on_off', 
            value: 0
        }

        if (node === 'Scada1') {
            msg.node = 'System1'
            msg.value = data.values.on_off - 2

            console.log(msg)
            const message = msgMaker(msg)
            mqttPublish(reqWrite, JSON.stringify(message))
        }

        if (node === 'Scada2') {
            msg.node = 'System2'
            msg.value = data.values.on_off - 2

            console.log(msg)
            const message = msgMaker(msg)
            mqttPublish(reqWrite, JSON.stringify(message))
        }
    }
}

export { setHeater }