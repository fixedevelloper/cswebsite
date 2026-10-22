"use client";
import { useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";

// Éditeur de contenu d'article : sortie HTML dans un champ caché `name`, envoyé avec le formulaire
export default function RichTextEditor({ name = "content", initialHtml = "" }) {
    const [html, setHtml] = useState(initialHtml);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");

    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: false, HTMLAttributes: { rel: "noopener noreferrer" } } }),
            Image,
            Placeholder.configure({ placeholder: "Rédigez votre article…" }),
        ],
        content: initialHtml,
        editorProps: { attributes: { class: "adm-editor__content", "aria-label": "Contenu de l'article" } },
        onUpdate: ({ editor }) => setHtml(editor.isEmpty ? "" : editor.getHTML()),
    });

    if (!editor) return <div className="adm-editor adm-editor--loading">Chargement de l'éditeur…</div>;

    const btn = (label, action, active, title) => (
        <button type="button" onClick={action} className={active ? "is-active" : ""} title={title || label} aria-pressed={!!active}>
            {label}
        </button>
    );

    const setLink = () => {
        const previous = editor.getAttributes("link").href || "";
        const url = window.prompt("Adresse du lien (laisser vide pour retirer)", previous);
        if (url === null) return;
        if (url === "") return editor.chain().focus().extendMarkRange("link").unsetLink().run();
        editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    };

    const addImage = async (file) => {
        if (!file) return;
        setUploading(true);
        setError("");
        try {
            const body = new FormData();
            body.set("image", file);
            const res = await fetch("/admin/api/upload", { method: "POST", body });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(data.message || "Envoi de l'image impossible.");
            const alt = window.prompt("Texte alternatif de l'image (important pour le SEO)", "") ?? "";
            editor.chain().focus().setImage({ src: data.url, alt }).run();
        } catch (e) {
            setError(e.message);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="adm-editor">
            <div className="adm-editor__bar" role="toolbar" aria-label="Mise en forme">
                {btn("H2", () => editor.chain().focus().toggleHeading({ level: 2 }).run(), editor.isActive("heading", { level: 2 }), "Titre de section")}
                {btn("H3", () => editor.chain().focus().toggleHeading({ level: 3 }).run(), editor.isActive("heading", { level: 3 }), "Sous-titre")}
                {btn("G", () => editor.chain().focus().toggleBold().run(), editor.isActive("bold"), "Gras")}
                {btn("I", () => editor.chain().focus().toggleItalic().run(), editor.isActive("italic"), "Italique")}
                {btn("• Liste", () => editor.chain().focus().toggleBulletList().run(), editor.isActive("bulletList"))}
                {btn("1. Liste", () => editor.chain().focus().toggleOrderedList().run(), editor.isActive("orderedList"))}
                {btn("Citation", () => editor.chain().focus().toggleBlockquote().run(), editor.isActive("blockquote"))}
                {btn("Lien", setLink, editor.isActive("link"))}
                <label className={`adm-editor__file${uploading ? " is-busy" : ""}`}>
                    {uploading ? "Envoi…" : "Image"}
                    <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden disabled={uploading} onChange={(e) => { addImage(e.target.files?.[0]); e.target.value = ""; }} />
                </label>
                {btn("↶", () => editor.chain().focus().undo().run(), false, "Annuler")}
                {btn("↷", () => editor.chain().focus().redo().run(), false, "Rétablir")}
            </div>
            <EditorContent editor={editor} />
            {error && <p className="adm-alert adm-alert--error" role="alert">{error}</p>}
            <input type="hidden" name={name} value={html} />
        </div>
    );
}
