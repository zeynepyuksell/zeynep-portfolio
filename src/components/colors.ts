/**
 * Tailwind sınıfları derleme anında taranır; dinamik `bg-${x}` çalışmaz.
 * Bu yüzden renk → sınıf eşlemesi burada sabit duruyor.
 */
export const bgClass: Record<string, string> = {
  tomato: 'bg-tomato',
  fern: 'bg-fern',
  rose: 'bg-rose',
  sky: 'bg-sky',
  sun: 'bg-sun',
  grape: 'bg-grape',
  paper: 'bg-paper',
}

/** Renkli zemin üzerinde okunacak metin rengi */
export const onColor: Record<string, string> = {
  tomato: 'text-paper',
  fern: 'text-paper',
  rose: 'text-ink',
  sky: 'text-ink',
  sun: 'text-ink',
  grape: 'text-paper',
  paper: 'text-ink',
}
