import { FC, ChangeEvent } from "react";

interface InputFieldProps {
  label: string;
  placeholder?: string;
  value: string;
  type?: string;
  large?: boolean;
  onChange: (value: string) => void;
}

const InputField: FC<InputFieldProps> = ({
                                           label,
                                           placeholder = "",
                                           value,
                                           type = "text",
                                           large = false,
                                           onChange,
                                         }) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value);

  return (
    <div className="flex flex-col gap-2 w-full mt-2">
      <label className="text-sm font-medium text-gray-400">{label}</label>

      {large ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={5}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      )}
    </div>
  );
};

export default InputField;
