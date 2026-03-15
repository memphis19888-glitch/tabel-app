import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Calendar as CalendarIcon, 
  Settings, 
  BarChart3, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Sun,
  Moon,
  Clock,
  Download,
  Upload,
  Coffee,
  Globe,
  CalendarDays,
  FileSpreadsheet
} from 'lucide-react';

const LANGUAGES = [
  { code: 'ru', name: 'Русский' },
  { code: 'uk', name: 'Українська' },
  { code: 'be', name: 'Беларуская' },
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'it', name: 'Italiano' },
  { code: 'pl', name: 'Polski' },
  { code: 'kk', name: 'Қазақша' }
];

const TRANSLATIONS = {
  ru: {
    title: 'Табель', calendar: 'Календарь', reports: 'Отчеты', settings: 'Настройки',
    day: 'Дневная', night: 'Ночная', custom: 'Свои часы', off: 'Выходной',
    days_min: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'], days_min_sun: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
    months: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    stat_days: 'Дней', stat_hours: 'Часов', stat_income: 'Доход',
    accrued: 'Начислено:', advances: 'Авансы:', to_pay: 'К выплате',
    export_xlsx: 'Экспорт (Excel)', import_xlsx: 'Импорт (Excel)',
    rate_day: 'Ставка (День)', rate_night: 'Ставка (Ночь)', rate_custom: 'Ставка (Свои)',
    lang: 'Язык интерфейса', event_color: 'Цвет события', hours: 'Часы', advance: 'Аванс', comment: 'Комментарий', save: 'Сохранить',
    enter_hours: 'Введите часы', currency: '₽', per_hour: '₽/ч', h_short: 'ч',
    owe_you: 'вам должны', you_owe: 'вы должны', def_shift: 'По умолч.', total_stats: 'Общая статистика',
    first_day: 'Первый день недели', monday: 'Понедельник', sunday: 'Воскресенье',
    report_period: 'Выбор периода', start_date: 'От', end_date: 'До', reset: 'Сбросить', import_error: 'Ошибка импорта',
    xlsx_date: 'Дата', xlsx_type: 'Тип', xlsx_hours: 'Часы', xlsx_advance: 'Аванс', xlsx_comment: 'Комментарий'
  },
  uk: {
    title: 'Табель', calendar: 'Календар', reports: 'Звіти', settings: 'Налаштування',
    day: 'Денна', night: 'Нічна', custom: 'Свої години', off: 'Вихідний',
    days_min: ['Пн', 'Вв', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'], days_min_sun: ['Нд', 'Пн', 'Вв', 'Ср', 'Чт', 'Пт', 'Сб'],
    months: ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'],
    stat_days: 'Днів', stat_hours: 'Годин', stat_income: 'Дохід',
    accrued: 'Нараховано:', advances: 'Аванси:', to_pay: 'До виплати',
    export_xlsx: 'Експорт (Excel)', import_xlsx: 'Імпорт (Excel)',
    rate_day: 'Ставка (Денна)', rate_night: 'Ставка (Нічна)', rate_custom: 'Ставка (Свої)',
    lang: 'Мова', event_color: 'Колір події', hours: 'Години', advance: 'Аванс', comment: 'Коментар', save: 'Зберегти',
    enter_hours: 'Введіть години', currency: '₴', per_hour: '₴/г', h_short: 'г',
    owe_you: 'вам винні', you_owe: 'ви винні', def_shift: 'За замовч.', total_stats: 'Загальна статистика',
    first_day: 'Перший день тижня', monday: 'Понеділок', sunday: 'Неділя',
    report_period: 'Вибір періоду', start_date: 'Від', end_date: 'До', reset: 'Скинути', import_error: 'Помилка імпорту',
    xlsx_date: 'Дата', xlsx_type: 'Тип', xlsx_hours: 'Години', xlsx_advance: 'Аванс', xlsx_comment: 'Коментар'
  },
  be: {
    title: 'Табель', calendar: 'Каляндар', reports: 'Справаздачы', settings: 'Налады',
    day: 'Дзённая', night: 'Начная', custom: 'Свае гадзіны', off: 'Выхадны',
    days_min: ['Пн', 'Аў', 'Ср', 'Чц', 'Пт', 'Сб', 'Нд'], days_min_sun: ['Нд', 'Пн', 'Аў', 'Ср', 'Чц', 'Пт', 'Сб'],
    months: ['Студзень', 'Люты', 'Сакавік', 'Красавік', 'Май', 'Чэрвень', 'Ліпень', 'Жнівень', 'Верасень', 'Кастрычнік', 'Лістапад', 'Снежань'],
    stat_days: 'Дзён', stat_hours: 'Гадзін', stat_income: 'Даход',
    accrued: 'Налічана:', advances: 'Авансы:', to_pay: 'Да выплаты',
    export_xlsx: 'Экспарт (Excel)', import_xlsx: 'Імпарт (Excel)',
    rate_day: 'Стаўка (Дзень)', rate_night: 'Стаўка (Ноч)', rate_custom: 'Стаўка (Свае)',
    lang: 'Мова', event_color: 'Колер падзеі', hours: 'Гадзіны', advance: 'Аванс', comment: 'Каментарый', save: 'Захаваць',
    enter_hours: 'Увядзіце гадзіны', currency: 'Br', per_hour: 'Br/г', h_short: 'г',
    owe_you: 'вам павінны', you_owe: 'вы павінны', def_shift: 'Па змаўч.', total_stats: 'Агульная статыстыка',
    first_day: 'Першы дзень тыдня', monday: 'Панядзелак', sunday: 'Нядзеля',
    report_period: 'Выбар перыяду', start_date: 'Ад', end_date: 'Да', reset: 'Скінуць', import_error: 'Памылка імпарту',
    xlsx_date: 'Дата', xlsx_type: 'Тып', xlsx_hours: 'Гадзіны', xlsx_advance: 'Аванс', xlsx_comment: 'Каментар'
  },
  en: {
    title: 'Timesheet', calendar: 'Calendar', reports: 'Reports', settings: 'Settings',
    day: 'Day', night: 'Night', custom: 'Custom', off: 'Day Off',
    days_min: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], days_min_sun: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    stat_days: 'Days', stat_hours: 'Hours', stat_income: 'Income',
    accrued: 'Accrued:', advances: 'Advances:', to_pay: 'To Pay',
    export_xlsx: 'Export (Excel)', import_xlsx: 'Import (Excel)',
    rate_day: 'Rate (Day)', rate_night: 'Rate (Night)', rate_custom: 'Rate (Custom)',
    lang: 'Language', event_color: 'Event Color', hours: 'Hours', advance: 'Advance', comment: 'Comment', save: 'Save',
    enter_hours: 'Enter hours', currency: '$', per_hour: '$/h', h_short: 'h',
    owe_you: 'owe you', you_owe: 'you owe', def_shift: 'Default', total_stats: 'Total Stats',
    first_day: 'First day of week', monday: 'Monday', sunday: 'Sunday',
    report_period: 'Report Period', start_date: 'From', end_date: 'To', reset: 'Reset', import_error: 'Import error',
    xlsx_date: 'Date', xlsx_type: 'Type', xlsx_hours: 'Hours', xlsx_advance: 'Advance', xlsx_comment: 'Comment'
  },
  de: {
    title: 'Arbeitszeit', calendar: 'Kalender', reports: 'Berichte', settings: 'Einst.',
    day: 'Tag', night: 'Nacht', custom: 'Benutzerdef.', off: 'Frei',
    days_min: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], days_min_sun: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
    months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    stat_days: 'Tage', stat_hours: 'Std.', stat_income: 'Einkommen',
    accrued: 'Verdient:', advances: 'Vorschuss:', to_pay: 'Auszahlung',
    export_xlsx: 'Export (Excel)', import_xlsx: 'Import (Excel)',
    rate_day: 'Satz (Tag)', rate_night: 'Satz (Nacht)', rate_custom: 'Satz (Eigene)',
    lang: 'Sprache', event_color: 'Farbe', hours: 'Stunden', advance: 'Vorschuss', comment: 'Kommentar', save: 'Speichern',
    enter_hours: 'Std. eingeben', currency: '€', per_hour: '€/h', h_short: 'h',
    owe_you: 'erhalten', you_owe: 'zu zahlen', def_shift: 'Standard', total_stats: 'Gesamtstatistik',
    first_day: 'Erster Wochentag', monday: 'Montag', sunday: 'Sonntag',
    report_period: 'Zeitraum', start_date: 'Von', end_date: 'Bis', reset: 'Zurücksetzen', import_error: 'Importfehler',
    xlsx_date: 'Datum', xlsx_type: 'Typ', xlsx_hours: 'Stunden', xlsx_advance: 'Vorschuss', xlsx_comment: 'Kommentar'
  },
  fr: {
    title: 'Pointage', calendar: 'Calendrier', reports: 'Rapports', settings: 'Param.',
    day: 'Jour', night: 'Nuit', custom: 'Perso', off: 'Repos',
    days_min: ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'], days_min_sun: ['Di', 'Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa'],
    months: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
    stat_days: 'Jours', stat_hours: 'Heures', stat_income: 'Revenu',
    accrued: 'Gagné:', advances: 'Avance:', to_pay: 'À Payer',
    export_xlsx: 'Exporter (Excel)', import_xlsx: 'Importer (Excel)',
    rate_day: 'Taux (Jour)', rate_night: 'Taux (Nuit)', rate_custom: 'Taux (Perso)',
    lang: 'Langue', event_color: 'Couleur', hours: 'Heures', advance: 'Avance', comment: 'Commentaire', save: 'Enregistrer',
    enter_hours: 'Saisir heures', currency: '€', per_hour: '€/h', h_short: 'h',
    owe_you: 'on vous doit', you_owe: 'vous devez', def_shift: 'Défaut', total_stats: 'Statistiques',
    first_day: 'Premier jour', monday: 'Lundi', sunday: 'Dimanche',
    report_period: 'Période', start_date: 'De', end_date: 'À', reset: 'Réinitialiser', import_error: 'Erreur import',
    xlsx_date: 'Date', xlsx_type: 'Type', xlsx_hours: 'Heures', xlsx_advance: 'Avance', xlsx_comment: 'Commentaire'
  },
  es: {
    title: 'Planilla', calendar: 'Calendario', reports: 'Informes', settings: 'Ajustes',
    day: 'Día', night: 'Noche', custom: 'Personal', off: 'Libre',
    days_min: ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'], days_min_sun: ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá'],
    months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
    stat_days: 'Días', stat_hours: 'Horas', stat_income: 'Ingresos',
    accrued: 'Acumulado:', advances: 'Anticipos:', to_pay: 'A Pagar',
    export_xlsx: 'Exportar (Excel)', import_xlsx: 'Importar (Excel)',
    rate_day: 'Tarifa (Día)', rate_night: 'Tarifa (Noche)', rate_custom: 'Tarifa (Pers.)',
    lang: 'Idioma', event_color: 'Color', hours: 'Horas', advance: 'Anticipo', comment: 'Comentario', save: 'Guardar',
    enter_hours: 'Ingresar horas', currency: '€', per_hour: '€/h', h_short: 'h',
    owe_you: 'te deben', you_owe: 'debes', def_shift: 'Por def.', total_stats: 'Estadísticas',
    first_day: 'Primer día', monday: 'Lunes', sunday: 'Domingo',
    report_period: 'Período', start_date: 'De', end_date: 'A', reset: 'Restablecer', import_error: 'Error importar',
    xlsx_date: 'Fecha', xlsx_type: 'Tipo', xlsx_hours: 'Horas', xlsx_advance: 'Anticipo', xlsx_comment: 'Comentario'
  },
  it: {
    title: 'Presenze', calendar: 'Calendario', reports: 'Rapporti', settings: 'Impost.',
    day: 'Giorno', night: 'Notte', custom: 'Pers.', off: 'Libero',
    days_min: ['Lu', 'Ma', 'Me', 'Gi', 'Ve', 'Sa', 'Do'], days_min_sun: ['Do', 'Lu', 'Ma', 'Me', 'Gi', 'Ve', 'Sa'],
    months: ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'],
    stat_days: 'Giorni', stat_hours: 'Ore', stat_income: 'Entrate',
    accrued: 'Maturato:', advances: 'Anticipi:', to_pay: 'Da Pagare',
    export_xlsx: 'Esporta (Excel)', import_xlsx: 'Importa (Excel)',
    rate_day: 'Tariffa (Giorno)', rate_night: 'Tariffa (Notte)', rate_custom: 'Tariffa (Pers.)',
    lang: 'Lingua', event_color: 'Colore', hours: 'Ore', advance: 'Anticipo', comment: 'Commento', save: 'Salva',
    enter_hours: 'Inserisci ore', currency: '€', per_hour: '€/h', h_short: 'h',
    owe_you: 'ti devono', you_owe: 'devi', def_shift: 'Predef.', total_stats: 'Statistiche',
    first_day: 'Primo giorno', monday: 'Lunedì', sunday: 'Domenica',
    report_period: 'Periodo', start_date: 'Da', end_date: 'A', reset: 'Ripristina', import_error: 'Errore import',
    xlsx_date: 'Data', xlsx_type: 'Tipo', xlsx_hours: 'Ore', xlsx_advance: 'Anticipo', xlsx_comment: 'Commento'
  },
  pl: {
    title: 'Grafik', calendar: 'Kalendarz', reports: 'Raporty', settings: 'Ustawienia',
    day: 'Dzień', night: 'Noc', custom: 'Własne', off: 'Wolne',
    days_min: ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'], days_min_sun: ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So'],
    months: ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'],
    stat_days: 'Dni', stat_hours: 'Godzin', stat_income: 'Dochód',
    accrued: 'Naliczone:', advances: 'Zaliczki:', to_pay: 'Do wypłaty',
    export_xlsx: 'Eksport (Excel)', import_xlsx: 'Import (Excel)',
    rate_day: 'Stawka (Dzień)', rate_night: 'Stawka (Noc)', rate_custom: 'Stawka (Własne)',
    lang: 'Język', event_color: 'Kolor', hours: 'Godziny', advance: 'Zaliczka', comment: 'Komentarz', save: 'Zapisz',
    enter_hours: 'Podaj godziny', currency: 'zł', per_hour: 'zł/h', h_short: 'h',
    owe_you: 'należy się', you_owe: 'jesteś winien', def_shift: 'Domyślne', total_stats: 'Statystyki',
    first_day: 'Pierwszy dzień', monday: 'Poniedziałek', sunday: 'Niedziela',
    report_period: 'Okres', start_date: 'Od', end_date: 'Do', reset: 'Resetuj', import_error: 'Błąd importu',
    xlsx_date: 'Data', xlsx_type: 'Typ', xlsx_hours: 'Godziny', xlsx_advance: 'Zaliczka', xlsx_comment: 'Komentarz'
  },
  kk: {
    title: 'Табель', calendar: 'Күнтізбе', reports: 'Есептер', settings: 'Баптаулар',
    day: 'Күндіз', night: 'Түн', custom: 'Өз сағ.', off: 'Демеліс',
    days_min: ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сн', 'Жк'], days_min_sun: ['Жк', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сн'],
    months: ['Қаңтар', 'Ақпан', 'Наурыз', 'Сәуір', 'Мамыр', 'Маусым', 'Шілде', 'Тамыз', 'Қыркүйек', 'Қазан', 'Қараша', 'Желтоқсан'],
    stat_days: 'Күн', stat_hours: 'Сағат', stat_income: 'Табыс',
    accrued: 'Есептелді:', advances: 'Аванстар:', to_pay: 'Төлеуге',
    export_xlsx: 'Экспорт (Excel)', import_xlsx: 'Импорт (Excel)',
    rate_day: 'Мөлш. (Күндіз)', rate_night: 'Мөлш. (Түн)', rate_custom: 'Мөлш. (Өз)',
    lang: 'Тіл', event_color: 'Түс', hours: 'Сағат', advance: 'Аванс', comment: 'Түсініктеме', save: 'Сақтау',
    enter_hours: 'Сағат енгізіңіз', currency: '₸', per_hour: '₸/с', h_short: 'с',
    owe_you: 'сізге қарыз', you_owe: 'сіз қарызсыз', def_shift: 'Әдепкі', total_stats: 'Жалпы стат.',
    first_day: 'Апта басы', monday: 'Дүйсенбі', sunday: 'Жексенбі',
    report_period: 'Кезең', start_date: 'Бастап', end_date: 'Дейін', reset: 'Қалпына келт.', import_error: 'Импорт қатесі',
    xlsx_date: 'Күні', xlsx_type: 'Түрі', xlsx_hours: 'Сағат', xlsx_advance: 'Аванс', xlsx_comment: 'Түсініктеме'
  }
};

