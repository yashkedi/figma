import { useState } from 'react';

interface CourseNameInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function CourseNameInput({ 
  placeholder = "Course Name", 
  value: controlledValue,
  onChange 
}: CourseNameInputProps) {
  const [internalValue, setInternalValue] = useState('');
  
  const value = controlledValue !== undefined ? controlledValue : internalValue;
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (controlledValue === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  return (
    <div className="bg-white/20 backdrop-blur-md relative rounded-[11px] shadow-[3px_4px_10px_0px_rgba(0,0,0,0.16)] w-full h-[60px] border border-white/30">
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="absolute font-['Helvetica:Regular',sans-serif] leading-[normal] left-[15px] not-italic text-[#999796] text-[24px] top-[17px] w-[calc(100%-30px)] bg-transparent border-none outline-none placeholder:text-[#999796]"
      />
    </div>
  );
}
