export type MeasureUnit = "Metros" | "Centimetros";

const metersPerUnit: Record<MeasureUnit, number> = {
    Metros: 1,
    Centimetros: 0.01,
};

// arredonda para o próximo metro inteiro; toFixed remove ruído de float (ex.: 1.9999999)
export function roundUpMeasure(value: number, unit: MeasureUnit) {
    return Math.ceil(Number((value * metersPerUnit[unit]).toFixed(2)));
}

export function getPoolMetrics(
    width: number,
    height: number,
    gap: number,
    unit: MeasureUnit,
) {
    // shortcut: área retangular; oval/rim/L/U seguem usando a caixa delimitadora até haver fórmula própria
    const unitPerMeter = unit === "Metros" ? 1 : 100;
    const w = roundUpMeasure(width, unit) * unitPerMeter;
    const h = roundUpMeasure(height, unit) * unitPerMeter;
    return {
        width: w,
        height: h,
        area: w * h,
        fence: 2 * (w + 2 * gap) + 2 * (h + 2 * gap),
    };
}
