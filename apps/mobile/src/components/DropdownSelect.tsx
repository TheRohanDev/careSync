import React, { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuItem,
  IconButton,
  ListItem as ComposeListItem,
  RNHostView,
  Text as ComposeText,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth } from "@expo/ui/jetpack-compose/modifiers";
import { ChevronDown, Play } from "lucide-react-native";

type DropdownSelectProps<T extends string> = {
  label: string;
  options: readonly T[];
  selected: T;
  darkMode: boolean;
  onSelect: (value: T) => void;
  onPreview?: (value: T) => void;
};

export default function DropdownSelect<T extends string>({
  label,
  options,
  selected,
  darkMode,
  onSelect,
  onPreview,
}: DropdownSelectProps<T>) {
  const [expanded, setExpanded] = useState(false);
  const iconColor = darkMode ? "#E5E5E5" : "#262626";

  return (
    <DropdownMenu
      expanded={expanded}
      onDismissRequest={() => setExpanded(false)}
      modifiers={[fillMaxWidth()]}
    >
      <DropdownMenu.Trigger>
        <ComposeListItem modifiers={[fillMaxWidth()]}>
          <ComposeListItem.HeadlineContent>
            <ComposeText style={{ typography: "titleSmall" }}>
              {label}
            </ComposeText>
          </ComposeListItem.HeadlineContent>
          <ComposeListItem.SupportingContent>
            <ComposeText style={{ typography: "bodySmall" }}>
              {selected}
            </ComposeText>
          </ComposeListItem.SupportingContent>
          <ComposeListItem.TrailingContent>
            <IconButton onClick={() => setExpanded(true)}>
              <RNHostView matchContents>
                <ChevronDown size={18} color={iconColor} />
              </RNHostView>
            </IconButton>
          </ComposeListItem.TrailingContent>
        </ComposeListItem>
      </DropdownMenu.Trigger>
      <DropdownMenu.Items>
        {options.map((option) => (
          <DropdownMenuItem
            key={option}
            onClick={() => {
              onSelect(option);
              setExpanded(false);
            }}
          >
            <DropdownMenuItem.Text>
              <ComposeText>
                {option === selected ? `${option} ✓` : option}
              </ComposeText>
            </DropdownMenuItem.Text>
            {onPreview && (
              <DropdownMenuItem.TrailingIcon>
                <IconButton onClick={() => onPreview(option)}>
                  <RNHostView matchContents>
                    <Play size={16} color={iconColor} />
                  </RNHostView>
                </IconButton>
              </DropdownMenuItem.TrailingIcon>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenu.Items>
    </DropdownMenu>
  );
}
