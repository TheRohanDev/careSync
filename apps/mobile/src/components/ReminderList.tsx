import React from "react";
import {
  Card as ComposeCard,
  Checkbox as ComposeCheckbox,
  Column as ComposeColumn,
  IconButton,
  ListItem as ComposeListItem,
  RNHostView,
  Row as ComposeRow,
  Spacer as ComposeSpacer,
  Text as ComposeText,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, padding } from "@expo/ui/jetpack-compose/modifiers";
import { Pencil, Trash2 } from "lucide-react-native";
import { Medication, getTypeIcon } from "@/constants/medications";

type ReminderListProps = {
  medications: Medication[];
  darkMode: boolean;
  onToggle: (id: string) => void;
  onEdit: (med: Medication) => void;
  onDelete: (id: string) => void;
};

export default function ReminderList({
  medications,
  darkMode,
  onToggle,
  onEdit,
  onDelete,
}: ReminderListProps) {
  const iconColor = darkMode ? "#E5E5E5" : "#262626";

  if (medications.length === 0) {
    return (
      <ComposeCard modifiers={[fillMaxWidth()]}>
        <ComposeColumn modifiers={[fillMaxWidth(), padding(20, 20, 20, 20)]}>
          <ComposeText style={{ typography: "titleMedium" }}>
            No reminders yet
          </ComposeText>
          <ComposeSpacer modifiers={[padding(0, 4, 0, 0)]} />
          <ComposeText style={{ typography: "bodyMedium" }}>
            Tap "Add reminder" to schedule your first dose.
          </ComposeText>
        </ComposeColumn>
      </ComposeCard>
    );
  }

  return (
    <ComposeCard modifiers={[fillMaxWidth()]}>
      <ComposeColumn modifiers={[fillMaxWidth()]}>
        {medications.map((med) => {
          const MedIcon = getTypeIcon(med.type);
          return (
            <ComposeListItem key={med.id} modifiers={[fillMaxWidth()]}>
              <ComposeListItem.LeadingContent>
                <ComposeRow>
                  <ComposeCheckbox
                    value={med.taken}
                    onCheckedChange={() => onToggle(med.id)}
                  />
                  <ComposeSpacer modifiers={[padding(4, 0, 0, 0)]} />
                  <RNHostView matchContents>
                    <MedIcon size={20} color={iconColor} />
                  </RNHostView>
                </ComposeRow>
              </ComposeListItem.LeadingContent>
              <ComposeListItem.HeadlineContent>
                <ComposeText style={{ typography: "titleSmall" }}>
                  {med.name}
                </ComposeText>
              </ComposeListItem.HeadlineContent>
              <ComposeListItem.SupportingContent>
                <ComposeText style={{ typography: "bodySmall" }}>
                  {`${med.dosageAmount} ${med.dosageUnit} · ${med.type}${med.mealTiming ? ` · ${med.mealTiming}` : ""}\n${med.scheduleTimes?.length ? med.scheduleTimes.join(" · ") : med.timeLabel} · ${med.repeat === "Selected days" && med.selectedDays?.length ? med.selectedDays.join(", ") : med.repeat}`}
                </ComposeText>
              </ComposeListItem.SupportingContent>
              <ComposeListItem.TrailingContent>
                <ComposeRow>
                  <IconButton onClick={() => onEdit(med)}>
                    <RNHostView matchContents>
                      <Pencil size={18} color={iconColor} />
                    </RNHostView>
                  </IconButton>
                  <IconButton onClick={() => onDelete(med.id)}>
                    <RNHostView matchContents>
                      <Trash2 size={18} color={iconColor} />
                    </RNHostView>
                  </IconButton>
                </ComposeRow>
              </ComposeListItem.TrailingContent>
            </ComposeListItem>
          );
        })}
      </ComposeColumn>
    </ComposeCard>
  );
}
