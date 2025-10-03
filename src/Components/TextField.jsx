import clsx from "clsx";

const TextField = ({
  placeholder,
  isInvalid,
  name,
  required,
  defaultValue,
  onChangeInput,
  value,
}) => {
  return (
    <div className="relative flex flex-1 items-center">
      {isInvalid && (
        <span className="text-body-l text-red absolute right-4">
          Can’t be empty
        </span>
      )}
      <input
        type="text"
        name={name}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        onChange={onChangeInput}
        className={clsx(
          "border-medium-grey/25 text-body-l w-full rounded-[4px] border py-2 pl-4",
          {
            "border-red pr-32": isInvalid,
            "pr-4": !isInvalid,
          },
        )}
      />
    </div>
  );
};

export default TextField;
