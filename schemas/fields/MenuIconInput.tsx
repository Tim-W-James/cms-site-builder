import { Button, Flex } from "@sanity/ui";
import { type StringInputProps, set, unset } from "sanity";
import MenuIcon from "@/components/MenuIcon";
import { menuIcons } from "@/lib/menuIcons";

/** Shows each icon as a button; pressing the selected one clears it. */
const MenuIconInput = ({ value, onChange, readOnly }: StringInputProps) => (
  <Flex gap={1} wrap="wrap">
    {menuIcons.map((icon) => {
      const isSelected = icon.value === value;
      return (
        <Button
          aria-label={icon.title}
          aria-pressed={isSelected}
          disabled={readOnly}
          fontSize={3}
          icon={<MenuIcon name={icon.value} />}
          key={icon.value}
          mode={isSelected ? "default" : "bleed"}
          onClick={() => onChange(isSelected ? unset() : set(icon.value))}
          padding={2}
          title={icon.title}
          type="button"
        />
      );
    })}
  </Flex>
);
export default MenuIconInput;
