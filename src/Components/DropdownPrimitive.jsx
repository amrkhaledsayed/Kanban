import { DropdownMenu } from "radix-ui";
import clsx from "clsx";

/**
 * @param {Object} props
 * @param {Function} props.triggerComponent
 * @param {Object} props.items
 * @param {string} props.items.label
 * @param {Function} props.items.onClick
 * @returns {JSX.Element}
 */

const DropdownMenuDemo = ({ triggerComponent, items }) => {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        {triggerComponent && triggerComponent()}
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade data-[side=right]:animate-slideLeftAndFade data-[side=top]:animate-slideDownAndFade min-w-[220px] rounded-md bg-white shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),_0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)] will-change-[opacity,transform]"
          sideOffset={5}
        >
          {items &&
            Object.keys(items).map((item) => (
              <DropdownMenu.Item
                className={clsx(
                  "group text-violet11 data-[highlighted]:bg-violet9 data-[disabled]:text-mauve8 data-[highlighted]:text-violet1 relative flex h-[35px] w-full items-center py-[.5rem] pr-[5px] pl-[25px] text-[13px] leading-none transition outline-none select-none hover:bg-gray-200 data-[disabled]:pointer-events-none",
                  {
                    "rounded-t-[3px]": items[item].text.includes("Edit"),
                    "text-red rounded-b-[3px]":
                      items[item].text.includes("Delete"),
                  },
                )}
                key={item}
                onClick={items[item].onClick}
              >
                {items[item].label}
              </DropdownMenu.Item>
            ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

export default DropdownMenuDemo;
