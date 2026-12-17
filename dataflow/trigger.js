const triggerConfig = [
    { name: 'HEATER', nodes: ['Scada1', 'Scada2'], groups: ['system'], keys: ['on_off'] },
    { name: 'HEATERSV', nodes: ['System1', 'System2'], groups: ['heater'], keys: ['tempSV'] },
    { name: 'HEATERPV', nodes: ['System1', 'System2'], groups: ['heater'], keys: ['tempPV'] },
    { name: 'HEATERWIND', nodes: ['Scada1', 'Scada2'], groups: ['system'], keys: ['windInNeed'] },
    { name: 'VFD', nodes: ['Scada1', 'Scada2'], groups: ['vfd'], keys: ['f1', 'f2'] },
]

const asArray = (v) => (Array.isArray(v) ? v : [])

const makeTrigger = ({ name, ...config }) => {
    const nodes = asArray(config.nodes)
    if (nodes.length === 0) {
        throw new Error(`Trigger [${name}] 的 nodes 不能为空`)
    }
    const groups = asArray(config.groups)
    const keys = asArray(config.keys)

    return (data) => {
        if (!data || typeof data !== 'object') return false
        const nodeMatch = nodes.includes(data.node)
        const groupMatch = groups.length === 0 || groups.includes(data.group)
        const keysMatch = keys.length === 0
            || keys.some(k => data.values && Object.prototype.hasOwnProperty.call(data.values, k))
        return nodeMatch && groupMatch && keysMatch
    }
}

const triggers = {}
triggerConfig.forEach(cfg => { triggers[cfg.name] = makeTrigger(cfg) })

export const { HEATER, HEATERSV, HEATERPV, HEATERWIND, VFD } = triggers
