"use client";

import { Button } from "@/components/ui/button";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";

import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Link as LinkIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from "lucide-react";
import { useFormContext } from "react-hook-form";
import { useEffect } from "react";
import { ProductFormInput } from "@/types/productFormT";


export default function TiptapEditor() {
  const { setValue , watch , formState : {errors} } = useFormContext<ProductFormInput>();

  const review = watch("review");  

  const reviewError = errors?.review?.message

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
      }),
      Underline,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),      
    ],
    onUpdate: ({ editor }) => {
      setValue("review", editor.getHTML());
    },
  });

  useEffect(() => {
    if (!editor) return;

    if (review !== editor.getHTML()) {
      editor.commands.setContent(review || "");
    }
  }, [editor, review]);

  if (!editor) return null;

  const setLink = () => {
    const previousUrl = editor.getAttributes("link").href;

    const url = window.prompt("لینک را وارد کنید", previousUrl);

    if (url === null) return;

    if (url === "") {
      editor.chain().focus().unsetLink().run();
      return;
    }

    editor.chain().focus().setLink({ href: url }).run();
  };

  return (
    <div className={`border ${reviewError ? "border-red-500 " : ""} rounded-lg overflow-hidden`}>      
      <div className="border-b p-2 flex flex-wrap gap-2 bg-muted/30">

        <Button
          type={"button"}
          size="icon"
          variant={editor.isActive("bold") ? "default" : "outline"}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant={editor.isActive("italic") ? "default" : "outline"}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant={editor.isActive("underline") ? "default" : "outline"}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant={
            editor.isActive("heading", { level: 1 })
              ? "default"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
        >
          <Heading1 />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant={
            editor.isActive("heading", { level: 2 })
              ? "default"
              : "outline"
          }
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          <Heading2 />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant={editor.isActive("bulletList") ? "default" : "outline"}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant={editor.isActive("orderedList") ? "default" : "outline"}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant={editor.isActive("blockquote") ? "default" : "outline"}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant={editor.isActive("link") ? "default" : "outline"}
          onClick={setLink}
        >
          <LinkIcon />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant="outline"
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
        >
          <AlignLeft />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant="outline"
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          <AlignCenter />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant="outline"
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
        >
          <AlignRight />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant="outline"
          onClick={() => editor.chain().focus().undo().run()}
        >
          <Undo />
        </Button>

        <Button
          type={"button"}
          size="icon"
          variant="outline"
          onClick={() => editor.chain().focus().redo().run()}
        >
          <Redo />
        </Button>
      </div>

      <EditorContent
        editor={editor}
        className="p-4 prose prose-sm max-w-none focus:outline-none"
      />
    </div>
  );
}