import React, { useState } from "react";
import {
  BasicAlertDialog,
  Card as ComposeCard,
  Column as ComposeColumn,
  IconButton,
  ListItem as ComposeListItem,
  RadioButton,
  RNHostView,
  Row as ComposeRow,
  Spacer as ComposeSpacer,
  Text as ComposeText,
} from "@expo/ui/jetpack-compose";
import { clickable, fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import { ChevronRight, Play } from "lucide-react-native";
import { getThemeColors } from "@/constants/theme";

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
  const [visible, setVisible] = useState(false);
  const colors = getThemeColors(darkMode);

  const close = () => setVisible(false);

  return (
    <>
      <ComposeListItem
        modifiers={[fillMaxWidth(), clickable(() => setVisible(true))]}
      >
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
          <IconButton onClick={() => setVisible(true)}>
            <RNHostView matchContents>
              <ChevronRight size={18} color={colors.muted} />
            </RNHostView>
          </IconButton>
        </ComposeListItem.TrailingContent>
      </ComposeListItem>

      {visible && (
        <BasicAlertDialog
          onDismissRequest={close}
          properties={{ dismissOnBackPress: true, dismissOnClickOutside: true }}
        >
          <ComposeCard modifiers={[fillMaxWidth()]}>
            <ComposeColumn modifiers={[fillMaxWidth(), padding(16, 16, 16, 16)]}>
              <ComposeText style={{ typography: "titleMedium" }}>
                {label}
              </ComposeText>
              <ComposeSpacer modifiers={[padding(0, 8, 0, 0)]} />
              {options.map((option) => {
                const isSelected = option === selected;
                const handlePick = () => {
                  onSelect(option);
                  close();
                };
                return (
                  <ComposeRow
                    key={option}
                    verticalAlignment="center"
                    modifiers={[
                      fillMaxWidth(),
                      clickable(handlePick),
                      padding(0, 4, 0, 4),
                    ]}
                  >
                    <RadioButton selected={isSelected} onClick={handlePick} />
                    <ComposeSpacer modifiers={[padding(4, 0, 0, 0)]} />
                    <ComposeText style={{ typography: "bodyLarge" }}>
                      {option}
                    </ComposeText>
                    {onPreview && (
                      <IconButton onClick={() => onPreview(option)}>
                        <RNHostView matchContents>
                          <Play size={16} color={colors.primary} />
                        </RNHostView>
                      </IconButton>
                    )}
                  </ComposeRow>
                );
              })}
            </ComposeColumn>
          </ComposeCard>
        </BasicAlertDialog>
      )}
    </>
  );
}
