// Invented business and invented facts.
const KB = [
  { title: 'Opening hours', keywords: 'open close hours time saturday sunday ώρες ωράριο', answer: 'Monday to Friday 09:00-18:00, Saturday 10:00-14:00. Closed on Sunday.' },
  { title: 'Prices', keywords: 'price prices cost service τιμή τιμές κόστος', answer: 'A basic service is €40 and a full service is €90.' },
  { title: 'Cancellation', keywords: 'cancel cancellation reschedule change booking ακύρωση αλλαγή', answer: 'Changes are free up to 24 hours before the appointment.' },
  { title: 'Location', keywords: 'where address location parking διεύθυνση πού', answer: '1 Example Street. Parking is available behind the building.' }
];
if (typeof module !== 'undefined') module.exports = KB;
