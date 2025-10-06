export function validatePatient(data: any) {
  if (!data.first_name || !data.last_name || !data.email) {
    return false;
  }
  return true;
}

export function validateAppointment(data: any) {
  if (!data.patientid || !data.date || !data.time || !data.reason) {
    return false;
  }
  return true;
}