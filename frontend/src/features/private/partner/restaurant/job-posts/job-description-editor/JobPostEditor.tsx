import { useState } from "react";

import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignJustifyIcon from "@mui/icons-material/FormatAlignJustify";
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";
import { Box } from "@mui/material";
import CharacterCount from "@tiptap/extension-character-count";
import TextAlign from "@tiptap/extension-text-align";
import StarterKit from "@tiptap/starter-kit";
import {
  MenuButtonBold,
  MenuButtonBulletedList,
  MenuButtonEditLink,
  MenuButtonItalic,
  MenuButtonOrderedList,
  MenuButtonRedo,
  MenuButtonUndo,
  MenuControlsContainer,
  MenuDivider,
  MenuSelectHeading,
  MenuSelectTextAlign,
  RichTextEditor,
} from "mui-tiptap";
import { FieldValues, Path, UseFormSetValue } from "react-hook-form";
import { useTranslation } from "react-i18next";

import CharacterCountDisplay from "./CharacterCountDisplay";

type JobPostEditorProps<TForm extends FieldValues> = {
  value: string;
  descriptionError?: string;
  onChange: (value: string) => void;
  setValue: UseFormSetValue<TForm>;
};

export default function JobPostEditor<TForm extends FieldValues>({
  value,
  descriptionError,
  onChange,
  setValue,
}: JobPostEditorProps<TForm>) {
  const { t } = useTranslation();

  const [characterCount, setCharacterCount] = useState(0);

  return (
    <Box>
      <RichTextEditor
        editorProps={{
          attributes: {
            spellcheck: "false",
          },
        }}
        extensions={[
          StarterKit,
          TextAlign.configure({
            types: ["heading", "paragraph"],
            defaultAlignment: "left",
          }),
          CharacterCount.configure({ limit: 2000 }),
        ]}
        content={value}
        onUpdate={({ editor }) => {
          onChange(editor.getHTML());
          setValue(
            "description_text" as Path<TForm>,
            editor.getText().trim() as TForm[Path<TForm>],
          );
          setCharacterCount(editor.storage.characterCount.characters());
        }}
        renderControls={() => (
          <MenuControlsContainer>
            <MenuSelectHeading
              labels={{
                paragraph: t("partner.jobPosts.editor.paragraph"),
                heading1: t("partner.jobPosts.editor.heading1"),
                heading2: t("partner.jobPosts.editor.heading2"),
                heading3: t("partner.jobPosts.editor.heading3"),
                heading4: t("partner.jobPosts.editor.heading4"),
                heading5: t("partner.jobPosts.editor.heading5"),
                heading6: t("partner.jobPosts.editor.heading6"),
                empty: t("partner.jobPosts.editor.changeTo"),
              }}
            />

            <MenuDivider />

            <MenuButtonBold tooltipLabel={t("partner.jobPosts.editor.bold")} />
            <MenuButtonItalic
              tooltipLabel={t("partner.jobPosts.editor.italic")}
            />

            <MenuDivider />

            <MenuButtonEditLink
              tooltipLabel={t("partner.jobPosts.editor.link")}
            />

            <MenuDivider />

            <MenuSelectTextAlign
              options={[
                {
                  value: "left",
                  label: t("partner.jobPosts.editor.alignLeft"),
                  shortcutKeys: ["mod", "Shift", "L"],
                  IconComponent: FormatAlignLeftIcon,
                },
                {
                  value: "center",
                  label: t("partner.jobPosts.editor.alignCenter"),
                  shortcutKeys: ["mod", "Shift", "E"],
                  IconComponent: FormatAlignCenterIcon,
                },
                {
                  value: "right",
                  label: t("partner.jobPosts.editor.alignRight"),
                  shortcutKeys: ["mod", "Shift", "R"],
                  IconComponent: FormatAlignRightIcon,
                },
                {
                  value: "justify",
                  label: t("partner.jobPosts.editor.alignJustify"),
                  shortcutKeys: ["mod", "Shift", "J"],
                  IconComponent: FormatAlignJustifyIcon,
                },
              ]}
            />

            <MenuDivider />

            <MenuButtonOrderedList
              tooltipLabel={t("partner.jobPosts.editor.orderedList")}
            />
            <MenuButtonBulletedList
              tooltipLabel={t("partner.jobPosts.editor.bulletedList")}
            />

            <MenuDivider />

            <MenuButtonUndo tooltipLabel={t("partner.jobPosts.editor.undo")} />
            <MenuButtonRedo tooltipLabel={t("partner.jobPosts.editor.redo")} />
          </MenuControlsContainer>
        )}
      />

      <CharacterCountDisplay
        descriptionError={descriptionError}
        characterCount={characterCount}
      />
    </Box>
  );
}