const EVENT_COLORS = [
  { id: 'none', class: 'bg-transparent', border: 'border-gray-200 dark:border-gray-700' },
  { id: 'red', class: 'bg-red-500', border: 'border-red-500' },
  { id: 'blue', class: 'bg-blue-500', border: 'border-blue-500' },
  { id: 'green', class: 'bg-green-500', border: 'border-green-500' },
  { id: 'yellow', class: 'bg-yellow-400', border: 'border-yellow-400' },
  { id: 'purple', class: 'bg-purple-500', border: 'border-purple-500' },
];

const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();

export default function App() {
  const [activeTab, setActiveTab] = useState('calendar');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [reportDate, setReportDate] = useState(new Date());
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('ru');
  const [firstDayOfWeek, setFirstDayOfWeek] = useState('monday');
  
  const [shifts, setShifts] = useState({});
  const [dayRate, setDayRate] = useState(500);
  const [nightRate, setNightRate] = useState(600);
  const [customRate, setCustomRate] = useState(500);
  const [defaultShiftType, setDefaultShiftType] = useState('OFF');
  
  const [selectedDateStr, setSelectedDateStr] = useState(null);
  const [tempTypeId, setTempTypeId] = useState('OFF');
  const [customHours, setCustomHours] = useState('');
  const [advanceAmount, setAdvanceAmount] = useState('');
  const [eventColor, setEventColor] = useState('none');
  const [comment, setComment] = useState('');

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const fileInputRef = useRef(null);

  const t = TRANSLATIONS[language] || TRANSLATIONS.ru;

  // Динамическая загрузка библиотеки XLSX для экспорта/импорта
  useEffect(() => {
    if (!window.XLSX) {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const getFirstDayOfMonth = (year, month) => {
    let day = new Date(year, month, 1).getDay();
    if (firstDayOfWeek === 'monday') {
      return day === 0 ? 6 : day - 1; 
    }
    return day;
  };

  const formatDateStr = (year, month, day) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const shiftTypes = useMemo(() => ({
    DAY: { id: 'DAY', name: t.day, color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-300 dark:border-orange-800', icon: Sun },
    NIGHT: { id: 'NIGHT', name: t.night, color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800', icon: Moon },
    CUSTOM: { id: 'CUSTOM', name: t.custom, color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800', icon: Clock },
    OFF: { id: 'OFF', name: t.off, color: 'bg-gray-100 dark:bg-gray-800 text-gray-500 border-gray-300 dark:border-gray-700', icon: Coffee },
  }), [t]);

  useEffect(() => {
    const savedShifts = localStorage.getItem('workShifts');
    const savedDayRate = localStorage.getItem('dayRate');
    const savedNightRate = localStorage.getItem('nightRate');
    const savedCustomRate = localStorage.getItem('customRate');
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    const savedLanguage = localStorage.getItem('language');
    const savedDefaultShiftType = localStorage.getItem('defaultShiftType');
    const savedFirstDay = localStorage.getItem('firstDayOfWeek');
    
    if (savedShifts) setShifts(JSON.parse(savedShifts));
    if (savedDayRate) setDayRate(Number(savedDayRate));
    if (savedNightRate) setNightRate(Number(savedNightRate));
    if (savedCustomRate) setCustomRate(Number(savedCustomRate));
    if (savedLanguage && TRANSLATIONS[savedLanguage]) setLanguage(savedLanguage);
    if (savedDefaultShiftType) setDefaultShiftType(savedDefaultShiftType);
    if (savedFirstDay) setFirstDayOfWeek(savedFirstDay);
    setIsDarkMode(savedDarkMode);
  }, []);

  useEffect(() => {
    localStorage.setItem('workShifts', JSON.stringify(shifts));
    localStorage.setItem('dayRate', dayRate.toString());
    localStorage.setItem('nightRate', nightRate.toString());
    localStorage.setItem('customRate', customRate.toString());
    localStorage.setItem('language', language);
    localStorage.setItem('darkMode', isDarkMode.toString());
    localStorage.setItem('defaultShiftType', defaultShiftType);
    localStorage.setItem('firstDayOfWeek', firstDayOfWeek);
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [shifts, dayRate, nightRate, customRate, language, isDarkMode, defaultShiftType, firstDayOfWeek]);

  const handleDayClick = (day) => {
    const dateStr = formatDateStr(currentDate.getFullYear(), currentDate.getMonth(), day);
    const entry = shifts[dateStr] || {};
    const effectiveType = entry.type || defaultShiftType;
    
    setTempTypeId(effectiveType);
    setCustomHours(entry.hours && entry.hours !== 0 ? entry.hours.toString() : '');
    setAdvanceAmount(entry.advance && entry.advance !== 0 ? entry.advance.toString() : '');
    setEventColor(entry.eventColor || 'none');
    setComment(entry.comment || '');
    setSelectedDateStr(dateStr);
  };

  const handleTypeSelect = (id) => {
    setTempTypeId(id);
    if (id === 'OFF') setCustomHours('');
  };

  const handleDefaultTypeChange = (e) => {
    const newType = e.target.value;
    setDefaultShiftType(newType);
    setTempTypeId(newType);
    if (newType === 'OFF') setCustomHours('');
  };

  const handleInputFocus = (e) => {
    e.target.select();
  };

  const saveEntry = () => {
    const hours = parseFloat(customHours) || 0;
    const newShifts = { ...shifts };
    newShifts[selectedDateStr] = {
      type: tempTypeId,
      hours,
      advance: parseFloat(advanceAmount) || 0,
      eventColor,
      comment
    };
    setShifts(newShifts);
    setSelectedDateStr(null);
  };

  const getRate = (type) => {
    if (type === 'NIGHT') return nightRate;
    if (type === 'CUSTOM') return customRate;
    return dayRate;
  };

  const calcStats = (date, isCustomPeriod = false) => {
    let hours = 0, salary = 0, advance = 0, days = 0;
    const typeCounts = { DAY: 0, NIGHT: 0, CUSTOM: 0, OFF: 0 };
    
    const targetShifts = Object.entries(shifts);
    
    if (isCustomPeriod && startDate && endDate) {
      const s = new Date(startDate);
      const e = new Date(endDate);
      targetShifts.forEach(([d, entry]) => {
        const entryDate = new Date(d);
        if (entryDate >= s && entryDate <= e) {
          const rate = getRate(entry.type);
          salary += (entry.hours || 0) * rate;
          hours += entry.hours || 0;
          advance += entry.advance || 0;
          if (entry.type !== 'OFF') days++;
          if (typeCounts.hasOwnProperty(entry.type)) typeCounts[entry.type]++;
        }
      });
    } else {
      const prefix = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      targetShifts.forEach(([d, e]) => {
        if (d.startsWith(prefix)) {
          const rate = getRate(e.type);
          salary += (e.hours || 0) * rate;
          hours += e.hours || 0;
          advance += e.advance || 0;
          if (e.type !== 'OFF') days++;
          if (typeCounts.hasOwnProperty(e.type)) typeCounts[e.type]++;
        }
      });
    }
    return { hours, salary, advance, days, total: salary - advance, typeCounts };
  };

  // ЭКСПОРТ В XLSX через глобальный объект window.XLSX
  const handleExportXLSX = () => {
    if (!window.XLSX) return;
    
    const shiftData = Object.entries(shifts).map(([date, data]) => ({
      [t.xlsx_date]: date,
      [t.xlsx_type]: data.type,
      [t.xlsx_hours]: data.hours,
      [t.xlsx_advance]: data.advance,
      [t.xlsx_comment]: data.comment || ''
    }));

    const settingsData = [
      { Parameter: 'dayRate', Value: dayRate },
      { Parameter: 'nightRate', Value: nightRate },
      { Parameter: 'customRate', Value: customRate },
      { Parameter: 'language', Value: language },
      { Parameter: 'firstDayOfWeek', Value: firstDayOfWeek },
      { Parameter: 'defaultShiftType', Value: defaultShiftType },
      { Parameter: 'isDarkMode', Value: isDarkMode ? 1 : 0 }
    ];

    const wb = window.XLSX.utils.book_new();
    const wsShifts = window.XLSX.utils.json_to_sheet(shiftData);
    const wsSettings = window.XLSX.utils.json_to_sheet(settingsData);

    window.XLSX.utils.book_append_sheet(wb, wsShifts, "Shifts");
    window.XLSX.utils.book_append_sheet(wb, wsSettings, "Config");

    window.XLSX.writeFile(wb, `Timesheet_${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  // ИМПОРТ ИЗ XLSX
  const handleImportXLSX = (e) => {
    if (!window.XLSX) return;
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const dataArray = new Uint8Array(evt.target.result);
        const wb = window.XLSX.read(dataArray, { type: 'array' });

        const wsShifts = wb.Sheets["Shifts"];
        if (wsShifts) {
          const data = window.XLSX.utils.sheet_to_json(wsShifts);
          const newShifts = {};
          data.forEach(row => {
            const date = row[t.xlsx_date] || row['Date'] || row['Дата'] || row['Дата'] /* UK/BE */ || row['Datum'] || row['Fecha'] || row['Data'] || row['Күні'];
            if (date) {
              newShifts[date] = {
                type: row[t.xlsx_type] || row['Type'] || row['Тип'] || 'OFF',
                hours: parseFloat(row[t.xlsx_hours] || row['Hours'] || row['Часы'] || row['Години'] || row['Stunden'] || row['Heures'] || row['Horas'] || row['Ore'] || row['Сағат']) || 0,
                advance: parseFloat(row[t.xlsx_advance] || row['Advance'] || row['Аванс'] || row['Vorschuss'] || row['Anticipo'] || row['Zaliczka']) || 0,
                comment: row[t.xlsx_comment] || row['Comment'] || row['Комментарий'] || row['Коментар'] || row['Kommentar'] || row['Commentaire'] || row['Comentario'] || row['Түсініктеме'] || '',
                eventColor: 'none'
              };
            }
          });
          setShifts(newShifts);
        }

        const wsConfig = wb.Sheets["Config"];
        if (wsConfig) {
          const configData = window.XLSX.utils.sheet_to_json(wsConfig);
          configData.forEach(row => {
            const val = row.Value;
            switch(row.Parameter) {
              case 'dayRate': setDayRate(Number(val)); break;
              case 'nightRate': setNightRate(Number(val)); break;
              case 'customRate': setCustomRate(Number(val)); break;
              case 'language': if (TRANSLATIONS[val]) setLanguage(val); break;
              case 'firstDayOfWeek': setFirstDayOfWeek(val); break;
              case 'defaultShiftType': setDefaultShiftType(val); break;
              case 'isDarkMode': setIsDarkMode(val === 1 || val === true); break;
              default: break;
            }
          });
        }
      } catch (err) {
        console.error(err);
      }
    };
    reader.readAsArrayBuffer(file);
    e.target.value = '';
  };

  const currentStats = useMemo(() => calcStats(currentDate), [shifts, currentDate, dayRate, nightRate, customRate]);
  const isCustomActive = startDate && endDate;
  const reportStats = useMemo(() => calcStats(reportDate, isCustomActive), [shifts, reportDate, dayRate, nightRate, customRate, startDate, endDate, isCustomActive]);

  const isHoursValid = useMemo(() => {
    if (tempTypeId === 'OFF') return true;
    const h = parseFloat(customHours);
    return !isNaN(h) && h > 0;
  }, [tempTypeId, customHours]);

  return (
    <div className={`flex flex-col h-screen font-sans transition-colors duration-300 ${isDarkMode ? 'dark bg-gray-950 text-gray-100' : 'bg-gray-50 text-gray-900'} max-w-md mx-auto shadow-2xl relative overflow-hidden`}>
      <header className="bg-blue-600 dark:bg-blue-800 text-white p-4 shadow-md z-10 flex justify-between items-center">
        <h1 className="text-xl font-bold uppercase tracking-tight">{t.title}</h1>
        <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
          {isDarkMode ? <Sun size={20}/> : <Moon size={20}/>}
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-24">
        {activeTab === 'calendar' && (
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-center bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-2 border border-gray-100 dark:border-gray-800">
              <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))} className="p-2"><ChevronLeft/></button>
              <h2 className="font-bold text-lg text-center mx-2 leading-tight">{t.months[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
              <button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))} className="p-2"><ChevronRight/></button>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm p-3 border border-gray-100 dark:border-gray-800">
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {(firstDayOfWeek === 'monday' ? t.days_min : t.days_min_sun).map(d => (
                  <div key={d} className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth()) }).map((_, i) => <div key={i} className="h-12"/>)}
                {Array.from({ length: getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth()) }).map((_, i) => {
                  const day = i + 1;
                  const dStr = formatDateStr(currentDate.getFullYear(), currentDate.getMonth(), day);
                  const e = shifts[dStr];
                  const typeDef = e?.type ? shiftTypes[e.type] : null;
                  return (
                    <button key={day} onClick={() => handleDayClick(day)} className={`h-12 md:h-14 rounded-xl border relative flex flex-col items-center justify-center transition-all overflow-hidden ${typeDef ? typeDef.color : 'bg-gray-50 dark:bg-gray-800 border-transparent'}`}>
                      {e?.eventColor && e.eventColor !== 'none' && <div className={`absolute top-0 left-0 w-full h-1 ${EVENT_COLORS.find(c => c.id === e.eventColor)?.class}`} />}
                      <span className="text-sm font-semibold relative z-10">{day}</span>
                      {e?.type === 'OFF' && <Coffee size={24} className="absolute text-orange-400/60 dark:text-orange-300/40" />}
                      {e?.hours > 0 && <span className="text-[9px] opacity-70 font-bold relative z-10">{e.hours}{t.h_short}</span>}
                      {e?.advance > 0 && <div className="absolute bottom-0 left-0 w-full h-1 bg-red-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 grid grid-cols-3 gap-2 text-center">
              <div><div className="text-[10px] text-gray-400 uppercase truncate">{t.stat_days}</div><div className="font-bold text-blue-500">{currentStats.days}</div></div>
              <div className="border-x dark:border-gray-800"><div className="text-[10px] text-gray-400 uppercase truncate">{t.stat_hours}</div><div className="font-bold text-blue-500">{currentStats.hours}</div></div>
              <div><div className="text-[10px] text-gray-400 uppercase truncate">{t.stat_income}</div><div className="font-bold text-green-500">{currentStats.salary.toLocaleString()} {t.currency}</div></div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-center mb-4">
              <button disabled={isCustomActive} onClick={() => setReportDate(new Date(reportDate.getFullYear(), reportDate.getMonth() - 1, 1))} className={`p-2 bg-white dark:bg-gray-900 rounded-full shadow-sm ${isCustomActive ? 'opacity-30' : ''}`}><ChevronLeft size={20}/></button>
              <h2 className="text-xl font-bold text-center leading-tight mx-2">{isCustomActive ? t.report_period : `${t.months[reportDate.getMonth()]} ${reportDate.getFullYear()}`}</h2>
              <button disabled={isCustomActive} onClick={() => setReportDate(new Date(reportDate.getFullYear(), reportDate.getMonth() + 1, 1))} className={`p-2 bg-white dark:bg-gray-900 rounded-full shadow-sm ${isCustomActive ? 'opacity-30' : ''}`}><ChevronRight size={20}/></button>
            </div>

            <div className={`p-6 rounded-3xl shadow-lg flex flex-col items-center justify-center text-white ${reportStats.total >= 0 ? 'bg-green-600' : 'bg-red-600'}`}>
              <span className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">{t.to_pay}</span>
              <span className="text-4xl font-black">{reportStats.total.toLocaleString()} {t.currency}</span>
              <span className="text-xs font-bold mt-2 uppercase px-3 py-1 bg-white/20 rounded-full text-center">{reportStats.total >= 0 ? t.owe_you : t.you_owe}</span>
            </div>

            <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
              <h3 className="font-bold text-xs uppercase text-gray-400 tracking-wider">{t.total_stats}</h3>
              <div className="space-y-3">
                {reportStats.salary !== 0 && (
                  <div className="flex justify-between items-center"><span className="text-sm text-gray-500">{t.accrued}</span><span className="font-bold">{reportStats.salary.toLocaleString()} {t.currency}</span></div>
                )}
                {reportStats.advance !== 0 && (
                  <div className="flex justify-between items-center text-red-500"><span className="text-sm font-medium">{t.advances}</span><span className="font-bold">-{reportStats.advance.toLocaleString()} {t.currency}</span></div>
                )}
                {reportStats.days !== 0 && (
                  <div className="flex justify-between items-center border-t border-gray-50 dark:border-gray-800 pt-2"><span className="text-sm text-gray-500">{t.stat_days}</span><span className="font-bold">{reportStats.days}</span></div>
                )}
                {reportStats.hours !== 0 && (
                  <div className="flex justify-between items-center"><span className="text-sm text-gray-500">{t.stat_hours}</span><span className="font-bold">{reportStats.hours} {t.h_short}</span></div>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
               <button onClick={handleExportXLSX} className="bg-emerald-600 text-white p-4 rounded-2xl font-bold flex flex-col items-center justify-center gap-2 shadow-lg hover:bg-emerald-700 transition-colors">
                 <FileSpreadsheet size={24}/> 
                 <span className="text-[11px] text-center leading-tight">{t.export_xlsx}</span>
               </button>
               <label className="bg-amber-600 text-white p-4 rounded-2xl font-bold flex flex-col items-center justify-center gap-2 shadow-lg hover:bg-amber-700 transition-colors cursor-pointer">
                 <Upload size={24}/> 
                 <span className="text-[11px] text-center leading-tight">{t.import_xlsx}</span>
                 <input 
                   type="file" 
                   ref={fileInputRef} 
                   onChange={handleImportXLSX} 
                   accept=".xlsx, .xls" 
                   className="hidden" 
                 />
               </label>
            </div>

            <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
              <h3 className="font-bold text-xs uppercase text-gray-400 tracking-wider flex items-center gap-2"><CalendarIcon size={14}/> {t.report_period}</h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">{t.start_date}</label>
                  <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-800 p-2 rounded-xl text-sm font-bold outline-none" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">{t.end_date}</label>
                  <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-800 p-2 rounded-xl text-sm font-bold outline-none" />
                </div>
              </div>
              {(startDate || endDate) && (
                <button onClick={() => {setStartDate(''); setEndDate('');}} className="w-full text-[10px] font-bold uppercase text-blue-500 pt-2 underline">{t.reset}</button>
              )}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="p-4 space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-2"><Settings/> {t.settings}</h2>
            <div className="space-y-4">
              {[
                { label: t.rate_custom, val: customRate, set: setCustomRate, icon: Clock, color: 'text-emerald-500' },
                { label: t.rate_day, val: dayRate, set: setDayRate, icon: Sun, color: 'text-orange-500' },
                { label: t.rate_night, val: nightRate, set: setNightRate, icon: Moon, color: 'text-indigo-500' },
              ].map((rate, i) => (
                <div key={i} className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-2 mb-2">
                    <rate.icon size={16} className={rate.color}/>
                    <label className="text-[10px] font-bold text-gray-400 uppercase">{rate.label}</label>
                  </div>
                  <div className="flex items-center">
                    <input 
                      type="number" 
                      value={rate.val} 
                      onFocus={handleInputFocus}
                      onChange={e => rate.set(Number(e.target.value))} 
                      className="flex-1 bg-gray-50 dark:bg-gray-800 p-3 rounded-xl font-bold outline-none border-none" 
                    />
                    <span className="ml-3 font-bold text-gray-400 w-10 text-right">{t.per_hour}</span>
                  </div>
                </div>
              ))}

              <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2 mb-2">
                  <CalendarDays size={16} className="text-purple-500"/>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">{t.first_day}</label>
                </div>
                <select value={firstDayOfWeek} onChange={e => setFirstDayOfWeek(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-800 p-3 rounded-xl font-bold outline-none border-none appearance-none cursor-pointer">
                  <option value="monday">{t.monday}</option>
                  <option value="sunday">{t.sunday}</option>
                </select>
              </div>

              <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2 mb-2">
                  <Globe size={16} className="text-blue-500"/>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">{t.lang}</label>
                </div>
                <select value={language} onChange={e => setLanguage(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-800 p-3 rounded-xl font-bold outline-none border-none appearance-none cursor-pointer">
                  {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
                </select>
              </div>
            </div>
          </div>
        )}
      </main>

      {selectedDateStr && (
        <div className="absolute inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-gray-900 w-full max-w-md rounded-t-[2.5rem] p-6 shadow-2xl animate-in slide-in-from-bottom-full overflow-y-auto max-h-[92%]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">{selectedDateStr.split('-').reverse().join('.')}</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-800 p-1.5 px-3 rounded-2xl border border-gray-100 dark:border-gray-700">
                  <span className="text-[10px] text-gray-400 font-bold whitespace-nowrap">{t.def_shift}:</span>
                  <select 
                    value={defaultShiftType} 
                    onChange={handleDefaultTypeChange} 
                    className="text-xs bg-transparent font-bold outline-none text-blue-600 border-none cursor-pointer rounded-lg"
                  >
                    {Object.entries(shiftTypes).map(([id, type]) => <option key={id} value={id}>{type.name}</option>)}
                  </select>
                </div>
                <button onClick={() => setSelectedDateStr(null)} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:rotate-90 transition-transform"><X size={18}/></button>
              </div>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(shiftTypes).map(([id, type]) => (
                  <button key={id} onClick={() => handleTypeSelect(id)} className={`flex flex-col items-center justify-center p-4 rounded-[1.5rem] border-2 transition-all ${tempTypeId === id ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/40' : 'border-transparent bg-gray-50 dark:bg-gray-800'}`}>
                    <type.icon size={28} className={tempTypeId === id ? 'text-blue-500' : 'text-gray-400'}/>
                    <span className={`text-[11px] mt-2 font-bold uppercase tracking-tight text-center ${tempTypeId === id ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>{type.name}</span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className={`p-3 rounded-2xl transition-colors ${tempTypeId === 'OFF' ? 'bg-gray-100 dark:bg-gray-800/50 opacity-60' : 'bg-gray-50 dark:bg-gray-800'}`}>
                  <label className="text-[10px] font-bold text-gray-400 uppercase block truncate">{t.hours}</label>
                  <input 
                    type="number" 
                    disabled={tempTypeId === 'OFF'} 
                    value={customHours} 
                    onFocus={handleInputFocus}
                    onChange={e => setCustomHours(e.target.value)} 
                    className="w-full bg-transparent font-bold mt-1 outline-none text-xl" 
                    placeholder="0" 
                  />
                </div>
                <div className="bg-red-50 dark:bg-red-900/10 p-3 rounded-2xl border border-red-100 dark:border-red-900/20">
                  <label className="text-[10px] font-bold text-red-400 uppercase block truncate">{t.advance} {t.currency}</label>
                  <input 
                    type="number" 
                    value={advanceAmount} 
                    onFocus={handleInputFocus}
                    onChange={e => setAdvanceAmount(e.target.value)} 
                    className="w-full bg-transparent font-bold mt-1 outline-none text-xl text-red-600" 
                    placeholder="0" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-gray-400 uppercase">{t.event_color}</label>
                <div className="flex justify-between bg-gray-50 dark:bg-gray-800 p-3 rounded-2xl">
                  {EVENT_COLORS.map(c => <button key={c.id} onClick={() => setEventColor(c.id)} className={`w-8 h-8 rounded-full border-2 flex-shrink-0 ${c.class} ${c.border} ${eventColor === c.id ? 'ring-4 ring-blue-400/30 scale-110' : ''} transition-all`} />)}
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-2xl">
                 <label className="text-[10px] font-bold text-gray-400 uppercase block mb-1">{t.comment}</label>
                 <textarea value={comment} onChange={e => setComment(e.target.value)} className="w-full bg-transparent text-sm outline-none resize-none h-16" placeholder="..." />
              </div>

              <button 
                disabled={!isHoursValid}
                onClick={saveEntry} 
                className={`w-full py-5 rounded-2xl font-bold shadow-lg transition-all active:scale-95 flex items-center justify-center text-lg ${isHoursValid ? 'bg-blue-600 text-white shadow-blue-200 dark:shadow-none' : 'bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed'}`}
              >
                {isHoursValid ? t.save : t.enter_hours}
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="bg-white dark:bg-gray-900 border-t dark:border-gray-800 flex justify-around p-2 pb-8 absolute bottom-0 w-full z-10 shadow-lg">
        {[
          { id: 'calendar', icon: CalendarIcon, label: t.calendar },
          { id: 'reports', icon: BarChart3, label: t.reports },
          { id: 'settings', icon: Settings, label: t.settings },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center p-2 w-20 transition-all ${activeTab === tab.id ? 'text-blue-500 scale-110' : 'text-gray-400 opacity-60'}`}>
            <tab.icon size={22}/><span className="text-[10px] mt-1 font-bold uppercase truncate w-full text-center">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}