import { useState } from 'react';
import DatePicker from 'react-datepicker';
import { Calendar } from 'lucide-react';
import 'react-datepicker/dist/react-datepicker.css';

interface DateRangePickerProps {
  startDate: Date | null;
  endDate: Date | null;
  onStartDateChange: (date: Date | null) => void;
  onEndDateChange: (date: Date | null) => void;
  className?: string;
  placeholder?: string;
  showYearPicker?: boolean;
  minDate?: Date;
}

const DateRangePicker = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  className = '',
  placeholder = 'Sélectionner les dates',
  showYearPicker = true,
  minDate = new Date(),
}: DateRangePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleDateChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    onStartDateChange(start);
    onEndDateChange(end);
  };

  const formatDateRange = () => {
    if (startDate && endDate) {
      return `${startDate.toLocaleDateString('fr-FR')} - ${endDate.toLocaleDateString('fr-FR')}`;
    } else if (startDate) {
      return `${startDate.toLocaleDateString('fr-FR')} - ...`;
    }
    return placeholder;
  };

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-3 px-4 py-3 bg-white border-2 border-gray-200 rounded-2xl hover:border-primary-500 focus:border-primary-500 focus:outline-none transition-colors"
      >
        <Calendar size={20} className="text-primary-600 flex-shrink-0" />
        <span className={`text-sm flex-1 text-left ${startDate ? 'text-gray-900' : 'text-gray-500'}`}>
          {formatDateRange()}
        </span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-2 z-50 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4">
            <DatePicker
              selected={startDate}
              onChange={handleDateChange}
              startDate={startDate}
              endDate={endDate}
              selectsRange
              inline
              minDate={minDate}
              dateFormat="dd/MM/yyyy"
              showYearDropdown={showYearPicker}
              scrollableYearDropdown
              yearDropdownItemNumber={10}
              calendarClassName="custom-calendar"
            />
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onStartDateChange(null);
                  onEndDateChange(null);
                }}
                className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-medium transition-colors"
              >
                Réinitialiser
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-medium transition-colors"
              >
                Valider
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DateRangePicker;
