export interface Recommendation {
  irrigationStatus: string
  irrigationMessage: string
  fertilizerType: string
  fertilizerMessage: string
  soilCondition: string
}

export function getRecommendation(
  moisture: number,
  temperature: number,
  humidity: number,
  cropName: string,
  cropDay: number
): Recommendation {

  // Irrigation logic
  let irrigationStatus: string
  let irrigationMessage: string

  if (moisture < 20) {
    irrigationStatus = 'needed'
    irrigationMessage = `Critical: Soil moisture is very low at ${moisture}%. Irrigate immediately to prevent crop stress and yield loss.`
  } else if (moisture < 30) {
    irrigationStatus = 'needed'
    irrigationMessage = `Soil moisture is low at ${moisture}%. Light irrigation recommended within 24 hours.`
  } else if (moisture <= 60) {
    irrigationStatus = 'optimal'
    irrigationMessage = `Soil moisture is optimal at ${moisture}%. No irrigation needed. Monitor daily.`
  } else if (moisture <= 75) {
    irrigationStatus = 'avoid'
    irrigationMessage = `Soil moisture is high at ${moisture}%. Avoid irrigation for next 2-3 days.`
  } else {
    irrigationStatus = 'avoid'
    irrigationMessage = `Soil is waterlogged at ${moisture}%. Stop irrigation immediately — risk of root rot.`
  }

  // Soil condition
  const soilCondition: string = moisture < 30 ? 'Dry' : moisture <= 60 ? 'Optimal' : 'Wet'

  // Fertilizer logic
  let fertilizerType: string
  let fertilizerMessage: string

  if (cropDay >= 0 && cropDay <= 15) {
    fertilizerType = 'NPK'
    fertilizerMessage = `${cropName} is in germination stage (Day ${cropDay}). Apply NPK (10:26:26) at 50kg/hectare to support root development and early growth.`
  } else if (cropDay > 15 && cropDay <= 35) {
    fertilizerType = 'Urea'
    fertilizerMessage = `${cropName} is in vegetative stage (Day ${cropDay}). Apply Urea (46% N) at 40kg/hectare to boost leaf and stem growth.`
  } else if (cropDay > 35 && cropDay <= 55) {
    fertilizerType = 'Potassium'
    fertilizerMessage = `${cropName} is in flowering stage (Day ${cropDay}). Apply Potassium (MOP) at 30kg/hectare to improve flower and fruit development.`
  } else if (cropDay > 55 && cropDay <= 80) {
    fertilizerType = 'Phosphorus'
    fertilizerMessage = `${cropName} is in grain filling stage (Day ${cropDay}). Apply SSP (Single Super Phosphate) at 25kg/hectare for strong grain development.`
  } else {
    fertilizerType = 'None'
    fertilizerMessage = `${cropName} is approaching maturity (Day ${cropDay}). No fertilizer needed — focus on irrigation management and pest monitoring.`
  }

  // Temperature warning
  let tempWarning = ''
  if (temperature > 35) {
    tempWarning = ` Warning: High temperature (${temperature}°C) detected — increase irrigation frequency.`
  } else if (temperature < 15) {
    tempWarning = ` Warning: Low temperature (${temperature}°C) detected — protect crops from frost.`
  }

  // Humidity warning
  let humidityWarning = ''
  if (humidity > 80) {
    humidityWarning = ` High humidity (${humidity}%) — watch for fungal diseases.`
  } else if (humidity < 40) {
    humidityWarning = ` Low humidity (${humidity}%) — consider mulching to retain soil moisture.`
  }

  // Append warnings
  irrigationMessage = irrigationMessage + tempWarning + humidityWarning

  return {
    irrigationStatus,
    irrigationMessage,
    fertilizerType,
    fertilizerMessage,
    soilCondition,
  }
}