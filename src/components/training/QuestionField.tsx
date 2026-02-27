'use client';

interface QuestionFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  minLength: number;
}

export function QuestionField({ label, placeholder, value, onChange, minLength }: QuestionFieldProps) {
  const isShort = value.length > 0 && value.length < minLength;

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-bold text-gray-800">
        {label}
      </label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className={`w-full px-3 py-2.5 border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 transition-colors ${
          isShort
            ? 'border-red-300 focus:ring-red-200'
            : 'border-gray-200 focus:ring-blue-200 focus:border-blue-400'
        }`}
      />
      <div className="flex justify-between text-xs">
        {isShort ? (
          <span className="text-red-500">
            {minLength}文字以上で入力してください
          </span>
        ) : (
          <span />
        )}
        <span className="text-gray-400">{value.length}文字</span>
      </div>
    </div>
  );
}
