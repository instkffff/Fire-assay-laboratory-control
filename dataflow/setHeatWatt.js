import { HEATERSV, HEATERPV, HEATERWIND } from './trigger.js'
import { getValue } from '../sqlite/read.js'

import { mqttPublish, reqWrite } from '../mqtt/mqtt.js'
import { msgMaker } from '../mqtt/msgMaker.js'

// 加热器总功率
const heatWatt = 4500

function wattPercent(heatWatt, wind, tempAim, tempCur) {
    const tempDiff = tempAim - tempCur

    // 不需要加热，按业务下限 3% 输出
    if (tempDiff <= 0) {
        return 30
    }

    const outputWatt = wind * tempDiff * 0.335
    const percent = outputWatt / heatWatt * 1000

    // 限制在 3% ~ 100%，取整
    return Math.round(Math.min(Math.max(percent, 30), 1000))
}

function setHeatWatt(data) {

    if (HEATERSV(data) || HEATERPV(data) || HEATERWIND(data)) {

        let node = data.node

        console.log('setHeatWatt', node)

        let scada = ''
        
        if (node === 'System1') {
            scada = 'Scada1'
        } else if (node === 'System2') {
            scada = 'Scada2'
        }

        let tempPV = getValue(node, 'heater', 'tempPV')

        let tempSV = getValue(scada, 'system', 'tempSV')

        let wind = getValue(scada, 'system', 'windInNeed')

        console.log(wind, tempSV, tempPV)

        const percent = wattPercent(heatWatt, wind, tempSV, tempPV)

        console.log(percent)

        const msg = {
            node: node,
            group: 'heater',
            tag: 'PH',
            value: percent,
        }

        const message = msgMaker(msg)

        mqttPublish(reqWrite, JSON.stringify(message))
    }
}

export { setHeatWatt }