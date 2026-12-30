// Datumsfelder mit „today“ oder „today+1“ füllen und Tage in der Vergangenheit sperren
export default function searchbar(input) {
  const day = (plus) => {
    const d = new Date();
    d.setDate(d.getDate() + plus);
    // toISOString rechnet in UTC um und läge abends oder nachts einen Tag daneben
    return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  };
  input.min = day(0);
  if (!input.value) input.value = day(Number(input.dataset.today));
}
