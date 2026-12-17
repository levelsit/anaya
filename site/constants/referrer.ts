export const SERVICES = [
    { id: "occupational_therapy", name: "Occupational Therapy" },
    { id: "speech_pathology", name: "Speech Pathology" },
    { id: "dietetics", name: "Dietetics" },
    { id: "exercise_physiology", name: "Exercise Physiology" },
    { id: "behaviour_support", name: "Behaviour Support" },
    { id: "physiotherapy", name: "Physiotherapy" },
    { id: "psychology", name: "Psychology" },
    { id: "podiatry", name: "Podiatry" },
    { id: "social_work", name: "Social Work" },
];

export const SAFETY_CONSIDERATIONS = [
    { id: "falls_risk", label: "Falls Risk" },
    { id: "pressure_injury_risk", label: "Pressure Injury Risk" },
    { id: "swallowing_risk", label: "Swallowing Risk" },
    { id: "behavioural_risks", label: "Behavioural Risks" },
];

export const CONSENT_AUTHORITY_OPTIONS = [
    { value: "participant", label: "The participant (self)" },
    { value: "parent_guardian", label: "Parent/Guardian" },
    { value: "nominated_person", label: "Nominated Person" },
    { value: "referring_professional", label: "Referring Professional (with authority)" },
];

export const SERVICE_DELIVERY_MODES = [
    { value: "telehealth_only", label: "Telehealth Only" },
    { value: "in_person_only", label: "In-Person Only" },
    { value: "hybrid", label: "Hybrid (Mix of Both)" },
];



export function getServiceName(serviceId: string): string {
    return SERVICES.find(s => s.id === serviceId)?.name || serviceId;
}

export function getSafetyRiskLabel(riskId: string): string {
    return SAFETY_CONSIDERATIONS.find(r => r.id === riskId)?.label || riskId;
}

export function getConsentAuthorityLabel(value: string): string {
    return CONSENT_AUTHORITY_OPTIONS.find(o => o.value === value)?.label || value;
}

export function getDeliveryModeLabel(value: string): string {
    return SERVICE_DELIVERY_MODES.find(m => m.value === value)?.label || value;
}